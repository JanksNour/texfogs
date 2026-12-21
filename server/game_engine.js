'use strict';

const {
  PacketReader,
  PacketWriter,
  decodeAckPacket,
  encodeAckPacket,
  ChunkedManager,
} = require('./glov_packet');
const {
  dotPropSet,
  ACCESS_FROM_STRING,
  ACCESS_TO_STRING,
  FRIEND_STATUS,
  encodeChunkPos,
  parseChunkId,
} = require('./world_store');
const { executeRunScript3 } = require('./triggerscript_server');
const { loginDigest, isGuestPassword } = require('./login_digest');
const BEFORE_LOGIN = new Set([
  'login',
  'user_create',
  'ping',
  'log',
  'cmd_parse_list_client',
  'load_metrics',
  'blueprint_get',
  'blueprint_get_bypass',
]);

const BUILD_TIMESTAMP = '1750785793033';
const APP_VERSION = '0.145.0';
const RACE_START_PROP = 113;
const RACE_FINISH_PROP = 114;

function raceCourseId(name) {
  return typeof name === 'string' ? name.toLowerCase().replace(/[^a-z0-9_]/g, '') : '';
}

function parseCmdString(str) {
  if (typeof str !== 'string') return { cmd: '', rawRest: '', tokens: [] };
  const trimmed = str.trim();
  const m = trimmed.match(/^(\S+)(?:\s+([\s\S]*))?$/);
  if (!m) return { cmd: '', rawRest: '', tokens: [] };
  const cmd = m[1];
  const rawRest = (m[2] || '').trim();
  const tokens = [cmd];
  const re = /"([^"]*)"|'([^']*)'|(\S+)/g;
  let match;
  while ((match = re.exec(rawRest)) !== null) {
    tokens.push(match[1] !== undefined ? match[1] : (match[2] !== undefined ? match[2] : match[3]));
  }
  return { cmd, rawRest, tokens };
}

function parseSettingValue(raw) {
  if (raw === 'true' || raw === 'on') return 1;
  if (raw === 'false' || raw === 'off') return 0;
  if (/^-?\d+(?:\.\d+)?$/.test(raw)) return Number(raw);
  return raw;
}


const ENTITY_SCHEMA = [
  { n: 'type', e: 4 },
  { n: 'pos', e: 127 },
  { n: 'speed', e: 3, d: 0 },
  { n: 'anim', e: 2, d: 0 },
  { n: 'anim_secondary', e: 2 },
  { n: 'held_item', e: 1 },
  { n: 'user_id', e: 4 },
  { n: 'display_name', e: 7 },
  { n: 'costume', e: 1 },
  { n: 'seed', e: 2, d: 0 },
  { n: 'seq_ai_move', e: 4 },
  { n: 'seq_ai_statemod', e: 4 },
  { n: 'seq_statetrans', e: 4 },
  { n: 'script_state', e: 1 },
  { n: 'type_id', e: 4 },
  { n: 'milk_time', e: 2, d: 0 },
  { n: 'move_from', e: 1 },
  { n: 'feed_time', e: 2, d: 0 },
  { n: 'groom_time', e: 2, d: 0 },
  { n: 'happy', e: 2, d: 0 },
  { n: 'milk_left', e: 2, d: 0 },
];

const SCHEMA_FIELD_ID = Object.fromEntries(ENTITY_SCHEMA.map((f, idx) => [f.n, idx + 2]));

const EALF_HAS_PREDICATE = 1;
const EALF_HAS_ENT_ID = 2;
const EALF_HAS_PAYLOAD = 4;
const EALF_HAS_ASSIGNMENTS = 8;

function encodeEntityPos(w, pos) {
  const arr = Array.isArray(pos) ? pos : [0, 0, 0, 0, 0, 0];
  w.writeU8(0x3f);
  for (let i = 0; i < 3; i++) {
    const v = Math.round((arr[i] || 0) * 32);
    w.writeU8(v & 0xff);
    w.writeU8((v >> 8) & 0xff);
    w.writeU8((v >> 16) & 0xff);
  }
  const rotScale = 256 / (2 * Math.PI);
  for (let i = 3; i < 6; i++) {
    const u = Math.floor((arr[i] || 0) * rotScale) & 0xff;
    w.writeU8(u);
  }
}

function writeEntityFieldValue(w, def, val) {
  switch (def.e) {
    case 1: w.writeJSON(val); break;
    case 2: w.writeInt(val); break;
    case 3: w.writeFloat(val); break;
    case 4: w.writeAnsiString(val); break;
    case 5: w.writeU8(val); break;
    case 6: w.writeU32(val); break;
    case 7: w.writeString(val); break;
    case 8: w.writeBool(val); break;
    case 127: encodeEntityPos(w, val); break;
    default: w.writeJSON(val); break;
  }
}

function readEntityFieldValue(r, def, prevVal) {
  switch (def.e) {
    case 1: return r.readJSON();
    case 2: return r.readInt();
    case 3: return r.readFloat();
    case 4: return r.readAnsiString();
    case 5: return r.readU8();
    case 6: return r.readU32();
    case 7: return r.readString();
    case 8: return r.readBool();
    case 127: {
      const mask = r.readU8();
      const out = Array.isArray(prevVal) ? prevVal.slice(0, 6) : [0, 0, 0, 0, 0, 0];
      while (out.length < 6) out.push(0);
      for (let i = 0; i < 3; i++) {
        if (mask & (1 << i)) {
          const b0 = r.readU8();
          const b1 = r.readU8();
          let b2 = r.readU8();
          if (b2 >= 128) b2 |= 0xff00;
          out[i] = ((b2 << 16) | (b1 << 8) | b0) / 32;
        }
      }
      const rotScale = (2 * Math.PI) / 256;
      for (let i = 3; i < 6; i++) {
        if (mask & (1 << i)) {
          out[i] = r.readU8() * rotScale;
        }
      }
      return out;
    }
    default:
      return r.readJSON();
  }
}

function encodeEntityFullPacket(debug, entId, dataObj, isInitialList = false) {
  const w = new PacketWriter(debug);
  if (isInitialList) {
    w.writeU8(6); // EntityUpdateCmd.IsInitialList
  }
  w.writeU8(1); // EntityUpdateCmd.Full
  w.writeInt(entId);
  for (let i = 0; i < ENTITY_SCHEMA.length; i++) {
    const def = ENTITY_SCHEMA[i];
    const val = dataObj[def.n];
    if (val === undefined || val === def.d) continue;
    w.writeInt(i + 2);
    writeEntityFieldValue(w, def, val);
  }
  w.writeInt(0); // EntityFieldSpecial.Terminate
  w.writeU8(0);  // EntityUpdateCmd.Terminate
  return w;
}

function encodeEntityDiffPacket(debug, entId, changedFields) {
  const w = new PacketWriter(debug);
  w.writeU8(2); // EntityUpdateCmd.Diff
  w.writeInt(entId);
  for (const [fieldName, val] of Object.entries(changedFields)) {
    const fieldId = SCHEMA_FIELD_ID[fieldName];
    if (!fieldId) continue;
    const def = ENTITY_SCHEMA[fieldId - 2];
    if (val === undefined || val === def.d) {
      w.writeInt(1); // EntityFieldSpecial.Default
      w.writeInt(fieldId);
    } else {
      w.writeInt(fieldId);
      writeEntityFieldValue(w, def, val);
    }
  }
  w.writeInt(0); // EntityFieldSpecial.Terminate
  w.writeU8(0);  // EntityUpdateCmd.Terminate
  return w;
}

function encodeEntityDeletePacket(debug, entId, reason = '') {
  const w = new PacketWriter(debug);
  w.writeU8(3); // EntityUpdateCmd.Delete
  w.writeInt(entId);
  w.writeAnsiString(reason || '');
  w.writeU8(0); // EntityUpdateCmd.Terminate
  return w;
}

function encodeDiffPacket(debug, diffPairs) {
  const w = new PacketWriter(debug);
  for (const [key, val] of diffPairs) {
    w.writeAnsiString(key);
    w.writeJSON(val);
  }
  w.writeAnsiString('');
  return w;
}

const TRAP_ID_TO_ENT_TYPE = {
  1: 'llamoo',
};

const CHAT_FLAG_BOOSTED = 8;

const ACCESS_SETTING_LEVELS = {
  NONE: 100,
  PUBLIC: 1,
  SPECTATOR: 10,
  SPECTATORBOOSTER: 11,
  READONLY: 20,
  READONLYBOOSTER: 21,
  AREABUILDER: 40,
  AREABUILDERBOOSTER: 41,
  BUILDER: 50,
  BUILDERBOOSTER: 51,
  ADMIN: 80,
  ADMINBOOSTER: 81,
  OWNER: 90,
  OWNERBOOSTER: 91,
};

const WORLD_ACCESS_CMD_TO_FIELD = {
  world_fly: 'access_fly',
  world_chat: 'access_chat',
  world_blueprint: 'access_blueprint',
  world_mob: 'access_mob',
  world_sapling: 'access_sapling',
  world_waygate: 'access_waygate',
  world_leapgate: 'access_leapgate',
  world_trigger_edit: 'access_trigger_edit',
  world_trigger_chat: 'access_trigger_chat',
  world_area_clear: 'access_area_clear',
  world_place_invisible: 'access_place_invisible',
  world_keep_pos: 'access_keep_pos',
  world_keep_trigger_state: 'access_keep_trigger_state',
  world_unlimited_items: 'unlimited_items',
  world_give: 'give',
  world_race_join: 'access_race_join',
  world_race_edit: 'access_race_edit',
  world_settlement: 'access_settlement',
  world_exvolume: 'access_exvolume',
};

const WORLD_ALLOWED_SETTING_FIELDS = new Set([
  'desc',
  'liquid',
  'flora',
  'prop_placement',
  'item_drop',
  'settlements',
  'factories',
  'energy',
  'o2',
  'falldamage',
  'consumables',
  'tool_lock',
  'free_pos',
  'photo_move',
  'show_names',
  'single_client',
  'race_as_visitor',
  'gems',
]);

function buildCmdListMap(defs) {
  const out = {};
  for (const def of defs) {
    if (!def || !def.name) continue;
    const canon = def.name.toLowerCase().replace(/[_.]/g, '');
    const entry = {
      name: def.name,
      help: String(def.help || ''),
    };
    if (def.usage) entry.usage = String(def.usage);
    if (Array.isArray(def.access_run) && def.access_run.length) entry.access_run = def.access_run;
    if (Array.isArray(def.access_show) && def.access_show.length) entry.access_show = def.access_show;
    out[canon] = entry;
  }
  return out;
}

const CLIENT_SERVER_CMDS = buildCmdListMap([
  { name: 'online', help: 'List players currently online in this world and server' },
  { name: 'rename', help: 'Change your display name', usage: 'Usage: /rename <New Name>' },
  { name: 'rename_random', help: 'Assign yourself a random display name' },
  { name: 'headshot_angle', help: 'Set your profile portrait camera angle', usage: 'Usage: /headshot_angle <degrees>' },
  { name: 'motd_set', help: 'Set a user MOTD / seen value', usage: 'Usage: /motd_set <key> <value>', access_show: ['sysadmin'] },
  { name: 'access_token', help: 'Redeem a world access token', usage: 'Usage: /access_token <TOKEN>' },
  { name: 'world_gems', help: 'Recount or set collectible gems in this world', usage: 'Usage: /world_gems [auto|<count>]' },
  { name: 'waygate_default', help: 'Set or change the Default Waygate of the current world', usage: 'Usage: /waygate_default [wgid | chunk_id pos_idx [rot]]' },
  { name: 'waygate_remove', help: 'Remove a non-default Waygate ID from the current world', usage: 'Usage: /waygate_remove <wgid>' },
  { name: 'blueprint_list', help: 'List your blueprints', access_show: ['hidden'] },
  { name: 'blueprint_create', help: 'Create an editable blueprint', usage: 'Usage: /blueprint_create [world_id] [name]', access_show: ['hidden'] },
  { name: 'blueprint_rename', help: 'Rename a blueprint', usage: 'Usage: /blueprint_rename <BP_ID> <New Name>', access_show: ['hidden'] },
  { name: 'blueprint_publish', help: 'Publish an editable blueprint', usage: 'Usage: /blueprint_publish <BP_ID>', access_show: ['hidden'] },
  { name: 'blueprint_delete', help: 'Delete a blueprint', usage: 'Usage: /blueprint_delete <BP_ID>', access_show: ['hidden'] },
  { name: 'blueprint_add', help: 'Add a public blueprint to your library', usage: 'Usage: /blueprint_add <BP_ID>', access_show: ['hidden'] },
  { name: 'photo_list', help: 'List your photos', access_show: ['hidden'] },
  { name: 'photo_rename', help: 'Rename a photo', usage: 'Usage: /photo_rename <PHOTO_ID> <Title>', access_show: ['hidden'] },
  { name: 'photo_delete', help: 'Delete a photo', usage: 'Usage: /photo_delete <PHOTO_ID>', access_show: ['hidden'] },
  { name: 'photo_forget', help: 'Remove a photo from your list', usage: 'Usage: /photo_forget <PHOTO_ID>', access_show: ['hidden'] },
  { name: 'photo_list_add', help: 'Showcase a photo on your profile', usage: 'Usage: /photo_list_add <PHOTO_ID>', access_show: ['hidden'] },
  { name: 'photo_list_remove', help: 'Remove a photo from your profile showcase', usage: 'Usage: /photo_list_remove <PHOTO_ID>', access_show: ['hidden'] },
  { name: 'worldlist_content', help: '(Admin) Update featured world list JSON', access_run: ['sysadmin'], access_show: ['sysadmin'] },
  { name: 'csr_world_undelete', help: '(CSR) Undelete a deleted world', access_run: ['csr'], access_show: ['csr'] },
]);

const WORLD_SERVER_CMDS = buildCmdListMap([
  { name: 'world_name', help: 'Get or set the world name', usage: 'Usage: /world_name [New Name]' },
  { name: 'world_desc', help: 'Get or set the world description', usage: 'Usage: /world_desc [Description]' },
  { name: 'world_listed', help: 'Get or set whether this world appears in public lists (0|1)', usage: 'Usage: /world_listed [0|1]' },
  { name: 'world_public', help: 'Get or set whether this world is publicly joinable (0|1)', usage: 'Usage: /world_public [0|1]' },
  { name: 'world_access', help: 'View or set world access for default or a player', usage: 'Usage: /world_access [<user_id|default> [NONE|SPECTATOR|READONLY|AREABUILDER|BUILDER|ADMIN|DEFAULT]]' },
  { name: 'world_fly', help: 'Get or set minimum access level required to fly' },
  { name: 'world_chat', help: 'Get or set minimum access level required to chat' },
  { name: 'world_blueprint', help: 'Get or set minimum access level required to place blueprints' },
  { name: 'world_mob', help: 'Get or set minimum access level required for mobs' },
  { name: 'world_sapling', help: 'Get or set minimum access level required for saplings' },
  { name: 'world_waygate', help: 'Get or set minimum access level required to edit waygates' },
  { name: 'world_leapgate', help: 'Get or set minimum access level required to use/configure leapgates' },
  { name: 'world_trigger_edit', help: 'Get or set minimum access level to edit trigger blocks' },
  { name: 'world_trigger_chat', help: 'Get or set minimum access level for trigger chat blocks' },
  { name: 'world_area_clear', help: 'Get or set minimum access level to clear areas' },
  { name: 'world_place_invisible', help: 'Get or set minimum access level for invisible blocks' },
  { name: 'world_keep_pos', help: 'Get or set minimum access level to keep position on rejoin' },
  { name: 'world_keep_trigger_state', help: 'Get or set minimum access level to keep trigger state' },
  { name: 'world_unlimited_items', help: 'Get or set minimum access level for unlimited items' },
  { name: 'world_give', help: 'Get or set minimum access level for /give' },
  { name: 'world_race_join', help: 'Get or set minimum access level to join races' },
  { name: 'world_race_edit', help: 'Get or set minimum access level to edit races' },
  { name: 'world_settlement', help: 'Get or set minimum access level for settlements' },
  { name: 'world_exvolume', help: 'Get or set minimum access level for extra volumes' },
  { name: 'world_unlimited', help: 'Get or toggle Unlimited build mode (0|1)', usage: 'Usage: /world_unlimited [0|1]' },
  { name: 'world_sky', help: 'Get or set world sky preset', usage: 'Usage: /world_sky [default|<sky>]' },
  { name: 'world_time_scale', help: 'Get or set day/night speed multiplier', usage: 'Usage: /world_time_scale [<scale> [offset]]' },
  { name: 'world_time_offs', help: 'Get or set world time-of-day offset', usage: 'Usage: /world_time_offs [<offset>]' },
  { name: 'world_user_vis_dist', help: 'Get or set player visibility distance', usage: 'Usage: /world_user_vis_dist [<distance>]' },
  { name: 'world_chat_cooldown', help: 'Get or set world chat cooldown in seconds (0-180)', usage: 'Usage: /world_chat_cooldown [<seconds>]' },
  { name: 'world_chat_minimum_account_age', help: 'Get or set minimum account age to chat in minutes', usage: 'Usage: /world_chat_minimum_account_age [<minutes>]' },
  { name: 'world_liquid', help: 'Get or toggle liquid flow in this world (0|1)' },
  { name: 'world_flora', help: 'Get or toggle flora growth in this world (0|1)' },
  { name: 'world_prop_placement', help: 'Get or toggle prop placement in this world (0|1)' },
  { name: 'world_item_drop', help: 'Get or toggle item drops (0|1)' },
  { name: 'world_settlements', help: 'Get or toggle settlements (0|1)' },
  { name: 'world_factories', help: 'Get or toggle crafting stations/factories (0|1)' },
  { name: 'world_energy', help: 'Get or toggle stamina/energy usage (0|1)' },
  { name: 'world_o2', help: 'Get or toggle underwater oxygen (0|1)' },
  { name: 'world_falldamage', help: 'Get or toggle fall damage (0|1)' },
  { name: 'world_consumables', help: 'Get or toggle consumable usage (0|1)' },
  { name: 'world_tool_lock', help: 'Get or set starter tool lock tier (0-4)' },
  { name: 'world_free_pos', help: 'Get or toggle free /pos teleporting (0|1)' },
  { name: 'world_photo_move', help: 'Get or toggle moving in photo mode (0|1)' },
  { name: 'world_show_names', help: 'Get or toggle floating player nametags (0|1)' },
  { name: 'world_single_client', help: 'Get or toggle single-client mode for races (0|1)' },
  { name: 'world_race_as_visitor', help: 'Get or set race-as-visitor mode (0|1|2)' },
  { name: 'world_gems', help: 'Recount or set collectible gems in this world', usage: 'Usage: /world_gems [auto|<count>]' },
  { name: 'world_boost_icon', help: 'Get or set world boost icon index (0-6)' },
  { name: 'world_load_spinner', help: 'Get or set custom loading spinner blueprint ID' },
  { name: 'world_info_bg', help: 'Get or set world info background' },
  { name: 'world_respawn', help: 'Respawn players to a Waygate or position', usage: 'Usage: /world_respawn [ALL|OTHERS|USER <uid>|<wgid>] [wgid|ME]' },
  { name: 'world_inventory_reset', help: 'Reset inventory for self, target user, or ALL', usage: 'Usage: /world_inventory_reset [<user_id>|ALL]' },
  { name: 'world_inventory_clone', help: 'Clone your inventory to all players in the world' },
  { name: 'world_inventory_size', help: 'Set inventory slot count (10-100)', usage: 'Usage: /world_inventory_size <size>' },
  { name: 'world_unspoil', help: 'Regenerate specified chunk IDs', usage: 'Usage: /world_unspoil <chunk_id> ...' },
  { name: 'world_volume_add', help: 'Create a new Area volume', usage: 'Usage: /world_volume_add <minX,minY,minZ> <sizeX,sizeY,sizeZ>' },
  { name: 'world_volume_bounds', help: 'Resize an Area volume' },
  { name: 'world_volume_delete', help: 'Delete an Area volume' },
  { name: 'world_volume_access', help: 'Get or set Area volume access' },
  { name: 'world_volume_property', help: 'Get or set Area volume property' },
  { name: 'world_volume_tag', help: 'Toggle a tag on an Area volume' },
  { name: 'world_volume_state', help: 'Get or set Area script state' },
  { name: 'world_volume_unspoil', help: 'Regenerate chunks inside an Area volume' },
  { name: 'world_settlement_unlock', help: 'Unlock a Settlement upgrade', access_show: ['sysadmin'] },
  { name: 'world_chat_mute', help: 'Mute a user in the current world', usage: 'Usage: /world_chat_mute <user_id> <minutes>' },
  { name: 'world_access_token', help: 'Generate or redeem a world access token', usage: 'Usage: /world_access_token gen <LEVEL> [count] | <TOKEN>' },
  { name: 'world_like', help: 'Toggle liking the current world' },
  { name: 'world_admin_no_ent', help: 'Toggle spawning without an entity', access_show: ['sysadmin'] },
  { name: 'kick', help: 'Kick a user from the current world', usage: 'Usage: /kick <user_id|display_name>' },
  { name: 'waygate_default', help: 'Set or change the Default Waygate of the current world', usage: 'Usage: /waygate_default [wgid | chunk_id pos_idx [rot]]' },
  { name: 'waygate_remove', help: 'Remove a non-default Waygate ID from the current world', usage: 'Usage: /waygate_remove <wgid>' },
  { name: 'build_queue_join', help: 'Join the world build queue' },
  { name: 'build_queue_leave', help: 'Leave the world build queue' },
  { name: 'build_queue_kick', help: 'Kick a user from the build queue', usage: 'Usage: /build_queue_kick <user_id>' },
  { name: 'build_queue_threshold', help: 'Set build queue active builder cap' },
  { name: 'build_queue_afk', help: 'Set build queue AFK timeout' },
  { name: 'build_queue_automatic', help: 'Toggle automatic build queue mode (0|1)' },
  { name: 'build_queue_auto_promote', help: 'Toggle auto-promoting queued builders (0|1)' },
  { name: 'build_queue_chat', help: 'Toggle chat for queued visitors (0|1)' },
  { name: 'build_queue_spectate', help: 'Toggle spectator mode for build queue (0|1)' },
  { name: 'build_queue_force_ui', help: 'Toggle forcing build queue UI (0|1)' },
  { name: 'spotlit_buzzer_set', help: 'Spotlight a race buzzer in this world' },
  { name: 'spotlit_buzzer_remove', help: 'Clear the spotlighted race buzzer' },
  { name: 'group_race_start', help: 'Start a group race in this world' },
  { name: 'group_race_cancel', help: 'Cancel the active group race' },
]);

