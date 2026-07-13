class p {
  __destroy_into_raw() {
    const e = this.__wbg_ptr;
    return this.__wbg_ptr = 0, h.unregister(this), e;
  }
  free() {
    const e = this.__destroy_into_raw();
    n.__wbg_cell_free(e, 0);
  }
}
Symbol.dispose && (p.prototype[Symbol.dispose] = p.prototype.free);
const O = Object.freeze({ Empty: 0, 0: "Empty", Wall: 1, 1: "Wall", Sand: 2, 2: "Sand", Water: 3, 3: "Water", Stone: 13, 13: "Stone", Ice: 9, 9: "Ice", Gas: 4, 4: "Gas", Cloner: 5, 5: "Cloner", Mite: 15, 15: "Mite", Wood: 7, 7: "Wood", Plant: 11, 11: "Plant", Fungus: 18, 18: "Fungus", Seed: 19, 19: "Seed", Fire: 6, 6: "Fire", Lava: 8, 8: "Lava", Acid: 12, 12: "Acid", Dust: 14, 14: "Dust", Oil: 16, 16: "Oil", Rocket: 17, 17: "Rocket" });
class a {
  static __wrap(e) {
    const r = Object.create(a.prototype);
    return r.__wbg_ptr = e, l.register(r, r.__wbg_ptr, r), r;
  }
  __destroy_into_raw() {
    const e = this.__wbg_ptr;
    return this.__wbg_ptr = 0, l.unregister(this), e;
  }
  free() {
    const e = this.__destroy_into_raw();
    n.__wbg_universe_free(e, 0);
  }
  burns() {
    return n.universe_burns(this.__wbg_ptr) >>> 0;
  }
  cells() {
    return n.universe_cells(this.__wbg_ptr) >>> 0;
  }
  clear_region(e, r, i, s) {
    n.universe_clear_region(this.__wbg_ptr, e, r, i, s);
  }
  copy_region(e, r, i, s) {
    const _ = n.universe_copy_region(this.__wbg_ptr, e, r, i, s);
    var y = m(_[0], _[1]).slice();
    return n.__wbindgen_free(_[0], _[1] * 1, 1), y;
  }
  flood_fill(e, r, i) {
    n.universe_flood_fill(this.__wbg_ptr, e, r, i);
  }
  flush_undos() {
    n.universe_flush_undos(this.__wbg_ptr);
  }
  height() {
    return n.universe_height(this.__wbg_ptr);
  }
  static new(e, r) {
    const i = n.universe_new(e, r);
    return a.__wrap(i);
  }
  paint(e, r, i, s) {
    n.universe_paint(this.__wbg_ptr, e, r, i, s);
  }
  paste_region(e, r, i) {
    const s = A(i, n.__wbindgen_malloc), _ = w;
    n.universe_paste_region(this.__wbg_ptr, e, r, s, _);
  }
  pop_undo() {
    n.universe_pop_undo(this.__wbg_ptr);
  }
  push_undo() {
    n.universe_push_undo(this.__wbg_ptr);
  }
  reset() {
    n.universe_reset(this.__wbg_ptr);
  }
  set_open_boundaries(e) {
    n.universe_set_open_boundaries(this.__wbg_ptr, e);
  }
  tick() {
    n.universe_tick(this.__wbg_ptr);
  }
  width() {
    return n.universe_width(this.__wbg_ptr);
  }
  winds() {
    return n.universe_winds(this.__wbg_ptr) >>> 0;
  }
}
Symbol.dispose && (a.prototype[Symbol.dispose] = a.prototype.free);
class b {
  __destroy_into_raw() {
    const e = this.__wbg_ptr;
    return this.__wbg_ptr = 0, v.unregister(this), e;
  }
  free() {
    const e = this.__destroy_into_raw();
    n.__wbg_wind_free(e, 0);
  }
}
Symbol.dispose && (b.prototype[Symbol.dispose] = b.prototype.free);
function g() {
  return { __proto__: null, "./sandtable_bg.js": { __proto__: null, __wbg___wbindgen_throw_344f42d3211c4765: function(e, r) {
    throw new Error(W(e, r));
  }, __wbg_random_039a7d5d06e0d333: function() {
    return Math.random();
  }, __wbindgen_init_externref_table: function() {
    const e = n.__wbindgen_externrefs, r = e.grow(4);
    e.set(0, void 0), e.set(r + 0, void 0), e.set(r + 1, null), e.set(r + 2, true), e.set(r + 3, false);
  } } };
}
const h = typeof FinalizationRegistry > "u" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((t) => n.__wbg_cell_free(t, 1)), l = typeof FinalizationRegistry > "u" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((t) => n.__wbg_universe_free(t, 1)), v = typeof FinalizationRegistry > "u" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((t) => n.__wbg_wind_free(t, 1));
function m(t, e) {
  return t = t >>> 0, f().subarray(t / 1, t / 1 + e);
}
function W(t, e) {
  return R(t >>> 0, e);
}
let o = null;
function f() {
  return (o === null || o.byteLength === 0) && (o = new Uint8Array(n.memory.buffer)), o;
}
function A(t, e) {
  const r = e(t.length * 1, 1) >>> 0;
  return f().set(t, r / 1), w = t.length, r;
}
let c = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
c.decode();
const S = 2146435072;
let u = 0;
function R(t, e) {
  return u += e, u >= S && (c = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true }), c.decode(), u = e), c.decode(f().subarray(t, t + e));
}
let w = 0, n;
function d(t, e) {
  return n = t.exports, o = null, n.__wbindgen_start(), n;
}
async function F(t, e) {
  if (typeof Response == "function" && t instanceof Response) {
    if (typeof WebAssembly.instantiateStreaming == "function") try {
      return await WebAssembly.instantiateStreaming(t, e);
    } catch (s) {
      if (t.ok && r(t.type) && t.headers.get("Content-Type") !== "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", s);
      else throw s;
    }
    const i = await t.arrayBuffer();
    return await WebAssembly.instantiate(i, e);
  } else {
    const i = await WebAssembly.instantiate(t, e);
    return i instanceof WebAssembly.Instance ? { instance: i, module: t } : i;
  }
  function r(i) {
    switch (i) {
      case "basic":
      case "cors":
      case "default":
        return true;
    }
    return false;
  }
}
function M(t) {
  if (n !== void 0) return n;
  t !== void 0 && (Object.getPrototypeOf(t) === Object.prototype ? { module: t } = t : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
  const e = g();
  t instanceof WebAssembly.Module || (t = new WebAssembly.Module(t));
  const r = new WebAssembly.Instance(t, e);
  return d(r);
}
async function z(t) {
  if (n !== void 0) return n;
  t !== void 0 && (Object.getPrototypeOf(t) === Object.prototype ? { module_or_path: t } = t : console.warn("using deprecated parameters for the initialization function; pass a single object instead")), t === void 0 && (t = new URL("" + new URL("sandtable_bg-C31FAo-n.wasm", import.meta.url).href, import.meta.url));
  const e = g();
  (typeof t == "string" || typeof Request == "function" && t instanceof Request || typeof URL == "function" && t instanceof URL) && (t = fetch(t));
  const { instance: r, module: i } = await F(await t, e);
  return d(r);
}
export {
  p as Cell,
  O as Species,
  a as Universe,
  b as Wind,
  z as default,
  M as initSync
};
