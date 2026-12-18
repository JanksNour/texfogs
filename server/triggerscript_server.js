'use strict';

const TSRUN_FLAG_SCRIPT_IDX = 1;
const TSRUN_FLAG_SEED = 2;
const TSRUN_FLAG_TIME = 4;
const TSRUN_FLAG_PROPS = 8;
const TSRUN_FLAG_LOCAL_VALUES = 16;
const TSRUN_FLAG_SCRIPT_IDX_LIST = 32;
const TSRUN_FLAG_IS_AREA = 64;
const TSRUN_FLAG_HAS_AREA = 128;
const TSRUN_FLAG_PARAMS = 256;
const TSRUN_FLAG_ENTIDS = 512;
const TSRUN_FLAG_HAS_TAGGED_AREAS = 1024;
const TSRUN_ENTRECORD_FLAG_POS = 2;

const TRIGGER_POS_ENCODE_FIXED = 16;
const TRIGGERSCRIPT_STR_MAX_LEN = 128;
const MAX_DEPTH = 256;
const MAX_OPS = 10000;
const CHAT_MAX_LEN = 256;

const RESERVED_FIELDS = new Set([
  'constructor', 'hasownproperty', 'isprototypeof', 'propertyisenumerable',
  'tolocalestring', 'tostring', 'valueof', 'prototype',
]);
const VALID_IDENT_RE = /^[a-z][a-z0-9_]{0,31}$/;
const VALID_USER_ID_RE = /^[a-zA-Z0-9_-]+$/;

// Alea PRNG matching GLOV rand_alea.js (Module 419)
function Mash() {
  this.n = 3228327880;
}
Mash.prototype.mash = function (e) {
  const t = this.n + e;
  let r = 0.02519603282416938 * t;
  const f = r >>> 0;
  r -= f;
  let m = (r * f) >>> 0;
  r = (r * f) - m;
  m = (m + 4294967296 * r) >>> 0;
  this.n = m;
  return 2.3283064365386963e-10 * m;
};
function mashI53(e) {
  let t = 4022871197;
  let v = e;
  while (v) {
    const r = v % 256;
    v = (v - r) / 256;
    t += r;
    let a = 0.02519603282416938 * t;
    const f = a >>> 0;
    a -= f;
    t = (a * f) >>> 0;
    a = (a * f) - t;
    t = (t + 4294967296 * a) >>> 0;
  }
  return 2.3283064365386963e-10 * (t >>> 0);
}
class Alea {
  constructor(seed) {
    this.reseed(seed);
  }
  reseed(e) {
    let seed = e;
    if (seed >= 4294967296) seed = mashI53(seed);
    this.c = 1;
    const t = new Mash();
    this.s0 = 0.3014581324532628 - t.mash(seed);
    if (this.s0 < 0) this.s0 += 1;
    this.s1 = 0.2643220406025648 - t.mash(seed);
    if (this.s1 < 0) this.s1 += 1;
    this.s2 = 0.7516536582261324 - t.mash(seed);
    if (this.s2 < 0) this.s2 += 1;
  }
  step() {
    const e = 2091639 * this.s0 + 2.3283064365386963e-10 * this.c;
    this.s0 = this.s1;
    this.s1 = this.s2;
    this.c = e | 0;
    this.s2 = e - this.c;
    return this.s2;
  }
  random() {
    return this.step();
  }
  range(n) {
    return (this.step() * n) | 0;
  }
}

function toNumber(v) {
  if (typeof v === 'number') return v;
  const n = Number(v);
  if (Number.isFinite(n)) return n;
  return v ? 1 : 0;
}

function validFieldCheck(name) {
  const lower = String(name || '').toLowerCase();
  if (!VALID_IDENT_RE.test(lower)) return `Invalid field name "${lower}"`;
  if (RESERVED_FIELDS.has(lower)) return `Invalid field name "${lower}" (reserved)`;
  return null;
}

