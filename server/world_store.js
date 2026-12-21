'use strict';

const fs = require('fs');
const path = require('path');

const CHUNK_SIZE = 16;
const CS2 = CHUNK_SIZE * CHUNK_SIZE;
const CS3 = CHUNK_SIZE * CHUNK_SIZE * CHUNK_SIZE; // 4096
const ID_FACTOR = 65536;
const ID2 = ID_FACTOR * ID_FACTOR;
const MEGACHUNK_SIZE = 32;
const MC_COUNT = MEGACHUNK_SIZE * MEGACHUNK_SIZE * MEGACHUNK_SIZE; // 32768
const TILE_PROP_BASE = 224;
const VOXEL_VER = 11;

const ALL_OFFLINE_ENTITLEMENTS = [
    'ctest1', 'ctest2', 'ctest3', 'ctest4', 'ctest5', 'ctest6', 'ctest7', 'ctest8', 'ctest9',
  'def', 'cbenjaminsen', 'cjonas', 'cglen', 'cmicchi', 'cjimbly', 'cfrancisco', 'cditunes',
  'cyasin', 'cgaps', 'cmooga', 'crogerplasm', 'cthea', 'csatera', 'cseasonaldev', 'cgembot',
  'cvillager_3', 'cvillager_4', 'cvillager_5', 'cvillager_6',
  'phair1', 'phair2', 'phair3', 'phair4', 'phair5',
  'cgnarlshaman', 'chumancaptain', 'cskeletonminion', 'cbeta01',
  'xmas2021', 'xmas2021_1', 'xmas2021_2', 'xmas2021_3', 'xmas2021_4',
  'xmas2023_1', 'xmas2023_2', 'xmas2023_3',
  'easter2024_1', 'easter2024_2', 'easter2025_1',
  'cfrizard_archaeologist', 'cfrizard_buccaneer', 'cfrizard_sea_captain',
  'chakama', 'ckhornos_hunter', 'ckhornos_warrioress', 'cyukata', 'ptest',
  'ccactoid_jackie', 'xmas2022_1', 'xmas2022_2', 'cpumpkinhead',
  'ceyra_botanist', 'ceyra_noble', 'chuman_farmer', 'chuman_harvester',
  'ckhornos_chieftainess', 'ckhornos_knight', 'ckhornos_warrior', 'cmortari_guardian',
  'cgnarl_kindler', 'cfrizard_sea_lantern', 'cgnarl_lumberjack', 'cmortari_mummy',
  'phead_browline_sunglasses', 'phead_bucket_hat', 'phead_round_sunglasses', 'phead_summer_hat',
  'ptorso_black_corset', 'ptorso_black_vest',
  'eclap', 'econfused', 'ecry', 'ejoy', 'ebangbang', 'eshuffle', 'edancespin',
  'ceyra_scholar', 'ckhornos_sentinel', 'chuman_prince', 'chuman_princess',
  'cpumpkinlord', 'cfrankenstein', 'xmas2024_1', 'xmas2024_2', 'xmas2024_3',
  'cpajamas_llamoo', 'chuman_barmaid', 'chuman_blacksmith',
  'ptorso_zipper_jacket', 'ptorso_pattern_shirt', 'phead_goatee_full', 'phead_medium_shaved_cut',
  'cgnarl_occultist', 'cmortari_defender', 'chuman_king', 'chuman_queen',
  'extra_world_slot', 'extra_photo_showcase', 'promo_lost_frontier_farmers',
  // Unlockable prop variants (from items_data unlockable_variants + registerItemEntitlements)
  'prop_131_420_0_0', 'prop_131_421_0_0', 'prop_131_422_0_0', 'prop_131_423_0_0',
  'prop_125_0_0_2', 'prop_125_0_0_3',
  'prop_146_427_0_0',
  'prop_135_425_0_0',
  'prop_22_2_0_1',
  'prop_130_0_0_2',
  'prop_129_0_0_2', 'prop_129_0_0_3', 'prop_129_0_0_4', 'prop_129_0_0_5',
  'prop_148_0_0_0',
  'prop_118_0_0_3', 'prop_118_0_0_4', 'prop_118_0_0_5', 'prop_118_0_0_6', 'prop_118_0_0_7', 'prop_118_0_0_8', 'prop_118_0_0_9',
  'prop_69_0_0_408', 'prop_69_0_0_409', 'prop_69_0_0_410',
  'prop_120_0_0_2', 'prop_120_0_0_3',
];

const ITEM_WAYGATE_ID = 6;
const ITEM_BAG_ID = 7;
const ITEM_SPICE_BOWL_ID = 205;
const BOWL_INGREDIENT_IDS = new Set([65, 89, 106]); // Berries, flour, sugar.
const BOWL_SLOT_COUNT = 3;
const ITEM_LEAPGATE_SHARD_ID = 122;
const LEAPGATE_MODE_SOURCE = 1;
const LEAPGATE_MODE_TARGET = 2;
const LEAPGATE_MODE_COMPLETE = 3;
const LEAPGATE_REQUIRED_DEPOSITS = 5;
const VOLUME_SETTLEMENT_PREFIX = 's:';
const WAYGATE_FLAG_LISTED = 1;
const WAYGATE_FLAG_SETTLEMENT = 2;
const WAYGATE_SETTLEMENT_PREFIX = 's';
const WAYGATE_SETTLEMENT_AUTO = 'settlement_auto';
const SETTLEMENT_EDITVOLUME_SIZE = 256;
const SECONDS_2020_EPOCH_MS = Date.UTC(2020, 0, 1);

const SETTLEMENT_UPGRADE_COSTS = {
  tier1: { cost1: 10, cost2: 10, cost3: 10 },
  tier2: { cost1: 1, cost2: 1 },
  tier3: { cost1: 5, cost2: 10, cost3: 1, cost4: 1, cost5: 10 },
  tier4: { cost1: 1, cost2: 3, cost3: 1, cost4: 100 },
  tier5: { cost1: 1, cost2: 1 },
  tier6: { cost1: 1, cost2: 1 },
  tier7b: { cost1: 10, cost2: 1 },
  tierthatsall: { cost1: 10 },
  radius1: { cost1: 100 },
  radius2: { cost1: 1000 },
  branchforge: { cost1: 10, cost2: 10, cost3: 10, cost4: 10 },
  growstick: { cost1: 2, cost2: 25 },
  dowser_simple: { cost1: 2, cost2: 10 },
  kiln: { cost1: 30, cost2: 10 },
  dowser_advanced: { cost1: 200 },
  metalworking: { cost1: 100, cost2: 200 },
  radius3: { cost1: 10000, cost2: 1000 },
};

const TILES_SPINNER = {
  DIRT: 1,
  GRASS: 2,
  STONE: 3,
  COAL: 5,
  WOOD: 6,
  SNOW: 10,
  STONE_DARK: 12,
  BRICK_STONE: 20,
  HUE_RED: 30,
  HUE_ORANGE: 31,
  HUE_YELLOW: 32,
  HUE_GREEN: 33,
  HUE_BLUE: 34,
  HUE_PURPLE: 35,
  PLATED_COPPER: 44,
  PLATED_IRON: 47,
  PLATED_SILVER: 48,
  PLATED_GOLD: 50,
  PLATED_COBALT: 52,
  LEAVES1: 100,
  GLASS: 110,
};

const BUILTIN_SPINNER_CACHE = new Map();

function buildSpinnerBlueprint(bid, name, size, paintFn) {
  const arr = new Uint8Array(CS3);
  const [sx, sy, sz] = size;
  const setVox = (x, y, z, tile) => {
    if (x < 0 || y < 0 || z < 0 || x >= CHUNK_SIZE || y >= CHUNK_SIZE || z >= CHUNK_SIZE) return;
    arr[(z * CS2) + (y * CHUNK_SIZE) + x] = tile;
  };
  paintFn(setVox, sx, sy, sz);
  const chunkStr = serializeChunkObject({ data: arr, liquid: null, props: {} });
  return {
    blueprint_id: bid,
    name,
    desc: `Built-in ${name} loading spinner`,
    owner_id: 'frvr',
    world_id: '0',
    img: '',
    modified: 1700000000000,
    deleted: 0,
    renamed: 0,
    def: {
      cm: { 0: chunkStr },
      o: [0, 0, 0],
      s: size,
      v: 1,
    },
  };
}

function getBuiltinSpinnerBlueprint(bid) {
  if (!bid || typeof bid !== 'string' || !bid.startsWith('RLS')) return null;
  if (BUILTIN_SPINNER_CACHE.has(bid)) return BUILTIN_SPINNER_CACHE.get(bid);

  const T = TILES_SPINNER;
  let bp = null;
  if (bid === 'RLSCROWN') {
    bp = buildSpinnerBlueprint(bid, 'Crown', [7, 7, 5], (set) => {
      for (let x = 0; x < 7; x++) {
        for (let y = 0; y < 7; y++) {
          const edge = x === 0 || x === 6 || y === 0 || y === 6;
          if (!edge) continue;
          set(x, y, 0, T.PLATED_GOLD);
          set(x, y, 1, T.PLATED_GOLD);
          const cornerOrMid = (x === 0 || x === 3 || x === 6) && (y === 0 || y === 3 || y === 6);
          if (cornerOrMid) {
            set(x, y, 2, T.PLATED_GOLD);
            set(x, y, 3, T.PLATED_GOLD);
            set(x, y, 4, (x === 3 || y === 3) ? T.HUE_RED : T.HUE_BLUE);
          }
        }
      }
    });
  } else if (bid === 'RLSTROPHY') {
    bp = buildSpinnerBlueprint(bid, 'Trophy', [7, 5, 8], (set) => {
      for (let x = 2; x <= 4; x++) for (let y = 1; y <= 3; y++) set(x, y, 0, T.STONE_DARK);
      for (let z = 1; z <= 2; z++) set(3, 2, z, T.PLATED_GOLD);
      for (let z = 3; z <= 6; z++) {
        for (let x = 1; x <= 5; x++) {
          for (let y = 1; y <= 3; y++) {
            if (z < 6 || x === 1 || x === 5 || y === 1 || y === 3) set(x, y, z, T.PLATED_GOLD);
          }
        }
      }
      set(0, 2, 4, T.PLATED_GOLD); set(0, 2, 5, T.PLATED_GOLD);
      set(6, 2, 4, T.PLATED_GOLD); set(6, 2, 5, T.PLATED_GOLD);
    });
  } else if (bid === 'RLSFRVR') {
    bp = buildSpinnerBlueprint(bid, 'FRVR', [5, 5, 5], (set) => {
      for (let x = 0; x < 5; x++) {
        for (let y = 0; y < 5; y++) {
          for (let z = 0; z < 5; z++) {
            const onBorder = ((x === 0 || x === 4 ? 1 : 0) + (y === 0 || y === 4 ? 1 : 0) + (z === 0 || z === 4 ? 1 : 0)) >= 2;
            if (onBorder) set(x, y, z, (x + y + z) % 2 === 0 ? T.PLATED_COBALT : T.HUE_BLUE);
            else if (x >= 1 && x <= 3 && y >= 1 && y <= 3 && z >= 1 && z <= 3) set(x, y, z, T.PLATED_GOLD);
          }
        }
      }
    });
  } else if (bid === 'RLSSTAR') {
    bp = buildSpinnerBlueprint(bid, 'Star', [7, 3, 7], (set) => {
      for (let z = 0; z < 7; z++) {
        for (let x = 0; x < 7; x++) {
          const dx = Math.abs(x - 3);
          const dz = Math.abs(z - 3);
          if (dx === 0 || dz === 0 || (dx <= 1 && dz <= 1) || (dx === 2 && dz === 2)) {
            set(x, 1, z, (dx === 0 && dz === 0) ? T.HUE_YELLOW : T.PLATED_GOLD);
          }
        }
      }
    });
  } else if (bid === 'RLSRACE') {
    bp = buildSpinnerBlueprint(bid, 'Race', [7, 3, 8], (set) => {
      for (let z = 0; z < 8; z++) set(1, 1, z, T.PLATED_SILVER);
      for (let x = 2; x <= 6; x++) {
        for (let z = 4; z <= 7; z++) {
          set(x, 1, z, ((x + z) % 2 === 0) ? T.SNOW : T.COAL);
        }
      }
    });
  } else if (bid === 'RLSCAFE') {
    bp = buildSpinnerBlueprint(bid, 'Cafe', [6, 5, 6], (set) => {
      for (let x = 1; x <= 4; x++) {
        for (let y = 1; y <= 3; y++) {
          for (let z = 0; z <= 4; z++) {
            set(x, y, z, z === 4 && x >= 2 && x <= 3 && y === 2 ? T.WOOD : T.SNOW);
          }
        }
      }
      set(5, 2, 1, T.SNOW); set(5, 2, 2, T.SNOW); set(5, 2, 3, T.SNOW);
      set(2, 2, 5, T.GLASS);
    });
  } else if (bid === 'RLSLF') {
    bp = buildSpinnerBlueprint(bid, 'Lost Frontier', [5, 5, 7], (set) => {
      for (let x = 0; x < 5; x++) {
        for (let y = 0; y < 5; y++) {
          set(x, y, 2, T.GRASS);
          if (x >= 1 && x <= 3 && y >= 1 && y <= 3) set(x, y, 1, T.DIRT);
        }
      }
      set(2, 2, 0, T.STONE);
      set(2, 2, 3, T.WOOD); set(2, 2, 4, T.WOOD);
      for (let x = 1; x <= 3; x++) {
        for (let y = 1; y <= 3; y++) {
          set(x, y, 5, T.LEAVES1);
        }
      }
      set(2, 2, 6, T.LEAVES1);
    });
  } else if (bid === 'RLSCASTLE') {
    bp = buildSpinnerBlueprint(bid, 'Castle', [7, 7, 8], (set) => {
      for (let x = 1; x <= 5; x++) {
        for (let y = 1; y <= 5; y++) {
          const wall = x === 1 || x === 5 || y === 1 || y === 5;
          if (!wall) continue;
          for (let z = 0; z <= 4; z++) set(x, y, z, T.BRICK_STONE);
          if ((x + y) % 2 === 0) set(x, y, 5, T.BRICK_STONE);
        }
      }
      for (let z = 5; z <= 7; z++) set(3, 3, z, T.PLATED_COBALT);
      set(4, 3, 7, T.HUE_BLUE);
    });
  }

  if (bp) BUILTIN_SPINNER_CACHE.set(bid, bp);
  return bp;
}

const ACCESS_FROM_STRING = {
  NONE: 0,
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
  DEV: 99,
};

const ACCESS_TO_STRING = {
  0: 'NONE',
  10: 'SPECTATOR',
  11: 'SPECTATORBOOSTER',
  20: 'READONLY',
  21: 'READONLYBOOSTER',
  40: 'AREABUILDER',
  41: 'AREABUILDERBOOSTER',
  50: 'BUILDER',
  51: 'BUILDERBOOSTER',
  80: 'ADMIN',
  81: 'ADMINBOOSTER',
  90: 'OWNER',
  91: 'OWNERBOOSTER',
  99: 'DEV',
};

const FRIEND_STATUS = {
  Added: 1,
  AddedAuto: 2,
  Removed: 3,
  Blocked: 4,
};

function secondsSince2020(ms = Date.now()) {
  return Math.max(0, Math.floor((ms - SECONDS_2020_EPOCH_MS) / 1000));
}

function bumpPropVersion(v) {
  let next = (v || 1) + 1;
  if (next >= 10000) next = 2;
  return next;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

const EPHEMERAL_ENTITY_FIELDS = new Set(['pos', 'speed', 'anim', 'anim_secondary', 'move_from', 'seq_ai_move']);

function valuesEqual(a, b) {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!valuesEqual(a[i], b[i])) return false;
    }
    return true;
  }
  return JSON.stringify(a) === JSON.stringify(b);
}