function parseAccessSettingLevel(raw) {
  if (raw === undefined || raw === null || raw === '') return undefined;
  const upper = String(raw).trim().toUpperCase();
  if (upper === '0' || upper === 'OFF' || upper === 'FALSE') return 100;
  if (upper === '1' || upper === 'ON' || upper === 'TRUE') return 10;
  if (ACCESS_SETTING_LEVELS[upper] !== undefined) return ACCESS_SETTING_LEVELS[upper];
  const n = Number(raw);
  return Number.isFinite(n) ? n : undefined;
}

function encodeChunkIdFromPos(pos) {
  const cx = Math.max(0, Math.floor((Number(pos && pos[0]) || 0) / 16));
  const cy = Math.max(0, Math.floor((Number(pos && pos[1]) || 0) / 16));
  const cz = Math.max(0, Math.floor((Number(pos && pos[2]) || 0) / 16));
  return cx + cy * 65536 + cz * 4294967296;
}

function encodeGentPacket(debug, adds = [], updates = [], deletes = []) {
  const w = new PacketWriter(debug);
  w.writeInt(adds.length);
  for (const [entId, clientId, chunkId] of adds) {
    w.writeInt(entId);
    w.writeAnsiString(String(clientId || ''));
    w.writeInt(chunkId);
  }
  w.writeInt(updates.length);
  for (const [entId, chunkId] of updates) {
    w.writeInt(entId);
    w.writeInt(chunkId);
  }
  w.writeInt(deletes.length);
  for (const entId of deletes) {
    w.writeInt(entId);
  }
  return w;
}