function userStateParseBagField(authorId, raw) {
  const m = String(raw || '').toLowerCase().match(/^(?:([\w/]+)\.)?(\w+)$/);
  if (!m) return 'Syntax error: expected [GLOBAL.|AUTHOR.]FIELD';
  let bag = m[1] || 'global';
  const field = m[2];
  if (bag === 'author' || bag === 'a') bag = `u/${authorId || 'system'}`;
  else if (bag === 'global' || bag === 'g') bag = 'g';
  if (bag !== 'g' && !(bag.startsWith('u/') && VALID_USER_ID_RE.test(bag.slice(2)))) {
    return `Invalid bag "${bag}"`;
  }
  const err = validFieldCheck(field);
  if (err) return err;
  return [bag, field];
}

const V0_RENAMES = {
  buffadd: 'buffAdd',
  buffclear: 'buffClear',
  buffset: 'buffSet',
  energyset: 'energySet',
};

const V1_AREA_ADD_ZERO = new Set([
  'areaContainsEntity', 'areaLocalGet', 'areaLocalSet', 'areaStateGet', 'areaStateSet',
]);

function serializedV0toV1(entry) {
  const out = { v: 1, when: entry.when, func: ['block'] };
  for (const stmt of entry.func) {
    if (!Array.isArray(stmt) || !stmt.length || typeof stmt[0] !== 'string') return null;
    const name = V0_RENAMES[stmt[0]] || stmt[0];
    const call = ['call', name];
    for (let i = 1; i < stmt.length; i++) {
      const a = stmt[i];
      call.push(typeof a === 'string' ? `'${a}` : a);
    }
    out.func.push(call);
  }
  return out;
}

function serializedV1toV2(entry) {
  function conv(node) {
    if (!Array.isArray(node)) return null;
    const copy = node.slice();
    if (copy[0] === 'call' && typeof copy[1] === 'string') {
      if (V1_AREA_ADD_ZERO.has(copy[1])) copy.splice(2, 0, 0);
      if (copy[1] === 'openToggleLocal') {
        return ['call', 'propLocalSet', 0, "'open", ['uexp', '!', ['call', 'propLocalGet', 0, "'open"]]];
      }
      if (copy[1] === 'say') copy[1] = 'chatLocal';
    } else if (copy[0] === '=') {
      if (copy[2] === '&&=') copy[2] = '&=';
      else if (copy[2] === '||=') copy[2] = '|=';
    }
    for (let i = 1; i < copy.length; i++) {
      if (Array.isArray(copy[i])) {
        const c = conv(copy[i]);
        if (!c) return null;
        copy[i] = c;
      }
    }
    return copy;
  }
  const fn = conv(entry.func);
  if (!fn) return null;
  return { ...entry, v: 2, func: fn };
}

function serializedV2ToRuntime(node) {
  if (!Array.isArray(node) || !node.length || typeof node[0] !== 'string') return null;
  const type = node[0];
  if (type === 'string' || type === 'identifier' || type === 'number') return null;
  const children = [];
  for (let i = 1; i < node.length; i++) {
    const el = node[i];
    if (typeof el === 'string') {
      if (el[0] === "'") children.push({ type: 'string', value: el.slice(1) });
      else children.push({ type: 'identifier', value: el });
    } else if (typeof el === 'number') {
      children.push({ type: 'number', value: el });
    } else if (Array.isArray(el)) {
      const child = serializedV2ToRuntime(el);
      if (!child) return null;
      children.push(child);
    } else {
      return null;
    }
  }
  return { type, children };
}

function deserializeScripts(serialized) {
  if (!Array.isArray(serialized) || !serialized.length) return null;
  const out = [];
  for (const raw of serialized) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    if (typeof raw.when !== 'string' || !Array.isArray(raw.func)) return null;
    let entry = raw;
    const ver = entry.v || 0;
    if (ver === 0) {
      entry = serializedV0toV1(entry);
      if (!entry) return null;
    }
    if ((entry.v || 0) === 1) {
      entry = serializedV1toV2(entry);
      if (!entry) return null;
    }
    if ((entry.v || 0) !== 2) return null;
    const root = serializedV2ToRuntime(entry.func);
    if (!root) return null;
    if (entry.when === 'comment') {
      out.push({ when: 'comment', root });
      continue;
    }
    if (root.type !== 'block') return null;
    const item = { when: entry.when, root };
    if (entry.when === 'func') {
      item.name = entry.name;
      item.params = Array.isArray(entry.params) ? entry.params : [];
    } else if (entry.when === 'area_ent_collide') {
      item.params = (Array.isArray(entry.params) && entry.params.length) ? entry.params : ['other_ent_id'];
    } else if (entry.when === 'pressure' || entry.when === 'area_in') {
      item.period = entry.per || 0;
    }
    out.push(item);
  }
  return out;
}