function writeJsonAtomic(filePath, obj) {
  ensureDir(path.dirname(filePath));
  const pidTag = (typeof process !== 'undefined' && process && process.pid) ? process.pid : 'browser';
  const tmp = `${filePath}.${pidTag}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(obj), 'utf8');
  fs.renameSync(tmp, filePath);
}

function readJsonOrNull(filePath) {
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    console.error(`Failed to parse JSON ${filePath}:`, err);
    return null;
  }
}

function dotPropSet(obj, keyPath, value) {
  if (!keyPath) return;
  const parts = String(keyPath).split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i];
    if (!cur[k] || typeof cur[k] !== 'object') {
      cur[k] = {};
    }
    cur = cur[k];
  }
  cur[parts[parts.length - 1]] = value;
}

function dotPropDelete(obj, keyPath) {
  if (!keyPath || !obj) return;
  const parts = String(keyPath).split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i];
    if (!cur[k] || typeof cur[k] !== 'object') return;
    cur = cur[k];
  }
  delete cur[parts[parts.length - 1]];
}

function encodeChunkPos(p) {
  return ((p[2] & 15) << 8) + ((p[1] & 15) << 4) + (p[0] & 15);
}

function decodeChunkPos(idx) {
  return [idx & 15, (idx >> 4) & 15, (idx >> 8) & 15];
}

function parseChunkId(chunkId) {
  let e = Number(chunkId);
  const cz = Math.round(e / ID2);
  e -= cz * ID2;
  const cy = Math.round(e / ID_FACTOR);
  const cx = e - cy * ID_FACTOR;

  const mcx = Math.floor(cx / MEGACHUNK_SIZE);
  const mcy = Math.floor(cy / MEGACHUNK_SIZE);
  const mcz = Math.floor(cz / MEGACHUNK_SIZE);
  const mcid = (mcz * ID_FACTOR + mcy) * ID_FACTOR + mcx;
  const localPos = [cx - mcx * MEGACHUNK_SIZE, cy - mcy * MEGACHUNK_SIZE, cz - mcz * MEGACHUNK_SIZE];
  return { chunkPos: [cx, cy, cz], mcPos: [mcx, mcy, mcz], localPos, mcid };
}

function decodeWorldPosFromPair(chunkId, posIdx) {
  const { chunkPos } = parseChunkId(chunkId);
  const lp = decodeChunkPos(posIdx);
  return [
    chunkPos[0] * CHUNK_SIZE + lp[0],
    chunkPos[1] * CHUNK_SIZE + lp[1],
    chunkPos[2] * CHUNK_SIZE + lp[2],
  ];
}

function computeSettlementVolumeBounds(chunkId, posIdx) {
  const wp = decodeWorldPosFromPair(chunkId, posIdx);
  const half = SETTLEMENT_EDITVOLUME_SIZE / 2;
  const min = wp.map((c) => Math.round((c - half) / CHUNK_SIZE) * CHUNK_SIZE);
  const max = min.map((c) => c + SETTLEMENT_EDITVOLUME_SIZE);
  const { mcid } = parseChunkId(chunkId);
  return { mcid, min, max };
}

function setPristineRLE(rle, localPos, isPristine) {
  const target = (localPos[2] * MEGACHUNK_SIZE + localPos[1]) * MEGACHUNK_SIZE + localPos[0];
  let pristineState = false;
  let i = 0;
  let end = 0;
  let start = 0;
  while (end <= target) {
    start = end;
    end += rle[i++];
    pristineState = !pristineState;
  }
  if (pristineState === isPristine) return false;
  rle[--i]--;
  if (target === end - 1) {
    if (i === rle.length - 1) rle.push(1);
    else rle[i + 1]++;
    if (!rle[i] && i !== 0) {
      rle[i - 1] += rle[i + 1];
      rle.splice(i, 2);
    }
  } else if (target === start) {
    if (i === 0) {
      rle.splice(0, 0, 0, 1);
    } else {
      rle[i - 1]++;
    }
  } else {
    rle.splice(i + 1, 0, 1, end - target - 1);
    rle[i] = target - start;
  }
  return true;
}

function serializeRLE(out, arr, byteSize) {
  if (!arr) {
    out.push(byteSize, 0);
    return;
  }
  let cur = arr[0];
  let run = 1;
  for (let i = 1; i < byteSize; i++) {
    if (arr[i] !== cur) {
      out.push(run, cur);
      run = 1;
      cur = arr[i];
    } else {
      run++;
    }
  }
  out.push(run, cur);
}

function deserializeRLEFromString(str, state, byteSize) {
  const c0 = str.charCodeAt(state.offs);
  const c1 = str.charCodeAt(state.offs + 1);
  if (!c1 && c0 === byteSize) {
    state.offs += 2;
    return null;
  }
  const arr = new Uint8Array(byteSize);
  let pos = 0;
  while (state.offs < str.length && pos < byteSize) {
    const count = str.charCodeAt(state.offs++);
    const val = str.charCodeAt(state.offs++);
    for (let k = 0; k < count && pos < byteSize; k++) {
      arr[pos++] = val;
    }
  }
  return arr;
}

function deserializeChunkString(input) {
  if (!input) {
    return { data: null, liquid: null, props: {} };
  }
  const str = Buffer.isBuffer(input) ? input.toString('utf8') : String(input);
  const ver = str.charCodeAt(0);
  if (ver !== VOXEL_VER && ver !== 10) {
    throw new Error(`Invalid VoxelData version byte: ${ver}`);
  }
  const state = { offs: 1 };
  const data = deserializeRLEFromString(str, state, CS3);
  const liquid = deserializeRLEFromString(str, state, CS3);
  const props = {};
  if (state.offs < str.length) {
    const propList = JSON.parse(str.slice(state.offs));
    if (Array.isArray(propList)) {
      for (const entry of propList) {
        if (Array.isArray(entry) && entry.length === 4) {
          const [x, y, z, propObj] = entry;
          const idx = (z * CS2) + (y * CHUNK_SIZE) + x;
          props[idx] = propObj;
        }
      }
    }
  }
  return { data, liquid, props };
}

function serializeChunkObject(chunk) {
  if (!chunk) return null;
  const rle = [VOXEL_VER];
  serializeRLE(rle, chunk.data, CS3);
  serializeRLE(rle, chunk.liquid, CS3);
  let propsStr = '';
  const propKeys = chunk.props ? Object.keys(chunk.props) : [];
  if (propKeys.length) {
    const list = [];
    for (const k of propKeys) {
      const idx = Number(k);
      const [x, y, z] = decodeChunkPos(idx);
      list.push([x, y, z, chunk.props[k]]);
    }
    propsStr = JSON.stringify(list);
  }
  let rleStr = '';
  for (let i = 0; i < rle.length; i += 4096) {
    rleStr += String.fromCharCode.apply(null, rle.slice(i, i + 4096));
  }
  return rleStr + propsStr;
}

function itemFromAttribString(item, str) {
  if (!str) return;
  const parts = str.split(',');
  for (let i = 0; i < parts.length; i += 2) {
    const k = parts[i];
    const v = Number(parts[i + 1]);
    if (k === '1') item.attr1 = v;
    else if (k === '2') item.attr2 = v;
    else if (k === '3') item.attr3 = v;
    else {
      if (!item.attribs) item.attribs = {};
      item.attribs[k] = v;
    }
  }
}

function sameItemIdentity(a, b) {
  return Boolean(
    a && b &&
    a.type === b.type &&
    a.id === b.id &&
    (a.attr1 || 0) === (b.attr1 || 0) &&
    (a.attr2 || 0) === (b.attr2 || 0) &&
    (a.attr3 || 0) === (b.attr3 || 0)
  );
}

function applyInvModToArray(arr, size, idx, add, item, deltaOrCount) {
  while (arr.length < size) arr.push(null);
  if (idx < 0 || idx >= size) return;
  if (add) {
    const existing = arr[idx];
    if (existing && sameItemIdentity(existing, item)) {
      existing.count = (existing.count || 1) + deltaOrCount;
    } else {
      const copy = { type: item.type, id: item.id };
      if (deltaOrCount !== 1) copy.count = deltaOrCount;
      if (item.attr1) copy.attr1 = item.attr1;
      if (item.attr2) copy.attr2 = item.attr2;
      if (item.attr3) copy.attr3 = item.attr3;
      if (item.attribs) copy.attribs = { ...item.attribs };
      arr[idx] = copy;
    }
  } else {
    const existing = arr[idx];
    if (!existing) return;
    const nextCount = (existing.count || 1) + deltaOrCount;
    if (nextCount <= 0) {
      arr[idx] = null;
    } else if (nextCount === 1) {
      delete existing.count;
    } else {
      existing.count = nextCount;
    }
  }
}

function defaultWorldUserData() {
  return {
    access_level: 10,
    build_access_level: 10,
    build_access_wait: 0,
    pos_adv: 0,
    wg: 'default',
    home: 'default',
    attribs: { stamina: 1000000, o2: 0 },
    inventory: { size: 40, items: new Array(40).fill(null) },
    equip: { size: 3, items: [null, null, null] },
    quickbar: null,
    reddot: {},
    tut: null,
    todo: [],
    gems_claimed: {},
    inv_gen: 0,
    script: {},
  };
}

/** Persistent disk store for users, worlds, continents, megachunks, chunks, and user state. */
class WorldStore {
  constructor(dataDir) {
    this.dataDir = dataDir || (typeof __dirname !== 'undefined' ? path.join(__dirname, '..', 'data') : '/worlds-data');
    this.worldsDir = path.join(this.dataDir, 'worlds');
    this.blueprintsDir = path.join(this.dataDir, 'blueprints');
    this.photosDir = path.join(this.dataDir, 'photos');
    this.mediaDir = path.join(this.dataDir, 'media');
    this.usersPath = path.join(this.dataDir, 'users.json');
    this.globalStatePath = path.join(this.dataDir, 'global_state.json');
    ensureDir(this.dataDir);
    ensureDir(this.worldsDir);
    ensureDir(this.blueprintsDir);
    ensureDir(this.photosDir);
    ensureDir(this.mediaDir);
    this.worldCache = new Map();
    this.globalState = this._loadGlobalState();
    this.users = this._loadUsers();
    this._scanWorldSeq();
    this.nextBlueprintSeq = this._scanPrefixSeq(this.blueprintsDir, /^[ER](\d+)\.json$/, 1000);
    this.nextPhotoSeq = this._scanPrefixSeq(this.photosDir, /^P(\d+)\.json$/, 1000);
  }

  _loadGlobalState() {
    const existing = readJsonOrNull(this.globalStatePath);
    if (existing && typeof existing === 'object') {
      return {
        ...existing,
        motd: typeof existing.motd === 'string' ? existing.motd : '',
        motdidx: Number(existing.motdidx) || 0,
        latest_news_ts: Number(existing.latest_news_ts) || 0,
      };
    }
    return { motd: '', motdidx: 0, latest_news_ts: 0 };
  }

  _saveGlobalState() {
    writeJsonAtomic(this.globalStatePath, this.globalState);
  }

  getGlobalState() {
    return this.globalState;
  }

  setGlobalMotd(text) {
    this.globalState.motd = String(text || '');
    this.globalState.motdidx = (this.globalState.motdidx || 0) + 1;
    this._saveGlobalState();
    return this.globalState;
  }

  setGlobalField(key, val) {
    this.globalState[key] = val;
    this._saveGlobalState();
    return this.globalState;
  }

  _scanPrefixSeq(dir, pattern, initial) {
    let maxSeq = initial;
    if (!fs.existsSync(dir)) return maxSeq + 1;
    for (const entry of fs.readdirSync(dir)) {
      const m = entry.match(pattern);
      if (m) {
        const n = Number(m[1]);
        if (Number.isFinite(n) && n > maxSeq) maxSeq = n;
      }
    }
    return maxSeq + 1;
  }

  _applyOfflineEntitlements(user) {
    if (!user || typeof user !== 'object') return false;
    let changed = false;
    if (!user.public || typeof user.public !== 'object') {
      user.public = {};
      changed = true;
    }
    const pub = user.public;
    if (!pub.permissions || typeof pub.permissions !== 'object') {
      pub.permissions = {};
      changed = true;
    }
    const perms = pub.permissions;
    const minLimits = { max_worlds: 999, max_blueprints: 999, max_photos: 9999, photo_showcase_size: 8 };
    for (const [k, v] of Object.entries(minLimits)) {
      if ((perms[k] || 0) < v) {
        perms[k] = v;
        changed = true;
      }
    }
    for (const permKey of ['sysadmin', 'csr', 'team']) {
      if (perms[permKey] === undefined) {
        perms[permKey] = 0;
        changed = true;
      }
    }
    if (!pub.boosts || typeof pub.boosts !== 'object') {
      pub.boosts = {};
      changed = true;
    }
    if (!perms.owned || typeof perms.owned !== 'object') {
      perms.owned = {};
      changed = true;
    }
    const defaultCurrencies = {
      gem: 999999999,
      gems: 999999999,
      orb: 999999999,
      orbs: 999999999,
      boost_token: 999999,
      world_slot: 8,
      photo_showcase_slot: 4,
    };
    for (const [k, v] of Object.entries(defaultCurrencies)) {
      if (typeof perms.owned[k] !== 'number' || perms.owned[k] < v) {
        perms.owned[k] = v;
        changed = true;
      }
    }
    for (const spentKey of ['gem_spent', 'gems_spent', 'orb_spent', 'orbs_spent', 'boost_token_spent', 'orbs_ineligible']) {
      if (pub[spentKey] !== 0) {
        pub[spentKey] = 0;
        changed = true;
      }
    }
    for (const key of ALL_OFFLINE_ENTITLEMENTS) {
      if (!perms.owned[key]) {
        perms.owned[key] = 1;
        changed = true;
      }
    }
    if (!pub.blueprints || typeof pub.blueprints !== 'object') {
      pub.blueprints = { edit: {}, library: {} };
      changed = true;
    } else {
      if (!pub.blueprints.edit || typeof pub.blueprints.edit !== 'object') {
        pub.blueprints.edit = {};
        changed = true;
      } else {
        for (const entry of Object.values(pub.blueprints.edit)) {
          if (entry && entry.last_publish !== undefined && (typeof entry.last_publish !== 'string' || !/^R[A-Z0-9]+$/.test(entry.last_publish))) {
            delete entry.last_publish;
            changed = true;
          }
        }
      }
      if (!pub.blueprints.library || typeof pub.blueprints.library !== 'object') {
        pub.blueprints.library = {};
        changed = true;
      }
    }
    if (!Array.isArray(pub.photos)) {
      pub.photos = [];
      changed = true;
    }
    if (!pub.motd || typeof pub.motd !== 'object') {
      pub.motd = {};
      changed = true;
    }
    if (!pub.login_rewards || typeof pub.login_rewards !== 'object') {
      pub.login_rewards = {};
      changed = true;
    }
    if (!user.friends || typeof user.friends !== 'object') {
      user.friends = {};
      changed = true;
    }
    if (!user.stats || typeof user.stats !== 'object') {
      user.stats = {};
      changed = true;
    }
    if (typeof user.banned !== 'boolean') {
      user.banned = false;
      changed = true;
    }
    if (typeof user.muted_until !== 'number') {
      user.muted_until = 0;
      changed = true;
    }
    if (typeof user.headshot_angle !== 'number') {
      user.headshot_angle = 35;
      changed = true;
    }
    if (user.public.headshot_angle !== user.headshot_angle) {
      user.public.headshot_angle = user.headshot_angle;
      changed = true;
    }
    return changed;
  }

  _loadUsers() {
    const existing = readJsonOrNull(this.usersPath);
    if (existing && typeof existing === 'object') {
      let dirty = false;
      for (const user of Object.values(existing)) {
        if (this._applyOfflineEntitlements(user)) dirty = true;
      }
      if (dirty) writeJsonAtomic(this.usersPath, existing);
      return existing;
    }
    return {};
  }

  _saveUsers() {
    writeJsonAtomic(this.usersPath, this.users);
  }

  _scanWorldSeq() {
    let maxId = 1000;
    if (fs.existsSync(this.worldsDir)) {
      for (const name of fs.readdirSync(this.worldsDir)) {
        const n = Number(name);
        if (Number.isInteger(n) && n > maxId) maxId = n;
      }
    }
    this.nextWorldId = maxId + 1;
  }

  _worldDir(worldId) {
    return path.join(this.worldsDir, String(worldId));
  }

  _loadWorldState(worldId) {
    const id = String(worldId);
    if (this.worldCache.has(id)) return this.worldCache.get(id);
    const dir = this._worldDir(id);
    const meta = readJsonOrNull(path.join(dir, 'meta.json'));
    if (!meta) return null;
    if (this._normalizeWorldMeta(meta)) {
      writeJsonAtomic(path.join(dir, 'meta.json'), meta);
    }

    const mcData = readJsonOrNull(path.join(dir, 'megachunks.json')) || {
      mc: {},
      mc2d: {},
      mchc: { 0: { mcid: 0, choices: {} } },
    };
    const entData = readJsonOrNull(path.join(dir, 'entities.json')) || {
      nextId: 100,
      entities: {},
    };
    const entities = new Map();
    let entsDirty = false;
    if (entData.entities && typeof entData.entities === 'object') {
      for (const [eidStr, ent] of Object.entries(entData.entities)) {
        const eid = Number(eidStr);
        if (Number.isInteger(eid) && eid > 0 && ent && typeof ent === 'object') {
          for (const seqField of ['seq_ai_move', 'seq_ai_statemod', 'seq_statetrans']) {
            if (ent[seqField] !== undefined && typeof ent[seqField] !== 'string') {
              delete ent[seqField];
              entsDirty = true;
            }
          }
          entities.set(eid, ent);
        }
      }
    }
    const state = {
      id,
      dir,
      meta,
      mcData,
      chunks: new Map(), // chunkId string -> { data, liquid, props }
      users: new Map(),  // userId string -> worldUserData
      entities,          // entId number -> entity data object
      nextEntId: Math.max(100, Number(entData.nextId) || 100),
      nextVolumeSeq: this._scanMaxVolumeSeq(mcData),
      _entSaveTimer: null,
      _entDirty: false,
    };
    if (entsDirty) {
      this._saveEntities(state);
    }
    this.worldCache.set(id, state);
    this._repairSettlementVolumes(state);
    return state;
  }

  _normalizeWorldMeta(meta) {
    if (!meta || typeof meta !== 'object') return false;
    let changed = false;
    const isUnlim = Boolean(meta.unlimited);

    for (const bogus of ['admin_log_fetch', 'frozen_log_fetch', 'like']) {
      if (Object.prototype.hasOwnProperty.call(meta, bogus)) {
        delete meta[bogus];
        changed = true;
      }
    }
    for (const optStr of ['load_spinner', 'info_bg']) {
      if (meta[optStr] === null || meta[optStr] === '' || meta[optStr] === 'default') {
        delete meta[optStr];
        changed = true;
      }
    }

    if ((meta.boost_count || 0) < 15) {
      meta.boost_count = 15;
      changed = true;
    }

    const accDef = typeof meta.access_default === 'number' ? meta.access_default : 50;
    const defaults = {
      desc: '',
      sky: 'default',
      boost_icon: 0,
      boost_rewards: 0,
      time_scale: 1,
      time_offs: 0,
      user_distance: 0,
      show_names: 1,
      chat_cooldown: 0,
      chat_minimum_account_age: 0,
      access_default: accDef,
      access_public: 1,
      access_listed: 1,
      access_modify: accDef >= 80 ? 12 : accDef >= 50 ? 8 : accDef >= 40 ? 4 : 0,
      access_viewer: (accDef >= 20 && accDef < 40) ? 1 : 0,
      access_fly: isUnlim ? 10 : 100,
      access_chat: 20,
      access_blueprint: 10,
      access_mob: 40,
      access_sapling: 50,
      access_waygate: 10,
      access_leapgate: 40,
      access_trigger_edit: 80,
      access_trigger_chat: 80,
      access_area_clear: 90,
      access_place_invisible: 80,
      access_settlement: 50,
      access_exvolume: 50,
      access_keep_pos: 10,
      access_keep_trigger_state: 10,
      unlimited_items: isUnlim ? 40 : 100,
      give: isUnlim ? 40 : 100,
      liquid: 1,
      flora: 1,
      prop_placement: 1,
      item_drop: isUnlim ? 0 : 1,
      settlements: isUnlim ? 0 : 1,
      factories: isUnlim ? 0 : 1,
      energy: isUnlim ? 0 : 1,
      o2: 1,
      falldamage: 1,
      consumables: isUnlim ? 0 : 1,
      tool_lock: isUnlim ? 0 : 4,
      free_pos: isUnlim ? 1 : 0,
      photo_move: 1,
      race_as_visitor: isUnlim ? 2 : 0,
    };
    for (const [k, defVal] of Object.entries(defaults)) {
      if (meta[k] === undefined || meta[k] === null) {
        meta[k] = defVal;
        changed = true;
      }
    }
    if (!isUnlim && meta.access_fly === 10 && !meta._custom_fly) {
      meta.access_fly = 100;
      changed = true;
    }

    const bqDefaults = {
      threshold: 0,
      afk: 0,
      manual: 0,
      autopromote: 1,
      mute: 0,
      spectate: 0,
      force_ui: 0,
    };
    if (!meta.build_queue || typeof meta.build_queue !== 'object') {
      meta.build_queue = { ...bqDefaults };
      changed = true;
    } else {
      for (const [k, defVal] of Object.entries(bqDefaults)) {
        if (meta.build_queue[k] === undefined || meta.build_queue[k] === null) {
          meta.build_queue[k] = defVal;
          changed = true;
        }
      }
    }

    return changed;
  }

  _repairSettlementVolumes(state) {
    if (!state || !state.meta || !state.meta.waygates) return;
    if (state.meta.unlimited && !state.meta.settlements) return;
    for (const [wgid, wg] of Object.entries(state.meta.waygates)) {
      if (!wg || !(wg.flags & WAYGATE_FLAG_SETTLEMENT) || !Array.isArray(wg.pos) || wg.pos.length < 2) continue;
      const volId = `${VOLUME_SETTLEMENT_PREFIX}${wgid}`;
      let exists = false;
      for (const mc of Object.values(state.mcData.mc || {})) {
        if (mc && mc.volumes && mc.volumes[volId]) {
          exists = true;
          break;
        }
      }
      if (!exists) {
        this.ensureSettlementVolume(state, wgid, wg.pos[0], wg.pos[1], state.meta.owner_id);
      }
    }
  }

  _scanMaxVolumeSeq(mcData) {
    let maxSeq = 0;
    if (mcData && mcData.mc) {
      for (const mc of Object.values(mcData.mc)) {
        if (!mc || !mc.volumes) continue;
        for (const vid of Object.keys(mc.volumes)) {
          const m = String(vid).match(/^v(\d+)$/);
          if (m) {
            const n = Number(m[1]);
            if (n > maxSeq) maxSeq = n;
          }
        }
      }
    }
    return maxSeq + 1;
  }

  _saveEntities(state) {
    if (state._entSaveTimer) {
      clearTimeout(state._entSaveTimer);
      state._entSaveTimer = null;
    }
    state._entDirty = false;
    const obj = {};
    for (const [eid, ent] of state.entities.entries()) {
      obj[String(eid)] = ent;
    }
    writeJsonAtomic(path.join(state.dir, 'entities.json'), {
      nextId: state.nextEntId,
      entities: obj,
    });
  }

  _scheduleEntitiesSave(state) {
    state._entDirty = true;
    if (state._entSaveTimer) return;
    state._entSaveTimer = setTimeout(() => {
      state._entSaveTimer = null;
      if (state._entDirty) {
        this._saveEntities(state);
      }
    }, 2000);
    if (state._entSaveTimer && typeof state._entSaveTimer.unref === 'function') {
      state._entSaveTimer.unref();
    }
  }

  flush() {
    for (const state of this.worldCache.values()) {
      if (state._entDirty) {
        this._saveEntities(state);
      }
    }
  }

  evictIdleWorld(worldId) {
    const id = String(worldId);
    const state = this.worldCache.get(id);
    if (!state) return false;
    if (state._entSaveTimer) {
      clearTimeout(state._entSaveTimer);
      state._entSaveTimer = null;
    }
    if (state._entDirty) {
      this._saveEntities(state);
    }
    this.worldCache.delete(id);
    return true;
  }

  listWorldIds() {
    const ids = new Set(Array.from(this.worldCache.keys()));
    if (fs.existsSync(this.worldsDir)) {
      for (const entry of fs.readdirSync(this.worldsDir)) {
        if (/^\d+$/.test(entry)) ids.add(entry);
      }
    }
    return Array.from(ids).sort((a, b) => Number(a) - Number(b));
  }

  compactWorld(worldId) {
    const wid = String(worldId);
    const wDir = this._worldDir(wid);
    const chunksDir = path.join(wDir, 'chunks');
    let compactedChunks = 0;
    let bytesBefore = 0;
    let bytesAfter = 0;

    if (fs.existsSync(chunksDir)) {
      const cachedState = this.worldCache.get(wid);
      for (const entry of fs.readdirSync(chunksDir)) {
        if (!entry.endsWith('.json')) continue;
        const cid = entry.slice(0, -5);
        const filePath = path.join(chunksDir, entry);
        let rawText;
        let raw;
        try {
          rawText = fs.readFileSync(filePath, 'utf8');
          raw = JSON.parse(rawText);
        } catch (_) {
          continue;
        }
        if (!raw || typeof raw !== 'object') continue;
        if (raw.v === 2 && typeof raw.s === 'string') {
          bytesBefore += rawText.length;
          bytesAfter += rawText.length;
          continue;
        }
        const chunk = {
          data: raw.data ? new Uint8Array(Buffer.from(raw.data, 'base64')) : null,
          liquid: raw.liquid ? new Uint8Array(Buffer.from(raw.liquid, 'base64')) : null,
          props: raw.props || {},
          _serialized: null,
        };
        for (const [posKey, prop] of Object.entries(chunk.props)) {
          if (prop && prop.id === ITEM_BAG_ID && (!Array.isArray(prop.d) || !prop.d.some(Boolean))) {
            delete chunk.props[posKey];
            const posIdx = Number(posKey);
            if (chunk.data && Number.isInteger(posIdx) && posIdx >= 0 && posIdx < chunk.data.length && chunk.data[posIdx] >= TILE_PROP_BASE) {
              chunk.data[posIdx] = 0;
            }
          }
        }
        const s = serializeChunkObject(chunk);
        chunk._serialized = s;
        const outObj = { v: 2, s };
        const newText = JSON.stringify(outObj);
        writeJsonAtomic(filePath, outObj);
        if (cachedState && cachedState.chunks.has(cid)) {
          cachedState.chunks.set(cid, chunk);
        }
        compactedChunks++;
        bytesBefore += rawText.length;
        bytesAfter += newText.length;
      }
    }

    return { compactedChunks, bytesBefore, bytesAfter };
  }

  compactAllWorlds(opts = {}) {
    let compactedChunks = 0;
    let prunedJournals = 0;
    let bytesBefore = 0;
    let bytesAfter = 0;
    for (const wid of this.listWorldIds()) {
      const res = this.compactWorld(wid, opts);
      compactedChunks += res.compactedChunks;
      prunedJournals += res.prunedJournals;
      bytesBefore += res.bytesBefore;
      bytesAfter += res.bytesAfter;
    }
    return { compactedChunks, prunedJournals, bytesBefore, bytesAfter };
  }

  _saveWorldMeta(state) {
    writeJsonAtomic(path.join(state.dir, 'meta.json'), state.meta);
  }

  _saveMegaChunks(state) {
    writeJsonAtomic(path.join(state.dir, 'megachunks.json'), state.mcData);
  }

  _loadChunk(state, chunkId) {
    const key = String(chunkId);
    if (state.chunks.has(key)) return state.chunks.get(key);
    const filePath = path.join(state.dir, 'chunks', `${key}.json`);
    const raw = readJsonOrNull(filePath);
    if (!raw) return null;
    let chunk;
    if (raw.v === 2 && typeof raw.s === 'string') {
      const parsed = deserializeChunkString(raw.s);
      chunk = {
        data: parsed.data,
        liquid: parsed.liquid,
        props: parsed.props || {},
        _persisted: raw.s,
        _serialized: raw.s,
      };
    } else {
      chunk = {
        data: raw.data ? new Uint8Array(Buffer.from(raw.data, 'base64')) : null,
        liquid: raw.liquid ? new Uint8Array(Buffer.from(raw.liquid, 'base64')) : null,
        props: raw.props || {},
        _serialized: null,
      };
    }
    let dirty = false;
    for (const [posKey, prop] of Object.entries(chunk.props)) {
      if (prop && prop.id === ITEM_BAG_ID && (!Array.isArray(prop.d) || !prop.d.some(Boolean))) {
        delete chunk.props[posKey];
        const posIdx = Number(posKey);
        if (chunk.data && Number.isInteger(posIdx) && posIdx >= 0 && posIdx < chunk.data.length && chunk.data[posIdx] >= TILE_PROP_BASE) {
          chunk.data[posIdx] = 0;
        }
        dirty = true;
      }
    }
    state.chunks.set(key, chunk);
    if (dirty) {
      this._saveChunk(state, key, chunk);
    }
    return chunk;
  }

  _saveChunk(state, chunkId, chunk) {
    const key = String(chunkId);
    const s = serializeChunkObject(chunk);
    chunk._serialized = s;
    state.chunks.set(key, chunk);
    const filePath = path.join(state.dir, 'chunks', `${key}.json`);
    // Repeated simulation updates can settle on the exact same RLE terrain.
    // Compare with the persisted payload, not the mutable network serialization.
    if (chunk._persisted===s && fs.existsSync(filePath)) return;
    writeJsonAtomic(filePath, { v: 2, s });
    chunk._persisted=s;
  }

  getUser(userId) {
    return this.users[userId] || null;
  }

  setUserPassword(userId, newPasswordHash) {
    const user = this.users[userId];
    if (!user) return { err: 'ERR_USER_NOT_FOUND' };
    const prevHash = user.password_hash || '';
    user.password_hash = newPasswordHash;
    user.updated_at = Math.max(Date.now(), (Number(user.updated_at) || 0) + 1);
    this._saveUsers();
    return {
      ok: true,
      user_id: user.user_id,
      prev_password_hash: prevHash,
      password_hash: user.password_hash,
      updated_at: user.updated_at,
    };
  }

  createUser({ user_id, password, display_name, email }) {
    if (this.users[user_id]) {
      return { err: 'ERR_USER_EXISTS' };
    }
    const niceName = display_name || (user_id.startsWith('anon_') ? `Explorer_${user_id.slice(5, 9)}` : user_id);
    const user = {
      user_id,
      display_name: niceName,
      password_hash: password || '',
      email: email || null,
      created: Date.now(),
      updated_at: Date.now(),
      public: {
        display_name: niceName,
        permissions: {
          max_worlds: 999,
          max_blueprints: 999,
          max_photos: 9999,
          sysadmin: 0,
          csr: 0,
          team: 0,
        },
        worlds: {},
        recent: {},
        costume: { name: 'villager_1' },
      },
    };
    this._applyOfflineEntitlements(user);
    this.users[user_id] = user;
    this._saveUsers();
    return { user };
  }

  ensureUser(userId, displayName) {
    if (this.users[userId]) {
      if (this._applyOfflineEntitlements(this.users[userId])) {
        this._saveUsers();
      }
      return this.users[userId];
    }
    return this.createUser({ user_id: userId, display_name: displayName }).user;
  }

  setUserChannelData(userId, keyPath, value) {
    const user = this.users[userId];
    if (!user) return;
    if (keyPath === 'public' || keyPath.startsWith('public.')) {
      const sub = keyPath === 'public' ? '' : keyPath.slice(7);
      if (!sub) user.public = value;
      else if (value === undefined) dotPropDelete(user.public, sub);
      else dotPropSet(user.public, sub, value);
      if (keyPath === 'public.display_name' && value) {
        user.display_name = value;
        user.updated_at = Date.now();
      } else if (keyPath === 'public.costume') {
        user.updated_at = Date.now();
      }
      this._saveUsers();
    }
  }

  createWorld(userId, opts = {}) {
    const user = this.ensureUser(userId);
    const worldId = String(this.nextWorldId++);
    const isAdventure = opts.world_mode === 'adventure' || opts.world_type === 'v1' || opts.unlimited === false || opts.unlimited === 0;
    const worldType = isAdventure ? 'v1' : (opts.world_type || 'v2');
    const unlimited = !isAdventure;

    let targetDefault = 50;
    if ([0, 10, 20, 40, 50].includes(opts.access_default)) {
      targetDefault = opts.access_default;
    } else if (opts.access_modify === 0) {
      targetDefault = opts.access_viewer ? 20 : 10;
    }
    const targetPublic = (opts.access_public === false || opts.access_public === 0) ? 0 : 1;
    if (!targetPublic && ![10, 20, 40, 50].includes(opts.access_default)) {
      targetDefault = 0;
    }
    const targetModify = targetDefault >= 50 ? 8 : targetDefault >= 40 ? 4 : 0;
    const targetViewer = (targetDefault >= 20 && targetDefault < 40) ? 1 : 0;

    let seed = Number(opts.seed);
    if (!Number.isFinite(seed) || seed === 0) {
      seed = worldType === 'flat' ? 2 : Math.floor(100000 + Math.random() * 900000000);
    }

    const now = Date.now();
    const name = (opts.name && String(opts.name).trim()) || `${user.display_name}'s World`;
    const meta = {
      world_id: worldId,
      name,
      desc: '',
      owner: { user_id: user.user_id, display_name: user.display_name },
      owner_id: user.user_id,
      created: now,
      seed,
      world_type: worldType,
      unlimited,
      need_init: 0,
      time_scale: opts.time_scale !== undefined ? opts.time_scale : 1,
      time_offs: opts.time_offs !== undefined ? opts.time_offs : 0,
      sky: 'default',
      boost_icon: 0,
      boost_rewards: 0,
      user_distance: 0,
      chat_cooldown: 0,
      chat_minimum_account_age: 0,
      access_default: targetDefault,
      access_public: targetPublic,
      access_listed: targetPublic,
      access_modify: targetModify,
      access_viewer: targetViewer,
      access_fly: unlimited ? 10 : 100,
      access_chat: 20,
      access_blueprint: 10,
      access_waygate: 10,
      access_leapgate: 40,
      access_trigger_edit: 80,
      access_trigger_chat: 80,
      access_race_join: 10,
      access_race_edit: 10,
      access_sapling: 50,
      access_settlement: 50,
      access_exvolume: 50,
      access_area_clear: 90,
      access_place_invisible: 80,
      access_mob: 40,
      access_keep_pos: 10,
      access_keep_trigger_state: 10,
      unlimited_items: unlimited ? 40 : 100,
      give: unlimited ? 40 : 100,
      tool_lock: unlimited ? 0 : 4,
      free_pos: unlimited ? 1 : 0,
      photo_move: 1,
      liquid: 1,
      flora: 1,
      prop_placement: 1,
      item_drop: unlimited ? 0 : 1,
      settlements: unlimited ? 0 : 1,
      factories: unlimited ? 0 : 1,
      energy: unlimited ? 0 : 1,
      o2: 1,
      falldamage: 1,
      consumables: unlimited ? 0 : 1,
      race_as_visitor: unlimited ? 2 : 0,
      show_names: 1,
      single_client: 1,
      reset_id: 1,
      inventory_gen: 0,
      waygates: {},
      boost_count: 15,
      views: 1,
      likes: 0,
      build_queue: { threshold: 0, afk: 0, manual: 0, autopromote: 1, mute: 0, spectate: 0, force_ui: 0 },
      has_password: 0,
      password_hash: null,
      access_map: {},
      mutes: {},
      access_tokens: {},
      frozen: false,
      deleted: false,
      pending_access: {
        access_public: targetPublic,
        access_default: targetDefault,
        access_modify: targetModify,
        access_viewer: targetViewer,
      },
    };

    const dir = this._worldDir(worldId);
    ensureDir(dir);
    ensureDir(path.join(dir, 'continents'));
    ensureDir(path.join(dir, 'chunks'));
    ensureDir(path.join(dir, 'users'));

    const state = {
      id: worldId,
      dir,
      meta,
      mcData: {
        mc: {},
        mc2d: {},
        mchc: { 0: { mcid: 0, choices: {} } },
      },
      chunks: new Map(),
      users: new Map(),
      entities: new Map(),
      nextEntId: 100,
      nextVolumeSeq: 1,
      _entSaveTimer: null,
      _entDirty: false,
    };
    this.worldCache.set(worldId, state);
    this._saveWorldMeta(state);
    this._saveMegaChunks(state);

    const worldSummary = { name: meta.name, created: meta.created, frozen: false };
    user.public.worlds[worldId] = worldSummary;
    this._saveUsers();

    return { worldId, meta, worldSummary };
  }

  deleteWorld(userId, worldId) {
    const id = String(worldId);
    const state = this._loadWorldState(id);
    if (state && state.meta) {
      state.meta.deleted = true;
      this._saveWorldMeta(state);
    }
    const ownerId = (state && state.meta && state.meta.owner_id) || userId;
    const owner = this.users[ownerId];
    if (owner) {
      delete owner.public.worlds[id];
      delete owner.public.recent[id];
    }
    if (userId && this.users[userId] && userId !== ownerId) {
      delete this.users[userId].public.worlds[id];
      delete this.users[userId].public.recent[id];
    }
    this._saveUsers();
    return true;
  }

  forgetWorld(userId, worldId) {
    const id = String(worldId);
    const user = this.users[userId];
    if (user) {
      delete user.public.recent[id];
      this._saveUsers();
    }
    return true;
  }

  recordRecentWorld(userId, worldId) {
    const user = this.users[userId];
    if (!user) return;
    user.public.recent[String(worldId)] = { when: Math.floor(Date.now() / 1000) };
    this._saveUsers();
  }

  getWorldMeta(worldId, includeDeleted = false) {
    const state = this._loadWorldState(worldId);
    if (!state || !state.meta) return null;
    if (!includeDeleted && state.meta.deleted) return null;
    if (state.meta.owner_id && this.users[state.meta.owner_id]) {
      const ownerName = this.users[state.meta.owner_id].display_name;
      if (ownerName && (!state.meta.owner || state.meta.owner.display_name !== ownerName)) {
        state.meta.owner = { user_id: state.meta.owner_id, display_name: ownerName };
      }
    }
    return state.meta;
  }

  getWorldPublicMeta(worldId) {
    const meta = this.getWorldMeta(worldId);
    if (!meta) return null;
    const out = { ...meta };
    if (out.need_init) {
      out.access_modify = 8;
      out.access_default = 50;
    }
    delete out.password_hash;
    delete out.petTestWild;
    delete out.access_tokens;
    delete out.access_map;
    delete out.mutes;
    return out;
  }

  getWorldInfo(worldId, activePlayers = 0, requesterUid = null) {
    const meta = this.getWorldMeta(worldId);
    if (!meta) return null;
    const acc = requesterUid ? this.getUserWorldAccess(worldId, requesterUid) : null;
    const userAccess = acc ? acc.levelNum : (meta.access_public ? (meta.access_default !== undefined ? meta.access_default : 50) : 0);
    return {
      world_id: meta.world_id,
      name: meta.name,
      desc: meta.desc || '',
      owner: meta.owner,
      owner_id: meta.owner_id,
      created: meta.created,
      seed: meta.seed,
      world_type: meta.world_type,
      unlimited: meta.unlimited,
      need_init: meta.need_init,
      access_public: meta.access_public,
      access_listed: meta.access_listed !== undefined ? meta.access_listed : 1,
      access_modify: meta.access_modify,
      access_viewer: meta.access_viewer ? 1 : 0,
      access_default: meta.access_default,
      user_access: userAccess,
      full: false,
      waygates: meta.waygates || {},
      boost_count: meta.boost_count || 0,
      boosters: meta.boosters || {},
      boost_rewards: meta.boost_rewards || 0,
      boost_icon: meta.boost_icon || 0,
      ...(meta.load_spinner ? { load_spinner: meta.load_spinner } : {}),
      ...(meta.info_bg ? { info_bg: meta.info_bg } : {}),
      sky: meta.sky || 'default',
      time_scale: meta.time_scale !== undefined ? meta.time_scale : 1,
      time_offs: meta.time_offs !== undefined ? meta.time_offs : 0,
      user_distance: meta.user_distance || 0,
      spotlit_buzzer: meta.spotlit_buzzer || null,
      image: meta.image || null,
      views: meta.views || 1,
      likes: meta.likes || 0,
      frozen: Boolean(meta.frozen),
      has_password: Boolean(meta.password_hash),
    };
  }

  listWorldInfos(playerCountsByWorld = {}) {
    const list = [];
    if (!fs.existsSync(this.worldsDir)) return list;
    for (const id of fs.readdirSync(this.worldsDir)) {
      const meta = this.getWorldMeta(id);
      if (!meta || meta.frozen) continue;
      const info = this.getWorldInfo(id, playerCountsByWorld[id] || 0);
      if (info) list.push(info);
    }
    list.sort((a, b) => (b.created || 0) - (a.created || 0));
    return list;
  }

  listWorldIds(filter = {}, publicOnly = false) {
    let infos = this.listWorldInfos();
    if (publicOnly) infos = infos.filter((world) => world.access_public && world.access_listed);
    if (filter.text) {
      const q = String(filter.text).toLowerCase();
      infos = infos.filter((w) => w.name.toLowerCase().includes(q) || String(w.world_id) === q);
    }
    if (filter.filter_unlimited === 0) {
      infos = infos.filter((w) => !w.unlimited);
    }
    return infos.map((w) => w.world_id);
  }

  setWorldChannelData(worldId, keyPath, value) {
    const state = this._loadWorldState(worldId);
    if (!state) return;
    if (keyPath.startsWith('public.')) {
      const sub = keyPath.slice(7);
      if (value === undefined) dotPropDelete(state.meta, sub);
      else dotPropSet(state.meta, sub, value);
      this._saveWorldMeta(state);
      if (sub === 'name' && state.meta.owner_id && this.users[state.meta.owner_id]) {
        const u = this.users[state.meta.owner_id];
        if (u.public.worlds[worldId]) {
          u.public.worlds[worldId].name = value;
          this._saveUsers();
        }
      }
    }
  }

  ensureSettlementVolume(state, wgid, chunkId, posIdx, ownerId) {
    const volId = `${VOLUME_SETTLEMENT_PREFIX}${wgid}`;
    const { mcid, min, max } = computeSettlementVolumeBounds(chunkId, posIdx);
    const ops = [];
    let existingVol = null;

    for (const [oldMcidKey, mc] of Object.entries(state.mcData.mc || {})) {
      if (mc && mc.volumes && mc.volumes[volId]) {
        const oldMcid = Number(oldMcidKey);
        existingVol = mc.volumes[volId];
        if (oldMcid !== mcid) {
          delete mc.volumes[volId];
          ops.push(['volm', volId, null, oldMcid]);
        }
        break;
      }
    }

    const targetMc = this.ensureMegaChunk(state, mcid);
    targetMc.volumes = targetMc.volumes || {};
    const vol = existingVol || {
      volume_id: volId,
      mcid,
      min,
      max,
      access: {
        default_level: 20,
        ids: {},
      },
      props: {},
      tags: [],
      settlement: { unlocks: {}, progress: {} },
    };
    vol.volume_id = volId;
    vol.mcid = mcid;
    vol.min = min;
    vol.max = max;
    vol.access = vol.access || { default_level: 20, ids: {} };
    vol.access.ids = vol.access.ids || {};
    if (ownerId && !vol.access.ids[ownerId]) {
      vol.access.ids[ownerId] = { level: 90 };
    }
    vol.settlement = vol.settlement || { unlocks: {}, progress: {} };
    vol.settlement.unlocks = vol.settlement.unlocks || {};
    vol.settlement.progress = vol.settlement.progress || {};
    targetMc.volumes[volId] = vol;

    this._saveMegaChunks(state);
    ops.push(['volm', volId, vol, mcid]);
    return { mcid, volId, vol, ops };
  }

  setWaygate(worldId, params, userId) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    state.meta.waygates = state.meta.waygates || {};

    const chunkId = Number(params.chunk_id);
    const posIdx = Number(params.pos_idx);
    if (!Number.isFinite(chunkId) || !Number.isFinite(posIdx)) {
      return { err: 'ERR_INVALID_PARAMS' };
    }
    const rot = Number.isFinite(Number(params.rot)) ? Number(params.rot) : 0;

    let wgid = String(params.wgid || 'default').trim() || 'default';
    let isSettlement;
    if (wgid === WAYGATE_SETTLEMENT_AUTO) {
      let n = 1;
      while (state.meta.waygates[`${WAYGATE_SETTLEMENT_PREFIX}${n}`]) n++;
      wgid = `${WAYGATE_SETTLEMENT_PREFIX}${n}`;
      isSettlement = true;
    } else {
      const prev = state.meta.waygates[wgid];
      if (params.is_settlement !== undefined) {
        isSettlement = Boolean(params.is_settlement);
      } else if (wgid === 'default' && state.meta.settlements) {
        isSettlement = Boolean(prev && (prev.flags & WAYGATE_FLAG_SETTLEMENT)) || Boolean(state.meta.settlements);
      } else {
        isSettlement = Boolean(prev && (prev.flags & WAYGATE_FLAG_SETTLEMENT));
      }
    }

    const removedWgids = [];
    let inheritedPrev = null;
    for (const [otherId, otherEntry] of Object.entries(state.meta.waygates)) {
      if (otherId === wgid || !otherEntry || !Array.isArray(otherEntry.pos)) continue;
      if (Number(otherEntry.pos[0]) === chunkId && Number(otherEntry.pos[1]) === posIdx) {
        if (!inheritedPrev) inheritedPrev = otherEntry;
        removedWgids.push(otherId);
        delete state.meta.waygates[otherId];
      }
    }

    const prev = state.meta.waygates[wgid] || inheritedPrev || {};
    const imgid = params.imgid !== undefined ? params.imgid : prev.imgid;
    const entry = {
      pos: [chunkId, posIdx, rot],
      flags: WAYGATE_FLAG_LISTED | (isSettlement ? WAYGATE_FLAG_SETTLEMENT : 0),
      ...(imgid !== undefined ? { imgid } : {}),
      name: params.name || prev.name || (wgid === 'default' ? 'Spawn' : wgid),
    };
    state.meta.waygates[wgid] = entry;
    this._saveWorldMeta(state);

    let volOps = [];
    if (isSettlement) {
      const ownerId = userId || state.meta.owner_id;
      const res = this.ensureSettlementVolume(state, wgid, entry.pos[0], entry.pos[1], ownerId);
      volOps = res.ops;
      if (userId) {
        this.setWorldUserKeys(worldId, userId, { home: wgid });
      }
    }

    return { wgid, entry, isSettlement, volOps, removedWgids };
  }

  finishWorldInit(worldId) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    state.meta.need_init = 0;
    if (state.meta.pending_access) {
      Object.assign(state.meta, state.meta.pending_access);
      delete state.meta.pending_access;
    }
    this._saveWorldMeta(state);
    return {
      access_public: state.meta.access_public,
      access_default: state.meta.access_default,
      access_modify: state.meta.access_modify,
      access_viewer: state.meta.access_viewer,
    };
  }


  setUserCostume(userId, costume) {
    const user = this.ensureUser(userId);
    const prev = user.public.costume || { name: 'villager_1' };
    user.public.costume = (costume && typeof costume === 'object') ? costume : prev;
    user.updated_at = Date.now();
    this._saveUsers();
    return user.public.costume;
  }

  setUserHeadshotAngle(userId, angle) {
    const user = this.ensureUser(userId);
    const num = Number(angle);
    user.headshot_angle = Number.isFinite(num) ? Math.max(15, Math.min(85, num)) : 35;
    user.public.headshot_angle = user.headshot_angle;
    user.updated_at = Date.now();
    this._saveUsers();
    return user.headshot_angle;
  }

  setUserField(userId, key, val) {
    const user = this.ensureUser(userId);
    user.public[key] = val;
    this._saveUsers();
    return val;
  }

  getWorldChat(worldId) {
    const state = this._loadWorldState(worldId);
    if (!state) return [];
    const chatPath = path.join(state.dir, 'chat.json');
    const msgs = readJsonOrNull(chatPath);
    return Array.isArray(msgs) ? msgs : [];
  }

  appendWorldChat(worldId, entry) {
    const state = this._loadWorldState(worldId);
    if (!state) return [];
    const msgs = this.getWorldChat(worldId);
    msgs.push(entry);
    const trimmed = msgs.length > 200 ? msgs.slice(-200) : msgs;
    writeJsonAtomic(path.join(state.dir, 'chat.json'), trimmed);
    return trimmed;
  }

  modWaygate(worldId, wgid, key, value) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    state.meta.waygates = state.meta.waygates || {};
    const entry = state.meta.waygates[wgid];
    if (!entry) return null;
    if (key === 'listed') {
      if (wgid === 'default' && !value) {
        return { err: 'Default waygate must remain listed.' };
      }
      const curFlags = Number(entry.flags) || 0;
      entry.flags = value ? (curFlags | WAYGATE_FLAG_LISTED) : (curFlags & ~WAYGATE_FLAG_LISTED);
    } else if (key === 'name') {
      entry.name = String(value || '');
    } else if (key === 'imgid') {
      if (value === undefined || value === null || value === '') {
        delete entry.imgid;
      } else {
        entry.imgid = value;
      }
    } else if (key === 'flags') {
      entry.flags = Number(value) || 0;
    } else {
      entry[key] = value;
    }
    this._saveWorldMeta(state);
    return entry;
  }

  removeWaygate(worldId, wgid) {
    const state = this._loadWorldState(worldId);
    if (!state || !state.meta.waygates) return { err: 'ERR_NOT_FOUND' };
    if (wgid === 'default') {
      return { err: 'Cannot remove the default waygate; set another waygate as default instead.' };
    }
    if (!Object.prototype.hasOwnProperty.call(state.meta.waygates, wgid)) {
      return { err: 'ERR_NOT_FOUND' };
    }
    delete state.meta.waygates[wgid];
    this._saveWorldMeta(state);
    return { ok: true };
  }

  findNearestWaygateProp(worldId, worldPos, maxDist = 12) {
    const state = this._loadWorldState(worldId);
    if (!state || !Array.isArray(worldPos) || worldPos.length < 3) return null;
    const px = Number(worldPos[0]) || 0;
    const py = Number(worldPos[1]) || 0;
    const pz = Number(worldPos[2]) || 0;
    const cx0 = Math.floor(px / CHUNK_SIZE);
    const cy0 = Math.floor(py / CHUNK_SIZE);
    const cz0 = Math.floor(pz / CHUNK_SIZE);
    let best = null;
    let bestDistSq = maxDist * maxDist;
    for (let dz = -1; dz <= 1; dz++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const cid = (cz0 + dz) * ID2 + (cy0 + dy) * ID_FACTOR + (cx0 + dx);
          const chunk = this._loadChunk(state, cid);
          if (!chunk || !chunk.props) continue;
          for (const [posKey, prop] of Object.entries(chunk.props)) {
            if (!prop || Number(prop.id) !== ITEM_WAYGATE_ID) continue;
            const posIdx = Number(posKey);
            const wp = decodeWorldPosFromPair(cid, posIdx);
            const d2 = (wp[0] - px) ** 2 + (wp[1] - py) ** 2 + (wp[2] - pz) ** 2;
            if (d2 <= bestDistSq) {
              bestDistSq = d2;
              best = { chunk_id: cid, pos_idx: posIdx, rot: Number(prop.rot) || 0 };
            }
          }
        }
      }
    }
    return best;
  }

  registerWaygateImages(worldId, buffers) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const wid = String(worldId);
    const wgMediaDir = path.join(this.mediaDir, 'wg', wid);
    ensureDir(wgMediaDir);
    if (!state.meta.image || typeof state.meta.image !== 'object') {
      state.meta.image = { sets: {} };
    }
    if (!state.meta.image.sets || typeof state.meta.image.sets !== 'object') {
      state.meta.image.sets = {};
    }
    let maxNumId = 0;
    for (const k of Object.keys(state.meta.image.sets)) {
      const n = Number(k);
      if (Number.isInteger(n) && n > maxNumId) maxNumId = n;
    }
    const imgid = String(maxNumId + 1);
    const fallbackBuf = buffers.full || buffers.preview || buffers.thumb;
    if (fallbackBuf) {
      for (const variant of ['full', 'preview', 'thumb']) {
        const buf = buffers[variant] || fallbackBuf;
        fs.writeFileSync(path.join(wgMediaDir, `${imgid}_${variant}.jpg`), buf);
      }
    }
    state.meta.image.sets[imgid] = {
      prefix: `/media/wg/${wid}/`,
      full: `${imgid}_full.jpg`,
      preview: `${imgid}_preview.jpg`,
      thumb: `${imgid}_thumb.jpg`,
    };
    this._saveWorldMeta(state);
    return { imgid, image: state.meta.image };
  }

  getWorldAdminLog(worldId) {
    const state = this._loadWorldState(worldId);
    if (!state) return [];
    const logPath = path.join(state.dir, 'admin_log.json');
    const entries = readJsonOrNull(logPath);
    return Array.isArray(entries) ? entries : [];
  }

  appendWorldAdminLog(worldId, actorUid, actionType, values) {
    const state = this._loadWorldState(worldId);
    if (!state) return [];
    const entries = this.getWorldAdminLog(worldId);
    const hour = Math.floor(secondsSince2020() / 3600);
    const valList = Array.isArray(values) ? values : [String(values)];
    const top = entries[0];
    if (top && top.hour === hour && top.actor === (actorUid || 'system')) {
      top.actions = top.actions || {};
      const existing = top.actions[actionType] || [];
      for (const v of valList) {
        if (!existing.includes(v)) existing.push(v);
      }
      top.actions[actionType] = existing;
    } else {
      entries.unshift({
        hour,
        actor: actorUid || 'system',
        actions: { [actionType]: valList },
      });
    }
    const trimmed = entries.length > 200 ? entries.slice(0, 200) : entries;
    writeJsonAtomic(path.join(state.dir, 'admin_log.json'), trimmed);
    return trimmed;
  }

  applyWorldSetting(worldId, updates) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    for (const [k, v] of Object.entries(updates)) {
      if (v === undefined) delete state.meta[k];
      else state.meta[k] = v;
    }
    this._saveWorldMeta(state);
    if (updates.name !== undefined && state.meta.owner_id) {
      const owner = this.users[state.meta.owner_id];
      if (owner && owner.public && owner.public.worlds && owner.public.worlds[state.meta.world_id]) {
        owner.public.worlds[state.meta.world_id].name = state.meta.name;
        this._saveUsers();
      }
    }
    return state.meta;
  }

  isUserBoostingWorld(worldId, userId) {
    const meta = this.getWorldMeta(worldId);
    return Boolean(meta && meta.boosters && meta.boosters[userId]);
  }

  boostWorld(worldId, userId) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const wid = String(worldId);
    state.meta.boost_count = (state.meta.boost_count || 0) + 1;
    state.meta.boosters = state.meta.boosters || {};
    state.meta.boosters[userId] = (state.meta.boosters[userId] || 0) + 1;
    state.meta.boost_rewards = (state.meta.boost_rewards || 0) + 10;
    this._saveWorldMeta(state);

    const nowSec = Math.floor(Date.now() / 1000);
    const expirySec = nowSec + 30 * 86400;
    const user = this.ensureUser(userId);
    user.public.boosts = user.public.boosts || {};
    const existing = user.public.boosts[wid];
    const startSec = (existing && existing.expiry > nowSec && existing.start) ? existing.start : nowSec;
    const boostEntry = {
      world_id: wid,
      start: startSec,
      expiry: expirySec,
      flags: 0,
    };
    user.public.boosts[wid] = boostEntry;

    user.stats = user.stats || {};
    if (!user.stats.boost_streak_start || (user.stats.boost_streak_end && user.stats.boost_streak_end + 626400 < nowSec)) {
      user.stats.boost_streak_start = nowSec;
    }
    user.stats.boost_streak_end = expirySec;
    this._saveUsers();

    return {
      boost_count: state.meta.boost_count,
      boosters: state.meta.boosters,
      boost_rewards: state.meta.boost_rewards,
      user_boost: boostEntry,
      boost_streak_start: user.stats.boost_streak_start,
      boost_streak_end: user.stats.boost_streak_end,
    };
  }

  _buzzerPath(state) {
    return path.join(state.dir, 'buzzers.json');
  }

  _findMatchingBuzzerProps(state, propId, courseName) {
    const courseKey = String(courseName || '').trim().toLowerCase();
    if (!courseKey) return [];
    const chunkIds = new Set();
    for (const cidStr of state.chunks.keys()) chunkIds.add(String(cidStr));
    const chunksDir = path.join(state.dir, 'chunks');
    if (fs.existsSync(chunksDir)) {
      for (const fname of fs.readdirSync(chunksDir)) {
        if (fname.endsWith('.json')) chunkIds.add(fname.slice(0, -5));
      }
    }
    const matches = [];
    for (const cidStr of chunkIds) {
      const chunk = this._loadChunk(state, cidStr);
      if (!chunk || !chunk.props) continue;
      const chunkId = Number(cidStr);
      for (const [posKey, prop] of Object.entries(chunk.props)) {
        if (!prop || prop.id !== propId) continue;
        if (String(prop.d || '').trim().toLowerCase() === courseKey) {
          matches.push({ cidStr, chunkId, chunk, posIdx: Number(posKey), prop });
        }
      }
    }
    return matches;
  }

  _applyBuzzerTable(state, targets, nextTable) {
    const pmodOps = [];
    const spoiledChunkIds = [];
    const touchedChunks = new Map();
    const newJson = JSON.stringify(nextTable);
    let anySpoiled = false;
    let spotlitUpdated = false;
    const spot = state.meta.spotlit_buzzer;

    for (const target of targets) {
      const { cidStr, chunkId, chunk, posIdx, prop } = target;
      const oldTable = Array.isArray(prop.st) ? prop.st : [];
      const oldJson = JSON.stringify(oldTable);
      prop.st = nextTable.map((entry) => ({ ...entry }));
      prop.v = bumpPropVersion(prop.v);
      touchedChunks.set(cidStr, { chunkId, chunk });
      pmodOps.push(['pmod', 'st', oldJson, newJson, chunkId, posIdx, prop.id, prop.v]);
      if (spot && Number(spot.c) === chunkId && Number(spot.p) === posIdx) {
        spot.st = nextTable.map((entry) => ({ ...entry }));
        spotlitUpdated = true;
      }
    }

    for (const [cidStr, { chunkId, chunk }] of touchedChunks.entries()) {
      this._saveChunk(state, cidStr, chunk);
      spoiledChunkIds.push(chunkId);
      if (this.spoilChunk(state, chunkId)) {
        anySpoiled = true;
      }
    }
    if (anySpoiled) {
      this._saveMegaChunks(state);
    }
    if (spotlitUpdated) {
      this._saveWorldMeta(state);
    }

    return { pmodOps, spoiledChunkIds, spotlitUpdated };
  }

  saveBuzzerScore(worldId, chunkId, posIdx, userId, durationMs) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const ms = Number(durationMs);
    if (!Number.isFinite(ms) || ms <= 0) return null;
    const ts = secondsSince2020();

    // Update fallback buzzers.json as well
    const bData = readJsonOrNull(this._buzzerPath(state)) || { scores: {} };
    bData.scores = bData.scores || {};
    if (!(bData.scores[userId] > 0) || ms < bData.scores[userId]) {
      bData.scores[userId] = ms;
    }
    writeJsonAtomic(this._buzzerPath(state), bData);

    let pmodOps = [];
    let spoiledChunkIds = [];
    let scoreTable = null;
    let buzzerId = '';
    let spotlitUpdated = false;

    if (chunkId !== undefined && chunkId !== null && posIdx !== undefined && posIdx !== null) {
      const cidStr = String(chunkId);
      const pIdx = Number(posIdx);
      const chunk = this._loadChunk(state, cidStr);
      if (chunk && chunk.props && chunk.props[pIdx]) {
        const prop = chunk.props[pIdx];
        const matching = this._findMatchingBuzzerProps(state, prop.id, prop.d);
        const targets = matching.length ? matching : [{ cidStr, chunkId: Number(chunkId), chunk, posIdx: pIdx, prop }];

        const bestByUser = new Map();
        for (const t of targets) {
          const table = Array.isArray(t.prop.st) ? t.prop.st : [];
          for (const score of table) {
            if (!score || !score.user_id || !Number.isFinite(score.time) || score.time <= 0) continue;
            const prev = bestByUser.get(score.user_id);
            if (!prev || score.time < prev.time) {
              bestByUser.set(score.user_id, { user_id: score.user_id, time: score.time, ts: score.ts || ts });
            }
          }
        }
        const existing = bestByUser.get(userId);
        if (!existing || ms < existing.time) {
          bestByUser.set(userId, { user_id: userId, time: ms, ts });
        }

        const prevTable = Array.from(bestByUser.values()).sort((a, b) => a.time - b.time);
        const maxScores = Math.max(1, Number(prop.ms) || 25);
        if (prevTable.length > maxScores) prevTable.length = maxScores;

        const applied = this._applyBuzzerTable(state, targets, prevTable);
        pmodOps = applied.pmodOps;
        spoiledChunkIds = applied.spoiledChunkIds;
        spotlitUpdated = applied.spotlitUpdated;
        scoreTable = prevTable;
        buzzerId = prop.d || '';
      }
    }

    return {
      scores: bData.scores,
      pmodOp: pmodOps[0] || null,
      pmodOps,
      spoiledChunkIds,
      scoreTable,
      buzzerId,
      spotlitUpdated,
      spotlitBuzzer: spotlitUpdated ? state.meta.spotlit_buzzer : null,
    };
  }

  removeBuzzerScore(worldId, chunkId, posIdx, targetUid) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const bData = readJsonOrNull(this._buzzerPath(state)) || { scores: {} };
    if (bData.scores && targetUid in bData.scores) {
      delete bData.scores[targetUid];
      writeJsonAtomic(this._buzzerPath(state), bData);
    }

    let pmodOps = [];
    let spoiledChunkIds = [];
    let scoreTable = null;
    let spotlitUpdated = false;

    if (chunkId !== undefined && chunkId !== null && posIdx !== undefined && posIdx !== null) {
      const cidStr = String(chunkId);
      const pIdx = Number(posIdx);
      const chunk = this._loadChunk(state, cidStr);
      if (chunk && chunk.props && chunk.props[pIdx]) {
        const prop = chunk.props[pIdx];
        const matching = this._findMatchingBuzzerProps(state, prop.id, prop.d);
        const targets = matching.length ? matching : [{ cidStr, chunkId: Number(chunkId), chunk, posIdx: pIdx, prop }];

        const bestByUser = new Map();
        for (const t of targets) {
          const table = Array.isArray(t.prop.st) ? t.prop.st : [];
          for (const score of table) {
            if (!score || !score.user_id || score.user_id === targetUid || !Number.isFinite(score.time) || score.time <= 0) continue;
            const prev = bestByUser.get(score.user_id);
            if (!prev || score.time < prev.time) {
              bestByUser.set(score.user_id, { user_id: score.user_id, time: score.time, ts: score.ts });
            }
          }
        }
        const nextTable = Array.from(bestByUser.values()).sort((a, b) => a.time - b.time);
        const maxScores = Math.max(1, Number(prop.ms) || 25);
        if (nextTable.length > maxScores) nextTable.length = maxScores;

        const applied = this._applyBuzzerTable(state, targets, nextTable);
        pmodOps = applied.pmodOps;
        spoiledChunkIds = applied.spoiledChunkIds;
        spotlitUpdated = applied.spotlitUpdated;
        scoreTable = nextTable;
      }
    }

    return {
      pmodOp: pmodOps[0] || null,
      pmodOps,
      spoiledChunkIds,
      scoreTable,
      spotlitUpdated,
      spotlitBuzzer: spotlitUpdated ? state.meta.spotlit_buzzer : null,
    };
  }

  setSpotlitBuzzer(worldId, chunkId, posIdx) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const prop = this.getProp(worldId, Number(chunkId), Number(posIdx));
    if (!prop) return null;
    state.meta.spotlit_buzzer = {
      d: prop.d || '',
      c: Number(chunkId),
      p: Number(posIdx),
      st: Array.isArray(prop.st) ? prop.st.slice() : [],
    };
    this._saveWorldMeta(state);
    return state.meta.spotlit_buzzer;
  }

  removeSpotlitBuzzer(worldId) {
    const state = this._loadWorldState(worldId);
    if (!state) return false;
    delete state.meta.spotlit_buzzer;
    this._saveWorldMeta(state);
    return true;
  }

  incrementUserStat(userId, statName, delta = 1) {
    if (!statName || !delta) return 0;
    const user = this.ensureUser(userId);
    user.stats = user.stats || {};
    user.stats[statName] = (user.stats[statName] || 0) + Number(delta);
    this._saveUsers();
    return user.stats[statName];
  }

  incrementUserStats(userId, statsObj) {
    if (!userId || !statsObj || typeof statsObj !== 'object') return;
    let user = null;
    let dirty = false;
    for (const [k, v] of Object.entries(statsObj)) {
      if (typeof v === 'number' && v) {
        if (!user) user = this.ensureUser(userId);
        user.stats = user.stats || {};
        user.stats[k] = (user.stats[k] || 0) + v;
        dirty = true;
      }
    }
    if (dirty) {
      this._saveUsers();
    }
  }

  getUserStats(userId) {
    const user = this.users[userId];
    return (user && user.stats) ? { ...user.stats } : {};
  }

  unlockSettlementUpgrade(worldId, mcid, settlementId, upgradeKey, userId) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const volId = `${VOLUME_SETTLEMENT_PREFIX}${settlementId}`;
    const mc = this.ensureMegaChunk(state, mcid);
    mc.volumes = mc.volumes || {};
    if (!mc.volumes[volId]) {
      mc.volumes[volId] = {
        volume_id: volId,
        mcid: Number(mcid),
        min: [0, 0, 0],
        max: [0, 0, 0],
        access: { default_level: 20, ids: {} },
        props: {},
        tags: [],
        settlement: { unlocks: {}, progress: {} },
      };
    }
    const vol = mc.volumes[volId];
    vol.settlement = vol.settlement || { unlocks: {}, progress: {} };
    vol.settlement.unlocks = vol.settlement.unlocks || {};
    vol.settlement.progress = vol.settlement.progress || {};
    vol.settlement.unlocks[upgradeKey] = {
      time: Math.floor(Date.now() / 1000),
      user_id: userId || state.meta.owner_id || 'anon',
    };
    this._saveMegaChunks(state);
    return ['volm', `${volId}.settlement`, vol.settlement, Number(mcid)];
  }
    
 setUserWorldAccess(worldId, targetUid, levelStr) {
    const state = this._loadWorldState(worldId);
    if (!state || state.meta.deleted) return null;
    const upper = String(levelStr || '').toUpperCase();
    state.meta.access_map = state.meta.access_map || {};
    if (upper === 'DEFAULT' || upper === '') {
      delete state.meta.access_map[targetUid];
    } else {
      const levelNum = ACCESS_FROM_STRING[upper];
      if (levelNum === undefined) return { err: 'ERR_INVALID_ACCESS' };
      state.meta.access_map[targetUid] = ACCESS_TO_STRING[levelNum] || upper;
    }
    this._saveWorldMeta(state);
    const updated = this.getUserWorldAccess(worldId, targetUid);
    if (updated && state.users && state.users.has(targetUid)) {
      const ud = state.users.get(targetUid);
      ud.access_level = updated.levelNum;
      ud.build_access_level = updated.levelNum;
    }
    return updated;
  }

   isUserDev(targetUid) {
    if (!targetUid) return false;
    const u = this.getUser(targetUid);
    const perms = u && u.public && u.public.permissions;
    return Boolean(perms && (perms.sysadmin === 1 || (perms.owned && perms.owned.dev === 1)));
  }

  getUserWorldAccess(worldId, targetUid) {
    const state = this._loadWorldState(worldId);
    if (!state || state.meta.deleted) return null;
    const meta = state.meta;
    const mutes = meta.mutes || {};
    const nowSec = Math.floor(Date.now() / 1000);
    const isDev = this.isUserDev(targetUid);
const mutedUntil = (!isDev && mutes[targetUid] && mutes[targetUid] > nowSec) ? mutes[targetUid] : 0;
    if (meta.need_init && (meta.owner_id === targetUid || !meta.owner_id)) {
      return { fromDefault: 0, levelStr: 'OWNER', levelNum: 90, mutedUntil: 0 };
    }
    if (isDev) {
      return { fromDefault: 0, levelStr: 'DEV', levelNum: 99, mutedUntil: 0 };
    }
    if (String(meta.owner_id) === String(targetUid)) {
      return { fromDefault: 0, levelStr: 'OWNER', levelNum: 90, mutedUntil };
    }
    const explicit = meta.access_map && meta.access_map[targetUid];
    if (explicit && ACCESS_FROM_STRING[explicit] !== undefined) {
      return {
        fromDefault: 0,
        levelStr: explicit,
        levelNum: ACCESS_FROM_STRING[explicit],
        mutedUntil,
      };
    }
    if (!meta.access_public) {
      return { fromDefault: 1, levelStr: 'NONE', levelNum: 0, mutedUntil };
    }
    let defNum = Number(meta.access_default !== undefined ? meta.access_default : 50);
    if (meta.access_modify === 0 && defNum >= 40) {
      defNum = meta.access_viewer ? 20 : 10;
    }
    const defStr = ACCESS_TO_STRING[defNum] || (defNum <= 10 ? 'SPECTATOR' : defNum <= 20 ? 'READONLY' : 'BUILDER');
    return { fromDefault: 1, levelStr: defStr, levelNum: defNum, mutedUntil };
  }

  getWorldAccessList(worldId) {
    const meta = this.getWorldMeta(worldId);
    if (!meta) return {};
    return { ...(meta.access_map || {}) };
  }

  muteUserInWorld(worldId, targetUid, minutes) {
    const state = this._loadWorldState(worldId);
    if (!state) return 0;
    state.meta.mutes = state.meta.mutes || {};
    const mins = Number(minutes) || 0;
    if (mins <= 0) {
      delete state.meta.mutes[targetUid];
      this._saveWorldMeta(state);
      return 0;
    }
    const until = Math.floor(Date.now() / 1000) + Math.round(mins * 60);
    state.meta.mutes[targetUid] = until;
    this._saveWorldMeta(state);
    return until;
  }

  setWorldPassword(worldId, passwordHashOrNull) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    if (!passwordHashOrNull || String(passwordHashOrNull).toLowerCase() === 'clear') {
      state.meta.password_hash = null;
      state.meta.has_password = 0;
    } else {
      state.meta.password_hash = String(passwordHashOrNull);
      state.meta.has_password = 1;
    }
    this._saveWorldMeta(state);
    return state.meta;
  }

  checkWorldPassword(worldId, passwordHash) {
    const meta = this.getWorldMeta(worldId);
    if (!meta) return { err: 'ERR_DOES_NOT_EXIST' };
    if (!meta.password_hash) return { ok: true };
    if (String(passwordHash || '') === meta.password_hash) {
      return { ok: true, verifiedPassword: true };
    }
    return { err: 'ERR_INVALID_PASSWORD' };
  }

  generateAccessTokens(worldId, creatorUid, levelStr = 'BUILDER', count = 1) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const upper = String(levelStr || 'BUILDER').toUpperCase();
    const levelNum = ACCESS_FROM_STRING[upper];
    if (levelNum === undefined) return { err: 'ERR_INVALID_ACCESS' };
    state.meta.access_tokens = state.meta.access_tokens || {};
    const n = Math.max(1, Math.min(20, Number(count) || 1));
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const created = [];
    for (let i = 0; i < n; i++) {
      let suffix = '';
      for (let k = 0; k < 8; k++) {
        suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
      }
      const token = `W${worldId}Z${suffix}`;
      state.meta.access_tokens[token] = {
        level: ACCESS_TO_STRING[levelNum] || upper,
        uses_left: 1,
        created_by: creatorUid,
        created_at: Date.now(),
      };
      created.push(token);
    }
    this._saveWorldMeta(state);
    return { tokens: created, level: ACCESS_TO_STRING[levelNum] || upper };
  }

  redeemAccessToken(rawToken, userId) {
    const token = String(rawToken || '').trim().toUpperCase();
    const m = token.match(/^W(\d+)Z[A-Z0-9]{4,}$/);
    if (!m) return { err: 'ERR_INVALID_TOKEN' };
    const worldId = m[1];
    const state = this._loadWorldState(worldId);
    if (!state || state.meta.deleted) return { err: 'ERR_DOES_NOT_EXIST' };
    const tokens = state.meta.access_tokens || {};
    const rec = tokens[token];
    if (!rec || (rec.uses_left !== undefined && rec.uses_left <= 0)) {
      return { err: 'ERR_INVALID_TOKEN' };
    }
    rec.uses_left = (rec.uses_left || 1) - 1;
    if (rec.uses_left <= 0) delete tokens[token];
    state.meta.access_map = state.meta.access_map || {};
    state.meta.access_map[userId] = rec.level || 'BUILDER';
    this._saveWorldMeta(state);
    return {
      world_id: worldId,
      level: rec.level || 'BUILDER',
      msg: `Granted ${rec.level || 'BUILDER'} access to world ${worldId}`,
    };
  }

  freezeWorld(worldId, frozen) {
    const state = this._loadWorldState(worldId);
    if (!state || state.meta.deleted) return null;
    state.meta.frozen = Boolean(frozen);
    this._saveWorldMeta(state);
    const owner = state.meta.owner_id ? this.users[state.meta.owner_id] : null;
    if (owner && owner.public && owner.public.worlds && owner.public.worlds[state.meta.world_id]) {
      owner.public.worlds[state.meta.world_id].frozen = state.meta.frozen;
      this._saveUsers();
    }
    return state.meta;
  }

  undeleteWorld(worldId, newOwnerUid) {
    const id = String(worldId);
    const state = this._loadWorldState(id);
    if (!state || !state.meta) return null;
    state.meta.deleted = false;
    if (newOwnerUid) {
      const owner = this.ensureUser(newOwnerUid);
      state.meta.owner_id = owner.user_id;
      state.meta.owner = { user_id: owner.user_id, display_name: owner.display_name };
    }
    this._saveWorldMeta(state);
    const owner = state.meta.owner_id ? this.ensureUser(state.meta.owner_id) : null;
    if (owner) {
      owner.public.worlds[id] = {
        name: state.meta.name,
        created: state.meta.created,
        frozen: Boolean(state.meta.frozen),
      };
      this._saveUsers();
    }
    return state.meta;
  }

  resetWorldUserInventory(worldId, targetUid) {
    const state = this._loadWorldState(worldId);
    if (!state) return [];
    const affected = [];
    const usersDir = path.join(state.dir, 'users');
    const resetOne = (uid) => {
      const ud = this.getWorldUserData(worldId, uid);
      if (!ud) return;
      const size = (ud.inventory && ud.inventory.size) || 40;
      ud.inventory = { size, items: new Array(size).fill(null) };
      ud.equip = { size: 3, items: [null, null, null] };
      ud.inv_gen = (ud.inv_gen || 0) + 1;
      this.saveWorldUserData(worldId, uid, ud);
      affected.push(uid);
    };
    if (targetUid === 'ALL') {
      const seen = new Set(state.users.keys());
      if (fs.existsSync(usersDir)) {
        for (const f of fs.readdirSync(usersDir)) {
          if (f.endsWith('.json')) seen.add(f.slice(0, -5));
        }
      }
      for (const uid of seen) resetOne(uid);
    } else if (targetUid) {
      resetOne(targetUid);
    }
    return affected;
  }

  cloneWorldUserInventory(worldId, sourceUid) {
    const state = this._loadWorldState(worldId);
    if (!state) return [];
    const src = this.getWorldUserData(worldId, sourceUid);
    if (!src) return [];
    const invCopy = JSON.parse(JSON.stringify(src.inventory || { size: 40, items: new Array(40).fill(null) }));
    const eqCopy = JSON.parse(JSON.stringify(src.equip || { size: 3, items: [null, null, null] }));
    const seen = new Set(state.users.keys());
    const usersDir = path.join(state.dir, 'users');
    if (fs.existsSync(usersDir)) {
      for (const f of fs.readdirSync(usersDir)) {
        if (f.endsWith('.json')) seen.add(f.slice(0, -5));
      }
    }
    const affected = [];
    for (const uid of seen) {
      const ud = this.getWorldUserData(worldId, uid);
      if (!ud) continue;
      ud.inventory = JSON.parse(JSON.stringify(invCopy));
      ud.equip = JSON.parse(JSON.stringify(eqCopy));
      ud.inv_gen = (ud.inv_gen || 0) + 1;
      this.saveWorldUserData(worldId, uid, ud);
      affected.push(uid);
    }
    return affected;
  }

  setUserAccountBan(targetUid, banned) {
    const user = this.ensureUser(targetUid);
    user.banned = Boolean(banned);
    this._applyOfflineEntitlements(user);
    this._saveUsers();
    return user;
  }

  setUserAccountMute(targetUid, minutes) {
    const user = this.ensureUser(targetUid);
    const mins = Number(minutes) || 0;
    user.muted_until = mins <= 0 ? 0 : Math.floor(Date.now() / 1000) + Math.round(mins * 60);
    this._saveUsers();
    return user.muted_until;
  }

  getFriends(userId) {
    const user = this.ensureUser(userId);
    return { ...(user.friends || {}) };
  }

  setFriendStatus(userId, targetUid, status) {
    const user = this.ensureUser(userId);
    user.friends = user.friends || {};
    const targetLower = String(targetUid || '').trim();
    if (!targetLower) return null;
    if (status === FRIEND_STATUS.Removed) {
      delete user.friends[targetLower];
      this._saveUsers();
      return null;
    }
    const entry = { status };
    user.friends[targetLower] = entry;
    this._saveUsers();
    return entry;
  }

  claimLoginReward(userId, rewardId, gemAmount = 5) {
    const user = this.ensureUser(userId);
    user.public.login_rewards = user.public.login_rewards || {};
    user.public.login_rewards[rewardId] = 1;
    user.public.permissions = user.public.permissions || {};
    user.public.permissions.owned = user.public.permissions.owned || {};
    const prevGems = Math.max(user.public.permissions.owned.gems || 0, user.public.permissions.owned.gem || 0);
    const nextGems = prevGems + Number(gemAmount || 0);
    user.public.permissions.owned.gem = nextGems;
    user.public.permissions.owned.gems = nextGems;
    this._saveUsers();
    return { rewardId, gem: nextGems, gems: nextGems, login_rewards: user.public.login_rewards };
  }

  creditUserCurrency(userId, currency, amount) {
    const user = this.ensureUser(userId);
    user.public.permissions = user.public.permissions || {};
    user.public.permissions.owned = user.public.permissions.owned || {};
    const key = currency || 'orb';
    const delta = Number(amount || 0);
    let next;
    if (key === 'gem' || key === 'gems') {
      const prev = Math.max(user.public.permissions.owned.gems || 0, user.public.permissions.owned.gem || 0);
      next = Math.max(0, prev + delta);
      user.public.permissions.owned.gem = next;
      user.public.permissions.owned.gems = next;
    } else if (key === 'orb' || key === 'orbs') {
      const prev = Math.max(user.public.permissions.owned.orbs || 0, user.public.permissions.owned.orb || 0);
      next = Math.max(0, prev + delta);
      user.public.permissions.owned.orb = next;
      user.public.permissions.owned.orbs = next;
    } else {
      next = Math.max(0, (user.public.permissions.owned[key] || 0) + delta);
      user.public.permissions.owned[key] = next;
    }
    user.updated_at = Date.now();
    this._saveUsers();
    return next;
  }

  setUserEntitlement(userId, entId, grant = true) {
    const user = this.ensureUser(userId);
    user.public.permissions = user.public.permissions || {};
    user.public.permissions.owned = user.public.permissions.owned || {};
    if (grant) {
      user.public.permissions.owned[entId] = 1;
    } else {
      delete user.public.permissions.owned[entId];
    }
    this._saveUsers();
    return grant ? 1 : undefined;
  }

  unspoilChunks(worldId, chunkIds) {
    const state = this._loadWorldState(worldId);
    if (!state || !Array.isArray(chunkIds)) return [];
    const unspoiled = [];
    let mcDirty = false;
    for (const rawCid of chunkIds) {
      const cid = Number(rawCid);
      if (!Number.isFinite(cid)) continue;
      const key = String(cid);
      state.chunks.delete(key);
      const chunkFile = path.join(state.dir, 'chunks', `${key}.json`);
      if (fs.existsSync(chunkFile)) {
        try { fs.unlinkSync(chunkFile); } catch (_) {}
      }
      const { mcid, localPos } = parseChunkId(cid);
      const mc = this.ensureMegaChunk(state, mcid);
      if (setPristineRLE(mc.spoiled, localPos, true)) {
        mcDirty = true;
      }
      unspoiled.push(cid);
    }
    if (mcDirty) {
      this._saveMegaChunks(state);
    }
    return unspoiled;
  }

  grantFreePurchase(userId, productId, quantity = 1) {
    const user = this.ensureUser(userId);
    const pub = user.public;
    pub.permissions = pub.permissions || {};
    pub.permissions.owned = pub.permissions.owned || {};
    const owned = pub.permissions.owned;
    const qty = Math.max(1, Number(quantity) || 1);
    const granted = {};

    const grantKey = (key, amount, maxOwned = null) => {
      const nextVal = (owned[key] || 0) + amount;
      owned[key] = maxOwned !== null ? Math.max(owned[key] || 0, Math.min(maxOwned, nextVal)) : nextVal;
      granted[key] = owned[key];
    };

    if (productId) {
      grantKey(productId, qty, productId === 'boost_token' ? null : 1);
      if (productId === 'extra_world_slot' || productId === 'world_slot') {
        grantKey('world_slot', qty, 8);
      } else if (productId === 'extra_photo_showcase' || productId === 'photo_showcase_slot') {
        grantKey('photo_showcase_slot', 4 * qty, 4);
        pub.permissions.photo_showcase_size = 8;
        pub.permissions.owned = owned;
      } else if (productId === 'promo_lost_frontier_farmers') {
        grantKey('chuman_farmer', 1, 1);
        grantKey('chuman_harvester', 1, 1);
      } else if (productId.startsWith('gems_')) {
        grantKey('gem', 1000 * qty);
        grantKey('gems', 1000 * qty);
      } else if (productId.startsWith('orbs_')) {
        grantKey('orb', 1000 * qty);
        grantKey('orbs', 1000 * qty);
      }
    }

    pub.gem_spent = 0;
    pub.gems_spent = 0;
    pub.orb_spent = 0;
    pub.orbs_spent = 0;
    pub.boost_token_spent = 0;
    pub.orbs_ineligible = 0;
    if ((owned.gem || 0) < 999999999) {
      owned.gem = 999999999;
      granted.gem = owned.gem;
    }
    if ((owned.gems || 0) < 999999999) {
      owned.gems = Math.max(999999999, Number(owned.gem) || 0);
      granted.gems = owned.gems;
    }
    if ((owned.orb || 0) < 999999999) {
      owned.orb = 999999999;
      granted.orb = owned.orb;
    }
    if ((owned.orbs || 0) < 999999999) {
      owned.orbs = Math.max(999999999, Number(owned.orb) || 0);
      granted.orbs = owned.orbs;
    }
    if ((owned.boost_token || 0) < 999999) {
      owned.boost_token = 999999;
      granted.boost_token = owned.boost_token;
    }
    this._saveUsers();
    return {
      product_id: productId,
      quantity: qty,
      cost: 0,
      granted,
      photo_showcase_size: pub.permissions.photo_showcase_size,
    };
  }

  _blueprintPath(bid) {
    return path.join(this.blueprintsDir, `${String(bid)}.json`);
  }

  _defaultEmptyBlueprintDef(ver = 1) {
    return {
      cm: {},
      o: [-1, 1, 0],
      s: [3, 2, 2],
      v: ver,
    };
  }

  createBlueprint(userId, worldId, name, opts = {}) {
    const user = this.ensureUser(userId);
    const bid = `E${this.nextBlueprintSeq++}`;
    const bp = {
      blueprint_id: bid,
      name: String(name || `Blueprint ${bid}`),
      desc: '',
      owner_id: userId,
      world_id: String(worldId || ''),
      img: '',
      modified: Date.now(),
      ver: 1,
      def: this._defaultEmptyBlueprintDef(1),
      last_publish: '',
      deleted: 0,
      renamed: opts.renamed ? Date.now() : 0,
    };
    writeJsonAtomic(this._blueprintPath(bid), bp);
    user.public.blueprints.edit[bid] = { name: bp.name };
    user.updated_at = Date.now();
    this._saveUsers();
    return { blueprint_id: bid, blueprint: bp };
  }

  getBlueprint(bid) {
    const bp = readJsonOrNull(this._blueprintPath(bid));
    if (bp && !bp.deleted) {
      const ver = Math.max(1, Number(bp.ver) || (bp.def && Number(bp.def.v)) || 1);
      bp.ver = ver;
      if (!bp.def || typeof bp.def !== 'object') {
        bp.def = this._defaultEmptyBlueprintDef(ver);
      }
      return bp;
    }
    return getBuiltinSpinnerBlueprint(bid);
  }

  saveBlueprint(bid, snapBuffer, defObj, mimeType) {
    const bp = readJsonOrNull(this._blueprintPath(bid));
    if (!bp || bp.deleted) return null;
    const now = Date.now();
    const prevVer = Math.max(1, Number(bp.ver) || (bp.def && Number(bp.def.v)) || 1);
    const nextVer = prevVer + 1;
    if (snapBuffer && snapBuffer.length > 0) {
      const bpMediaDir = path.join(this.mediaDir, 'blueprints');
      ensureDir(bpMediaDir);
      const ext = (mimeType && /jpe?g/i.test(mimeType)) ? 'jpg' : 'png';
      fs.writeFileSync(path.join(bpMediaDir, `${bid}.${ext}`), snapBuffer);
      bp.img = `/media/blueprints/${bid}.${ext}`;
    }
    bp.ver = nextVer;
    bp.def = (defObj && typeof defObj === 'object')
      ? { ...defObj, v: nextVer }
      : this._defaultEmptyBlueprintDef(nextVer);
    bp.modified = now;
    writeJsonAtomic(this._blueprintPath(bid), bp);
    const owner = bp.owner_id ? this.users[bp.owner_id] : null;
    if (owner && owner.public && owner.public.blueprints && owner.public.blueprints.edit) {
      const prevEntry = owner.public.blueprints.edit[bid];
      const existingPub = prevEntry && typeof prevEntry.last_publish === 'string' && /^R[A-Z0-9]+$/.test(prevEntry.last_publish)
        ? prevEntry.last_publish
        : undefined;
      const nextEntry = { name: bp.name };
      if (existingPub) nextEntry.last_publish = existingPub;
      owner.public.blueprints.edit[bid] = nextEntry;
      owner.updated_at = Date.now();
      this._saveUsers();
    }
    return bp;
  }

  publishBlueprint(userId, editableBid) {
    if (!editableBid || !String(editableBid).startsWith('E')) {
      return { err: 'ERR_INVALID_BLUEPRINT' };
    }
    const bp = readJsonOrNull(this._blueprintPath(editableBid));
    if (!bp || bp.deleted) return { err: 'ERR_NOT_FOUND' };
    if (bp.owner_id !== userId) return { err: 'ERR_NOT_OWNER' };
    if (!bp.def || !bp.def.cm || !Object.keys(bp.def.cm).length) {
      return { err: 'ERR_EMPTY_BLUEPRINT' };
    }
    const rbid = `R${this.nextBlueprintSeq++}`;
    let newImg = '';
    if (bp.img && typeof bp.img === 'string' && bp.img.startsWith('/media/blueprints/')) {
      const srcName = path.basename(bp.img.split(/[?#]/)[0]);
      const srcPath = path.join(this.mediaDir, 'blueprints', srcName);
      if (fs.existsSync(srcPath)) {
        const ext = path.extname(srcName) || '.jpg';
        const dstName = `${rbid}${ext}`;
        fs.writeFileSync(path.join(this.mediaDir, 'blueprints', dstName), fs.readFileSync(srcPath));
        newImg = `/media/blueprints/${dstName}`;
      }
    }
    const now = Date.now();
    const roDef = {
      cm: JSON.parse(JSON.stringify(bp.def.cm)),
      o: Array.isArray(bp.def.o) ? [...bp.def.o] : [0, 0, 0],
      s: Array.isArray(bp.def.s) ? [...bp.def.s] : [1, 1, 1],
    };
    const rbp = {
      blueprint_id: rbid,
      name: bp.name,
      desc: bp.desc || '',
      owner_id: bp.owner_id,
      world_id: bp.world_id || '',
      img: newImg,
      modified: now,
      def: roDef,
      deleted: 0,
      renamed: bp.renamed || now,
    };
    writeJsonAtomic(this._blueprintPath(rbid), rbp);
    bp.last_publish = rbid;
    writeJsonAtomic(this._blueprintPath(editableBid), bp);
    const user = this.ensureUser(userId);
    user.public.blueprints.edit[editableBid] = { name: bp.name, last_publish: rbid };
    user.public.blueprints.library[rbid] = { name: bp.name };
    user.updated_at = Date.now();
    this._saveUsers();
    return { bid: rbid, blueprint: rbp };
  }

  purgeBlueprint(bid) {
    const bp = readJsonOrNull(this._blueprintPath(bid));
    if (!bp) return null;
    bp.deleted = Date.now();
    writeJsonAtomic(this._blueprintPath(bid), bp);
    return bp;
  }

  renameBlueprint(userId, bid, newName) {
    const bp = readJsonOrNull(this._blueprintPath(bid));
    if (!bp || bp.deleted) return null;
    bp.name = String(newName || bp.name);
    bp.renamed = Date.now();
    bp.modified = bp.renamed;
    writeJsonAtomic(this._blueprintPath(bid), bp);
    const user = this.ensureUser(userId);
    if (user.public.blueprints.edit[bid]) {
      user.public.blueprints.edit[bid].name = bp.name;
    }
    if (user.public.blueprints.library[bid]) {
      user.public.blueprints.library[bid].name = bp.name;
    }
    user.updated_at = Date.now();
    this._saveUsers();
    return bp;
  }

  deleteBlueprint(userId, bid) {
    const bp = readJsonOrNull(this._blueprintPath(bid));
    if (bp) {
      bp.deleted = Date.now();
      writeJsonAtomic(this._blueprintPath(bid), bp);
    }
    const user = this.ensureUser(userId);
    delete user.public.blueprints.edit[bid];
    delete user.public.blueprints.library[bid];
    user.updated_at = Date.now();
    this._saveUsers();
    return true;
  }

  addBlueprintToLibrary(userId, bid) {
    const bp = this.getBlueprint(bid);
    if (!bp) return null;
    const user = this.ensureUser(userId);
    user.public.blueprints.library[bid] = { name: bp.name };
    user.updated_at = Date.now();
    this._saveUsers();
    return bp;
  }

  importBlueprintFromDef(userId, worldId, name, defObj, thumbBuffer) {
    const uid = userId || 'anon_local';
    const created = this.createBlueprint(uid, worldId || '', name, { renamed: true });
    const bid = created.blueprint_id;
    const saved = this.saveBlueprint(bid, thumbBuffer || null, defObj, thumbBuffer ? 'image/png' : null);
    const pubRes = this.publishBlueprint(uid, bid);
    const rbid = pubRes && !pubRes.err ? pubRes.bid : '';
    const user = this.ensureUser(uid);
    user.updated_at = Date.now();
    this._saveUsers();
    return {
      bid,
      rbid,
      blueprint: saved || created.blueprint,
      published: pubRes && !pubRes.err ? pubRes.blueprint : null,
    };
  }

  listUserBlueprints(userId) {
    const user = this.ensureUser(userId);
    const edit = user.public.blueprints.edit || {};
    for (const entry of Object.values(edit)) {
      if (entry && entry.last_publish !== undefined && (typeof entry.last_publish !== 'string' || !/^R[A-Z0-9]+$/.test(entry.last_publish))) {
        delete entry.last_publish;
      }
    }
    return {
      edit,
      library: user.public.blueprints.library || {},
    };
  }

  _photoPath(pid) {
    return path.join(this.photosDir, `${String(pid)}.json`);
  }

  createPhoto(userId, worldId, posStr, images) {
    const pid = `P${this.nextPhotoSeq++}`;
    const photoMediaDir = path.join(this.mediaDir, 'photos');
    ensureDir(photoMediaDir);
    const imgMeta = {};
    const variants = images || {};
    const fallbackBuf = (variants.max && variants.max.buffer)
      || (variants.card && variants.card.buffer)
      || (variants.thumb && variants.thumb.buffer);
    for (const key of ['max', 'card', 'thumb']) {
      const entry = variants[key] || {};
      const buf = entry.buffer || fallbackBuf;
      if (buf && buf.length > 0) {
        fs.writeFileSync(path.join(photoMediaDir, `${pid}_${key}.jpg`), buf);
      }
      imgMeta[key] = {
        url: `/media/photos/${pid}_${key}.jpg`,
        w: Number(entry.w) || 0,
        h: Number(entry.h) || 0,
      };
    }
    const photo = {
      photo_id: pid,
      owner_id: userId,
      world_id: String(worldId || ''),
      pos: String(posStr || ''),
      title: '',
      created: Date.now(),
      img: imgMeta,
    };
    writeJsonAtomic(this._photoPath(pid), photo);
    const user = this.ensureUser(userId);
    if (!user.public.photos.includes(pid)) {
      user.public.photos.push(pid);
      this._saveUsers();
    }
    return photo;
  }

  getPhoto(pid) {
    const photo = readJsonOrNull(this._photoPath(pid));
    if (!photo || photo.deleted) return null;
    return photo;
  }

  renamePhoto(pid, title, userId) {
    const photo = this.getPhoto(pid);
    if (!photo) return null;
    if (!userId || photo.owner_id !== userId) return false;
    photo.title = String(title || '');
    writeJsonAtomic(this._photoPath(pid), photo);
    return photo;
  }

  deletePhoto(userId, pid) {
    const photo = this.getPhoto(pid);
    if (photo) {
      photo.deleted = Date.now();
      writeJsonAtomic(this._photoPath(pid), photo);
    }
    const user = this.ensureUser(userId);
    user.public.photos = (user.public.photos || []).filter((id) => id !== pid);
    if (Array.isArray(user.public.listed_photos)) {
      user.public.listed_photos = user.public.listed_photos.filter((id) => id !== pid);
    }
    this._saveUsers();
    return true;
  }

  forgetPhoto(userId, pid) {
    const user = this.ensureUser(userId);
    user.public.photos = (user.public.photos || []).filter((id) => id !== pid);
    if (Array.isArray(user.public.listed_photos)) {
      user.public.listed_photos = user.public.listed_photos.filter((id) => id !== pid);
    }
    this._saveUsers();
    return user.public.photos;
  }

  setPhotoListed(userId, pid, listed) {
    const user = this.ensureUser(userId);
    if (!Array.isArray(user.public.listed_photos)) {
      user.public.listed_photos = [];
    }
    const cleanPid = String(pid || '');
    if (listed) {
      if (cleanPid && this.getPhoto(cleanPid) && !user.public.listed_photos.includes(cleanPid)) {
        user.public.listed_photos.push(cleanPid);
      }
    } else {
      user.public.listed_photos = user.public.listed_photos.filter((id) => id !== cleanPid);
    }
    this._saveUsers();
    return user.public.listed_photos;
  }

  setUserMotd(userId, key, val) {
    const user = this.ensureUser(userId);
    user.public.motd = user.public.motd || {};
    if (val === undefined) {
      delete user.public.motd[key];
    } else {
      user.public.motd[key] = val;
    }
    this._saveUsers();
    return val;
  }

  _syncOwnedWorldOwnerName(userId, displayName) {
    if (!fs.existsSync(this.worldsDir)) return;
    for (const dirName of fs.readdirSync(this.worldsDir)) {
      const state = this._loadWorldState(dirName);
      if (!state || !state.meta || state.meta.owner_id !== userId) continue;
      state.meta.owner = { user_id: userId, display_name: displayName };
      this._saveWorldMeta(state);
    }
  }

  setDisplayName(userId, rawName) {
    const clean = String(rawName || '')
      .replace(/[\u0000-\u001f\u007f]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 32);
    if (!clean) {
      return { err: 'ERR_INVALID_NAME' };
    }
    const user = this.ensureUser(userId);
    user.display_name = clean;
    user.public.display_name = clean;
    user.updated_at = Date.now();
    this._saveUsers();
    this._syncOwnedWorldOwnerName(userId, clean);
    return { display_name: clean };
  }

  setRandomDisplayName(userId) {
    const adj = ['Swift', 'Brave', 'Golden', 'Crystal', 'Solar', 'Misty', 'Ember', 'Frost', 'Noble', 'Star'];
    const noun = ['Builder', 'Explorer', 'Mason', 'Crafter', 'Voyager', 'Pioneer', 'Ranger', 'Smith', 'Traveler', 'Architect'];
    const name = `${adj[Math.floor(Math.random() * adj.length)]}${noun[Math.floor(Math.random() * noun.length)]}${Math.floor(10 + Math.random() * 90)}`;
    const user = this.ensureUser(userId);
    user.display_name = name;
    user.public.display_name = name;
    user.updated_at = Date.now();
    this._saveUsers();
    this._syncOwnedWorldOwnerName(userId, name);
    return name;
  }

  exportAccountBundle(userId) {
    const user = this.users[userId];
    if (!user) return null;
    const bpList = this.listUserBlueprints(userId);
    const defs = {};
    const media = {};
    const bpMediaDir = path.join(this.mediaDir, 'blueprints');
    const allBids = new Set([
      ...Object.keys(bpList.edit || {}),
      ...Object.keys(bpList.library || {}),
    ]);
    for (const bid of allBids) {
      const bp = readJsonOrNull(this._blueprintPath(bid));
      if (!bp || bp.deleted) continue;
      defs[bid] = bp;
      if (bp.img && typeof bp.img === 'string' && bp.img.startsWith('/media/blueprints/')) {
        const fname = path.basename(bp.img.split(/[?#]/)[0]);
        const fpath = path.join(bpMediaDir, fname);
        if (fname && fs.existsSync(fpath)) {
          media[fname] = fs.readFileSync(fpath).toString('base64');
        }
      }
    }
    const owned = (user.public && user.public.permissions && user.public.permissions.owned) || {};
    return {
      format: 'worlds-frvr-account-v1',
      user_id: user.user_id,
      password_hash: user.password_hash || '',
      display_name: user.display_name,
      costume: (user.public && user.public.costume) || { name: 'villager_1' },
      headshot_angle: typeof user.headshot_angle === 'number' ? user.headshot_angle : 35,
      stats: { ...(user.stats || {}) },
      currencies: {
        gem: Math.max(999999999, Number(owned.gems) || Number(owned.gem) || 0),
        gems: Math.max(999999999, Number(owned.gems) || Number(owned.gem) || 0),
        orb: Math.max(999999999, Number(owned.orbs) || Number(owned.orb) || 0),
        orbs: Math.max(999999999, Number(owned.orbs) || Number(owned.orb) || 0),
        boost_token: Math.max(999999, Number(owned.boost_token) || 0),
      },
      updated_at: Number(user.updated_at) || Number(user.created) || Date.now(),
      blueprints: {
        edit: JSON.parse(JSON.stringify(bpList.edit || {})),
        library: JSON.parse(JSON.stringify(bpList.library || {})),
        defs,
        media,
      },
    };
  }

  mergeAccountBundle(bundle) {
    if (!bundle || typeof bundle !== 'object' || typeof bundle.user_id !== 'string' || !bundle.user_id.trim()) {
      return null;
    }
    const uid = bundle.user_id.trim();
    const isNew = !this.users[uid];
    const user = this.ensureUser(uid, bundle.display_name || undefined);
    const incomingUpdatedAt = Number(bundle.updated_at) || 0;
    const localUpdatedAt = Number(user.updated_at) || 0;
    const localBps = (user.public && user.public.blueprints) || {};
    const localIsDefault = isNew || (
      user.display_name === uid &&
      (!user.public.costume || user.public.costume.name === 'villager_1') &&
      Object.keys(localBps.edit || {}).length === 0 &&
      Object.keys(localBps.library || {}).length === 0 &&
      !user.updated_at
    );

    if (incomingUpdatedAt > localUpdatedAt || localIsDefault) {
      if (bundle.display_name) {
        user.display_name = String(bundle.display_name);
        user.public.display_name = user.display_name;
      }
      if (bundle.costume && typeof bundle.costume === 'object') {
        user.public.costume = bundle.costume;
      }
      if (typeof bundle.headshot_angle === 'number') {
        user.headshot_angle = bundle.headshot_angle;
        user.public.headshot_angle = user.headshot_angle;
      }
      user.updated_at = Math.max(localUpdatedAt, incomingUpdatedAt || Date.now());
      this._syncOwnedWorldOwnerName(uid, user.display_name);
    }

    if (bundle.password_hash) {
      if (!user.password_hash || user.password_hash === 'offline') {
        user.password_hash = bundle.password_hash;
      } else if (
        /^[a-f0-9]{32}$/.test(bundle.password_hash) &&
        incomingUpdatedAt > localUpdatedAt &&
        typeof bundle.prev_password_hash === 'string' &&
        bundle.prev_password_hash === user.password_hash
      ) {
        user.password_hash = bundle.password_hash;
      }
    }

    if (bundle.stats && typeof bundle.stats === 'object') {
      user.stats = user.stats || {};
      for (const [k, v] of Object.entries(bundle.stats)) {
        if (typeof v === 'number' && v > (user.stats[k] || 0)) {
          user.stats[k] = v;
        }
      }
    }

    if (bundle.currencies && typeof bundle.currencies === 'object') {
      user.public.permissions = user.public.permissions || {};
      user.public.permissions.owned = user.public.permissions.owned || {};
      for (const curKey of ['gem', 'gems', 'orb', 'orbs', 'boost_token']) {
        const incVal = Number(bundle.currencies[curKey]);
        if (Number.isFinite(incVal) && incVal > (Number(user.public.permissions.owned[curKey]) || 0)) {
          user.public.permissions.owned[curKey] = incVal;
        }
      }
      const owned = user.public.permissions.owned;
      const maxGem = Math.max(Number(owned.gem) || 0, Number(owned.gems) || 0);
      owned.gem = maxGem;
      owned.gems = maxGem;
      const maxOrb = Math.max(Number(owned.orb) || 0, Number(owned.orbs) || 0);
      owned.orb = maxOrb;
      owned.orbs = maxOrb;
    }

    const bpBundle = bundle.blueprints && typeof bundle.blueprints === 'object' ? bundle.blueprints : {};
    const bpMediaDir = path.join(this.mediaDir, 'blueprints');
    const mediaMap = bpBundle.media && typeof bpBundle.media === 'object' ? bpBundle.media : {};
    const updatedBids = new Set();

    for (const [bid, defBp] of Object.entries(bpBundle.defs || {})) {
      if (!/^[ER][A-Z0-9]+$/.test(bid) || !defBp || typeof defBp !== 'object' || defBp.deleted) continue;
      const localBp = readJsonOrNull(this._blueprintPath(bid));
      const incMod = Number(defBp.modified) || 0;
      const locMod = (localBp && Number(localBp.modified)) || 0;
      const incVer = Number(defBp.ver) || 0;
      const locVer = (localBp && Number(localBp.ver)) || 0;
      if (!localBp || incMod > locMod || incVer > locVer) {
        const storedBp = { ...defBp };
        if (bid.startsWith('E') || !storedBp.owner_id) {
          storedBp.owner_id = uid;
        }
        writeJsonAtomic(this._blueprintPath(bid), storedBp);
        updatedBids.add(bid);
        const m = bid.match(/^[ER](\d+)$/);
        if (m) {
          const seq = Number(m[1]);
          if (Number.isFinite(seq) && seq >= this.nextBlueprintSeq) {
            this.nextBlueprintSeq = seq + 1;
          }
        }
        if (storedBp.img && typeof storedBp.img === 'string' && storedBp.img.startsWith('/media/blueprints/')) {
          const fname = path.basename(storedBp.img.split(/[?#]/)[0]);
          if (fname && mediaMap[fname]) {
            ensureDir(bpMediaDir);
            fs.writeFileSync(path.join(bpMediaDir, fname), Buffer.from(mediaMap[fname], 'base64'));
          }
        }
      }
    }

    for (const [rawFname, b64] of Object.entries(mediaMap)) {
      const fname = path.basename(String(rawFname || ''));
      if (!fname || typeof b64 !== 'string') continue;
      const fpath = path.join(bpMediaDir, fname);
      if (!fs.existsSync(fpath)) {
        ensureDir(bpMediaDir);
        fs.writeFileSync(fpath, Buffer.from(b64, 'base64'));
      }
    }

    for (const [bid, entry] of Object.entries(bpBundle.edit || {})) {
      if (!entry || typeof entry !== 'object') continue;
      const cur = user.public.blueprints.edit[bid];
      if (!cur || updatedBids.has(bid)) {
        const nextEntry = { name: String(entry.name || (cur && cur.name) || bid) };
        const lp = (typeof entry.last_publish === 'string' && /^R[A-Z0-9]+$/.test(entry.last_publish))
          ? entry.last_publish
          : (cur && typeof cur.last_publish === 'string' && /^R[A-Z0-9]+$/.test(cur.last_publish) ? cur.last_publish : undefined);
        if (lp) nextEntry.last_publish = lp;
        user.public.blueprints.edit[bid] = nextEntry;
      }
    }

    for (const [bid, entry] of Object.entries(bpBundle.library || {})) {
      if (!entry || typeof entry !== 'object') continue;
      if (!user.public.blueprints.library[bid] || updatedBids.has(bid)) {
        user.public.blueprints.library[bid] = { name: String(entry.name || bid) };
      }
    }

    this._applyOfflineEntitlements(user);
    this._saveUsers();
    return user;
  }

  adoptLegacyOwner(oldUid, newUid) {
    if (!oldUid || !newUid || oldUid === newUid) return { worlds: 0, blueprints: 0 };
    const newUser = this.ensureUser(newUid);
    const oldUser = this.users[oldUid] || null;
    let worlds = 0;
    let blueprints = 0;

    if (fs.existsSync(this.worldsDir)) {
      for (const dirName of fs.readdirSync(this.worldsDir)) {
        const state = this._loadWorldState(dirName);
        if (!state || !state.meta || state.meta.owner_id !== oldUid) continue;
        state.meta.owner_id = newUid;
        state.meta.owner = { user_id: newUid, display_name: newUser.display_name };
        this._saveWorldMeta(state);
        worlds++;
      }
    }

    if (fs.existsSync(this.blueprintsDir)) {
      for (const fname of fs.readdirSync(this.blueprintsDir)) {
        if (!fname.endsWith('.json')) continue;
        const bid = fname.slice(0, -5);
        const bp = readJsonOrNull(this._blueprintPath(bid));
        if (!bp || bp.deleted || bp.owner_id !== oldUid) continue;
        bp.owner_id = newUid;
        writeJsonAtomic(this._blueprintPath(bid), bp);
        blueprints++;
      }
    }

    if (oldUser) {
      if (oldUser.display_name && oldUser.display_name !== oldUid && newUser.display_name === newUid) {
        newUser.display_name = oldUser.display_name;
        newUser.public.display_name = oldUser.display_name;
      }
      if (oldUser.public && oldUser.public.costume && (!newUser.public.costume || newUser.public.costume.name === 'villager_1')) {
        newUser.public.costume = oldUser.public.costume;
      }
      const oldBps = oldUser.public && oldUser.public.blueprints;
      if (oldBps) {
        for (const [bid, entry] of Object.entries(oldBps.edit || {})) {
          if (!newUser.public.blueprints.edit[bid]) {
            newUser.public.blueprints.edit[bid] = entry;
          }
        }
        for (const [bid, entry] of Object.entries(oldBps.library || {})) {
          if (!newUser.public.blueprints.library[bid]) {
            newUser.public.blueprints.library[bid] = entry;
          }
        }
      }
      if (oldUser.public && oldUser.public.worlds) {
        newUser.public.worlds = newUser.public.worlds || {};
        for (const [wid, wSummary] of Object.entries(oldUser.public.worlds)) {
          if (!newUser.public.worlds[wid]) {
            newUser.public.worlds[wid] = wSummary;
          }
        }
      }
      newUser.updated_at = Date.now();
    }
    this._saveUsers();
    this._syncOwnedWorldOwnerName(newUid, newUser.display_name);
    return { worlds, blueprints };
  }

  listUserPhotos(userId) {
    const user = this.ensureUser(userId);
    const out = {};
    for (const pid of user.public.photos || []) {
      const photo = this.getPhoto(pid);
      if (photo) {
        out[pid] = {
          created: photo.created,
          world: photo.world_id,
        };
      }
    }
    return out;
  }

  getUserDetails(userId) {
    const user = this.ensureUser(userId);
    const sourceIds = Array.isArray(user.public.listed_photos)
      ? user.public.listed_photos
      : (user.public.photos || []);
    const listedPhotos = [];
    for (const pid of sourceIds) {
      const photo = this.getPhoto(pid);
      if (photo) {
        listedPhotos.push(photo.photo_id);
      }
    }
    return {
      user_id: user.user_id,
      display_name: user.display_name,
      costume: (user.public && user.public.costume) || { name: 'villager_1' },
      headshot_angle: typeof user.headshot_angle === 'number' ? user.headshot_angle : 35,
      created: user.created || Date.now(),
      listed_photos: listedPhotos,
      stats: { ...(user.stats || {}) },
    };
  }

  getUserWorlds(userId, playerCountsByWorld = {}, requesterUid = null, isDev = false) {
    const publicWorlds = [];
    const privateWorlds = [];
    const frozenWorlds = [];
    const canSeePrivate = isDev || (requesterUid && String(requesterUid) === String(userId));
    if (!fs.existsSync(this.worldsDir)) {
      return { public_worlds: publicWorlds, private_worlds: privateWorlds, frozen_worlds: frozenWorlds };
    }
    for (const dirName of fs.readdirSync(this.worldsDir)) {
      const meta = this.getWorldMeta(dirName);
      if (!meta || meta.owner_id !== userId) continue;
      if (!meta.access_public && !canSeePrivate) continue;
      const entry = {
        id: meta.world_id,
        name: meta.name,
        world_type: meta.world_type,
        seed: meta.seed,
        unlimited: meta.unlimited,
        waygates: meta.waygates || {},
        boost_count: meta.boost_count || 0,
        players: playerCountsByWorld[meta.world_id] || 0,
        created: meta.created,
        owner: meta.owner,
        owner_id: meta.owner_id,
        access_public: meta.access_public,
        access_modify: meta.access_modify,
        access_viewer: meta.access_viewer ? 1 : 0,
        access_default: meta.access_default,
        image: meta.image || null,
        frozen: Boolean(meta.frozen),
      };
      if (meta.frozen) {
        if (canSeePrivate) frozenWorlds.push(entry);
      } else if (meta.access_public) {
        publicWorlds.push(entry);
      } else if (canSeePrivate) {
        privateWorlds.push(entry);
      }
    }
    return {
      public_worlds: publicWorlds,
      private_worlds: privateWorlds,
      frozen_worlds: frozenWorlds,
    };
  }


  getWorldUserData(worldId, userId) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    if (state.users.has(userId)) return state.users.get(userId);
    const filePath = path.join(state.dir, 'users', `${userId}.json`);
    const loaded = readJsonOrNull(filePath) || defaultWorldUserData();
    if (!loaded.equip || loaded.equip.size !== 3) {
      loaded.equip = { size: 3, items: (loaded.equip && loaded.equip.items) || [null, null, null] };
      while (loaded.equip.items.length < 3) loaded.equip.items.push(null);
      loaded.equip.items.length = 3;
    }
    if (!loaded.inventory || !Array.isArray(loaded.inventory.items)) {
      loaded.inventory = { size: 40, items: new Array(40).fill(null) };
    }
    if (loaded.tut && typeof loaded.tut === 'object') {
      loaded.tut = null;
    }
    if (!Array.isArray(loaded.todo)) {
      loaded.todo = [];
    }
    if (Array.isArray(loaded.quickbar)) {
      loaded.quickbar = null;
    }
    state.users.set(userId, loaded);
    return loaded;
    const realAcc = this.getUserWorldAccess(worldId, userId);
    if (realAcc) {
      loaded.access_level = realAcc.levelNum;
      loaded.build_access_level = realAcc.levelNum;
    }
  }

  saveWorldUserData(worldId, userId, userData) {
    const state = this._loadWorldState(worldId);
    if (!state) return;
    state.users.set(userId, userData);
    writeJsonAtomic(path.join(state.dir, 'users', `${userId}.json`), userData);
  }

  setWorldUserKeys(worldId, userId, updates) {
    const ud = this.getWorldUserData(worldId, userId);
    if (!ud) return;
    let dirty = false;
    for (const [k, v] of Object.entries(updates)) {
      if (v === undefined || v === null) {
        if (k === 'pos_adv') {
          if (ud[k] !== 0) {
            ud[k] = 0;
            dirty = true;
          }
        } else if (Object.prototype.hasOwnProperty.call(ud, k)) {
          delete ud[k];
          dirty = true;
        }
      } else if (!valuesEqual(ud[k], v)) {
        ud[k] = v;
        dirty = true;
      }
    }
    if (dirty) {
      this.saveWorldUserData(worldId, userId, ud);
    }
  }

  getContinentPath(worldId, cid) {
    return path.join(this._worldDir(worldId), 'continents', `${cid}.bin`);
  }

  loadContinent(worldId, cid) {
    const p = this.getContinentPath(worldId, cid);
    if (!fs.existsSync(p)) return null;
    return fs.readFileSync(p);
  }

  saveContinent(worldId, cid, buf) {
    const p = this.getContinentPath(worldId, cid);
    ensureDir(path.dirname(p));
    fs.writeFileSync(p, buf);
  }

  ensureMegaChunk(state, mcid) {
    const k = String(mcid);
    if (!state.mcData.mc[k]) {
      state.mcData.mc[k] = {
        mcid: Number(mcid),
        spoiled: [MC_COUNT],
        details: null,
        volumes: {},
      };
    }
    return state.mcData.mc[k];
  }

  getMegaChunk(worldId, mcid) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    return this.ensureMegaChunk(state, mcid);
  }

  getMegaChunk2D(worldId, mcid) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const k = String(mcid);
    if (!state.mcData.mc2d[k]) {
      state.mcData.mc2d[k] = { mcid: Number(mcid), zmap: {} };
    }
    return state.mcData.mc2d[k];
  }

  getMegaChunkHC(worldId, mcid) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const k = String(mcid);
    if (!state.mcData.mchc[k]) {
      state.mcData.mchc[k] = { mcid: Number(mcid), choices: {} };
    }
    return state.mcData.mchc[k];
  }

  saveZMaps(worldId, pairs) {
    const state = this._loadWorldState(worldId);
    if (!state || !Array.isArray(pairs)) return;
    let dirty = false;
    for (const [vsid, encoded] of pairs) {
      const n = Number(vsid);
      const vy = Math.round(n / ID_FACTOR);
      const vx = n - vy * ID_FACTOR;
      const mcx = Math.floor(vx / MEGACHUNK_SIZE);
      const mcy = Math.floor(vy / MEGACHUNK_SIZE);
      const mcid = mcy * ID_FACTOR + mcx;
      const idx = (vx - mcx * MEGACHUNK_SIZE) + MEGACHUNK_SIZE * (vy - mcy * MEGACHUNK_SIZE);
      const mc2d = this.getMegaChunk2D(worldId, mcid);
      if (mc2d.zmap[idx] !== encoded) {
        mc2d.zmap[idx] = encoded;
        dirty = true;
      }
    }
    if (dirty) {
      this._saveMegaChunks(state);
    }
  }

  spoilChunk(state, chunkId) {
    const { mcid, localPos } = parseChunkId(chunkId);
    const mc = this.ensureMegaChunk(state, mcid);
    return setPristineRLE(mc.spoiled, localPos, false);
  }

  getSerializedChunk(worldId, chunkId) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const chunk = this._loadChunk(state, chunkId);
    if (!chunk) return null;
    if (typeof chunk._serialized === 'string') return chunk._serialized;
    chunk._serialized = serializeChunkObject(chunk);
    return chunk._serialized;
  }

  getVoxelInfo(worldId, chunkId, posIdx) {
    const state = this._loadWorldState(worldId);
    if (!state) return { tile: 0, prop: null };
    const chunk = this._loadChunk(state, chunkId);
    if (!chunk) return { tile: 0, prop: null };
    const tile = chunk.data ? chunk.data[posIdx] : 0;
    const prop = (chunk.props && chunk.props[posIdx]) || null;
    return { tile, prop };
  }

  getProp(worldId, chunkId, posIdx) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const chunk = this._loadChunk(state, chunkId);
    if (!chunk || !chunk.props) return null;
    return chunk.props[posIdx] || null;
  }

  modifyPropScriptState(worldId, chunkId, posIdx, fieldName, newValue) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const chunk = this._loadChunk(state, chunkId);
    if (!chunk || !chunk.props || !chunk.props[posIdx]) return null;
    const prop = chunk.props[posIdx];
    const oldVal = (prop.scs && prop.scs[fieldName] !== undefined) ? prop.scs[fieldName] : 0;
    const normNew = newValue ? newValue : 0;
    if (normNew) {
      prop.scs = prop.scs || {};
      prop.scs[fieldName] = normNew;
    } else if (prop.scs) {
      delete prop.scs[fieldName];
      if (!Object.keys(prop.scs).length) delete prop.scs;
    }
    prop.v = bumpPropVersion(prop.v);
    this._saveChunk(state, chunkId, chunk);
    if (this.spoilChunk(state, chunkId)) {
      this._saveMegaChunks(state);
    }
    return [
      'pmod',
      `scs.${fieldName}`,
      JSON.stringify(oldVal || null),
      JSON.stringify(normNew || null),
      Number(chunkId),
      Number(posIdx),
      prop.id,
      prop.v,
    ];
  }

  setWorldUserScriptField(worldId, userId, bag, fieldName, newValue) {
    const ud = this.getWorldUserData(worldId, userId);
    if (!ud) return null;
    ud.script = ud.script || {};
    if (newValue) {
      ud.script[bag] = ud.script[bag] || {};
      ud.script[bag][fieldName] = newValue;
    } else if (ud.script[bag]) {
      delete ud.script[bag][fieldName];
      if (!Object.keys(ud.script[bag]).length) delete ud.script[bag];
    }
    this.saveWorldUserData(worldId, userId, ud);
    return newValue || 0;
  }

  computeMcIdForWorldPos(pos) {
    const mcx = Math.floor(Math.floor((pos[0] || 0) / CHUNK_SIZE) / MEGACHUNK_SIZE);
    const mcy = Math.floor(Math.floor((pos[1] || 0) / CHUNK_SIZE) / MEGACHUNK_SIZE);
    const mcz = Math.floor(Math.floor((pos[2] || 0) / CHUNK_SIZE) / MEGACHUNK_SIZE);
    return (mcz * ID_FACTOR + mcy) * ID_FACTOR + mcx;
  }

  getVolume(worldId, mcid, volumeId) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const mc = state.mcData && state.mcData.mc && state.mcData.mc[String(mcid)];
    if (!mc || !mc.volumes) return null;
    return mc.volumes[volumeId] || null;
  }

  findVolumeById(worldId, volumeId) {
    const state = this._loadWorldState(worldId);
    if (!state || !state.mcData || !state.mcData.mc) return null;
    for (const [mcidStr, mc] of Object.entries(state.mcData.mc)) {
      if (mc && mc.volumes && mc.volumes[volumeId]) {
        return { mcid: Number(mcidStr), volume: mc.volumes[volumeId] };
      }
    }
    return null;
  }

  createVolume(worldId, minPos, maxPos) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const mcid = this.computeMcIdForWorldPos(minPos);
    const vid = `v${state.nextVolumeSeq++}`;
    const vol = {
      volume_id: vid,
      mcid,
      min: [Number(minPos[0]), Number(minPos[1]), Number(minPos[2])],
      max: [Number(maxPos[0]), Number(maxPos[1]), Number(maxPos[2])],
      access: { default_level: 20, ids: {} },
      props: {},
      tags: [],
    };
    const mc = this.ensureMegaChunk(state, mcid);
    mc.volumes = mc.volumes || {};
    mc.volumes[vid] = vol;
    this._saveMegaChunks(state);
    return { mcid, volumeId: vid, volume: vol, op: ['volm', vid, vol, mcid] };
  }

  setVolume(worldId, mcid, volumeId, volObj) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const mc = this.ensureMegaChunk(state, mcid);
    mc.volumes = mc.volumes || {};
    mc.volumes[volumeId] = volObj;
    this._saveMegaChunks(state);
    return ['volm', volumeId, volObj, Number(mcid)];
  }

  updateVolumeKey(worldId, mcid, volumeId, subKey, val) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const mc = this.ensureMegaChunk(state, mcid);
    if (!mc.volumes || !mc.volumes[volumeId]) return null;
    const fullKey = `${volumeId}.${subKey}`;
    if (val === undefined || val === null) {
      dotPropDelete(mc.volumes, fullKey);
    } else {
      dotPropSet(mc.volumes, fullKey, val);
    }
    this._saveMegaChunks(state);
    return ['volm', fullKey, val === undefined ? null : val, Number(mcid)];
  }

  deleteVolume(worldId, mcid, volumeId) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const mc = this.ensureMegaChunk(state, mcid);
    if (!mc.volumes || !mc.volumes[volumeId]) return null;
    delete mc.volumes[volumeId];
    this._saveMegaChunks(state);
    return ['volm', volumeId, null, Number(mcid)];
  }

  getWorldEntities(worldId) {
    const state = this._loadWorldState(worldId);
    if (!state) return [];
    const out = [];
    for (const [id, data] of state.entities.entries()) {
      out.push({ id, data });
    }
    return out;
  }

  getWorldEntity(worldId, entId) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    return state.entities.get(Number(entId)) || null;
  }

  allocateEntityId(worldId, occupiedIds) {
    const state = this._loadWorldState(worldId);
    if (!state) return 100;
    while (state.entities.has(state.nextEntId) || (occupiedIds && occupiedIds.has(state.nextEntId))) {
      state.nextEntId++;
    }
    return state.nextEntId++;
  }

  createWorldEntity(worldId, entData, occupiedIds) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const id = this.allocateEntityId(worldId, occupiedIds);
    const copy = { ...entData };
    state.entities.set(id, copy);
    this._saveEntities(state);
    return { id, data: copy };
  }

  updateWorldEntity(worldId, entId, patch) {
    const state = this._loadWorldState(worldId);
    if (!state) return null;
    const eid = Number(entId);
    const ent = state.entities.get(eid);
    if (!ent) return null;
    let changed = false;
    let hasPersistentField = false;
    for (const [k, v] of Object.entries(patch)) {
      if (v === undefined) {
        if (Object.prototype.hasOwnProperty.call(ent, k)) {
          delete ent[k];
          changed = true;
          if (!EPHEMERAL_ENTITY_FIELDS.has(k)) hasPersistentField = true;
        }
      } else if (!valuesEqual(ent[k], v)) {
        ent[k] = v;
        changed = true;
        if (!EPHEMERAL_ENTITY_FIELDS.has(k)) hasPersistentField = true;
      }
    }
    if (!changed) return ent;
    if (hasPersistentField) {
      this._saveEntities(state);
    } else {
      this._scheduleEntitiesSave(state);
    }
    return ent;
  }

  deleteWorldEntity(worldId, entId) {
    const state = this._loadWorldState(worldId);
    if (!state) return false;
    const eid = Number(entId);
    if (!state.entities.has(eid)) return false;
    state.entities.delete(eid);
    this._saveEntities(state);
    return true;
  }

  countWorldUniqueGems(worldId) {
    const state = this._loadWorldState(worldId);
    if (!state) return 0;
    const gemIds = new Set();
    const seenChunks = new Set();
    const collectProps = (props) => {
      if (!props || typeof props !== 'object') return;
      for (const prop of Object.values(props)) {
        if (prop && prop.id === 55 && !prop.d && typeof prop.gem_id === 'string') {
          const gid = prop.gem_id.trim();
          if (gid) gemIds.add(gid);
        }
      }
    };
    for (const [cidStr, chunk] of state.chunks.entries()) {
      seenChunks.add(cidStr);
      collectProps(chunk && chunk.props);
    }
    const chunksDir = path.join(state.dir, 'chunks');
    if (fs.existsSync(chunksDir)) {
      for (const fname of fs.readdirSync(chunksDir)) {
        if (!fname.endsWith('.json')) continue;
        const cidStr = fname.slice(0, -5);
        if (seenChunks.has(cidStr)) continue;
        const raw = readJsonOrNull(path.join(chunksDir, fname));
        collectProps(raw && raw.props);
      }
    }
    return gemIds.size;
  }

  applyWorldTrans(worldId, userId, tset) {
    const state = this._loadWorldState(worldId);
    if (!state) return { results: ['ERR_NOT_FOUND'], newlySpoiled: [] };
    const userData = this.getWorldUserData(worldId, userId);

    const dirtyChunks = new Map();
    const newlySpoiled = [];
    let mcDirty = false;
    let userDirty = false;
    let usersDirty = false;
    let gemsTouched = false;

    const getOrCreateChunk = (chunkId) => {
      const k = String(chunkId);
      if (dirtyChunks.has(k)) return dirtyChunks.get(k);
      let c = this._loadChunk(state, k);
      if (!c) {
        c = { data: null, liquid: null, props: {} };
      }
      dirtyChunks.set(k, c);
      return c;
    };

    const markSpoiled = (chunkId) => {
      if (this.spoilChunk(state, chunkId)) {
        mcDirty = true;
        newlySpoiled.push(chunkId);
      }
    };

    if (tset.p) {
      for (const [cidStr, serialized] of Object.entries(tset.p)) {
        const cid = Number(cidStr);
        if (!this._loadChunk(state, cidStr)) {
          const parsed = deserializeChunkString(serialized);
          dirtyChunks.set(cidStr, parsed);
        }
        markSpoiled(cid);
      }
    }

    if (tset.h) {
      const mchc = this.getMegaChunkHC(worldId, 0);
      for (const [k, v] of Object.entries(tset.h)) {
        mchc.choices[k] = v;
      }
      mcDirty = true;
    }

    if (tset.d) {
      for (const [mcidStr, details] of Object.entries(tset.d)) {
        const mc = this.ensureMegaChunk(state, mcidStr);
        mc.details = details;
      }
      mcDirty = true;
    }

    const WORLD_BROADCAST_OPS = new Set(['set', 'sx2', 'prop', 'pmod', 'pinv', 'pcht', 'anim', 'anfx', 'volm']);
    const transList = Array.isArray(tset.t) ? tset.t : [];
    const results = new Array(transList.length).fill(null);
    const broadcastT = [];
    const unclaimedGems = [];

    for (const [transIndex, ops] of transList.entries()) {
      if (!Array.isArray(ops)) continue;
      // Reject the entire transfer before removing anything from the player's inventory.
      const invalidBowlTransfer = ops.some((op) => {
        if (!Array.isArray(op) || op[0] !== 'pinv') return false;
        const [, , type, id, count, slot, flags, chunkId, posIdx] = op;
        const key = String(chunkId);
        const chunk = dirtyChunks.get(key) || this._loadChunk(state, key);
        if (chunk?.props[posIdx]?.id !== ITEM_SPICE_BOWL_ID) return false;
        return !Number.isInteger(slot) || slot < 0 || slot >= BOWL_SLOT_COUNT ||
          Boolean(flags & (2 | 8)) ||
          ((Boolean(flags & 1) || count > 0) && (type !== 1 || !BOWL_INGREDIENT_IDS.has(id)));
      });
      if (invalidBowlTransfer) {
        results[transIndex] = 'The bowl accepts berries, flour, and sugar.';
        continue;
      }
      const bOps = [];
      for (const op of ops) {
        if (!Array.isArray(op) || !op.length) continue;
        const kind = op[0];
        let bOp = WORLD_BROADCAST_OPS.has(kind) ? op.slice() : null;

        if (kind === 'set') {
          const [, chunkId, posIdx, val, flags] = op;
          if (!(flags & 2)) {
            const c = getOrCreateChunk(chunkId);
            if (flags & 1) {
              if (!c.liquid) c.liquid = new Uint8Array(CS3);
              c.liquid[posIdx] = val;
            } else {
              if (!c.data) c.data = new Uint8Array(CS3);
              c.data[posIdx] = val;
            }
            markSpoiled(chunkId);
          }
        } else if (kind === 'sx2') {
          const chunkId = op[1];
          let pos = op[2];
          const val = op[3];
          const flags = op[4];
          if (!(flags & 2)) {
            const c = getOrCreateChunk(chunkId);
            const isLiquid = Boolean(flags & 1);
            if (isLiquid && !c.liquid) c.liquid = new Uint8Array(CS3);
            if (!isLiquid && !c.data) c.data = new Uint8Array(CS3);
            const targetArr = isLiquid ? c.liquid : c.data;
            let i = 6;
            while (i < op.length) {
              const run = op[i++];
              for (let n = 0; n < run; n++) {
                targetArr[pos++] = val;
              }
              if (i < op.length) {
                pos += op[i++];
              }
            }
            markSpoiled(chunkId);
          }
        } else if (kind === 'prop') {
          const [, jsonStr, prevVer, chunkId, posIdx] = op;
          const c = getOrCreateChunk(chunkId);
          if (jsonStr) {
            const parsed = JSON.parse(jsonStr);
            if (prevVer) {
              parsed.v = bumpPropVersion(prevVer);
              if (bOp) bOp[1] = JSON.stringify(parsed);
            }
            if (parsed.id === 55 || (c.props[posIdx] && c.props[posIdx].id === 55)) {
              gemsTouched = true;
            }
            c.props[posIdx] = parsed;
            if (!c.data) c.data = new Uint8Array(CS3);
            if (!c.data[posIdx] || c.data[posIdx] < TILE_PROP_BASE) {
              c.data[posIdx] = TILE_PROP_BASE;
            }
          } else {
            const removedProp = c.props[posIdx];
            if (removedProp && removedProp.id === 55) {
              gemsTouched = true;
              if (!removedProp.d) {
                const claimKey = `p_${chunkId}_${posIdx}`;
                if (userData && userData.gems_claimed) {
                  if (userData.gems_claimed[claimKey]) {
                    delete userData.gems_claimed[claimKey];
                    userDirty = true;
                  }
                  if (removedProp.gem_id && userData.gems_claimed[removedProp.gem_id]) {
                    delete userData.gems_claimed[removedProp.gem_id];
                    userDirty = true;
                  }
                }
                unclaimedGems.push(claimKey);
              }
            }
            delete c.props[posIdx];
          }
          markSpoiled(chunkId);
        } else if (kind === 'pmod') {
          const [, field, , newJson, chunkId, posIdx] = op;
          const c = getOrCreateChunk(chunkId);
          const prop = c.props[posIdx];
          if (prop) {
            if (prop.id === 55 && field === 'gem_id') {
              gemsTouched = true;
            }
            const val = (newJson === '' || newJson === 'undefined') ? undefined : JSON.parse(newJson);
            if (field.startsWith('scs.')) {
              const sk = field.slice(4);
              if (val === undefined || val === null || val === 0 || val === '') {
                if (prop.scs) {
                  delete prop.scs[sk];
                  if (!Object.keys(prop.scs).length) delete prop.scs;
                }
              } else {
                prop.scs = prop.scs || {};
                prop.scs[sk] = val;
              }
            } else if (field === 'd') {
              prop.d = val;
            } else if (val === undefined || val === null) {
              delete prop[field];
            } else {
              prop[field] = val;
            }
            prop.v = bumpPropVersion(prop.v);
            if (bOp) bOp[7] = prop.v;
            markSpoiled(chunkId);
          }
        } else if (kind === 'pinv') {
          const [, attribStr, type, id, deltaOrCount, idx, flags, chunkId, posIdx] = op;
          const c = getOrCreateChunk(chunkId);
          const prop = c.props[posIdx];
          if (prop) {
            prop.d = Array.isArray(prop.d) ? prop.d : [];
            const item = { type, id };
            itemFromAttribString(item, attribStr);
            applyInvModToArray(prop.d, Math.max(prop.d.length, idx + 1), idx, Boolean(flags & 1), item, deltaOrCount);
            prop.v = bumpPropVersion(prop.v);
            if (bOp) bOp[9] = prop.v;
            if (((flags & (8 | 2)) || prop.id === ITEM_BAG_ID) && prop.d.every((slot) => !slot)) {
              delete c.props[posIdx];
              if (c.data && c.data[posIdx] >= TILE_PROP_BASE) {
                c.data[posIdx] = 0;
              }
              bOps.push(bOp);
              bOp = null;
              bOps.push(['prop', '', prop.v, chunkId, posIdx]);
              bOps.push(['set', chunkId, posIdx, 0, 0, 0]);
            }
            markSpoiled(chunkId);
          }
        } else if (kind === 'bag') {
          const [, noPickup, attribStr, type, id, countRaw, chunkId, posIdx, , , , bagFlags] = op;
          const npUid = (typeof noPickup === 'string' && noPickup.length > 0) ? noPickup : '';
          const count = countRaw || 1;
          const item = { type, id };
          itemFromAttribString(item, attribStr);
          if (count > 1) item.count = count;
          const c = getOrCreateChunk(chunkId);
          const existing = c.props[posIdx];
          if (existing && existing.id === ITEM_BAG_ID) {
            existing.d = Array.isArray(existing.d) ? existing.d : [];
            let slotIdx = -1;
            if (bagFlags & 2) {
              slotIdx = existing.d.findIndex((s) => sameItemIdentity(s, item));
            }
            if (slotIdx === -1) {
              slotIdx = existing.d.findIndex((s) => !s);
            }
            if (slotIdx === -1) {
              slotIdx = existing.d.length;
            }
            applyInvModToArray(existing.d, Math.max(existing.d.length, slotIdx + 1), slotIdx, true, item, count);
            if (npUid) existing.np = npUid;
            existing.v = bumpPropVersion(existing.v);
            bOps.push(['prop', JSON.stringify(existing), 0, chunkId, posIdx]);
          } else {
            const bagProp = { id: ITEM_BAG_ID, d: [item], v: 1 };
            if (npUid) bagProp.np = npUid;
            c.props[posIdx] = bagProp;
            if (!c.data) c.data = new Uint8Array(CS3);
            c.data[posIdx] = TILE_PROP_BASE;
            bOps.push(['set', chunkId, posIdx, TILE_PROP_BASE, 0, 0]);
            bOps.push(['prop', JSON.stringify(bagProp), 0, chunkId, posIdx]);
          }
          markSpoiled(chunkId);
        } else if (kind === 'inv') {
          const [, attribStr, type, id, deltaOrCount, idx, flags, userInvType] = op;
          if (userData) {
            const invObj = userInvType === 2 ? userData.equip : userData.inventory;
            const item = { type, id };
            itemFromAttribString(item, attribStr);
            applyInvModToArray(invObj.items, invObj.size, idx, Boolean(flags & 1), item, deltaOrCount);
            userDirty = true;
          }
        } else if (kind === 'iattr') {
          const [, attribName, , , , delta, idx, userInvType] = op;
          if (userData) {
            const invObj = userInvType === 2 ? userData.equip : userData.inventory;
            const slotItem = invObj.items[idx];
            if (slotItem) {
              slotItem.attribs = slotItem.attribs || {};
              slotItem.attribs[attribName] = (slotItem.attribs[attribName] || 0) + delta;
              if (slotItem.attribs[attribName] <= 0) delete slotItem.attribs[attribName];
              userDirty = true;
            }
          }
        } else if (kind === 'uattr') {
          const [, attrib, delta] = op;
          if (userData) {
            userData.attribs = userData.attribs || {};
            userData.attribs[attrib] = (userData.attribs[attrib] || 0) + delta;
            if (!userData.attribs[attrib]) delete userData.attribs[attrib];
            userDirty = true;
          }
        } else if (kind === 'volm') {
          const [, key, val, mcid] = op;
          const mc = this.ensureMegaChunk(state, mcid);
          mc.volumes = mc.volumes || {};
          if (val === undefined || val === null) dotPropDelete(mc.volumes, key);
          else dotPropSet(mc.volumes, key, val);
          mcDirty = true;
        } else if (kind === 'sprog') {
          const [, settlementId, upgradeKey, slotKey, mcidRaw, amountRaw] = op;
          const amount = Number(amountRaw) || 0;
          const volId = `${VOLUME_SETTLEMENT_PREFIX}${settlementId}`;
          let mcid = Number(mcidRaw);
          if (!Number.isFinite(mcid)) {
            const found = this.findVolumeById(worldId, volId);
            mcid = found ? found.mcid : 0;
          }
          const mc = this.ensureMegaChunk(state, mcid);
          mc.volumes = mc.volumes || {};
          if (!mc.volumes[volId]) {
            mc.volumes[volId] = {
              volume_id: volId,
              mcid,
              min: [0, 0, 0],
              max: [0, 0, 0],
              access: { default_level: 20, ids: {} },
              props: {},
              tags: [],
              settlement: { unlocks: {}, progress: {} },
            };
          }
          const vol = mc.volumes[volId];
          vol.settlement = vol.settlement || { unlocks: {}, progress: {} };
          vol.settlement.unlocks = vol.settlement.unlocks || {};
          vol.settlement.progress = vol.settlement.progress || {};
          vol.settlement.progress[upgradeKey] = vol.settlement.progress[upgradeKey] || {};
          const nextVal = (vol.settlement.progress[upgradeKey][slotKey] || 0) + amount;
          vol.settlement.progress[upgradeKey][slotKey] = nextVal;
          vol.settlement._contrib = vol.settlement._contrib || {};
          vol.settlement._contrib[upgradeKey] = vol.settlement._contrib[upgradeKey] || [];
          if (userId && !vol.settlement._contrib[upgradeKey].includes(userId)) {
            vol.settlement._contrib[upgradeKey].push(userId);
          }
          mcDirty = true;
          bOps.push(['volm', `${volId}.settlement.progress.${upgradeKey}.${slotKey}`, nextVal, mcid]);

          const reqCosts = SETTLEMENT_UPGRADE_COSTS[upgradeKey];
          if (reqCosts && !vol.settlement.unlocks[upgradeKey]) {
            const complete = Object.entries(reqCosts).every(
              ([rk, reqCount]) => (vol.settlement.progress[upgradeKey][rk] || 0) >= reqCount
            );
            if (complete) {
              const primaryUid = userId || state.meta.owner_id || 'anon';
              const others = vol.settlement._contrib[upgradeKey].filter((u) => u && u !== primaryUid);
              const unlockRec = {
                time: Math.floor(Date.now() / 1000),
                user_id: primaryUid,
              };
              if (others.length) unlockRec.users = others;
              vol.settlement.unlocks[upgradeKey] = unlockRec;
              bOps.push(['volm', `${volId}.settlement.unlocks.${upgradeKey}`, unlockRec, mcid]);
            }
          }
        } else if (kind === 'lgprog') {
          const [
            , slotKey, depAttrStr, c1Attr, c2Attr, c3Attr,
            depType, depId, deltaRaw,
            c1T, c1I, c1C, c2T, c2I, c2C, c3T, c3I, c3C,
            chunkId, posIdx, destChunkId, destPosIdx,
          ] = op;
          const delta = Number(deltaRaw) || 0;
          const c = getOrCreateChunk(chunkId);
          const prop = c.props && c.props[posIdx];
          if (prop) {
            const prevVer = prop.v || 1;
            prop.lp = prop.lp || {};
            const slotCap = (prop.lc && prop.lc[slotKey] && Number(prop.lc[slotKey].count)) || Infinity;
            prop.lp[slotKey] = Math.min(slotCap, (prop.lp[slotKey] || 0) + delta);

            if (prop.lm === LEAPGATE_MODE_TARGET) {
              if (slotKey === 'cost0') {
                const dCid = Number(destChunkId);
                const dPos = Number(destPosIdx);
                if (Number.isFinite(dCid) && Number.isFinite(dPos)) {
                  prop.ldc = dCid;
                  prop.ldp = dPos;
                  const depItem = { type: depType, id: depId };
                  itemFromAttribString(depItem, depAttrStr);
                  let destRot = null;
                  if (depItem.attribs && Number.isInteger(depItem.attribs.rot) && depItem.attribs.rot > 0) {
                    destRot = depItem.attribs.rot - 1;
                  } else {
                    const destChunk = this._loadChunk(state, dCid);
                    const destProp = destChunk && destChunk.props && destChunk.props[dPos];
                    if (destProp && Number.isInteger(destProp.rot)) {
                      destRot = destProp.rot;
                    }
                  }
                  prop.ldr = Number.isInteger(destRot) ? destRot : 0;
                  if (prop.lc && typeof prop.lc === 'object') {
                    prop.lc.cost0 = {
                      type: 2,
                      id: ITEM_LEAPGATE_SHARD_ID,
                      attr1: 0,
                      attr2: prop.ldc,
                      attr3: prop.ldp,
                      count: 1,
                    };
                  }
                }
              }

              if (prop.lc && typeof prop.lc === 'object') {
                const costKeys = Object.keys(prop.lc);
                const complete = costKeys.length > 0 && costKeys.every(
                  (ck) => (prop.lp[ck] || 0) >= ((prop.lc[ck] && prop.lc[ck].count) || 1)
                );
                if (complete) {
                  prop.ld = (Number(prop.ld) || 0) + 1;
                  const userAcc = userId ? this.getUserWorldAccess(worldId, userId) : null;
                  const unlimThresh = state.meta.unlimited_items !== undefined
                    ? state.meta.unlimited_items
                    : (state.meta.unlimited ? 40 : 100);
                  const isUnlimitedMode = Boolean(state.meta.unlimited) || (userAcc && userAcc.levelNum >= unlimThresh);
                  const requiredDeposits = isUnlimitedMode ? 1 : LEAPGATE_REQUIRED_DEPOSITS;

                  if (prop.ld >= requiredDeposits && Number.isInteger(prop.ldc) && Number.isInteger(prop.ldp)) {
                    if (!Number.isInteger(prop.ldr)) prop.ldr = 0;
                    prop.lm = LEAPGATE_MODE_COMPLETE;
                    delete prop.lc;
                    delete prop.lp;
                  } else {
                    const mkCost = (t, id, count, attr) => {
                      const it = { type: t, id, count };
                      itemFromAttribString(it, attr);
                      return it;
                    };
                    const nextLc = {};
                    if (Number.isInteger(prop.ldc) && Number.isInteger(prop.ldp)) {
                      nextLc.cost0 = {
                        type: 2,
                        id: ITEM_LEAPGATE_SHARD_ID,
                        attr1: 0,
                        attr2: prop.ldc,
                        attr3: prop.ldp,
                        count: 1,
                      };
                    }
                    if (c1T !== undefined && c2T !== undefined && c3T !== undefined) {
                      nextLc.cost1 = mkCost(c1T, c1I, c1C, c1Attr);
                      nextLc.cost2 = mkCost(c2T, c2I, c2C, c2Attr);
                      nextLc.cost3 = mkCost(c3T, c3I, c3C, c3Attr);
                    }
                    prop.lc = nextLc;
                    prop.lp = {};
                    for (const ck of Object.keys(nextLc)) prop.lp[ck] = 0;
                  }
                }
              }
            }

            prop.v = bumpPropVersion(prevVer);
            markSpoiled(chunkId);
            bOps.push(['prop', JSON.stringify(prop), 0, chunkId, posIdx]);
          }
        } else if (kind === 'bbinfo') {
          const [, chunkId, posIdx] = op;
          const c = getOrCreateChunk(chunkId);
          if (c.props && c.props[posIdx]) {
            markSpoiled(chunkId);
          }
        } else if (kind === 'stat') {
          const [, statName, delta] = op;
          const inc = Number(delta) || 1;
          if (statName && inc) {
            const user = this.ensureUser(userId);
            user.stats = user.stats || {};
            user.stats[statName] = (user.stats[statName] || 0) + inc;
            usersDirty = true;
          }
        }

        if (bOp) {
          bOps.push(bOp);
        }
      }
      if (bOps.length) {
        broadcastT.push(bOps);
      }
    }

    for (const [cidStr, chunk] of dirtyChunks.entries()) {
      this._saveChunk(state, cidStr, chunk);
    }
    if (mcDirty) this._saveMegaChunks(state);
    if (userDirty && userData) this.saveWorldUserData(worldId, userId, userData);
    if (usersDirty) this._saveUsers();

    let gemsCount;
    if (gemsTouched) {
      const nextGems = this.countWorldUniqueGems(worldId);
      if (nextGems !== (Number(state.meta.gems) || 0)) {
        this.applyWorldSetting(worldId, { gems: nextGems });
        gemsCount = nextGems;
      }
    }

    return { results, newlySpoiled, broadcastT, unclaimedGems, gemsCount };
  }
}

module.exports = {
  CHUNK_SIZE,
  CS2,
  CS3,
  ID_FACTOR,
  ID2,
  MEGACHUNK_SIZE,
  MC_COUNT,
  TILE_PROP_BASE,
  ACCESS_FROM_STRING,
  ACCESS_TO_STRING,
  FRIEND_STATUS,
  VOLUME_SETTLEMENT_PREFIX,
  parseChunkId,
  encodeChunkPos,
  decodeChunkPos,
  serializeChunkObject,
  deserializeChunkString,
  ALL_OFFLINE_ENTITLEMENTS,
  WorldStore,
};