function parseShareLink(rawUrl) {
  let clean = String(rawUrl || '').trim();
  try {
    clean = decodeURIComponent(clean);
  } catch (_) {}
  if (clean.includes('msstart3pp=')) {
    const m3 = clean.match(/msstart3pp=(\{[^&]+\})(?:$|&)/);
    if (m3) {
      try {
        const parsed = JSON.parse(m3[1]);
        if (parsed && parsed.url) clean = parsed.url;
      } catch (_) {}
    }
  }
  const qm = clean.match(/\?(.+)$/);
  if (qm) {
    const qs = qm[1];
    const mw = qs.match(/(?:^|&)w=(\d+)(?:&|$)/);
    if (mw) {
      const wg = qs.match(/(?:^|&)wg=([a-z0-9_]+)(?:&|$)/);
      const out = { w: mw[1] };
      if (wg) out.wg = wg[1];
      return out;
    }
    const mp = qs.match(/(?:^|&)photo=([0-9A-Za-z_$-]+)(?:&|$)/);
    if (mp) return { photo: mp[1] };
    const mb = qs.match(/(?:^|&)blueprint=([0-9A-Za-z_$-]+)(?:&|$)/);
    if (mb) return { blueprint: mb[1] };
    const mu = qs.match(/(?:^|&)u=([0-9A-Za-z_$-]+)(?:&|$)/);
    if (mu) return { u: mu[1] };
  }
  const wMatch = clean.match(/(?:^|\/)w\/(\d+)(?:\/([^/?&#]+))?/);
  if (wMatch) {
    const out = { w: wMatch[1] };
    if (wMatch[2]) out.wg = wMatch[2];
    return out;
  }
  const pathMatch = clean.match(/(?:^|\/)(u|photo|p|blueprint)\/([0-9A-Za-z_$-]+)/);
  if (pathMatch) {
    const [, kind, val] = pathMatch;
    if (kind === 'u') return { u: val };
    if (kind === 'photo' || kind === 'p') return { photo: val };
    if (kind === 'blueprint') return { blueprint: val };
  }
  const bpMatch = clean.match(/\b([RE][0-9A-Za-z_-]{3,}|RLS[A-Z0-9]+)\b/);
  if (bpMatch) return { blueprint: bpMatch[1] };
  return null;
}

function defaultRandomHex(byteLen) {
  if (typeof globalThis !== 'undefined' && globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
    const arr = new Uint8Array(byteLen);
    globalThis.crypto.getRandomValues(arr);
    return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  let out = '';
  for (let i = 0; i < byteLen; i++) {
    out += Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
  }
  return out;
}

function createGameEngine(options = {}) {
  const store = options.store;
  if (!store) throw new Error('createGameEngine requires options.store');
  const quiet = Boolean(options.quiet);
  const requireAccounts = Boolean(options.requireAccounts);
  const ensureWorldReady = typeof options.ensureWorldReady === 'function' ? options.ensureWorldReady : null;
  const onWorldIdle = typeof options.onWorldIdle === 'function' ? options.onWorldIdle : null;
  const publishWorldBroadcast = options.publishWorldBroadcast;
  const randomBytesFn = typeof options.randomBytes === 'function' ? options.randomBytes : null;
  let maxPlayers = options.maxPlayers ? Math.max(1, Number(options.maxPlayers) || 0) : 0;

  let nextClientSeq = 1;
  const clients = new Set();
  const channelSessions = new Map(); // channelId -> Set<session>
  const activeGroupRaces = new Map(); // worldId -> race state
  const buildQueues = new Map();      // worldId -> Map<uid, queuedAtMs>
  const livePresence = new Map();     // uid -> { active, state, payload, platform, world_id, pos, updated_at }
  const parties = new Map();          // partyId -> { external_data, participants }
  const lastChatTime = new Map();     // `${worldId}:${uid}` -> tsMs
  const worldIdleTimers = new Map();  // worldId -> timeout handle

  function cancelWorldIdleEviction(worldId) {
    const wid = String(worldId || '');
    const t = worldIdleTimers.get(wid);
    if (t) {
      clearTimeout(t);
      worldIdleTimers.delete(wid);
    }
  }

  function scheduleWorldIdleEviction(worldId) {
    const wid = String(worldId || '');
    if (!wid || worldIdleTimers.has(wid)) return;
    const ch = `world.${wid}`;
    const subs = channelSessions.get(ch);
    if (subs && subs.size > 0) return;
    const t = setTimeout(() => {
      worldIdleTimers.delete(wid);
      const curSubs = channelSessions.get(ch);
      if (curSubs && curSubs.size > 0) return;
      if (typeof store.evictIdleWorld === 'function') {
        store.evictIdleWorld(wid);
      }
      if (onWorldIdle) {
        // Check again after asynchronous checkpoint and storage flushes.
        try { onWorldIdle(wid, () => !channelSessions.get(ch)?.size); } catch (_) {}
      }
    }, 60000);
    if (t && typeof t.unref === 'function') t.unref();
    worldIdleTimers.set(wid, t);
  }

  function addSub(session, channelId) {
    session.subscriptions.add(channelId);
    let set = channelSessions.get(channelId);
    if (!set) {
      set = new Set();
      channelSessions.set(channelId, set);
    }
    set.add(session);
  }

  function removeSub(session, channelId) {
    session.subscriptions.delete(channelId);
    const set = channelSessions.get(channelId);
    if (set) {
      set.delete(session);
      if (set.size === 0) channelSessions.delete(channelId);
    }
  }

  function enforcePlayerCap(session, incomingUid) {
    if (incomingUid) {
      for (const stale of [...clients]) {
        if (stale !== session && !stale.ws.closed && stale.userId === incomingUid) {
          try { if (stale.ws.close) stale.ws.close(1000, "Replaced"); if (stale.ws.socket && stale.ws.socket.destroy) stale.ws.socket.destroy(); } catch (_) {}
        }
      }
    }
    if (!maxPlayers) return null;
    const activeNow = [...clients].filter((s) => s !== session && !s.ws.closed && s.userId && s.userId !== incomingUid);
    const distinctUsers = new Set(activeNow.map((s) => s.userId));
    if (activeNow.length >= maxPlayers || (incomingUid && !distinctUsers.has(incomingUid) && distinctUsers.size >= maxPlayers)) {
      return `Server is full (${maxPlayers}/${maxPlayers} players online)`;
    }
    return null;
  }

  function log(...args) {
    if (!quiet) console.log('[worlds-server]', ...args);
  }

  function sendPacketRaw(session, msg, pakId, err, payload, isPacket) {
    if (session.ws.closed) return;
    const buf = encodeAckPacket({
      debug: session.packetDebug,
      msg,
      pakId: pakId || 0,
      err,
      payload,
      isPacket,
    });
    session.ws.sendBinary(buf);
  }

  function sendAck(session, incomingPakId, err, payload, isPacket = false) {
    if (!incomingPakId) return;
    sendPacketRaw(session, incomingPakId, 0, err, payload, isPacket);
  }

  function sendRpc(session, msg, payload, isPacket, cb) {
    const outId = cb ? (++session.nextOutPakId) : 0;
    if (cb) {
      session.pendingAcks.set(outId, cb);
    }
    sendPacketRaw(session, msg, outId, null, payload, isPacket);
  }

  function encodeChannelMsgBuffer(packetDebug, channelId, msgName, dataOrWriter) {
    const isPak = dataOrWriter instanceof PacketWriter;
    const w = new PacketWriter(packetDebug);
    w.writeAnsiString(channelId);
    w.writeAnsiString(msgName);
    w.writeBool(isPak);
    if (isPak) {
      w.appendRawBytes(dataOrWriter.buf.subarray(0, dataOrWriter.offset));
    } else {
      w.writeJSON(dataOrWriter);
    }
    return encodeAckPacket({
      debug: packetDebug,
      msg: 'channel_msg',
      pakId: 0,
      err: null,
      payload: w,
      isPacket: true,
    });
  }

  function sendChannelMsg(session, channelId, msgName, dataOrWriter) {
    if (session.ws.closed) return;
    session.ws.sendBinary(encodeChannelMsgBuffer(session.packetDebug, channelId, msgName, dataOrWriter));
  }

  function broadcastToChannel(channelId, msgName, dataBuilder, exceptSession = null) {
    const subs = channelSessions.get(channelId);
    if (!subs || subs.size === 0) return;
    let bufFalse = null;
    let bufTrue = null;
    const isFn = typeof dataBuilder === 'function';
    for (const s of subs) {
      if (s === exceptSession || s.ws.closed) continue;
      const dbg = Boolean(s.packetDebug);
      let buf = dbg ? bufTrue : bufFalse;
      if (!buf) {
        const payload = isFn ? dataBuilder(s) : dataBuilder;
        buf = encodeChannelMsgBuffer(dbg, channelId, msgName, payload);
        if (dbg) bufTrue = buf;
        else bufFalse = buf;
      }
      s.ws.sendBinary(buf);
    }
  }

  function deliverWorldBroadcast(payload) {
    for (const peer of clients) {
      if (peer.userId && !peer.ws.closed && [...peer.subscriptions].some((channel) => channel.startsWith('world.'))) {
        sendRpc(peer, 'chat_broadcast', payload, false);
      }
    }
  }

  function broadcastUserDisplayName(uid, nextName) {
    broadcastToChannel(`user.${uid}`, 'apply_channel_data', {
      key: 'public.display_name',
      value: nextName,
    });
    for (const s of clients) {
      if (s.ws.closed || s.userId !== uid) continue;
      s.displayName = nextName;
      for (const ch of s.subscriptions) {
        if (!ch.startsWith('world.')) continue;
        if (s.entId && s.entData) {
          s.entData.display_name = nextName;
          broadcastToChannel(ch, 'ent_update', (target) =>
            encodeEntityDiffPacket(target.packetDebug, s.entId, { display_name: nextName })
          );
        }
        broadcastToChannel(ch, 'apply_channel_data', {
          key: `public.clients.${s.clientId}.ids.display_name`,
          value: nextName,
        });
      }
    }
  }

  function activePlayersByWorld() {
    const counts = {};
    for (const s of clients) {
      for (const ch of s.subscriptions) {
        if (ch.startsWith('world.')) {
          const wid = ch.slice(6);
          counts[wid] = (counts[wid] || 0) + 1;
        }
      }
    }
    return counts;
  }

  function getOccupiedEntityIds(worldId) {
    const occupied = new Set();
    const channelId = `world.${worldId}`;
    for (const s of clients) {
      if (s.subscriptions.has(channelId) && s.entId) {
        occupied.add(s.entId);
      }
    }
    for (const ent of store.getWorldEntities(worldId)) {
      occupied.add(ent.id);
    }
    return occupied;
  }

  function allocatePlayerEntId(worldId) {
    const occupied = getOccupiedEntityIds(worldId);
    let id = 1;
    while (occupied.has(id)) id++;
    return id;
  }

  function findWorldEntity(worldId, entId) {
    const eid = Number(entId);
    const channelId = `world.${worldId}`;
    for (const s of clients) {
      if (s.subscriptions.has(channelId) && s.entId === eid && s.entData) {
        return { id: eid, data: s.entData, session: s, isPersistentMob: false };
      }
    }
    const mob = store.getWorldEntity(worldId, eid);
    if (mob) {
      return { id: eid, data: mob, session: null, isPersistentMob: true };
    }
    return null;
  }

  function sortedBuildQueueUsers(worldId) {
    const queue = buildQueues.get(worldId);
    if (!queue) return [];
    return [...queue.entries()]
      .sort((a, b) => {
        const boostDiff = (store.isUserBoostingWorld(worldId, b[0]) ? 1 : 0)
          - (store.isUserBoostingWorld(worldId, a[0]) ? 1 : 0);
        if (boostDiff !== 0) return boostDiff;
        return a[1] - b[1];
      })
      .map(([u]) => u);
  }

  function computeEffAccList(worldId) {
    const meta = store.getWorldMeta(worldId);
    const threshold = (meta && meta.build_queue && Number(meta.build_queue.threshold)) || 0;
    const queue = buildQueues.get(worldId);
    const online = {};
    const channelId = `world.${worldId}`;
    for (const s of clients) {
      if (s.subscriptions.has(channelId) && s.userId) {
        const acc = store.getUserWorldAccess(worldId, s.userId);
        let lvl = acc ? acc.levelNum : 90;
        if (threshold > 0 && queue && lvl >= 40) {
          const queuedAt = queue.get(s.userId);
          if (!queuedAt) {
            lvl = -lvl;
          }
        }
        online[s.userId] = lvl;
      }
    }
    if (queue && threshold > 0) {
      const sortedUsers = sortedBuildQueueUsers(worldId);
      for (let i = 0; i < sortedUsers.length; i++) {
        const u = sortedUsers[i];
        if (online[u] !== undefined && i >= threshold) {
          online[u] = -Math.abs(online[u]);
        }
      }
    }
    return { online, threshold };
  }

  function broadcastEffAccList(worldId) {
    const channelId = `world.${worldId}`;
    const subs = channelSessions.get(channelId);
    if (!subs || subs.size === 0) return;
    const eff = computeEffAccList(worldId);
    const pairs = [
      ['online', eff.online],
      ['threshold', eff.threshold],
    ];
    let bufFalse = null;
    let bufTrue = null;
    for (const s of subs) {
      if (s.ws.closed || !s.effAccSubs || !s.effAccSubs.has(channelId)) continue;
      const dbg = Boolean(s.packetDebug);
      let buf = dbg ? bufTrue : bufFalse;
      if (!buf) {
        buf = encodeChannelMsgBuffer(dbg, channelId, 'eff_acc_list', encodeDiffPacket(dbg, pairs));
        if (dbg) bufTrue = buf;
        else bufFalse = buf;
      }
      s.ws.sendBinary(buf);
    }
  }

  function sendWorldAccess(session, worldId, extraMsg = undefined) {
    const acc = store.getUserWorldAccess(worldId, session.userId || 'anon');
    let level = acc ? acc.levelNum : 90;
    const threshold = (store.getWorldMeta(worldId)?.build_queue?.threshold) || 0;
    let buildLevel = level;
    if (session.elevated) {
      level = 99;
      buildLevel = 99;
    } else if (threshold > 0 && level >= 40) {
      const sorted = sortedBuildQueueUsers(worldId);
      const pos = sorted.indexOf(session.userId);
      if (pos === -1 || pos >= threshold) {
        buildLevel = 20;
      }
    }
    const payload = {
      level,
      build_level: buildLevel,
      build_wait: 0,
    };
    if (extraMsg) payload.msg = extraMsg;
    sendChannelMsg(session, `world.${worldId}`, 'set_access', payload);
  }

  function buildClientRoles(worldId, session, meta) {
    const uid = (session && session.userId) || 'anon';
    const acc = store.getUserWorldAccess(worldId, uid);
    const lvl = session && session.elevated ? 99 : (acc ? acc.levelNum : 90);
    const userOwned = (store.getUser(uid)?.public?.permissions?.owned) || {};
    const isAdmin = Boolean(userOwned.sysadmin) || Boolean(session && session.elevated);
    const isCsr = isAdmin || Boolean(userOwned.csr);
    const roles = {
      world_owner: (meta && meta.owner_id === uid) || Boolean(session && session.elevated) ? 1 : 0,
      world_admin: lvl >= ACCESS_FROM_STRING.ADMIN ? 1 : 0,
      world_builder: lvl >= ACCESS_FROM_STRING.BUILDER ? 1 : 0,
      world_areabuilder: lvl >= ACCESS_FROM_STRING.AREABUILDER ? 1 : 0,
      world_readonly: lvl >= ACCESS_FROM_STRING.READONLY ? 1 : 0,
      world_booster: store.isUserBoostingWorld(worldId, uid) ? 1 : 0,
    };
    if (isAdmin) roles.sysadmin = 1;
    if (isCsr) roles.csr = 1;
    return roles;
  }

  function buildWorldPublic(worldId) {
    const meta = store.getWorldPublicMeta(worldId);
    if (!meta) return null;
    const clientsMap = {};
    for (const s of clients) {
      if (s.subscriptions.has(`world.${worldId}`)) {
        const uid = s.userId || 'anon';
        clientsMap[s.clientId] = {
          ids: {
            user_id: uid,
            display_name: s.displayName || 'Explorer',
            roles: buildClientRoles(worldId, s, meta),
          },
        };
      }
    }
    return {
      ...meta,
      clients: clientsMap,
    };
  }

  function autoSubscribeUserChannel(session, user) {
    const userChannel = `user.${user.user_id}`;
    addSub(session, userChannel);
    sendChannelMsg(session, userChannel, 'channel_data', {
      sub_id: session.clientId,
      public: user.public,
    });
  }

  function handleSubscribe(session, pakId, channelId) {
    if (typeof channelId !== 'string') {
      return sendAck(session, pakId, 'ERR_INVALID_CHANNEL');
    }
    addSub(session, channelId);

    if (channelId === 'global.global') {
      sendAck(session, pakId, null, {});
      sendChannelMsg(session, channelId, 'channel_data', {
        sub_id: session.clientId,
        public: store.getGlobalState(),
      });
      return;
    }

    if (channelId.startsWith('party.')) {
      const pid = channelId.slice(6);
      let party = parties.get(pid);
      if (!party) {
        party = { external_data: null, participants: {} };
        parties.set(pid, party);
      }
      if (session.userId) {
        party.participants[session.userId] = party.participants[session.userId] || {
          user_id: session.userId,
          display_name: session.displayName,
          world_id: null,
        };
      }
      sendAck(session, pakId, null, {});
      sendChannelMsg(session, channelId, 'channel_data', {
        sub_id: session.clientId,
        public: party,
      });
      broadcastToChannel(channelId, 'apply_channel_data', {
        key: 'public.participants',
        value: party.participants,
      }, session);
      return;
    }

    if (channelId.startsWith('user.')) {
      const uid = channelId.slice(5);
      const user = session.userId
        ? store.ensureUser(uid, session.displayName)
        : store.getUser(uid);
      sendAck(session, pakId, null, {});
      sendChannelMsg(session, channelId, 'channel_data', {
        sub_id: session.clientId,
        public: user ? user.public : {},
      });
      const pres = livePresence.get(uid);
      if (pres) {
        sendChannelMsg(session, channelId, 'presence', {
          [pres.clientId || session.clientId]: {
            active: pres.active,
            state: pres.state,
            payload: pres.payload,
          },
        });
      }
      return;
    }

    if (channelId.startsWith('world.')) {
      const worldId = channelId.slice(6);
      cancelWorldIdleEviction(worldId);
      if (maxPlayers > 0) {
        const activeWorldSessions = [...clients].filter(
          (s) => s !== session && !s.ws.closed && [...s.subscriptions].some((ch) => ch.startsWith('world.'))
        );
        if (activeWorldSessions.length >= maxPlayers) {
          removeSub(session, channelId);
          return sendAck(session, pakId, 'ERR_SERVER_FULL');
        }
      }
      const finishWorldSubscribe = () => {
        if (session.ws.closed || !session.subscriptions.has(channelId)) return;
        const worldPublic = buildWorldPublic(worldId);
        if (!worldPublic) {
          removeSub(session, channelId);
          return sendAck(session, pakId, 'ERR_NOT_FOUND');
        }
        if (!worldPublic.access_public && !session.elevated) {
          const access = store.getUserWorldAccess(worldId, session.userId || 'anon');
          if (!access || access.levelNum < ACCESS_FROM_STRING.SPECTATOR) {
            removeSub(session, channelId);
            return sendAck(session, pakId, 'ERR_ACCESS_DENIED');
          }
        }
        if (session.userId) {
          store.recordRecentWorld(session.userId, worldId);
        }

        sendAck(session, pakId, null, {});
        sendChannelMsg(session, channelId, 'channel_data', {
          sub_id: session.clientId,
          public: worldPublic,
        });

        broadcastToChannel(
          channelId,
          'apply_channel_data',
          {
            key: `public.clients.${session.clientId}`,
            value: worldPublic.clients[session.clientId],
          },
          session
        );

        broadcastToChannel(channelId, 'join', {
          client_id: session.clientId,
          user_id: session.userId || session.clientId,
          display_name: session.displayName || session.userId || session.clientId,
        }, session);
        if (worldPublic && String(worldPublic.owner_id) === String(session.userId) && worldPublic.need_init) {
          const applied = store.finishWorldInit(worldId);
          broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.need_init', value: 0 });
          if (applied) {
            for (const [k, v] of Object.entries(applied)) {
              broadcastToChannel(channelId, 'apply_channel_data', { key: `public.${k}`, value: v });
            }
          }
        }

        sendWorldAccess(session, worldId);
        broadcastEffAccList(worldId);

        sendChannelMsg(session, channelId, 'ent_start', {
          sub_id: session.clientId,
          ent_id: session.entId || 0,
        });

        const schemaPak = new PacketWriter(session.packetDebug);
        schemaPak.writeU8(5); // EntityUpdateCmd.Schema
        schemaPak.writeJSON(ENTITY_SCHEMA);
        schemaPak.writeU8(0); // Terminate
        sendChannelMsg(session, channelId, 'ent_update', schemaPak);

        // Push initial list of existing player entities and persistent world entities (e.g. Llamoos)
        const initialEnts = [];
        for (const s of clients) {
          if (s !== session && s.subscriptions.has(channelId) && s.entId && s.entData) {
            initialEnts.push({ id: s.entId, data: s.entData });
          }
        }
        for (const ent of store.getWorldEntities(worldId)) {
          initialEnts.push(ent);
        }
        if (initialEnts.length) {
          const initPak = new PacketWriter(session.packetDebug);
          initPak.writeU8(6); // EntityUpdateCmd.IsInitialList
          for (const ent of initialEnts) {
            initPak.writeU8(1); // EntityUpdateCmd.Full
            initPak.writeInt(ent.id);
            for (let i = 0; i < ENTITY_SCHEMA.length; i++) {
              const def = ENTITY_SCHEMA[i];
              const val = ent.data[def.n];
              if (val === undefined || val === def.d) continue;
              initPak.writeInt(i + 2);
              writeEntityFieldValue(initPak, def, val);
            }
            initPak.writeInt(0); // EntityFieldSpecial.Terminate
          }
          initPak.writeU8(0); // EntityUpdateCmd.Terminate
          sendChannelMsg(session, channelId, 'ent_update', initPak);
        }

        sendChannelMsg(session, channelId, 'ent_ready', {});

        const gentAdds = [];
        for (const s of clients) {
          if (s.subscriptions.has(channelId) && s.entId && s.entData) {
            const cid = s.lastChunkId !== undefined && s.lastChunkId !== null
              ? s.lastChunkId
              : encodeChunkIdFromPos(s.entData.pos);
            gentAdds.push([s.entId, s.clientId, cid]);
          }
        }
        sendChannelMsg(session, channelId, 'gent_full', encodeGentPacket(session.packetDebug, gentAdds, [], []));
      };

      if (ensureWorldReady) {
        Promise.resolve(ensureWorldReady(worldId)).then(
          () => {
            try {
              finishWorldSubscribe();
            } catch (err) {
              console.error('[worlds-server] World subscribe error:', err);
              removeSub(session, channelId);
              sendAck(session, pakId, 'ERR_WORLD_LOAD');
            }
          },
          () => {
            removeSub(session, channelId);
            sendAck(session, pakId, 'ERR_WORLD_LOAD');
          }
        );
        return;
      }
      finishWorldSubscribe();
      return;
    }

    if (channelId.startsWith('blueprint.')) {
      const bid = channelId.slice(10);
      const bp = store.getBlueprint(bid);
      sendAck(session, pakId, null, {});
      sendChannelMsg(session, channelId, 'channel_data', {
        sub_id: session.clientId,
        public: bp || {},
      });
      if (bp) {
        sendChannelMsg(session, channelId, 'blueprint_data', bp);
      }
      return;
    }

    if (channelId.startsWith('photo.')) {
      const pid = channelId.slice(6);
      const photo = store.getPhoto(pid);
      sendAck(session, pakId, null, {});
      sendChannelMsg(session, channelId, 'channel_data', {
        sub_id: session.clientId,
        public: photo || {},
      });
      return;
    }

    sendAck(session, pakId, null, {});
    sendChannelMsg(session, channelId, 'channel_data', {
      sub_id: session.clientId,
      public: {},
    });
  }

  function handleUnsubscribe(session, pakId, channelId) {
    removeSub(session, channelId);
    if (session.effAccSubs) session.effAccSubs.delete(channelId);
    if (typeof channelId === 'string' && channelId.startsWith('world.')) {
      const wid = channelId.slice(6);
      const oldEntId = session.entId;
      session.entId = 0;
      session.entData = null;
      session.activeRace = null;
      const q = buildQueues.get(wid);
      if (q && session.userId) {
        q.delete(session.userId);
      }
      broadcastEffAccList(wid);
      if (oldEntId) {
        session.lastChunkId = null;
        broadcastToChannel(channelId, 'ent_update', (s) =>
          encodeEntityDeletePacket(s.packetDebug, oldEntId, '')
        );
        broadcastToChannel(channelId, 'gent_diff', (s) =>
          encodeGentPacket(s.packetDebug, [], [], [oldEntId])
        );
      }
      broadcastToChannel(channelId, 'leave', {
        client_id: session.clientId,
        user_id: session.userId || session.clientId,
        display_name: session.displayName || session.userId || session.clientId,
      }, session);
      broadcastToChannel(channelId, 'apply_channel_data', {
        key: `public.clients.${session.clientId}`,
        value: undefined,
      }, session);
      scheduleWorldIdleEviction(wid);
    } else if (typeof channelId === 'string' && channelId.startsWith('party.')) {
      const pid = channelId.slice(6);
      const party = parties.get(pid);
      if (party && session.userId && party.participants[session.userId]) {
        delete party.participants[session.userId];
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.participants.${session.userId}`,
          value: undefined,
        }, session);
      }
    }
    sendAck(session, pakId, null, {});
  }

  function handleUserCmdParse(session, pakId, channelId, uid, cmdStr) {
    const { cmd, rawRest, tokens } = parseCmdString(cmdStr);
    switch (cmd) {
      case 'blueprint_list':
        return sendAck(session, pakId, null, store.listUserBlueprints(uid));

      case 'blueprint_create':
      case 'blueprint_create_named': {
        const wid = tokens[1] || '';
        const bpName = tokens.length > 2 ? rawRest.slice(tokens[1].length).trim().replace(/^["']|["']$/g, '') : '';
        const { blueprint_id, blueprint } = store.createBlueprint(uid, wid, bpName, {
          renamed: cmd === 'blueprint_create_named',
        });
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.blueprints.edit.${blueprint_id}`,
          value: { name: blueprint.name },
        });
        return sendAck(session, pakId, null, { blueprint_id });
      }

      case 'blueprint_rename': {
        const bid = tokens[1];
        const newName = rawRest.slice((tokens[1] || '').length).trim().replace(/^["']|["']$/g, '');
        const bp = store.renameBlueprint(uid, bid, newName);
        if (!bp) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        const userBps = store.listUserBlueprints(uid);
        if (userBps.edit[bid]) {
          broadcastToChannel(channelId, 'apply_channel_data', {
            key: `public.blueprints.edit.${bid}.name`,
            value: bp.name,
          });
        }
        if (userBps.library[bid]) {
          broadcastToChannel(channelId, 'apply_channel_data', {
            key: `public.blueprints.library.${bid}.name`,
            value: bp.name,
          });
        }
        broadcastToChannel(`blueprint.${bid}`, 'apply_channel_data', {
          key: 'public.name',
          value: bp.name,
        });
        broadcastToChannel(`blueprint.${bid}`, 'blueprint_data', bp);
        return sendAck(session, pakId, null, { renamed: true });
      }

      case 'blueprint_publish': {
        const bid = tokens[1];
        const res = store.publishBlueprint(uid, bid);
        if (res.err) return sendAck(session, pakId, res.err);
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.blueprints.edit.${bid}.last_publish`,
          value: res.bid,
        });
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.blueprints.library.${res.bid}`,
          value: { name: res.blueprint.name },
        });
        return sendAck(session, pakId, null, { bid: res.bid });
      }

      case 'blueprint_purge': {
        const bid = tokens[1];
        const bp = store.purgeBlueprint(bid);
        if (bp) {
          broadcastToChannel(`blueprint.${bid}`, 'blueprint_data', bp);
        }
        return sendAck(session, pakId, null, {});
      }

      case 'blueprint_delete': {
        const bid = tokens[1];
        store.deleteBlueprint(uid, bid);
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.blueprints.edit.${bid}`,
          value: undefined,
        });
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.blueprints.library.${bid}`,
          value: undefined,
        });
        return sendAck(session, pakId, null, {});
      }

      case 'blueprint_add': {
        const bid = tokens[1];
        const bp = store.addBlueprintToLibrary(uid, bid);
        if (!bp) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.blueprints.library.${bid}`,
          value: { name: bp.name },
        });
        return sendAck(session, pakId, null, {});
      }

      case 'photo_list':
        return sendAck(session, pakId, null, store.listUserPhotos(uid));

      case 'photo_rename': {
        const pid = tokens[1];
        const title = rawRest.slice((tokens[1] || '').length).trim().replace(/^["']|["']$/g, '');
        if (!pid) return sendAck(session, pakId, 'Usage: /photo_rename <PHOTO_ID> <New Name>');
        const photo = store.renamePhoto(pid, title, session.userId);
        if (photo === false) return sendAck(session, pakId, 'ERR_ACCESS_DENIED');
        if (!photo) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        broadcastToChannel(`photo.${pid}`, 'apply_channel_data', {
          key: 'public.title',
          value: photo.title,
        });
        return sendAck(session, pakId, null, {});
      }

      case 'photo_delete': {
        const pid = tokens[1];
        store.deletePhoto(uid, pid);
        const user = store.ensureUser(uid);
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: 'public.photos',
          value: user.public.photos,
        });
        return sendAck(session, pakId, null, {});
      }

      case 'photo_forget': {
        const pid = tokens[1];
        const nextPhotos = store.forgetPhoto(uid, pid);
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: 'public.photos',
          value: nextPhotos,
        });
        return sendAck(session, pakId, null, {});
      }

      case 'photo_list_add':
      case 'photo_list_remove': {
        const pid = tokens[1];
        const listed = store.setPhotoListed(uid, pid, cmd === 'photo_list_add');
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: 'public.listed_photos',
          value: listed,
        });
        return sendAck(session, pakId, null, {});
      }

      case 'rename': {
        const nextName = rawRest.trim().replace(/^["']|["']$/g, '');
        const res = store.setDisplayName(uid, nextName);
        if (res.err) return sendAck(session, pakId, res.err);
        broadcastUserDisplayName(uid, res.display_name);
        return sendAck(session, pakId, null, { display_name: res.display_name });
      }

      case 'rename_random': {
        const nextName = store.setRandomDisplayName(uid);
        broadcastUserDisplayName(uid, nextName);
        return sendAck(session, pakId, null, { display_name: nextName });
      }

      case 'motd_set': {
        const key = tokens[1];
        if (!key) return sendAck(session, pakId, 'ERR_INVALID_PARAMS');
        const val = parseSettingValue(rawRest.slice(key.length).trim());
        store.setUserMotd(uid, key, val);
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.motd.${key}`,
          value: val,
        });
        return sendAck(session, pakId, null, {});
      }

      case 'headshot_angle': {
        const angle = store.setUserHeadshotAngle(uid, tokens[1]);
        broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.headshot_angle', value: angle });
        return sendAck(session, pakId, null, { headshot_angle: angle });
      }

      case 'friend_add':
      case 'friend_remove':
      case 'friend_block':
      case 'friend_unblock': {
        const target = (tokens[1] || '').toLowerCase();
        if (!target) return sendAck(session, pakId, 'ERR_INVALID_USER');
        let status = FRIEND_STATUS.Added;
        let actionMsg = `Added ${target} as friend`;
        if (cmd === 'friend_remove') {
          status = FRIEND_STATUS.Removed;
          actionMsg = `Removed ${target} from friends`;
        } else if (cmd === 'friend_block') {
          status = FRIEND_STATUS.Blocked;
          actionMsg = `Blocked ${target}`;
        } else if (cmd === 'friend_unblock') {
          status = FRIEND_STATUS.Removed;
          actionMsg = `Unblocked ${target}`;
        }
        const friendEntry = store.setFriendStatus(uid, target, status);
        return sendAck(session, pakId, null, { friend: friendEntry, msg: actionMsg });
      }

      case 'csr_grant': {
        const entId = tokens[1];
        if (!entId) return sendAck(session, pakId, 'ERR_INVALID_ENTITLEMENT');
        const revoke = String(tokens[2] || '').toLowerCase() === 'revoke';
        const nextVal = store.setUserEntitlement(uid, entId, !revoke);
        broadcastToChannel(`user.${uid}`, 'apply_channel_data', {
          key: `public.permissions.owned.${entId}`,
          value: nextVal,
        });
        return sendAck(session, pakId, null, { id: entId, granted: !revoke });
      }

      default: {
        if (cmd.startsWith('privacy_')) {
          const val = parseSettingValue(rawRest);
          store.setUserField(uid, cmd, val);
          broadcastToChannel(channelId, 'apply_channel_data', {
            key: `public.${cmd}`,
            value: val,
          });
        }
        return sendAck(session, pakId, null, {});
      }
    }
  }

  function handleWorldCmdParse(session, pakId, channelId, worldId, uid, cmdStr) {
    const parsed = parseCmdString(cmdStr);
    let cmd = parsed.cmd.toLowerCase();
    const rawRest = parsed.rawRest;
    const tokens = parsed.tokens;

    const CANON_WORLD_ALIASES = {
      setdefaultwaygate: 'waygate_default',
      defaultwaygate: 'waygate_default',
      waygatedefault: 'waygate_default',
      waygateremove: 'waygate_remove',
      worldgems: 'world_gems',
      worldfreepos: 'world_free_pos',
      worldfly: 'world_fly',
      worldchat: 'world_chat',
      worldblueprint: 'world_blueprint',
      worldmob: 'world_mob',
      worldsapling: 'world_sapling',
      worldwaygate: 'world_waygate',
      worldleapgate: 'world_leapgate',
      worldunlimited: 'world_unlimited',
      worldname: 'world_name',
      worlddesc: 'world_desc',
      worldsky: 'world_sky',
      worldlisted: 'world_listed',
      worldpublic: 'world_public',
      worldaccess: 'world_access',
      worldrespawn: 'world_respawn',
      worldtimescale: 'world_time_scale',
      worldtimeoffs: 'world_time_offs',
      worlduservisdist: 'world_user_vis_dist',
      worldchatcooldown: 'world_chat_cooldown',
      worldchatmute: 'world_chat_mute',
      worldinventorysize: 'world_inventory_size',
      worldinventoryreset: 'world_inventory_reset',
      worldinventoryclone: 'world_inventory_clone',
      worldsingleclient: 'world_single_client',
      worldfalldamage: 'world_falldamage',
      worldshownames: 'world_show_names',
      worldphotomove: 'world_photo_move',
      worldtoollock: 'world_tool_lock',
      worlditemdrop: 'world_item_drop',
      worldpropplacement: 'world_prop_placement',
      worldunlimiteditems: 'world_unlimited_items',
      worldgive: 'world_give',
    };
    const noSep = cmd.replace(/[_.]/g, '');
    if (CANON_WORLD_ALIASES[noSep]) cmd = CANON_WORLD_ALIASES[noSep];

    const broadcastRolesForUser = (targetUid) => {
      const m = store.getWorldMeta(worldId);
      if (!m) return;
      for (const s of clients) {
        if (s.subscriptions.has(channelId) && (!targetUid || s.userId === targetUid)) {
          broadcastToChannel(channelId, 'apply_channel_data', {
            key: `public.clients.${s.clientId}.ids.roles`,
            value: buildClientRoles(worldId, s, m),
          });
        }
      }
    };

    if (cmd === 'world_name') {
      const meta = store.getWorldMeta(worldId);
      if (!rawRest) {
        return sendAck(session, pakId, null, `World name: ${meta ? meta.name : 'My World'}`);
      }
      const updated = store.applyWorldSetting(worldId, { name: rawRest || 'My World' });
      if (updated) {
        broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.name', value: updated.name });
        if (updated.owner_id) {
          broadcastToChannel(`user.${updated.owner_id}`, 'apply_channel_data', {
            key: `public.worlds.${worldId}.name`,
            value: updated.name,
          });
        }
      }
      return sendAck(session, pakId, null, `World name set to "${updated ? updated.name : rawRest}"`);
    }

    if (cmd === 'world_load_spinner') {
      if (!rawRest) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_load_spinner = ${(meta && meta.load_spinner) || 'default'}`);
      }
      const clean = rawRest.trim() === 'default' ? undefined : rawRest.trim();
      store.applyWorldSetting(worldId, { load_spinner: clean });
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.load_spinner', value: clean });
      return sendAck(session, pakId, null, { load_spinner: clean || null });
    }

    if (cmd === 'world_info_bg') {
      if (!rawRest) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_info_bg = ${(meta && meta.info_bg) || 'default'}`);
      }
      const clean = rawRest.trim() === 'default' ? undefined : rawRest.trim();
      store.applyWorldSetting(worldId, { info_bg: clean });
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.info_bg', value: clean });
      return sendAck(session, pakId, null, { info_bg: clean || null });
    }

    if (cmd === 'world_boost_icon') {
      if (tokens.length <= 1) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_boost_icon = ${(meta && meta.boost_icon) || 0}`);
      }
      const icon = Math.max(0, Math.min(6, Number(tokens[1]) || 0));
      store.applyWorldSetting(worldId, { boost_icon: icon });
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.boost_icon', value: icon });
      return sendAck(session, pakId, null, { boost_icon: icon });
    }

    if (cmd === 'world_sky') {
      if (!rawRest) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_sky = ${(meta && meta.sky) || 'default'}`);
      }
      const clean = rawRest.trim() === 'default' ? 'default' : parseSettingValue(rawRest.trim());
      store.applyWorldSetting(worldId, { sky: clean });
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.sky', value: clean });
      return sendAck(session, pakId, null, { sky: clean });
    }

    if (cmd === 'world_listed') {
      if (tokens.length <= 1) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_listed = ${meta && meta.access_listed !== undefined ? meta.access_listed : 1}`);
      }
      const val = parseSettingValue(tokens[1]) ? 1 : 0;
      store.applyWorldSetting(worldId, { access_listed: val });
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.access_listed', value: val });
      return sendAck(session, pakId, null, `world_listed set to ${val}`);
    }

    if (cmd === 'world_user_vis_dist') {
      if (tokens.length <= 1) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_user_vis_dist = ${(meta && meta.user_distance) || 0}`);
      }
      const dist = Math.max(0, Number(tokens[1]) || 0);
      store.applyWorldSetting(worldId, { user_distance: dist });
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.user_distance', value: dist });
      return sendAck(session, pakId, null, `world_user_vis_dist set to ${dist}`);
    }

    if (cmd === 'world_time_scale') {
      if (tokens.length <= 1) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_time_scale = ${meta && meta.time_scale !== undefined ? meta.time_scale : 1}`);
      }
      const scale = Number(tokens[1]);
      const safeScale = Number.isFinite(scale) ? scale : 1;
      const updates = { time_scale: safeScale };
      if (tokens[2] !== undefined && Number.isFinite(Number(tokens[2]))) {
        updates.time_offs = Number(tokens[2]);
      }
      store.applyWorldSetting(worldId, updates);
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.time_scale', value: updates.time_scale });
      if (updates.time_offs !== undefined) {
        broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.time_offs', value: updates.time_offs });
      }
      return sendAck(session, pakId, null, `world_time_scale set to ${updates.time_scale}`);
    }

    if (cmd === 'world_time_offs') {
      if (tokens.length <= 1) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_time_offs = ${(meta && meta.time_offs) || 0}`);
      }
      const offs = Number(tokens[1]);
      const safeOffs = Number.isFinite(offs) ? offs : 0;
      store.applyWorldSetting(worldId, { time_offs: safeOffs });
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.time_offs', value: safeOffs });
      return sendAck(session, pakId, null, `world_time_offs set to ${safeOffs}`);
    }

    if (cmd === 'world_unlimited') {
      if (tokens.length <= 1) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_unlimited = ${meta && meta.unlimited ? 1 : 0}`);
      }
      const unlim = Boolean(parseSettingValue(tokens[1]));
      const targetWid = (tokens[2] && String(tokens[2]).trim()) || worldId;
      store.applyWorldSetting(targetWid, { unlimited: unlim });
      broadcastToChannel(`world.${targetWid}`, 'apply_channel_data', { key: 'public.unlimited', value: unlim });
      return sendAck(session, pakId, null, `world_unlimited set to ${unlim ? 1 : 0}`);
    }

    if (cmd === 'world_chat_cooldown') {
      if (tokens.length <= 1) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_chat_cooldown = ${(meta && meta.chat_cooldown) || 0}`);
      }
      const cd = Math.max(0, Math.min(180, Math.round(Number(tokens[1]) || 0)));
      store.applyWorldSetting(worldId, { chat_cooldown: cd });
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.chat_cooldown', value: cd });
      return sendAck(session, pakId, null, `world_chat_cooldown set to ${cd}s`);
    }

    if (cmd === 'world_chat_minimum_account_age') {
      if (tokens.length <= 1) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_chat_minimum_account_age = ${(meta && meta.chat_minimum_account_age) || 0}`);
      }
      const age = Math.max(0, Math.min(1440, Math.round(Number(tokens[1]) || 0)));
      store.applyWorldSetting(worldId, { chat_minimum_account_age: age });
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.chat_minimum_account_age', value: age });
      return sendAck(session, pakId, null, `world_chat_minimum_account_age set to ${age}m`);
    }

    if (WORLD_ACCESS_CMD_TO_FIELD[cmd]) {
      const field = WORLD_ACCESS_CMD_TO_FIELD[cmd];
      if (tokens.length <= 1) {
        const meta = store.getWorldMeta(worldId);
        const cur = meta && meta[field] !== undefined ? meta[field] : 'default';
        const label = ACCESS_TO_STRING[cur] || (cur === 100 ? 'NONE' : (cur === 1 ? 'PUBLIC' : String(cur)));
        return sendAck(session, pakId, null, `${cmd} = ${label} (${cur})`);
      }
      const level = parseAccessSettingLevel(tokens[1]);
      if (level === undefined) {
        return sendAck(
          session,
          pakId,
          `Invalid access level "${tokens[1]}". Use PUBLIC, SPECTATOR, READONLY, AREABUILDER, BUILDER, ADMIN, OWNER, NONE, ON, or OFF.`
        );
      }
      const updates = { [field]: level };
      if (field === 'access_fly') updates._custom_fly = 1;
      store.applyWorldSetting(worldId, updates);
      broadcastToChannel(channelId, 'apply_channel_data', { key: `public.${field}`, value: level });
      const label = ACCESS_TO_STRING[level] || (level === 100 ? 'NONE' : (level === 1 ? 'PUBLIC' : String(level)));
      return sendAck(session, pakId, null, `${cmd} set to ${label} (${level})`);
    }

    if (cmd === 'world_access') {
      const meta = store.getWorldMeta(worldId);
      if (tokens.length <= 1) {
        const defLvl = meta && meta.access_default !== undefined ? meta.access_default : 50;
        const mapCount = meta && meta.access_map ? Object.keys(meta.access_map).length : 0;
        return sendAck(
          session,
          pakId,
          null,
          `Default world access = ${ACCESS_TO_STRING[defLvl] || defLvl} (${defLvl}); per-user overrides = ${mapCount}`
        );
      }
      if (tokens.length === 2) {
        const target = tokens[1];
        if (target.toLowerCase() === 'default') {
          const defLvl = meta && meta.access_default !== undefined ? meta.access_default : 50;
          return sendAck(session, pakId, null, `Default world access = ${ACCESS_TO_STRING[defLvl] || defLvl} (${defLvl})`);
        }
        const cur = (meta && meta.access_map && meta.access_map[target]) || 'DEFAULT';
        return sendAck(session, pakId, null, `${target}: ${cur}`);
      }
      if (tokens[1].toLowerCase() === 'default' && tokens[2]) {
        const level = ACCESS_FROM_STRING[tokens[2].toUpperCase()];
        if (level === undefined) {
          return sendAck(session, pakId, `Invalid access level "${tokens[2]}". Use NONE, SPECTATOR, READONLY, AREABUILDER, BUILDER, or ADMIN.`);
        }
        const updates = {
          access_default: level,
          access_public: level >= 10 ? 1 : 0,
          access_modify: level >= 80 ? 12 : level >= 50 ? 8 : level >= 40 ? 4 : 0,
          access_viewer: (level >= 20 && level < 40) ? 1 : 0,
        };
        store.applyWorldSetting(worldId, updates);
        store.appendWorldAdminLog(worldId, uid, 'change_access', 'default');
        for (const [k, v] of Object.entries(updates)) {
          broadcastToChannel(channelId, 'apply_channel_data', { key: `public.${k}`, value: v });
        }
        for (const s of clients) {
          if (s.subscriptions.has(channelId)) {
            sendWorldAccess(s, worldId);
          }
        }
        broadcastRolesForUser(null);
        broadcastEffAccList(worldId);
        return sendAck(session, pakId, null, `Default world access set to ${tokens[2].toUpperCase()}`);
      } else if (tokens[1] && tokens[2]) {
        const targetUid = tokens[1];
        const res = store.setUserWorldAccess(worldId, targetUid, tokens[2]);
        if (res && res.err) return sendAck(session, pakId, res.err);
        store.appendWorldAdminLog(worldId, uid, 'change_access', targetUid);
        for (const s of clients) {
          if (s.subscriptions.has(channelId) && s.userId === targetUid) {
            sendWorldAccess(s, worldId);
          }
        }
        broadcastRolesForUser(targetUid);
        broadcastEffAccList(worldId);
        return sendAck(session, pakId, null, `Set access for ${targetUid} to ${tokens[2].toUpperCase()}`);
      }
      return sendAck(session, pakId, 'Usage: /world_access [<user_id|default> <LEVEL|DEFAULT>]');
    }

    if (cmd === 'world_public') {
      if (tokens.length <= 1) {
        const meta = store.getWorldMeta(worldId);
        return sendAck(session, pakId, null, `world_public = ${meta && meta.access_public !== undefined ? meta.access_public : 1}`);
      }
      const val = parseSettingValue(tokens[1]) ? 1 : 0;
      store.applyWorldSetting(worldId, { access_public: val });
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.access_public', value: val });
      return sendAck(session, pakId, null, `world_public set to ${val}`);
    }

    if (cmd === 'world_admin_log_fetch' || cmd === 'world_frozen_log_fetch') {
      return sendAck(session, pakId, null, store.getWorldAdminLog(worldId));
    }

    if (cmd === 'world_reward_claim' || cmd === 'world_reward_claim_frozen') {
      const meta = store.getWorldMeta(worldId);
      const reward = (meta && Number(meta.boost_rewards)) || 0;
      if (reward > 0) {
        const nextOrbs = store.creditUserCurrency(uid, 'orb', reward);
        store.applyWorldSetting(worldId, { boost_rewards: 0 });
        broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.boost_rewards', value: 0 });
        broadcastToChannel(`user.${uid}`, 'apply_channel_data', {
          key: 'public.permissions.owned.orb',
          value: nextOrbs,
        });
        broadcastToChannel(`user.${uid}`, 'apply_channel_data', {
          key: 'public.permissions.owned.orbs',
          value: nextOrbs,
        });
      }
      return sendAck(session, pakId, null, { claimed: reward });
    }

    if (cmd === 'world_like') {
      const meta = store.getWorldMeta(worldId);
      const liked = Number(tokens[1] || 0) ? 1 : 0;
      const nextLikes = liked
        ? ((meta && meta.likes) || 0) + 1
        : Math.max(0, ((meta && meta.likes) || 1) - 1);
      store.applyWorldSetting(worldId, { likes: nextLikes });
      broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.likes', value: nextLikes });
      return sendAck(session, pakId, null, { likes: nextLikes });
    }

    if (cmd === 'world_pass_server') {
      const arg = tokens[1] || 'clear';
      const meta = store.setWorldPassword(worldId, arg);
      broadcastToChannel(channelId, 'apply_channel_data', {
        key: 'public.has_password',
        value: meta ? meta.has_password : 0,
      });
      return sendAck(session, pakId, null, meta && meta.has_password ? 'Password updated' : 'Password cleared');
    }

    if (cmd === 'access_token' || cmd === 'world_access_token') {
      if (tokens[1] && tokens[1].toLowerCase() === 'gen') {
        const levelStr = tokens[2] || 'BUILDER';
        const count = Number(tokens[3] || 1);
        const gen = store.generateAccessTokens(worldId, uid, levelStr, count);
        if (!gen) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        if (gen.err) return sendAck(session, pakId, gen.err);
        sendChannelMsg(session, channelId, 'token_gen', gen.tokens);
        return sendAck(session, pakId, null, gen.tokens);
      }
      if (!tokens[1]) {
        return sendAck(session, pakId, 'Usage: /world_access_token <TOKEN> | gen <LEVEL> [count]');
      }
      const redeemed = store.redeemAccessToken(tokens[1], uid);
      if (redeemed.err) return sendAck(session, pakId, redeemed.err);
      sendWorldAccess(session, redeemed.world_id);
      return sendAck(session, pakId, null, redeemed.msg || `Access granted to world ${redeemed.world_id}`);
    }

    if (cmd === 'kick') {
      const targetQuery = (tokens[1] || '').trim().toLowerCase();
      if (!targetQuery) return sendAck(session, pakId, 'Usage: /kick <user_id|display_name>');
      let kicked = 0;
      let kickedLabel = targetQuery;
      for (const s of clients) {
        if (!s.subscriptions.has(channelId) || !s.userId) continue;
        if (s.userId.toLowerCase() === targetQuery || (s.displayName || '').toLowerCase() === targetQuery) {
          kicked++;
          kickedLabel = s.displayName ? `${s.displayName} (${s.userId})` : s.userId;
          sendChannelMsg(s, channelId, 'set_access', {
            level: 0,
            build_level: 0,
            build_wait: 0,
            msg: 'Kicked from world',
          });
        }
      }
      if (!kicked) return sendAck(session, pakId, `Player not found in this world: "${tokens[1]}"`);
      return sendAck(session, pakId, null, `Kicked ${kickedLabel}`);
    }

    if (cmd === 'world_chat_mute') {
      const targetUid = tokens[1];
      const mins = Number(tokens[2] || 0);
      if (!targetUid) return sendAck(session, pakId, 'Usage: /world_chat_mute <user_id> <minutes>');
      const until = store.muteUserInWorld(worldId, targetUid, mins);
      return sendAck(
        session,
        pakId,
        null,
        mins <= 0 ? `Unmuted ${targetUid} in this world` : `Muted ${targetUid} for ${mins} minute(s) (until ${until})`
      );
    }

    if (cmd === 'world_respawn') {
      const meta = store.getWorldMeta(worldId);
      const waygates = (meta && meta.waygates) || {};
      const arg1 = tokens[1] || '';
      const arg1Upper = arg1.toUpperCase();
      const targets = [];
      let dest = 'default';

      if (arg1Upper === 'ALL') {
        dest = tokens[2] || 'default';
        for (const s of clients) {
          if (s.subscriptions.has(channelId)) targets.push(s);
        }
      } else if (arg1Upper === 'OTHERS') {
        dest = tokens[2] || 'default';
        for (const s of clients) {
          if (s.subscriptions.has(channelId) && s !== session) targets.push(s);
        }
      } else if (ACCESS_FROM_STRING[arg1Upper] !== undefined && tokens[1]) {
        const wantLvl = ACCESS_FROM_STRING[arg1Upper];
        dest = tokens[2] || 'default';
        for (const s of clients) {
          if (!s.subscriptions.has(channelId)) continue;
          const acc = store.getUserWorldAccess(worldId, s.userId || 'anon');
          if (acc && acc.levelNum === wantLvl) targets.push(s);
        }
      } else if (arg1Upper === 'USER' && tokens[2]) {
        const targetUid = tokens[2].toLowerCase();
        dest = tokens[3] || 'me';
        for (const s of clients) {
          if (s.subscriptions.has(channelId) && s.userId && s.userId.toLowerCase() === targetUid) targets.push(s);
        }
      } else if (arg1) {
        const onlineMatch = [...clients].filter(
          (s) => s.subscriptions.has(channelId) && (
            (s.userId && s.userId.toLowerCase() === arg1.toLowerCase()) ||
            (s.displayName && s.displayName.toLowerCase() === arg1.toLowerCase())
          )
        );
        if (onlineMatch.length && !waygates[arg1]) {
          targets.push(...onlineMatch);
          dest = tokens[2] || 'default';
        } else {
          targets.push(session);
          dest = arg1;
        }
      } else {
        targets.push(session);
        dest = 'default';
      }

      if (!targets.length) {
        return sendAck(session, pakId, 'No matching online players to respawn.');
      }
      const isMeDest = dest.toLowerCase() === 'me';
      if (isMeDest) {
        // A stationary player may have joined without sending any move packets.
        const pos = session.entData?.pos;
        if (!pos || ![pos[0],pos[1],pos[2]].every(Number.isFinite)) {
          return sendAck(session, pakId, 'Your position is not available yet.');
        }
        const destination = Array.from({length:5},(_,i)=>Number.isFinite(pos[i])?pos[i]:0);
        for (const s of targets) {
          sendChannelMsg(s, channelId, 'set_pos', destination);
        }
        return sendAck(session, pakId, null, `Respawned ${targets.length} player(s) to your position.`);
      }

      const wg = waygates[dest] || waygates.default;
      if (dest !== 'default' && !waygates[dest]) {
        return sendAck(session, pakId, `Unknown Waygate "${dest}".`);
      }
      if (!wg || !wg.pos) {
        return sendAck(session, pakId, 'No Default Waygate found; stand by a Waygate and run /waygate_default.');
      }
      for (const s of targets) {
        sendChannelMsg(s, channelId, 'set_pos_wg', wg.pos);
      }
      return sendAck(session, pakId, null, `Respawned ${targets.length} player(s) to Waygate "${waygates[dest] ? dest : 'default'}".`);
    }

    if (cmd === 'world_inventory_reset') {
      const target = tokens[1] || uid;
      const affected = store.resetWorldUserInventory(worldId, target);
      for (const s of clients) {
        if (s.subscriptions.has(channelId) && affected.includes(s.userId)) {
          sendChannelMsg(s, channelId, 'inventory_needs_refresh', {});
        }
      }
      return sendAck(session, pakId, null, { reset: affected });
    }

    if (cmd === 'world_inventory_clone') {
      const affected = store.cloneWorldUserInventory(worldId, uid);
      for (const s of clients) {
        if (s.subscriptions.has(channelId) && s.userId !== uid && affected.includes(s.userId)) {
          sendChannelMsg(s, channelId, 'inventory_needs_refresh', {});
        }
      }
      return sendAck(session, pakId, null, { cloned: affected });
    }

    if (cmd === 'build_queue_join' || cmd === 'build_queue_leave' || cmd === 'build_queue_kick') {
      let queue = buildQueues.get(worldId);
      if (!queue) {
        queue = new Map();
        buildQueues.set(worldId, queue);
      }
      const targetUid = cmd === 'build_queue_kick' ? (tokens[1] || uid) : uid;
      if (cmd === 'build_queue_join') queue.set(targetUid, Date.now());
      else queue.delete(targetUid);
      broadcastEffAccList(worldId);
      for (const s of clients) {
        if (s.subscriptions.has(channelId)) sendWorldAccess(s, worldId);
      }
      return sendAck(session, pakId, null, {});
    }

    if (cmd === 'build_queue_threshold' || cmd === 'build_queue_afk') {
      const field = cmd === 'build_queue_threshold' ? 'threshold' : 'afk';
      const val = Math.max(0, Number(tokens[1] || 0));
      const meta = store.getWorldMeta(worldId);
      const nextBq = { ...(meta && meta.build_queue ? meta.build_queue : {}), [field]: val };
      store.applyWorldSetting(worldId, { build_queue: nextBq });
      broadcastToChannel(channelId, 'apply_channel_data', {
        key: `public.build_queue.${field}`,
        value: val,
      });
      broadcastEffAccList(worldId);
      return sendAck(session, pakId, null, {});
    }

    if (
      cmd === 'build_queue_automatic' ||
      cmd === 'build_queue_auto_promote' ||
      cmd === 'build_queue_chat' ||
      cmd === 'build_queue_spectate' ||
      cmd === 'build_queue_force_ui'
    ) {
      const meta = store.getWorldMeta(worldId);
      const numVal = Number(tokens[1] || 0) ? 1 : 0;
      const fieldMap = {
        build_queue_automatic: ['manual', numVal ? 0 : 1],
        build_queue_auto_promote: ['autopromote', numVal],
        build_queue_chat: ['mute', numVal ? 0 : 1],
        build_queue_spectate: ['spectate', numVal],
        build_queue_force_ui: ['force_ui', numVal],
      };
      const [bqKey, bqVal] = fieldMap[cmd];
      const nextBq = { ...(meta && meta.build_queue ? meta.build_queue : {}), [bqKey]: bqVal };
      store.applyWorldSetting(worldId, { build_queue: nextBq });
      broadcastToChannel(channelId, 'apply_channel_data', {
        key: `public.build_queue.${bqKey}`,
        value: bqVal,
      });
      return sendAck(session, pakId, null, {});
    }

    if (cmd === 'spotlit_buzzer_set') {
      const chunkId = Number(tokens[1]);
      const posIdx = Number(tokens[2]);
      const spot = store.setSpotlitBuzzer(worldId, chunkId, posIdx);
      if (!spot) return sendAck(session, pakId, 'ERR_NOT_FOUND');
      broadcastToChannel(channelId, 'apply_channel_data', {
        key: 'public.spotlit_buzzer',
        value: spot,
      });
      return sendAck(session, pakId, null, spot);
    }

    if (cmd === 'spotlit_buzzer_remove') {
      store.removeSpotlitBuzzer(worldId);
      broadcastToChannel(channelId, 'apply_channel_data', {
        key: 'public.spotlit_buzzer',
        value: undefined,
      });
      return sendAck(session, pakId, null, {});
    }

    if (cmd === 'group_race_start') {
      const groupRaceId = raceCourseId(tokens[1]);
      const delay = Number(tokens[2] || 0);
      const meta = store.getWorldMeta(worldId);
      if (meta?.owner_id !== uid && !buildClientRoles(worldId, session, meta).sysadmin) return sendAck(session, pakId, 'ERR_ACCESS_DENIED');
      if (!groupRaceId || !Number.isFinite(delay) || delay < 0 || delay > 60000) {
        return sendAck(session, pakId, 'Usage: /group_race_start <course> [countdown in milliseconds, up to 60000]');
      }
      const defWg = meta && meta.waygates && meta.waygates.default;
      const wgPos = defWg?.pos || null;
      const race = {
        hostUid: uid,
        groupRaceId,
        delay,
        wgPos,
        startedAt: Date.now() + delay,
      };
      activeGroupRaces.set(worldId, race);
      broadcastToChannel(channelId, 'world_start_group_race', {
        user_id: uid,
        group_race_id: groupRaceId,
        delay,
        wg_pos: wgPos,
      });
      return sendAck(session, pakId, null, { started: race.startedAt, group_race_id: groupRaceId });
    }

    if (cmd === 'group_race_cancel') {
      const meta = store.getWorldMeta(worldId);
      if (meta?.owner_id !== uid && !buildClientRoles(worldId, session, meta).sysadmin) {
        return sendAck(session, pakId, 'ERR_ACCESS_DENIED');
      }
      activeGroupRaces.delete(worldId);
      broadcastToChannel(channelId, 'world_end_group_race', { host: true });
      return sendAck(session, pakId, null, {});
    }

    if (cmd === 'waygate_default') {
      const meta = store.getWorldMeta(worldId);
      if (!meta) return sendAck(session, pakId, 'ERR_NOT_FOUND');
      let params = null;
      const arg1 = tokens[1];
      if (arg1 && meta.waygates && meta.waygates[arg1] && Array.isArray(meta.waygates[arg1].pos)) {
        const p = meta.waygates[arg1].pos;
        params = { wgid: 'default', chunk_id: p[0], pos_idx: p[1], rot: p[2] || 0 };
      } else if (tokens.length >= 3 && Number.isFinite(Number(tokens[1])) && Number.isFinite(Number(tokens[2]))) {
        params = {
          wgid: 'default',
          chunk_id: Number(tokens[1]),
          pos_idx: Number(tokens[2]),
          rot: Number.isFinite(Number(tokens[3])) ? Number(tokens[3]) : 0,
        };
      } else if (!arg1) {
        const nearest = store.findNearestWaygateProp(worldId, session.lastPos);
        if (!nearest) {
          return sendAck(
            session,
            pakId,
            'No Waygate found within 12 blocks. Stand next to a Waygate or run /waygate_default <wgid>.'
          );
        }
        params = { wgid: 'default', ...nearest };
      } else {
        return sendAck(session, pakId, `Waygate "${arg1}" not found. Usage: /waygate_default [wgid | chunk_id pos_idx [rot]]`);
      }

      const res = store.setWaygate(worldId, params, uid);
      if (!res) return sendAck(session, pakId, 'ERR_NOT_FOUND');
      if (res.err) return sendAck(session, pakId, res.err);
      for (const oldId of res.removedWgids || []) {
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.waygates.${oldId}`,
          value: undefined,
        });
      }
      broadcastToChannel(channelId, 'apply_channel_data', {
        key: `public.waygates.${res.wgid}`,
        value: res.entry,
      });
      if (res.volOps && res.volOps.length) {
        broadcastToChannel(channelId, 'world_trans_apply', { t: [res.volOps] });
      }
      return sendAck(
        session,
        pakId,
        null,
        arg1 && meta.waygates && meta.waygates[arg1]
          ? `Default waygate changed to "${arg1}".`
          : 'Default waygate updated.'
      );
    }

    if (cmd === 'waygate_remove') {
      const wgid = tokens[1];
      if (!wgid) return sendAck(session, pakId, 'Usage: /waygate_remove <wgid>');
      const rem = store.removeWaygate(worldId, wgid);
      if (!rem || rem.err) {
        return sendAck(session, pakId, (rem && rem.err) || 'ERR_NOT_FOUND');
      }
      broadcastToChannel(channelId, 'apply_channel_data', {
        key: `public.waygates.${wgid}`,
        value: undefined,
      });
      return sendAck(session, pakId, null, `Removed Waygate ID "${wgid}".`);
    }

    if (cmd === 'world_volume_add') {
      const minPos = (tokens[1] || '0,0,0').split(',').map(Number);
      const sizePos = (tokens[2] || '16,16,16').split(',').map(Number);
      const maxPos = [
        (minPos[0] || 0) + (sizePos[0] || 16),
        (minPos[1] || 0) + (sizePos[1] || 16),
        (minPos[2] || 0) + (sizePos[2] || 16),
      ];
      const created = store.createVolume(worldId, minPos, maxPos);
      if (!created) return sendAck(session, pakId, 'ERR_NOT_FOUND');
      broadcastToChannel(channelId, 'world_trans_apply', { t: [[created.op]] });
      return sendAck(session, pakId, null, `Created Area ${created.volumeId}`);
    }

    if (cmd === 'world_volume_bounds') {
      const mcid = Number(tokens[1]);
      const vid = tokens[2];
      const minPos = (tokens[3] || '').split(',').map(Number);
      const maxPos = (tokens[4] || '').split(',').map(Number);
      const vol = store.getVolume(worldId, mcid, vid);
      if (!vol) return sendAck(session, pakId, 'ERR_MISSING_MC');
      vol.min = minPos;
      vol.max = maxPos;
      const op = store.setVolume(worldId, mcid, vid, vol);
      broadcastToChannel(channelId, 'world_trans_apply', { t: [[op]] });
      return sendAck(session, pakId, null, 'Area bounds updated');
    }

    if (cmd === 'world_volume_delete') {
      const mcid = Number(tokens[1]);
      const vid = tokens[2];
      const op = store.deleteVolume(worldId, mcid, vid);
      if (!op) return sendAck(session, pakId, 'ERR_NOT_FOUND');
      broadcastToChannel(channelId, 'world_trans_apply', { t: [[op]] });
      return sendAck(session, pakId, null, `Deleted Area ${vid}`);
    }

    if (cmd === 'world_volume_access') {
      const mcid = Number(tokens[1]);
      const vid = tokens[2];
      const vol = store.getVolume(worldId, mcid, vid);
      if (!vol) return sendAck(session, pakId, 'ERR_NOT_FOUND');
      const target = tokens[3];
      const levelStr = tokens[4];
      if (!target) {
        return sendAck(session, pakId, null, JSON.stringify(vol.access || {}));
      }
      if (!levelStr) {
        if (target === 'default') {
          return sendAck(session, pakId, null, `Default access: ${(vol.access && vol.access.default_level) || 20}`);
        }
        const entry = vol.access && vol.access.ids && vol.access.ids[target];
        return sendAck(session, pakId, null, `${target}: ${entry ? entry.level : 'DEFAULT'}`);
      }
      if (levelStr.toUpperCase() === 'DEFAULT') {
        if (target === 'default') {
          return sendAck(session, pakId, 'Specify a role (READONLY, BUILDER, ADMIN, OWNER) for default area access.');
        }
        const op = store.updateVolumeKey(worldId, mcid, vid, `access.ids.${target}`, undefined);
        broadcastToChannel(channelId, 'world_trans_apply', { t: [[op]] });
        return sendAck(session, pakId, null, `Area access reset to default for ${target}`);
      }
      const level = ACCESS_FROM_STRING[levelStr.toUpperCase()];
      if (level === undefined) return sendAck(session, pakId, 'ERR_INVALID_ACCESS');
      let op;
      if (target === 'default') {
        op = store.updateVolumeKey(worldId, mcid, vid, 'access.default_level', level);
      } else {
        op = store.updateVolumeKey(worldId, mcid, vid, `access.ids.${target}`, { level });
      }
      broadcastToChannel(channelId, 'world_trans_apply', { t: [[op]] });
      return sendAck(session, pakId, null, 'Area access updated');
    }

    if (cmd === 'world_volume_property') {
      const mcid = Number(tokens[1]);
      const vid = tokens[2];
      const propKey = tokens[3];
      const propVal = tokens[4];
      const vol = store.getVolume(worldId, mcid, vid);
      if (!vol) return sendAck(session, pakId, 'ERR_NOT_FOUND');
      const val = (!propVal || propVal.toLowerCase() === 'default') ? undefined : propVal;
      const op = store.updateVolumeKey(worldId, mcid, vid, `props.${propKey}`, val);
      broadcastToChannel(channelId, 'world_trans_apply', { t: [[op]] });
      return sendAck(session, pakId, null, 'Area property updated');
    }

    if (cmd === 'world_volume_tag') {
      const mcid = Number(tokens[1]);
      const vid = tokens[2];
      const tag = tokens[3] ? tokens[3].toLowerCase() : '';
      const vol = store.getVolume(worldId, mcid, vid);
      if (!vol) return sendAck(session, pakId, 'ERR_NOT_FOUND');
      vol.tags = Array.isArray(vol.tags) ? vol.tags : [];
      if (!tag) {
        return sendAck(session, pakId, null, vol.tags.length ? vol.tags.join(', ') : 'No tags');
      }
      const idx = vol.tags.indexOf(tag);
      if (idx === -1) vol.tags.push(tag);
      else vol.tags.splice(idx, 1);
      const op = store.updateVolumeKey(worldId, mcid, vid, 'tags', vol.tags);
      broadcastToChannel(channelId, 'world_trans_apply', { t: [[op]] });
      return sendAck(session, pakId, null, `Tags: ${vol.tags.join(', ') || '(none)'}`);
    }

    if (cmd === 'world_volume_state') {
      const mcid = Number(tokens[1]);
      const vid = tokens[2];
      const field = tokens[3] ? tokens[3].toLowerCase() : '';
      const rawVal = tokens[4];
      const vol = store.getVolume(worldId, mcid, vid);
      if (!vol) return sendAck(session, pakId, 'ERR_NOT_FOUND');
      if (!field) {
        return sendAck(session, pakId, null, JSON.stringify(vol.script_state || {}));
      }
      if (rawVal === undefined) {
        return sendAck(session, pakId, null, String((vol.script_state && vol.script_state[field]) || 0));
      }
      const val = parseSettingValue(rawVal);
      const op = store.updateVolumeKey(worldId, mcid, vid, `script_state.${field}`, val || undefined);
      broadcastToChannel(channelId, 'world_trans_apply', { t: [[op]] });
      return sendAck(session, pakId, null, `${field} = ${val}`);
    }

    if (cmd === 'world_volume_reset_prep') {
      const mcid = Number(tokens[1]);
      const vid = tokens[2];
      const vol = store.getVolume(worldId, mcid, vid);
      if (!vol) return sendAck(session, pakId, 'ERR_NOT_FOUND');
      const minChunk = [
        Math.floor((vol.min[0] || 0) / 16),
        Math.floor((vol.min[1] || 0) / 16),
        Math.floor((vol.min[2] || 0) / 16),
      ];
      const maxChunk = [
        Math.max(minChunk[0] + 1, Math.ceil((vol.max[0] || 0) / 16)),
        Math.max(minChunk[1] + 1, Math.ceil((vol.max[1] || 0) / 16)),
        Math.max(minChunk[2] + 1, Math.ceil((vol.max[2] || 0) / 16)),
      ];
      return sendAck(session, pakId, null, {
        mcid,
        volume_id: vid,
        bounds: { min_chunk: minChunk, max_chunk: maxChunk },
      });
    }

    if (cmd === 'world_inventory_size') {
      const nextSize = Math.max(10, Math.min(100, Number(tokens[1]) || 40));
      const ud = store.getWorldUserData(worldId, uid);
      if (ud && ud.inventory) {
        while (ud.inventory.items.length < nextSize) ud.inventory.items.push(null);
        ud.inventory.items.length = nextSize;
        ud.inventory.size = nextSize;
        store.saveWorldUserData(worldId, uid, ud);
      }
      return sendAck(session, pakId, null, `Inventory size: ${nextSize}`);
    }

    if (cmd === 'world_settlement_unlock') {
      const mcid = Number(tokens[1]);
      const settlementId = tokens[2];
      const upgradeKey = tokens[3];
      if (!settlementId || !upgradeKey) return sendAck(session, pakId, 'ERR_INVALID_PARAMS');
      const op = store.unlockSettlementUpgrade(worldId, mcid, settlementId, upgradeKey, uid);
      if (!op) return sendAck(session, pakId, 'ERR_NOT_FOUND');
      broadcastToChannel(channelId, 'world_trans_apply', { t: [[op]] });
      return sendAck(session, pakId, null, { unlocked: upgradeKey });
    }

    if (cmd === 'anim_bypass_enable') {
      return sendAck(session, pakId, null, {});
    }

    if (cmd === 'update_access') {
      sendWorldAccess(session, worldId);
      broadcastEffAccList(worldId);
      return sendAck(session, pakId, null, {});
    }

    if (cmd === 'world_admin_no_ent') {
      const noEnt = Boolean(Number(tokens[1] !== undefined ? tokens[1] : 1));
      session.adminNoEnt = noEnt;
      if (noEnt && session.entId) {
        const oldEntId = session.entId;
        session.entId = 0;
        session.entData = null;
        session.lastChunkId = null;
        broadcastToChannel(channelId, 'ent_update', (s) =>
          encodeEntityDeletePacket(s.packetDebug, oldEntId, '')
        );
        broadcastToChannel(channelId, 'gent_diff', (s) =>
          encodeGentPacket(s.packetDebug, [], [], [oldEntId])
        );
      }
      return sendAck(session, pakId, null, { admin_no_ent: noEnt });
    }

    if (cmd === 'world_unspoil' || cmd === 'world_volume_unspoil') {
      let chunkIds = [];
      if (cmd === 'world_volume_unspoil' && tokens[1] !== undefined && tokens[2] !== undefined) {
        const vol = store.getVolume(worldId, Number(tokens[1]), tokens[2]);
        if (!vol) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        const minCx = Math.floor((vol.min[0] || 0) / 16);
        const minCy = Math.floor((vol.min[1] || 0) / 16);
        const minCz = Math.floor((vol.min[2] || 0) / 16);
        const maxCx = Math.max(minCx + 1, Math.ceil((vol.max[0] || 0) / 16));
        const maxCy = Math.max(minCy + 1, Math.ceil((vol.max[1] || 0) / 16));
        const maxCz = Math.max(minCz + 1, Math.ceil((vol.max[2] || 0) / 16));
        for (let cz = minCz; cz < maxCz; cz++) {
          for (let cy = minCy; cy < maxCy; cy++) {
            for (let cx = minCx; cx < maxCx; cx++) {
              chunkIds.push((cz * 65536 + cy) * 65536 + cx);
            }
          }
        }
      } else {
        chunkIds = tokens.slice(1).map(Number).filter(Number.isFinite);
      }
      const unspoiled = store.unspoilChunks(worldId, chunkIds);
      if (unspoiled.length) {
        broadcastToChannel(channelId, 'world_unspoiled', unspoiled);
        broadcastToChannel(channelId, 'world_unclaimed', unspoiled);
      }
      return sendAck(session, pakId, null, { unspoiled });
    }

    if (cmd === 'world_gems') {
      const arg = tokens[1];
      let count;
      if (!arg || arg.toLowerCase() === 'auto') {
        count = store.countWorldUniqueGems(worldId);
      } else {
        const parsed = Number(arg);
        if (!Number.isFinite(parsed) || parsed < 0 || Math.floor(parsed) !== parsed) {
          return sendAck(session, pakId, 'ERR_INVALID_PARAMS');
        }
        count = parsed;
      }
      store.applyWorldSetting(worldId, { gems: count });
      broadcastToChannel(channelId, 'apply_channel_data', {
        key: 'public.gems',
        value: count,
      });
      return sendAck(session, pakId, null, `World collectible gems set to ${count}${!arg || arg.toLowerCase() === 'auto' ? ' (auto-counted)' : ''}`);
    }

    if (cmd.startsWith('world_')) {
      const field = cmd.slice(6);
      if (!WORLD_ALLOWED_SETTING_FIELDS.has(field)) {
        log(`Unknown world command "${cmdStr}"`);
        return sendAck(session, pakId, `Unknown command: "${cmd}". Type /help to see available commands.`);
      }
      if (tokens.length <= 1) {
        const meta = store.getWorldMeta(worldId);
        const cur = meta ? meta[field] : undefined;
        return sendAck(session, pakId, null, `${cmd} = ${cur === undefined ? '(default)' : cur}`);
      }
      const val = field === 'desc' ? rawRest : parseSettingValue(rawRest);
      const updated = store.applyWorldSetting(worldId, { [field]: val });
      if (updated) {
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.${field}`,
          value: updated[field],
        });
      }
      return sendAck(session, pakId, null, `${cmd} set to ${updated ? updated[field] : val}`);
    }

    return sendAck(session, pakId, `Unknown command: "${cmd}". Type /help to see available commands.`);
  }

  function handleChannelMsg(session, pakId, decoded) {
    let channelId;
    let subMsg;
    let jsonData;
    let reader = null;

    if (decoded.isJson) {
      channelId = decoded.data && decoded.data.channel_id;
      subMsg = decoded.data && decoded.data.msg;
      jsonData = decoded.data ? decoded.data.data : undefined;
    } else {
      reader = decoded.reader;
      channelId = reader.readAnsiString();
      subMsg = reader.readAnsiString();
    }

    if (!channelId || !subMsg) {
      return sendAck(session, pakId, 'ERR_BAD_CHANNEL_MSG');
    }

    if (subMsg === 'cmdparse' && jsonData === 'cmd_list') {
      if (channelId.startsWith('world.')) {
        return sendAck(session, pakId, null, WORLD_SERVER_CMDS);
      }
      if (channelId.startsWith('user.')) {
        return sendAck(session, pakId, null, buildCmdListMap([
          { name: 'rename', help: 'Change your display name', usage: 'Usage: /rename <New Name>' },
          { name: 'rename_random', help: 'Assign yourself a random display name' },
          { name: 'headshot_angle', help: 'Set your portrait camera angle', usage: 'Usage: /headshot_angle <degrees>' },
          { name: 'photo_rename', help: 'Rename a photo', usage: 'Usage: /photo_rename <PHOTO_ID> <Title>', access_show: ['hidden'] },
          { name: 'blueprint_rename', help: 'Rename a blueprint', usage: 'Usage: /blueprint_rename <BP_ID> <New Name>', access_show: ['hidden'] },
        ]));
      }
      return sendAck(session, pakId, null, {});
    }

    if (channelId.startsWith('user.')) {
      const uid = channelId.slice(5);
      if (subMsg === 'redeem_free_daily_gems') {
        const amount = reader ? reader.readInt() : 3;
        const nextGems = store.creditUserCurrency(uid, 'gems', amount > 0 ? amount : 3);
        const nowMs = Date.now();
        store.setUserChannelData(uid, 'public.redeems.daily_free_gem_time', nowMs);
        broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.permissions.owned.gem', value: nextGems });
        broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.permissions.owned.gems', value: nextGems });
        broadcastToChannel(channelId, 'apply_channel_data', { key: 'public.redeems.daily_free_gem_time', value: nowMs });
        return sendAck(session, pakId, null, {});
      }

      if (subMsg === 'costume_set') {
        const costume = store.setUserCostume(uid, jsonData);
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: 'public.costume',
          value: costume,
        });
        if (session.entData && session.entId) {
          session.entData.costume = costume;
          for (const ch of session.subscriptions) {
            if (ch.startsWith('world.')) {
              broadcastToChannel(ch, 'ent_update', (s) =>
                encodeEntityDiffPacket(s.packetDebug, session.entId, { costume })
              );
            }
          }
        }
        return sendAck(session, pakId, null, {});
      }

      if (subMsg === 'user_world_boost') {
        const worldId = reader ? reader.readAnsiString() : String((jsonData && jsonData.world_id) || '');
        if (reader && !reader.ended()) reader.readAnsiString(); // source
        const boosted = store.boostWorld(worldId, uid);
        if (!boosted) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        broadcastToChannel(`world.${worldId}`, 'apply_channel_data', {
          key: 'public.boost_count',
          value: boosted.boost_count,
        });
        broadcastToChannel(`world.${worldId}`, 'apply_channel_data', {
          key: 'public.boosters',
          value: boosted.boosters,
        });
        broadcastToChannel(`world.${worldId}`, 'apply_channel_data', {
          key: 'public.boost_rewards',
          value: boosted.boost_rewards,
        });
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.boosts.${worldId}`,
          value: boosted.user_boost,
        });
        return sendAck(session, pakId, null, boosted);
      }

      if (subMsg === 'photo_query') {
        const pid = typeof jsonData === 'string'
          ? jsonData
          : (jsonData && jsonData.photo_id) || (reader && !reader.ended() ? reader.readAnsiString() : '');
        const photo = store.getPhoto(pid);
        const ownerUser = store.getUser(uid);
        const listedArr = ownerUser && ownerUser.public && Array.isArray(ownerUser.public.listed_photos)
          ? ownerUser.public.listed_photos
          : [];
        return sendAck(session, pakId, null, {
          known: Boolean(photo && photo.owner_id === uid),
          listed: listedArr.indexOf(pid),
        });
      }

      if (subMsg === 'cmdparse') {
        const cmdStr = typeof jsonData === 'string'
          ? jsonData
          : (jsonData && jsonData.cmd) || (reader && !reader.ended() ? reader.readString() : '');
        return handleUserCmdParse(session, pakId, channelId, uid, cmdStr);
      }

      if (subMsg === 'friend_list') {
        return sendAck(session, pakId, null, store.getFriends(uid));
      }

      if (subMsg === 'friend_auto_update') {
        if (reader) {
          reader.readAnsiString(); // provider
          let extId;
          while (!reader.ended() && (extId = reader.readAnsiString())) {
            // external IDs list (not locally mapped)
          }
          let autoUid;
          while (!reader.ended() && (autoUid = reader.readAnsiString())) {
            store.setFriendStatus(uid, autoUid.toLowerCase(), FRIEND_STATUS.AddedAuto);
          }
        } else if (jsonData && Array.isArray(jsonData.user_ids)) {
          for (const autoUid of jsonData.user_ids) {
            store.setFriendStatus(uid, String(autoUid).toLowerCase(), FRIEND_STATUS.AddedAuto);
          }
        }
        return sendAck(session, pakId, null, store.getFriends(uid));
      }

      if (subMsg === 'presence_set') {
        const active = reader ? reader.readInt() : ((jsonData && jsonData.active) || 1);
        const state = reader ? reader.readAnsiString() : ((jsonData && jsonData.state) || '');
        const payload = reader ? reader.readJSON() : (jsonData ? jsonData.payload : null);
        const platform = reader ? reader.readAnsiString() : ((jsonData && jsonData.platform) || 'web');
        let currentWorldId = (payload && payload.world_id) || null;
        let currentPos = session.lastPos || null;
        if (!currentWorldId) {
          for (const ch of session.subscriptions) {
            if (ch.startsWith('world.')) {
              currentWorldId = ch.slice(6);
              break;
            }
          }
        }
        if (!currentPos && session.entData && Array.isArray(session.entData.pos)) {
          currentPos = session.entData.pos;
        }
        livePresence.set(uid, {
          clientId: session.clientId,
          active,
          state,
          payload,
          platform,
          world_id: currentWorldId,
          pos: currentPos,
          updated_at: Date.now(),
        });
        broadcastToChannel(channelId, 'presence', {
          [session.clientId]: { active, state, payload },
        });
        return sendAck(session, pakId, null, {});
      }

      if (subMsg === 'worldpos_get') {
        if (reader && !reader.ended()) reader.readAnsiString(); // requesterWorldId
        const pres = livePresence.get(uid);
        if (pres && (pres.active === 3 || pres.active === 4)) {
          return sendAck(session, pakId, null, null);
        }
        let worldId = pres && pres.world_id;
        let pos = pres && pres.pos;
        if (!worldId) {
          for (const s of clients) {
            if (s.userId === uid) {
              for (const ch of s.subscriptions) {
                if (ch.startsWith('world.')) {
                  worldId = ch.slice(6);
                  pos = s.lastPos || (s.entData && s.entData.pos) || [0, 0, 100];
                  break;
                }
              }
            }
            if (worldId) break;
          }
        }
        if (!worldId) return sendAck(session, pakId, null, null);
        return sendAck(session, pakId, null, {
          world_id: worldId,
          pos: pos || [0, 0, 100],
        });
      }

      if (subMsg === 'login_reward_claim') {
        const rewardId = reader
          ? (reader.ended() ? '' : reader.readString())
          : (typeof jsonData === 'string' ? jsonData : String((jsonData && jsonData.reward_id) || ''));
        if (!rewardId) return sendAck(session, pakId, 'ERR_INVALID_REWARD');
        const res = store.claimLoginReward(uid, rewardId, 5);
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.login_rewards.${rewardId}`,
          value: 1,
        });
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: 'public.permissions.owned.gem',
          value: res.gem,
        });
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: 'public.permissions.owned.gems',
          value: res.gems || res.gem,
        });
        return sendAck(session, pakId, null, { claimed: rewardId, gem: res.gem });
      }

      if (subMsg === 'gift_send_start') {
        const amount = reader ? reader.readInt() : Number((jsonData && jsonData.amount) || 0);
        const targetUid = reader ? reader.readString() : String((jsonData && jsonData.user_id) || '');
        if (!targetUid || !amount || amount <= 0) {
          return sendAck(session, pakId, 'ERR_INVALID_GIFT');
        }
        const nextOrb = store.creditUserCurrency(targetUid, 'orb', amount);
        broadcastToChannel(`user.${targetUid}`, 'apply_channel_data', {
          key: 'public.permissions.owned.orb',
          value: nextOrb,
        });
        broadcastToChannel(`user.${targetUid}`, 'apply_channel_data', {
          key: 'public.permissions.owned.orbs',
          value: nextOrb,
        });
        return sendAck(session, pakId, null, { sent: amount, target: targetUid, orb: nextOrb });
      }

      if (subMsg === 'ban') {
        const banned = !(jsonData && jsonData.revoke);
        store.setUserAccountBan(uid, banned);
        if (banned) {
          for (const s of [...clients]) {
            if (s.userId === uid) {
              for (const ch of s.subscriptions) {
                if (ch.startsWith('world.')) {
                  sendChannelMsg(s, ch, 'set_access', { level: 0, msg: 'Account banned' });
                }
              }
            }
          }
        }
        return sendAck(session, pakId, null, banned ? `Banned account ${uid}` : `Unbanned account ${uid}`);
      }

      if (subMsg === 'mute') {
        const mins = Number((jsonData && jsonData.time) || 0);
        const until = store.setUserAccountMute(uid, mins);
        return sendAck(
          session,
          pakId,
          null,
          mins <= 0 ? `Unmuted account ${uid}` : `Muted account ${uid} for ${mins} minute(s) (until ${until})`
        );
      }

      if (subMsg === 'purchase_gems' || subMsg === 'purchase_orbs') {
        const productId = reader
          ? reader.readAnsiString()
          : String((jsonData && (jsonData.product_id || jsonData.id)) || '');
        const qty = reader
          ? (reader.ended() ? 1 : reader.readInt())
          : Math.max(1, Number((jsonData && jsonData.quantity) || 1));
        const res = store.grantFreePurchase(uid, productId, qty);
        for (const [k, v] of Object.entries(res.granted)) {
          broadcastToChannel(channelId, 'apply_channel_data', {
            key: `public.permissions.owned.${k}`,
            value: v,
          });
        }
        if (res.photo_showcase_size || productId === 'extra_photo_showcase' || productId === 'photo_showcase_slot') {
          broadcastToChannel(channelId, 'apply_channel_data', {
            key: 'public.permissions.photo_showcase_size',
            value: res.photo_showcase_size || 8,
          });
        }
        for (const spentKey of ['gem_spent', 'gems_spent', 'orb_spent', 'orbs_spent', 'boost_token_spent', 'orbs_ineligible']) {
          broadcastToChannel(channelId, 'apply_channel_data', {
            key: `public.${spentKey}`,
            value: 0,
          });
        }
        return sendAck(session, pakId, null, res);
      }

      if (subMsg === 'gem_bonus') {
        if (reader && !reader.ended()) reader.readAnsiString(); // token
        const nextGems = store.creditUserCurrency(uid, 'gem', 10);
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: 'public.permissions.owned.gem',
          value: nextGems,
        });
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: 'public.permissions.owned.gems',
          value: nextGems,
        });
        return sendAck(session, pakId, null, { claimed: 10, gem: nextGems });
      }

      if (subMsg === 'grant') {
        const entId = jsonData && jsonData.id;
        const revoke = Boolean(jsonData && jsonData.revoke);
        if (!entId) return sendAck(session, pakId, 'ERR_INVALID_ENTITLEMENT');
        const nextVal = store.setUserEntitlement(uid, entId, !revoke);
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.permissions.owned.${entId}`,
          value: nextVal,
        });
        return sendAck(session, pakId, null, { id: entId, granted: !revoke });
      }

      if (subMsg === 'csr_admin_to_user') {
        if (reader) reader.readJSON(); // caller access
        const cmdStr = reader
          ? reader.readString()
          : String((jsonData && jsonData.cmd) || '');
        if (reader && !reader.ended()) reader.readAnsiString(); // target clientId
        let targetWorld = null;
        for (const s of clients) {
          if (s.userId === uid) {
            for (const ch of s.subscriptions) {
              if (ch.startsWith('world.')) {
                targetWorld = ch;
                break;
              }
            }
          }
          if (targetWorld) break;
        }
        const { cmd } = parseCmdString(cmdStr);
        if (targetWorld && (cmd.startsWith('world_') || cmd.startsWith('build_queue_') || cmd === 'kick' || cmd === 'update_access')) {
          return handleWorldCmdParse(session, pakId, targetWorld, targetWorld.slice(6), uid, cmdStr);
        }
        return handleUserCmdParse(session, pakId, channelId, uid, cmdStr);
      }

      if (subMsg === 'purchase_external' || subMsg === 'video_ad_start' || subMsg === 'video_ad_finish') {
        return sendAck(session, pakId, null, { free: true, ok: true });
      }

      return sendAck(session, pakId, null, {});
    }

    if (channelId === 'global.global') {
      if (subMsg === 'motd_server_set') {
        const text = typeof jsonData === 'string'
          ? jsonData
          : (reader && !reader.ended() ? reader.readString() : String(jsonData || ''));
        const gs = store.setGlobalMotd(text);
        broadcastToChannel('global.global', 'apply_channel_data', {
          key: 'public',
          value: gs,
        });
        return sendAck(session, pakId, null, gs);
      }
      if (subMsg === 'cmdparse') {
        const cmdStr = typeof jsonData === 'string'
          ? jsonData
          : (jsonData && jsonData.cmd) || (reader && !reader.ended() ? reader.readString() : '');
        const { cmd, rawRest } = parseCmdString(cmdStr);
        if (cmd === 'worldlist_content') {
          try {
            const parsed = JSON.parse(rawRest || '{}');
            store.setGlobalField('worldlist_content', parsed);
            broadcastToChannel('global.global', 'apply_channel_data', {
              key: 'public.worldlist_content',
              value: parsed,
            });
            return sendAck(session, pakId, null, { ok: true });
          } catch (_) {
            return sendAck(session, pakId, 'ERR_INVALID_JSON');
          }
        }
      }
      return sendAck(session, pakId, null, {});
    }

    if (channelId.startsWith('party.')) {
      const pid = channelId.slice(6);
      let party = parties.get(pid);
      if (!party) {
        party = { external_data: null, participants: {} };
        parties.set(pid, party);
      }
      if (subMsg === 'set_user_world' && session.userId) {
        const wid = jsonData ? String(jsonData) : null;
        party.participants[session.userId] = {
          user_id: session.userId,
          display_name: session.displayName,
          world_id: wid,
        };
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.participants.${session.userId}`,
          value: party.participants[session.userId],
        });
      } else if (subMsg === 'set_external_party_data') {
        party.external_data = jsonData || null;
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: 'public.external_data',
          value: party.external_data,
        });
      }
      return sendAck(session, pakId, null, {});
    }

    if (channelId.startsWith('photo.')) {
      const pid = channelId.slice(6);
      if (subMsg === 'photo_rename') {
        const title = reader ? reader.readString() : (typeof jsonData === 'string' ? jsonData : '');
        const photo = store.renamePhoto(pid, title, session.userId);
        if (photo === false) return sendAck(session, pakId, 'ERR_ACCESS_DENIED');
        if (!photo) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: 'public.title',
          value: photo.title,
        });
        return sendAck(session, pakId, null, {});
      }
      return sendAck(session, pakId, null, {});
    }

    if (!channelId.startsWith('world.')) {
      return sendAck(session, pakId, null, {});
    }

    const worldId = channelId.slice(6);
    const uid = session.userId || 'anon';

    switch (subMsg) {
      case 'get_user2': {
        const targetUid = reader ? reader.readAnsiString() : (jsonData && jsonData.user_id) || uid;
        const subKey = reader ? reader.readAnsiString() : (jsonData && jsonData.key) || '';
        const userData = store.getWorldUserData(worldId, targetUid || uid);
        if (!userData) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        return sendAck(session, pakId, null, subKey ? userData[subKey] : userData);
      }

      case 'set_user': {
        const key = jsonData && jsonData.key;
        const value = jsonData ? jsonData.value : undefined;
        if (key) {
          store.setWorldUserKeys(worldId, uid, { [key]: value });
        }
        return sendAck(session, pakId, null, {});
      }

      case 'set_user_batch': {
        const updates = {};
        while (reader && !reader.ended()) {
          const k = reader.readAnsiString();
          if (!k) break;
          updates[k] = reader.readJSON();
        }
        store.setWorldUserKeys(worldId, uid, updates);
        return sendAck(session, pakId, null, {});
      }

      case 'world_continent_load': {
        const cid = reader ? reader.readInt() : Number(jsonData || 0);
        const buf = store.loadContinent(worldId, cid);
        if (!buf) {
          return sendAck(session, pakId, 'ERR_CONTINENT_NEED_GEN');
        }
        session.chunked.sendFileToClient(
          (m, pak, cb) => sendRpc(session, m, pak, true, cb),
          () => session.packetDebug,
          buf,
          'application/octet-stream',
          (err, clientFileId) => {
            if (err) return sendAck(session, pakId, err);
            return sendAck(session, pakId, null, clientFileId);
          }
        );
        return;
      }

      case 'mc_sub': {
        const sub = (jsonData && jsonData.sub) || [];
        const list = sub.map((mcid) => store.getMegaChunk(worldId, mcid)).filter(Boolean);
        sendAck(session, pakId, null, {});
        if (list.length) {
          sendChannelMsg(session, channelId, 'mc', { list });
        }
        return;
      }

      case 'mc2d_sub': {
        const sub = (jsonData && jsonData.sub) || [];
        const list = sub.map((mcid) => store.getMegaChunk2D(worldId, mcid)).filter(Boolean);
        sendAck(session, pakId, null, {});
        if (list.length) {
          sendChannelMsg(session, channelId, 'mc2d', { list });
        }
        return;
      }

      case 'mchc_sub': {
        const sub = (jsonData && jsonData.sub) || [];
        const list = sub.map((mcid) => store.getMegaChunkHC(worldId, mcid)).filter(Boolean);
        sendAck(session, pakId, null, {});
        if (list.length) {
          sendChannelMsg(session, channelId, 'mchc', { list });
        }
        return;
      }

      case 'world_zmap': {
        store.saveZMaps(worldId, jsonData);
        return sendAck(session, pakId, null, {});
      }

      case 'vd_get': {
        const chunkIds = Array.isArray(jsonData) ? jsonData : [];
        const out = chunkIds.map((cid) => store.getSerializedChunk(worldId, cid));
        return sendAck(session, pakId, null, out);
      }

      case 'vd_get_tile':
      case 'get_vox': {
        let cid;
        let posIdx;
        if (Array.isArray(jsonData)) {
          cid = jsonData[0];
          posIdx = jsonData[1];
        } else if (jsonData && typeof jsonData === 'object') {
          cid = jsonData.chunk_id;
          posIdx = jsonData.pos_idx;
        }
        const info = store.getVoxelInfo(worldId, cid, posIdx || 0);
        return sendAck(session, pakId, null, info);
      }

      case 'claim': {
        const chunkIds = Array.isArray(jsonData) ? jsonData : [];
        return sendAck(session, pakId, null, new Array(chunkIds.length).fill(1));
      }

      case 'unclaim': {
        return sendAck(session, pakId, null, {});
      }

      case 'waygate_set': {
        const params = jsonData || {};
        const res = store.setWaygate(worldId, params, uid);
        if (!res) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        if (res.err) return sendAck(session, pakId, res.err);
        const { wgid, entry, isSettlement, volOps, removedWgids } = res;
        for (const oldId of removedWgids || []) {
          broadcastToChannel(channelId, 'apply_channel_data', {
            key: `public.waygates.${oldId}`,
            value: undefined,
          });
        }
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.waygates.${wgid}`,
          value: entry,
        });
        if (volOps && volOps.length) {
          broadcastToChannel(channelId, 'world_trans_apply', { t: [volOps] });
        }
        return sendAck(session, pakId, null, {
          msg: `Waygate ${wgid} set`,
          wg: wgid,
          home: isSettlement ? wgid : undefined,
        });
      }

      case 'waygate_mod': {
        const { wgid = 'default', key, value } = jsonData || {};
        const entry = store.modWaygate(worldId, wgid, key, value);
        if (!entry) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        if (entry.err) return sendAck(session, pakId, entry.err);
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: `public.waygates.${wgid}`,
          value: entry,
        });
        return sendAck(session, pakId, null, {});
      }

      case 'world_init_finished': {
        const applied = store.finishWorldInit(worldId);
        broadcastToChannel(channelId, 'apply_channel_data', {
          key: 'public.need_init',
          value: 0,
        });
        if (applied) {
          for (const [k, v] of Object.entries(applied)) {
            broadcastToChannel(channelId, 'apply_channel_data', {
              key: `public.${k}`,
              value: v,
            });
          }
        }
        return sendAck(session, pakId, null, null);
      }

      case 'world_trans':
      case 'world_trans_ro': {
        const transAcc = store.getUserWorldAccess(worldId, uid);
        const wMeta = store.getWorldMeta(worldId);
        if ((!transAcc || transAcc.levelNum < 40) && !(wMeta && wMeta.need_init && wMeta.owner_id === uid)) {
          return sendAck(session, pakId, 'ERR_ACCESS_DENIED');
        }
        const tset = jsonData || {};
        const { results, newlySpoiled, broadcastT, gemsCount } = store.applyWorldTrans(worldId, uid, tset);
        for (const cid of newlySpoiled) {
          broadcastToChannel(channelId, 'world_spoiled', cid);
        }
        if (broadcastT && broadcastT.length) {
          broadcastToChannel(channelId, 'world_trans_apply', { t: broadcastT });
        }
        if (gemsCount !== undefined) {
          broadcastToChannel(channelId, 'apply_channel_data', {
            key: 'public.gems',
            value: gemsCount,
          });
        }
        return sendAck(session, pakId, null, results);
      }

      case 'ent_join': {
        const joinData = jsonData || {};
        const user = store.getUser(uid);
        if (!joinData.want_no_ent && !session.adminNoEnt) {
          const hadEnt = Boolean(session.entId);
          const entId = session.entId || allocatePlayerEntId(worldId);
          session.entId = entId;
          const entData = {
            type: 'player',
            type_id: 'player',
            pos: Array.isArray(joinData.pos) ? joinData.pos : [0, 0, 100, 0, 0, 0],
            speed: 0,
            anim: 0,
            user_id: uid,
            display_name: session.displayName || 'Explorer',
            costume: (user && user.public && user.public.costume) || { name: 'villager_1' },
          };
          session.entData = entData;
          session.lastChunkId = encodeChunkIdFromPos(entData.pos);
          sendChannelMsg(session, channelId, 'ent_id_change', {
            sub_id: session.clientId,
            ent_id: entId,
          });
          broadcastToChannel(channelId, 'ent_update', (s) =>
            hadEnt
              ? encodeEntityDiffPacket(s.packetDebug, entId, entData)
              : encodeEntityFullPacket(s.packetDebug, entId, entData)
          );
          broadcastToChannel(channelId, 'gent_diff', (s) =>
            encodeGentPacket(s.packetDebug, [[entId, session.clientId, session.lastChunkId]], [], [])
          );
        }
        return sendAck(session, pakId, null, null);
      }

      case 'move': {
        if (jsonData && jsonData.pos) {
          session.lastPos = jsonData.pos;
          const pres = livePresence.get(uid);
          if (pres) {
            pres.world_id = worldId;
            pres.pos = jsonData.pos;
          }
        }
        if (session.entData && jsonData) {
          Object.assign(session.entData, jsonData);
          if (session.entId) {
            broadcastToChannel(channelId, 'ent_update', (s) =>
              encodeEntityDiffPacket(s.packetDebug, session.entId, jsonData),
              session
            );
            if (jsonData.pos) {
              const nextChunkId = encodeChunkIdFromPos(jsonData.pos);
              if (nextChunkId !== session.lastChunkId) {
                session.lastChunkId = nextChunkId;
                broadcastToChannel(channelId, 'gent_diff', (s) =>
                  encodeGentPacket(s.packetDebug, [], [[session.entId, nextChunkId]], [])
                );
              }
            }
          }
        }
        return sendAck(session, pakId, null, null);
      }

      case 'ent_action_list': {
        const count = reader ? reader.readInt() : 0;
        const results = [];
        for (let i = 0; i < count; i++) {
          const flags = reader.readInt();
          const actionId = reader.readAnsiString();
          let predField = null;
          let predExpected = '';
          if (flags & EALF_HAS_PREDICATE) {
            predField = reader.readAnsiString();
            predExpected = reader.readAnsiString();
          }
          const targetEntId = (flags & EALF_HAS_ENT_ID) ? reader.readInt() : session.entId;
          const existingEnt = targetEntId ? findWorldEntity(worldId, targetEntId) : null;
          const payload = (flags & EALF_HAS_PAYLOAD) ? reader.readJSON() : null;
          const assignments = {};
          if (flags & EALF_HAS_ASSIGNMENTS) {
            let fieldId;
            while ((fieldId = reader.readInt())) {
              const isDefault = fieldId === 1;
              if (isDefault) {
                fieldId = reader.readInt();
                const def = ENTITY_SCHEMA[fieldId - 2];
                if (def) {
                  assignments[def.n] = def.d;
                }
              } else {
                const def = ENTITY_SCHEMA[fieldId - 2];
                if (def) {
                  const prevVal = existingEnt && existingEnt.data ? existingEnt.data[def.n] : undefined;
                  assignments[def.n] = readEntityFieldValue(reader, def, prevVal);
                }
              }
            }
          }

          if (predField && existingEnt && ((existingEnt.data && existingEnt.data[predField]) || '') !== predExpected) {
            results.push({ err: 'ERR_FIELD_MISMATCH' });
            continue;
          }

          let transResp;
          if (payload && payload.tset) {
            const applied = store.applyWorldTrans(worldId, uid, payload.tset);
            for (const cid of applied.newlySpoiled) {
              broadcastToChannel(channelId, 'world_spoiled', cid);
            }
            if (applied.broadcastT && applied.broadcastT.length) {
              broadcastToChannel(channelId, 'world_trans_apply', { t: applied.broadcastT });
            }
            transResp = applied.results;
          }

          if (actionId === 'trap_release') {
            const entType = TRAP_ID_TO_ENT_TYPE[payload && payload.trap_id] || 'llamoo';
            const rawPos = (payload && Array.isArray(payload.pos)) ? payload.pos : [0, 0, 100, 0];
            const entPos = [
              Number(rawPos[0]) || 0,
              Number(rawPos[1]) || 0,
              Number(rawPos[2]) || 0,
              Number(rawPos[3]) || 0,
              Number(rawPos[4]) || 0,
              Number(rawPos[5]) || 0,
            ];
            const created = store.createWorldEntity(worldId, {
              type: entType,
              type_id: entType,
              pos: entPos,
              speed: 0,
              anim: 0,
              seed: Math.floor(1 + Math.random() * 1000000),
              happy: 0,
              milk_left: 0,
              feed_time: 0,
              groom_time: 0,
              costume: { name: entType },
              ...(payload && payload.data ? payload.data : {}),
            }, getOccupiedEntityIds(worldId));
            broadcastToChannel(channelId, 'ent_update', (s) =>
              encodeEntityFullPacket(s.packetDebug, created.id, created.data)
            );
            results.push({
              data: {
                new_ent_id: created.id,
                ...(transResp ? { trans_resp: transResp } : {}),
              },
            });
            continue;
          }

          if (actionId === 'entremove') {
            const reason = (payload && payload.delete_reason) || '';
            if (targetEntId) {
              store.deleteWorldEntity(worldId, targetEntId);
              broadcastToChannel(channelId, 'ent_update', (s) =>
                encodeEntityDeletePacket(s.packetDebug, targetEntId, reason)
              );
            }
            results.push(transResp ? { data: transResp } : {});
            continue;
          }

          if (targetEntId) {
            const ent = existingEnt;
            if (!ent) {
              results.push({ err: 'ERR_INVALID_ENT_ID' });
              continue;
            }
            if (Object.keys(assignments).length) {
              for (const [k, v] of Object.entries(assignments)) {
                if (v === undefined) delete ent.data[k];
                else ent.data[k] = v;
              }
              if (ent.isPersistentMob) {
                store.updateWorldEntity(worldId, targetEntId, assignments);
              }
            }
            if (payload && payload.delete_reason !== undefined && actionId === 'statetrans') {
              store.deleteWorldEntity(worldId, targetEntId);
              broadcastToChannel(channelId, 'ent_update', (s) =>
                encodeEntityDeletePacket(s.packetDebug, targetEntId, payload.delete_reason || '')
              );
            } else if (Object.keys(assignments).length) {
              const except = actionId === 'move' ? session : null;
              broadcastToChannel(channelId, 'ent_update', (s) =>
                encodeEntityDiffPacket(s.packetDebug, targetEntId, assignments),
                except
              );
            }
          }

          results.push(transResp ? { data: transResp } : {});
        }
        return sendAck(session, pakId, null, results);
      }

      case 'run_script3': {
        if (!reader) return sendAck(session, pakId, 'ERR_BAD_PACKET');
        const out = executeRunScript3({
          store,
          worldId,
          session,
          worldEntGen: 1,
          getEntityById: (eid) => findWorldEntity(worldId, eid),
          reader,
        });
        if (out.err) {
          return sendAck(session, pakId, out.err);
        }
        if (out.transOps && out.transOps.length) {
          broadcastToChannel(channelId, 'world_trans_apply', { t: [out.transOps] });
        }
        if (out.userDataUpdates && out.userDataUpdates.length) {
          for (const upd of out.userDataUpdates) {
            sendChannelMsg(session, channelId, 'set_user_data', upd);
          }
        }
        if (out.chatEntries && out.chatEntries.length) {
          for (const entry of out.chatEntries) {
            store.appendWorldChat(worldId, entry);
            broadcastToChannel(channelId, 'chat', entry);
          }
        }
        if (out.entUpdates && out.entUpdates.length) {
          for (const eu of out.entUpdates) {
            if (eu.isPersistentMob) {
              store.updateWorldEntity(worldId, eu.entId, eu.fields);
            }
            broadcastToChannel(channelId, 'ent_update', (s) =>
              encodeEntityDiffPacket(s.packetDebug, eu.entId, eu.fields)
            );
          }
        }
        return sendAck(session, pakId, null, null);
      }

      case 'area_script_set': {
        if (!reader) return sendAck(session, pakId, 'ERR_BAD_PACKET');
        const mcid = reader.readInt();
        const volumeId = reader.readAnsiString();
        const script = reader.readJSON();
        const op = store.updateVolumeKey(worldId, mcid, volumeId, 'script', script || undefined);
        if (!op) {
          return sendAck(session, pakId, 'ERR_NOT_FOUND');
        }
        broadcastToChannel(channelId, 'world_trans_apply', { t: [[op]] });
        return sendAck(session, pakId, null, null);
      }

      case 'world_eff_acc_sub': {
        if (session.effAccSubs) session.effAccSubs.add(channelId);
        return sendAck(session, pakId, null, computeEffAccList(worldId));
      }

      case 'world_eff_acc_unsub':
        if (session.effAccSubs) session.effAccSubs.delete(channelId);
        return sendAck(session, pakId, null, {});

      case 'get_access': {
        const targetUid = (reader && !reader.ended() ? reader.readAnsiString() : '') || uid;
        const acc = store.getUserWorldAccess(worldId, targetUid);
        if (!acc) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        const w = new PacketWriter(session.packetDebug);
        w.writeInt(acc.fromDefault);
        w.writeAnsiString(acc.levelStr);
        w.writeInt(acc.mutedUntil);
        return sendAck(session, pakId, null, w, true);
      }

      case 'get_access_list': {
        const meta = store.getWorldMeta(worldId);
        const w = new PacketWriter(session.packetDebug);
        w.writeAnsiString('');
        w.writeJSON(store.getWorldAccessList(worldId));
        w.writeInt(meta && meta.access_default !== undefined ? meta.access_default : 50);
        w.writeInt(0);
        return sendAck(session, pakId, null, w, true);
      }

      case 'chat_get': {
        return sendAck(session, pakId, null, {
          msgs: store.getWorldChat(worldId),
          idx: 0,
        });
      }

      case 'chat': {
        const nowSec = Math.floor(Date.now() / 1000);
        const userRec = store.getUser(uid);
        if (userRec && userRec.muted_until && userRec.muted_until > nowSec) {
          return sendAck(session, pakId, 'ERR_MUTED');
        }
        const acc = store.getUserWorldAccess(worldId, uid);
        if (acc && acc.mutedUntil > nowSec) {
          return sendAck(session, pakId, 'ERR_MUTED');
        }
        const meta = store.getWorldMeta(worldId);
        const cooldownSec = (meta && Number(meta.chat_cooldown)) || 0;
        if (cooldownSec > 0 && (!acc || acc.levelNum < 80)) {
          const chatKey = `${worldId}:${uid}`;
          const prevTs = lastChatTime.get(chatKey) || 0;
          if (Date.now() - prevTs < cooldownSec * 1000) {
            return sendAck(session, pakId, 'ERR_CHAT_COOLDOWN');
          }
          lastChatTime.set(chatKey, Date.now());
        }

        const flags = reader ? reader.readInt() : ((jsonData && jsonData.flags) || 0);
        const msgText = reader
          ? reader.readString()
          : String((jsonData && jsonData.msg) || jsonData || '');
        let finalFlags = flags;
        if (store.isUserBoostingWorld(worldId, uid)) {
          finalFlags |= CHAT_FLAG_BOOSTED;
        }
        const isDevChat = store.isUserDev(uid) || session.elevated;
        if (isDevChat) {
          finalFlags |= 2;
        }
        const entry = {
          msg: msgText,
          id: uid,
          client_id: session.clientId,
          ent_id: session.entId || undefined,
          display_name: session.displayName,
          style: isDevChat ? 'DEV' : ((acc && acc.levelStr) || 'NONE'),
          flags: finalFlags,
          ts: Date.now(),
        };


        store.appendWorldChat(worldId, entry);
        broadcastToChannel(channelId, 'chat', entry);
        return sendAck(session, pakId, null, {});
      }

      case 'cmdparse': {
        const cmdStr = typeof jsonData === 'string'
          ? jsonData
          : (jsonData && jsonData.cmd) || (reader && !reader.ended() ? reader.readString() : '');
        return handleWorldCmdParse(session, pakId, channelId, worldId, uid, cmdStr);
      }

      case 'gem_claim': {
        const gemId = reader && !reader.ended()
          ? reader.readAnsiString()
          : (jsonData && typeof jsonData.gem_id === 'string' ? jsonData.gem_id : '');
        if (gemId) {
          const ud = store.getWorldUserData(worldId, uid);
          if (ud.gems_claimed && ud.gems_claimed[gemId]) {
            return sendAck(session, pakId, 'ERR_ALREADY_CLAIMED');
          }
          ud.gems_claimed = ud.gems_claimed || {};
          ud.gems_claimed[gemId] = 1;
          store.saveWorldUserData(worldId, uid, ud);
        }
        const nextGems = store.creditUserCurrency(uid, 'gems', 1);
        broadcastToChannel(`user.${uid}`, 'apply_channel_data', {
          key: 'public.permissions.owned.gem',
          value: nextGems,
        });
        broadcastToChannel(`user.${uid}`, 'apply_channel_data', {
          key: 'public.permissions.owned.gems',
          value: nextGems,
        });
        return sendAck(session, pakId, null, { claimed: 1, gem: nextGems });
      }

      case 'buzzer_start': {
        const { chunk_id: chunkId, pos_idx: posIdx } = jsonData || {};
        const start = Number.isSafeInteger(chunkId) && Number.isInteger(posIdx) && store.getProp(worldId, chunkId, posIdx);
        const course = raceCourseId(start?.d);
        const access = store.getUserWorldAccess(worldId, uid);
        if (!session.subscriptions.has(channelId) || !session.userId ||
            !access || access.levelNum < (store.getWorldMeta(worldId)?.access_race_join ?? 10)) {
          return sendAck(session, pakId, 'ERR_ACCESS_DENIED');
        }
        if (start?.id !== RACE_START_PROP || !course || course !== raceCourseId(jsonData.buzzer_id)) {
          return sendAck(session, pakId, 'Race start flag or course name is invalid.');
        }
        session.activeRace = { worldId, course, startedAt: Date.now() };
        return sendAck(session, pakId, null, {});
      }

      case 'buzzer_submit': {
        const { chunk_id: chunkId, pos_idx: posIdx } = jsonData || {};
        const active = session.activeRace;
        const now = Date.now();
        const finish = Number.isSafeInteger(chunkId) && Number.isInteger(posIdx) && store.getProp(worldId, chunkId, posIdx);
        const ms = active ? now - active.startedAt : 0;
        if (!session.subscriptions.has(channelId) || active?.worldId !== worldId || ms <= 0 ||
            finish?.id !== RACE_FINISH_PROP || raceCourseId(finish.d) !== active.course ||
            (active.group && activeGroupRaces.get(worldId) !== active.group)) {
          return sendAck(session, pakId, 'Start the matching course before touching this finish flag.');
        }
        const { chunkPos } = parseChunkId(chunkId);
        const finishPos = [(posIdx & 15) + .5, ((posIdx >> 4) & 15) + .5, (posIdx >> 8) & 15];
        const current = session.entData?.pos;
        if (!current || Math.hypot(...finishPos.map((value, axis) => value + chunkPos[axis] * 16 - current[axis])) > 6) {
          return sendAck(session, pakId, 'Move to the finish flag to submit your time.');
        }
        const res = store.saveBuzzerScore(worldId, chunkId, posIdx, uid, ms);
        const ops = res?.pmodOps?.length ? res.pmodOps : (res?.pmodOp ? [res.pmodOp] : []);
        if (ops.length) {
          for (const cid of (res.spoiledChunkIds || [chunkId])) {
            broadcastToChannel(channelId, 'world_spoiled', Number(cid));
          }
          broadcastToChannel(channelId, 'world_trans_apply', { t: [ops] });
        }
        if (res?.spotlitUpdated) {
          broadcastToChannel(channelId, 'apply_channel_data', {
            key: 'public.spotlit_buzzer',
            value: res.spotlitBuzzer,
          });
        }
        const race = active.group;
        if (race && !race.winner) {
          race.winner = uid;
          broadcastToChannel(channelId, 'world_winner_group_race', {
            user_id: uid, display_name: session.displayName, time: ms,
          });
        }
        session.activeRace = null;
        return sendAck(session, pakId, null, { time: ms });
      }

      case 'buzzer_remove': {
        const chunkId = jsonData && jsonData.chunk_id;
        const posIdx = jsonData && jsonData.pos_idx;
        const targetUid = reader
          ? reader.readAnsiString()
          : String((jsonData && jsonData.user_id) || jsonData || uid);
        const res = store.removeBuzzerScore(worldId, chunkId, posIdx, targetUid);
        const ops = res?.pmodOps?.length ? res.pmodOps : (res?.pmodOp ? [res.pmodOp] : []);
        if (ops.length) {
          for (const cid of (res.spoiledChunkIds || [Number(chunkId)])) {
            broadcastToChannel(channelId, 'world_spoiled', Number(cid));
          }
          broadcastToChannel(channelId, 'world_trans_apply', { t: [ops] });
        }
        if (res && res.spotlitUpdated) {
          broadcastToChannel(channelId, 'apply_channel_data', {
            key: 'public.spotlit_buzzer',
            value: res.spotlitBuzzer,
          });
        }
        return sendAck(session, pakId, null, {});
      }

      case 'world_dig': {
        broadcastToChannel(channelId, 'world_dig', jsonData, session);
        return sendAck(session, pakId, null, {});
      }

      case 'buzzer_abandon': {
        session.activeRace = null;
        const race = activeGroupRaces.get(worldId);
        if (race && race.hostUid === uid) {
          activeGroupRaces.delete(worldId);
          broadcastToChannel(channelId, 'world_end_group_race', { host: true }, session);
        }
        return sendAck(session, pakId, null, {});
      }

      case 'buzzer_start_group_race': {
        const course = raceCourseId(jsonData);
        const race = activeGroupRaces.get(worldId);
        const access = store.getUserWorldAccess(worldId, uid);
        if (!session.userId || !session.subscriptions.has(channelId) ||
            !access || access.levelNum < (store.getWorldMeta(worldId)?.access_race_join ?? 10)) {
          return sendAck(session, pakId, 'ERR_ACCESS_DENIED');
        }
        if (!race || race.winner || course !== race.groupRaceId) {
          return sendAck(session, pakId, 'This group race is no longer open.');
        }
        session.activeRace = { worldId, course, group: race, startedAt: race.startedAt };
        return sendAck(session, pakId, null, {});
      }

      default:
        return sendAck(session, pakId, null, {});
    }
  }

  function deleteWorldForSession(session, pakId, worldId) {
    const meta = store.getWorldMeta(worldId);
    if (!meta) return sendAck(session, pakId, 'ERR_NOT_FOUND');
    const userId = session.userId;
    if (!userId || (userId !== meta.owner_id && !store.getUser(userId)?.public?.permissions?.owned?.sysadmin && !session.elevated)) {
      return sendAck(session, pakId, 'ERR_ACCESS_DENIED');
    }
    store.deleteWorld(userId, worldId);
    const notifiedUsers = new Set([meta.owner_id, userId]);
    for (const uid of notifiedUsers) {
      if (!uid) continue;
      for (const field of ['worlds', 'recent']) {
        broadcastToChannel(`user.${uid}`, 'apply_channel_data', {
          key: `public.${field}.${worldId}`,
          value: undefined,
        });
      }
    }
    return sendAck(session, pakId, null, {});
  }

  function handleMessage(session, rawBuf) {
    const decoded = decodeAckPacket(rawBuf);
    session.packetDebug = decoded.debug;

    if (typeof decoded.msg === 'number') {
      const cb = session.pendingAcks.get(decoded.msg);
      if (cb) {
        session.pendingAcks.delete(decoded.msg);
        cb(decoded.err || null, decoded.data);
      }
      return;
    }

    const { msg, pakId, isJson, data } = decoded;
    const reader = isJson ? null : decoded.reader;

    const allowPreLoginSub = (msg === 'subscribe' || msg === 'unsubscribe') &&
      typeof data === 'string' &&
      /^(?:photo|blueprint|user|global|worldlist)\./.test(data);
    if (requireAccounts && !session.userId && !BEFORE_LOGIN.has(msg) && !allowPreLoginSub) {
      return sendAck(session, pakId, 'ERR_ACCOUNT_REQUIRED');
    }

    switch (msg) {
      case 'login': {
        const creds = data || {};
        const uid = creds.user_id;
        const user = store.getUser(uid);
        if (!user) {
          return sendAck(session, pakId, 'ERR_USER_NOT_FOUND');
        }
        if (store._applyOfflineEntitlements(user)) {
          store._saveUsers();
        }
        if (user.banned) {
          return sendAck(session, pakId, 'ERR_BANNED');
        }
        const password = user.password_hash;
        if (requireAccounts && isGuestPassword(user.user_id, password)) {
          return sendAck(session, pakId, 'ERR_ACCOUNT_REQUIRED');
        }
        const expectedPassword = /^[a-f0-9]{32}$/.test(password)
          ? loginDigest(session.secret, password)
          : password;
        if (password && password !== 'offline' && creds.password !== expectedPassword) {
          return sendAck(session, pakId, 'ERR_INVALID_PASSWORD');
        }
        const capErr = enforcePlayerCap(session, uid);
        if (capErr) {
          return sendAck(session, pakId, capErr);
        }
        session.userId = user.user_id;
        session.displayName = user.display_name;
        sendAck(session, pakId, null, {
          user_id: user.user_id,
          display_name: user.display_name,
          email: user.email || null,
          first_session: false,
          playtime: 0,
        });
        autoSubscribeUserChannel(session, user);
        return;
      }

      case 'user_create': {
        const params = data || {};
        if (requireAccounts) {
          if (typeof params.user_id !== 'string' || !/^[a-z0-9][a-z0-9_$-]{2,31}$/.test(params.user_id)) {
            return sendAck(session, pakId, 'ERR_INVALID_USERNAME');
          }
          if (typeof params.password !== 'string' || !/^[a-f0-9]{32}$/.test(params.password) ||
              isGuestPassword(params.user_id, params.password)) {
            return sendAck(session, pakId, 'ERR_PASSWORD_REQUIRED');
          }
        }
        const capErr = enforcePlayerCap(session, (params.user_id || '').trim());
        if (capErr) {
          return sendAck(session, pakId, capErr);
        }
        const created = store.createUser(params);
        if (created.err) {
          return sendAck(session, pakId, created.err);
        }
        const u = created.user;
        session.userId = u.user_id;
        session.displayName = u.display_name;
        sendAck(session, pakId, null, {
          user_id: u.user_id,
          display_name: u.display_name,
          email: u.email || null,
          first_session: false,
          playtime: 0,
        });
        autoSubscribeUserChannel(session, u);
        return;
      }

      case 'login_external': {
        if (requireAccounts) return sendAck(session, pakId, 'ERR_ACCOUNT_REQUIRED');
        const params = data || {};
        const uid = 'frvr_player';
        const capErr = enforcePlayerCap(session, uid);
        if (capErr) {
          return sendAck(session, pakId, capErr);
        }
        const user = store.ensureUser(uid, params.display_name || 'Explorer');
        session.userId = user.user_id;
        session.displayName = user.display_name;
        sendAck(session, pakId, null, {
          user_id: user.user_id,
          display_name: user.display_name,
          email: null,
          playtime: 0,
        });
        autoSubscribeUserChannel(session, user);
        return;
      }

      case 'cmd_parse_list_client':
        return sendAck(session, pakId, null, CLIENT_SERVER_CMDS);

      case 'cmd_parse_auto': {
        const cmdStr = reader && !reader.ended()
          ? reader.readString()
          : (typeof data === 'string' ? data : (data && data.cmd) || '');
        const parsedAuto = parseCmdString(cmdStr);
        let cmd = parsedAuto.cmd.toLowerCase();
        const rawRest = parsedAuto.rawRest;
        const tokens = parsedAuto.tokens;
        const uid = session.userId || 'anon_local';

        if (cmd === 'online' || cmd === 'players') {
          const allOnline = [...clients].filter((s) => s.ws && !s.ws.closed && s.userId);
          let curWorldCh = null;
          for (const ch of session.subscriptions) {
            if (ch.startsWith('world.')) { curWorldCh = ch; break; }
          }
          if (curWorldCh) {
            const wid = curWorldCh.slice(6);
            const inWorld = allOnline
              .filter((s) => s.subscriptions.has(curWorldCh))
              .map((s) => `${s.displayName || s.userId} (${s.userId})`);
            return sendAck(
              session,
              pakId,
              null,
              `Online in world ${wid} (${inWorld.length}): ${inWorld.join(', ') || 'none'} | Server total: ${allOnline.length}`
            );
          }
          const names = allOnline.map((s) => `${s.displayName || s.userId} (${s.userId})`);
          return sendAck(session, pakId, null, `Online on server (${names.length}): ${names.join(', ') || 'none'}`);
        }

        if (cmd === 'latest_news_set_ts') {
          const ts = Number(tokens[1]) || Date.now();
          store.setGlobalField('latest_news_ts', ts);
          return sendAck(session, pakId, null, { latest_news_ts: ts });
        }

        if (cmd === 'access_token') {
          const submittedToken = String(tokens[1] || '').trim();
          const devSecret = process.env.DEV_TOKEN || 'janks1423nour1423';
          if (submittedToken && submittedToken === devSecret) {
            const devUser = store.ensureUser(uid);
            devUser.public.permissions = devUser.public.permissions || {};
            devUser.public.permissions.owned = devUser.public.permissions.owned || {};
            devUser.public.permissions.sysadmin = 1;
            devUser.public.permissions.csr = 1;
            devUser.public.permissions.team = 1;
            devUser.public.permissions.owned.dev = 1;
            store._saveUsers();
            session.elevated = true;
            for (const key of [
              'public.permissions.sysadmin',
              'public.permissions.csr',
              'public.permissions.team',
              'public.permissions.owned.dev',
            ]) {
              broadcastToChannel(`user.${uid}`, 'apply_channel_data', { key, value: 1 });
            }
            return sendAck(session, pakId, null, 'Developer Mode unlocked!');
          }
          const redeemed = store.redeemAccessToken(submittedToken, uid);
          if (redeemed.err) return sendAck(session, pakId, redeemed.err);
          sendWorldAccess(session, redeemed.world_id);
          return sendAck(session, pakId, null, redeemed.msg || `Access granted to world ${redeemed.world_id}`);
        }
        if (cmd === 'worldlist_content') {
          try {
            const parsed = JSON.parse(rawRest || '{}');
            store.setGlobalField('worldlist_content', parsed);
            broadcastToChannel('global.global', 'apply_channel_data', {
              key: 'public.worldlist_content',
              value: parsed,
            });
            return sendAck(session, pakId, null, { ok: true });
          } catch (_) {
            return sendAck(session, pakId, 'ERR_INVALID_JSON');
          }
        }

        if (cmd === 'csr_world_undelete') {
          const wid = tokens[1];
          const newOwner = tokens[2] || uid;
          const meta = store.undeleteWorld(wid, newOwner);
          if (!meta) return sendAck(session, pakId, 'ERR_NOT_FOUND');
          return sendAck(session, pakId, null, { world_id: wid });
        }

        if (
          cmd === 'rename' ||
          cmd === 'rename_random' ||
          cmd === 'motd_set' ||
          cmd === 'headshot_angle' ||
          cmd === 'csr_grant' ||
          cmd.startsWith('friend_') ||
          cmd.startsWith('blueprint_') ||
          cmd.startsWith('photo_') ||
          cmd.startsWith('privacy_')
        ) {
          return handleUserCmdParse(session, pakId, `user.${uid}`, uid, cmdStr);
        }

        let currentWorldChannel = null;
        for (const ch of [...session.subscriptions]) {
          if (ch.startsWith('world.')) {
            currentWorldChannel = ch;
            break;
          }
        }
        if (currentWorldChannel) {
          return handleWorldCmdParse(
            session,
            pakId,
            currentWorldChannel,
            currentWorldChannel.slice(6),
            uid,
            cmdStr
          );
        }
        if (cmd.startsWith('world_') || cmd.startsWith('waygate_') || cmd.startsWith('build_queue_') || cmd === 'kick') {
          return sendAck(session, pakId, `You must be in a world to use /${cmd}.`);
        }
        return sendAck(session, pakId, `Unknown command: "${cmd}". Type /help to see available commands.`);
      }

      case 'link_parse': {
        const rawUrl = reader && !reader.ended()
          ? reader.readString()
          : (typeof data === 'string' ? data : (data && data.url) || '');
        const parsed = parseShareLink(rawUrl);
        if (!parsed) return sendAck(session, pakId, 'ERR_INVALID_LINK');
        return sendAck(session, pakId, null, parsed);
      }

      case 'subscribe':
        return handleSubscribe(session, pakId, data);

      case 'unsubscribe':
        return handleUnsubscribe(session, pakId, data);

      case 'set_channel_data': {
        const channelId = reader.readAnsiString();
        reader.readBool(); // quiet flag
        const key = reader.readAnsiString();
        const value = reader.readJSON();
                if (channelId.startsWith('user.')) {
          const uid = channelId.slice(5);
          if (
            key.startsWith('public.permissions.sysadmin') ||
            key.startsWith('public.permissions.csr') ||
            key.startsWith('public.permissions.team') ||
            key === 'public.permissions.owned.dev'
          ) {
            return sendAck(session, pakId, 'ERR_ACCESS_DENIED');
          }
          const isSpentKey = (
            key === 'public.gem_spent' ||
            key === 'public.gems_spent' ||
            key === 'public.orb_spent' ||
            key === 'public.orbs_spent' ||
            key === 'public.boost_token_spent' ||
            key === 'public.orbs_ineligible'
          );
          const safeValue = isSpentKey ? 0 : value;
          store.setUserChannelData(uid, key, safeValue);
          if (key === 'public.display_name' && safeValue && uid === session.userId) {
            session.displayName = safeValue;
          }
          if (key === 'public.costume' || key.startsWith('public.costume.')) {
            const updatedUser = store.getUser(uid);
            const nextCostume = (updatedUser && updatedUser.public && updatedUser.public.costume) || { name: 'villager_1' };
            if (session.entData && session.entId && uid === session.userId) {
              session.entData.costume = nextCostume;
              for (const ch of session.subscriptions) {
                if (ch.startsWith('world.')) {
                  const diffPak = encodeEntityDiffPacket(session.packetDebug, session.entId, { costume: nextCostume });
                  broadcastToChannel(ch, 'ent_update', diffPak);
                }
              }
            }
          }
          broadcastToChannel(channelId, 'apply_channel_data', { key, value: safeValue });

        } else if (channelId.startsWith('world.')) {
          const wid = channelId.slice(6);
          store.setWorldChannelData(wid, key, value);
          broadcastToChannel(channelId, 'apply_channel_data', { key, value });
        } else if (channelId === 'global.global') {
          const field = key.startsWith('public.') ? key.slice(7) : key;
          store.setGlobalField(field, value);
          broadcastToChannel('global.global', 'apply_channel_data', { key, value });
        }
        return sendAck(session, pakId, null, null);
      }

      case 'channel_msg':
        return handleChannelMsg(session, pakId, decoded);

      case 'worldlist_get_all': {
        const counts = activePlayersByWorld();
        const gs = store.getGlobalState();
        const wlc = (gs && gs.worldlist_content && typeof gs.worldlist_content === 'object')
          ? gs.worldlist_content
          : {};
        return sendAck(session, pakId, null, {
          list: store.listWorldInfos(counts).filter((world) => world.access_public && world.access_listed),
          featured: Array.isArray(wlc.featured) ? wlc.featured : [],
          tabs: Array.isArray(wlc.tabs) ? wlc.tabs : undefined,
          sort_lf_bias: 0,
          sort_boost_bias: 0,
        });
      }

       case 'world_get_info': {
        const wid = data && data.world_id;
        const counts = activePlayersByWorld();
        const info = store.getWorldInfo(wid, counts[wid] || 0, session.userId);
        if (!info) return sendAck(session, pakId, 'ERR_DOES_NOT_EXIST');
        return sendAck(session, pakId, null, info);
      }


      case 'world_search': {
        return sendAck(session, pakId, null, {
          worlds: store.listWorldIds(data || {}, true),
          search_after: null,
        });
      }

      case 'world_create': {
        const uid = session.userId || 'anon_local';
        const { worldId, worldSummary } = store.createWorld(uid, data || {});
        const userChannel = `user.${uid}`;
        if (session.subscriptions.has(userChannel)) {
          sendChannelMsg(session, userChannel, 'apply_channel_data', {
            key: `public.worlds.${worldId}`,
            value: worldSummary,
          });
        }
        log(`Created world ${worldId} (${worldSummary.name}) for ${uid}`);
        return sendAck(session, pakId, null, { world_id: worldId });
      }

      case 'world_delete':
        return deleteWorldForSession(session, pakId, String(data ?? ''));

      case 'world_forget': {
        const wid = String(data);
        const uid = session.userId || 'anon_local';
        store.forgetWorld(uid, wid);
        const userChannel = `user.${uid}`;
        if (session.subscriptions.has(userChannel)) {
          sendChannelMsg(session, userChannel, 'apply_channel_data', {
            key: `public.recent.${wid}`,
            value: undefined,
          });
        }
        return sendAck(session, pakId, null, {});
      }

      case 'upload_start': {
        const res = session.chunked.handleStart(reader);
        return sendAck(session, pakId, res.err, res.id);
      }

      case 'upload_chunk': {
        const res = session.chunked.handleChunk(reader);
        return sendAck(session, pakId, res.err, null);
      }

      case 'upload_finish': {
        const res = session.chunked.handleFinish(reader);
        return sendAck(session, pakId, res.err, null);
      }

      case 'world_continent_save': {
        const worldId = reader.readString();
        const cid = reader.readInt();
        const fileId = reader.readInt();
        reader.readBool(); // unknown flag
        const file = session.chunked.consumeFile(fileId);
        if (!file) {
          return sendAck(session, pakId, 'ERR_FILE_NOT_FOUND');
        }
        store.saveContinent(worldId, cid, file.buffer);
        log(`Saved continent ${cid} (${file.buffer.length} bytes) for world ${worldId}`);
        return sendAck(session, pakId, null, null);
      }

      case 'blueprint_get':
      case 'blueprint_get_bypass': {
        const bid = typeof data === 'string'
          ? data
          : (data && data.blueprint_id) || (reader && !reader.ended() ? reader.readAnsiString() : '');
        const bp = store.getBlueprint(bid);
        if (!bp) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        return sendAck(session, pakId, null, bp);
      }

      case 'blueprint_save': {
        const bid = reader.readAnsiString();
        const snapFileId = reader.readInt();
        const defObj = reader.readJSON();
        const file = snapFileId ? session.chunked.consumeFile(snapFileId) : null;
        const bp = store.saveBlueprint(bid, file ? file.buffer : null, defObj, file ? file.mime : null);
        if (!bp) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        broadcastToChannel(`blueprint.${bid}`, 'blueprint_data', bp);
        if (bp.owner_id) {
          broadcastToChannel(`user.${bp.owner_id}`, 'apply_channel_data', {
            key: `public.blueprints.edit.${bid}.name`,
            value: bp.name,
          });
        }
        return sendAck(session, pakId, null, { ver: bp.ver });
      }

      case 'photo_create': {
        const worldId = reader.readAnsiString();
        const posStr = reader.readAnsiString();
        const images = {};
        for (const key of ['max', 'card', 'thumb']) {
          const fileId = reader.readInt();
          const w = reader.readInt();
          const h = reader.readInt();
          const f = fileId ? session.chunked.consumeFile(fileId) : null;
          images[key] = { buffer: f ? f.buffer : null, w, h };
        }
        const photo = store.createPhoto(session.userId || 'anon_local', worldId, posStr, images);
        const ownerUser = store.ensureUser(photo.owner_id);
        broadcastToChannel(`user.${photo.owner_id}`, 'apply_channel_data', {
          key: 'public.photos',
          value: ownerUser.public.photos,
        });
        return sendAck(session, pakId, null, photo.photo_id);
      }

      case 'waygate_set_images': {
        const worldId = reader.readAnsiString();
        const fullId = reader.readInt();
        const previewId = reader.readInt();
        const thumbId = reader.readInt();
        const buffers = {
          full: fullId ? (session.chunked.consumeFile(fullId) || {}).buffer : null,
          preview: previewId ? (session.chunked.consumeFile(previewId) || {}).buffer : null,
          thumb: thumbId ? (session.chunked.consumeFile(thumbId) || {}).buffer : null,
        };
        const res = store.registerWaygateImages(worldId, buffers);
        if (!res) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        broadcastToChannel(`world.${worldId}`, 'apply_channel_data', {
          key: 'public.image',
          value: res.image,
        });
        return sendAck(session, pakId, null, res.imgid);
      }

      case 'user_get_details': {
        const targetUid = reader ? reader.readAnsiString() : String(data || session.userId || '');
        if (!targetUid) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        return sendAck(session, pakId, null, store.getUserDetails(targetUid));
      }

      case 'user_get_worlds': {
        const targetUid = reader ? reader.readAnsiString() : String(data || session.userId || '');
        if (!targetUid) {
          return sendAck(session, pakId, null, { public_worlds: [], private_worlds: [], frozen_worlds: [] });
        }
        return sendAck(session, pakId, null, store.getUserWorlds(targetUid, activePlayersByWorld()));
      }

      case 'logout': {
        session.userId = null;
        return sendAck(session, pakId, null, {});
      }

      case 'user_password_change': {
        if (!session.userId) {
          return sendAck(session, pakId, 'ERR_ACCOUNT_REQUIRED');
        }
        const params = data || {};
        const nextPass = typeof params.password === 'string' ? params.password.trim().toLowerCase() : '';
        if (!/^[a-f0-9]{32}$/.test(nextPass) || isGuestPassword(session.userId, nextPass)) {
          return sendAck(session, pakId, 'ERR_PASSWORD_REQUIRED');
        }
        const res = store.setUserPassword(session.userId, nextPass);
        if (res.err) {
          return sendAck(session, pakId, res.err);
        }
        if (typeof options.onPasswordChanged === 'function') {
          try {
            options.onPasswordChanged(res);
          } catch (_) {}
        }
        return sendAck(session, pakId, null, {
          ok: true,
          updated_at: res.updated_at,
        });
      }

      case 'random_name':
        return sendAck(session, pakId, null, `Explorer ${Math.floor(100 + Math.random() * 900)}`);

      case 'world_password': {
        const wid = data && data.world_id;
        const passHash = data && data.password;
        const check = store.checkWorldPassword(wid, passHash);
        if (check.err) return sendAck(session, pakId, check.err);
        if (session.userId) {
          const cur = store.getUserWorldAccess(wid, session.userId);
          if (check.verifiedPassword && cur && cur.levelNum < 50) {
            store.setUserWorldAccess(wid, session.userId, 'BUILDER');
          } else if (cur && cur.levelNum < ACCESS_FROM_STRING.SPECTATOR && !session.elevated) {
            return sendAck(session, pakId, 'ERR_ACCESS_DENIED');
          }
        }
        return sendAck(session, pakId, null, {});
      }

      case 'access_token': {
        const token = typeof data === 'string'
          ? data
          : (data && data.token) || (reader && !reader.ended() ? reader.readAnsiString() : '');
        const uid = session.userId || 'anon_local';
        const res = store.redeemAccessToken(token, uid);
        if (res.err) return sendAck(session, pakId, res.err);
        return sendAck(session, pakId, null, res);
      }

      case 'world_freeze': {
        const wid = reader ? reader.readAnsiString() : String((data && data.world_id) || '');
        const freeze = reader ? reader.readBool() : Boolean(data && data.freeze !== false);
        if (reader && !reader.ended()) reader.readInt(); // max_age_ms
        const meta = store.freezeWorld(wid, freeze);
        if (!meta) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        broadcastToChannel(`world.${wid}`, 'apply_channel_data', {
          key: 'public.frozen',
          value: meta.frozen,
        });
        return sendAck(session, pakId, null, { frozen: meta.frozen });
      }

      case 'world_undelete': {
        const wid = reader ? reader.readAnsiString() : String((data && data.world_id) || '');
        const newOwner = (reader && !reader.ended() ? reader.readAnsiString() : (data && data.new_owner)) || session.userId || 'anon_local';
        const meta = store.undeleteWorld(wid, newOwner);
        if (!meta) return sendAck(session, pakId, 'ERR_NOT_FOUND');
        if (meta.owner_id) {
          broadcastToChannel(`user.${meta.owner_id}`, 'apply_channel_data', {
            key: `public.worlds.${wid}`,
            value: { name: meta.name, created: meta.created, frozen: Boolean(meta.frozen) },
          });
        }
        return sendAck(session, pakId, null, { world_id: wid });
      }

      case 'csr_world_delete': {
        const wid = reader ? reader.readAnsiString() : String(data || '');
        return deleteWorldForSession(session, pakId, wid);
      }

      case 'elevate': {
        session.elevated = Boolean(data);
        for (const ch of session.subscriptions) {
          if (ch.startsWith('world.')) {
            const wid = ch.slice(6);
            const meta = store.getWorldMeta(wid);
            sendWorldAccess(session, wid);
            if (meta) {
              broadcastToChannel(ch, 'apply_channel_data', {
                key: `public.clients.${session.clientId}.ids.roles`,
                value: buildClientRoles(wid, session, meta),
              });
            }
            broadcastEffAccList(wid);
          }
        }
        return sendAck(session, pakId, null, { elevated: session.elevated });
      }

      case 'world_global_get': {
        const gs = store.getGlobalState();
        const key = typeof data === 'string' ? data : (data && data.key) || 'motd';
        return sendAck(session, pakId, null, gs[key] !== undefined ? gs[key] : null);
      }

      case 'get_stats': {
        return sendAck(session, pakId, null, {
          ccu: clients.size,
          worlds: store.listWorldIds().length,
          user_stats: session.userId ? store.getUserStats(session.userId) : {},
        });
      }

      case 'set_stats': {
        if (session.userId && data && typeof data === 'object') {
          store.incrementUserStats(session.userId, data);
        }
        return sendAck(session, pakId, null, {});
      }

      case 'ping':
      case 'log':
      case 'perf_fetch':
      case 'gbstate_enable':
      case 'load_metrics':
      case 'presence_set':
      case 'friend_list':
      case 'worldpos_get':
      case 'feedback':
      case 'consume_prompt':
      case 'world_unlocked_prop':
        return sendAck(session, pakId, null, {});

      default:
        log(`Unhandled RPC "${msg}"`);
        return sendAck(session, pakId, null, {});
    }
  }

  function attachSession(ws, sessionOpts = {}) {
    const clientId = `c${nextClientSeq++}`;
    const secret = randomBytesFn ? Buffer.from(randomBytesFn(8)).toString('hex') : defaultRandomHex(8);
    const packetDebug = Boolean(sessionOpts.packetDebug);
    const session = {
      ws,
      clientId,
      secret,
      packetDebug,
      userId: null,
      displayName: 'Explorer',
      subscriptions: new Set(),
      chunked: new ChunkedManager(),
      nextOutPakId: 1,
      pendingAcks: new Map(),
      entId: 0,
      entData: null,
      lastChunkId: null,
      effAccSubs: new Set(),
      elevated: false,
      adminNoEnt: false,
    };
    clients.add(session);
    log(`WS connected ${clientId} (debug=${packetDebug})`);

      sendPacketRaw(session, 'cack', 0, null, {
        id: clientId,
        secret,
        time: Date.now(),
        build: BUILD_TIMESTAMP,
        app_data: {
          motdidx: store.getGlobalState().motdidx || 0,
          access: {
            prerelease: true,
            feedback: false,
            token: false,
          },
        },
      });

      const sendTime = () => {
        if (ws.closed) return;
        const p = new PacketWriter(session.packetDebug);
        const now = Date.now();
        p.writeInt(now);
        p.writeInt(now);
        sendPacketRaw(session, 'server_time', 0, null, p, true);
      };
      sendTime();
      const timeTimer = setInterval(sendTime, 15000);

      ws.on('message', (data, isBinary) => {
        if (!isBinary) return;
        try {
          handleMessage(session, data);
        } catch (err) {
          console.error(`[worlds-server] Error handling packet from ${clientId}:`, err);
        }
      });

      ws.on('close', () => {
        clearInterval(timeTimer);
        clients.delete(session);
        if (session.userId) {
          const stillOnline = [...clients].some((s) => s.userId === session.userId);
          if (!stillOnline) {
            livePresence.delete(session.userId);
          }
        }
        for (const ch of [...session.subscriptions]) {
          removeSub(session, ch);
          if (ch.startsWith('world.')) {
            const wid = ch.slice(6);
            const q = buildQueues.get(wid);
            if (q && session.userId) {
              q.delete(session.userId);
            }
            broadcastEffAccList(wid);
            const race = activeGroupRaces.get(wid);
            if (race && race.hostUid === session.userId) {
              activeGroupRaces.delete(wid);
              broadcastToChannel(ch, 'world_end_group_race', { host: true });
            }
            if (session.entId) {
              session.lastChunkId = null;
              broadcastToChannel(ch, 'ent_update', (s) =>
                encodeEntityDeletePacket(s.packetDebug, session.entId, '')
              );
              broadcastToChannel(ch, 'gent_diff', (s) =>
                encodeGentPacket(s.packetDebug, [], [], [session.entId])
              );
            }
            broadcastToChannel(ch, 'leave', {
              client_id: clientId,
              user_id: session.userId || clientId,
              display_name: session.displayName || session.userId || clientId,
            }, session);
            broadcastToChannel(ch, 'apply_channel_data', {
              key: `public.clients.${clientId}`,
              value: undefined,
            });
            scheduleWorldIdleEviction(wid);
          } else if (ch.startsWith('party.')) {
            const pid = ch.slice(6);
            const party = parties.get(pid);
            if (party && session.userId && party.participants[session.userId]) {
              delete party.participants[session.userId];
              broadcastToChannel(ch, 'apply_channel_data', {
                key: `public.participants.${session.userId}`,
                value: undefined,
              });
            }
          }
        }
        log(`WS disconnected ${clientId}`);
      });
    return session;
  }

  function setMaxPlayers(n) {
    maxPlayers = n ? Math.max(1, Number(n) || 0) : 0;
    return maxPlayers;
  }

  function getMaxPlayers() {
    return maxPlayers;
  }

  function getPlayerCount() {
    const distinctUsers = new Set();
    for (const s of clients) {
      if (s.ws && !s.ws.closed && s.userId) distinctUsers.add(s.userId);
    }
    return distinctUsers.size;
  }

  function close() {
    for (const t of worldIdleTimers.values()) {
      clearTimeout(t);
    }
    worldIdleTimers.clear();
    for (const s of [...clients]) {
      try {
        if (s.ws && typeof s.ws.close === 'function') s.ws.close(1000, 'Engine closed');
        if (s.ws && s.ws.socket && typeof s.ws.socket.destroy === 'function') s.ws.socket.destroy();
      } catch (_) {}
    }
    if (typeof store.flush === 'function') {
      store.flush();
    }
  }

  return {
    store,
    clients,
    attachSession,
    setMaxPlayers,
    getMaxPlayers,
    getPlayerCount,
    activePlayersByWorld,
    deliverWorldBroadcast,
    close,
  };
}

module.exports = {
  createGameEngine,
  BUILD_TIMESTAMP,
  APP_VERSION,
  parseCmdString,
  parseShareLink,
};