function decodeRunScript3(reader) {
  const flags = reader.readInt();
  const isArea = Boolean(flags & TSRUN_FLAG_IS_AREA);
  let chunkId = 0;
  let posIdx = 0;
  if (!isArea) {
    chunkId = reader.readInt();
    posIdx = reader.readInt();
  }
  let areaMcid = 0;
  let areaVolumeId = null;
  if (flags & TSRUN_FLAG_HAS_AREA) {
    areaMcid = reader.readInt();
    areaVolumeId = reader.readAnsiString();
  }
  const taggedAreas = {};
  if (flags & TSRUN_FLAG_HAS_TAGGED_AREAS) {
    while (true) {
      const tag = reader.readAnsiString();
      if (!tag) break;
      const mcid = reader.readInt();
      const volumeId = reader.readAnsiString();
      taggedAreas[tag] = { mcid, volume_id: volumeId };
    }
  }
  let scriptIndices;
  if (flags & TSRUN_FLAG_SCRIPT_IDX) {
    scriptIndices = [reader.readInt()];
  } else if (flags & TSRUN_FLAG_SCRIPT_IDX_LIST) {
    scriptIndices = [];
    let v;
    while ((v = reader.readInt())) {
      scriptIndices.push(v - 1);
    }
  } else {
    scriptIndices = [0];
  }
  const seed = (flags & TSRUN_FLAG_SEED) ? reader.readInt() : 1;
  const time = (flags & TSRUN_FLAG_TIME) ? reader.readInt() : Date.now();
  const propsByTagRange = {};
  if (flags & TSRUN_FLAG_PROPS) {
    while (true) {
      const tagRange = reader.readAnsiString();
      if (!tagRange) break;
      const count = reader.readInt();
      const list = [];
      for (let i = 0; i < count; i++) {
        list.push({ chunk_id: reader.readInt(), pos_idx: reader.readInt() });
      }
      propsByTagRange[tagRange] = list;
    }
  }
  const localValues = {};
  if (flags & TSRUN_FLAG_LOCAL_VALUES) {
    while (true) {
      const ownerKey = reader.readAnsiString();
      if (!ownerKey) break;
      const rec = localValues[ownerKey] = {};
      while (true) {
        const field = reader.readAnsiString();
        if (!field) break;
        const v = reader.readInt();
        if (v === 0) rec[field] = reader.readString();
        else if (v === 247) rec[field] = reader.readFloat();
        else rec[field] = v;
      }
    }
  }
  const params = [];
  if (flags & TSRUN_FLAG_PARAMS) {
    const n = reader.readInt();
    for (let i = 0; i < n; i++) {
      params.push(reader.readJSON());
    }
  }
  const entIds = {};
  if (flags & TSRUN_FLAG_ENTIDS) {
    let curId = 0;
    let delta;
    while ((delta = reader.readInt())) {
      curId += delta;
      const eFlags = reader.readInt();
      let pos = null;
      if (eFlags & TSRUN_ENTRECORD_FLAG_POS) {
        pos = [
          reader.readInt() / TRIGGER_POS_ENCODE_FIXED,
          reader.readInt() / TRIGGER_POS_ENCODE_FIXED,
          reader.readInt() / TRIGGER_POS_ENCODE_FIXED,
        ];
      }
      entIds[curId] = { pos };
    }
  }
  return {
    flags,
    isArea,
    chunkId,
    posIdx,
    areaMcid,
    areaVolumeId,
    taggedAreas,
    scriptIndices,
    seed,
    time,
    propsByTagRange,
    localValues,
    params,
    entIds,
  };
}

