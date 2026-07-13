function qs(ir) {
  return ir && ir.__esModule && Object.prototype.hasOwnProperty.call(ir, "default") ? ir.default : ir;
}
var $t = { exports: {} }, Qs = $t.exports, cf;
function Ks() {
  return cf || (cf = 1, (function(ir, Wr) {
    (function(Re, ye) {
      ir.exports = ye();
    })(Qs, (function() {
      var Re = function(e) {
        return e instanceof Uint8Array || e instanceof Uint16Array || e instanceof Uint32Array || e instanceof Int8Array || e instanceof Int16Array || e instanceof Int32Array || e instanceof Float32Array || e instanceof Float64Array || e instanceof Uint8ClampedArray;
      }, ye = function(e, t) {
        for (var u = Object.keys(t), x = 0; x < u.length; ++x) e[u[x]] = t[u[x]];
        return e;
      }, Ye = `
`;
      function Gr(e) {
        return typeof atob < "u" ? atob(e) : "base64:" + e;
      }
      function je(e) {
        var t = new Error("(regl) " + e);
        throw console.error(t), t;
      }
      function Ee(e, t) {
        e || je(t);
      }
      function Ke(e) {
        return e ? ": " + e : "";
      }
      function Wt(e, t, u) {
        e in t || je("unknown parameter (" + e + ")" + Ke(u) + ". possible values: " + Object.keys(t).join());
      }
      function Kn(e, t) {
        Re(e) || je("invalid parameter type" + Ke(t) + ". must be a typed array");
      }
      function Yt(e, t) {
        switch (t) {
          case "number":
            return typeof e == "number";
          case "object":
            return typeof e == "object";
          case "string":
            return typeof e == "string";
          case "boolean":
            return typeof e == "boolean";
          case "function":
            return typeof e == "function";
          case "undefined":
            return typeof e > "u";
          case "symbol":
            return typeof e == "symbol";
        }
      }
      function Yr(e, t, u) {
        Yt(e, t) || je("invalid parameter type" + Ke(u) + ". expected " + t + ", got " + typeof e);
      }
      function qt(e, t) {
        e >= 0 && (e | 0) === e || je("invalid parameter type, (" + e + ")" + Ke(t) + ". must be a nonnegative integer");
      }
      function Qt(e, t, u) {
        t.indexOf(e) < 0 && je("invalid value" + Ke(u) + ". must be one of: " + t);
      }
      var Zn = ["gl", "canvas", "container", "attributes", "pixelRatio", "extensions", "optionalExtensions", "profile", "onDone"];
      function lf(e) {
        Object.keys(e).forEach(function(t) {
          Zn.indexOf(t) < 0 && je('invalid regl constructor argument "' + t + '". must be one of ' + Zn);
        });
      }
      function Cr(e, t) {
        for (e = e + ""; e.length < t; ) e = " " + e;
        return e;
      }
      function Kt() {
        this.name = "unknown", this.lines = [], this.index = {}, this.hasErrors = false;
      }
      function Jn(e, t) {
        this.number = e, this.line = t, this.errors = [];
      }
      function ea(e, t, u) {
        this.file = e, this.line = t, this.message = u;
      }
      function br() {
        var e = new Error(), t = (e.stack || e).toString(), u = /compileProcedure.*\n\s*at.*\((.*)\)/.exec(t);
        if (u) return u[1];
        var x = /compileProcedure.*\n\s*at\s+(.*)(\n|$)/.exec(t);
        return x ? x[1] : "unknown";
      }
      function ra() {
        var e = new Error(), t = (e.stack || e).toString(), u = /at REGLCommand.*\n\s+at.*\((.*)\)/.exec(t);
        if (u) return u[1];
        var x = /at REGLCommand.*\n\s+at\s+(.*)\n/.exec(t);
        return x ? x[1] : "unknown";
      }
      function Zt(e, t) {
        var u = e.split(`
`), x = 1, w = 0, E = { unknown: new Kt(), 0: new Kt() };
        E.unknown.name = E[0].name = t || br(), E.unknown.lines.push(new Jn(0, ""));
        for (var g = 0; g < u.length; ++g) {
          var C = u[g], G = /^\s*#\s*(\w+)\s+(.+)\s*$/.exec(C);
          if (G) switch (G[1]) {
            case "line":
              var I = /(\d+)(\s+\d+)?/.exec(G[2]);
              I && (x = I[1] | 0, I[2] && (w = I[2] | 0, w in E || (E[w] = new Kt())));
              break;
            case "define":
              var k = /SHADER_NAME(_B64)?\s+(.*)$/.exec(G[2]);
              k && (E[w].name = k[1] ? Gr(k[2]) : k[2]);
              break;
          }
          E[w].lines.push(new Jn(x++, C));
        }
        return Object.keys(E).forEach(function(P) {
          var z = E[P];
          z.lines.forEach(function(F) {
            z.index[F.number] = F;
          });
        }), E;
      }
      function df(e) {
        var t = [];
        return e.split(`
`).forEach(function(u) {
          if (!(u.length < 5)) {
            var x = /^ERROR:\s+(\d+):(\d+):\s*(.*)$/.exec(u);
            x ? t.push(new ea(x[1] | 0, x[2] | 0, x[3].trim())) : u.length > 0 && t.push(new ea("unknown", 0, u));
          }
        }), t;
      }
      function mf(e, t) {
        t.forEach(function(u) {
          var x = e[u.file];
          if (x) {
            var w = x.index[u.line];
            if (w) {
              w.errors.push(u), x.hasErrors = true;
              return;
            }
          }
          e.unknown.hasErrors = true, e.unknown.lines[0].errors.push(u);
        });
      }
      function vf(e, t, u, x, w) {
        if (!e.getShaderParameter(t, e.COMPILE_STATUS)) {
          var E = e.getShaderInfoLog(t), g = x === e.FRAGMENT_SHADER ? "fragment" : "vertex";
          na(u, "string", g + " shader source must be a string", w);
          var C = Zt(u, w), G = df(E);
          mf(C, G), Object.keys(C).forEach(function(I) {
            var k = C[I];
            if (!k.hasErrors) return;
            var P = [""], z = [""];
            function F(B, h) {
              P.push(B), z.push(h || "");
            }
            F("file number " + I + ": " + k.name + `
`, "color:red;text-decoration:underline;font-weight:bold"), k.lines.forEach(function(B) {
              if (B.errors.length > 0) {
                F(Cr(B.number, 4) + "|  ", "background-color:yellow; font-weight:bold"), F(B.line + Ye, "color:red; background-color:yellow; font-weight:bold");
                var h = 0;
                B.errors.forEach(function(T) {
                  var N = T.message, K = /^\s*'(.*)'\s*:\s*(.*)$/.exec(N);
                  if (K) {
                    var O = K[1];
                    switch (N = K[2], O) {
                      case "assign":
                        O = "=";
                        break;
                    }
                    h = Math.max(B.line.indexOf(O, h), 0);
                  } else h = 0;
                  F(Cr("| ", 6)), F(Cr("^^^", h + 3) + Ye, "font-weight:bold"), F(Cr("| ", 6)), F(N + Ye, "font-weight:bold");
                }), F(Cr("| ", 6) + Ye);
              } else F(Cr(B.number, 4) + "|  "), F(B.line + Ye, "color:red");
            }), typeof document < "u" && !window.chrome ? (z[0] = P.join("%c"), console.log.apply(console, z)) : console.log(P.join(""));
          }), Ee.raise("Error compiling " + g + " shader, " + C[0].name);
        }
      }
      function hf(e, t, u, x, w) {
        if (!e.getProgramParameter(t, e.LINK_STATUS)) {
          var E = e.getProgramInfoLog(t), g = Zt(u, w), C = Zt(x, w), G = 'Error linking program with vertex shader, "' + C[0].name + '", and fragment shader "' + g[0].name + '"';
          typeof document < "u" ? console.log("%c" + G + Ye + "%c" + E, "color:red;text-decoration:underline;font-weight:bold", "color:red") : console.log(G + Ye + E), Ee.raise(G);
        }
      }
      function ta(e) {
        e._commandRef = br();
      }
      function pf(e, t, u, x) {
        ta(e);
        function w(G) {
          return G ? x.id(G) : 0;
        }
        e._fragId = w(e.static.frag), e._vertId = w(e.static.vert);
        function E(G, I) {
          Object.keys(I).forEach(function(k) {
            G[x.id(k)] = true;
          });
        }
        var g = e._uniformSet = {};
        E(g, t.static), E(g, t.dynamic);
        var C = e._attributeSet = {};
        E(C, u.static), E(C, u.dynamic), e._hasCount = "count" in e.static || "count" in e.dynamic || "elements" in e.static || "elements" in e.dynamic;
      }
      function mt(e, t) {
        var u = ra();
        je(e + " in command " + (t || br()) + (u === "unknown" ? "" : " called from " + u));
      }
      function bf(e, t, u) {
        e || mt(t, u || br());
      }
      function _f(e, t, u, x) {
        e in t || mt("unknown parameter (" + e + ")" + Ke(u) + ". possible values: " + Object.keys(t).join(), x || br());
      }
      function na(e, t, u, x) {
        Yt(e, t) || mt("invalid parameter type" + Ke(u) + ". expected " + t + ", got " + typeof e, x || br());
      }
      function yf(e) {
        e();
      }
      function Ef(e, t, u) {
        e.texture ? Qt(e.texture._texture.internalformat, t, "unsupported texture format for attachment") : Qt(e.renderbuffer._renderbuffer.format, u, "unsupported renderbuffer format for attachment");
      }
      var vt = 33071, aa = 9728, xf = 9984, Af = 9985, Tf = 9986, gf = 9987, Sf = 5120, wf = 5121, Lf = 5122, Rf = 5123, Of = 5124, Gf = 5125, ia = 5126, fa = 32819, oa = 32820, ua = 33635, sa = 34042, Cf = 36193, He = {};
      He[Sf] = He[wf] = 1, He[Lf] = He[Rf] = He[Cf] = He[ua] = He[fa] = He[oa] = 2, He[Of] = He[Gf] = He[ia] = He[sa] = 4;
      function ca(e, t) {
        return e === oa || e === fa || e === ua ? 2 : e === sa ? 4 : He[e] * t;
      }
      function ht(e) {
        return !(e & e - 1) && !!e;
      }
      function Ff(e, t, u) {
        var x, w = t.width, E = t.height, g = t.channels;
        Ee(w > 0 && w <= u.maxTextureSize && E > 0 && E <= u.maxTextureSize, "invalid texture shape"), (e.wrapS !== vt || e.wrapT !== vt) && Ee(ht(w) && ht(E), "incompatible wrap mode for texture, both width and height must be power of 2"), t.mipmask === 1 ? w !== 1 && E !== 1 && Ee(e.minFilter !== xf && e.minFilter !== Tf && e.minFilter !== Af && e.minFilter !== gf, "min filter requires mipmap") : (Ee(ht(w) && ht(E), "texture must be a square power of 2 to support mipmapping"), Ee(t.mipmask === (w << 1) - 1, "missing or incomplete mipmap data")), t.type === ia && (u.extensions.indexOf("oes_texture_float_linear") < 0 && Ee(e.minFilter === aa && e.magFilter === aa, "filter not supported, must enable oes_texture_float_linear"), Ee(!e.genMipmaps, "mipmap generation not supported with float textures"));
        var C = t.images;
        for (x = 0; x < 16; ++x) if (C[x]) {
          var G = w >> x, I = E >> x;
          Ee(t.mipmask & 1 << x, "missing mipmap data");
          var k = C[x];
          if (Ee(k.width === G && k.height === I, "invalid shape for mip images"), Ee(k.format === t.format && k.internalformat === t.internalformat && k.type === t.type, "incompatible type for mip image"), !k.compressed) if (k.data) {
            var P = Math.ceil(ca(k.type, g) * G / k.unpackAlignment) * k.unpackAlignment;
            Ee(k.data.byteLength === P * I, "invalid data for image, buffer size is inconsistent with image format");
          } else k.element || k.copy;
        } else e.genMipmaps || Ee((t.mipmask & 1 << x) === 0, "extra mipmap data");
        t.compressed && Ee(!e.genMipmaps, "mipmap generation for compressed images not supported");
      }
      function Df(e, t, u, x) {
        var w = e.width, E = e.height, g = e.channels;
        Ee(w > 0 && w <= x.maxTextureSize && E > 0 && E <= x.maxTextureSize, "invalid texture shape"), Ee(w === E, "cube map must be square"), Ee(t.wrapS === vt && t.wrapT === vt, "wrap mode not supported by cube map");
        for (var C = 0; C < u.length; ++C) {
          var G = u[C];
          Ee(G.width === w && G.height === E, "inconsistent cube map face shape"), t.genMipmaps && (Ee(!G.compressed, "can not generate mipmap for compressed textures"), Ee(G.mipmask === 1, "can not specify mipmaps and generate mipmaps"));
          for (var I = G.images, k = 0; k < 16; ++k) {
            var P = I[k];
            if (P) {
              var z = w >> k, F = E >> k;
              Ee(G.mipmask & 1 << k, "missing mipmap data"), Ee(P.width === z && P.height === F, "invalid shape for mip images"), Ee(P.format === e.format && P.internalformat === e.internalformat && P.type === e.type, "incompatible type for mip image"), P.compressed || (P.data ? Ee(P.data.byteLength === z * F * Math.max(ca(P.type, g), P.unpackAlignment), "invalid data for image, buffer size is inconsistent with image format") : P.element || P.copy);
            }
          }
        }
      }
      var a = ye(Ee, { optional: yf, raise: je, commandRaise: mt, command: bf, parameter: Wt, commandParameter: _f, constructor: lf, type: Yr, commandType: na, isTypedArray: Kn, nni: qt, oneOf: Qt, shaderError: vf, linkError: hf, callSite: ra, saveCommandRef: ta, saveDrawInfo: pf, framebufferFormat: Ef, guessCommand: br, texture2D: Ff, textureCube: Df }), Nf = 0, Bf = 0, If = 5, Pf = 6;
      function _r(e, t) {
        this.id = Nf++, this.type = e, this.data = t;
      }
      function la(e) {
        return e.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      }
      function qr(e) {
        if (e.length === 0) return [];
        var t = e.charAt(0), u = e.charAt(e.length - 1);
        if (e.length > 1 && t === u && (t === '"' || t === "'")) return ['"' + la(e.substr(1, e.length - 2)) + '"'];
        var x = /\[(false|true|null|\d+|'[^']*'|"[^"]*")\]/.exec(e);
        if (x) return qr(e.substr(0, x.index)).concat(qr(x[1])).concat(qr(e.substr(x.index + x[0].length)));
        var w = e.split(".");
        if (w.length === 1) return ['"' + la(e) + '"'];
        for (var E = [], g = 0; g < w.length; ++g) E = E.concat(qr(w[g]));
        return E;
      }
      function da(e) {
        return "[" + qr(e).join("][") + "]";
      }
      function kf(e, t) {
        return new _r(e, da(t + ""));
      }
      function Mf(e) {
        return typeof e == "function" && !e._reglType || e instanceof _r;
      }
      function ma(e, t) {
        if (typeof e == "function") return new _r(Bf, e);
        if (typeof e == "number" || typeof e == "boolean") return new _r(If, e);
        if (Array.isArray(e)) return new _r(Pf, e.map(function(u, x) {
          return ma(u, t + "[" + x + "]");
        }));
        if (e instanceof _r) return e;
        a(false, "invalid option type in uniform " + t);
      }
      var Xe = { DynamicVariable: _r, define: kf, isDynamic: Mf, unbox: ma, accessor: da }, Jt = { next: typeof requestAnimationFrame == "function" ? function(e) {
        return requestAnimationFrame(e);
      } : function(e) {
        return setTimeout(e, 16);
      }, cancel: typeof cancelAnimationFrame == "function" ? function(e) {
        return cancelAnimationFrame(e);
      } : clearTimeout }, va = typeof performance < "u" && performance.now ? function() {
        return performance.now();
      } : function() {
        return +/* @__PURE__ */ new Date();
      };
      function Uf() {
        var e = { "": 0 }, t = [""];
        return { id: function(u) {
          var x = e[u];
          return x || (x = e[u] = t.length, t.push(u), x);
        }, str: function(u) {
          return t[u];
        } };
      }
      function Vf(e, t, u) {
        var x = document.createElement("canvas");
        ye(x.style, { border: 0, margin: 0, padding: 0, top: 0, left: 0, width: "100%", height: "100%" }), e.appendChild(x), e === document.body && (x.style.position = "absolute", ye(e.style, { margin: 0, padding: 0 }));
        function w() {
          var C = window.innerWidth, G = window.innerHeight;
          if (e !== document.body) {
            var I = x.getBoundingClientRect();
            C = I.right - I.left, G = I.bottom - I.top;
          }
          x.width = u * C, x.height = u * G;
        }
        var E;
        e !== document.body && typeof ResizeObserver == "function" ? (E = new ResizeObserver(function() {
          setTimeout(w);
        }), E.observe(e)) : window.addEventListener("resize", w, false);
        function g() {
          E ? E.disconnect() : window.removeEventListener("resize", w), e.removeChild(x);
        }
        return w(), { canvas: x, onDestroy: g };
      }
      function zf(e, t) {
        function u(x) {
          try {
            return e.getContext(x, t);
          } catch {
            return null;
          }
        }
        return u("webgl") || u("experimental-webgl") || u("webgl-experimental");
      }
      function jf(e) {
        return typeof e.nodeName == "string" && typeof e.appendChild == "function" && typeof e.getBoundingClientRect == "function";
      }
      function Hf(e) {
        return typeof e.drawArrays == "function" || typeof e.drawElements == "function";
      }
      function ha(e) {
        return typeof e == "string" ? e.split() : (a(Array.isArray(e), "invalid extension array"), e);
      }
      function pa(e) {
        return typeof e == "string" ? (a(typeof document < "u", "not supported outside of DOM"), document.querySelector(e)) : e;
      }
      function Xf(e) {
        var t = e || {}, u, x, w, E, g = {}, C = [], G = [], I = typeof window > "u" ? 1 : window.devicePixelRatio, k = false, P = function(B) {
          B && a.raise(B);
        }, z = function() {
        };
        if (typeof t == "string" ? (a(typeof document < "u", "selector queries only supported in DOM environments"), u = document.querySelector(t), a(u, "invalid query string for element")) : typeof t == "object" ? jf(t) ? u = t : Hf(t) ? (E = t, w = E.canvas) : (a.constructor(t), "gl" in t ? E = t.gl : "canvas" in t ? w = pa(t.canvas) : "container" in t && (x = pa(t.container)), "attributes" in t && (g = t.attributes, a.type(g, "object", "invalid context attributes")), "extensions" in t && (C = ha(t.extensions)), "optionalExtensions" in t && (G = ha(t.optionalExtensions)), "onDone" in t && (a.type(t.onDone, "function", "invalid or missing onDone callback"), P = t.onDone), "profile" in t && (k = !!t.profile), "pixelRatio" in t && (I = +t.pixelRatio, a(I > 0, "invalid pixel ratio"))) : a.raise("invalid arguments to regl"), u && (u.nodeName.toLowerCase() === "canvas" ? w = u : x = u), !E) {
          if (!w) {
            a(typeof document < "u", "must manually specify webgl context outside of DOM environments");
            var F = Vf(x || document.body, P, I);
            if (!F) return null;
            w = F.canvas, z = F.onDestroy;
          }
          g.premultipliedAlpha === void 0 && (g.premultipliedAlpha = true), E = zf(w, g);
        }
        return E ? { gl: E, canvas: w, container: x, extensions: C, optionalExtensions: G, pixelRatio: I, profile: k, onDone: P, onDestroy: z } : (z(), P("webgl not supported, try upgrading your browser or graphics drivers http://get.webgl.org"), null);
      }
      function $f(e, t) {
        var u = {};
        function x(g) {
          a.type(g, "string", "extension name must be string");
          var C = g.toLowerCase(), G;
          try {
            G = u[C] = e.getExtension(C);
          } catch {
          }
          return !!G;
        }
        for (var w = 0; w < t.extensions.length; ++w) {
          var E = t.extensions[w];
          if (!x(E)) return t.onDestroy(), t.onDone('"' + E + '" extension is not supported by the current WebGL context, try upgrading your system or a different browser'), null;
        }
        return t.optionalExtensions.forEach(x), { extensions: u, restore: function() {
          Object.keys(u).forEach(function(g) {
            if (u[g] && !x(g)) throw new Error("(regl): error restoring extension " + g);
          });
        } };
      }
      function $e(e, t) {
        for (var u = Array(e), x = 0; x < e; ++x) u[x] = t(x);
        return u;
      }
      var Wf = 5120, Yf = 5121, qf = 5122, Qf = 5123, Kf = 5124, Zf = 5125, Jf = 5126;
      function eo(e) {
        for (var t = 16; t <= 1 << 28; t *= 16) if (e <= t) return t;
        return 0;
      }
      function ba(e) {
        var t, u;
        return t = (e > 65535) << 4, e >>>= t, u = (e > 255) << 3, e >>>= u, t |= u, u = (e > 15) << 2, e >>>= u, t |= u, u = (e > 3) << 1, e >>>= u, t |= u, t | e >> 1;
      }
      function _a() {
        var e = $e(8, function() {
          return [];
        });
        function t(E) {
          var g = eo(E), C = e[ba(g) >> 2];
          return C.length > 0 ? C.pop() : new ArrayBuffer(g);
        }
        function u(E) {
          e[ba(E.byteLength) >> 2].push(E);
        }
        function x(E, g) {
          var C = null;
          switch (E) {
            case Wf:
              C = new Int8Array(t(g), 0, g);
              break;
            case Yf:
              C = new Uint8Array(t(g), 0, g);
              break;
            case qf:
              C = new Int16Array(t(2 * g), 0, g);
              break;
            case Qf:
              C = new Uint16Array(t(2 * g), 0, g);
              break;
            case Kf:
              C = new Int32Array(t(4 * g), 0, g);
              break;
            case Zf:
              C = new Uint32Array(t(4 * g), 0, g);
              break;
            case Jf:
              C = new Float32Array(t(4 * g), 0, g);
              break;
            default:
              return null;
          }
          return C.length !== g ? C.subarray(0, g) : C;
        }
        function w(E) {
          u(E.buffer);
        }
        return { alloc: t, free: u, allocType: x, freeType: w };
      }
      var Oe = _a();
      Oe.zero = _a();
      var ro = 3408, to = 3410, no = 3411, ao = 3412, io = 3413, fo = 3414, oo = 3415, uo = 33901, so = 33902, co = 3379, lo = 3386, mo = 34921, vo = 36347, ho = 36348, po = 35661, bo = 35660, _o = 34930, yo = 36349, Eo = 34076, xo = 34024, Ao = 7936, To = 7937, go = 7938, So = 35724, wo = 34047, Lo = 36063, Ro = 34852, pt = 3553, ya = 34067, Oo = 34069, Go = 33984, Qr = 6408, en = 5126, Ea = 5121, rn = 36160, Co = 36053, Fo = 36064, Do = 16384, No = function(e, t) {
        var u = 1;
        t.ext_texture_filter_anisotropic && (u = e.getParameter(wo));
        var x = 1, w = 1;
        t.webgl_draw_buffers && (x = e.getParameter(Ro), w = e.getParameter(Lo));
        var E = !!t.oes_texture_float;
        if (E) {
          var g = e.createTexture();
          e.bindTexture(pt, g), e.texImage2D(pt, 0, Qr, 1, 1, 0, Qr, en, null);
          var C = e.createFramebuffer();
          if (e.bindFramebuffer(rn, C), e.framebufferTexture2D(rn, Fo, pt, g, 0), e.bindTexture(pt, null), e.checkFramebufferStatus(rn) !== Co) E = false;
          else {
            e.viewport(0, 0, 1, 1), e.clearColor(1, 0, 0, 1), e.clear(Do);
            var G = Oe.allocType(en, 4);
            e.readPixels(0, 0, 1, 1, Qr, en, G), e.getError() ? E = false : (e.deleteFramebuffer(C), e.deleteTexture(g), E = G[0] === 1), Oe.freeType(G);
          }
        }
        var I = typeof navigator < "u" && (/MSIE/.test(navigator.userAgent) || /Trident\//.test(navigator.appVersion) || /Edge/.test(navigator.userAgent)), k = true;
        if (!I) {
          var P = e.createTexture(), z = Oe.allocType(Ea, 36);
          e.activeTexture(Go), e.bindTexture(ya, P), e.texImage2D(Oo, 0, Qr, 3, 3, 0, Qr, Ea, z), Oe.freeType(z), e.bindTexture(ya, null), e.deleteTexture(P), k = !e.getError();
        }
        return { colorBits: [e.getParameter(to), e.getParameter(no), e.getParameter(ao), e.getParameter(io)], depthBits: e.getParameter(fo), stencilBits: e.getParameter(oo), subpixelBits: e.getParameter(ro), extensions: Object.keys(t).filter(function(F) {
          return !!t[F];
        }), maxAnisotropic: u, maxDrawbuffers: x, maxColorAttachments: w, pointSizeDims: e.getParameter(uo), lineWidthDims: e.getParameter(so), maxViewportDims: e.getParameter(lo), maxCombinedTextureUnits: e.getParameter(po), maxCubeMapSize: e.getParameter(Eo), maxRenderbufferSize: e.getParameter(xo), maxTextureUnits: e.getParameter(_o), maxTextureSize: e.getParameter(co), maxAttributes: e.getParameter(mo), maxVertexUniforms: e.getParameter(vo), maxVertexTextureUnits: e.getParameter(bo), maxVaryingVectors: e.getParameter(ho), maxFragmentUniforms: e.getParameter(yo), glsl: e.getParameter(So), renderer: e.getParameter(To), vendor: e.getParameter(Ao), version: e.getParameter(go), readFloat: E, npotTextureCube: k };
      };
      function Ze(e) {
        return !!e && typeof e == "object" && Array.isArray(e.shape) && Array.isArray(e.stride) && typeof e.offset == "number" && e.shape.length === e.stride.length && (Array.isArray(e.data) || Re(e.data));
      }
      var We = function(e) {
        return Object.keys(e).map(function(t) {
          return e[t];
        });
      }, bt = { shape: ko, flatten: Po };
      function Bo(e, t, u) {
        for (var x = 0; x < t; ++x) u[x] = e[x];
      }
      function Io(e, t, u, x) {
        for (var w = 0, E = 0; E < t; ++E) for (var g = e[E], C = 0; C < u; ++C) x[w++] = g[C];
      }
      function xa(e, t, u, x, w, E) {
        for (var g = E, C = 0; C < t; ++C) for (var G = e[C], I = 0; I < u; ++I) for (var k = G[I], P = 0; P < x; ++P) w[g++] = k[P];
      }
      function Aa(e, t, u, x, w) {
        for (var E = 1, g = u + 1; g < t.length; ++g) E *= t[g];
        var C = t[u];
        if (t.length - u === 4) {
          var G = t[u + 1], I = t[u + 2], k = t[u + 3];
          for (g = 0; g < C; ++g) xa(e[g], G, I, k, x, w), w += E;
        } else for (g = 0; g < C; ++g) Aa(e[g], t, u + 1, x, w), w += E;
      }
      function Po(e, t, u, x) {
        var w = 1;
        if (t.length) for (var E = 0; E < t.length; ++E) w *= t[E];
        else w = 0;
        var g = x || Oe.allocType(u, w);
        switch (t.length) {
          case 0:
            break;
          case 1:
            Bo(e, t[0], g);
            break;
          case 2:
            Io(e, t[0], t[1], g);
            break;
          case 3:
            xa(e, t[0], t[1], t[2], g, 0);
            break;
          default:
            Aa(e, t, 0, g, 0);
        }
        return g;
      }
      function ko(e) {
        for (var t = [], u = e; u.length; u = u[0]) t.push(u.length);
        return t;
      }
      var tn = { "[object Int8Array]": 5120, "[object Int16Array]": 5122, "[object Int32Array]": 5124, "[object Uint8Array]": 5121, "[object Uint8ClampedArray]": 5121, "[object Uint16Array]": 5123, "[object Uint32Array]": 5125, "[object Float32Array]": 5126, "[object Float64Array]": 5121, "[object ArrayBuffer]": 5121 }, Mo = 5120, Uo = 5122, Vo = 5124, zo = 5121, jo = 5123, Ho = 5125, Xo = 5126, $o = 5126, yr = { int8: Mo, int16: Uo, int32: Vo, uint8: zo, uint16: jo, uint32: Ho, float: Xo, float32: $o }, Wo = 35048, Yo = 35040, _t = { dynamic: Wo, stream: Yo, static: 35044 }, nn = bt.flatten, Ta = bt.shape, ga = 35044, qo = 35040, an = 5121, fn = 5126, lr = [];
      lr[5120] = 1, lr[5122] = 2, lr[5124] = 4, lr[5121] = 1, lr[5123] = 2, lr[5125] = 4, lr[5126] = 4;
      function yt(e) {
        return tn[Object.prototype.toString.call(e)] | 0;
      }
      function Sa(e, t) {
        for (var u = 0; u < t.length; ++u) e[u] = t[u];
      }
      function wa(e, t, u, x, w, E, g) {
        for (var C = 0, G = 0; G < u; ++G) for (var I = 0; I < x; ++I) e[C++] = t[w * G + E * I + g];
      }
      function Qo(e, t, u, x) {
        var w = 0, E = {};
        function g(h) {
          this.id = w++, this.buffer = e.createBuffer(), this.type = h, this.usage = ga, this.byteLength = 0, this.dimension = 1, this.dtype = an, this.persistentData = null, u.profile && (this.stats = { size: 0 });
        }
        g.prototype.bind = function() {
          e.bindBuffer(this.type, this.buffer);
        }, g.prototype.destroy = function() {
          z(this);
        };
        var C = [];
        function G(h, T) {
          var N = C.pop();
          return N || (N = new g(h)), N.bind(), P(N, T, qo, 0, 1, false), N;
        }
        function I(h) {
          C.push(h);
        }
        function k(h, T, N) {
          h.byteLength = T.byteLength, e.bufferData(h.type, T, N);
        }
        function P(h, T, N, K, O, q) {
          var $;
          if (h.usage = N, Array.isArray(T)) {
            if (h.dtype = K || fn, T.length > 0) {
              var ie;
              if (Array.isArray(T[0])) {
                $ = Ta(T);
                for (var L = 1, S = 1; S < $.length; ++S) L *= $[S];
                h.dimension = L, ie = nn(T, $, h.dtype), k(h, ie, N), q ? h.persistentData = ie : Oe.freeType(ie);
              } else if (typeof T[0] == "number") {
                h.dimension = O;
                var ee = Oe.allocType(h.dtype, T.length);
                Sa(ee, T), k(h, ee, N), q ? h.persistentData = ee : Oe.freeType(ee);
              } else Re(T[0]) ? (h.dimension = T[0].length, h.dtype = K || yt(T[0]) || fn, ie = nn(T, [T.length, T[0].length], h.dtype), k(h, ie, N), q ? h.persistentData = ie : Oe.freeType(ie)) : a.raise("invalid buffer data");
            }
          } else if (Re(T)) h.dtype = K || yt(T), h.dimension = O, k(h, T, N), q && (h.persistentData = new Uint8Array(new Uint8Array(T.buffer)));
          else if (Ze(T)) {
            $ = T.shape;
            var j = T.stride, D = T.offset, H = 0, X = 0, le = 0, se = 0;
            $.length === 1 ? (H = $[0], X = 1, le = j[0], se = 0) : $.length === 2 ? (H = $[0], X = $[1], le = j[0], se = j[1]) : a.raise("invalid shape"), h.dtype = K || yt(T.data) || fn, h.dimension = X;
            var W = Oe.allocType(h.dtype, H * X);
            wa(W, T.data, H, X, le, se, D), k(h, W, N), q ? h.persistentData = W : Oe.freeType(W);
          } else T instanceof ArrayBuffer ? (h.dtype = an, h.dimension = O, k(h, T, N), q && (h.persistentData = new Uint8Array(new Uint8Array(T)))) : a.raise("invalid buffer data");
        }
        function z(h) {
          t.bufferCount--, x(h);
          var T = h.buffer;
          a(T, "buffer must not be deleted already"), e.deleteBuffer(T), h.buffer = null, delete E[h.id];
        }
        function F(h, T, N, K) {
          t.bufferCount++;
          var O = new g(T);
          E[O.id] = O;
          function q(L) {
            var S = ga, ee = null, j = 0, D = 0, H = 1;
            return Array.isArray(L) || Re(L) || Ze(L) || L instanceof ArrayBuffer ? ee = L : typeof L == "number" ? j = L | 0 : L && (a.type(L, "object", "buffer arguments must be an object, a number or an array"), "data" in L && (a(ee === null || Array.isArray(ee) || Re(ee) || Ze(ee), "invalid data for buffer"), ee = L.data), "usage" in L && (a.parameter(L.usage, _t, "invalid buffer usage"), S = _t[L.usage]), "type" in L && (a.parameter(L.type, yr, "invalid buffer type"), D = yr[L.type]), "dimension" in L && (a.type(L.dimension, "number", "invalid dimension"), H = L.dimension | 0), "length" in L && (a.nni(j, "buffer length must be a nonnegative integer"), j = L.length | 0)), O.bind(), ee ? P(O, ee, S, D, H, K) : (j && e.bufferData(O.type, j, S), O.dtype = D || an, O.usage = S, O.dimension = H, O.byteLength = j), u.profile && (O.stats.size = O.byteLength * lr[O.dtype]), q;
          }
          function $(L, S) {
            a(S + L.byteLength <= O.byteLength, "invalid buffer subdata call, buffer is too small.  Can't write data of size " + L.byteLength + " starting from offset " + S + " to a buffer of size " + O.byteLength), e.bufferSubData(O.type, S, L);
          }
          function ie(L, S) {
            var ee = (S || 0) | 0, j;
            if (O.bind(), Re(L) || L instanceof ArrayBuffer) $(L, ee);
            else if (Array.isArray(L)) {
              if (L.length > 0) if (typeof L[0] == "number") {
                var D = Oe.allocType(O.dtype, L.length);
                Sa(D, L), $(D, ee), Oe.freeType(D);
              } else if (Array.isArray(L[0]) || Re(L[0])) {
                j = Ta(L);
                var H = nn(L, j, O.dtype);
                $(H, ee), Oe.freeType(H);
              } else a.raise("invalid buffer data");
            } else if (Ze(L)) {
              j = L.shape;
              var X = L.stride, le = 0, se = 0, W = 0, Q = 0;
              j.length === 1 ? (le = j[0], se = 1, W = X[0], Q = 0) : j.length === 2 ? (le = j[0], se = j[1], W = X[0], Q = X[1]) : a.raise("invalid shape");
              var oe = Array.isArray(L.data) ? O.dtype : yt(L.data), ce = Oe.allocType(oe, le * se);
              wa(ce, L.data, le, se, W, Q, L.offset), $(ce, ee), Oe.freeType(ce);
            } else a.raise("invalid data for buffer subdata");
            return q;
          }
          return N || q(h), q._reglType = "buffer", q._buffer = O, q.subdata = ie, u.profile && (q.stats = O.stats), q.destroy = function() {
            z(O);
          }, q;
        }
        function B() {
          We(E).forEach(function(h) {
            h.buffer = e.createBuffer(), e.bindBuffer(h.type, h.buffer), e.bufferData(h.type, h.persistentData || h.byteLength, h.usage);
          });
        }
        return u.profile && (t.getTotalBufferSize = function() {
          var h = 0;
          return Object.keys(E).forEach(function(T) {
            h += E[T].stats.size;
          }), h;
        }), { create: F, createStream: G, destroyStream: I, clear: function() {
          We(E).forEach(z), C.forEach(z);
        }, getBuffer: function(h) {
          return h && h._buffer instanceof g ? h._buffer : null;
        }, restore: B, _initBuffer: P };
      }
      var Ko = 0, Zo = 0, Jo = 1, eu = 1, ru = 4, tu = 4, dr = { points: Ko, point: Zo, lines: Jo, line: eu, triangles: ru, triangle: tu, "line loop": 2, "line strip": 3, "triangle strip": 5, "triangle fan": 6 }, nu = 0, au = 1, Kr = 4, iu = 5120, Fr = 5121, La = 5122, Dr = 5123, Ra = 5124, Er = 5125, on = 34963, fu = 35040, ou = 35044;
      function uu(e, t, u, x) {
        var w = {}, E = 0, g = { uint8: Fr, uint16: Dr };
        t.oes_element_index_uint && (g.uint32 = Er);
        function C(B) {
          this.id = E++, w[this.id] = this, this.buffer = B, this.primType = Kr, this.vertCount = 0, this.type = 0;
        }
        C.prototype.bind = function() {
          this.buffer.bind();
        };
        var G = [];
        function I(B) {
          var h = G.pop();
          return h || (h = new C(u.create(null, on, true, false)._buffer)), P(h, B, fu, -1, -1, 0, 0), h;
        }
        function k(B) {
          G.push(B);
        }
        function P(B, h, T, N, K, O, q) {
          B.buffer.bind();
          var $;
          if (h) {
            var ie = q;
            !q && (!Re(h) || Ze(h) && !Re(h.data)) && (ie = t.oes_element_index_uint ? Er : Dr), u._initBuffer(B.buffer, h, T, ie, 3);
          } else e.bufferData(on, O, T), B.buffer.dtype = $ || Fr, B.buffer.usage = T, B.buffer.dimension = 3, B.buffer.byteLength = O;
          if ($ = q, !q) {
            switch (B.buffer.dtype) {
              case Fr:
              case iu:
                $ = Fr;
                break;
              case Dr:
              case La:
                $ = Dr;
                break;
              case Er:
              case Ra:
                $ = Er;
                break;
              default:
                a.raise("unsupported type for element array");
            }
            B.buffer.dtype = $;
          }
          B.type = $, a($ !== Er || !!t.oes_element_index_uint, "32 bit element buffers not supported, enable oes_element_index_uint first");
          var L = K;
          L < 0 && (L = B.buffer.byteLength, $ === Dr ? L >>= 1 : $ === Er && (L >>= 2)), B.vertCount = L;
          var S = N;
          if (N < 0) {
            S = Kr;
            var ee = B.buffer.dimension;
            ee === 1 && (S = nu), ee === 2 && (S = au), ee === 3 && (S = Kr);
          }
          B.primType = S;
        }
        function z(B) {
          x.elementsCount--, a(B.buffer !== null, "must not double destroy elements"), delete w[B.id], B.buffer.destroy(), B.buffer = null;
        }
        function F(B, h) {
          var T = u.create(null, on, true), N = new C(T._buffer);
          x.elementsCount++;
          function K(O) {
            if (!O) T(), N.primType = Kr, N.vertCount = 0, N.type = Fr;
            else if (typeof O == "number") T(O), N.primType = Kr, N.vertCount = O | 0, N.type = Fr;
            else {
              var q = null, $ = ou, ie = -1, L = -1, S = 0, ee = 0;
              Array.isArray(O) || Re(O) || Ze(O) ? q = O : (a.type(O, "object", "invalid arguments for elements"), "data" in O && (q = O.data, a(Array.isArray(q) || Re(q) || Ze(q), "invalid data for element buffer")), "usage" in O && (a.parameter(O.usage, _t, "invalid element buffer usage"), $ = _t[O.usage]), "primitive" in O && (a.parameter(O.primitive, dr, "invalid element buffer primitive"), ie = dr[O.primitive]), "count" in O && (a(typeof O.count == "number" && O.count >= 0, "invalid vertex count for elements"), L = O.count | 0), "type" in O && (a.parameter(O.type, g, "invalid buffer type"), ee = g[O.type]), "length" in O ? S = O.length | 0 : (S = L, ee === Dr || ee === La ? S *= 2 : (ee === Er || ee === Ra) && (S *= 4))), P(N, q, $, ie, L, S, ee);
            }
            return K;
          }
          return K(B), K._reglType = "elements", K._elements = N, K.subdata = function(O, q) {
            return T.subdata(O, q), K;
          }, K.destroy = function() {
            z(N);
          }, K;
        }
        return { create: F, createStream: I, destroyStream: k, getElements: function(B) {
          return typeof B == "function" && B._elements instanceof C ? B._elements : null;
        }, clear: function() {
          We(w).forEach(z);
        } };
      }
      var Oa = new Float32Array(1), su = new Uint32Array(Oa.buffer), cu = 5123;
      function Ga(e) {
        for (var t = Oe.allocType(cu, e.length), u = 0; u < e.length; ++u) if (isNaN(e[u])) t[u] = 65535;
        else if (e[u] === 1 / 0) t[u] = 31744;
        else if (e[u] === -1 / 0) t[u] = 64512;
        else {
          Oa[0] = e[u];
          var x = su[0], w = x >>> 31 << 15, E = (x << 1 >>> 24) - 127, g = x >> 13 & 1023;
          if (E < -24) t[u] = w;
          else if (E < -14) {
            var C = -14 - E;
            t[u] = w + (g + 1024 >> C);
          } else E > 15 ? t[u] = w + 31744 : t[u] = w + (E + 15 << 10) + g;
        }
        return t;
      }
      function Se(e) {
        return Array.isArray(e) || Re(e);
      }
      var Ca = function(e) {
        return !(e & e - 1) && !!e;
      }, lu = 34467, rr = 3553, un = 34067, Et = 34069, xr = 6408, sn = 6406, xt = 6407, Zr = 6409, At = 6410, Fa = 32854, cn = 32855, Da = 36194, du = 32819, mu = 32820, vu = 33635, hu = 34042, ln = 6402, Tt = 34041, dn = 35904, mn = 35906, Nr = 36193, vn = 33776, hn = 33777, pn = 33778, bn = 33779, Na = 35986, Ba = 35987, Ia = 34798, Pa = 35840, ka = 35841, Ma = 35842, Ua = 35843, Va = 36196, Br = 5121, _n = 5123, yn = 5125, Jr = 5126, pu = 10242, bu = 10243, _u = 10497, En = 33071, yu = 33648, Eu = 10240, xu = 10241, xn = 9728, Au = 9729, An = 9984, za = 9985, ja = 9986, Tn = 9987, Tu = 33170, gt = 4352, gu = 4353, Su = 4354, wu = 34046, Lu = 3317, Ru = 37440, Ou = 37441, Gu = 37443, Ha = 37444, et = 33984, Cu = [An, ja, za, Tn], St = [0, Zr, At, xt, xr], qe = {};
      qe[Zr] = qe[sn] = qe[ln] = 1, qe[Tt] = qe[At] = 2, qe[xt] = qe[dn] = 3, qe[xr] = qe[mn] = 4;
      function Ir(e) {
        return "[object " + e + "]";
      }
      var Xa = Ir("HTMLCanvasElement"), $a = Ir("OffscreenCanvas"), Wa = Ir("CanvasRenderingContext2D"), Ya = Ir("ImageBitmap"), qa = Ir("HTMLImageElement"), Qa = Ir("HTMLVideoElement"), Fu = Object.keys(tn).concat([Xa, $a, Wa, Ya, qa, Qa]), Pr = [];
      Pr[Br] = 1, Pr[Jr] = 4, Pr[Nr] = 2, Pr[_n] = 2, Pr[yn] = 4;
      var ke = [];
      ke[Fa] = 2, ke[cn] = 2, ke[Da] = 2, ke[Tt] = 4, ke[vn] = 0.5, ke[hn] = 0.5, ke[pn] = 1, ke[bn] = 1, ke[Na] = 0.5, ke[Ba] = 1, ke[Ia] = 1, ke[Pa] = 0.5, ke[ka] = 0.25, ke[Ma] = 0.5, ke[Ua] = 0.25, ke[Va] = 0.5;
      function Ka(e) {
        return Array.isArray(e) && (e.length === 0 || typeof e[0] == "number");
      }
      function Za(e) {
        if (!Array.isArray(e)) return false;
        var t = e.length;
        return !(t === 0 || !Se(e[0]));
      }
      function Ar(e) {
        return Object.prototype.toString.call(e);
      }
      function Ja(e) {
        return Ar(e) === Xa;
      }
      function ei(e) {
        return Ar(e) === $a;
      }
      function Du(e) {
        return Ar(e) === Wa;
      }
      function Nu(e) {
        return Ar(e) === Ya;
      }
      function Bu(e) {
        return Ar(e) === qa;
      }
      function Iu(e) {
        return Ar(e) === Qa;
      }
      function gn(e) {
        if (!e) return false;
        var t = Ar(e);
        return Fu.indexOf(t) >= 0 ? true : Ka(e) || Za(e) || Ze(e);
      }
      function ri(e) {
        return tn[Object.prototype.toString.call(e)] | 0;
      }
      function Pu(e, t) {
        var u = t.length;
        switch (e.type) {
          case Br:
          case _n:
          case yn:
          case Jr:
            var x = Oe.allocType(e.type, u);
            x.set(t), e.data = x;
            break;
          case Nr:
            e.data = Ga(t);
            break;
          default:
            a.raise("unsupported texture type, must specify a typed array");
        }
      }
      function ti(e, t) {
        return Oe.allocType(e.type === Nr ? Jr : e.type, t);
      }
      function ni(e, t) {
        e.type === Nr ? (e.data = Ga(t), Oe.freeType(t)) : e.data = t;
      }
      function ku(e, t, u, x, w, E) {
        for (var g = e.width, C = e.height, G = e.channels, I = g * C * G, k = ti(e, I), P = 0, z = 0; z < C; ++z) for (var F = 0; F < g; ++F) for (var B = 0; B < G; ++B) k[P++] = t[u * F + x * z + w * B + E];
        ni(e, k);
      }
      function wt(e, t, u, x, w, E) {
        var g;
        if (typeof ke[e] < "u" ? g = ke[e] : g = qe[e] * Pr[t], E && (g *= 6), w) {
          for (var C = 0, G = u; G >= 1; ) C += g * G * G, G /= 2;
          return C;
        } else return g * u * x;
      }
      function Mu(e, t, u, x, w, E, g) {
        var C = { "don't care": gt, "dont care": gt, nice: Su, fast: gu }, G = { repeat: _u, clamp: En, mirror: yu }, I = { nearest: xn, linear: Au }, k = ye({ mipmap: Tn, "nearest mipmap nearest": An, "linear mipmap nearest": za, "nearest mipmap linear": ja, "linear mipmap linear": Tn }, I), P = { none: 0, browser: Ha }, z = { uint8: Br, rgba4: du, rgb565: vu, "rgb5 a1": mu }, F = { alpha: sn, luminance: Zr, "luminance alpha": At, rgb: xt, rgba: xr, rgba4: Fa, "rgb5 a1": cn, rgb565: Da }, B = {};
        t.ext_srgb && (F.srgb = dn, F.srgba = mn), t.oes_texture_float && (z.float32 = z.float = Jr), t.oes_texture_half_float && (z.float16 = z["half float"] = Nr), t.webgl_depth_texture && (ye(F, { depth: ln, "depth stencil": Tt }), ye(z, { uint16: _n, uint32: yn, "depth stencil": hu })), t.webgl_compressed_texture_s3tc && ye(B, { "rgb s3tc dxt1": vn, "rgba s3tc dxt1": hn, "rgba s3tc dxt3": pn, "rgba s3tc dxt5": bn }), t.webgl_compressed_texture_atc && ye(B, { "rgb atc": Na, "rgba atc explicit alpha": Ba, "rgba atc interpolated alpha": Ia }), t.webgl_compressed_texture_pvrtc && ye(B, { "rgb pvrtc 4bppv1": Pa, "rgb pvrtc 2bppv1": ka, "rgba pvrtc 4bppv1": Ma, "rgba pvrtc 2bppv1": Ua }), t.webgl_compressed_texture_etc1 && (B["rgb etc1"] = Va);
        var h = Array.prototype.slice.call(e.getParameter(lu));
        Object.keys(B).forEach(function(o) {
          var A = B[o];
          h.indexOf(A) >= 0 && (F[o] = A);
        });
        var T = Object.keys(F);
        u.textureFormats = T;
        var N = [];
        Object.keys(F).forEach(function(o) {
          var A = F[o];
          N[A] = o;
        });
        var K = [];
        Object.keys(z).forEach(function(o) {
          var A = z[o];
          K[A] = o;
        });
        var O = [];
        Object.keys(I).forEach(function(o) {
          var A = I[o];
          O[A] = o;
        });
        var q = [];
        Object.keys(k).forEach(function(o) {
          var A = k[o];
          q[A] = o;
        });
        var $ = [];
        Object.keys(G).forEach(function(o) {
          var A = G[o];
          $[A] = o;
        });
        var ie = T.reduce(function(o, A) {
          var y = F[A];
          return y === Zr || y === sn || y === Zr || y === At || y === ln || y === Tt || t.ext_srgb && (y === dn || y === mn) ? o[y] = y : y === cn || A.indexOf("rgba") >= 0 ? o[y] = xr : o[y] = xt, o;
        }, {});
        function L() {
          this.internalformat = xr, this.format = xr, this.type = Br, this.compressed = false, this.premultiplyAlpha = false, this.flipY = false, this.unpackAlignment = 1, this.colorSpace = Ha, this.width = 0, this.height = 0, this.channels = 0;
        }
        function S(o, A) {
          o.internalformat = A.internalformat, o.format = A.format, o.type = A.type, o.compressed = A.compressed, o.premultiplyAlpha = A.premultiplyAlpha, o.flipY = A.flipY, o.unpackAlignment = A.unpackAlignment, o.colorSpace = A.colorSpace, o.width = A.width, o.height = A.height, o.channels = A.channels;
        }
        function ee(o, A) {
          if (!(typeof A != "object" || !A)) {
            if ("premultiplyAlpha" in A && (a.type(A.premultiplyAlpha, "boolean", "invalid premultiplyAlpha"), o.premultiplyAlpha = A.premultiplyAlpha), "flipY" in A && (a.type(A.flipY, "boolean", "invalid texture flip"), o.flipY = A.flipY), "alignment" in A && (a.oneOf(A.alignment, [1, 2, 4, 8], "invalid texture unpack alignment"), o.unpackAlignment = A.alignment), "colorSpace" in A && (a.parameter(A.colorSpace, P, "invalid colorSpace"), o.colorSpace = P[A.colorSpace]), "type" in A) {
              var y = A.type;
              a(t.oes_texture_float || !(y === "float" || y === "float32"), "you must enable the OES_texture_float extension in order to use floating point textures."), a(t.oes_texture_half_float || !(y === "half float" || y === "float16"), "you must enable the OES_texture_half_float extension in order to use 16-bit floating point textures."), a(t.webgl_depth_texture || !(y === "uint16" || y === "uint32" || y === "depth stencil"), "you must enable the WEBGL_depth_texture extension in order to use depth/stencil textures."), a.parameter(y, z, "invalid texture type"), o.type = z[y];
            }
            var J = o.width, me = o.height, i = o.channels, r = false;
            "shape" in A ? (a(Array.isArray(A.shape) && A.shape.length >= 2, "shape must be an array"), J = A.shape[0], me = A.shape[1], A.shape.length === 3 && (i = A.shape[2], a(i > 0 && i <= 4, "invalid number of channels"), r = true), a(J >= 0 && J <= u.maxTextureSize, "invalid width"), a(me >= 0 && me <= u.maxTextureSize, "invalid height")) : ("radius" in A && (J = me = A.radius, a(J >= 0 && J <= u.maxTextureSize, "invalid radius")), "width" in A && (J = A.width, a(J >= 0 && J <= u.maxTextureSize, "invalid width")), "height" in A && (me = A.height, a(me >= 0 && me <= u.maxTextureSize, "invalid height")), "channels" in A && (i = A.channels, a(i > 0 && i <= 4, "invalid number of channels"), r = true)), o.width = J | 0, o.height = me | 0, o.channels = i | 0;
            var c = false;
            if ("format" in A) {
              var v = A.format;
              a(t.webgl_depth_texture || !(v === "depth" || v === "depth stencil"), "you must enable the WEBGL_depth_texture extension in order to use depth/stencil textures."), a.parameter(v, F, "invalid texture format");
              var b = o.internalformat = F[v];
              o.format = ie[b], v in z && ("type" in A || (o.type = z[v])), v in B && (o.compressed = true), c = true;
            }
            !r && c ? o.channels = qe[o.format] : r && !c ? o.channels !== St[o.format] && (o.format = o.internalformat = St[o.channels]) : c && r && a(o.channels === qe[o.format], "number of channels inconsistent with specified format");
          }
        }
        function j(o) {
          e.pixelStorei(Ru, o.flipY), e.pixelStorei(Ou, o.premultiplyAlpha), e.pixelStorei(Gu, o.colorSpace), e.pixelStorei(Lu, o.unpackAlignment);
        }
        function D() {
          L.call(this), this.xOffset = 0, this.yOffset = 0, this.data = null, this.needsFree = false, this.element = null, this.needsCopy = false;
        }
        function H(o, A) {
          var y = null;
          if (gn(A) ? y = A : A && (a.type(A, "object", "invalid pixel data type"), ee(o, A), "x" in A && (o.xOffset = A.x | 0), "y" in A && (o.yOffset = A.y | 0), gn(A.data) && (y = A.data)), a(!o.compressed || y instanceof Uint8Array, "compressed texture data must be stored in a uint8array"), A.copy) {
            a(!y, "can not specify copy and data field for the same texture");
            var J = w.viewportWidth, me = w.viewportHeight;
            o.width = o.width || J - o.xOffset, o.height = o.height || me - o.yOffset, o.needsCopy = true, a(o.xOffset >= 0 && o.xOffset < J && o.yOffset >= 0 && o.yOffset < me && o.width > 0 && o.width <= J && o.height > 0 && o.height <= me, "copy texture read out of bounds");
          } else if (!y) o.width = o.width || 1, o.height = o.height || 1, o.channels = o.channels || 4;
          else if (Re(y)) o.channels = o.channels || 4, o.data = y, !("type" in A) && o.type === Br && (o.type = ri(y));
          else if (Ka(y)) o.channels = o.channels || 4, Pu(o, y), o.alignment = 1, o.needsFree = true;
          else if (Ze(y)) {
            var i = y.data;
            !Array.isArray(i) && o.type === Br && (o.type = ri(i));
            var r = y.shape, c = y.stride, v, b, d, l, m, n;
            r.length === 3 ? (d = r[2], n = c[2]) : (a(r.length === 2, "invalid ndarray pixel data, must be 2 or 3D"), d = 1, n = 1), v = r[0], b = r[1], l = c[0], m = c[1], o.alignment = 1, o.width = v, o.height = b, o.channels = d, o.format = o.internalformat = St[d], o.needsFree = true, ku(o, i, l, m, n, y.offset);
          } else if (Ja(y) || ei(y) || Du(y)) Ja(y) || ei(y) ? o.element = y : o.element = y.canvas, o.width = o.element.width, o.height = o.element.height, o.channels = 4;
          else if (Nu(y)) o.element = y, o.width = y.width, o.height = y.height, o.channels = 4;
          else if (Bu(y)) o.element = y, o.width = y.naturalWidth, o.height = y.naturalHeight, o.channels = 4;
          else if (Iu(y)) o.element = y, o.width = y.videoWidth, o.height = y.videoHeight, o.channels = 4;
          else if (Za(y)) {
            var s = o.width || y[0].length, f = o.height || y.length, p = o.channels;
            Se(y[0][0]) ? p = p || y[0][0].length : p = p || 1;
            for (var _ = bt.shape(y), R = 1, U = 0; U < _.length; ++U) R *= _[U];
            var V = ti(o, R);
            bt.flatten(y, _, "", V), ni(o, V), o.alignment = 1, o.width = s, o.height = f, o.channels = p, o.format = o.internalformat = St[p], o.needsFree = true;
          }
          o.type === Jr ? a(u.extensions.indexOf("oes_texture_float") >= 0, "oes_texture_float extension not enabled") : o.type === Nr && a(u.extensions.indexOf("oes_texture_half_float") >= 0, "oes_texture_half_float extension not enabled");
        }
        function X(o, A, y) {
          var J = o.element, me = o.data, i = o.internalformat, r = o.format, c = o.type, v = o.width, b = o.height;
          j(o), J ? e.texImage2D(A, y, r, r, c, J) : o.compressed ? e.compressedTexImage2D(A, y, i, v, b, 0, me) : o.needsCopy ? (x(), e.copyTexImage2D(A, y, r, o.xOffset, o.yOffset, v, b, 0)) : e.texImage2D(A, y, r, v, b, 0, r, c, me || null);
        }
        function le(o, A, y, J, me) {
          var i = o.element, r = o.data, c = o.internalformat, v = o.format, b = o.type, d = o.width, l = o.height;
          j(o), i ? e.texSubImage2D(A, me, y, J, v, b, i) : o.compressed ? e.compressedTexSubImage2D(A, me, y, J, c, d, l, r) : o.needsCopy ? (x(), e.copyTexSubImage2D(A, me, y, J, o.xOffset, o.yOffset, d, l)) : e.texSubImage2D(A, me, y, J, d, l, v, b, r);
        }
        var se = [];
        function W() {
          return se.pop() || new D();
        }
        function Q(o) {
          o.needsFree && Oe.freeType(o.data), D.call(o), se.push(o);
        }
        function oe() {
          L.call(this), this.genMipmaps = false, this.mipmapHint = gt, this.mipmask = 0, this.images = Array(16);
        }
        function ce(o, A, y) {
          var J = o.images[0] = W();
          o.mipmask = 1, J.width = o.width = A, J.height = o.height = y, J.channels = o.channels = 4;
        }
        function ve(o, A) {
          var y = null;
          if (gn(A)) y = o.images[0] = W(), S(y, o), H(y, A), o.mipmask = 1;
          else if (ee(o, A), Array.isArray(A.mipmap)) for (var J = A.mipmap, me = 0; me < J.length; ++me) y = o.images[me] = W(), S(y, o), y.width >>= me, y.height >>= me, H(y, J[me]), o.mipmask |= 1 << me;
          else y = o.images[0] = W(), S(y, o), H(y, A), o.mipmask = 1;
          S(o, o.images[0]), o.compressed && (o.internalformat === vn || o.internalformat === hn || o.internalformat === pn || o.internalformat === bn) && a(o.width % 4 === 0 && o.height % 4 === 0, "for compressed texture formats, mipmap level 0 must have width and height that are a multiple of 4");
        }
        function Te(o, A) {
          for (var y = o.images, J = 0; J < y.length; ++J) {
            if (!y[J]) return;
            X(y[J], A, J);
          }
        }
        var ge = [];
        function pe() {
          var o = ge.pop() || new oe();
          L.call(o), o.mipmask = 0;
          for (var A = 0; A < 16; ++A) o.images[A] = null;
          return o;
        }
        function Fe(o) {
          for (var A = o.images, y = 0; y < A.length; ++y) A[y] && Q(A[y]), A[y] = null;
          ge.push(o);
        }
        function Ae() {
          this.minFilter = xn, this.magFilter = xn, this.wrapS = En, this.wrapT = En, this.anisotropic = 1, this.genMipmaps = false, this.mipmapHint = gt;
        }
        function Ce(o, A) {
          if ("min" in A) {
            var y = A.min;
            a.parameter(y, k), o.minFilter = k[y], Cu.indexOf(o.minFilter) >= 0 && !("faces" in A) && (o.genMipmaps = true);
          }
          if ("mag" in A) {
            var J = A.mag;
            a.parameter(J, I), o.magFilter = I[J];
          }
          var me = o.wrapS, i = o.wrapT;
          if ("wrap" in A) {
            var r = A.wrap;
            typeof r == "string" ? (a.parameter(r, G), me = i = G[r]) : Array.isArray(r) && (a.parameter(r[0], G), a.parameter(r[1], G), me = G[r[0]], i = G[r[1]]);
          } else {
            if ("wrapS" in A) {
              var c = A.wrapS;
              a.parameter(c, G), me = G[c];
            }
            if ("wrapT" in A) {
              var v = A.wrapT;
              a.parameter(v, G), i = G[v];
            }
          }
          if (o.wrapS = me, o.wrapT = i, "anisotropic" in A) {
            var b = A.anisotropic;
            a(typeof b == "number" && b >= 1 && b <= u.maxAnisotropic, "aniso samples must be between 1 and "), o.anisotropic = A.anisotropic;
          }
          if ("mipmap" in A) {
            var d = false;
            switch (typeof A.mipmap) {
              case "string":
                a.parameter(A.mipmap, C, "invalid mipmap hint"), o.mipmapHint = C[A.mipmap], o.genMipmaps = true, d = true;
                break;
              case "boolean":
                d = o.genMipmaps = A.mipmap;
                break;
              case "object":
                a(Array.isArray(A.mipmap), "invalid mipmap type"), o.genMipmaps = false, d = true;
                break;
              default:
                a.raise("invalid mipmap type");
            }
            d && !("min" in A) && (o.minFilter = An);
          }
        }
        function De(o, A) {
          e.texParameteri(A, xu, o.minFilter), e.texParameteri(A, Eu, o.magFilter), e.texParameteri(A, pu, o.wrapS), e.texParameteri(A, bu, o.wrapT), t.ext_texture_filter_anisotropic && e.texParameteri(A, wu, o.anisotropic), o.genMipmaps && (e.hint(Tu, o.mipmapHint), e.generateMipmap(A));
        }
        var Ne = 0, Ie = {}, Me = u.maxTextureUnits, we = Array(Me).map(function() {
          return null;
        });
        function de(o) {
          L.call(this), this.mipmask = 0, this.internalformat = xr, this.id = Ne++, this.refCount = 1, this.target = o, this.texture = e.createTexture(), this.unit = -1, this.bindCount = 0, this.texInfo = new Ae(), g.profile && (this.stats = { size: 0 });
        }
        function Ue(o) {
          e.activeTexture(et), e.bindTexture(o.target, o.texture);
        }
        function _e() {
          var o = we[0];
          o ? e.bindTexture(o.target, o.texture) : e.bindTexture(rr, null);
        }
        function fe(o) {
          var A = o.texture;
          a(A, "must not double destroy texture");
          var y = o.unit, J = o.target;
          y >= 0 && (e.activeTexture(et + y), e.bindTexture(J, null), we[y] = null), e.deleteTexture(A), o.texture = null, o.params = null, o.pixels = null, o.refCount = 0, delete Ie[o.id], E.textureCount--;
        }
        ye(de.prototype, { bind: function() {
          var o = this;
          o.bindCount += 1;
          var A = o.unit;
          if (A < 0) {
            for (var y = 0; y < Me; ++y) {
              var J = we[y];
              if (J) {
                if (J.bindCount > 0) continue;
                J.unit = -1;
              }
              we[y] = o, A = y;
              break;
            }
            A >= Me && a.raise("insufficient number of texture units"), g.profile && E.maxTextureUnits < A + 1 && (E.maxTextureUnits = A + 1), o.unit = A, e.activeTexture(et + A), e.bindTexture(o.target, o.texture);
          }
          return A;
        }, unbind: function() {
          this.bindCount -= 1;
        }, decRef: function() {
          --this.refCount <= 0 && fe(this);
        } });
        function he(o, A) {
          var y = new de(rr);
          Ie[y.id] = y, E.textureCount++;
          function J(r, c) {
            var v = y.texInfo;
            Ae.call(v);
            var b = pe();
            return typeof r == "number" ? typeof c == "number" ? ce(b, r | 0, c | 0) : ce(b, r | 0, r | 0) : r ? (a.type(r, "object", "invalid arguments to regl.texture"), Ce(v, r), ve(b, r)) : ce(b, 1, 1), v.genMipmaps && (b.mipmask = (b.width << 1) - 1), y.mipmask = b.mipmask, S(y, b), a.texture2D(v, b, u), y.internalformat = b.internalformat, J.width = b.width, J.height = b.height, Ue(y), Te(b, rr), De(v, rr), _e(), Fe(b), g.profile && (y.stats.size = wt(y.internalformat, y.type, b.width, b.height, v.genMipmaps, false)), J.format = N[y.internalformat], J.type = K[y.type], J.mag = O[v.magFilter], J.min = q[v.minFilter], J.wrapS = $[v.wrapS], J.wrapT = $[v.wrapT], J;
          }
          function me(r, c, v, b) {
            a(!!r, "must specify image data");
            var d = c | 0, l = v | 0, m = b | 0, n = W();
            return S(n, y), n.width = 0, n.height = 0, H(n, r), n.width = n.width || (y.width >> m) - d, n.height = n.height || (y.height >> m) - l, a(y.type === n.type && y.format === n.format && y.internalformat === n.internalformat, "incompatible format for texture.subimage"), a(d >= 0 && l >= 0 && d + n.width <= y.width && l + n.height <= y.height, "texture.subimage write out of bounds"), a(y.mipmask & 1 << m, "missing mipmap data"), a(n.data || n.element || n.needsCopy, "missing image data"), Ue(y), le(n, rr, d, l, m), _e(), Q(n), J;
          }
          function i(r, c) {
            var v = r | 0, b = c | 0 || v;
            if (v === y.width && b === y.height) return J;
            J.width = y.width = v, J.height = y.height = b, Ue(y);
            for (var d = 0; y.mipmask >> d; ++d) {
              var l = v >> d, m = b >> d;
              if (!l || !m) break;
              e.texImage2D(rr, d, y.format, l, m, 0, y.format, y.type, null);
            }
            return _e(), g.profile && (y.stats.size = wt(y.internalformat, y.type, v, b, false, false)), J;
          }
          return J(o, A), J.subimage = me, J.resize = i, J._reglType = "texture2d", J._texture = y, g.profile && (J.stats = y.stats), J.destroy = function() {
            y.decRef();
          }, J;
        }
        function be(o, A, y, J, me, i) {
          var r = new de(un);
          Ie[r.id] = r, E.cubeCount++;
          var c = new Array(6);
          function v(l, m, n, s, f, p) {
            var _, R = r.texInfo;
            for (Ae.call(R), _ = 0; _ < 6; ++_) c[_] = pe();
            if (typeof l == "number" || !l) {
              var U = l | 0 || 1;
              for (_ = 0; _ < 6; ++_) ce(c[_], U, U);
            } else if (typeof l == "object") if (m) ve(c[0], l), ve(c[1], m), ve(c[2], n), ve(c[3], s), ve(c[4], f), ve(c[5], p);
            else if (Ce(R, l), ee(r, l), "faces" in l) {
              var V = l.faces;
              for (a(Array.isArray(V) && V.length === 6, "cube faces must be a length 6 array"), _ = 0; _ < 6; ++_) a(typeof V[_] == "object" && !!V[_], "invalid input for cube map face"), S(c[_], r), ve(c[_], V[_]);
            } else for (_ = 0; _ < 6; ++_) ve(c[_], l);
            else a.raise("invalid arguments to cube map");
            for (S(r, c[0]), a.optional(function() {
              u.npotTextureCube || a(Ca(r.width) && Ca(r.height), "your browser does not support non power or two texture dimensions");
            }), R.genMipmaps ? r.mipmask = (c[0].width << 1) - 1 : r.mipmask = c[0].mipmask, a.textureCube(r, R, c, u), r.internalformat = c[0].internalformat, v.width = c[0].width, v.height = c[0].height, Ue(r), _ = 0; _ < 6; ++_) Te(c[_], Et + _);
            for (De(R, un), _e(), g.profile && (r.stats.size = wt(r.internalformat, r.type, v.width, v.height, R.genMipmaps, true)), v.format = N[r.internalformat], v.type = K[r.type], v.mag = O[R.magFilter], v.min = q[R.minFilter], v.wrapS = $[R.wrapS], v.wrapT = $[R.wrapT], _ = 0; _ < 6; ++_) Fe(c[_]);
            return v;
          }
          function b(l, m, n, s, f) {
            a(!!m, "must specify image data"), a(typeof l == "number" && l === (l | 0) && l >= 0 && l < 6, "invalid face");
            var p = n | 0, _ = s | 0, R = f | 0, U = W();
            return S(U, r), U.width = 0, U.height = 0, H(U, m), U.width = U.width || (r.width >> R) - p, U.height = U.height || (r.height >> R) - _, a(r.type === U.type && r.format === U.format && r.internalformat === U.internalformat, "incompatible format for texture.subimage"), a(p >= 0 && _ >= 0 && p + U.width <= r.width && _ + U.height <= r.height, "texture.subimage write out of bounds"), a(r.mipmask & 1 << R, "missing mipmap data"), a(U.data || U.element || U.needsCopy, "missing image data"), Ue(r), le(U, Et + l, p, _, R), _e(), Q(U), v;
          }
          function d(l) {
            var m = l | 0;
            if (m !== r.width) {
              v.width = r.width = m, v.height = r.height = m, Ue(r);
              for (var n = 0; n < 6; ++n) for (var s = 0; r.mipmask >> s; ++s) e.texImage2D(Et + n, s, r.format, m >> s, m >> s, 0, r.format, r.type, null);
              return _e(), g.profile && (r.stats.size = wt(r.internalformat, r.type, v.width, v.height, false, true)), v;
            }
          }
          return v(o, A, y, J, me, i), v.subimage = b, v.resize = d, v._reglType = "textureCube", v._texture = r, g.profile && (v.stats = r.stats), v.destroy = function() {
            r.decRef();
          }, v;
        }
        function Le() {
          for (var o = 0; o < Me; ++o) e.activeTexture(et + o), e.bindTexture(rr, null), we[o] = null;
          We(Ie).forEach(fe), E.cubeCount = 0, E.textureCount = 0;
        }
        g.profile && (E.getTotalTextureSize = function() {
          var o = 0;
          return Object.keys(Ie).forEach(function(A) {
            o += Ie[A].stats.size;
          }), o;
        });
        function nr() {
          for (var o = 0; o < Me; ++o) {
            var A = we[o];
            A && (A.bindCount = 0, A.unit = -1, we[o] = null);
          }
          We(Ie).forEach(function(y) {
            y.texture = e.createTexture(), e.bindTexture(y.target, y.texture);
            for (var J = 0; J < 32; ++J) if ((y.mipmask & 1 << J) !== 0) if (y.target === rr) e.texImage2D(rr, J, y.internalformat, y.width >> J, y.height >> J, 0, y.internalformat, y.type, null);
            else for (var me = 0; me < 6; ++me) e.texImage2D(Et + me, J, y.internalformat, y.width >> J, y.height >> J, 0, y.internalformat, y.type, null);
            De(y.texInfo, y.target);
          });
        }
        function Or() {
          for (var o = 0; o < Me; ++o) {
            var A = we[o];
            A && (A.bindCount = 0, A.unit = -1, we[o] = null), e.activeTexture(et + o), e.bindTexture(rr, null), e.bindTexture(un, null);
          }
        }
        return { create2D: he, createCube: be, clear: Le, getTexture: function(o) {
          return null;
        }, restore: nr, refresh: Or };
      }
      var mr = 36161, Lt = 32854, ai = 32855, ii = 36194, fi = 33189, oi = 36168, ui = 34041, si = 35907, ci = 34836, li = 34842, di = 34843, Je = [];
      Je[Lt] = 2, Je[ai] = 2, Je[ii] = 2, Je[fi] = 2, Je[oi] = 1, Je[ui] = 4, Je[si] = 4, Je[ci] = 16, Je[li] = 8, Je[di] = 6;
      function mi(e, t, u) {
        return Je[e] * t * u;
      }
      var Uu = function(e, t, u, x, w) {
        var E = { rgba4: Lt, rgb565: ii, "rgb5 a1": ai, depth: fi, stencil: oi, "depth stencil": ui };
        t.ext_srgb && (E.srgba = si), t.ext_color_buffer_half_float && (E.rgba16f = li, E.rgb16f = di), t.webgl_color_buffer_float && (E.rgba32f = ci);
        var g = [];
        Object.keys(E).forEach(function(F) {
          var B = E[F];
          g[B] = F;
        });
        var C = 0, G = {};
        function I(F) {
          this.id = C++, this.refCount = 1, this.renderbuffer = F, this.format = Lt, this.width = 0, this.height = 0, w.profile && (this.stats = { size: 0 });
        }
        I.prototype.decRef = function() {
          --this.refCount <= 0 && k(this);
        };
        function k(F) {
          var B = F.renderbuffer;
          a(B, "must not double destroy renderbuffer"), e.bindRenderbuffer(mr, null), e.deleteRenderbuffer(B), F.renderbuffer = null, F.refCount = 0, delete G[F.id], x.renderbufferCount--;
        }
        function P(F, B) {
          var h = new I(e.createRenderbuffer());
          G[h.id] = h, x.renderbufferCount++;
          function T(K, O) {
            var q = 0, $ = 0, ie = Lt;
            if (typeof K == "object" && K) {
              var L = K;
              if ("shape" in L) {
                var S = L.shape;
                a(Array.isArray(S) && S.length >= 2, "invalid renderbuffer shape"), q = S[0] | 0, $ = S[1] | 0;
              } else "radius" in L && (q = $ = L.radius | 0), "width" in L && (q = L.width | 0), "height" in L && ($ = L.height | 0);
              "format" in L && (a.parameter(L.format, E, "invalid renderbuffer format"), ie = E[L.format]);
            } else typeof K == "number" ? (q = K | 0, typeof O == "number" ? $ = O | 0 : $ = q) : K ? a.raise("invalid arguments to renderbuffer constructor") : q = $ = 1;
            if (a(q > 0 && $ > 0 && q <= u.maxRenderbufferSize && $ <= u.maxRenderbufferSize, "invalid renderbuffer size"), !(q === h.width && $ === h.height && ie === h.format)) return T.width = h.width = q, T.height = h.height = $, h.format = ie, e.bindRenderbuffer(mr, h.renderbuffer), e.renderbufferStorage(mr, ie, q, $), a(e.getError() === 0, "invalid render buffer format"), w.profile && (h.stats.size = mi(h.format, h.width, h.height)), T.format = g[h.format], T;
          }
          function N(K, O) {
            var q = K | 0, $ = O | 0 || q;
            return q === h.width && $ === h.height || (a(q > 0 && $ > 0 && q <= u.maxRenderbufferSize && $ <= u.maxRenderbufferSize, "invalid renderbuffer size"), T.width = h.width = q, T.height = h.height = $, e.bindRenderbuffer(mr, h.renderbuffer), e.renderbufferStorage(mr, h.format, q, $), a(e.getError() === 0, "invalid render buffer format"), w.profile && (h.stats.size = mi(h.format, h.width, h.height))), T;
          }
          return T(F, B), T.resize = N, T._reglType = "renderbuffer", T._renderbuffer = h, w.profile && (T.stats = h.stats), T.destroy = function() {
            h.decRef();
          }, T;
        }
        w.profile && (x.getTotalRenderbufferSize = function() {
          var F = 0;
          return Object.keys(G).forEach(function(B) {
            F += G[B].stats.size;
          }), F;
        });
        function z() {
          We(G).forEach(function(F) {
            F.renderbuffer = e.createRenderbuffer(), e.bindRenderbuffer(mr, F.renderbuffer), e.renderbufferStorage(mr, F.format, F.width, F.height);
          }), e.bindRenderbuffer(mr, null);
        }
        return { create: P, clear: function() {
          We(G).forEach(k);
        }, restore: z };
      }, fr = 36160, Sn = 36161, Tr = 3553, Rt = 34069, vi = 36064, hi = 36096, pi = 36128, bi = 33306, _i = 36053, Vu = 36054, zu = 36055, ju = 36057, Hu = 36061, Xu = 36193, $u = 5121, Wu = 5126, yi = 6407, Ei = 6408, Yu = 6402, qu = [yi, Ei], wn = [];
      wn[Ei] = 4, wn[yi] = 3;
      var Ot = [];
      Ot[$u] = 1, Ot[Wu] = 4, Ot[Xu] = 2;
      var Qu = 32854, Ku = 32855, Zu = 36194, Ju = 33189, es = 36168, xi = 34041, rs = 35907, ts = 34836, ns = 34842, as = 34843, is = [Qu, Ku, Zu, rs, ns, as, ts], kr = {};
      kr[_i] = "complete", kr[Vu] = "incomplete attachment", kr[ju] = "incomplete dimensions", kr[zu] = "incomplete, missing attachment", kr[Hu] = "unsupported";
      function fs(e, t, u, x, w, E) {
        var g = { cur: null, next: null, dirty: false, setFBO: null }, C = ["rgba"], G = ["rgba4", "rgb565", "rgb5 a1"];
        t.ext_srgb && G.push("srgba"), t.ext_color_buffer_half_float && G.push("rgba16f", "rgb16f"), t.webgl_color_buffer_float && G.push("rgba32f");
        var I = ["uint8"];
        t.oes_texture_half_float && I.push("half float", "float16"), t.oes_texture_float && I.push("float", "float32");
        function k(D, H, X) {
          this.target = D, this.texture = H, this.renderbuffer = X;
          var le = 0, se = 0;
          H ? (le = H.width, se = H.height) : X && (le = X.width, se = X.height), this.width = le, this.height = se;
        }
        function P(D) {
          D && (D.texture && D.texture._texture.decRef(), D.renderbuffer && D.renderbuffer._renderbuffer.decRef());
        }
        function z(D, H, X) {
          if (D) if (D.texture) {
            var le = D.texture._texture, se = Math.max(1, le.width), W = Math.max(1, le.height);
            a(se === H && W === X, "inconsistent width/height for supplied texture"), le.refCount += 1;
          } else {
            var Q = D.renderbuffer._renderbuffer;
            a(Q.width === H && Q.height === X, "inconsistent width/height for renderbuffer"), Q.refCount += 1;
          }
        }
        function F(D, H) {
          H && (H.texture ? e.framebufferTexture2D(fr, D, H.target, H.texture._texture.texture, 0) : e.framebufferRenderbuffer(fr, D, Sn, H.renderbuffer._renderbuffer.renderbuffer));
        }
        function B(D) {
          var H = Tr, X = null, le = null, se = D;
          typeof D == "object" && (se = D.data, "target" in D && (H = D.target | 0)), a.type(se, "function", "invalid attachment data");
          var W = se._reglType;
          return W === "texture2d" ? (X = se, a(H === Tr)) : W === "textureCube" ? (X = se, a(H >= Rt && H < Rt + 6, "invalid cube map target")) : W === "renderbuffer" ? (le = se, H = Sn) : a.raise("invalid regl object for attachment"), new k(H, X, le);
        }
        function h(D, H, X, le, se) {
          if (X) {
            var W = x.create2D({ width: D, height: H, format: le, type: se });
            return W._texture.refCount = 0, new k(Tr, W, null);
          } else {
            var Q = w.create({ width: D, height: H, format: le });
            return Q._renderbuffer.refCount = 0, new k(Sn, null, Q);
          }
        }
        function T(D) {
          return D && (D.texture || D.renderbuffer);
        }
        function N(D, H, X) {
          D && (D.texture ? D.texture.resize(H, X) : D.renderbuffer && D.renderbuffer.resize(H, X), D.width = H, D.height = X);
        }
        var K = 0, O = {};
        function q() {
          this.id = K++, O[this.id] = this, this.framebuffer = e.createFramebuffer(), this.width = 0, this.height = 0, this.colorAttachments = [], this.depthAttachment = null, this.stencilAttachment = null, this.depthStencilAttachment = null;
        }
        function $(D) {
          D.colorAttachments.forEach(P), P(D.depthAttachment), P(D.stencilAttachment), P(D.depthStencilAttachment);
        }
        function ie(D) {
          var H = D.framebuffer;
          a(H, "must not double destroy framebuffer"), e.deleteFramebuffer(H), D.framebuffer = null, E.framebufferCount--, delete O[D.id];
        }
        function L(D) {
          var H;
          e.bindFramebuffer(fr, D.framebuffer);
          var X = D.colorAttachments;
          for (H = 0; H < X.length; ++H) F(vi + H, X[H]);
          for (H = X.length; H < u.maxColorAttachments; ++H) e.framebufferTexture2D(fr, vi + H, Tr, null, 0);
          e.framebufferTexture2D(fr, bi, Tr, null, 0), e.framebufferTexture2D(fr, hi, Tr, null, 0), e.framebufferTexture2D(fr, pi, Tr, null, 0), F(hi, D.depthAttachment), F(pi, D.stencilAttachment), F(bi, D.depthStencilAttachment);
          var le = e.checkFramebufferStatus(fr);
          !e.isContextLost() && le !== _i && a.raise("framebuffer configuration not supported, status = " + kr[le]), e.bindFramebuffer(fr, g.next ? g.next.framebuffer : null), g.cur = g.next, e.getError();
        }
        function S(D, H) {
          var X = new q();
          E.framebufferCount++;
          function le(W, Q) {
            var oe;
            a(g.next !== X, "can not update framebuffer which is currently in use");
            var ce = 0, ve = 0, Te = true, ge = true, pe = null, Fe = true, Ae = "rgba", Ce = "uint8", De = 1, Ne = null, Ie = null, Me = null, we = false;
            if (typeof W == "number") ce = W | 0, ve = Q | 0 || ce;
            else if (!W) ce = ve = 1;
            else {
              a.type(W, "object", "invalid arguments for framebuffer");
              var de = W;
              if ("shape" in de) {
                var Ue = de.shape;
                a(Array.isArray(Ue) && Ue.length >= 2, "invalid shape for framebuffer"), ce = Ue[0], ve = Ue[1];
              } else "radius" in de && (ce = ve = de.radius), "width" in de && (ce = de.width), "height" in de && (ve = de.height);
              ("color" in de || "colors" in de) && (pe = de.color || de.colors, Array.isArray(pe) && a(pe.length === 1 || t.webgl_draw_buffers, "multiple render targets not supported")), pe || ("colorCount" in de && (De = de.colorCount | 0, a(De > 0, "invalid color buffer count")), "colorTexture" in de && (Fe = !!de.colorTexture, Ae = "rgba4"), "colorType" in de && (Ce = de.colorType, Fe ? (a(t.oes_texture_float || !(Ce === "float" || Ce === "float32"), "you must enable OES_texture_float in order to use floating point framebuffer objects"), a(t.oes_texture_half_float || !(Ce === "half float" || Ce === "float16"), "you must enable OES_texture_half_float in order to use 16-bit floating point framebuffer objects")) : Ce === "half float" || Ce === "float16" ? (a(t.ext_color_buffer_half_float, "you must enable EXT_color_buffer_half_float to use 16-bit render buffers"), Ae = "rgba16f") : (Ce === "float" || Ce === "float32") && (a(t.webgl_color_buffer_float, "you must enable WEBGL_color_buffer_float in order to use 32-bit floating point renderbuffers"), Ae = "rgba32f"), a.oneOf(Ce, I, "invalid color type")), "colorFormat" in de && (Ae = de.colorFormat, C.indexOf(Ae) >= 0 ? Fe = true : G.indexOf(Ae) >= 0 ? Fe = false : a.optional(function() {
                Fe ? a.oneOf(de.colorFormat, C, "invalid color format for texture") : a.oneOf(de.colorFormat, G, "invalid color format for renderbuffer");
              }))), ("depthTexture" in de || "depthStencilTexture" in de) && (we = !!(de.depthTexture || de.depthStencilTexture), a(!we || t.webgl_depth_texture, "webgl_depth_texture extension not supported")), "depth" in de && (typeof de.depth == "boolean" ? Te = de.depth : (Ne = de.depth, ge = false)), "stencil" in de && (typeof de.stencil == "boolean" ? ge = de.stencil : (Ie = de.stencil, Te = false)), "depthStencil" in de && (typeof de.depthStencil == "boolean" ? Te = ge = de.depthStencil : (Me = de.depthStencil, Te = false, ge = false));
            }
            var _e = null, fe = null, he = null, be = null;
            if (Array.isArray(pe)) _e = pe.map(B);
            else if (pe) _e = [B(pe)];
            else for (_e = new Array(De), oe = 0; oe < De; ++oe) _e[oe] = h(ce, ve, Fe, Ae, Ce);
            a(t.webgl_draw_buffers || _e.length <= 1, "you must enable the WEBGL_draw_buffers extension in order to use multiple color buffers."), a(_e.length <= u.maxColorAttachments, "too many color attachments, not supported"), ce = ce || _e[0].width, ve = ve || _e[0].height, Ne ? fe = B(Ne) : Te && !ge && (fe = h(ce, ve, we, "depth", "uint32")), Ie ? he = B(Ie) : ge && !Te && (he = h(ce, ve, false, "stencil", "uint8")), Me ? be = B(Me) : !Ne && !Ie && ge && Te && (be = h(ce, ve, we, "depth stencil", "depth stencil")), a(!!Ne + !!Ie + !!Me <= 1, "invalid framebuffer configuration, can specify exactly one depth/stencil attachment");
            var Le = null;
            for (oe = 0; oe < _e.length; ++oe) if (z(_e[oe], ce, ve), a(!_e[oe] || _e[oe].texture && qu.indexOf(_e[oe].texture._texture.format) >= 0 || _e[oe].renderbuffer && is.indexOf(_e[oe].renderbuffer._renderbuffer.format) >= 0, "framebuffer color attachment " + oe + " is invalid"), _e[oe] && _e[oe].texture) {
              var nr = wn[_e[oe].texture._texture.format] * Ot[_e[oe].texture._texture.type];
              Le === null ? Le = nr : a(Le === nr, "all color attachments much have the same number of bits per pixel.");
            }
            return z(fe, ce, ve), a(!fe || fe.texture && fe.texture._texture.format === Yu || fe.renderbuffer && fe.renderbuffer._renderbuffer.format === Ju, "invalid depth attachment for framebuffer object"), z(he, ce, ve), a(!he || he.renderbuffer && he.renderbuffer._renderbuffer.format === es, "invalid stencil attachment for framebuffer object"), z(be, ce, ve), a(!be || be.texture && be.texture._texture.format === xi || be.renderbuffer && be.renderbuffer._renderbuffer.format === xi, "invalid depth-stencil attachment for framebuffer object"), $(X), X.width = ce, X.height = ve, X.colorAttachments = _e, X.depthAttachment = fe, X.stencilAttachment = he, X.depthStencilAttachment = be, le.color = _e.map(T), le.depth = T(fe), le.stencil = T(he), le.depthStencil = T(be), le.width = X.width, le.height = X.height, L(X), le;
          }
          function se(W, Q) {
            a(g.next !== X, "can not resize a framebuffer which is currently in use");
            var oe = Math.max(W | 0, 1), ce = Math.max(Q | 0 || oe, 1);
            if (oe === X.width && ce === X.height) return le;
            for (var ve = X.colorAttachments, Te = 0; Te < ve.length; ++Te) N(ve[Te], oe, ce);
            return N(X.depthAttachment, oe, ce), N(X.stencilAttachment, oe, ce), N(X.depthStencilAttachment, oe, ce), X.width = le.width = oe, X.height = le.height = ce, L(X), le;
          }
          return le(D, H), ye(le, { resize: se, _reglType: "framebuffer", _framebuffer: X, destroy: function() {
            ie(X), $(X);
          }, use: function(W) {
            g.setFBO({ framebuffer: le }, W);
          } });
        }
        function ee(D) {
          var H = Array(6);
          function X(se) {
            var W;
            a(H.indexOf(g.next) < 0, "can not update framebuffer which is currently in use");
            var Q = { color: null }, oe = 0, ce = null, ve = "rgba", Te = "uint8", ge = 1;
            if (typeof se == "number") oe = se | 0;
            else if (!se) oe = 1;
            else {
              a.type(se, "object", "invalid arguments for framebuffer");
              var pe = se;
              if ("shape" in pe) {
                var Fe = pe.shape;
                a(Array.isArray(Fe) && Fe.length >= 2, "invalid shape for framebuffer"), a(Fe[0] === Fe[1], "cube framebuffer must be square"), oe = Fe[0];
              } else "radius" in pe && (oe = pe.radius | 0), "width" in pe ? (oe = pe.width | 0, "height" in pe && a(pe.height === oe, "must be square")) : "height" in pe && (oe = pe.height | 0);
              ("color" in pe || "colors" in pe) && (ce = pe.color || pe.colors, Array.isArray(ce) && a(ce.length === 1 || t.webgl_draw_buffers, "multiple render targets not supported")), ce || ("colorCount" in pe && (ge = pe.colorCount | 0, a(ge > 0, "invalid color buffer count")), "colorType" in pe && (a.oneOf(pe.colorType, I, "invalid color type"), Te = pe.colorType), "colorFormat" in pe && (ve = pe.colorFormat, a.oneOf(pe.colorFormat, C, "invalid color format for texture"))), "depth" in pe && (Q.depth = pe.depth), "stencil" in pe && (Q.stencil = pe.stencil), "depthStencil" in pe && (Q.depthStencil = pe.depthStencil);
            }
            var Ae;
            if (ce) if (Array.isArray(ce)) for (Ae = [], W = 0; W < ce.length; ++W) Ae[W] = ce[W];
            else Ae = [ce];
            else {
              Ae = Array(ge);
              var Ce = { radius: oe, format: ve, type: Te };
              for (W = 0; W < ge; ++W) Ae[W] = x.createCube(Ce);
            }
            for (Q.color = Array(Ae.length), W = 0; W < Ae.length; ++W) {
              var De = Ae[W];
              a(typeof De == "function" && De._reglType === "textureCube", "invalid cube map"), oe = oe || De.width, a(De.width === oe && De.height === oe, "invalid cube map shape"), Q.color[W] = { target: Rt, data: Ae[W] };
            }
            for (W = 0; W < 6; ++W) {
              for (var Ne = 0; Ne < Ae.length; ++Ne) Q.color[Ne].target = Rt + W;
              W > 0 && (Q.depth = H[0].depth, Q.stencil = H[0].stencil, Q.depthStencil = H[0].depthStencil), H[W] ? H[W](Q) : H[W] = S(Q);
            }
            return ye(X, { width: oe, height: oe, color: Ae });
          }
          function le(se) {
            var W, Q = se | 0;
            if (a(Q > 0 && Q <= u.maxCubeMapSize, "invalid radius for cube fbo"), Q === X.width) return X;
            var oe = X.color;
            for (W = 0; W < oe.length; ++W) oe[W].resize(Q);
            for (W = 0; W < 6; ++W) H[W].resize(Q);
            return X.width = X.height = Q, X;
          }
          return X(D), ye(X, { faces: H, resize: le, _reglType: "framebufferCube", destroy: function() {
            H.forEach(function(se) {
              se.destroy();
            });
          } });
        }
        function j() {
          g.cur = null, g.next = null, g.dirty = true, We(O).forEach(function(D) {
            D.framebuffer = e.createFramebuffer(), L(D);
          });
        }
        return ye(g, { getFramebuffer: function(D) {
          if (typeof D == "function" && D._reglType === "framebuffer") {
            var H = D._framebuffer;
            if (H instanceof q) return H;
          }
          return null;
        }, create: S, createCube: ee, clear: function() {
          We(O).forEach(ie);
        }, restore: j });
      }
      var os = 5126, Ai = 34962, Gt = 34963, Ti = ["attributes", "elements", "offset", "count", "primitive", "instances"];
      function Ln() {
        this.state = 0, this.x = 0, this.y = 0, this.z = 0, this.w = 0, this.buffer = null, this.size = 0, this.normalized = false, this.type = os, this.offset = 0, this.stride = 0, this.divisor = 0;
      }
      function us(e, t, u, x, w, E, g) {
        for (var C = u.maxAttributes, G = new Array(C), I = 0; I < C; ++I) G[I] = new Ln();
        var k = 0, P = {}, z = { Record: Ln, scope: {}, state: G, currentVAO: null, targetVAO: null, restore: B() ? $ : function() {
        }, createVAO: ie, getVAO: T, destroyBuffer: F, setVAO: B() ? N : K, clear: B() ? O : function() {
        } };
        function F(L) {
          for (var S = 0; S < G.length; ++S) {
            var ee = G[S];
            ee.buffer === L && (e.disableVertexAttribArray(S), ee.buffer = null);
          }
        }
        function B() {
          return t.oes_vertex_array_object;
        }
        function h() {
          return t.angle_instanced_arrays;
        }
        function T(L) {
          return typeof L == "function" && L._vao ? L._vao : null;
        }
        function N(L) {
          if (L !== z.currentVAO) {
            var S = B();
            L ? S.bindVertexArrayOES(L.vao) : S.bindVertexArrayOES(null), z.currentVAO = L;
          }
        }
        function K(L) {
          if (L !== z.currentVAO) {
            if (L) L.bindAttrs();
            else {
              for (var S = h(), ee = 0; ee < G.length; ++ee) {
                var j = G[ee];
                j.buffer ? (e.enableVertexAttribArray(ee), j.buffer.bind(), e.vertexAttribPointer(ee, j.size, j.type, j.normalized, j.stride, j.offfset), S && j.divisor && S.vertexAttribDivisorANGLE(ee, j.divisor)) : (e.disableVertexAttribArray(ee), e.vertexAttrib4f(ee, j.x, j.y, j.z, j.w));
              }
              g.elements ? e.bindBuffer(Gt, g.elements.buffer.buffer) : e.bindBuffer(Gt, null);
            }
            z.currentVAO = L;
          }
        }
        function O() {
          We(P).forEach(function(L) {
            L.destroy();
          });
        }
        function q() {
          this.id = ++k, this.attributes = [], this.elements = null, this.ownsElements = false, this.count = 0, this.offset = 0, this.instances = -1, this.primitive = 4;
          var L = B();
          L ? this.vao = L.createVertexArrayOES() : this.vao = null, P[this.id] = this, this.buffers = [];
        }
        q.prototype.bindAttrs = function() {
          for (var L = h(), S = this.attributes, ee = 0; ee < S.length; ++ee) {
            var j = S[ee];
            j.buffer ? (e.enableVertexAttribArray(ee), e.bindBuffer(Ai, j.buffer.buffer), e.vertexAttribPointer(ee, j.size, j.type, j.normalized, j.stride, j.offset), L && j.divisor && L.vertexAttribDivisorANGLE(ee, j.divisor)) : (e.disableVertexAttribArray(ee), e.vertexAttrib4f(ee, j.x, j.y, j.z, j.w));
          }
          for (var D = S.length; D < C; ++D) e.disableVertexAttribArray(D);
          var H = E.getElements(this.elements);
          H ? e.bindBuffer(Gt, H.buffer.buffer) : e.bindBuffer(Gt, null);
        }, q.prototype.refresh = function() {
          var L = B();
          L && (L.bindVertexArrayOES(this.vao), this.bindAttrs(), z.currentVAO = null, L.bindVertexArrayOES(null));
        }, q.prototype.destroy = function() {
          if (this.vao) {
            var L = B();
            this === z.currentVAO && (z.currentVAO = null, L.bindVertexArrayOES(null)), L.deleteVertexArrayOES(this.vao), this.vao = null;
          }
          this.ownsElements && (this.elements.destroy(), this.elements = null, this.ownsElements = false), P[this.id] && (delete P[this.id], x.vaoCount -= 1);
        };
        function $() {
          var L = B();
          L && We(P).forEach(function(S) {
            S.refresh();
          });
        }
        function ie(L) {
          var S = new q();
          x.vaoCount += 1;
          function ee(j) {
            var D;
            if (Array.isArray(j)) D = j, S.elements && S.ownsElements && S.elements.destroy(), S.elements = null, S.ownsElements = false, S.offset = 0, S.count = 0, S.instances = -1, S.primitive = 4;
            else {
              if (a(typeof j == "object", "invalid arguments for create vao"), a("attributes" in j, "must specify attributes for vao"), j.elements) {
                var H = j.elements;
                S.ownsElements ? typeof H == "function" && H._reglType === "elements" ? (S.elements.destroy(), S.ownsElements = false) : (S.elements(H), S.ownsElements = false) : E.getElements(j.elements) ? (S.elements = j.elements, S.ownsElements = false) : (S.elements = E.create(j.elements), S.ownsElements = true);
              } else S.elements = null, S.ownsElements = false;
              D = j.attributes, S.offset = 0, S.count = -1, S.instances = -1, S.primitive = 4, S.elements && (S.count = S.elements._elements.vertCount, S.primitive = S.elements._elements.primType), "offset" in j && (S.offset = j.offset | 0), "count" in j && (S.count = j.count | 0), "instances" in j && (S.instances = j.instances | 0), "primitive" in j && (a(j.primitive in dr, "bad primitive type: " + j.primitive), S.primitive = dr[j.primitive]), a.optional(() => {
                for (var Te = Object.keys(j), ge = 0; ge < Te.length; ++ge) a(Ti.indexOf(Te[ge]) >= 0, 'invalid option for vao: "' + Te[ge] + '" valid options are ' + Ti);
              }), a(Array.isArray(D), "attributes must be an array");
            }
            a(D.length < C, "too many attributes"), a(D.length > 0, "must specify at least one attribute");
            var X = {}, le = S.attributes;
            le.length = D.length;
            for (var se = 0; se < D.length; ++se) {
              var W = D[se], Q = le[se] = new Ln(), oe = W.data || W;
              if (Array.isArray(oe) || Re(oe) || Ze(oe)) {
                var ce;
                S.buffers[se] && (ce = S.buffers[se], Re(oe) && ce._buffer.byteLength >= oe.byteLength ? ce.subdata(oe) : (ce.destroy(), S.buffers[se] = null)), S.buffers[se] || (ce = S.buffers[se] = w.create(W, Ai, false, true)), Q.buffer = w.getBuffer(ce), Q.size = Q.buffer.dimension | 0, Q.normalized = false, Q.type = Q.buffer.dtype, Q.offset = 0, Q.stride = 0, Q.divisor = 0, Q.state = 1, X[se] = 1;
              } else w.getBuffer(W) ? (Q.buffer = w.getBuffer(W), Q.size = Q.buffer.dimension | 0, Q.normalized = false, Q.type = Q.buffer.dtype, Q.offset = 0, Q.stride = 0, Q.divisor = 0, Q.state = 1) : w.getBuffer(W.buffer) ? (Q.buffer = w.getBuffer(W.buffer), Q.size = (+W.size || Q.buffer.dimension) | 0, Q.normalized = !!W.normalized || false, "type" in W ? (a.parameter(W.type, yr, "invalid buffer type"), Q.type = yr[W.type]) : Q.type = Q.buffer.dtype, Q.offset = (W.offset || 0) | 0, Q.stride = (W.stride || 0) | 0, Q.divisor = (W.divisor || 0) | 0, Q.state = 1, a(Q.size >= 1 && Q.size <= 4, "size must be between 1 and 4"), a(Q.offset >= 0, "invalid offset"), a(Q.stride >= 0 && Q.stride <= 255, "stride must be between 0 and 255"), a(Q.divisor >= 0, "divisor must be positive"), a(!Q.divisor || !!t.angle_instanced_arrays, "ANGLE_instanced_arrays must be enabled to use divisor")) : "x" in W ? (a(se > 0, "first attribute must not be a constant"), Q.x = +W.x || 0, Q.y = +W.y || 0, Q.z = +W.z || 0, Q.w = +W.w || 0, Q.state = 2) : a(false, "invalid attribute spec for location " + se);
            }
            for (var ve = 0; ve < S.buffers.length; ++ve) !X[ve] && S.buffers[ve] && (S.buffers[ve].destroy(), S.buffers[ve] = null);
            return S.refresh(), ee;
          }
          return ee.destroy = function() {
            for (var j = 0; j < S.buffers.length; ++j) S.buffers[j] && S.buffers[j].destroy();
            S.buffers.length = 0, S.ownsElements && (S.elements.destroy(), S.elements = null, S.ownsElements = false), S.destroy();
          }, ee._vao = S, ee._reglType = "vao", ee(L);
        }
        return z;
      }
      var gi = 35632, ss = 35633, cs = 35718, ls = 35721;
      function ds(e, t, u, x) {
        var w = {}, E = {};
        function g(h, T, N, K) {
          this.name = h, this.id = T, this.location = N, this.info = K;
        }
        function C(h, T) {
          for (var N = 0; N < h.length; ++N) if (h[N].id === T.id) {
            h[N].location = T.location;
            return;
          }
          h.push(T);
        }
        function G(h, T, N) {
          var K = h === gi ? w : E, O = K[T];
          if (!O) {
            var q = t.str(T);
            O = e.createShader(h), e.shaderSource(O, q), e.compileShader(O), a.shaderError(e, O, q, h, N), K[T] = O;
          }
          return O;
        }
        var I = {}, k = [], P = 0;
        function z(h, T) {
          this.id = P++, this.fragId = h, this.vertId = T, this.program = null, this.uniforms = [], this.attributes = [], this.refCount = 1, x.profile && (this.stats = { uniformsCount: 0, attributesCount: 0 });
        }
        function F(h, T, N) {
          var K, O, q = G(gi, h.fragId), $ = G(ss, h.vertId), ie = h.program = e.createProgram();
          if (e.attachShader(ie, q), e.attachShader(ie, $), N) for (K = 0; K < N.length; ++K) {
            var L = N[K];
            e.bindAttribLocation(ie, L[0], L[1]);
          }
          e.linkProgram(ie), a.linkError(e, ie, t.str(h.fragId), t.str(h.vertId), T);
          var S = e.getProgramParameter(ie, cs);
          x.profile && (h.stats.uniformsCount = S);
          var ee = h.uniforms;
          for (K = 0; K < S; ++K) if (O = e.getActiveUniform(ie, K), O) if (O.size > 1) for (var j = 0; j < O.size; ++j) {
            var D = O.name.replace("[0]", "[" + j + "]");
            C(ee, new g(D, t.id(D), e.getUniformLocation(ie, D), O));
          }
          else C(ee, new g(O.name, t.id(O.name), e.getUniformLocation(ie, O.name), O));
          var H = e.getProgramParameter(ie, ls);
          x.profile && (h.stats.attributesCount = H);
          var X = h.attributes;
          for (K = 0; K < H; ++K) O = e.getActiveAttrib(ie, K), O && C(X, new g(O.name, t.id(O.name), e.getAttribLocation(ie, O.name), O));
        }
        x.profile && (u.getMaxUniformsCount = function() {
          var h = 0;
          return k.forEach(function(T) {
            T.stats.uniformsCount > h && (h = T.stats.uniformsCount);
          }), h;
        }, u.getMaxAttributesCount = function() {
          var h = 0;
          return k.forEach(function(T) {
            T.stats.attributesCount > h && (h = T.stats.attributesCount);
          }), h;
        });
        function B() {
          w = {}, E = {};
          for (var h = 0; h < k.length; ++h) F(k[h], null, k[h].attributes.map(function(T) {
            return [T.location, T.name];
          }));
        }
        return { clear: function() {
          var h = e.deleteShader.bind(e);
          We(w).forEach(h), w = {}, We(E).forEach(h), E = {}, k.forEach(function(T) {
            e.deleteProgram(T.program);
          }), k.length = 0, I = {}, u.shaderCount = 0;
        }, program: function(h, T, N, K) {
          a.command(h >= 0, "missing vertex shader", N), a.command(T >= 0, "missing fragment shader", N);
          var O = I[T];
          O || (O = I[T] = {});
          var q = O[h];
          if (q && (q.refCount++, !K)) return q;
          var $ = new z(T, h);
          return u.shaderCount++, F($, N, K), q || (O[h] = $), k.push($), ye($, { destroy: function() {
            if ($.refCount--, $.refCount <= 0) {
              e.deleteProgram($.program);
              var ie = k.indexOf($);
              k.splice(ie, 1), u.shaderCount--;
            }
            O[$.vertId].refCount <= 0 && (e.deleteShader(E[$.vertId]), delete E[$.vertId], delete I[$.fragId][$.vertId]), Object.keys(I[$.fragId]).length || (e.deleteShader(w[$.fragId]), delete w[$.fragId], delete I[$.fragId]);
          } });
        }, restore: B, shader: G, frag: -1, vert: -1 };
      }
      var ms = 6408, rt = 5121, vs = 3333, Ct = 5126;
      function hs(e, t, u, x, w, E, g) {
        function C(k) {
          var P;
          t.next === null ? (a(w.preserveDrawingBuffer, 'you must create a webgl context with "preserveDrawingBuffer":true in order to read pixels from the drawing buffer'), P = rt) : (a(t.next.colorAttachments[0].texture !== null, "You cannot read from a renderbuffer"), P = t.next.colorAttachments[0].texture._texture.type, a.optional(function() {
            E.oes_texture_float ? (a(P === rt || P === Ct, "Reading from a framebuffer is only allowed for the types 'uint8' and 'float'"), P === Ct && a(g.readFloat, "Reading 'float' values is not permitted in your browser. For a fallback, please see: https://www.npmjs.com/package/glsl-read-float")) : a(P === rt, "Reading from a framebuffer is only allowed for the type 'uint8'");
          }));
          var z = 0, F = 0, B = x.framebufferWidth, h = x.framebufferHeight, T = null;
          Re(k) ? T = k : k && (a.type(k, "object", "invalid arguments to regl.read()"), z = k.x | 0, F = k.y | 0, a(z >= 0 && z < x.framebufferWidth, "invalid x offset for regl.read"), a(F >= 0 && F < x.framebufferHeight, "invalid y offset for regl.read"), B = (k.width || x.framebufferWidth - z) | 0, h = (k.height || x.framebufferHeight - F) | 0, T = k.data || null), T && (P === rt ? a(T instanceof Uint8Array, "buffer must be 'Uint8Array' when reading from a framebuffer of type 'uint8'") : P === Ct && a(T instanceof Float32Array, "buffer must be 'Float32Array' when reading from a framebuffer of type 'float'")), a(B > 0 && B + z <= x.framebufferWidth, "invalid width for read pixels"), a(h > 0 && h + F <= x.framebufferHeight, "invalid height for read pixels"), u();
          var N = B * h * 4;
          return T || (P === rt ? T = new Uint8Array(N) : P === Ct && (T = T || new Float32Array(N))), a.isTypedArray(T, "data buffer for regl.read() must be a typedarray"), a(T.byteLength >= N, "data buffer for regl.read() too small"), e.pixelStorei(vs, 4), e.readPixels(z, F, B, h, ms, P, T), T;
        }
        function G(k) {
          var P;
          return t.setFBO({ framebuffer: k.framebuffer }, function() {
            P = C(k);
          }), P;
        }
        function I(k) {
          return !k || !("framebuffer" in k) ? C(k) : G(k);
        }
        return I;
      }
      function Mr(e) {
        return Array.prototype.slice.call(e);
      }
      function Ur(e) {
        return Mr(e).join("");
      }
      function ps() {
        var e = 0, t = [], u = [];
        function x(P) {
          for (var z = 0; z < u.length; ++z) if (u[z] === P) return t[z];
          var F = "g" + e++;
          return t.push(F), u.push(P), F;
        }
        function w() {
          var P = [];
          function z() {
            P.push.apply(P, Mr(arguments));
          }
          var F = [];
          function B() {
            var h = "v" + e++;
            return F.push(h), arguments.length > 0 && (P.push(h, "="), P.push.apply(P, Mr(arguments)), P.push(";")), h;
          }
          return ye(z, { def: B, toString: function() {
            return Ur([F.length > 0 ? "var " + F.join(",") + ";" : "", Ur(P)]);
          } });
        }
        function E() {
          var P = w(), z = w(), F = P.toString, B = z.toString;
          function h(T, N) {
            z(T, N, "=", P.def(T, N), ";");
          }
          return ye(function() {
            P.apply(P, Mr(arguments));
          }, { def: P.def, entry: P, exit: z, save: h, set: function(T, N, K) {
            h(T, N), P(T, N, "=", K, ";");
          }, toString: function() {
            return F() + B();
          } });
        }
        function g() {
          var P = Ur(arguments), z = E(), F = E(), B = z.toString, h = F.toString;
          return ye(z, { then: function() {
            return z.apply(z, Mr(arguments)), this;
          }, else: function() {
            return F.apply(F, Mr(arguments)), this;
          }, toString: function() {
            var T = h();
            return T && (T = "else{" + T + "}"), Ur(["if(", P, "){", B(), "}", T]);
          } });
        }
        var C = w(), G = {};
        function I(P, z) {
          var F = [];
          function B() {
            var O = "a" + F.length;
            return F.push(O), O;
          }
          z = z || 0;
          for (var h = 0; h < z; ++h) B();
          var T = E(), N = T.toString, K = G[P] = ye(T, { arg: B, toString: function() {
            return Ur(["function(", F.join(), "){", N(), "}"]);
          } });
          return K;
        }
        function k() {
          var P = ['"use strict";', C, "return {"];
          Object.keys(G).forEach(function(B) {
            P.push('"', B, '":', G[B].toString(), ",");
          }), P.push("}");
          var z = Ur(P).replace(/;/g, `;
`).replace(/}/g, `}
`).replace(/{/g, `{
`), F = Function.apply(null, t.concat(z));
          return F.apply(null, u);
        }
        return { global: C, link: x, block: w, proc: I, scope: E, cond: g, compile: k };
      }
      var Vr = "xyzw".split(""), Si = 5121, zr = 1, Rn = 2, On = 0, Gn = 1, Cn = 2, Fn = 3, Ft = 4, wi = 5, Li = 6, Ri = "dither", Oi = "blend.enable", Gi = "blend.color", Dn = "blend.equation", Nn = "blend.func", Ci = "depth.enable", Fi = "depth.func", Di = "depth.range", Ni = "depth.mask", Bn = "colorMask", Bi = "cull.enable", Ii = "cull.face", In = "frontFace", Pn = "lineWidth", Pi = "polygonOffset.enable", kn = "polygonOffset.offset", ki = "sample.alpha", Mi = "sample.enable", Mn = "sample.coverage", Ui = "stencil.enable", Vi = "stencil.mask", Un = "stencil.func", Vn = "stencil.opFront", tt = "stencil.opBack", zi = "scissor.enable", Dt = "scissor.box", or = "viewport", nt = "profile", gr = "framebuffer", at = "vert", it = "frag", Sr = "elements", wr = "primitive", Lr = "count", Nt = "offset", Bt = "instances", ft = "vao", zn = "Width", jn = "Height", jr = gr + zn, Hr = gr + jn, bs = or + zn, _s = or + jn, ji = "drawingBuffer", Hi = ji + zn, Xi = ji + jn, ys = [Nn, Dn, Un, Vn, tt, Mn, or, Dt, kn], Xr = 34962, Hn = 34963, Es = 35632, xs = 35633, $i = 3553, As = 34067, Ts = 2884, gs = 3042, Ss = 3024, ws = 2960, Ls = 2929, Rs = 3089, Os = 32823, Gs = 32926, Cs = 32928, Xn = 5126, It = 35664, Pt = 35665, kt = 35666, $n = 5124, Mt = 35667, Ut = 35668, Vt = 35669, Wn = 35670, zt = 35671, jt = 35672, Ht = 35673, ot = 35674, ut = 35675, st = 35676, ct = 35678, lt = 35680, Yn = 4, dt = 1028, Rr = 1029, Wi = 2304, qn = 2305, Fs = 32775, Ds = 32776, Ns = 519, vr = 7680, Yi = 0, qi = 1, Qi = 32774, Bs = 513, Ki = 36160, Is = 36064, tr = { 0: 0, 1: 1, zero: 0, one: 1, "src color": 768, "one minus src color": 769, "src alpha": 770, "one minus src alpha": 771, "dst color": 774, "one minus dst color": 775, "dst alpha": 772, "one minus dst alpha": 773, "constant color": 32769, "one minus constant color": 32770, "constant alpha": 32771, "one minus constant alpha": 32772, "src alpha saturate": 776 }, Zi = ["constant color, constant alpha", "one minus constant color, constant alpha", "constant color, one minus constant alpha", "one minus constant color, one minus constant alpha", "constant alpha, constant color", "constant alpha, one minus constant color", "one minus constant alpha, constant color", "one minus constant alpha, one minus constant color"], $r = { never: 512, less: 513, "<": 513, equal: 514, "=": 514, "==": 514, "===": 514, lequal: 515, "<=": 515, greater: 516, ">": 516, notequal: 517, "!=": 517, "!==": 517, gequal: 518, ">=": 518, always: 519 }, hr = { 0: 0, zero: 0, keep: 7680, replace: 7681, increment: 7682, decrement: 7683, "increment wrap": 34055, "decrement wrap": 34056, invert: 5386 }, Ji = { frag: Es, vert: xs }, Qn = { cw: Wi, ccw: qn };
      function Xt(e) {
        return Array.isArray(e) || Re(e) || Ze(e);
      }
      function ef(e) {
        return e.sort(function(t, u) {
          return t === or ? -1 : u === or ? 1 : t < u ? -1 : 1;
        });
      }
      function Be(e, t, u, x) {
        this.thisDep = e, this.contextDep = t, this.propDep = u, this.append = x;
      }
      function pr(e) {
        return e && !(e.thisDep || e.contextDep || e.propDep);
      }
      function Ge(e) {
        return new Be(false, false, false, e);
      }
      function ze(e, t) {
        var u = e.type;
        if (u === On) {
          var x = e.data.length;
          return new Be(true, x >= 1, x >= 2, t);
        } else if (u === Ft) {
          var w = e.data;
          return new Be(w.thisDep, w.contextDep, w.propDep, t);
        } else {
          if (u === wi) return new Be(false, false, false, t);
          if (u === Li) {
            for (var E = false, g = false, C = false, G = 0; G < e.data.length; ++G) {
              var I = e.data[G];
              if (I.type === Gn) C = true;
              else if (I.type === Cn) g = true;
              else if (I.type === Fn) E = true;
              else if (I.type === On) {
                E = true;
                var k = I.data;
                k >= 1 && (g = true), k >= 2 && (C = true);
              } else I.type === Ft && (E = E || I.data.thisDep, g = g || I.data.contextDep, C = C || I.data.propDep);
            }
            return new Be(E, g, C, t);
          } else return new Be(u === Fn, u === Cn, u === Gn, t);
        }
      }
      var rf = new Be(false, false, false, function() {
      });
      function Ps(e, t, u, x, w, E, g, C, G, I, k, P, z, F, B) {
        var h = I.Record, T = { add: 32774, subtract: 32778, "reverse subtract": 32779 };
        u.ext_blend_minmax && (T.min = Fs, T.max = Ds);
        var N = u.angle_instanced_arrays, K = u.webgl_draw_buffers, O = u.oes_vertex_array_object, q = { dirty: true, profile: B.profile }, $ = {}, ie = [], L = {}, S = {};
        function ee(i) {
          return i.replace(".", "_");
        }
        function j(i, r, c) {
          var v = ee(i);
          ie.push(i), $[v] = q[v] = !!c, L[v] = r;
        }
        function D(i, r, c) {
          var v = ee(i);
          ie.push(i), Array.isArray(c) ? (q[v] = c.slice(), $[v] = c.slice()) : q[v] = $[v] = c, S[v] = r;
        }
        j(Ri, Ss), j(Oi, gs), D(Gi, "blendColor", [0, 0, 0, 0]), D(Dn, "blendEquationSeparate", [Qi, Qi]), D(Nn, "blendFuncSeparate", [qi, Yi, qi, Yi]), j(Ci, Ls, true), D(Fi, "depthFunc", Bs), D(Di, "depthRange", [0, 1]), D(Ni, "depthMask", true), D(Bn, Bn, [true, true, true, true]), j(Bi, Ts), D(Ii, "cullFace", Rr), D(In, In, qn), D(Pn, Pn, 1), j(Pi, Os), D(kn, "polygonOffset", [0, 0]), j(ki, Gs), j(Mi, Cs), D(Mn, "sampleCoverage", [1, false]), j(Ui, ws), D(Vi, "stencilMask", -1), D(Un, "stencilFunc", [Ns, 0, -1]), D(Vn, "stencilOpSeparate", [dt, vr, vr, vr]), D(tt, "stencilOpSeparate", [Rr, vr, vr, vr]), j(zi, Rs), D(Dt, "scissor", [0, 0, e.drawingBufferWidth, e.drawingBufferHeight]), D(or, or, [0, 0, e.drawingBufferWidth, e.drawingBufferHeight]);
        var H = { gl: e, context: z, strings: t, next: $, current: q, draw: P, elements: E, buffer: w, shader: k, attributes: I.state, vao: I, uniforms: G, framebuffer: C, extensions: u, timer: F, isBufferArgs: Xt }, X = { primTypes: dr, compareFuncs: $r, blendFuncs: tr, blendEquations: T, stencilOps: hr, glTypes: yr, orientationType: Qn };
        a.optional(function() {
          H.isArrayLike = Se;
        }), K && (X.backBuffer = [Rr], X.drawBuffer = $e(x.maxDrawbuffers, function(i) {
          return i === 0 ? [0] : $e(i, function(r) {
            return Is + r;
          });
        }));
        var le = 0;
        function se() {
          var i = ps(), r = i.link, c = i.global;
          i.id = le++, i.batchId = "0";
          var v = r(H), b = i.shared = { props: "a0" };
          Object.keys(H).forEach(function(s) {
            b[s] = c.def(v, ".", s);
          }), a.optional(function() {
            i.CHECK = r(a), i.commandStr = a.guessCommand(), i.command = r(i.commandStr), i.assert = function(s, f, p) {
              s("if(!(", f, "))", this.CHECK, ".commandRaise(", r(p), ",", this.command, ");");
            }, X.invalidBlendCombinations = Zi;
          });
          var d = i.next = {}, l = i.current = {};
          Object.keys(S).forEach(function(s) {
            Array.isArray(q[s]) && (d[s] = c.def(b.next, ".", s), l[s] = c.def(b.current, ".", s));
          });
          var m = i.constants = {};
          Object.keys(X).forEach(function(s) {
            m[s] = c.def(JSON.stringify(X[s]));
          }), i.invoke = function(s, f) {
            switch (f.type) {
              case On:
                var p = ["this", b.context, b.props, i.batchId];
                return s.def(r(f.data), ".call(", p.slice(0, Math.max(f.data.length + 1, 4)), ")");
              case Gn:
                return s.def(b.props, f.data);
              case Cn:
                return s.def(b.context, f.data);
              case Fn:
                return s.def("this", f.data);
              case Ft:
                return f.data.append(i, s), f.data.ref;
              case wi:
                return f.data.toString();
              case Li:
                return f.data.map(function(_) {
                  return i.invoke(s, _);
                });
            }
          }, i.attribCache = {};
          var n = {};
          return i.scopeAttrib = function(s) {
            var f = t.id(s);
            if (f in n) return n[f];
            var p = I.scope[f];
            p || (p = I.scope[f] = new h());
            var _ = n[f] = r(p);
            return _;
          }, i;
        }
        function W(i) {
          var r = i.static, c = i.dynamic, v;
          if (nt in r) {
            var b = !!r[nt];
            v = Ge(function(l, m) {
              return b;
            }), v.enable = b;
          } else if (nt in c) {
            var d = c[nt];
            v = ze(d, function(l, m) {
              return l.invoke(m, d);
            });
          }
          return v;
        }
        function Q(i, r) {
          var c = i.static, v = i.dynamic;
          if (gr in c) {
            var b = c[gr];
            return b ? (b = C.getFramebuffer(b), a.command(b, "invalid framebuffer object"), Ge(function(l, m) {
              var n = l.link(b), s = l.shared;
              m.set(s.framebuffer, ".next", n);
              var f = s.context;
              return m.set(f, "." + jr, n + ".width"), m.set(f, "." + Hr, n + ".height"), n;
            })) : Ge(function(l, m) {
              var n = l.shared;
              m.set(n.framebuffer, ".next", "null");
              var s = n.context;
              return m.set(s, "." + jr, s + "." + Hi), m.set(s, "." + Hr, s + "." + Xi), "null";
            });
          } else if (gr in v) {
            var d = v[gr];
            return ze(d, function(l, m) {
              var n = l.invoke(m, d), s = l.shared, f = s.framebuffer, p = m.def(f, ".getFramebuffer(", n, ")");
              a.optional(function() {
                l.assert(m, "!" + n + "||" + p, "invalid framebuffer object");
              }), m.set(f, ".next", p);
              var _ = s.context;
              return m.set(_, "." + jr, p + "?" + p + ".width:" + _ + "." + Hi), m.set(_, "." + Hr, p + "?" + p + ".height:" + _ + "." + Xi), p;
            });
          } else return null;
        }
        function oe(i, r, c) {
          var v = i.static, b = i.dynamic;
          function d(n) {
            if (n in v) {
              var s = v[n];
              a.commandType(s, "object", "invalid " + n, c.commandStr);
              var f = true, p = s.x | 0, _ = s.y | 0, R, U;
              return "width" in s ? (R = s.width | 0, a.command(R >= 0, "invalid " + n, c.commandStr)) : f = false, "height" in s ? (U = s.height | 0, a.command(U >= 0, "invalid " + n, c.commandStr)) : f = false, new Be(!f && r && r.thisDep, !f && r && r.contextDep, !f && r && r.propDep, function(M, ne) {
                var Z = M.shared.context, re = R;
                "width" in s || (re = ne.def(Z, ".", jr, "-", p));
                var te = U;
                return "height" in s || (te = ne.def(Z, ".", Hr, "-", _)), [p, _, re, te];
              });
            } else if (n in b) {
              var V = b[n], Y = ze(V, function(M, ne) {
                var Z = M.invoke(ne, V);
                a.optional(function() {
                  M.assert(ne, Z + "&&typeof " + Z + '==="object"', "invalid " + n);
                });
                var re = M.shared.context, te = ne.def(Z, ".x|0"), ae = ne.def(Z, ".y|0"), ue = ne.def('"width" in ', Z, "?", Z, ".width|0:", "(", re, ".", jr, "-", te, ")"), xe = ne.def('"height" in ', Z, "?", Z, ".height|0:", "(", re, ".", Hr, "-", ae, ")");
                return a.optional(function() {
                  M.assert(ne, ue + ">=0&&" + xe + ">=0", "invalid " + n);
                }), [te, ae, ue, xe];
              });
              return r && (Y.thisDep = Y.thisDep || r.thisDep, Y.contextDep = Y.contextDep || r.contextDep, Y.propDep = Y.propDep || r.propDep), Y;
            } else return r ? new Be(r.thisDep, r.contextDep, r.propDep, function(M, ne) {
              var Z = M.shared.context;
              return [0, 0, ne.def(Z, ".", jr), ne.def(Z, ".", Hr)];
            }) : null;
          }
          var l = d(or);
          if (l) {
            var m = l;
            l = new Be(l.thisDep, l.contextDep, l.propDep, function(n, s) {
              var f = m.append(n, s), p = n.shared.context;
              return s.set(p, "." + bs, f[2]), s.set(p, "." + _s, f[3]), f;
            });
          }
          return { viewport: l, scissor_box: d(Dt) };
        }
        function ce(i, r) {
          var c = i.static, v = typeof c[it] == "string" && typeof c[at] == "string";
          if (v) {
            if (Object.keys(r.dynamic).length > 0) return null;
            var b = r.static, d = Object.keys(b);
            if (d.length > 0 && typeof b[d[0]] == "number") {
              for (var l = [], m = 0; m < d.length; ++m) a(typeof b[d[m]] == "number", "must specify all vertex attribute locations when using vaos"), l.push([b[d[m]] | 0, d[m]]);
              return l;
            }
          }
          return null;
        }
        function ve(i, r, c) {
          var v = i.static, b = i.dynamic;
          function d(f) {
            if (f in v) {
              var p = t.id(v[f]);
              a.optional(function() {
                k.shader(Ji[f], p, a.guessCommand());
              });
              var _ = Ge(function() {
                return p;
              });
              return _.id = p, _;
            } else if (f in b) {
              var R = b[f];
              return ze(R, function(U, V) {
                var Y = U.invoke(V, R), M = V.def(U.shared.strings, ".id(", Y, ")");
                return a.optional(function() {
                  V(U.shared.shader, ".shader(", Ji[f], ",", M, ",", U.command, ");");
                }), M;
              });
            }
            return null;
          }
          var l = d(it), m = d(at), n = null, s;
          return pr(l) && pr(m) ? (n = k.program(m.id, l.id, null, c), s = Ge(function(f, p) {
            return f.link(n);
          })) : s = new Be(l && l.thisDep || m && m.thisDep, l && l.contextDep || m && m.contextDep, l && l.propDep || m && m.propDep, function(f, p) {
            var _ = f.shared.shader, R;
            l ? R = l.append(f, p) : R = p.def(_, ".", it);
            var U;
            m ? U = m.append(f, p) : U = p.def(_, ".", at);
            var V = _ + ".program(" + U + "," + R;
            return a.optional(function() {
              V += "," + f.command;
            }), p.def(V + ")");
          }), { frag: l, vert: m, progVar: s, program: n };
        }
        function Te(i, r) {
          var c = i.static, v = i.dynamic, b = {}, d = false;
          function l() {
            if (ft in c) {
              var ne = c[ft];
              return ne !== null && I.getVAO(ne) === null && (ne = I.createVAO(ne)), d = true, b.vao = ne, Ge(function(re) {
                var te = I.getVAO(ne);
                return te ? re.link(te) : "null";
              });
            } else if (ft in v) {
              d = true;
              var Z = v[ft];
              return ze(Z, function(re, te) {
                var ae = re.invoke(te, Z);
                return te.def(re.shared.vao + ".getVAO(" + ae + ")");
              });
            }
            return null;
          }
          var m = l(), n = false;
          function s() {
            if (Sr in c) {
              var ne = c[Sr];
              if (b.elements = ne, Xt(ne)) {
                var Z = b.elements = E.create(ne, true);
                ne = E.getElements(Z), n = true;
              } else ne && (ne = E.getElements(ne), n = true, a.command(ne, "invalid elements", r.commandStr));
              var re = Ge(function(ae, ue) {
                if (ne) {
                  var xe = ae.link(ne);
                  return ae.ELEMENTS = xe, xe;
                }
                return ae.ELEMENTS = null, null;
              });
              return re.value = ne, re;
            } else if (Sr in v) {
              n = true;
              var te = v[Sr];
              return ze(te, function(ae, ue) {
                var xe = ae.shared, Pe = xe.isBufferArgs, ur = xe.elements, sr = ae.invoke(ue, te), cr = ue.def("null"), Ve = ue.def(Pe, "(", sr, ")"), ar = ae.cond(Ve).then(cr, "=", ur, ".createStream(", sr, ");").else(cr, "=", ur, ".getElements(", sr, ");");
                return a.optional(function() {
                  ae.assert(ar.else, "!" + sr + "||" + cr, "invalid elements");
                }), ue.entry(ar), ue.exit(ae.cond(Ve).then(ur, ".destroyStream(", cr, ");")), ae.ELEMENTS = cr, cr;
              });
            } else if (d) return new Be(m.thisDep, m.contextDep, m.propDep, function(ae, ue) {
              return ue.def(ae.shared.vao + ".currentVAO?" + ae.shared.elements + ".getElements(" + ae.shared.vao + ".currentVAO.elements):null");
            });
            return null;
          }
          var f = s();
          function p() {
            if (wr in c) {
              var ne = c[wr];
              return b.primitive = ne, a.commandParameter(ne, dr, "invalid primitve", r.commandStr), Ge(function(re, te) {
                return dr[ne];
              });
            } else if (wr in v) {
              var Z = v[wr];
              return ze(Z, function(re, te) {
                var ae = re.constants.primTypes, ue = re.invoke(te, Z);
                return a.optional(function() {
                  re.assert(te, ue + " in " + ae, "invalid primitive, must be one of " + Object.keys(dr));
                }), te.def(ae, "[", ue, "]");
              });
            } else {
              if (n) return pr(f) ? f.value ? Ge(function(re, te) {
                return te.def(re.ELEMENTS, ".primType");
              }) : Ge(function() {
                return Yn;
              }) : new Be(f.thisDep, f.contextDep, f.propDep, function(re, te) {
                var ae = re.ELEMENTS;
                return te.def(ae, "?", ae, ".primType:", Yn);
              });
              if (d) return new Be(m.thisDep, m.contextDep, m.propDep, function(re, te) {
                return te.def(re.shared.vao + ".currentVAO?" + re.shared.vao + ".currentVAO.primitive:" + Yn);
              });
            }
            return null;
          }
          function _(ne, Z) {
            if (ne in c) {
              var re = c[ne] | 0;
              return Z ? b.offset = re : b.instances = re, a.command(!Z || re >= 0, "invalid " + ne, r.commandStr), Ge(function(ae, ue) {
                return Z && (ae.OFFSET = re), re;
              });
            } else if (ne in v) {
              var te = v[ne];
              return ze(te, function(ae, ue) {
                var xe = ae.invoke(ue, te);
                return Z && (ae.OFFSET = xe, a.optional(function() {
                  ae.assert(ue, xe + ">=0", "invalid " + ne);
                })), xe;
              });
            } else if (Z) {
              if (n) return Ge(function(ae, ue) {
                return ae.OFFSET = 0, 0;
              });
              if (d) return new Be(m.thisDep, m.contextDep, m.propDep, function(ae, ue) {
                return ue.def(ae.shared.vao + ".currentVAO?" + ae.shared.vao + ".currentVAO.offset:0");
              });
            } else if (d) return new Be(m.thisDep, m.contextDep, m.propDep, function(ae, ue) {
              return ue.def(ae.shared.vao + ".currentVAO?" + ae.shared.vao + ".currentVAO.instances:-1");
            });
            return null;
          }
          var R = _(Nt, true);
          function U() {
            if (Lr in c) {
              var ne = c[Lr] | 0;
              return b.count = ne, a.command(typeof ne == "number" && ne >= 0, "invalid vertex count", r.commandStr), Ge(function() {
                return ne;
              });
            } else if (Lr in v) {
              var Z = v[Lr];
              return ze(Z, function(ue, xe) {
                var Pe = ue.invoke(xe, Z);
                return a.optional(function() {
                  ue.assert(xe, "typeof " + Pe + '==="number"&&' + Pe + ">=0&&" + Pe + "===(" + Pe + "|0)", "invalid vertex count");
                }), Pe;
              });
            } else if (n) if (pr(f)) {
              if (f) return R ? new Be(R.thisDep, R.contextDep, R.propDep, function(ue, xe) {
                var Pe = xe.def(ue.ELEMENTS, ".vertCount-", ue.OFFSET);
                return a.optional(function() {
                  ue.assert(xe, Pe + ">=0", "invalid vertex offset/element buffer too small");
                }), Pe;
              }) : Ge(function(ue, xe) {
                return xe.def(ue.ELEMENTS, ".vertCount");
              });
              var re = Ge(function() {
                return -1;
              });
              return a.optional(function() {
                re.MISSING = true;
              }), re;
            } else {
              var te = new Be(f.thisDep || R.thisDep, f.contextDep || R.contextDep, f.propDep || R.propDep, function(ue, xe) {
                var Pe = ue.ELEMENTS;
                return ue.OFFSET ? xe.def(Pe, "?", Pe, ".vertCount-", ue.OFFSET, ":-1") : xe.def(Pe, "?", Pe, ".vertCount:-1");
              });
              return a.optional(function() {
                te.DYNAMIC = true;
              }), te;
            }
            else if (d) {
              var ae = new Be(m.thisDep, m.contextDep, m.propDep, function(ue, xe) {
                return xe.def(ue.shared.vao, ".currentVAO?", ue.shared.vao, ".currentVAO.count:-1");
              });
              return ae;
            }
            return null;
          }
          var V = p(), Y = U(), M = _(Bt, false);
          return { elements: f, primitive: V, count: Y, instances: M, offset: R, vao: m, vaoActive: d, elementsActive: n, static: b };
        }
        function ge(i, r) {
          var c = i.static, v = i.dynamic, b = {};
          return ie.forEach(function(d) {
            var l = ee(d);
            function m(n, s) {
              if (d in c) {
                var f = n(c[d]);
                b[l] = Ge(function() {
                  return f;
                });
              } else if (d in v) {
                var p = v[d];
                b[l] = ze(p, function(_, R) {
                  return s(_, R, _.invoke(R, p));
                });
              }
            }
            switch (d) {
              case Bi:
              case Oi:
              case Ri:
              case Ui:
              case Ci:
              case zi:
              case Pi:
              case ki:
              case Mi:
              case Ni:
                return m(function(n) {
                  return a.commandType(n, "boolean", d, r.commandStr), n;
                }, function(n, s, f) {
                  return a.optional(function() {
                    n.assert(s, "typeof " + f + '==="boolean"', "invalid flag " + d, n.commandStr);
                  }), f;
                });
              case Fi:
                return m(function(n) {
                  return a.commandParameter(n, $r, "invalid " + d, r.commandStr), $r[n];
                }, function(n, s, f) {
                  var p = n.constants.compareFuncs;
                  return a.optional(function() {
                    n.assert(s, f + " in " + p, "invalid " + d + ", must be one of " + Object.keys($r));
                  }), s.def(p, "[", f, "]");
                });
              case Di:
                return m(function(n) {
                  return a.command(Se(n) && n.length === 2 && typeof n[0] == "number" && typeof n[1] == "number" && n[0] <= n[1], "depth range is 2d array", r.commandStr), n;
                }, function(n, s, f) {
                  a.optional(function() {
                    n.assert(s, n.shared.isArrayLike + "(" + f + ")&&" + f + ".length===2&&typeof " + f + '[0]==="number"&&typeof ' + f + '[1]==="number"&&' + f + "[0]<=" + f + "[1]", "depth range must be a 2d array");
                  });
                  var p = s.def("+", f, "[0]"), _ = s.def("+", f, "[1]");
                  return [p, _];
                });
              case Nn:
                return m(function(n) {
                  a.commandType(n, "object", "blend.func", r.commandStr);
                  var s = "srcRGB" in n ? n.srcRGB : n.src, f = "srcAlpha" in n ? n.srcAlpha : n.src, p = "dstRGB" in n ? n.dstRGB : n.dst, _ = "dstAlpha" in n ? n.dstAlpha : n.dst;
                  return a.commandParameter(s, tr, l + ".srcRGB", r.commandStr), a.commandParameter(f, tr, l + ".srcAlpha", r.commandStr), a.commandParameter(p, tr, l + ".dstRGB", r.commandStr), a.commandParameter(_, tr, l + ".dstAlpha", r.commandStr), a.command(Zi.indexOf(s + ", " + p) === -1, "unallowed blending combination (srcRGB, dstRGB) = (" + s + ", " + p + ")", r.commandStr), [tr[s], tr[p], tr[f], tr[_]];
                }, function(n, s, f) {
                  var p = n.constants.blendFuncs;
                  a.optional(function() {
                    n.assert(s, f + "&&typeof " + f + '==="object"', "invalid blend func, must be an object");
                  });
                  function _(Z, re) {
                    var te = s.def('"', Z, re, '" in ', f, "?", f, ".", Z, re, ":", f, ".", Z);
                    return a.optional(function() {
                      n.assert(s, te + " in " + p, "invalid " + d + "." + Z + re + ", must be one of " + Object.keys(tr));
                    }), te;
                  }
                  var R = _("src", "RGB"), U = _("dst", "RGB");
                  a.optional(function() {
                    var Z = n.constants.invalidBlendCombinations;
                    n.assert(s, Z + ".indexOf(" + R + '+", "+' + U + ") === -1 ", "unallowed blending combination for (srcRGB, dstRGB)");
                  });
                  var V = s.def(p, "[", R, "]"), Y = s.def(p, "[", _("src", "Alpha"), "]"), M = s.def(p, "[", U, "]"), ne = s.def(p, "[", _("dst", "Alpha"), "]");
                  return [V, M, Y, ne];
                });
              case Dn:
                return m(function(n) {
                  if (typeof n == "string") return a.commandParameter(n, T, "invalid " + d, r.commandStr), [T[n], T[n]];
                  if (typeof n == "object") return a.commandParameter(n.rgb, T, d + ".rgb", r.commandStr), a.commandParameter(n.alpha, T, d + ".alpha", r.commandStr), [T[n.rgb], T[n.alpha]];
                  a.commandRaise("invalid blend.equation", r.commandStr);
                }, function(n, s, f) {
                  var p = n.constants.blendEquations, _ = s.def(), R = s.def(), U = n.cond("typeof ", f, '==="string"');
                  return a.optional(function() {
                    function V(Y, M, ne) {
                      n.assert(Y, ne + " in " + p, "invalid " + M + ", must be one of " + Object.keys(T));
                    }
                    V(U.then, d, f), n.assert(U.else, f + "&&typeof " + f + '==="object"', "invalid " + d), V(U.else, d + ".rgb", f + ".rgb"), V(U.else, d + ".alpha", f + ".alpha");
                  }), U.then(_, "=", R, "=", p, "[", f, "];"), U.else(_, "=", p, "[", f, ".rgb];", R, "=", p, "[", f, ".alpha];"), s(U), [_, R];
                });
              case Gi:
                return m(function(n) {
                  return a.command(Se(n) && n.length === 4, "blend.color must be a 4d array", r.commandStr), $e(4, function(s) {
                    return +n[s];
                  });
                }, function(n, s, f) {
                  return a.optional(function() {
                    n.assert(s, n.shared.isArrayLike + "(" + f + ")&&" + f + ".length===4", "blend.color must be a 4d array");
                  }), $e(4, function(p) {
                    return s.def("+", f, "[", p, "]");
                  });
                });
              case Vi:
                return m(function(n) {
                  return a.commandType(n, "number", l, r.commandStr), n | 0;
                }, function(n, s, f) {
                  return a.optional(function() {
                    n.assert(s, "typeof " + f + '==="number"', "invalid stencil.mask");
                  }), s.def(f, "|0");
                });
              case Un:
                return m(function(n) {
                  a.commandType(n, "object", l, r.commandStr);
                  var s = n.cmp || "keep", f = n.ref || 0, p = "mask" in n ? n.mask : -1;
                  return a.commandParameter(s, $r, d + ".cmp", r.commandStr), a.commandType(f, "number", d + ".ref", r.commandStr), a.commandType(p, "number", d + ".mask", r.commandStr), [$r[s], f, p];
                }, function(n, s, f) {
                  var p = n.constants.compareFuncs;
                  a.optional(function() {
                    function V() {
                      n.assert(s, Array.prototype.join.call(arguments, ""), "invalid stencil.func");
                    }
                    V(f + "&&typeof ", f, '==="object"'), V('!("cmp" in ', f, ")||(", f, ".cmp in ", p, ")");
                  });
                  var _ = s.def('"cmp" in ', f, "?", p, "[", f, ".cmp]", ":", vr), R = s.def(f, ".ref|0"), U = s.def('"mask" in ', f, "?", f, ".mask|0:-1");
                  return [_, R, U];
                });
              case Vn:
              case tt:
                return m(function(n) {
                  a.commandType(n, "object", l, r.commandStr);
                  var s = n.fail || "keep", f = n.zfail || "keep", p = n.zpass || "keep";
                  return a.commandParameter(s, hr, d + ".fail", r.commandStr), a.commandParameter(f, hr, d + ".zfail", r.commandStr), a.commandParameter(p, hr, d + ".zpass", r.commandStr), [d === tt ? Rr : dt, hr[s], hr[f], hr[p]];
                }, function(n, s, f) {
                  var p = n.constants.stencilOps;
                  a.optional(function() {
                    n.assert(s, f + "&&typeof " + f + '==="object"', "invalid " + d);
                  });
                  function _(R) {
                    return a.optional(function() {
                      n.assert(s, '!("' + R + '" in ' + f + ")||(" + f + "." + R + " in " + p + ")", "invalid " + d + "." + R + ", must be one of " + Object.keys(hr));
                    }), s.def('"', R, '" in ', f, "?", p, "[", f, ".", R, "]:", vr);
                  }
                  return [d === tt ? Rr : dt, _("fail"), _("zfail"), _("zpass")];
                });
              case kn:
                return m(function(n) {
                  a.commandType(n, "object", l, r.commandStr);
                  var s = n.factor | 0, f = n.units | 0;
                  return a.commandType(s, "number", l + ".factor", r.commandStr), a.commandType(f, "number", l + ".units", r.commandStr), [s, f];
                }, function(n, s, f) {
                  a.optional(function() {
                    n.assert(s, f + "&&typeof " + f + '==="object"', "invalid " + d);
                  });
                  var p = s.def(f, ".factor|0"), _ = s.def(f, ".units|0");
                  return [p, _];
                });
              case Ii:
                return m(function(n) {
                  var s = 0;
                  return n === "front" ? s = dt : n === "back" && (s = Rr), a.command(!!s, l, r.commandStr), s;
                }, function(n, s, f) {
                  return a.optional(function() {
                    n.assert(s, f + '==="front"||' + f + '==="back"', "invalid cull.face");
                  }), s.def(f, '==="front"?', dt, ":", Rr);
                });
              case Pn:
                return m(function(n) {
                  return a.command(typeof n == "number" && n >= x.lineWidthDims[0] && n <= x.lineWidthDims[1], "invalid line width, must be a positive number between " + x.lineWidthDims[0] + " and " + x.lineWidthDims[1], r.commandStr), n;
                }, function(n, s, f) {
                  return a.optional(function() {
                    n.assert(s, "typeof " + f + '==="number"&&' + f + ">=" + x.lineWidthDims[0] + "&&" + f + "<=" + x.lineWidthDims[1], "invalid line width");
                  }), f;
                });
              case In:
                return m(function(n) {
                  return a.commandParameter(n, Qn, l, r.commandStr), Qn[n];
                }, function(n, s, f) {
                  return a.optional(function() {
                    n.assert(s, f + '==="cw"||' + f + '==="ccw"', "invalid frontFace, must be one of cw,ccw");
                  }), s.def(f + '==="cw"?' + Wi + ":" + qn);
                });
              case Bn:
                return m(function(n) {
                  return a.command(Se(n) && n.length === 4, "color.mask must be length 4 array", r.commandStr), n.map(function(s) {
                    return !!s;
                  });
                }, function(n, s, f) {
                  return a.optional(function() {
                    n.assert(s, n.shared.isArrayLike + "(" + f + ")&&" + f + ".length===4", "invalid color.mask");
                  }), $e(4, function(p) {
                    return "!!" + f + "[" + p + "]";
                  });
                });
              case Mn:
                return m(function(n) {
                  a.command(typeof n == "object" && n, l, r.commandStr);
                  var s = "value" in n ? n.value : 1, f = !!n.invert;
                  return a.command(typeof s == "number" && s >= 0 && s <= 1, "sample.coverage.value must be a number between 0 and 1", r.commandStr), [s, f];
                }, function(n, s, f) {
                  a.optional(function() {
                    n.assert(s, f + "&&typeof " + f + '==="object"', "invalid sample.coverage");
                  });
                  var p = s.def('"value" in ', f, "?+", f, ".value:1"), _ = s.def("!!", f, ".invert");
                  return [p, _];
                });
            }
          }), b;
        }
        function pe(i, r) {
          var c = i.static, v = i.dynamic, b = {};
          return Object.keys(c).forEach(function(d) {
            var l = c[d], m;
            if (typeof l == "number" || typeof l == "boolean") m = Ge(function() {
              return l;
            });
            else if (typeof l == "function") {
              var n = l._reglType;
              n === "texture2d" || n === "textureCube" ? m = Ge(function(s) {
                return s.link(l);
              }) : n === "framebuffer" || n === "framebufferCube" ? (a.command(l.color.length > 0, 'missing color attachment for framebuffer sent to uniform "' + d + '"', r.commandStr), m = Ge(function(s) {
                return s.link(l.color[0]);
              })) : a.commandRaise('invalid data for uniform "' + d + '"', r.commandStr);
            } else Se(l) ? m = Ge(function(s) {
              var f = s.global.def("[", $e(l.length, function(p) {
                return a.command(typeof l[p] == "number" || typeof l[p] == "boolean", "invalid uniform " + d, s.commandStr), l[p];
              }), "]");
              return f;
            }) : a.commandRaise('invalid or missing data for uniform "' + d + '"', r.commandStr);
            m.value = l, b[d] = m;
          }), Object.keys(v).forEach(function(d) {
            var l = v[d];
            b[d] = ze(l, function(m, n) {
              return m.invoke(n, l);
            });
          }), b;
        }
        function Fe(i, r) {
          var c = i.static, v = i.dynamic, b = {};
          return Object.keys(c).forEach(function(d) {
            var l = c[d], m = t.id(d), n = new h();
            if (Xt(l)) n.state = zr, n.buffer = w.getBuffer(w.create(l, Xr, false, true)), n.type = 0;
            else {
              var s = w.getBuffer(l);
              if (s) n.state = zr, n.buffer = s, n.type = 0;
              else if (a.command(typeof l == "object" && l, "invalid data for attribute " + d, r.commandStr), "constant" in l) {
                var f = l.constant;
                n.buffer = "null", n.state = Rn, typeof f == "number" ? n.x = f : (a.command(Se(f) && f.length > 0 && f.length <= 4, "invalid constant for attribute " + d, r.commandStr), Vr.forEach(function(M, ne) {
                  ne < f.length && (n[M] = f[ne]);
                }));
              } else {
                Xt(l.buffer) ? s = w.getBuffer(w.create(l.buffer, Xr, false, true)) : s = w.getBuffer(l.buffer), a.command(!!s, 'missing buffer for attribute "' + d + '"', r.commandStr);
                var p = l.offset | 0;
                a.command(p >= 0, 'invalid offset for attribute "' + d + '"', r.commandStr);
                var _ = l.stride | 0;
                a.command(_ >= 0 && _ < 256, 'invalid stride for attribute "' + d + '", must be integer betweeen [0, 255]', r.commandStr);
                var R = l.size | 0;
                a.command(!("size" in l) || R > 0 && R <= 4, 'invalid size for attribute "' + d + '", must be 1,2,3,4', r.commandStr);
                var U = !!l.normalized, V = 0;
                "type" in l && (a.commandParameter(l.type, yr, "invalid type for attribute " + d, r.commandStr), V = yr[l.type]);
                var Y = l.divisor | 0;
                a.optional(function() {
                  "divisor" in l && (a.command(Y === 0 || N, 'cannot specify divisor for attribute "' + d + '", instancing not supported', r.commandStr), a.command(Y >= 0, 'invalid divisor for attribute "' + d + '"', r.commandStr));
                  var M = r.commandStr, ne = ["buffer", "offset", "divisor", "normalized", "type", "size", "stride"];
                  Object.keys(l).forEach(function(Z) {
                    a.command(ne.indexOf(Z) >= 0, 'unknown parameter "' + Z + '" for attribute pointer "' + d + '" (valid parameters are ' + ne + ")", M);
                  });
                }), n.buffer = s, n.state = zr, n.size = R, n.normalized = U, n.type = V || s.dtype, n.offset = p, n.stride = _, n.divisor = Y;
              }
            }
            b[d] = Ge(function(M, ne) {
              var Z = M.attribCache;
              if (m in Z) return Z[m];
              var re = { isStream: false };
              return Object.keys(n).forEach(function(te) {
                re[te] = n[te];
              }), n.buffer && (re.buffer = M.link(n.buffer), re.type = re.type || re.buffer + ".dtype"), Z[m] = re, re;
            });
          }), Object.keys(v).forEach(function(d) {
            var l = v[d];
            function m(n, s) {
              var f = n.invoke(s, l), p = n.shared, _ = n.constants, R = p.isBufferArgs, U = p.buffer;
              a.optional(function() {
                n.assert(s, f + "&&(typeof " + f + '==="object"||typeof ' + f + '==="function")&&(' + R + "(" + f + ")||" + U + ".getBuffer(" + f + ")||" + U + ".getBuffer(" + f + ".buffer)||" + R + "(" + f + '.buffer)||("constant" in ' + f + "&&(typeof " + f + '.constant==="number"||' + p.isArrayLike + "(" + f + ".constant))))", 'invalid dynamic attribute "' + d + '"');
              });
              var V = { isStream: s.def(false) }, Y = new h();
              Y.state = zr, Object.keys(Y).forEach(function(re) {
                V[re] = s.def("" + Y[re]);
              });
              var M = V.buffer, ne = V.type;
              s("if(", R, "(", f, ")){", V.isStream, "=true;", M, "=", U, ".createStream(", Xr, ",", f, ");", ne, "=", M, ".dtype;", "}else{", M, "=", U, ".getBuffer(", f, ");", "if(", M, "){", ne, "=", M, ".dtype;", '}else if("constant" in ', f, "){", V.state, "=", Rn, ";", "if(typeof " + f + '.constant === "number"){', V[Vr[0]], "=", f, ".constant;", Vr.slice(1).map(function(re) {
                return V[re];
              }).join("="), "=0;", "}else{", Vr.map(function(re, te) {
                return V[re] + "=" + f + ".constant.length>" + te + "?" + f + ".constant[" + te + "]:0;";
              }).join(""), "}}else{", "if(", R, "(", f, ".buffer)){", M, "=", U, ".createStream(", Xr, ",", f, ".buffer);", "}else{", M, "=", U, ".getBuffer(", f, ".buffer);", "}", ne, '="type" in ', f, "?", _.glTypes, "[", f, ".type]:", M, ".dtype;", V.normalized, "=!!", f, ".normalized;");
              function Z(re) {
                s(V[re], "=", f, ".", re, "|0;");
              }
              return Z("size"), Z("offset"), Z("stride"), Z("divisor"), s("}}"), s.exit("if(", V.isStream, "){", U, ".destroyStream(", M, ");", "}"), V;
            }
            b[d] = ze(l, m);
          }), b;
        }
        function Ae(i) {
          var r = i.static, c = i.dynamic, v = {};
          return Object.keys(r).forEach(function(b) {
            var d = r[b];
            v[b] = Ge(function(l, m) {
              return typeof d == "number" || typeof d == "boolean" ? "" + d : l.link(d);
            });
          }), Object.keys(c).forEach(function(b) {
            var d = c[b];
            v[b] = ze(d, function(l, m) {
              return l.invoke(m, d);
            });
          }), v;
        }
        function Ce(i, r, c, v, b) {
          var d = i.static, l = i.dynamic;
          a.optional(function() {
            var Z = [gr, at, it, Sr, wr, Nt, Lr, Bt, nt, ft].concat(ie);
            function re(te) {
              Object.keys(te).forEach(function(ae) {
                a.command(Z.indexOf(ae) >= 0, 'unknown parameter "' + ae + '"', b.commandStr);
              });
            }
            re(d), re(l);
          });
          var m = ce(i, r), n = Q(i), s = oe(i, n, b), f = Te(i, b), p = ge(i, b), _ = ve(i, b, m);
          function R(Z) {
            var re = s[Z];
            re && (p[Z] = re);
          }
          R(or), R(ee(Dt));
          var U = Object.keys(p).length > 0, V = { framebuffer: n, draw: f, shader: _, state: p, dirty: U, scopeVAO: null, drawVAO: null, useVAO: false, attributes: {} };
          if (V.profile = W(i), V.uniforms = pe(c, b), V.drawVAO = V.scopeVAO = f.vao, !V.drawVAO && _.program && !m && u.angle_instanced_arrays && f.static.elements) {
            var Y = true, M = _.program.attributes.map(function(Z) {
              var re = r.static[Z];
              return Y = Y && !!re, re;
            });
            if (Y && M.length > 0) {
              var ne = I.getVAO(I.createVAO({ attributes: M, elements: f.static.elements }));
              V.drawVAO = new Be(null, null, null, function(Z, re) {
                return Z.link(ne);
              }), V.useVAO = true;
            }
          }
          return m ? V.useVAO = true : V.attributes = Fe(r, b), V.context = Ae(v), V;
        }
        function De(i, r, c) {
          var v = i.shared, b = v.context, d = i.scope();
          Object.keys(c).forEach(function(l) {
            r.save(b, "." + l);
            var m = c[l], n = m.append(i, r);
            Array.isArray(n) ? d(b, ".", l, "=[", n.join(), "];") : d(b, ".", l, "=", n, ";");
          }), r(d);
        }
        function Ne(i, r, c, v) {
          var b = i.shared, d = b.gl, l = b.framebuffer, m;
          K && (m = r.def(b.extensions, ".webgl_draw_buffers"));
          var n = i.constants, s = n.drawBuffer, f = n.backBuffer, p;
          c ? p = c.append(i, r) : p = r.def(l, ".next"), v || r("if(", p, "!==", l, ".cur){"), r("if(", p, "){", d, ".bindFramebuffer(", Ki, ",", p, ".framebuffer);"), K && r(m, ".drawBuffersWEBGL(", s, "[", p, ".colorAttachments.length]);"), r("}else{", d, ".bindFramebuffer(", Ki, ",null);"), K && r(m, ".drawBuffersWEBGL(", f, ");"), r("}", l, ".cur=", p, ";"), v || r("}");
        }
        function Ie(i, r, c) {
          var v = i.shared, b = v.gl, d = i.current, l = i.next, m = v.current, n = v.next, s = i.cond(m, ".dirty");
          ie.forEach(function(f) {
            var p = ee(f);
            if (!(p in c.state)) {
              var _, R;
              if (p in l) {
                _ = l[p], R = d[p];
                var U = $e(q[p].length, function(Y) {
                  return s.def(_, "[", Y, "]");
                });
                s(i.cond(U.map(function(Y, M) {
                  return Y + "!==" + R + "[" + M + "]";
                }).join("||")).then(b, ".", S[p], "(", U, ");", U.map(function(Y, M) {
                  return R + "[" + M + "]=" + Y;
                }).join(";"), ";"));
              } else {
                _ = s.def(n, ".", p);
                var V = i.cond(_, "!==", m, ".", p);
                s(V), p in L ? V(i.cond(_).then(b, ".enable(", L[p], ");").else(b, ".disable(", L[p], ");"), m, ".", p, "=", _, ";") : V(b, ".", S[p], "(", _, ");", m, ".", p, "=", _, ";");
              }
            }
          }), Object.keys(c.state).length === 0 && s(m, ".dirty=false;"), r(s);
        }
        function Me(i, r, c, v) {
          var b = i.shared, d = i.current, l = b.current, m = b.gl;
          ef(Object.keys(c)).forEach(function(n) {
            var s = c[n];
            if (!(v && !v(s))) {
              var f = s.append(i, r);
              if (L[n]) {
                var p = L[n];
                pr(s) ? f ? r(m, ".enable(", p, ");") : r(m, ".disable(", p, ");") : r(i.cond(f).then(m, ".enable(", p, ");").else(m, ".disable(", p, ");")), r(l, ".", n, "=", f, ";");
              } else if (Se(f)) {
                var _ = d[n];
                r(m, ".", S[n], "(", f, ");", f.map(function(R, U) {
                  return _ + "[" + U + "]=" + R;
                }).join(";"), ";");
              } else r(m, ".", S[n], "(", f, ");", l, ".", n, "=", f, ";");
            }
          });
        }
        function we(i, r) {
          N && (i.instancing = r.def(i.shared.extensions, ".angle_instanced_arrays"));
        }
        function de(i, r, c, v, b) {
          var d = i.shared, l = i.stats, m = d.current, n = d.timer, s = c.profile;
          function f() {
            return typeof performance > "u" ? "Date.now()" : "performance.now()";
          }
          var p, _;
          function R(Z) {
            p = r.def(), Z(p, "=", f(), ";"), typeof b == "string" ? Z(l, ".count+=", b, ";") : Z(l, ".count++;"), F && (v ? (_ = r.def(), Z(_, "=", n, ".getNumPendingQueries();")) : Z(n, ".beginQuery(", l, ");"));
          }
          function U(Z) {
            Z(l, ".cpuTime+=", f(), "-", p, ";"), F && (v ? Z(n, ".pushScopeStats(", _, ",", n, ".getNumPendingQueries(),", l, ");") : Z(n, ".endQuery();"));
          }
          function V(Z) {
            var re = r.def(m, ".profile");
            r(m, ".profile=", Z, ";"), r.exit(m, ".profile=", re, ";");
          }
          var Y;
          if (s) {
            if (pr(s)) {
              s.enable ? (R(r), U(r.exit), V("true")) : V("false");
              return;
            }
            Y = s.append(i, r), V(Y);
          } else Y = r.def(m, ".profile");
          var M = i.block();
          R(M), r("if(", Y, "){", M, "}");
          var ne = i.block();
          U(ne), r.exit("if(", Y, "){", ne, "}");
        }
        function Ue(i, r, c, v, b) {
          var d = i.shared;
          function l(n) {
            switch (n) {
              case It:
              case Mt:
              case zt:
                return 2;
              case Pt:
              case Ut:
              case jt:
                return 3;
              case kt:
              case Vt:
              case Ht:
                return 4;
              default:
                return 1;
            }
          }
          function m(n, s, f) {
            var p = d.gl, _ = r.def(n, ".location"), R = r.def(d.attributes, "[", _, "]"), U = f.state, V = f.buffer, Y = [f.x, f.y, f.z, f.w], M = ["buffer", "normalized", "offset", "stride"];
            function ne() {
              r("if(!", R, ".buffer){", p, ".enableVertexAttribArray(", _, ");}");
              var re = f.type, te;
              if (f.size ? te = r.def(f.size, "||", s) : te = s, r("if(", R, ".type!==", re, "||", R, ".size!==", te, "||", M.map(function(ue) {
                return R + "." + ue + "!==" + f[ue];
              }).join("||"), "){", p, ".bindBuffer(", Xr, ",", V, ".buffer);", p, ".vertexAttribPointer(", [_, te, re, f.normalized, f.stride, f.offset], ");", R, ".type=", re, ";", R, ".size=", te, ";", M.map(function(ue) {
                return R + "." + ue + "=" + f[ue] + ";";
              }).join(""), "}"), N) {
                var ae = f.divisor;
                r("if(", R, ".divisor!==", ae, "){", i.instancing, ".vertexAttribDivisorANGLE(", [_, ae], ");", R, ".divisor=", ae, ";}");
              }
            }
            function Z() {
              r("if(", R, ".buffer){", p, ".disableVertexAttribArray(", _, ");", R, ".buffer=null;", "}if(", Vr.map(function(re, te) {
                return R + "." + re + "!==" + Y[te];
              }).join("||"), "){", p, ".vertexAttrib4f(", _, ",", Y, ");", Vr.map(function(re, te) {
                return R + "." + re + "=" + Y[te] + ";";
              }).join(""), "}");
            }
            U === zr ? ne() : U === Rn ? Z() : (r("if(", U, "===", zr, "){"), ne(), r("}else{"), Z(), r("}"));
          }
          v.forEach(function(n) {
            var s = n.name, f = c.attributes[s], p;
            if (f) {
              if (!b(f)) return;
              p = f.append(i, r);
            } else {
              if (!b(rf)) return;
              var _ = i.scopeAttrib(s);
              a.optional(function() {
                i.assert(r, _ + ".state", "missing attribute " + s);
              }), p = {}, Object.keys(new h()).forEach(function(R) {
                p[R] = r.def(_, ".", R);
              });
            }
            m(i.link(n), l(n.info.type), p);
          });
        }
        function _e(i, r, c, v, b, d) {
          for (var l = i.shared, m = l.gl, n, s = 0; s < v.length; ++s) {
            var f = v[s], p = f.name, _ = f.info.type, R = c.uniforms[p], U = i.link(f), V = U + ".location", Y;
            if (R) {
              if (!b(R)) continue;
              if (pr(R)) {
                var M = R.value;
                if (a.command(M !== null && typeof M < "u", 'missing uniform "' + p + '"', i.commandStr), _ === ct || _ === lt) {
                  a.command(typeof M == "function" && (_ === ct && (M._reglType === "texture2d" || M._reglType === "framebuffer") || _ === lt && (M._reglType === "textureCube" || M._reglType === "framebufferCube")), "invalid texture for uniform " + p, i.commandStr);
                  var ne = i.link(M._texture || M.color[0]._texture);
                  r(m, ".uniform1i(", V, ",", ne + ".bind());"), r.exit(ne, ".unbind();");
                } else if (_ === ot || _ === ut || _ === st) {
                  a.optional(function() {
                    a.command(Se(M), "invalid matrix for uniform " + p, i.commandStr), a.command(_ === ot && M.length === 4 || _ === ut && M.length === 9 || _ === st && M.length === 16, "invalid length for matrix uniform " + p, i.commandStr);
                  });
                  var Z = i.global.def("new Float32Array([" + Array.prototype.slice.call(M) + "])"), re = 2;
                  _ === ut ? re = 3 : _ === st && (re = 4), r(m, ".uniformMatrix", re, "fv(", V, ",false,", Z, ");");
                } else {
                  switch (_) {
                    case Xn:
                      a.commandType(M, "number", "uniform " + p, i.commandStr), n = "1f";
                      break;
                    case It:
                      a.command(Se(M) && M.length === 2, "uniform " + p, i.commandStr), n = "2f";
                      break;
                    case Pt:
                      a.command(Se(M) && M.length === 3, "uniform " + p, i.commandStr), n = "3f";
                      break;
                    case kt:
                      a.command(Se(M) && M.length === 4, "uniform " + p, i.commandStr), n = "4f";
                      break;
                    case Wn:
                      a.commandType(M, "boolean", "uniform " + p, i.commandStr), n = "1i";
                      break;
                    case $n:
                      a.commandType(M, "number", "uniform " + p, i.commandStr), n = "1i";
                      break;
                    case zt:
                      a.command(Se(M) && M.length === 2, "uniform " + p, i.commandStr), n = "2i";
                      break;
                    case Mt:
                      a.command(Se(M) && M.length === 2, "uniform " + p, i.commandStr), n = "2i";
                      break;
                    case jt:
                      a.command(Se(M) && M.length === 3, "uniform " + p, i.commandStr), n = "3i";
                      break;
                    case Ut:
                      a.command(Se(M) && M.length === 3, "uniform " + p, i.commandStr), n = "3i";
                      break;
                    case Ht:
                      a.command(Se(M) && M.length === 4, "uniform " + p, i.commandStr), n = "4i";
                      break;
                    case Vt:
                      a.command(Se(M) && M.length === 4, "uniform " + p, i.commandStr), n = "4i";
                      break;
                  }
                  r(m, ".uniform", n, "(", V, ",", Se(M) ? Array.prototype.slice.call(M) : M, ");");
                }
                continue;
              } else Y = R.append(i, r);
            } else {
              if (!b(rf)) continue;
              Y = r.def(l.uniforms, "[", t.id(p), "]");
            }
            _ === ct ? (a(!Array.isArray(Y), "must specify a scalar prop for textures"), r("if(", Y, "&&", Y, '._reglType==="framebuffer"){', Y, "=", Y, ".color[0];", "}")) : _ === lt && (a(!Array.isArray(Y), "must specify a scalar prop for cube maps"), r("if(", Y, "&&", Y, '._reglType==="framebufferCube"){', Y, "=", Y, ".color[0];", "}")), a.optional(function() {
              function Ve(er, sf) {
                i.assert(r, er, 'bad data or missing for uniform "' + p + '".  ' + sf);
              }
              function ar(er) {
                a(!Array.isArray(Y), "must not specify an array type for uniform"), Ve("typeof " + Y + '==="' + er + '"', "invalid type, expected " + er);
              }
              function Qe(er, sf) {
                Array.isArray(Y) ? a(Y.length === er, "must have length " + er) : Ve(l.isArrayLike + "(" + Y + ")&&" + Y + ".length===" + er, "invalid vector, should have length " + er, i.commandStr);
              }
              function uf(er) {
                a(!Array.isArray(Y), "must not specify a value type"), Ve("typeof " + Y + '==="function"&&' + Y + '._reglType==="texture' + (er === $i ? "2d" : "Cube") + '"', "invalid texture type", i.commandStr);
              }
              switch (_) {
                case $n:
                  ar("number");
                  break;
                case Mt:
                  Qe(2);
                  break;
                case Ut:
                  Qe(3);
                  break;
                case Vt:
                  Qe(4);
                  break;
                case Xn:
                  ar("number");
                  break;
                case It:
                  Qe(2);
                  break;
                case Pt:
                  Qe(3);
                  break;
                case kt:
                  Qe(4);
                  break;
                case Wn:
                  ar("boolean");
                  break;
                case zt:
                  Qe(2);
                  break;
                case jt:
                  Qe(3);
                  break;
                case Ht:
                  Qe(4);
                  break;
                case ot:
                  Qe(4);
                  break;
                case ut:
                  Qe(9);
                  break;
                case st:
                  Qe(16);
                  break;
                case ct:
                  uf($i);
                  break;
                case lt:
                  uf(As);
                  break;
              }
            });
            var te = 1;
            switch (_) {
              case ct:
              case lt:
                var ae = r.def(Y, "._texture");
                r(m, ".uniform1i(", V, ",", ae, ".bind());"), r.exit(ae, ".unbind();");
                continue;
              case $n:
              case Wn:
                n = "1i";
                break;
              case Mt:
              case zt:
                n = "2i", te = 2;
                break;
              case Ut:
              case jt:
                n = "3i", te = 3;
                break;
              case Vt:
              case Ht:
                n = "4i", te = 4;
                break;
              case Xn:
                n = "1f";
                break;
              case It:
                n = "2f", te = 2;
                break;
              case Pt:
                n = "3f", te = 3;
                break;
              case kt:
                n = "4f", te = 4;
                break;
              case ot:
                n = "Matrix2fv";
                break;
              case ut:
                n = "Matrix3fv";
                break;
              case st:
                n = "Matrix4fv";
                break;
            }
            if (n.charAt(0) === "M") {
              r(m, ".uniform", n, "(", V, ",");
              var ue = Math.pow(_ - ot + 2, 2), xe = i.global.def("new Float32Array(", ue, ")");
              Array.isArray(Y) ? r("false,(", $e(ue, function(Ve) {
                return xe + "[" + Ve + "]=" + Y[Ve];
              }), ",", xe, ")") : r("false,(Array.isArray(", Y, ")||", Y, " instanceof Float32Array)?", Y, ":(", $e(ue, function(Ve) {
                return xe + "[" + Ve + "]=" + Y + "[" + Ve + "]";
              }), ",", xe, ")"), r(");");
            } else if (te > 1) {
              for (var Pe = [], ur = [], sr = 0; sr < te; ++sr) Array.isArray(Y) ? ur.push(Y[sr]) : ur.push(r.def(Y + "[" + sr + "]")), d && Pe.push(r.def());
              d && r("if(!", i.batchId, "||", Pe.map(function(Ve, ar) {
                return Ve + "!==" + ur[ar];
              }).join("||"), "){", Pe.map(function(Ve, ar) {
                return Ve + "=" + ur[ar] + ";";
              }).join("")), r(m, ".uniform", n, "(", V, ",", ur.join(","), ");"), d && r("}");
            } else {
              if (a(!Array.isArray(Y), "uniform value must not be an array"), d) {
                var cr = r.def();
                r("if(!", i.batchId, "||", cr, "!==", Y, "){", cr, "=", Y, ";");
              }
              r(m, ".uniform", n, "(", V, ",", Y, ");"), d && r("}");
            }
          }
        }
        function fe(i, r, c, v) {
          var b = i.shared, d = b.gl, l = b.draw, m = v.draw;
          function n() {
            var te = m.elements, ae, ue = r;
            return te ? ((te.contextDep && v.contextDynamic || te.propDep) && (ue = c), ae = te.append(i, ue), m.elementsActive && ue("if(" + ae + ")" + d + ".bindBuffer(" + Hn + "," + ae + ".buffer.buffer);")) : (ae = ue.def(), ue(ae, "=", l, ".", Sr, ";", "if(", ae, "){", d, ".bindBuffer(", Hn, ",", ae, ".buffer.buffer);}", "else if(", b.vao, ".currentVAO){", ae, "=", i.shared.elements + ".getElements(" + b.vao, ".currentVAO.elements);", O ? "" : "if(" + ae + ")" + d + ".bindBuffer(" + Hn + "," + ae + ".buffer.buffer);", "}")), ae;
          }
          function s() {
            var te = m.count, ae, ue = r;
            return te ? ((te.contextDep && v.contextDynamic || te.propDep) && (ue = c), ae = te.append(i, ue), a.optional(function() {
              te.MISSING && i.assert(r, "false", "missing vertex count"), te.DYNAMIC && i.assert(ue, ae + ">=0", "missing vertex count");
            })) : (ae = ue.def(l, ".", Lr), a.optional(function() {
              i.assert(ue, ae + ">=0", "missing vertex count");
            })), ae;
          }
          var f = n();
          function p(te) {
            var ae = m[te];
            return ae ? ae.contextDep && v.contextDynamic || ae.propDep ? ae.append(i, c) : ae.append(i, r) : r.def(l, ".", te);
          }
          var _ = p(wr), R = p(Nt), U = s();
          if (typeof U == "number") {
            if (U === 0) return;
          } else c("if(", U, "){"), c.exit("}");
          var V, Y;
          N && (V = p(Bt), Y = i.instancing);
          var M = f + ".type", ne = m.elements && pr(m.elements) && !m.vaoActive;
          function Z() {
            function te() {
              c(Y, ".drawElementsInstancedANGLE(", [_, U, M, R + "<<((" + M + "-" + Si + ")>>1)", V], ");");
            }
            function ae() {
              c(Y, ".drawArraysInstancedANGLE(", [_, R, U, V], ");");
            }
            f && f !== "null" ? ne ? te() : (c("if(", f, "){"), te(), c("}else{"), ae(), c("}")) : ae();
          }
          function re() {
            function te() {
              c(d + ".drawElements(" + [_, U, M, R + "<<((" + M + "-" + Si + ")>>1)"] + ");");
            }
            function ae() {
              c(d + ".drawArrays(" + [_, R, U] + ");");
            }
            f && f !== "null" ? ne ? te() : (c("if(", f, "){"), te(), c("}else{"), ae(), c("}")) : ae();
          }
          N && (typeof V != "number" || V >= 0) ? typeof V == "string" ? (c("if(", V, ">0){"), Z(), c("}else if(", V, "<0){"), re(), c("}")) : Z() : re();
        }
        function he(i, r, c, v, b) {
          var d = se(), l = d.proc("body", b);
          return a.optional(function() {
            d.commandStr = r.commandStr, d.command = d.link(r.commandStr);
          }), N && (d.instancing = l.def(d.shared.extensions, ".angle_instanced_arrays")), i(d, l, c, v), d.compile().body;
        }
        function be(i, r, c, v) {
          we(i, r), c.useVAO ? c.drawVAO ? r(i.shared.vao, ".setVAO(", c.drawVAO.append(i, r), ");") : r(i.shared.vao, ".setVAO(", i.shared.vao, ".targetVAO);") : (r(i.shared.vao, ".setVAO(null);"), Ue(i, r, c, v.attributes, function() {
            return true;
          })), _e(i, r, c, v.uniforms, function() {
            return true;
          }, false), fe(i, r, r, c);
        }
        function Le(i, r) {
          var c = i.proc("draw", 1);
          we(i, c), De(i, c, r.context), Ne(i, c, r.framebuffer), Ie(i, c, r), Me(i, c, r.state), de(i, c, r, false, true);
          var v = r.shader.progVar.append(i, c);
          if (c(i.shared.gl, ".useProgram(", v, ".program);"), r.shader.program) be(i, c, r, r.shader.program);
          else {
            c(i.shared.vao, ".setVAO(null);");
            var b = i.global.def("{}"), d = c.def(v, ".id"), l = c.def(b, "[", d, "]");
            c(i.cond(l).then(l, ".call(this,a0);").else(l, "=", b, "[", d, "]=", i.link(function(m) {
              return he(be, i, r, m, 1);
            }), "(", v, ");", l, ".call(this,a0);"));
          }
          Object.keys(r.state).length > 0 && c(i.shared.current, ".dirty=true;"), i.shared.vao && c(i.shared.vao, ".setVAO(null);");
        }
        function nr(i, r, c, v) {
          i.batchId = "a1", we(i, r);
          function b() {
            return true;
          }
          Ue(i, r, c, v.attributes, b), _e(i, r, c, v.uniforms, b, false), fe(i, r, r, c);
        }
        function Or(i, r, c, v) {
          we(i, r);
          var b = c.contextDep, d = r.def(), l = "a0", m = "a1", n = r.def();
          i.shared.props = n, i.batchId = d;
          var s = i.scope(), f = i.scope();
          r(s.entry, "for(", d, "=0;", d, "<", m, ";++", d, "){", n, "=", l, "[", d, "];", f, "}", s.exit);
          function p(M) {
            return M.contextDep && b || M.propDep;
          }
          function _(M) {
            return !p(M);
          }
          if (c.needsContext && De(i, f, c.context), c.needsFramebuffer && Ne(i, f, c.framebuffer), Me(i, f, c.state, p), c.profile && p(c.profile) && de(i, f, c, false, true), v) c.useVAO ? c.drawVAO ? p(c.drawVAO) ? f(i.shared.vao, ".setVAO(", c.drawVAO.append(i, f), ");") : s(i.shared.vao, ".setVAO(", c.drawVAO.append(i, s), ");") : s(i.shared.vao, ".setVAO(", i.shared.vao, ".targetVAO);") : (s(i.shared.vao, ".setVAO(null);"), Ue(i, s, c, v.attributes, _), Ue(i, f, c, v.attributes, p)), _e(i, s, c, v.uniforms, _, false), _e(i, f, c, v.uniforms, p, true), fe(i, s, f, c);
          else {
            var R = i.global.def("{}"), U = c.shader.progVar.append(i, f), V = f.def(U, ".id"), Y = f.def(R, "[", V, "]");
            f(i.shared.gl, ".useProgram(", U, ".program);", "if(!", Y, "){", Y, "=", R, "[", V, "]=", i.link(function(M) {
              return he(nr, i, c, M, 2);
            }), "(", U, ");}", Y, ".call(this,a0[", d, "],", d, ");");
          }
        }
        function o(i, r) {
          var c = i.proc("batch", 2);
          i.batchId = "0", we(i, c);
          var v = false, b = true;
          Object.keys(r.context).forEach(function(R) {
            v = v || r.context[R].propDep;
          }), v || (De(i, c, r.context), b = false);
          var d = r.framebuffer, l = false;
          d ? (d.propDep ? v = l = true : d.contextDep && v && (l = true), l || Ne(i, c, d)) : Ne(i, c, null), r.state.viewport && r.state.viewport.propDep && (v = true);
          function m(R) {
            return R.contextDep && v || R.propDep;
          }
          Ie(i, c, r), Me(i, c, r.state, function(R) {
            return !m(R);
          }), (!r.profile || !m(r.profile)) && de(i, c, r, false, "a1"), r.contextDep = v, r.needsContext = b, r.needsFramebuffer = l;
          var n = r.shader.progVar;
          if (n.contextDep && v || n.propDep) Or(i, c, r, null);
          else {
            var s = n.append(i, c);
            if (c(i.shared.gl, ".useProgram(", s, ".program);"), r.shader.program) Or(i, c, r, r.shader.program);
            else {
              c(i.shared.vao, ".setVAO(null);");
              var f = i.global.def("{}"), p = c.def(s, ".id"), _ = c.def(f, "[", p, "]");
              c(i.cond(_).then(_, ".call(this,a0,a1);").else(_, "=", f, "[", p, "]=", i.link(function(R) {
                return he(Or, i, r, R, 2);
              }), "(", s, ");", _, ".call(this,a0,a1);"));
            }
          }
          Object.keys(r.state).length > 0 && c(i.shared.current, ".dirty=true;"), i.shared.vao && c(i.shared.vao, ".setVAO(null);");
        }
        function A(i, r) {
          var c = i.proc("scope", 3);
          i.batchId = "a2";
          var v = i.shared, b = v.current;
          De(i, c, r.context), r.framebuffer && r.framebuffer.append(i, c), ef(Object.keys(r.state)).forEach(function(l) {
            var m = r.state[l], n = m.append(i, c);
            Se(n) ? n.forEach(function(s, f) {
              c.set(i.next[l], "[" + f + "]", s);
            }) : c.set(v.next, "." + l, n);
          }), de(i, c, r, true, true), [Sr, Nt, Lr, Bt, wr].forEach(function(l) {
            var m = r.draw[l];
            m && c.set(v.draw, "." + l, "" + m.append(i, c));
          }), Object.keys(r.uniforms).forEach(function(l) {
            var m = r.uniforms[l].append(i, c);
            Array.isArray(m) && (m = "[" + m.join() + "]"), c.set(v.uniforms, "[" + t.id(l) + "]", m);
          }), Object.keys(r.attributes).forEach(function(l) {
            var m = r.attributes[l].append(i, c), n = i.scopeAttrib(l);
            Object.keys(new h()).forEach(function(s) {
              c.set(n, "." + s, m[s]);
            });
          }), r.scopeVAO && c.set(v.vao, ".targetVAO", r.scopeVAO.append(i, c));
          function d(l) {
            var m = r.shader[l];
            m && c.set(v.shader, "." + l, m.append(i, c));
          }
          d(at), d(it), Object.keys(r.state).length > 0 && (c(b, ".dirty=true;"), c.exit(b, ".dirty=true;")), c("a1(", i.shared.context, ",a0,", i.batchId, ");");
        }
        function y(i) {
          if (!(typeof i != "object" || Se(i))) {
            for (var r = Object.keys(i), c = 0; c < r.length; ++c) if (Xe.isDynamic(i[r[c]])) return true;
            return false;
          }
        }
        function J(i, r, c) {
          var v = r.static[c];
          if (!v || !y(v)) return;
          var b = i.global, d = Object.keys(v), l = false, m = false, n = false, s = i.global.def("{}");
          d.forEach(function(p) {
            var _ = v[p];
            if (Xe.isDynamic(_)) {
              typeof _ == "function" && (_ = v[p] = Xe.unbox(_));
              var R = ze(_, null);
              l = l || R.thisDep, n = n || R.propDep, m = m || R.contextDep;
            } else {
              switch (b(s, ".", p, "="), typeof _) {
                case "number":
                  b(_);
                  break;
                case "string":
                  b('"', _, '"');
                  break;
                case "object":
                  Array.isArray(_) && b("[", _.join(), "]");
                  break;
                default:
                  b(i.link(_));
                  break;
              }
              b(";");
            }
          });
          function f(p, _) {
            d.forEach(function(R) {
              var U = v[R];
              if (Xe.isDynamic(U)) {
                var V = p.invoke(_, U);
                _(s, ".", R, "=", V, ";");
              }
            });
          }
          r.dynamic[c] = new Xe.DynamicVariable(Ft, { thisDep: l, contextDep: m, propDep: n, ref: s, append: f }), delete r.static[c];
        }
        function me(i, r, c, v, b) {
          var d = se();
          d.stats = d.link(b), Object.keys(r.static).forEach(function(m) {
            J(d, r, m);
          }), ys.forEach(function(m) {
            J(d, i, m);
          });
          var l = Ce(i, r, c, v, d);
          return Le(d, l), A(d, l), o(d, l), ye(d.compile(), { destroy: function() {
            l.shader.program.destroy();
          } });
        }
        return { next: $, current: q, procs: (function() {
          var i = se(), r = i.proc("poll"), c = i.proc("refresh"), v = i.block();
          r(v), c(v);
          var b = i.shared, d = b.gl, l = b.next, m = b.current;
          v(m, ".dirty=false;"), Ne(i, r), Ne(i, c, null, true);
          var n;
          N && (n = i.link(N)), u.oes_vertex_array_object && c(i.link(u.oes_vertex_array_object), ".bindVertexArrayOES(null);");
          for (var s = 0; s < x.maxAttributes; ++s) {
            var f = c.def(b.attributes, "[", s, "]"), p = i.cond(f, ".buffer");
            p.then(d, ".enableVertexAttribArray(", s, ");", d, ".bindBuffer(", Xr, ",", f, ".buffer.buffer);", d, ".vertexAttribPointer(", s, ",", f, ".size,", f, ".type,", f, ".normalized,", f, ".stride,", f, ".offset);").else(d, ".disableVertexAttribArray(", s, ");", d, ".vertexAttrib4f(", s, ",", f, ".x,", f, ".y,", f, ".z,", f, ".w);", f, ".buffer=null;"), c(p), N && c(n, ".vertexAttribDivisorANGLE(", s, ",", f, ".divisor);");
          }
          return c(i.shared.vao, ".currentVAO=null;", i.shared.vao, ".setVAO(", i.shared.vao, ".targetVAO);"), Object.keys(L).forEach(function(_) {
            var R = L[_], U = v.def(l, ".", _), V = i.block();
            V("if(", U, "){", d, ".enable(", R, ")}else{", d, ".disable(", R, ")}", m, ".", _, "=", U, ";"), c(V), r("if(", U, "!==", m, ".", _, "){", V, "}");
          }), Object.keys(S).forEach(function(_) {
            var R = S[_], U = q[_], V, Y, M = i.block();
            if (M(d, ".", R, "("), Se(U)) {
              var ne = U.length;
              V = i.global.def(l, ".", _), Y = i.global.def(m, ".", _), M($e(ne, function(Z) {
                return V + "[" + Z + "]";
              }), ");", $e(ne, function(Z) {
                return Y + "[" + Z + "]=" + V + "[" + Z + "];";
              }).join("")), r("if(", $e(ne, function(Z) {
                return V + "[" + Z + "]!==" + Y + "[" + Z + "]";
              }).join("||"), "){", M, "}");
            } else V = v.def(l, ".", _), Y = v.def(m, ".", _), M(V, ");", m, ".", _, "=", V, ";"), r("if(", V, "!==", Y, "){", M, "}");
            c(M);
          }), i.compile();
        })(), compile: me };
      }
      function ks() {
        return { vaoCount: 0, bufferCount: 0, elementsCount: 0, framebufferCount: 0, shaderCount: 0, textureCount: 0, cubeCount: 0, renderbufferCount: 0, maxTextureUnits: 0 };
      }
      var Ms = 34918, Us = 34919, tf = 35007, Vs = function(e, t) {
        if (!t.ext_disjoint_timer_query) return null;
        var u = [];
        function x() {
          return u.pop() || t.ext_disjoint_timer_query.createQueryEXT();
        }
        function w(N) {
          u.push(N);
        }
        var E = [];
        function g(N) {
          var K = x();
          t.ext_disjoint_timer_query.beginQueryEXT(tf, K), E.push(K), F(E.length - 1, E.length, N);
        }
        function C() {
          t.ext_disjoint_timer_query.endQueryEXT(tf);
        }
        function G() {
          this.startQueryIndex = -1, this.endQueryIndex = -1, this.sum = 0, this.stats = null;
        }
        var I = [];
        function k() {
          return I.pop() || new G();
        }
        function P(N) {
          I.push(N);
        }
        var z = [];
        function F(N, K, O) {
          var q = k();
          q.startQueryIndex = N, q.endQueryIndex = K, q.sum = 0, q.stats = O, z.push(q);
        }
        var B = [], h = [];
        function T() {
          var N, K, O = E.length;
          if (O !== 0) {
            h.length = Math.max(h.length, O + 1), B.length = Math.max(B.length, O + 1), B[0] = 0, h[0] = 0;
            var q = 0;
            for (N = 0, K = 0; K < E.length; ++K) {
              var $ = E[K];
              t.ext_disjoint_timer_query.getQueryObjectEXT($, Us) ? (q += t.ext_disjoint_timer_query.getQueryObjectEXT($, Ms), w($)) : E[N++] = $, B[K + 1] = q, h[K + 1] = N;
            }
            for (E.length = N, N = 0, K = 0; K < z.length; ++K) {
              var ie = z[K], L = ie.startQueryIndex, S = ie.endQueryIndex;
              ie.sum += B[S] - B[L];
              var ee = h[L], j = h[S];
              j === ee ? (ie.stats.gpuTime += ie.sum / 1e6, P(ie)) : (ie.startQueryIndex = ee, ie.endQueryIndex = j, z[N++] = ie);
            }
            z.length = N;
          }
        }
        return { beginQuery: g, endQuery: C, pushScopeStats: F, update: T, getNumPendingQueries: function() {
          return E.length;
        }, clear: function() {
          u.push.apply(u, E);
          for (var N = 0; N < u.length; N++) t.ext_disjoint_timer_query.deleteQueryEXT(u[N]);
          E.length = 0, u.length = 0;
        }, restore: function() {
          E.length = 0, u.length = 0;
        } };
      }, zs = 16384, js = 256, Hs = 1024, Xs = 34962, nf = "webglcontextlost", af = "webglcontextrestored", ff = 1, $s = 2, Ws = 3;
      function of(e, t) {
        for (var u = 0; u < e.length; ++u) if (e[u] === t) return u;
        return -1;
      }
      function Ys(e) {
        var t = Xf(e);
        if (!t) return null;
        var u = t.gl, x = u.getContextAttributes(), w = u.isContextLost(), E = $f(u, t);
        if (!E) return null;
        var g = Uf(), C = ks(), G = E.extensions, I = Vs(u, G), k = va(), P = u.drawingBufferWidth, z = u.drawingBufferHeight, F = { tick: 0, time: 0, viewportWidth: P, viewportHeight: z, framebufferWidth: P, framebufferHeight: z, drawingBufferWidth: P, drawingBufferHeight: z, pixelRatio: t.pixelRatio }, B = {}, h = { elements: null, primitive: 4, count: -1, offset: 0, instances: -1 }, T = No(u, G), N = Qo(u, C, t, q), K = uu(u, G, N, C), O = us(u, G, T, C, N, K, h);
        function q(fe) {
          return O.destroyBuffer(fe);
        }
        var $ = ds(u, g, C, t), ie = Mu(u, G, T, function() {
          ee.procs.poll();
        }, F, C, t), L = Uu(u, G, T, C, t), S = fs(u, G, T, ie, L, C), ee = Ps(u, g, G, T, N, K, ie, S, B, O, $, h, F, I, t), j = hs(u, S, ee.procs.poll, F, x, G, T), D = ee.next, H = u.canvas, X = [], le = [], se = [], W = [t.onDestroy], Q = null;
        function oe() {
          if (X.length === 0) {
            I && I.update(), Q = null;
            return;
          }
          Q = Jt.next(oe), Me();
          for (var fe = X.length - 1; fe >= 0; --fe) {
            var he = X[fe];
            he && he(F, null, 0);
          }
          u.flush(), I && I.update();
        }
        function ce() {
          !Q && X.length > 0 && (Q = Jt.next(oe));
        }
        function ve() {
          Q && (Jt.cancel(oe), Q = null);
        }
        function Te(fe) {
          fe.preventDefault(), w = true, ve(), le.forEach(function(he) {
            he();
          });
        }
        function ge(fe) {
          u.getError(), w = false, E.restore(), $.restore(), N.restore(), ie.restore(), L.restore(), S.restore(), O.restore(), I && I.restore(), ee.procs.refresh(), ce(), se.forEach(function(he) {
            he();
          });
        }
        H && (H.addEventListener(nf, Te, false), H.addEventListener(af, ge, false));
        function pe() {
          X.length = 0, ve(), H && (H.removeEventListener(nf, Te), H.removeEventListener(af, ge)), $.clear(), S.clear(), L.clear(), O.clear(), ie.clear(), K.clear(), N.clear(), I && I.clear(), W.forEach(function(fe) {
            fe();
          });
        }
        function Fe(fe) {
          a(!!fe, "invalid args to regl({...})"), a.type(fe, "object", "invalid args to regl({...})");
          function he(b) {
            var d = ye({}, b);
            delete d.uniforms, delete d.attributes, delete d.context, delete d.vao, "stencil" in d && d.stencil.op && (d.stencil.opBack = d.stencil.opFront = d.stencil.op, delete d.stencil.op);
            function l(m) {
              if (m in d) {
                var n = d[m];
                delete d[m], Object.keys(n).forEach(function(s) {
                  d[m + "." + s] = n[s];
                });
              }
            }
            return l("blend"), l("depth"), l("cull"), l("stencil"), l("polygonOffset"), l("scissor"), l("sample"), "vao" in b && (d.vao = b.vao), d;
          }
          function be(b, d) {
            var l = {}, m = {};
            return Object.keys(b).forEach(function(n) {
              var s = b[n];
              if (Xe.isDynamic(s)) {
                m[n] = Xe.unbox(s, n);
                return;
              } else if (d && Array.isArray(s)) {
                for (var f = 0; f < s.length; ++f) if (Xe.isDynamic(s[f])) {
                  m[n] = Xe.unbox(s, n);
                  return;
                }
              }
              l[n] = s;
            }), { dynamic: m, static: l };
          }
          var Le = be(fe.context || {}, true), nr = be(fe.uniforms || {}, true), Or = be(fe.attributes || {}, false), o = be(he(fe), false), A = { gpuTime: 0, cpuTime: 0, count: 0 }, y = ee.compile(o, Or, nr, Le, A), J = y.draw, me = y.batch, i = y.scope, r = [];
          function c(b) {
            for (; r.length < b; ) r.push(null);
            return r;
          }
          function v(b, d) {
            var l;
            if (w && a.raise("context lost"), typeof b == "function") return i.call(this, null, b, 0);
            if (typeof d == "function") if (typeof b == "number") for (l = 0; l < b; ++l) i.call(this, null, d, l);
            else if (Array.isArray(b)) for (l = 0; l < b.length; ++l) i.call(this, b[l], d, l);
            else return i.call(this, b, d, 0);
            else if (typeof b == "number") {
              if (b > 0) return me.call(this, c(b | 0), b | 0);
            } else if (Array.isArray(b)) {
              if (b.length) return me.call(this, b, b.length);
            } else return J.call(this, b);
          }
          return ye(v, { stats: A, destroy: function() {
            y.destroy();
          } });
        }
        var Ae = S.setFBO = Fe({ framebuffer: Xe.define.call(null, ff, "framebuffer") });
        function Ce(fe, he) {
          var be = 0;
          ee.procs.poll();
          var Le = he.color;
          Le && (u.clearColor(+Le[0] || 0, +Le[1] || 0, +Le[2] || 0, +Le[3] || 0), be |= zs), "depth" in he && (u.clearDepth(+he.depth), be |= js), "stencil" in he && (u.clearStencil(he.stencil | 0), be |= Hs), a(!!be, "called regl.clear with no buffer specified"), u.clear(be);
        }
        function De(fe) {
          if (a(typeof fe == "object" && fe, "regl.clear() takes an object as input"), "framebuffer" in fe) if (fe.framebuffer && fe.framebuffer_reglType === "framebufferCube") for (var he = 0; he < 6; ++he) Ae(ye({ framebuffer: fe.framebuffer.faces[he] }, fe), Ce);
          else Ae(fe, Ce);
          else Ce(null, fe);
        }
        function Ne(fe) {
          a.type(fe, "function", "regl.frame() callback must be a function"), X.push(fe);
          function he() {
            var be = of(X, fe);
            a(be >= 0, "cannot cancel a frame twice");
            function Le() {
              var nr = of(X, Le);
              X[nr] = X[X.length - 1], X.length -= 1, X.length <= 0 && ve();
            }
            X[be] = Le;
          }
          return ce(), { cancel: he };
        }
        function Ie() {
          var fe = D.viewport, he = D.scissor_box;
          fe[0] = fe[1] = he[0] = he[1] = 0, F.viewportWidth = F.framebufferWidth = F.drawingBufferWidth = fe[2] = he[2] = u.drawingBufferWidth, F.viewportHeight = F.framebufferHeight = F.drawingBufferHeight = fe[3] = he[3] = u.drawingBufferHeight;
        }
        function Me() {
          F.tick += 1, F.time = de(), Ie(), ee.procs.poll();
        }
        function we() {
          ie.refresh(), Ie(), ee.procs.refresh(), I && I.update();
        }
        function de() {
          return (va() - k) / 1e3;
        }
        we();
        function Ue(fe, he) {
          a.type(he, "function", "listener callback must be a function");
          var be;
          switch (fe) {
            case "frame":
              return Ne(he);
            case "lost":
              be = le;
              break;
            case "restore":
              be = se;
              break;
            case "destroy":
              be = W;
              break;
            default:
              a.raise("invalid event, must be one of frame,lost,restore,destroy");
          }
          return be.push(he), { cancel: function() {
            for (var Le = 0; Le < be.length; ++Le) if (be[Le] === he) {
              be[Le] = be[be.length - 1], be.pop();
              return;
            }
          } };
        }
        var _e = ye(Fe, { clear: De, prop: Xe.define.bind(null, ff), context: Xe.define.bind(null, $s), this: Xe.define.bind(null, Ws), draw: Fe({}), buffer: function(fe) {
          return N.create(fe, Xs, false, false);
        }, elements: function(fe) {
          return K.create(fe, false);
        }, texture: ie.create2D, cube: ie.createCube, renderbuffer: L.create, framebuffer: S.create, framebufferCube: S.createCube, vao: O.createVAO, attributes: x, frame: Ne, on: Ue, limits: T, hasExtension: function(fe) {
          return T.extensions.indexOf(fe.toLowerCase()) >= 0;
        }, read: j, destroy: pe, _gl: u, _refresh: we, poll: function() {
          Me(), I && I.update();
        }, now: de, stats: C });
        return t.onDone(null, _e), _e;
      }
      return Ys;
    }));
  })($t)), $t.exports;
}
var Zs = Ks();
const Js = qs(Zs), ec = `precision highp float;\r
\r
uniform sampler2D data;\r
uniform vec2 resolution;\r
uniform float dpi;\r
uniform float t;\r
uniform bool isSnapshot;\r
\r
varying vec2 uv;\r
\r
// Noise functions\r
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\r
float noise2(vec2 p) {\r
  vec2 i = floor(p);\r
  vec2 f = fract(p);\r
  f = f * f * (3.0 - 2.0 * f);\r
  float a = hash(i);\r
  float b = hash(i + vec2(1.0, 0.0));\r
  float c = hash(i + vec2(0.0, 1.0));\r
  float d = hash(i + vec2(1.0, 1.0));\r
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);\r
}\r
float noise3(vec3 p) {\r
  vec3 i = floor(p);\r
  vec3 f = fract(p);\r
  f = f * f * (3.0 - 2.0 * f);\r
  vec2 uv2 = i.xy + vec2(37.0, 17.0) * i.z + f.xy;\r
  vec2 rg = vec2(hash(uv2), hash(uv2 + vec2(1.0, 0.0)));\r
  return mix(rg.x, rg.y, f.z);\r
}\r
\r
vec3 hsv2rgb(vec3 c){\r
  vec4 K = vec4(1.0, 2.0/3.0, 1.0/3.0, 3.0);\r
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);\r
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);\r
}\r
\r
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }\r
float noise2(vec2 p){\r
  vec2 i = floor(p); vec2 f = fract(p);\r
  float a = hash(i);\r
  float b = hash(i + vec2(1.0, 0.0));\r
  float c = hash(i + vec2(0.0, 1.0));\r
  float d = hash(i + vec2(1.0, 1.0));\r
  vec2 u = f*f*(3.0-2.0*f);\r
  return mix(a, b, u.x) + (c - a)*u.y*(1.0 - u.x) + (d - b)*u.x*u.y;\r
}\r
float noise3(vec3 p){ return noise2(p.xy + p.z); }\r
\r
void main(){\r
  vec2 textCoord = ((uv * vec2(0.5, -0.5)) + vec2(0.5)).yx;\r
  vec4 d = texture2D(data, textCoord);\r
  int type = int((d.r * 255.0) + 0.1);\r
  float hue = 0.0;\r
  float saturation = 0.6;\r
  float lightness = 0.3 + d.g * 0.5;\r
  float n = noise3(vec3(floor(uv * resolution / dpi), t * 0.05));\r
  float a = 1.0;\r
\r
  if (type == 0) {\r
    hue = 0.0; saturation = 0.1; lightness = 0.1; a = 0.1;\r
    if (isSnapshot) { saturation = 0.05; lightness = 1.01; a = 1.0; }\r
  } else if (type == 1) {\r
    hue = 0.1; saturation = 0.1; lightness = 0.4;\r
  } else if (type == 2) {\r
    hue = 0.1; saturation = 0.5; lightness += 0.3;\r
  } else if (type == 3) {\r
    hue = 0.6; lightness = 0.7 + d.g * 0.25 + n * 0.1;\r
    int polarity = int(mod(d.g * 255.0, 2.0) + 0.1);\r
    if (polarity == 0) { lightness += 0.01; }\r
  } else if (type == 4) {\r
    hue = 0.0; lightness += 0.4; saturation = 0.2 + (d.b * 1.5);\r
  } else if (type == 5) {\r
    hue = 0.9; saturation = 0.3;\r
  } else if (type == 6) {\r
    hue = (d.g * 0.1); saturation = 0.7; lightness = 0.7 + (d.g * 0.3) + ((n + 0.8) * 0.5);\r
    if (isSnapshot) { lightness -= 0.2; }\r
  } else if (type == 7) {\r
    hue = (d.g * 0.1); saturation = 0.3; lightness = 0.3 + d.g * 0.3;\r
  } else if (type == 8) {\r
    hue = (d.g * 0.1); lightness = 0.7 + d.g * 0.25 + n * 0.1;\r
  } else if (type == 9) {\r
    hue = 0.6; saturation = 0.4; lightness = 0.7 + d.g * 0.5;\r
  } else if (type == 10) {\r
    hue = 0.9; saturation = 0.4; lightness = 1.0;\r
  } else if (type == 11) {\r
    hue = 0.4; saturation = 0.4;\r
  } else if (type == 12) {\r
    hue = 0.18; saturation = 0.9; lightness = 0.8 + d.g * 0.2 + n * 0.05;\r
  } else if (type == 13) {\r
    hue = -0.4 + (d.g * 0.5); saturation = 0.1;\r
  } else if (type == 14) {\r
    hue = (d.g * 2.0) + t * .0008; saturation = 0.4; lightness = 0.8;\r
  } else if (type == 15) {\r
    hue = 0.8; saturation = 0.9; lightness = 0.8;\r
  } else if (type == 16) {\r
    hue = (d.g * 5.0) + t * .008; saturation = 0.2; lightness = 0.3;\r
  } else if (type == 17) {\r
    hue = 0.0; saturation = 0.4 + d.b; lightness = 0.9;\r
  } else if (type == 18) {\r
    hue = (d.g * 0.15) - 0.1; saturation = (d.g * 0.8) - 0.05; lightness = 1.5 - (d.g * 0.2);\r
  } else if (type == 19) {\r
    hue = fract(fract(d.b * 2.0) * 0.5) - 0.3; saturation = 0.7 * (d.g + 0.4) + d.b * 0.2; lightness = 0.9 * (d.g + 0.9);\r
  }\r
\r
  if (isSnapshot == false) {\r
    float n2 = noise2(floor(uv * resolution / dpi));\r
    lightness *= (0.975 + n2 * 0.025);\r
    // Add subtle dithering\r
    float dither = (n2 - 0.5) * 0.01;\r
    lightness += dither;\r
  }\r
  vec3 color = hsv2rgb(vec3(hue, saturation, lightness));\r
  gl_FragColor = vec4(color, a);\r
}\r
\r
`, rc = `precision mediump float;\r
attribute vec2 position;\r
varying vec2 uv;\r
void main() {\r
  uv = position;\r
  gl_Position = vec4(position, 0.0, 1.0);\r
}\r
\r
`;
function tc({ canvas: ir, universe: Wr, memory: Re }) {
  let ye;
  try {
    ye = Js({ canvas: ir, attributes: { preserveDrawingBuffer: true } });
  } catch {
    return null;
  }
  const Ye = Wr.width(), Gr = Wr.height();
  let je = Wr.cells(), Ee = new Uint8Array(Re.buffer, je, Ye * Gr * 4), Ke = ye.texture({ width: Ye, height: Gr, data: Ee, format: "rgba", type: "uint8" });
  const Wt = ye({ vert: rc, frag: ec, attributes: { position: [[-1, 4], [-1, -1], [4, -1]] }, uniforms: { data: () => (je = Wr.cells(), Ee = new Uint8Array(Re.buffer, je, Ye * Gr * 4), Ke({ width: Ye, height: Gr, data: Ee }), Ke), resolution: ({ viewportWidth: Yr, viewportHeight: qt }) => [Yr, qt], dpi: () => (window.devicePixelRatio || 1) * 2, t: ({ tick: Yr }) => Yr, isSnapshot: () => false }, count: 3 });
  return { draw: () => {
    ye.poll(), Wt();
  }, destroy: () => {
    try {
      Ke.destroy();
    } catch {
    }
    try {
      ye.destroy();
    } catch {
    }
  } };
}
export {
  tc as startRenderer
};