const BIN_OPS = {
  '==': (a, b) => (a == b ? 1 : 0),
  '===': (a, b) => (a === b ? 1 : 0),
  '!=': (a, b) => (a != b ? 1 : 0),
  '!==': (a, b) => (a !== b ? 1 : 0),
  '<=': (a, b) => (a <= b ? 1 : 0),
  '>=': (a, b) => (a >= b ? 1 : 0),
  '<': (a, b) => (a < b ? 1 : 0),
  '>': (a, b) => (a > b ? 1 : 0),
  '&&': (a, b) => (a && b),
  '||': (a, b) => (a || b),
  '+': (a, b) => (typeof a === 'string' || typeof b === 'string' ? String(a) + String(b) : a + b),
  '-': (a, b) => toNumber(a) - toNumber(b),
  '*': (a, b) => toNumber(a) * toNumber(b),
  '/': (a, b) => toNumber(a) / toNumber(b),
  '%': (a, b) => toNumber(a) % toNumber(b),
  '&': (a, b) => toNumber(a) & toNumber(b),
  '|': (a, b) => toNumber(a) | toNumber(b),
  '^': (a, b) => toNumber(a) ^ toNumber(b),
};

const UN_OPS = {
  '!': (a) => (a ? 0 : 1),
  '~': (a) => ~toNumber(a),
  '-': (a) => -toNumber(a),
  typeof: (a) => typeof a,
};

const ASSIGN_OPS = {
  '=': (_, b) => b,
  '+=': (a, b) => BIN_OPS['+'](a, b),
  '-=': (a, b) => BIN_OPS['-'](a, b),
  '*=': (a, b) => BIN_OPS['*'](a, b),
  '/=': (a, b) => BIN_OPS['/'](a, b),
  '%=': (a, b) => BIN_OPS['%'](a, b),
  '|=': (a, b) => BIN_OPS['|'](a, b),
  '&=': (a, b) => BIN_OPS['&'](a, b),
  '^=': (a, b) => BIN_OPS['^'](a, b),
};

const MATH_CONSTANTS = {
  E: Math.E,
  LN10: Math.LN10,
  LN2: Math.LN2,
  LOG2E: Math.LOG2E,
  LOG10E: Math.LOG10E,
  PI: Math.PI,
  SQRT1_2: Math.SQRT1_2,
  SQRT2: Math.SQRT2,
};

const MATH_FUNCS_1 = new Set(['abs', 'acos', 'asin', 'atan', 'ceil', 'cos', 'exp', 'floor', 'log', 'round', 'sin', 'sqrt', 'tan']);
const MATH_FUNCS_2 = new Set(['atan2', 'max', 'min', 'pow']);

function volumeContainsPoint(vol, pos) {
  if (!vol || !vol.min || !vol.max || !pos) return false;
  return (
    pos[0] >= vol.min[0] && pos[0] < vol.max[0] &&
    pos[1] >= vol.min[1] && pos[1] < vol.max[1] &&
    pos[2] >= vol.min[2] && pos[2] < vol.max[2]
  );
}

/**
 * Executes a client-submitted `run_script3` TriggerScript request authoritatively
 * against world props, volumes, user script bags, and entities.
 */
function executeRunScript3({
  store,
  worldId,
  session,
  worldEntGen = 1,
  getEntityById,
  reader,
}) {
  const req = decodeRunScript3(reader);
  const uid = session.userId || 'anon';
  const rng = new Alea(req.seed || 1);

  let sourceProp = null;
  let sourceVol = null;
  let rawScripts = null;
  if (req.isArea) {
    sourceVol = req.areaVolumeId ? store.getVolume(worldId, req.areaMcid, req.areaVolumeId) : null;
    if (!sourceVol) return { err: 'ERR_NOT_FOUND' };
    rawScripts = sourceVol.script;
  } else {
    sourceProp = store.getProp(worldId, req.chunkId, req.posIdx);
    if (!sourceProp) return { err: 'ERR_NOT_FOUND' };
    rawScripts = sourceProp.scr;
  }

  const scripts = deserializeScripts(rawScripts);
  if (!scripts) {
    return { err: 'ERR_INVALID_SCRIPT' };
  }

  const transOps = [];
  const userDataUpdates = [];
  const chatEntries = [];
  const entUpdates = [];
  const modifiedEnts = new Map();

  function resolvePropTarget(tag) {
    if (!tag || tag === 'this') {
      return req.isArea ? null : { chunk_id: req.chunkId, pos_idx: req.posIdx };
    }
    const list = req.propsByTagRange[`${tag}:c`];
    return (list && list[0]) || null;
  }

  function resolveVolumeTarget(tag) {
    if (!tag || tag === 'this') {
      if (!req.areaVolumeId) return null;
      return { mcid: req.areaMcid, volume_id: req.areaVolumeId, vol: store.getVolume(worldId, req.areaMcid, req.areaVolumeId) };
    }
    const info = req.taggedAreas[tag];
    if (!info) return null;
    return { mcid: info.mcid, volume_id: info.volume_id, vol: store.getVolume(worldId, info.mcid, info.volume_id) };
  }

  function resolveEntity(entIdStr) {
    if (!entIdStr || typeof entIdStr !== 'string') return null;
    const parts = entIdStr.split(':').map(Number);
    if (parts.length !== 2 || parts[0] !== worldEntGen) return null;
    const eid = parts[1];
    return getEntityById ? getEntityById(eid) : null;
  }

  const authorId = (sourceVol && sourceVol.author_id) || (sourceProp && sourceProp.author_id) || uid;

  function doUserStateGet(field) {
    const parsed = userStateParseBagField(authorId, field);
    if (typeof parsed === 'string') return 0;
    const [bag, key] = parsed;
    const ud = store.getWorldUserData(worldId, uid);
    return (ud && ud.script && ud.script[bag] && ud.script[bag][key]) || 0;
  }

  function doUserStateSet(field, val) {
    const parsed = userStateParseBagField(authorId, field);
    if (typeof parsed === 'string') return;
    const [bag, key] = parsed;
    const norm = val || 0;
    const prev = doUserStateGet(field);
    if (prev === norm) return;
    store.setWorldUserScriptField(worldId, uid, bag, key, norm);
    userDataUpdates.push({
      key: `script.${bag}.${key}`,
      value: norm || undefined,
    });
  }

  function doPropStateSet(chunkId, posIdx, field, val) {
    const lower = String(field || '').toLowerCase();
    if (validFieldCheck(lower)) return;
    const prop = store.getProp(worldId, chunkId, posIdx);
    if (!prop) return;
    const prev = (prop.scs && prop.scs[lower]) || 0;
    const norm = val || 0;
    if (prev === norm) return;
    const pmodOp = store.modifyPropScriptState(worldId, chunkId, posIdx, lower, norm);
    if (pmodOp) transOps.push(pmodOp);
  }

  function doAreaStateSet(target, field, val) {
    const lower = String(field || '').toLowerCase();
    if (validFieldCheck(lower) || !target || !target.vol) return;
    const prev = (target.vol.script_state && target.vol.script_state[lower]) || 0;
    const norm = val || 0;
    if (prev === norm) return;
    const op = store.updateVolumeKey(
      worldId,
      target.mcid,
      target.volume_id,
      `script_state.${lower}`,
      norm || undefined
    );
    if (op) transOps.push(op);
  }

  const builtins = {
    chance: (p) => (rng.random() <= toNumber(p) ? 1 : 0),
    randNum: (r) => rng.random() * toNumber(r),
    randRange: (r) => rng.range(toNumber(r)),
    timeMs: () => req.time,
    timeSeconds: () => Math.floor(req.time / 1000),
    userMyID: () => uid,
    entityMyID: () => (session.entId ? `${worldEntGen}:${session.entId}` : 0),
    entityExistsNearby: (entIdStr) => (resolveEntity(entIdStr) ? 1 : 0),
    entityDisplayName: (entIdStr) => {
      if (entIdStr === 'me') return session.displayName || 'UNKNOWN';
      const ent = resolveEntity(entIdStr);
      if (!ent) return 'UNKNOWN';
      return (ent.data && ent.data.display_name) || ent.data.type_id || 'UNKNOWN';
    },
    entityType: (entIdStr) => {
      const ent = resolveEntity(entIdStr);
      return (ent && ent.data && (ent.data.type_id || ent.data.type)) || 'unknown';
    },
    entityUserID: (entIdStr) => {
      const ent = resolveEntity(entIdStr);
      return (ent && ent.data && ent.data.type_id === 'player') ? (ent.data.user_id || '') : '';
    },
    areaContainsEntity: (tag, entIdStr) => {
      if (!entIdStr || entIdStr === '0') return 0;
      const ent = resolveEntity(entIdStr);
      if (!ent) return 0;
      const rec = req.entIds[ent.id];
      const pos = (rec && rec.pos) || (ent.data && ent.data.pos);
      if (!pos) return 0;
      const target = resolveVolumeTarget(tag);
      if (!target || !target.vol) return 0;
      return volumeContainsPoint(target.vol, pos) ? 1 : 0;
    },
    propLocalGet: (tag, field) => {
      const p = resolvePropTarget(tag);
      if (!p) return 0;
      const pk = `${p.chunk_id},${p.pos_idx}`;
      return (req.localValues[pk] && req.localValues[pk][String(field).toLowerCase()]) || 0;
    },
    propLocalSet: (tag, field, val) => {
      const p = resolvePropTarget(tag);
      if (!p) return 0;
      const pk = `${p.chunk_id},${p.pos_idx}`;
      req.localValues[pk] = req.localValues[pk] || {};
      req.localValues[pk][String(field).toLowerCase()] = val || 0;
      return 0;
    },
    propLocalSetAll: (tag, range, field, val) => {
      const list = req.propsByTagRange[`${tag}:${range}`] || [];
      const lower = String(field).toLowerCase();
      for (const p of list) {
        const pk = `${p.chunk_id},${p.pos_idx}`;
        req.localValues[pk] = req.localValues[pk] || {};
        req.localValues[pk][lower] = val || 0;
      }
      return 0;
    },
    propStateGet: (tag, field) => {
      const t = resolvePropTarget(tag);
      if (!t) return 0;
      const prop = store.getProp(worldId, t.chunk_id, t.pos_idx);
      const lower = String(field || '').toLowerCase();
      return (prop && prop.scs && prop.scs[lower]) || 0;
    },
    propStateSet: (tag, field, val) => {
      const t = resolvePropTarget(tag);
      if (t) doPropStateSet(t.chunk_id, t.pos_idx, field, val);
      return 0;
    },
    propStateAdd: (tag, field, addend) => {
      const cur = toNumber(builtins.propStateGet(tag, field));
      if (addend) builtins.propStateSet(tag, field, cur + toNumber(addend));
      return 0;
    },
    propStateSetAll: (tag, range, field, val) => {
      const list = req.propsByTagRange[`${tag}:${range}`] || [];
      for (const p of list) {
        doPropStateSet(p.chunk_id, p.pos_idx, field, val);
      }
      return 0;
    },
    areaLocalGet: (tag, field) => {
      const t = resolveVolumeTarget(tag);
      if (!t) return 0;
      return (req.localValues[t.volume_id] && req.localValues[t.volume_id][String(field).toLowerCase()]) || 0;
    },
    areaLocalSet: (tag, field, val) => {
      const t = resolveVolumeTarget(tag);
      if (!t) return 0;
      req.localValues[t.volume_id] = req.localValues[t.volume_id] || {};
      req.localValues[t.volume_id][String(field).toLowerCase()] = val || 0;
      return 0;
    },
    areaStateGet: (tag, field) => {
      const t = resolveVolumeTarget(tag);
      const lower = String(field || '').toLowerCase();
      return (t && t.vol && t.vol.script_state && t.vol.script_state[lower]) || 0;
    },
    areaStateSet: (tag, field, val) => {
      const t = resolveVolumeTarget(tag);
      doAreaStateSet(t, field, val);
      return 0;
    },
    userStateGet: (field) => doUserStateGet(field),
    userStateSet: (field, val) => { doUserStateSet(field, val); return 0; },
    userStateAdd: (field, addend) => {
      const cur = toNumber(doUserStateGet(field));
      if (addend) doUserStateSet(field, cur + toNumber(addend));
      return 0;
    },
    entityStateGet: (entIdStr, field) => {
      const lower = String(field || '').toLowerCase();
      const ent = resolveEntity(entIdStr);
      if (!ent || !ent.data) return 0;
      if (ent.data.type_id === 'player' && ent.data.user_id === uid) {
        return doUserStateGet(lower);
      }
      return (ent.data.script_state && ent.data.script_state[lower]) || 0;
    },
    entityStateSet: (entIdStr, field, val) => {
      const lower = String(field || '').toLowerCase();
      if (validFieldCheck(lower)) return 0;
      const ent = resolveEntity(entIdStr);
      if (!ent || !ent.data) return 0;
      if (ent.data.type_id === 'player' && ent.data.user_id === uid) {
        doUserStateSet(lower, val);
        return 0;
      }
      ent.data.script_state = ent.data.script_state || {};
      const norm = val || undefined;
      if (norm === undefined) delete ent.data.script_state[lower];
      else ent.data.script_state[lower] = norm;
      modifiedEnts.set(ent.id, ent);
      return 0;
    },
    chatSay: (...parts) => {
      if (req.isArea) return 0;
      const msg = parts.map((x) => (typeof x === 'number' ? String(x) : String(x || ''))).join(' ').slice(0, CHAT_MAX_LEN).trim();
      if (msg) {
        transOps.push(['pcht', msg, '', 'script', req.chunkId, req.posIdx]);
      }
      return 0;
    },
    chatBroadcast: (...parts) => {
      const msg = parts.map((x) => (typeof x === 'number' ? String(x) : String(x || ''))).join(' ').slice(0, CHAT_MAX_LEN).trim();
      if (msg) {
        chatEntries.push({
          msg,
          id: authorId,
          display_name: 'script',
          style: 'script',
          flags: 0,
          ts: Date.now(),
        });
      }
      return 0;
    },
    // Client-side visual/audio/movement ops (safe no-op on server)
    soundPlay: () => 0,
    soundPlay3D: () => 0,
    chatLocal: () => 0,
    status: () => 0,
    buffAdd: () => 0,
    buffSet: () => 0,
    buffClear: () => 0,
    energySet: () => 0,
    damage: () => 0,
    stun: () => 0,
    velSet: () => 0,
    bounce: () => 0,
    center: () => 0,
    orient: () => 0,
    teleportRelative: () => 0,
    teleportToProp: () => 0,
    waygate: () => 0,
    error: () => 0,
  };

  const funcsByName = Object.create(null);
  for (const s of scripts) {
    if (s.when === 'func' && s.name) {
      funcsByName[s.name] = s;
    }
  }

  for (const scriptIdx of req.scriptIndices) {
    const entry = scripts[scriptIdx];
    if (!entry || !entry.root) continue;

    let stopped = false;
    let opCount = 0;
    let returnVal = 0;
    let scope = Object.create(null);
    if (Array.isArray(entry.params)) {
      for (let i = 0; i < entry.params.length; i++) {
        scope[entry.params[i]] = i < req.params.length ? req.params[i] : 0;
      }
    }

    function walk(depth, node) {
      if (stopped || !node) return undefined;
      switch (node.type) {
        case '//':
          return undefined;
        case 'string':
        case 'number':
          return node.value;
        case 'identifier':
          return scope[node.value] !== undefined ? scope[node.value] : 0;
      }
      if (depth + 1 >= MAX_DEPTH || ++opCount >= MAX_OPS) {
        stopped = true;
        return undefined;
      }
      const ch = node.children || [];
      switch (node.type) {
        case 'block': {
          for (let i = 0; i < ch.length; i++) {
            walk(depth + 1, ch[i]);
            if (stopped) return undefined;
          }
          return undefined;
        }
        case 'return': {
          returnVal = ch.length ? walk(depth + 1, ch[0]) : 0;
          stopped = true;
          return undefined;
        }
        case 'if': {
          const cond = walk(depth + 1, ch[0]);
          if (stopped) return undefined;
          if (cond) return walk(depth + 1, ch[1]);
          if (ch.length === 3) return walk(depth + 1, ch[2]);
          return 0;
        }
        case 'bexp': {
          const opName = ch[0].value;
          const fn = BIN_OPS[opName];
          if (!fn) return 0;
          const lhs = walk(depth + 1, ch[1]);
          if (stopped) return undefined;
          if (opName === '&&' && !lhs) return lhs;
          if (opName === '||' && lhs) return lhs;
          const rhs = walk(depth + 1, ch[2]);
          if (stopped) return undefined;
          return fn(lhs, rhs);
        }
        case 'uexp': {
          const fn = UN_OPS[ch[0].value];
          if (!fn) return 0;
          const val = walk(depth + 1, ch[1]);
          if (stopped) return undefined;
          return fn(val);
        }
        case 'memb': {
          const objName = ch[0].value;
          const propName = String(walk(depth + 1, ch[1]));
          if (objName === 'Math') {
            if (propName in MATH_CONSTANTS) return MATH_CONSTANTS[propName];
            if (propName === 'random') return { __math: 'random' };
            if (MATH_FUNCS_1.has(propName) || MATH_FUNCS_2.has(propName)) return { __math: propName };
          }
          return 0;
        }
        case 'call': {
          const target = ch[0];
          const args = [];
          for (let i = 1; i < ch.length; i++) {
            args.push(walk(depth + 1, ch[i]));
            if (stopped) return undefined;
          }
          if (target.type === 'identifier') {
            const fnName = target.value;
            if (Object.prototype.hasOwnProperty.call(builtins, fnName)) {
              return builtins[fnName](...args);
            }
            const userFn = funcsByName[fnName];
            if (userFn) {
              const prevScope = scope;
              const prevStopped = stopped;
              scope = Object.create(null);
              const fParams = userFn.params || [];
              for (let i = 0; i < fParams.length; i++) {
                scope[fParams[i]] = i < args.length ? args[i] : 0;
              }
              returnVal = 0;
              walk(depth + 1, userFn.root);
              const res = returnVal;
              scope = prevScope;
              stopped = prevStopped;
              return res;
            }
            return 0;
          }
          const fnObj = walk(depth + 1, target);
          if (stopped) return undefined;
          if (fnObj && fnObj.__math) {
            if (fnObj.__math === 'random') return rng.random();
            return Math[fnObj.__math](...args.map(toNumber));
          }
          return 0;
        }
        case 'var': {
          const name = ch[0].value;
          if (scope[name] === undefined) scope[name] = 0;
          return undefined;
        }
        case 'var=': {
          const name = ch[0].value;
          const val = walk(depth + 1, ch[1]);
          if (stopped) return undefined;
          scope[name] = val;
          return undefined;
        }
        case '=': {
          const name = ch[0].value;
          const opName = ch[1].value;
          const fn = ASSIGN_OPS[opName];
          const val = walk(depth + 1, ch[2]);
          if (stopped || !fn) return undefined;
          let res = fn(scope[name], val);
          if (typeof res === 'string' && res.length > TRIGGERSCRIPT_STR_MAX_LEN) {
            res = res.slice(0, TRIGGERSCRIPT_STR_MAX_LEN);
          } else if (typeof res === 'number' && !Number.isFinite(res)) {
            res = 0;
          }
          scope[name] = res;
          return res;
        }
        default:
          return undefined;
      }
    }

    walk(0, entry.root);
  }

  for (const ent of modifiedEnts.values()) {
    entUpdates.push({
      entId: ent.id,
      fields: { script_state: ent.data.script_state },
      isPersistentMob: ent.isPersistentMob,
    });
  }

  return {
    err: null,
    transOps,
    userDataUpdates,
    chatEntries,
    entUpdates,
  };
}

module.exports = {
  decodeRunScript3,
  deserializeScripts,
  executeRunScript3,
};
