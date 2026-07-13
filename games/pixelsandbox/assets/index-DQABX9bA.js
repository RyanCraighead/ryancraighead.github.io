(async () => {
  (function() {
    const M = document.createElement("link").relList;
    if (M && M.supports && M.supports("modulepreload")) return;
    for (const W of document.querySelectorAll('link[rel="modulepreload"]')) d(W);
    new MutationObserver((W) => {
      for (const K of W) if (K.type === "childList") for (const ce of K.addedNodes) ce.tagName === "LINK" && ce.rel === "modulepreload" && d(ce);
    }).observe(document, {
      childList: true,
      subtree: true
    });
    function m(W) {
      const K = {};
      return W.integrity && (K.integrity = W.integrity), W.referrerPolicy && (K.referrerPolicy = W.referrerPolicy), W.crossOrigin === "use-credentials" ? K.credentials = "include" : W.crossOrigin === "anonymous" ? K.credentials = "omit" : K.credentials = "same-origin", K;
    }
    function d(W) {
      if (W.ep) return;
      W.ep = true;
      const K = m(W);
      fetch(W.href, K);
    }
  })();
  var Wc = {
    exports: {}
  }, wi = {};
  var Yd;
  function hm() {
    if (Yd) return wi;
    Yd = 1;
    var S = Symbol.for("react.transitional.element"), M = Symbol.for("react.fragment");
    function m(d, W, K) {
      var ce = null;
      if (K !== void 0 && (ce = "" + K), W.key !== void 0 && (ce = "" + W.key), "key" in W) {
        K = {};
        for (var w in W) w !== "key" && (K[w] = W[w]);
      } else K = W;
      return W = K.ref, {
        $$typeof: S,
        type: d,
        key: ce,
        ref: W !== void 0 ? W : null,
        props: K
      };
    }
    return wi.Fragment = M, wi.jsx = m, wi.jsxs = m, wi;
  }
  var Ld;
  function mm() {
    return Ld || (Ld = 1, Wc.exports = hm()), Wc.exports;
  }
  var s = mm();
  const xm = "https://www.reddit.com/r/PixelSandbox/comments/1oh9rns/pixel_sandbox/", bm = window.fetch.bind(window);
  window.fetch = async (S, M) => {
    const m = typeof S == "string" ? S : S instanceof URL ? S.href : S.url, d = new URL(m, window.location.href);
    if (d.origin === window.location.origin && d.pathname.startsWith("/api/")) {
      const W = d.pathname;
      let K = {
        status: "ok"
      };
      if (W === "/api/init") K = {
        type: "init",
        postId: "portfolio-demo",
        count: 0,
        username: "portfolio-guest",
        isModerator: false
      };
      else if (W === "/api/browse") K = {
        type: "browse",
        posts: [],
        page: 1,
        pageSize: 12,
        hasMore: false
      };
      else if (W === "/api/player") K = {
        type: "player",
        posts: [],
        page: 1,
        pageSize: 12,
        hasMore: false,
        username: "portfolio-guest"
      };
      else if (W === "/api/play") K = {
        type: "play",
        postId: "portfolio-demo",
        playCount: 0
      };
      else if (W === "/api/share") K = {
        type: "share",
        postId: "portfolio-demo",
        url: xm
      };
      else if (W === "/api/vote") K = {
        type: "vote",
        postId: "portfolio-demo",
        userVote: 0,
        totalScore: 0
      };
      else if (W === "/api/set-splash") K = {
        type: "set-splash",
        postId: "portfolio-demo",
        splashUrl: ""
      };
      else if (W === "/api/splash-data") K = {
        type: "splash-data",
        postId: "portfolio-demo",
        playCount: 0,
        authorUsername: null,
        authorSnoovatarUrl: null
      };
      else if (W === "/api/auto-subscribe") K = {
        status: "standalone"
      };
      else if (W.startsWith("/api/share/resolve")) return new Response(JSON.stringify({
        status: "not-found"
      }), {
        status: 404,
        headers: {
          "Content-Type": "application/json"
        }
      });
      return new Response(JSON.stringify(K), {
        status: 200,
        headers: {
          "Content-Type": "application/json"
        }
      });
    }
    return bm(S, M);
  };
  var Fc = {
    exports: {}
  }, Me = {};
  var Gd;
  function gm() {
    if (Gd) return Me;
    Gd = 1;
    var S = Symbol.for("react.transitional.element"), M = Symbol.for("react.portal"), m = Symbol.for("react.fragment"), d = Symbol.for("react.strict_mode"), W = Symbol.for("react.profiler"), K = Symbol.for("react.consumer"), ce = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), U = Symbol.for("react.suspense"), N = Symbol.for("react.memo"), J = Symbol.for("react.lazy"), Se = Symbol.iterator;
    function Re(r) {
      return r === null || typeof r != "object" ? null : (r = Se && r[Se] || r["@@iterator"], typeof r == "function" ? r : null);
    }
    var E = {
      isMounted: function() {
        return false;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, _e = Object.assign, Ve = {};
    function Ge(r, z, I) {
      this.props = r, this.context = z, this.refs = Ve, this.updater = I || E;
    }
    Ge.prototype.isReactComponent = {}, Ge.prototype.setState = function(r, z) {
      if (typeof r != "object" && typeof r != "function" && r != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, r, z, "setState");
    }, Ge.prototype.forceUpdate = function(r) {
      this.updater.enqueueForceUpdate(this, r, "forceUpdate");
    };
    function Ke() {
    }
    Ke.prototype = Ge.prototype;
    function Ue(r, z, I) {
      this.props = r, this.context = z, this.refs = Ve, this.updater = I || E;
    }
    var pe = Ue.prototype = new Ke();
    pe.constructor = Ue, _e(pe, Ge.prototype), pe.isPureReactComponent = true;
    var We = Array.isArray, xe = {
      H: null,
      A: null,
      T: null,
      S: null,
      V: null
    }, Ce = Object.prototype.hasOwnProperty;
    function ze(r, z, I, F, ne, ke) {
      return I = ke.ref, {
        $$typeof: S,
        type: r,
        key: z,
        ref: I !== void 0 ? I : null,
        props: ke
      };
    }
    function Ie(r, z) {
      return ze(r.type, z, void 0, void 0, void 0, r.props);
    }
    function q(r) {
      return typeof r == "object" && r !== null && r.$$typeof === S;
    }
    function et(r) {
      var z = {
        "=": "=0",
        ":": "=2"
      };
      return "$" + r.replace(/[=:]/g, function(I) {
        return z[I];
      });
    }
    var He = /\/+/g;
    function rt(r, z) {
      return typeof r == "object" && r !== null && r.key != null ? et("" + r.key) : z.toString(36);
    }
    function Mt() {
    }
    function xt(r) {
      switch (r.status) {
        case "fulfilled":
          return r.value;
        case "rejected":
          throw r.reason;
        default:
          switch (typeof r.status == "string" ? r.then(Mt, Mt) : (r.status = "pending", r.then(function(z) {
            r.status === "pending" && (r.status = "fulfilled", r.value = z);
          }, function(z) {
            r.status === "pending" && (r.status = "rejected", r.reason = z);
          })), r.status) {
            case "fulfilled":
              return r.value;
            case "rejected":
              throw r.reason;
          }
      }
      throw r;
    }
    function Je(r, z, I, F, ne) {
      var ke = typeof r;
      (ke === "undefined" || ke === "boolean") && (r = null);
      var be = false;
      if (r === null) be = true;
      else switch (ke) {
        case "bigint":
        case "string":
        case "number":
          be = true;
          break;
        case "object":
          switch (r.$$typeof) {
            case S:
            case M:
              be = true;
              break;
            case J:
              return be = r._init, Je(be(r._payload), z, I, F, ne);
          }
      }
      if (be) return ne = ne(r), be = F === "" ? "." + rt(r, 0) : F, We(ne) ? (I = "", be != null && (I = be.replace(He, "$&/") + "/"), Je(ne, z, I, "", function(Xt) {
        return Xt;
      })) : ne != null && (q(ne) && (ne = Ie(ne, I + (ne.key == null || r && r.key === ne.key ? "" : ("" + ne.key).replace(He, "$&/") + "/") + be)), z.push(ne)), 1;
      be = 0;
      var dt = F === "" ? "." : F + ":";
      if (We(r)) for (var Ne = 0; Ne < r.length; Ne++) F = r[Ne], ke = dt + rt(F, Ne), be += Je(F, z, I, ke, ne);
      else if (Ne = Re(r), typeof Ne == "function") for (r = Ne.call(r), Ne = 0; !(F = r.next()).done; ) F = F.value, ke = dt + rt(F, Ne++), be += Je(F, z, I, ke, ne);
      else if (ke === "object") {
        if (typeof r.then == "function") return Je(xt(r), z, I, F, ne);
        throw z = String(r), Error("Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead.");
      }
      return be;
    }
    function j(r, z, I) {
      if (r == null) return r;
      var F = [], ne = 0;
      return Je(r, F, "", "", function(ke) {
        return z.call(I, ke, ne++);
      }), F;
    }
    function X(r) {
      if (r._status === -1) {
        var z = r._result;
        z = z(), z.then(function(I) {
          (r._status === 0 || r._status === -1) && (r._status = 1, r._result = I);
        }, function(I) {
          (r._status === 0 || r._status === -1) && (r._status = 2, r._result = I);
        }), r._status === -1 && (r._status = 0, r._result = z);
      }
      if (r._status === 1) return r._result.default;
      throw r._result;
    }
    var ae = typeof reportError == "function" ? reportError : function(r) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var z = new window.ErrorEvent("error", {
          bubbles: true,
          cancelable: true,
          message: typeof r == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r),
          error: r
        });
        if (!window.dispatchEvent(z)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", r);
        return;
      }
      console.error(r);
    };
    function Ee() {
    }
    return Me.Children = {
      map: j,
      forEach: function(r, z, I) {
        j(r, function() {
          z.apply(this, arguments);
        }, I);
      },
      count: function(r) {
        var z = 0;
        return j(r, function() {
          z++;
        }), z;
      },
      toArray: function(r) {
        return j(r, function(z) {
          return z;
        }) || [];
      },
      only: function(r) {
        if (!q(r)) throw Error("React.Children.only expected to receive a single React element child.");
        return r;
      }
    }, Me.Component = Ge, Me.Fragment = m, Me.Profiler = W, Me.PureComponent = Ue, Me.StrictMode = d, Me.Suspense = U, Me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = xe, Me.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(r) {
        return xe.H.useMemoCache(r);
      }
    }, Me.cache = function(r) {
      return function() {
        return r.apply(null, arguments);
      };
    }, Me.cloneElement = function(r, z, I) {
      if (r == null) throw Error("The argument must be a React element, but you passed " + r + ".");
      var F = _e({}, r.props), ne = r.key, ke = void 0;
      if (z != null) for (be in z.ref !== void 0 && (ke = void 0), z.key !== void 0 && (ne = "" + z.key), z) !Ce.call(z, be) || be === "key" || be === "__self" || be === "__source" || be === "ref" && z.ref === void 0 || (F[be] = z[be]);
      var be = arguments.length - 2;
      if (be === 1) F.children = I;
      else if (1 < be) {
        for (var dt = Array(be), Ne = 0; Ne < be; Ne++) dt[Ne] = arguments[Ne + 2];
        F.children = dt;
      }
      return ze(r.type, ne, void 0, void 0, ke, F);
    }, Me.createContext = function(r) {
      return r = {
        $$typeof: ce,
        _currentValue: r,
        _currentValue2: r,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, r.Provider = r, r.Consumer = {
        $$typeof: K,
        _context: r
      }, r;
    }, Me.createElement = function(r, z, I) {
      var F, ne = {}, ke = null;
      if (z != null) for (F in z.key !== void 0 && (ke = "" + z.key), z) Ce.call(z, F) && F !== "key" && F !== "__self" && F !== "__source" && (ne[F] = z[F]);
      var be = arguments.length - 2;
      if (be === 1) ne.children = I;
      else if (1 < be) {
        for (var dt = Array(be), Ne = 0; Ne < be; Ne++) dt[Ne] = arguments[Ne + 2];
        ne.children = dt;
      }
      if (r && r.defaultProps) for (F in be = r.defaultProps, be) ne[F] === void 0 && (ne[F] = be[F]);
      return ze(r, ke, void 0, void 0, null, ne);
    }, Me.createRef = function() {
      return {
        current: null
      };
    }, Me.forwardRef = function(r) {
      return {
        $$typeof: w,
        render: r
      };
    }, Me.isValidElement = q, Me.lazy = function(r) {
      return {
        $$typeof: J,
        _payload: {
          _status: -1,
          _result: r
        },
        _init: X
      };
    }, Me.memo = function(r, z) {
      return {
        $$typeof: N,
        type: r,
        compare: z === void 0 ? null : z
      };
    }, Me.startTransition = function(r) {
      var z = xe.T, I = {};
      xe.T = I;
      try {
        var F = r(), ne = xe.S;
        ne !== null && ne(I, F), typeof F == "object" && F !== null && typeof F.then == "function" && F.then(Ee, ae);
      } catch (ke) {
        ae(ke);
      } finally {
        xe.T = z;
      }
    }, Me.unstable_useCacheRefresh = function() {
      return xe.H.useCacheRefresh();
    }, Me.use = function(r) {
      return xe.H.use(r);
    }, Me.useActionState = function(r, z, I) {
      return xe.H.useActionState(r, z, I);
    }, Me.useCallback = function(r, z) {
      return xe.H.useCallback(r, z);
    }, Me.useContext = function(r) {
      return xe.H.useContext(r);
    }, Me.useDebugValue = function() {
    }, Me.useDeferredValue = function(r, z) {
      return xe.H.useDeferredValue(r, z);
    }, Me.useEffect = function(r, z, I) {
      var F = xe.H;
      if (typeof I == "function") throw Error("useEffect CRUD overload is not enabled in this build of React.");
      return F.useEffect(r, z);
    }, Me.useId = function() {
      return xe.H.useId();
    }, Me.useImperativeHandle = function(r, z, I) {
      return xe.H.useImperativeHandle(r, z, I);
    }, Me.useInsertionEffect = function(r, z) {
      return xe.H.useInsertionEffect(r, z);
    }, Me.useLayoutEffect = function(r, z) {
      return xe.H.useLayoutEffect(r, z);
    }, Me.useMemo = function(r, z) {
      return xe.H.useMemo(r, z);
    }, Me.useOptimistic = function(r, z) {
      return xe.H.useOptimistic(r, z);
    }, Me.useReducer = function(r, z, I) {
      return xe.H.useReducer(r, z, I);
    }, Me.useRef = function(r) {
      return xe.H.useRef(r);
    }, Me.useState = function(r) {
      return xe.H.useState(r);
    }, Me.useSyncExternalStore = function(r, z, I) {
      return xe.H.useSyncExternalStore(r, z, I);
    }, Me.useTransition = function() {
      return xe.H.useTransition();
    }, Me.version = "19.1.0", Me;
  }
  var Xd;
  function sr() {
    return Xd || (Xd = 1, Fc.exports = gm()), Fc.exports;
  }
  var Y = sr(), Pc = {
    exports: {}
  }, Ni = {}, Ic = {
    exports: {}
  }, er = {};
  var Vd;
  function ym() {
    return Vd || (Vd = 1, (function(S) {
      function M(j, X) {
        var ae = j.length;
        j.push(X);
        e: for (; 0 < ae; ) {
          var Ee = ae - 1 >>> 1, r = j[Ee];
          if (0 < W(r, X)) j[Ee] = X, j[ae] = r, ae = Ee;
          else break e;
        }
      }
      function m(j) {
        return j.length === 0 ? null : j[0];
      }
      function d(j) {
        if (j.length === 0) return null;
        var X = j[0], ae = j.pop();
        if (ae !== X) {
          j[0] = ae;
          e: for (var Ee = 0, r = j.length, z = r >>> 1; Ee < z; ) {
            var I = 2 * (Ee + 1) - 1, F = j[I], ne = I + 1, ke = j[ne];
            if (0 > W(F, ae)) ne < r && 0 > W(ke, F) ? (j[Ee] = ke, j[ne] = ae, Ee = ne) : (j[Ee] = F, j[I] = ae, Ee = I);
            else if (ne < r && 0 > W(ke, ae)) j[Ee] = ke, j[ne] = ae, Ee = ne;
            else break e;
          }
        }
        return X;
      }
      function W(j, X) {
        var ae = j.sortIndex - X.sortIndex;
        return ae !== 0 ? ae : j.id - X.id;
      }
      if (S.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
        var K = performance;
        S.unstable_now = function() {
          return K.now();
        };
      } else {
        var ce = Date, w = ce.now();
        S.unstable_now = function() {
          return ce.now() - w;
        };
      }
      var U = [], N = [], J = 1, Se = null, Re = 3, E = false, _e = false, Ve = false, Ge = false, Ke = typeof setTimeout == "function" ? setTimeout : null, Ue = typeof clearTimeout == "function" ? clearTimeout : null, pe = typeof setImmediate < "u" ? setImmediate : null;
      function We(j) {
        for (var X = m(N); X !== null; ) {
          if (X.callback === null) d(N);
          else if (X.startTime <= j) d(N), X.sortIndex = X.expirationTime, M(U, X);
          else break;
          X = m(N);
        }
      }
      function xe(j) {
        if (Ve = false, We(j), !_e) if (m(U) !== null) _e = true, Ce || (Ce = true, rt());
        else {
          var X = m(N);
          X !== null && Je(xe, X.startTime - j);
        }
      }
      var Ce = false, ze = -1, Ie = 5, q = -1;
      function et() {
        return Ge ? true : !(S.unstable_now() - q < Ie);
      }
      function He() {
        if (Ge = false, Ce) {
          var j = S.unstable_now();
          q = j;
          var X = true;
          try {
            e: {
              _e = false, Ve && (Ve = false, Ue(ze), ze = -1), E = true;
              var ae = Re;
              try {
                t: {
                  for (We(j), Se = m(U); Se !== null && !(Se.expirationTime > j && et()); ) {
                    var Ee = Se.callback;
                    if (typeof Ee == "function") {
                      Se.callback = null, Re = Se.priorityLevel;
                      var r = Ee(Se.expirationTime <= j);
                      if (j = S.unstable_now(), typeof r == "function") {
                        Se.callback = r, We(j), X = true;
                        break t;
                      }
                      Se === m(U) && d(U), We(j);
                    } else d(U);
                    Se = m(U);
                  }
                  if (Se !== null) X = true;
                  else {
                    var z = m(N);
                    z !== null && Je(xe, z.startTime - j), X = false;
                  }
                }
                break e;
              } finally {
                Se = null, Re = ae, E = false;
              }
              X = void 0;
            }
          } finally {
            X ? rt() : Ce = false;
          }
        }
      }
      var rt;
      if (typeof pe == "function") rt = function() {
        pe(He);
      };
      else if (typeof MessageChannel < "u") {
        var Mt = new MessageChannel(), xt = Mt.port2;
        Mt.port1.onmessage = He, rt = function() {
          xt.postMessage(null);
        };
      } else rt = function() {
        Ke(He, 0);
      };
      function Je(j, X) {
        ze = Ke(function() {
          j(S.unstable_now());
        }, X);
      }
      S.unstable_IdlePriority = 5, S.unstable_ImmediatePriority = 1, S.unstable_LowPriority = 4, S.unstable_NormalPriority = 3, S.unstable_Profiling = null, S.unstable_UserBlockingPriority = 2, S.unstable_cancelCallback = function(j) {
        j.callback = null;
      }, S.unstable_forceFrameRate = function(j) {
        0 > j || 125 < j ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ie = 0 < j ? Math.floor(1e3 / j) : 5;
      }, S.unstable_getCurrentPriorityLevel = function() {
        return Re;
      }, S.unstable_next = function(j) {
        switch (Re) {
          case 1:
          case 2:
          case 3:
            var X = 3;
            break;
          default:
            X = Re;
        }
        var ae = Re;
        Re = X;
        try {
          return j();
        } finally {
          Re = ae;
        }
      }, S.unstable_requestPaint = function() {
        Ge = true;
      }, S.unstable_runWithPriority = function(j, X) {
        switch (j) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            j = 3;
        }
        var ae = Re;
        Re = j;
        try {
          return X();
        } finally {
          Re = ae;
        }
      }, S.unstable_scheduleCallback = function(j, X, ae) {
        var Ee = S.unstable_now();
        switch (typeof ae == "object" && ae !== null ? (ae = ae.delay, ae = typeof ae == "number" && 0 < ae ? Ee + ae : Ee) : ae = Ee, j) {
          case 1:
            var r = -1;
            break;
          case 2:
            r = 250;
            break;
          case 5:
            r = 1073741823;
            break;
          case 4:
            r = 1e4;
            break;
          default:
            r = 5e3;
        }
        return r = ae + r, j = {
          id: J++,
          callback: X,
          priorityLevel: j,
          startTime: ae,
          expirationTime: r,
          sortIndex: -1
        }, ae > Ee ? (j.sortIndex = ae, M(N, j), m(U) === null && j === m(N) && (Ve ? (Ue(ze), ze = -1) : Ve = true, Je(xe, ae - Ee))) : (j.sortIndex = r, M(U, j), _e || E || (_e = true, Ce || (Ce = true, rt()))), j;
      }, S.unstable_shouldYield = et, S.unstable_wrapCallback = function(j) {
        var X = Re;
        return function() {
          var ae = Re;
          Re = X;
          try {
            return j.apply(this, arguments);
          } finally {
            Re = ae;
          }
        };
      };
    })(er)), er;
  }
  var Qd;
  function pm() {
    return Qd || (Qd = 1, Ic.exports = ym()), Ic.exports;
  }
  var tr = {
    exports: {}
  }, Ot = {};
  var Zd;
  function vm() {
    if (Zd) return Ot;
    Zd = 1;
    var S = sr();
    function M(U) {
      var N = "https://react.dev/errors/" + U;
      if (1 < arguments.length) {
        N += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var J = 2; J < arguments.length; J++) N += "&args[]=" + encodeURIComponent(arguments[J]);
      }
      return "Minified React error #" + U + "; visit " + N + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function m() {
    }
    var d = {
      d: {
        f: m,
        r: function() {
          throw Error(M(522));
        },
        D: m,
        C: m,
        L: m,
        m,
        X: m,
        S: m,
        M: m
      },
      p: 0,
      findDOMNode: null
    }, W = Symbol.for("react.portal");
    function K(U, N, J) {
      var Se = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: W,
        key: Se == null ? null : "" + Se,
        children: U,
        containerInfo: N,
        implementation: J
      };
    }
    var ce = S.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function w(U, N) {
      if (U === "font") return "";
      if (typeof N == "string") return N === "use-credentials" ? N : "";
    }
    return Ot.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d, Ot.createPortal = function(U, N) {
      var J = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!N || N.nodeType !== 1 && N.nodeType !== 9 && N.nodeType !== 11) throw Error(M(299));
      return K(U, N, null, J);
    }, Ot.flushSync = function(U) {
      var N = ce.T, J = d.p;
      try {
        if (ce.T = null, d.p = 2, U) return U();
      } finally {
        ce.T = N, d.p = J, d.d.f();
      }
    }, Ot.preconnect = function(U, N) {
      typeof U == "string" && (N ? (N = N.crossOrigin, N = typeof N == "string" ? N === "use-credentials" ? N : "" : void 0) : N = null, d.d.C(U, N));
    }, Ot.prefetchDNS = function(U) {
      typeof U == "string" && d.d.D(U);
    }, Ot.preinit = function(U, N) {
      if (typeof U == "string" && N && typeof N.as == "string") {
        var J = N.as, Se = w(J, N.crossOrigin), Re = typeof N.integrity == "string" ? N.integrity : void 0, E = typeof N.fetchPriority == "string" ? N.fetchPriority : void 0;
        J === "style" ? d.d.S(U, typeof N.precedence == "string" ? N.precedence : void 0, {
          crossOrigin: Se,
          integrity: Re,
          fetchPriority: E
        }) : J === "script" && d.d.X(U, {
          crossOrigin: Se,
          integrity: Re,
          fetchPriority: E,
          nonce: typeof N.nonce == "string" ? N.nonce : void 0
        });
      }
    }, Ot.preinitModule = function(U, N) {
      if (typeof U == "string") if (typeof N == "object" && N !== null) {
        if (N.as == null || N.as === "script") {
          var J = w(N.as, N.crossOrigin);
          d.d.M(U, {
            crossOrigin: J,
            integrity: typeof N.integrity == "string" ? N.integrity : void 0,
            nonce: typeof N.nonce == "string" ? N.nonce : void 0
          });
        }
      } else N == null && d.d.M(U);
    }, Ot.preload = function(U, N) {
      if (typeof U == "string" && typeof N == "object" && N !== null && typeof N.as == "string") {
        var J = N.as, Se = w(J, N.crossOrigin);
        d.d.L(U, J, {
          crossOrigin: Se,
          integrity: typeof N.integrity == "string" ? N.integrity : void 0,
          nonce: typeof N.nonce == "string" ? N.nonce : void 0,
          type: typeof N.type == "string" ? N.type : void 0,
          fetchPriority: typeof N.fetchPriority == "string" ? N.fetchPriority : void 0,
          referrerPolicy: typeof N.referrerPolicy == "string" ? N.referrerPolicy : void 0,
          imageSrcSet: typeof N.imageSrcSet == "string" ? N.imageSrcSet : void 0,
          imageSizes: typeof N.imageSizes == "string" ? N.imageSizes : void 0,
          media: typeof N.media == "string" ? N.media : void 0
        });
      }
    }, Ot.preloadModule = function(U, N) {
      if (typeof U == "string") if (N) {
        var J = w(N.as, N.crossOrigin);
        d.d.m(U, {
          as: typeof N.as == "string" && N.as !== "script" ? N.as : void 0,
          crossOrigin: J,
          integrity: typeof N.integrity == "string" ? N.integrity : void 0
        });
      } else d.d.m(U);
    }, Ot.requestFormReset = function(U) {
      d.d.r(U);
    }, Ot.unstable_batchedUpdates = function(U, N) {
      return U(N);
    }, Ot.useFormState = function(U, N, J) {
      return ce.H.useFormState(U, N, J);
    }, Ot.useFormStatus = function() {
      return ce.H.useHostTransitionStatus();
    }, Ot.version = "19.1.0", Ot;
  }
  var Kd;
  function Sm() {
    if (Kd) return tr.exports;
    Kd = 1;
    function S() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(S);
      } catch (M) {
        console.error(M);
      }
    }
    return S(), tr.exports = vm(), tr.exports;
  }
  var Jd;
  function jm() {
    if (Jd) return Ni;
    Jd = 1;
    var S = pm(), M = sr(), m = Sm();
    function d(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var l = 2; l < arguments.length; l++) t += "&args[]=" + encodeURIComponent(arguments[l]);
      }
      return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function W(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function K(e) {
      var t = e, l = e;
      if (e.alternate) for (; t.return; ) t = t.return;
      else {
        e = t;
        do
          t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
        while (e);
      }
      return t.tag === 3 ? l : null;
    }
    function ce(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
      }
      return null;
    }
    function w(e) {
      if (K(e) !== e) throw Error(d(188));
    }
    function U(e) {
      var t = e.alternate;
      if (!t) {
        if (t = K(e), t === null) throw Error(d(188));
        return t !== e ? null : e;
      }
      for (var l = e, a = t; ; ) {
        var n = l.return;
        if (n === null) break;
        var i = n.alternate;
        if (i === null) {
          if (a = n.return, a !== null) {
            l = a;
            continue;
          }
          break;
        }
        if (n.child === i.child) {
          for (i = n.child; i; ) {
            if (i === l) return w(n), e;
            if (i === a) return w(n), t;
            i = i.sibling;
          }
          throw Error(d(188));
        }
        if (l.return !== a.return) l = n, a = i;
        else {
          for (var u = false, c = n.child; c; ) {
            if (c === l) {
              u = true, l = n, a = i;
              break;
            }
            if (c === a) {
              u = true, a = n, l = i;
              break;
            }
            c = c.sibling;
          }
          if (!u) {
            for (c = i.child; c; ) {
              if (c === l) {
                u = true, l = i, a = n;
                break;
              }
              if (c === a) {
                u = true, a = i, l = n;
                break;
              }
              c = c.sibling;
            }
            if (!u) throw Error(d(189));
          }
        }
        if (l.alternate !== a) throw Error(d(190));
      }
      if (l.tag !== 3) throw Error(d(188));
      return l.stateNode.current === l ? e : t;
    }
    function N(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (t = N(e), t !== null) return t;
        e = e.sibling;
      }
      return null;
    }
    var J = Object.assign, Se = Symbol.for("react.element"), Re = Symbol.for("react.transitional.element"), E = Symbol.for("react.portal"), _e = Symbol.for("react.fragment"), Ve = Symbol.for("react.strict_mode"), Ge = Symbol.for("react.profiler"), Ke = Symbol.for("react.provider"), Ue = Symbol.for("react.consumer"), pe = Symbol.for("react.context"), We = Symbol.for("react.forward_ref"), xe = Symbol.for("react.suspense"), Ce = Symbol.for("react.suspense_list"), ze = Symbol.for("react.memo"), Ie = Symbol.for("react.lazy"), q = Symbol.for("react.activity"), et = Symbol.for("react.memo_cache_sentinel"), He = Symbol.iterator;
    function rt(e) {
      return e === null || typeof e != "object" ? null : (e = He && e[He] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var Mt = Symbol.for("react.client.reference");
    function xt(e) {
      if (e == null) return null;
      if (typeof e == "function") return e.$$typeof === Mt ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case _e:
          return "Fragment";
        case Ge:
          return "Profiler";
        case Ve:
          return "StrictMode";
        case xe:
          return "Suspense";
        case Ce:
          return "SuspenseList";
        case q:
          return "Activity";
      }
      if (typeof e == "object") switch (e.$$typeof) {
        case E:
          return "Portal";
        case pe:
          return (e.displayName || "Context") + ".Provider";
        case Ue:
          return (e._context.displayName || "Context") + ".Consumer";
        case We:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ze:
          return t = e.displayName || null, t !== null ? t : xt(e.type) || "Memo";
        case Ie:
          t = e._payload, e = e._init;
          try {
            return xt(e(t));
          } catch {
          }
      }
      return null;
    }
    var Je = Array.isArray, j = M.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = m.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
      pending: false,
      data: null,
      method: null,
      action: null
    }, Ee = [], r = -1;
    function z(e) {
      return {
        current: e
      };
    }
    function I(e) {
      0 > r || (e.current = Ee[r], Ee[r] = null, r--);
    }
    function F(e, t) {
      r++, Ee[r] = e.current, e.current = t;
    }
    var ne = z(null), ke = z(null), be = z(null), dt = z(null);
    function Ne(e, t) {
      switch (F(be, t), F(ke, e), F(ne, null), t.nodeType) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? md(e) : 0;
          break;
        default:
          if (e = t.tagName, t = t.namespaceURI) t = md(t), e = xd(t, e);
          else switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
      }
      I(ne), F(ne, e);
    }
    function Xt() {
      I(ne), I(ke), I(be);
    }
    function cl(e) {
      e.memoizedState !== null && F(dt, e);
      var t = ne.current, l = xd(t, e.type);
      t !== l && (F(ke, e), F(ne, l));
    }
    function wl(e) {
      ke.current === e && (I(ne), I(ke)), dt.current === e && (I(dt), yi._currentValue = ae);
    }
    var je = Object.prototype.hasOwnProperty, de = S.unstable_scheduleCallback, ya = S.unstable_cancelCallback, La = S.unstable_shouldYield, pa = S.unstable_requestPaint, Rt = S.unstable_now, rl = S.unstable_getCurrentPriorityLevel, Ut = S.unstable_ImmediatePriority, Vl = S.unstable_UserBlockingPriority, Nl = S.unstable_NormalPriority, ct = S.unstable_LowPriority, Ql = S.unstable_IdlePriority, Ga = S.log, R = S.unstable_setDisableYieldValue, Q = null, k = null;
    function D(e) {
      if (typeof Ga == "function" && R(e), k && typeof k.setStrictMode == "function") try {
        k.setStrictMode(Q, e);
      } catch {
      }
    }
    var L = Math.clz32 ? Math.clz32 : V, H = Math.log, Z = Math.LN2;
    function V(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (H(e) / Z | 0) | 0;
    }
    var $ = 256, re = 4194304;
    function oe(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 4194048;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function ie(e, t, l) {
      var a = e.pendingLanes;
      if (a === 0) return 0;
      var n = 0, i = e.suspendedLanes, u = e.pingedLanes;
      e = e.warmLanes;
      var c = a & 134217727;
      return c !== 0 ? (a = c & ~i, a !== 0 ? n = oe(a) : (u &= c, u !== 0 ? n = oe(u) : l || (l = c & ~e, l !== 0 && (n = oe(l))))) : (c = a & ~i, c !== 0 ? n = oe(c) : u !== 0 ? n = oe(u) : l || (l = a & ~e, l !== 0 && (n = oe(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, l = t & -t, i >= l || i === 32 && (l & 4194048) !== 0) ? t : n;
    }
    function we(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function ge(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function he() {
      var e = $;
      return $ <<= 1, ($ & 4194048) === 0 && ($ = 256), e;
    }
    function fe() {
      var e = re;
      return re <<= 1, (re & 62914560) === 0 && (re = 4194304), e;
    }
    function te(e) {
      for (var t = [], l = 0; 31 > l; l++) t.push(e);
      return t;
    }
    function se(e, t) {
      e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function it(e, t, l, a, n, i) {
      var u = e.pendingLanes;
      e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
      var c = e.entanglements, o = e.expirationTimes, y = e.hiddenUpdates;
      for (l = u & ~l; 0 < l; ) {
        var T = 31 - L(l), A = 1 << T;
        c[T] = 0, o[T] = -1;
        var p = y[T];
        if (p !== null) for (y[T] = null, T = 0; T < p.length; T++) {
          var v = p[T];
          v !== null && (v.lane &= -536870913);
        }
        l &= ~A;
      }
      a !== 0 && qt(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(u & ~t));
    }
    function qt(e, t, l) {
      e.pendingLanes |= t, e.suspendedLanes &= ~t;
      var a = 31 - L(t);
      e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 4194090;
    }
    function ml(e, t) {
      var l = e.entangledLanes |= t;
      for (e = e.entanglements; l; ) {
        var a = 31 - L(l), n = 1 << a;
        n & t | e[a] & t && (e[a] |= t), l &= ~n;
      }
    }
    function Pt(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function Zl(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function Ti() {
      var e = X.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Rd(e.type));
    }
    function _i(e, t) {
      var l = X.p;
      try {
        return X.p = e, t();
      } finally {
        X.p = l;
      }
    }
    var ol = Math.random().toString(36).slice(2), bt = "__reactFiber$" + ol, At = "__reactProps$" + ol, Kl = "__reactContainer$" + ol, zn = "__reactEvents$" + ol, Mn = "__reactListeners$" + ol, Ci = "__reactHandles$" + ol, Te = "__reactResources$" + ol, El = "__reactMarker$" + ol;
    function Tn(e) {
      delete e[bt], delete e[At], delete e[zn], delete e[Mn], delete e[Ci];
    }
    function zl(e) {
      var t = e[bt];
      if (t) return t;
      for (var l = e.parentNode; l; ) {
        if (t = l[Kl] || l[bt]) {
          if (l = t.alternate, t.child !== null || l !== null && l.child !== null) for (e = pd(e); e !== null; ) {
            if (l = e[bt]) return l;
            e = pd(e);
          }
          return t;
        }
        e = l, l = e.parentNode;
      }
      return null;
    }
    function Ml(e) {
      if (e = e[bt] || e[Kl]) {
        var t = e.tag;
        if (t === 5 || t === 6 || t === 13 || t === 26 || t === 27 || t === 3) return e;
      }
      return null;
    }
    function va(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(d(33));
    }
    function Jl(e) {
      var t = e[Te];
      return t || (t = e[Te] = {
        hoistableStyles: /* @__PURE__ */ new Map(),
        hoistableScripts: /* @__PURE__ */ new Map()
      }), t;
    }
    function De(e) {
      e[El] = true;
    }
    var Ai = /* @__PURE__ */ new Set(), _n = {};
    function xl(e, t) {
      Tl(e, t), Tl(e + "Capture", t);
    }
    function Tl(e, t) {
      for (_n[e] = t, e = 0; e < t.length; e++) Ai.add(t[e]);
    }
    var Di = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Cn = {}, Xa = {};
    function x(e) {
      return je.call(Xa, e) ? true : je.call(Cn, e) ? false : Di.test(e) ? Xa[e] = true : (Cn[e] = true, false);
    }
    function b(e, t, l) {
      if (x(t)) if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + l);
      }
    }
    function _(e, t, l) {
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, "" + l);
      }
    }
    function O(e, t, l, a) {
      if (a === null) e.removeAttribute(l);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(l);
            return;
        }
        e.setAttributeNS(t, l, "" + a);
      }
    }
    var P, G;
    function B(e) {
      if (P === void 0) try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        P = t && t[1] || "", G = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
      return `
` + P + e + G;
    }
    var ee = false;
    function Ye(e, t) {
      if (!e || ee) return "";
      ee = true;
      var l = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var a = {
          DetermineComponentFrameRoot: function() {
            try {
              if (t) {
                var A = function() {
                  throw Error();
                };
                if (Object.defineProperty(A.prototype, "props", {
                  set: function() {
                    throw Error();
                  }
                }), typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(A, []);
                  } catch (v) {
                    var p = v;
                  }
                  Reflect.construct(e, [], A);
                } else {
                  try {
                    A.call();
                  } catch (v) {
                    p = v;
                  }
                  e.call(A.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (v) {
                  p = v;
                }
                (A = e()) && typeof A.catch == "function" && A.catch(function() {
                });
              }
            } catch (v) {
              if (v && p && typeof v.stack == "string") return [
                v.stack,
                p.stack
              ];
            }
            return [
              null,
              null
            ];
          }
        };
        a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var n = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
        n && n.configurable && Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot"
        });
        var i = a.DetermineComponentFrameRoot(), u = i[0], c = i[1];
        if (u && c) {
          var o = u.split(`
`), y = c.split(`
`);
          for (n = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); ) a++;
          for (; n < y.length && !y[n].includes("DetermineComponentFrameRoot"); ) n++;
          if (a === o.length || n === y.length) for (a = o.length - 1, n = y.length - 1; 1 <= a && 0 <= n && o[a] !== y[n]; ) n--;
          for (; 1 <= a && 0 <= n; a--, n--) if (o[a] !== y[n]) {
            if (a !== 1 || n !== 1) do
              if (a--, n--, 0 > n || o[a] !== y[n]) {
                var T = `
` + o[a].replace(" at new ", " at ");
                return e.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", e.displayName)), T;
              }
            while (1 <= a && 0 <= n);
            break;
          }
        }
      } finally {
        ee = false, Error.prepareStackTrace = l;
      }
      return (l = e ? e.displayName || e.name : "") ? B(l) : "";
    }
    function wt(e) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return B(e.type);
        case 16:
          return B("Lazy");
        case 13:
          return B("Suspense");
        case 19:
          return B("SuspenseList");
        case 0:
        case 15:
          return Ye(e.type, false);
        case 11:
          return Ye(e.type.render, false);
        case 1:
          return Ye(e.type, true);
        case 31:
          return B("Activity");
        default:
          return "";
      }
    }
    function Qe(e) {
      try {
        var t = "";
        do
          t += wt(e), e = e.return;
        while (e);
        return t;
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack;
      }
    }
    function tt(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return e;
        default:
          return "";
      }
    }
    function bl(e) {
      var t = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
    }
    function kt(e) {
      var t = bl(e) ? "checked" : "value", l = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), a = "" + e[t];
      if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
        var n = l.get, i = l.set;
        return Object.defineProperty(e, t, {
          configurable: true,
          get: function() {
            return n.call(this);
          },
          set: function(u) {
            a = "" + u, i.call(this, u);
          }
        }), Object.defineProperty(e, t, {
          enumerable: l.enumerable
        }), {
          getValue: function() {
            return a;
          },
          setValue: function(u) {
            a = "" + u;
          },
          stopTracking: function() {
            e._valueTracker = null, delete e[t];
          }
        };
      }
    }
    function Sa(e) {
      e._valueTracker || (e._valueTracker = kt(e));
    }
    function Vt(e) {
      if (!e) return false;
      var t = e._valueTracker;
      if (!t) return true;
      var l = t.getValue(), a = "";
      return e && (a = bl(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), true) : false;
    }
    function gl(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var cr = /[\n"\\]/g;
    function It(e) {
      return e.replace(cr, function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      });
    }
    function Ks(e, t, l, a, n, i, u, c) {
      e.name = "", u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" ? e.type = u : e.removeAttribute("type"), t != null ? u === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + tt(t)) : e.value !== "" + tt(t) && (e.value = "" + tt(t)) : u !== "submit" && u !== "reset" || e.removeAttribute("value"), t != null ? Js(e, u, tt(t)) : l != null ? Js(e, u, tt(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + tt(c) : e.removeAttribute("name");
    }
    function rr(e, t, l, a, n, i, u, c) {
      if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
        if (!(i !== "submit" && i !== "reset" || t != null)) return;
        l = l != null ? "" + tt(l) : "", t = t != null ? "" + tt(t) : l, c || t === e.value || (e.value = t), e.defaultValue = t;
      }
      a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = c ? e.checked : !!a, e.defaultChecked = !!a, u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.name = u);
    }
    function Js(e, t, l) {
      t === "number" && gl(e.ownerDocument) === e || e.defaultValue === "" + l || (e.defaultValue = "" + l);
    }
    function Va(e, t, l, a) {
      if (e = e.options, t) {
        t = {};
        for (var n = 0; n < l.length; n++) t["$" + l[n]] = true;
        for (l = 0; l < e.length; l++) n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = true);
      } else {
        for (l = "" + tt(l), t = null, n = 0; n < e.length; n++) {
          if (e[n].value === l) {
            e[n].selected = true, a && (e[n].defaultSelected = true);
            return;
          }
          t !== null || e[n].disabled || (t = e[n]);
        }
        t !== null && (t.selected = true);
      }
    }
    function or(e, t, l) {
      if (t != null && (t = "" + tt(t), t !== e.value && (e.value = t), l == null)) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = l != null ? "" + tt(l) : "";
    }
    function fr(e, t, l, a) {
      if (t == null) {
        if (a != null) {
          if (l != null) throw Error(d(92));
          if (Je(a)) {
            if (1 < a.length) throw Error(d(93));
            a = a[0];
          }
          l = a;
        }
        l == null && (l = ""), t = l;
      }
      l = tt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a);
    }
    function Qa(e, t) {
      if (t) {
        var l = e.firstChild;
        if (l && l === e.lastChild && l.nodeType === 3) {
          l.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var o0 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function dr(e, t, l) {
      var a = t.indexOf("--") === 0;
      l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || o0.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
    }
    function hr(e, t, l) {
      if (t != null && typeof t != "object") throw Error(d(62));
      if (e = e.style, l != null) {
        for (var a in l) !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "");
        for (var n in t) a = t[n], t.hasOwnProperty(n) && l[n] !== a && dr(e, n, a);
      } else for (var i in t) t.hasOwnProperty(i) && dr(e, i, t[i]);
    }
    function $s(e) {
      if (e.indexOf("-") === -1) return false;
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return false;
        default:
          return true;
      }
    }
    var f0 = /* @__PURE__ */ new Map([
      [
        "acceptCharset",
        "accept-charset"
      ],
      [
        "htmlFor",
        "for"
      ],
      [
        "httpEquiv",
        "http-equiv"
      ],
      [
        "crossOrigin",
        "crossorigin"
      ],
      [
        "accentHeight",
        "accent-height"
      ],
      [
        "alignmentBaseline",
        "alignment-baseline"
      ],
      [
        "arabicForm",
        "arabic-form"
      ],
      [
        "baselineShift",
        "baseline-shift"
      ],
      [
        "capHeight",
        "cap-height"
      ],
      [
        "clipPath",
        "clip-path"
      ],
      [
        "clipRule",
        "clip-rule"
      ],
      [
        "colorInterpolation",
        "color-interpolation"
      ],
      [
        "colorInterpolationFilters",
        "color-interpolation-filters"
      ],
      [
        "colorProfile",
        "color-profile"
      ],
      [
        "colorRendering",
        "color-rendering"
      ],
      [
        "dominantBaseline",
        "dominant-baseline"
      ],
      [
        "enableBackground",
        "enable-background"
      ],
      [
        "fillOpacity",
        "fill-opacity"
      ],
      [
        "fillRule",
        "fill-rule"
      ],
      [
        "floodColor",
        "flood-color"
      ],
      [
        "floodOpacity",
        "flood-opacity"
      ],
      [
        "fontFamily",
        "font-family"
      ],
      [
        "fontSize",
        "font-size"
      ],
      [
        "fontSizeAdjust",
        "font-size-adjust"
      ],
      [
        "fontStretch",
        "font-stretch"
      ],
      [
        "fontStyle",
        "font-style"
      ],
      [
        "fontVariant",
        "font-variant"
      ],
      [
        "fontWeight",
        "font-weight"
      ],
      [
        "glyphName",
        "glyph-name"
      ],
      [
        "glyphOrientationHorizontal",
        "glyph-orientation-horizontal"
      ],
      [
        "glyphOrientationVertical",
        "glyph-orientation-vertical"
      ],
      [
        "horizAdvX",
        "horiz-adv-x"
      ],
      [
        "horizOriginX",
        "horiz-origin-x"
      ],
      [
        "imageRendering",
        "image-rendering"
      ],
      [
        "letterSpacing",
        "letter-spacing"
      ],
      [
        "lightingColor",
        "lighting-color"
      ],
      [
        "markerEnd",
        "marker-end"
      ],
      [
        "markerMid",
        "marker-mid"
      ],
      [
        "markerStart",
        "marker-start"
      ],
      [
        "overlinePosition",
        "overline-position"
      ],
      [
        "overlineThickness",
        "overline-thickness"
      ],
      [
        "paintOrder",
        "paint-order"
      ],
      [
        "panose-1",
        "panose-1"
      ],
      [
        "pointerEvents",
        "pointer-events"
      ],
      [
        "renderingIntent",
        "rendering-intent"
      ],
      [
        "shapeRendering",
        "shape-rendering"
      ],
      [
        "stopColor",
        "stop-color"
      ],
      [
        "stopOpacity",
        "stop-opacity"
      ],
      [
        "strikethroughPosition",
        "strikethrough-position"
      ],
      [
        "strikethroughThickness",
        "strikethrough-thickness"
      ],
      [
        "strokeDasharray",
        "stroke-dasharray"
      ],
      [
        "strokeDashoffset",
        "stroke-dashoffset"
      ],
      [
        "strokeLinecap",
        "stroke-linecap"
      ],
      [
        "strokeLinejoin",
        "stroke-linejoin"
      ],
      [
        "strokeMiterlimit",
        "stroke-miterlimit"
      ],
      [
        "strokeOpacity",
        "stroke-opacity"
      ],
      [
        "strokeWidth",
        "stroke-width"
      ],
      [
        "textAnchor",
        "text-anchor"
      ],
      [
        "textDecoration",
        "text-decoration"
      ],
      [
        "textRendering",
        "text-rendering"
      ],
      [
        "transformOrigin",
        "transform-origin"
      ],
      [
        "underlinePosition",
        "underline-position"
      ],
      [
        "underlineThickness",
        "underline-thickness"
      ],
      [
        "unicodeBidi",
        "unicode-bidi"
      ],
      [
        "unicodeRange",
        "unicode-range"
      ],
      [
        "unitsPerEm",
        "units-per-em"
      ],
      [
        "vAlphabetic",
        "v-alphabetic"
      ],
      [
        "vHanging",
        "v-hanging"
      ],
      [
        "vIdeographic",
        "v-ideographic"
      ],
      [
        "vMathematical",
        "v-mathematical"
      ],
      [
        "vectorEffect",
        "vector-effect"
      ],
      [
        "vertAdvY",
        "vert-adv-y"
      ],
      [
        "vertOriginX",
        "vert-origin-x"
      ],
      [
        "vertOriginY",
        "vert-origin-y"
      ],
      [
        "wordSpacing",
        "word-spacing"
      ],
      [
        "writingMode",
        "writing-mode"
      ],
      [
        "xmlnsXlink",
        "xmlns:xlink"
      ],
      [
        "xHeight",
        "x-height"
      ]
    ]), d0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Oi(e) {
      return d0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    var Ws = null;
    function Fs(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var Za = null, Ka = null;
    function mr(e) {
      var t = Ml(e);
      if (t && (e = t.stateNode)) {
        var l = e[At] || null;
        e: switch (e = t.stateNode, t.type) {
          case "input":
            if (Ks(e, l.value, l.defaultValue, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name), t = l.name, l.type === "radio" && t != null) {
              for (l = e; l.parentNode; ) l = l.parentNode;
              for (l = l.querySelectorAll('input[name="' + It("" + t) + '"][type="radio"]'), t = 0; t < l.length; t++) {
                var a = l[t];
                if (a !== e && a.form === e.form) {
                  var n = a[At] || null;
                  if (!n) throw Error(d(90));
                  Ks(a, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name);
                }
              }
              for (t = 0; t < l.length; t++) a = l[t], a.form === e.form && Vt(a);
            }
            break e;
          case "textarea":
            or(e, l.value, l.defaultValue);
            break e;
          case "select":
            t = l.value, t != null && Va(e, !!l.multiple, t, false);
        }
      }
    }
    var Ps = false;
    function xr(e, t, l) {
      if (Ps) return e(t, l);
      Ps = true;
      try {
        var a = e(t);
        return a;
      } finally {
        if (Ps = false, (Za !== null || Ka !== null) && (ys(), Za && (t = Za, e = Ka, Ka = Za = null, mr(t), e))) for (t = 0; t < e.length; t++) mr(e[t]);
      }
    }
    function An(e, t) {
      var l = e.stateNode;
      if (l === null) return null;
      var a = l[At] || null;
      if (a === null) return null;
      l = a[t];
      e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
          break e;
        default:
          e = false;
      }
      if (e) return null;
      if (l && typeof l != "function") throw Error(d(231, t, typeof l));
      return l;
    }
    var _l = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Is = false;
    if (_l) try {
      var Dn = {};
      Object.defineProperty(Dn, "passive", {
        get: function() {
          Is = true;
        }
      }), window.addEventListener("test", Dn, Dn), window.removeEventListener("test", Dn, Dn);
    } catch {
      Is = false;
    }
    var $l = null, eu = null, Ri = null;
    function br() {
      if (Ri) return Ri;
      var e, t = eu, l = t.length, a, n = "value" in $l ? $l.value : $l.textContent, i = n.length;
      for (e = 0; e < l && t[e] === n[e]; e++) ;
      var u = l - e;
      for (a = 1; a <= u && t[l - a] === n[i - a]; a++) ;
      return Ri = n.slice(e, 1 < a ? 1 - a : void 0);
    }
    function Ui(e) {
      var t = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function ki() {
      return true;
    }
    function gr() {
      return false;
    }
    function Ht(e) {
      function t(l, a, n, i, u) {
        this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = u, this.currentTarget = null;
        for (var c in e) e.hasOwnProperty(c) && (l = e[c], this[c] = l ? l(i) : i[c]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === false) ? ki : gr, this.isPropagationStopped = gr, this;
      }
      return J(t.prototype, {
        preventDefault: function() {
          this.defaultPrevented = true;
          var l = this.nativeEvent;
          l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = false), this.isDefaultPrevented = ki);
        },
        stopPropagation: function() {
          var l = this.nativeEvent;
          l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = true), this.isPropagationStopped = ki);
        },
        persist: function() {
        },
        isPersistent: ki
      }), t;
    }
    var ja = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Bi = Ht(ja), On = J({}, ja, {
      view: 0,
      detail: 0
    }), h0 = Ht(On), tu, lu, Rn, qi = J({}, On, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: nu,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== Rn && (Rn && e.type === "mousemove" ? (tu = e.screenX - Rn.screenX, lu = e.screenY - Rn.screenY) : lu = tu = 0, Rn = e), tu);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : lu;
      }
    }), yr = Ht(qi), m0 = J({}, qi, {
      dataTransfer: 0
    }), x0 = Ht(m0), b0 = J({}, On, {
      relatedTarget: 0
    }), au = Ht(b0), g0 = J({}, ja, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), y0 = Ht(g0), p0 = J({}, ja, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), v0 = Ht(p0), S0 = J({}, ja, {
      data: 0
    }), pr = Ht(S0), j0 = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified"
    }, w0 = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta"
    }, N0 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function E0(e) {
      var t = this.nativeEvent;
      return t.getModifierState ? t.getModifierState(e) : (e = N0[e]) ? !!t[e] : false;
    }
    function nu() {
      return E0;
    }
    var z0 = J({}, On, {
      key: function(e) {
        if (e.key) {
          var t = j0[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress" ? (e = Ui(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? w0[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: nu,
      charCode: function(e) {
        return e.type === "keypress" ? Ui(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? Ui(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), M0 = Ht(z0), T0 = J({}, qi, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0
    }), vr = Ht(T0), _0 = J({}, On, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: nu
    }), C0 = Ht(_0), A0 = J({}, ja, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), D0 = Ht(A0), O0 = J({}, qi, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), R0 = Ht(O0), U0 = J({}, ja, {
      newState: 0,
      oldState: 0
    }), k0 = Ht(U0), B0 = [
      9,
      13,
      27,
      32
    ], iu = _l && "CompositionEvent" in window, Un = null;
    _l && "documentMode" in document && (Un = document.documentMode);
    var q0 = _l && "TextEvent" in window && !Un, Sr = _l && (!iu || Un && 8 < Un && 11 >= Un), jr = " ", wr = false;
    function Nr(e, t) {
      switch (e) {
        case "keyup":
          return B0.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return true;
        default:
          return false;
      }
    }
    function Er(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var Ja = false;
    function H0(e, t) {
      switch (e) {
        case "compositionend":
          return Er(t);
        case "keypress":
          return t.which !== 32 ? null : (wr = true, jr);
        case "textInput":
          return e = t.data, e === jr && wr ? null : e;
        default:
          return null;
      }
    }
    function Y0(e, t) {
      if (Ja) return e === "compositionend" || !iu && Nr(e, t) ? (e = br(), Ri = eu = $l = null, Ja = false, e) : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return Sr && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var L0 = {
      color: true,
      date: true,
      datetime: true,
      "datetime-local": true,
      email: true,
      month: true,
      number: true,
      password: true,
      range: true,
      search: true,
      tel: true,
      text: true,
      time: true,
      url: true,
      week: true
    };
    function zr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!L0[e.type] : t === "textarea";
    }
    function Mr(e, t, l, a) {
      Za ? Ka ? Ka.push(a) : Ka = [
        a
      ] : Za = a, t = Ns(t, "onChange"), 0 < t.length && (l = new Bi("onChange", "change", null, l, a), e.push({
        event: l,
        listeners: t
      }));
    }
    var kn = null, Bn = null;
    function G0(e) {
      rd(e, 0);
    }
    function Hi(e) {
      var t = va(e);
      if (Vt(t)) return e;
    }
    function Tr(e, t) {
      if (e === "change") return t;
    }
    var _r = false;
    if (_l) {
      var su;
      if (_l) {
        var uu = "oninput" in document;
        if (!uu) {
          var Cr = document.createElement("div");
          Cr.setAttribute("oninput", "return;"), uu = typeof Cr.oninput == "function";
        }
        su = uu;
      } else su = false;
      _r = su && (!document.documentMode || 9 < document.documentMode);
    }
    function Ar() {
      kn && (kn.detachEvent("onpropertychange", Dr), Bn = kn = null);
    }
    function Dr(e) {
      if (e.propertyName === "value" && Hi(Bn)) {
        var t = [];
        Mr(t, Bn, e, Fs(e)), xr(G0, t);
      }
    }
    function X0(e, t, l) {
      e === "focusin" ? (Ar(), kn = t, Bn = l, kn.attachEvent("onpropertychange", Dr)) : e === "focusout" && Ar();
    }
    function V0(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown") return Hi(Bn);
    }
    function Q0(e, t) {
      if (e === "click") return Hi(t);
    }
    function Z0(e, t) {
      if (e === "input" || e === "change") return Hi(t);
    }
    function K0(e, t) {
      return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    var Qt = typeof Object.is == "function" ? Object.is : K0;
    function qn(e, t) {
      if (Qt(e, t)) return true;
      if (typeof e != "object" || e === null || typeof t != "object" || t === null) return false;
      var l = Object.keys(e), a = Object.keys(t);
      if (l.length !== a.length) return false;
      for (a = 0; a < l.length; a++) {
        var n = l[a];
        if (!je.call(t, n) || !Qt(e[n], t[n])) return false;
      }
      return true;
    }
    function Or(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function Rr(e, t) {
      var l = Or(e);
      e = 0;
      for (var a; l; ) {
        if (l.nodeType === 3) {
          if (a = e + l.textContent.length, e <= t && a >= t) return {
            node: l,
            offset: t - e
          };
          e = a;
        }
        e: {
          for (; l; ) {
            if (l.nextSibling) {
              l = l.nextSibling;
              break e;
            }
            l = l.parentNode;
          }
          l = void 0;
        }
        l = Or(l);
      }
    }
    function Ur(e, t) {
      return e && t ? e === t ? true : e && e.nodeType === 3 ? false : t && t.nodeType === 3 ? Ur(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : false : false;
    }
    function kr(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var t = gl(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var l = typeof t.contentWindow.location.href == "string";
        } catch {
          l = false;
        }
        if (l) e = t.contentWindow;
        else break;
        t = gl(e.document);
      }
      return t;
    }
    function cu(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
    }
    var J0 = _l && "documentMode" in document && 11 >= document.documentMode, $a = null, ru = null, Hn = null, ou = false;
    function Br(e, t, l) {
      var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
      ou || $a == null || $a !== gl(a) || (a = $a, "selectionStart" in a && cu(a) ? a = {
        start: a.selectionStart,
        end: a.selectionEnd
      } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
        anchorNode: a.anchorNode,
        anchorOffset: a.anchorOffset,
        focusNode: a.focusNode,
        focusOffset: a.focusOffset
      }), Hn && qn(Hn, a) || (Hn = a, a = Ns(ru, "onSelect"), 0 < a.length && (t = new Bi("onSelect", "select", null, t, l), e.push({
        event: t,
        listeners: a
      }), t.target = $a)));
    }
    function wa(e, t) {
      var l = {};
      return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
    }
    var Wa = {
      animationend: wa("Animation", "AnimationEnd"),
      animationiteration: wa("Animation", "AnimationIteration"),
      animationstart: wa("Animation", "AnimationStart"),
      transitionrun: wa("Transition", "TransitionRun"),
      transitionstart: wa("Transition", "TransitionStart"),
      transitioncancel: wa("Transition", "TransitionCancel"),
      transitionend: wa("Transition", "TransitionEnd")
    }, fu = {}, qr = {};
    _l && (qr = document.createElement("div").style, "AnimationEvent" in window || (delete Wa.animationend.animation, delete Wa.animationiteration.animation, delete Wa.animationstart.animation), "TransitionEvent" in window || delete Wa.transitionend.transition);
    function Na(e) {
      if (fu[e]) return fu[e];
      if (!Wa[e]) return e;
      var t = Wa[e], l;
      for (l in t) if (t.hasOwnProperty(l) && l in qr) return fu[e] = t[l];
      return e;
    }
    var Hr = Na("animationend"), Yr = Na("animationiteration"), Lr = Na("animationstart"), $0 = Na("transitionrun"), W0 = Na("transitionstart"), F0 = Na("transitioncancel"), Gr = Na("transitionend"), Xr = /* @__PURE__ */ new Map(), du = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    du.push("scrollEnd");
    function fl(e, t) {
      Xr.set(e, t), xl(t, [
        e
      ]);
    }
    var Vr = /* @__PURE__ */ new WeakMap();
    function el(e, t) {
      if (typeof e == "object" && e !== null) {
        var l = Vr.get(e);
        return l !== void 0 ? l : (t = {
          value: e,
          source: t,
          stack: Qe(t)
        }, Vr.set(e, t), t);
      }
      return {
        value: e,
        source: t,
        stack: Qe(t)
      };
    }
    var tl = [], Fa = 0, hu = 0;
    function Yi() {
      for (var e = Fa, t = hu = Fa = 0; t < e; ) {
        var l = tl[t];
        tl[t++] = null;
        var a = tl[t];
        tl[t++] = null;
        var n = tl[t];
        tl[t++] = null;
        var i = tl[t];
        if (tl[t++] = null, a !== null && n !== null) {
          var u = a.pending;
          u === null ? n.next = n : (n.next = u.next, u.next = n), a.pending = n;
        }
        i !== 0 && Qr(l, n, i);
      }
    }
    function Li(e, t, l, a) {
      tl[Fa++] = e, tl[Fa++] = t, tl[Fa++] = l, tl[Fa++] = a, hu |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
    }
    function mu(e, t, l, a) {
      return Li(e, t, l, a), Gi(e);
    }
    function Pa(e, t) {
      return Li(e, null, null, t), Gi(e);
    }
    function Qr(e, t, l) {
      e.lanes |= l;
      var a = e.alternate;
      a !== null && (a.lanes |= l);
      for (var n = false, i = e.return; i !== null; ) i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = true)), e = i, i = i.return;
      return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - L(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [
        t
      ] : a.push(t), t.lane = l | 536870912), i) : null;
    }
    function Gi(e) {
      if (50 < oi) throw oi = 0, vc = null, Error(d(185));
      for (var t = e.return; t !== null; ) e = t, t = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var Ia = {};
    function P0(e, t, l, a) {
      this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function Zt(e, t, l, a) {
      return new P0(e, t, l, a);
    }
    function xu(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function Cl(e, t) {
      var l = e.alternate;
      return l === null ? (l = Zt(e.tag, t, e.key, e.mode), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 65011712, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
      }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
    }
    function Zr(e, t) {
      e.flags &= 65011714;
      var l = e.alternate;
      return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
      }), e;
    }
    function Xi(e, t, l, a, n, i) {
      var u = 0;
      if (a = e, typeof e == "function") xu(e) && (u = 1);
      else if (typeof e == "string") u = em(e, l, ne.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else e: switch (e) {
        case q:
          return e = Zt(31, l, t, n), e.elementType = q, e.lanes = i, e;
        case _e:
          return Ea(l.children, n, i, t);
        case Ve:
          u = 8, n |= 24;
          break;
        case Ge:
          return e = Zt(12, l, t, n | 2), e.elementType = Ge, e.lanes = i, e;
        case xe:
          return e = Zt(13, l, t, n), e.elementType = xe, e.lanes = i, e;
        case Ce:
          return e = Zt(19, l, t, n), e.elementType = Ce, e.lanes = i, e;
        default:
          if (typeof e == "object" && e !== null) switch (e.$$typeof) {
            case Ke:
            case pe:
              u = 10;
              break e;
            case Ue:
              u = 9;
              break e;
            case We:
              u = 11;
              break e;
            case ze:
              u = 14;
              break e;
            case Ie:
              u = 16, a = null;
              break e;
          }
          u = 29, l = Error(d(130, e === null ? "null" : typeof e, "")), a = null;
      }
      return t = Zt(u, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
    }
    function Ea(e, t, l, a) {
      return e = Zt(7, e, a, t), e.lanes = l, e;
    }
    function bu(e, t, l) {
      return e = Zt(6, e, null, t), e.lanes = l, e;
    }
    function gu(e, t, l) {
      return t = Zt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = l, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
      }, t;
    }
    var en = [], tn = 0, Vi = null, Qi = 0, ll = [], al = 0, za = null, Al = 1, Dl = "";
    function Ma(e, t) {
      en[tn++] = Qi, en[tn++] = Vi, Vi = e, Qi = t;
    }
    function Kr(e, t, l) {
      ll[al++] = Al, ll[al++] = Dl, ll[al++] = za, za = e;
      var a = Al;
      e = Dl;
      var n = 32 - L(a) - 1;
      a &= ~(1 << n), l += 1;
      var i = 32 - L(t) + n;
      if (30 < i) {
        var u = n - n % 5;
        i = (a & (1 << u) - 1).toString(32), a >>= u, n -= u, Al = 1 << 32 - L(t) + n | l << n | a, Dl = i + e;
      } else Al = 1 << i | l << n | a, Dl = e;
    }
    function yu(e) {
      e.return !== null && (Ma(e, 1), Kr(e, 1, 0));
    }
    function pu(e) {
      for (; e === Vi; ) Vi = en[--tn], en[tn] = null, Qi = en[--tn], en[tn] = null;
      for (; e === za; ) za = ll[--al], ll[al] = null, Dl = ll[--al], ll[al] = null, Al = ll[--al], ll[al] = null;
    }
    var Bt = null, ht = null, $e = false, Ta = null, yl = false, vu = Error(d(519));
    function _a(e) {
      var t = Error(d(418, ""));
      throw Gn(el(t, e)), vu;
    }
    function Jr(e) {
      var t = e.stateNode, l = e.type, a = e.memoizedProps;
      switch (t[bt] = e, t[At] = a, l) {
        case "dialog":
          qe("cancel", t), qe("close", t);
          break;
        case "iframe":
        case "object":
        case "embed":
          qe("load", t);
          break;
        case "video":
        case "audio":
          for (l = 0; l < di.length; l++) qe(di[l], t);
          break;
        case "source":
          qe("error", t);
          break;
        case "img":
        case "image":
        case "link":
          qe("error", t), qe("load", t);
          break;
        case "details":
          qe("toggle", t);
          break;
        case "input":
          qe("invalid", t), rr(t, a.value, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name, true), Sa(t);
          break;
        case "select":
          qe("invalid", t);
          break;
        case "textarea":
          qe("invalid", t), fr(t, a.value, a.defaultValue, a.children), Sa(t);
      }
      l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === true || hd(t.textContent, l) ? (a.popover != null && (qe("beforetoggle", t), qe("toggle", t)), a.onScroll != null && qe("scroll", t), a.onScrollEnd != null && qe("scrollend", t), a.onClick != null && (t.onclick = Es), t = true) : t = false, t || _a(e);
    }
    function $r(e) {
      for (Bt = e.return; Bt; ) switch (Bt.tag) {
        case 5:
        case 13:
          yl = false;
          return;
        case 27:
        case 3:
          yl = true;
          return;
        default:
          Bt = Bt.return;
      }
    }
    function Yn(e) {
      if (e !== Bt) return false;
      if (!$e) return $r(e), $e = true, false;
      var t = e.tag, l;
      if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || kc(e.type, e.memoizedProps)), l = !l), l && ht && _a(e), $r(e), t === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
        e: {
          for (e = e.nextSibling, t = 0; e; ) {
            if (e.nodeType === 8) if (l = e.data, l === "/$") {
              if (t === 0) {
                ht = hl(e.nextSibling);
                break e;
              }
              t--;
            } else l !== "$" && l !== "$!" && l !== "$?" || t++;
            e = e.nextSibling;
          }
          ht = null;
        }
      } else t === 27 ? (t = ht, fa(e.type) ? (e = Yc, Yc = null, ht = e) : ht = t) : ht = Bt ? hl(e.stateNode.nextSibling) : null;
      return true;
    }
    function Ln() {
      ht = Bt = null, $e = false;
    }
    function Wr() {
      var e = Ta;
      return e !== null && (Gt === null ? Gt = e : Gt.push.apply(Gt, e), Ta = null), e;
    }
    function Gn(e) {
      Ta === null ? Ta = [
        e
      ] : Ta.push(e);
    }
    var Su = z(null), Ca = null, Ol = null;
    function Wl(e, t, l) {
      F(Su, t._currentValue), t._currentValue = l;
    }
    function Rl(e) {
      e._currentValue = Su.current, I(Su);
    }
    function ju(e, t, l) {
      for (; e !== null; ) {
        var a = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
        e = e.return;
      }
    }
    function wu(e, t, l, a) {
      var n = e.child;
      for (n !== null && (n.return = e); n !== null; ) {
        var i = n.dependencies;
        if (i !== null) {
          var u = n.child;
          i = i.firstContext;
          e: for (; i !== null; ) {
            var c = i;
            i = n;
            for (var o = 0; o < t.length; o++) if (c.context === t[o]) {
              i.lanes |= l, c = i.alternate, c !== null && (c.lanes |= l), ju(i.return, l, e), a || (u = null);
              break e;
            }
            i = c.next;
          }
        } else if (n.tag === 18) {
          if (u = n.return, u === null) throw Error(d(341));
          u.lanes |= l, i = u.alternate, i !== null && (i.lanes |= l), ju(u, l, e), u = null;
        } else u = n.child;
        if (u !== null) u.return = n;
        else for (u = n; u !== null; ) {
          if (u === e) {
            u = null;
            break;
          }
          if (n = u.sibling, n !== null) {
            n.return = u.return, u = n;
            break;
          }
          u = u.return;
        }
        n = u;
      }
    }
    function Xn(e, t, l, a) {
      e = null;
      for (var n = t, i = false; n !== null; ) {
        if (!i) {
          if ((n.flags & 524288) !== 0) i = true;
          else if ((n.flags & 262144) !== 0) break;
        }
        if (n.tag === 10) {
          var u = n.alternate;
          if (u === null) throw Error(d(387));
          if (u = u.memoizedProps, u !== null) {
            var c = n.type;
            Qt(n.pendingProps.value, u.value) || (e !== null ? e.push(c) : e = [
              c
            ]);
          }
        } else if (n === dt.current) {
          if (u = n.alternate, u === null) throw Error(d(387));
          u.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(yi) : e = [
            yi
          ]);
        }
        n = n.return;
      }
      e !== null && wu(t, e, l, a), t.flags |= 262144;
    }
    function Zi(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!Qt(e.context._currentValue, e.memoizedValue)) return true;
        e = e.next;
      }
      return false;
    }
    function Aa(e) {
      Ca = e, Ol = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Dt(e) {
      return Fr(Ca, e);
    }
    function Ki(e, t) {
      return Ca === null && Aa(e), Fr(e, t);
    }
    function Fr(e, t) {
      var l = t._currentValue;
      if (t = {
        context: t,
        memoizedValue: l,
        next: null
      }, Ol === null) {
        if (e === null) throw Error(d(308));
        Ol = t, e.dependencies = {
          lanes: 0,
          firstContext: t
        }, e.flags |= 524288;
      } else Ol = Ol.next = t;
      return l;
    }
    var I0 = typeof AbortController < "u" ? AbortController : function() {
      var e = [], t = this.signal = {
        aborted: false,
        addEventListener: function(l, a) {
          e.push(a);
        }
      };
      this.abort = function() {
        t.aborted = true, e.forEach(function(l) {
          return l();
        });
      };
    }, eh = S.unstable_scheduleCallback, th = S.unstable_NormalPriority, St = {
      $$typeof: pe,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function Nu() {
      return {
        controller: new I0(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function Vn(e) {
      e.refCount--, e.refCount === 0 && eh(th, function() {
        e.controller.abort();
      });
    }
    var Qn = null, Eu = 0, ln = 0, an = null;
    function lh(e, t) {
      if (Qn === null) {
        var l = Qn = [];
        Eu = 0, ln = Mc(), an = {
          status: "pending",
          value: void 0,
          then: function(a) {
            l.push(a);
          }
        };
      }
      return Eu++, t.then(Pr, Pr), t;
    }
    function Pr() {
      if (--Eu === 0 && Qn !== null) {
        an !== null && (an.status = "fulfilled");
        var e = Qn;
        Qn = null, ln = 0, an = null;
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function ah(e, t) {
      var l = [], a = {
        status: "pending",
        value: null,
        reason: null,
        then: function(n) {
          l.push(n);
        }
      };
      return e.then(function() {
        a.status = "fulfilled", a.value = t;
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      }, function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++) (0, l[n])(void 0);
      }), a;
    }
    var Ir = j.S;
    j.S = function(e, t) {
      typeof t == "object" && t !== null && typeof t.then == "function" && lh(e, t), Ir !== null && Ir(e, t);
    };
    var Da = z(null);
    function zu() {
      var e = Da.current;
      return e !== null ? e : ut.pooledCache;
    }
    function Ji(e, t) {
      t === null ? F(Da, Da.current) : F(Da, t.pool);
    }
    function eo() {
      var e = zu();
      return e === null ? null : {
        parent: St._currentValue,
        pool: e
      };
    }
    var Zn = Error(d(460)), to = Error(d(474)), $i = Error(d(542)), Mu = {
      then: function() {
      }
    };
    function lo(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function Wi() {
    }
    function ao(e, t, l) {
      switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(Wi, Wi), t = l), t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw e = t.reason, io(e), e;
        default:
          if (typeof t.status == "string") t.then(Wi, Wi);
          else {
            if (e = ut, e !== null && 100 < e.shellSuspendCounter) throw Error(d(482));
            e = t, e.status = "pending", e.then(function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = a;
              }
            }, function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = a;
              }
            });
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw e = t.reason, io(e), e;
          }
          throw Kn = t, Zn;
      }
    }
    var Kn = null;
    function no() {
      if (Kn === null) throw Error(d(459));
      var e = Kn;
      return Kn = null, e;
    }
    function io(e) {
      if (e === Zn || e === $i) throw Error(d(483));
    }
    var Fl = false;
    function Tu(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          lanes: 0,
          hiddenCallbacks: null
        },
        callbacks: null
      };
    }
    function _u(e, t) {
      e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function Pl(e) {
      return {
        lane: e,
        tag: 0,
        payload: null,
        callback: null,
        next: null
      };
    }
    function Il(e, t, l) {
      var a = e.updateQueue;
      if (a === null) return null;
      if (a = a.shared, (Fe & 2) !== 0) {
        var n = a.pending;
        return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = Gi(e), Qr(e, null, l), t;
      }
      return Li(e, a, t, l), Gi(e);
    }
    function Jn(e, t, l) {
      if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
        var a = t.lanes;
        a &= e.pendingLanes, l |= a, t.lanes = l, ml(e, l);
      }
    }
    function Cu(e, t) {
      var l = e.updateQueue, a = e.alternate;
      if (a !== null && (a = a.updateQueue, l === a)) {
        var n = null, i = null;
        if (l = l.firstBaseUpdate, l !== null) {
          do {
            var u = {
              lane: l.lane,
              tag: l.tag,
              payload: l.payload,
              callback: null,
              next: null
            };
            i === null ? n = i = u : i = i.next = u, l = l.next;
          } while (l !== null);
          i === null ? n = i = t : i = i.next = t;
        } else n = i = t;
        l = {
          baseState: a.baseState,
          firstBaseUpdate: n,
          lastBaseUpdate: i,
          shared: a.shared,
          callbacks: a.callbacks
        }, e.updateQueue = l;
        return;
      }
      e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
    }
    var Au = false;
    function $n() {
      if (Au) {
        var e = an;
        if (e !== null) throw e;
      }
    }
    function Wn(e, t, l, a) {
      Au = false;
      var n = e.updateQueue;
      Fl = false;
      var i = n.firstBaseUpdate, u = n.lastBaseUpdate, c = n.shared.pending;
      if (c !== null) {
        n.shared.pending = null;
        var o = c, y = o.next;
        o.next = null, u === null ? i = y : u.next = y, u = o;
        var T = e.alternate;
        T !== null && (T = T.updateQueue, c = T.lastBaseUpdate, c !== u && (c === null ? T.firstBaseUpdate = y : c.next = y, T.lastBaseUpdate = o));
      }
      if (i !== null) {
        var A = n.baseState;
        u = 0, T = y = o = null, c = i;
        do {
          var p = c.lane & -536870913, v = p !== c.lane;
          if (v ? (Xe & p) === p : (a & p) === p) {
            p !== 0 && p === ln && (Au = true), T !== null && (T = T.next = {
              lane: 0,
              tag: c.tag,
              payload: c.payload,
              callback: null,
              next: null
            });
            e: {
              var ve = e, me = c;
              p = t;
              var nt = l;
              switch (me.tag) {
                case 1:
                  if (ve = me.payload, typeof ve == "function") {
                    A = ve.call(nt, A, p);
                    break e;
                  }
                  A = ve;
                  break e;
                case 3:
                  ve.flags = ve.flags & -65537 | 128;
                case 0:
                  if (ve = me.payload, p = typeof ve == "function" ? ve.call(nt, A, p) : ve, p == null) break e;
                  A = J({}, A, p);
                  break e;
                case 2:
                  Fl = true;
              }
            }
            p = c.callback, p !== null && (e.flags |= 64, v && (e.flags |= 8192), v = n.callbacks, v === null ? n.callbacks = [
              p
            ] : v.push(p));
          } else v = {
            lane: p,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, T === null ? (y = T = v, o = A) : T = T.next = v, u |= p;
          if (c = c.next, c === null) {
            if (c = n.shared.pending, c === null) break;
            v = c, c = v.next, v.next = null, n.lastBaseUpdate = v, n.shared.pending = null;
          }
        } while (true);
        T === null && (o = A), n.baseState = o, n.firstBaseUpdate = y, n.lastBaseUpdate = T, i === null && (n.shared.lanes = 0), ua |= u, e.lanes = u, e.memoizedState = A;
      }
    }
    function so(e, t) {
      if (typeof e != "function") throw Error(d(191, e));
      e.call(t);
    }
    function uo(e, t) {
      var l = e.callbacks;
      if (l !== null) for (e.callbacks = null, e = 0; e < l.length; e++) so(l[e], t);
    }
    var nn = z(null), Fi = z(0);
    function co(e, t) {
      e = Ll, F(Fi, e), F(nn, t), Ll = e | t.baseLanes;
    }
    function Du() {
      F(Fi, Ll), F(nn, nn.current);
    }
    function Ou() {
      Ll = Fi.current, I(nn), I(Fi);
    }
    var ea = 0, Ae = null, lt = null, pt = null, Pi = false, sn = false, Oa = false, Ii = 0, Fn = 0, un = null, nh = 0;
    function gt() {
      throw Error(d(321));
    }
    function Ru(e, t) {
      if (t === null) return false;
      for (var l = 0; l < t.length && l < e.length; l++) if (!Qt(e[l], t[l])) return false;
      return true;
    }
    function Uu(e, t, l, a, n, i) {
      return ea = i, Ae = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, j.H = e === null || e.memoizedState === null ? Zo : Ko, Oa = false, i = l(a, n), Oa = false, sn && (i = oo(t, l, a, n)), ro(e), i;
    }
    function ro(e) {
      j.H = is;
      var t = lt !== null && lt.next !== null;
      if (ea = 0, pt = lt = Ae = null, Pi = false, Fn = 0, un = null, t) throw Error(d(300));
      e === null || Nt || (e = e.dependencies, e !== null && Zi(e) && (Nt = true));
    }
    function oo(e, t, l, a) {
      Ae = e;
      var n = 0;
      do {
        if (sn && (un = null), Fn = 0, sn = false, 25 <= n) throw Error(d(301));
        if (n += 1, pt = lt = null, e.updateQueue != null) {
          var i = e.updateQueue;
          i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
        }
        j.H = fh, i = t(l, a);
      } while (sn);
      return i;
    }
    function ih() {
      var e = j.H, t = e.useState()[0];
      return t = typeof t.then == "function" ? Pn(t) : t, e = e.useState()[0], (lt !== null ? lt.memoizedState : null) !== e && (Ae.flags |= 1024), t;
    }
    function ku() {
      var e = Ii !== 0;
      return Ii = 0, e;
    }
    function Bu(e, t, l) {
      t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
    }
    function qu(e) {
      if (Pi) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), e = e.next;
        }
        Pi = false;
      }
      ea = 0, pt = lt = Ae = null, sn = false, Fn = Ii = 0, un = null;
    }
    function Yt() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return pt === null ? Ae.memoizedState = pt = e : pt = pt.next = e, pt;
    }
    function vt() {
      if (lt === null) {
        var e = Ae.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = lt.next;
      var t = pt === null ? Ae.memoizedState : pt.next;
      if (t !== null) pt = t, lt = e;
      else {
        if (e === null) throw Ae.alternate === null ? Error(d(467)) : Error(d(310));
        lt = e, e = {
          memoizedState: lt.memoizedState,
          baseState: lt.baseState,
          baseQueue: lt.baseQueue,
          queue: lt.queue,
          next: null
        }, pt === null ? Ae.memoizedState = pt = e : pt = pt.next = e;
      }
      return pt;
    }
    function Hu() {
      return {
        lastEffect: null,
        events: null,
        stores: null,
        memoCache: null
      };
    }
    function Pn(e) {
      var t = Fn;
      return Fn += 1, un === null && (un = []), e = ao(un, e, t), t = Ae, (pt === null ? t.memoizedState : pt.next) === null && (t = t.alternate, j.H = t === null || t.memoizedState === null ? Zo : Ko), e;
    }
    function es(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return Pn(e);
        if (e.$$typeof === pe) return Dt(e);
      }
      throw Error(d(438, String(e)));
    }
    function Yu(e) {
      var t = null, l = Ae.updateQueue;
      if (l !== null && (t = l.memoCache), t == null) {
        var a = Ae.alternate;
        a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
          data: a.data.map(function(n) {
            return n.slice();
          }),
          index: 0
        })));
      }
      if (t == null && (t = {
        data: [],
        index: 0
      }), l === null && (l = Hu(), Ae.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0) for (l = t.data[t.index] = Array(e), a = 0; a < e; a++) l[a] = et;
      return t.index++, l;
    }
    function Ul(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function ts(e) {
      var t = vt();
      return Lu(t, lt, e);
    }
    function Lu(e, t, l) {
      var a = e.queue;
      if (a === null) throw Error(d(311));
      a.lastRenderedReducer = l;
      var n = e.baseQueue, i = a.pending;
      if (i !== null) {
        if (n !== null) {
          var u = n.next;
          n.next = i.next, i.next = u;
        }
        t.baseQueue = n = i, a.pending = null;
      }
      if (i = e.baseState, n === null) e.memoizedState = i;
      else {
        t = n.next;
        var c = u = null, o = null, y = t, T = false;
        do {
          var A = y.lane & -536870913;
          if (A !== y.lane ? (Xe & A) === A : (ea & A) === A) {
            var p = y.revertLane;
            if (p === 0) o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }), A === ln && (T = true);
            else if ((ea & p) === p) {
              y = y.next, p === ln && (T = true);
              continue;
            } else A = {
              lane: 0,
              revertLane: y.revertLane,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }, o === null ? (c = o = A, u = i) : o = o.next = A, Ae.lanes |= p, ua |= p;
            A = y.action, Oa && l(i, A), i = y.hasEagerState ? y.eagerState : l(i, A);
          } else p = {
            lane: A,
            revertLane: y.revertLane,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, o === null ? (c = o = p, u = i) : o = o.next = p, Ae.lanes |= A, ua |= A;
          y = y.next;
        } while (y !== null && y !== t);
        if (o === null ? u = i : o.next = c, !Qt(i, e.memoizedState) && (Nt = true, T && (l = an, l !== null))) throw l;
        e.memoizedState = i, e.baseState = u, e.baseQueue = o, a.lastRenderedState = i;
      }
      return n === null && (a.lanes = 0), [
        e.memoizedState,
        a.dispatch
      ];
    }
    function Gu(e) {
      var t = vt(), l = t.queue;
      if (l === null) throw Error(d(311));
      l.lastRenderedReducer = e;
      var a = l.dispatch, n = l.pending, i = t.memoizedState;
      if (n !== null) {
        l.pending = null;
        var u = n = n.next;
        do
          i = e(i, u.action), u = u.next;
        while (u !== n);
        Qt(i, t.memoizedState) || (Nt = true), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
      }
      return [
        i,
        a
      ];
    }
    function fo(e, t, l) {
      var a = Ae, n = vt(), i = $e;
      if (i) {
        if (l === void 0) throw Error(d(407));
        l = l();
      } else l = t();
      var u = !Qt((lt || n).memoizedState, l);
      u && (n.memoizedState = l, Nt = true), n = n.queue;
      var c = xo.bind(null, a, n, e);
      if (In(2048, 8, c, [
        e
      ]), n.getSnapshot !== t || u || pt !== null && pt.memoizedState.tag & 1) {
        if (a.flags |= 2048, cn(9, ls(), mo.bind(null, a, n, l, t), null), ut === null) throw Error(d(349));
        i || (ea & 124) !== 0 || ho(a, t, l);
      }
      return l;
    }
    function ho(e, t, l) {
      e.flags |= 16384, e = {
        getSnapshot: t,
        value: l
      }, t = Ae.updateQueue, t === null ? (t = Hu(), Ae.updateQueue = t, t.stores = [
        e
      ]) : (l = t.stores, l === null ? t.stores = [
        e
      ] : l.push(e));
    }
    function mo(e, t, l, a) {
      t.value = l, t.getSnapshot = a, bo(t) && go(e);
    }
    function xo(e, t, l) {
      return l(function() {
        bo(t) && go(e);
      });
    }
    function bo(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var l = t();
        return !Qt(e, l);
      } catch {
        return true;
      }
    }
    function go(e) {
      var t = Pa(e, 2);
      t !== null && Ft(t, e, 2);
    }
    function Xu(e) {
      var t = Yt();
      if (typeof e == "function") {
        var l = e;
        if (e = l(), Oa) {
          D(true);
          try {
            l();
          } finally {
            D(false);
          }
        }
      }
      return t.memoizedState = t.baseState = e, t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ul,
        lastRenderedState: e
      }, t;
    }
    function yo(e, t, l, a) {
      return e.baseState = l, Lu(e, lt, typeof a == "function" ? a : Ul);
    }
    function sh(e, t, l, a, n) {
      if (ns(e)) throw Error(d(485));
      if (e = t.action, e !== null) {
        var i = {
          payload: n,
          action: e,
          next: null,
          isTransition: true,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function(u) {
            i.listeners.push(u);
          }
        };
        j.T !== null ? l(true) : i.isTransition = false, a(i), l = t.pending, l === null ? (i.next = t.pending = i, po(t, i)) : (i.next = l.next, t.pending = l.next = i);
      }
    }
    function po(e, t) {
      var l = t.action, a = t.payload, n = e.state;
      if (t.isTransition) {
        var i = j.T, u = {};
        j.T = u;
        try {
          var c = l(n, a), o = j.S;
          o !== null && o(u, c), vo(e, t, c);
        } catch (y) {
          Vu(e, t, y);
        } finally {
          j.T = i;
        }
      } else try {
        i = l(n, a), vo(e, t, i);
      } catch (y) {
        Vu(e, t, y);
      }
    }
    function vo(e, t, l) {
      l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(function(a) {
        So(e, t, a);
      }, function(a) {
        return Vu(e, t, a);
      }) : So(e, t, l);
    }
    function So(e, t, l) {
      t.status = "fulfilled", t.value = l, jo(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, po(e, l)));
    }
    function Vu(e, t, l) {
      var a = e.pending;
      if (e.pending = null, a !== null) {
        a = a.next;
        do
          t.status = "rejected", t.reason = l, jo(t), t = t.next;
        while (t !== a);
      }
      e.action = null;
    }
    function jo(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function wo(e, t) {
      return t;
    }
    function No(e, t) {
      if ($e) {
        var l = ut.formState;
        if (l !== null) {
          e: {
            var a = Ae;
            if ($e) {
              if (ht) {
                t: {
                  for (var n = ht, i = yl; n.nodeType !== 8; ) {
                    if (!i) {
                      n = null;
                      break t;
                    }
                    if (n = hl(n.nextSibling), n === null) {
                      n = null;
                      break t;
                    }
                  }
                  i = n.data, n = i === "F!" || i === "F" ? n : null;
                }
                if (n) {
                  ht = hl(n.nextSibling), a = n.data === "F!";
                  break e;
                }
              }
              _a(a);
            }
            a = false;
          }
          a && (t = l[0]);
        }
      }
      return l = Yt(), l.memoizedState = l.baseState = t, a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wo,
        lastRenderedState: t
      }, l.queue = a, l = Xo.bind(null, Ae, a), a.dispatch = l, a = Xu(false), i = $u.bind(null, Ae, false, a.queue), a = Yt(), n = {
        state: t,
        dispatch: null,
        action: e,
        pending: null
      }, a.queue = n, l = sh.bind(null, Ae, n, i, l), n.dispatch = l, a.memoizedState = e, [
        t,
        l,
        false
      ];
    }
    function Eo(e) {
      var t = vt();
      return zo(t, lt, e);
    }
    function zo(e, t, l) {
      if (t = Lu(e, t, wo)[0], e = ts(Ul)[0], typeof t == "object" && t !== null && typeof t.then == "function") try {
        var a = Pn(t);
      } catch (u) {
        throw u === Zn ? $i : u;
      }
      else a = t;
      t = vt();
      var n = t.queue, i = n.dispatch;
      return l !== t.memoizedState && (Ae.flags |= 2048, cn(9, ls(), uh.bind(null, n, l), null)), [
        a,
        i,
        e
      ];
    }
    function uh(e, t) {
      e.action = t;
    }
    function Mo(e) {
      var t = vt(), l = lt;
      if (l !== null) return zo(t, l, e);
      vt(), t = t.memoizedState, l = vt();
      var a = l.queue.dispatch;
      return l.memoizedState = e, [
        t,
        a,
        false
      ];
    }
    function cn(e, t, l, a) {
      return e = {
        tag: e,
        create: l,
        deps: a,
        inst: t,
        next: null
      }, t = Ae.updateQueue, t === null && (t = Hu(), Ae.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
    }
    function ls() {
      return {
        destroy: void 0,
        resource: void 0
      };
    }
    function To() {
      return vt().memoizedState;
    }
    function as(e, t, l, a) {
      var n = Yt();
      a = a === void 0 ? null : a, Ae.flags |= e, n.memoizedState = cn(1 | t, ls(), l, a);
    }
    function In(e, t, l, a) {
      var n = vt();
      a = a === void 0 ? null : a;
      var i = n.memoizedState.inst;
      lt !== null && a !== null && Ru(a, lt.memoizedState.deps) ? n.memoizedState = cn(t, i, l, a) : (Ae.flags |= e, n.memoizedState = cn(1 | t, i, l, a));
    }
    function _o(e, t) {
      as(8390656, 8, e, t);
    }
    function Co(e, t) {
      In(2048, 8, e, t);
    }
    function Ao(e, t) {
      return In(4, 2, e, t);
    }
    function Do(e, t) {
      return In(4, 4, e, t);
    }
    function Oo(e, t) {
      if (typeof t == "function") {
        e = e();
        var l = t(e);
        return function() {
          typeof l == "function" ? l() : t(null);
        };
      }
      if (t != null) return e = e(), t.current = e, function() {
        t.current = null;
      };
    }
    function Ro(e, t, l) {
      l = l != null ? l.concat([
        e
      ]) : null, In(4, 4, Oo.bind(null, t, e), l);
    }
    function Qu() {
    }
    function Uo(e, t) {
      var l = vt();
      t = t === void 0 ? null : t;
      var a = l.memoizedState;
      return t !== null && Ru(t, a[1]) ? a[0] : (l.memoizedState = [
        e,
        t
      ], e);
    }
    function ko(e, t) {
      var l = vt();
      t = t === void 0 ? null : t;
      var a = l.memoizedState;
      if (t !== null && Ru(t, a[1])) return a[0];
      if (a = e(), Oa) {
        D(true);
        try {
          e();
        } finally {
          D(false);
        }
      }
      return l.memoizedState = [
        a,
        t
      ], a;
    }
    function Zu(e, t, l) {
      return l === void 0 || (ea & 1073741824) !== 0 ? e.memoizedState = t : (e.memoizedState = l, e = Yf(), Ae.lanes |= e, ua |= e, l);
    }
    function Bo(e, t, l, a) {
      return Qt(l, t) ? l : nn.current !== null ? (e = Zu(e, l, a), Qt(e, t) || (Nt = true), e) : (ea & 42) === 0 ? (Nt = true, e.memoizedState = l) : (e = Yf(), Ae.lanes |= e, ua |= e, t);
    }
    function qo(e, t, l, a, n) {
      var i = X.p;
      X.p = i !== 0 && 8 > i ? i : 8;
      var u = j.T, c = {};
      j.T = c, $u(e, false, t, l);
      try {
        var o = n(), y = j.S;
        if (y !== null && y(c, o), o !== null && typeof o == "object" && typeof o.then == "function") {
          var T = ah(o, a);
          ei(e, t, T, Wt(e));
        } else ei(e, t, a, Wt(e));
      } catch (A) {
        ei(e, t, {
          then: function() {
          },
          status: "rejected",
          reason: A
        }, Wt());
      } finally {
        X.p = i, j.T = u;
      }
    }
    function ch() {
    }
    function Ku(e, t, l, a) {
      if (e.tag !== 5) throw Error(d(476));
      var n = Ho(e).queue;
      qo(e, n, t, ae, l === null ? ch : function() {
        return Yo(e), l(a);
      });
    }
    function Ho(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: ae,
        baseState: ae,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ul,
          lastRenderedState: ae
        },
        next: null
      };
      var l = {};
      return t.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ul,
          lastRenderedState: l
        },
        next: null
      }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
    }
    function Yo(e) {
      var t = Ho(e).next.queue;
      ei(e, t, {}, Wt());
    }
    function Ju() {
      return Dt(yi);
    }
    function Lo() {
      return vt().memoizedState;
    }
    function Go() {
      return vt().memoizedState;
    }
    function rh(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var l = Wt();
            e = Pl(l);
            var a = Il(t, e, l);
            a !== null && (Ft(a, t, l), Jn(a, t, l)), t = {
              cache: Nu()
            }, e.payload = t;
            return;
        }
        t = t.return;
      }
    }
    function oh(e, t, l) {
      var a = Wt();
      l = {
        lane: a,
        revertLane: 0,
        action: l,
        hasEagerState: false,
        eagerState: null,
        next: null
      }, ns(e) ? Vo(t, l) : (l = mu(e, t, l, a), l !== null && (Ft(l, e, a), Qo(l, t, a)));
    }
    function Xo(e, t, l) {
      var a = Wt();
      ei(e, t, l, a);
    }
    function ei(e, t, l, a) {
      var n = {
        lane: a,
        revertLane: 0,
        action: l,
        hasEagerState: false,
        eagerState: null,
        next: null
      };
      if (ns(e)) Vo(t, n);
      else {
        var i = e.alternate;
        if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
          var u = t.lastRenderedState, c = i(u, l);
          if (n.hasEagerState = true, n.eagerState = c, Qt(c, u)) return Li(e, t, n, 0), ut === null && Yi(), false;
        } catch {
        } finally {
        }
        if (l = mu(e, t, n, a), l !== null) return Ft(l, e, a), Qo(l, t, a), true;
      }
      return false;
    }
    function $u(e, t, l, a) {
      if (a = {
        lane: 2,
        revertLane: Mc(),
        action: a,
        hasEagerState: false,
        eagerState: null,
        next: null
      }, ns(e)) {
        if (t) throw Error(d(479));
      } else t = mu(e, l, a, 2), t !== null && Ft(t, e, 2);
    }
    function ns(e) {
      var t = e.alternate;
      return e === Ae || t !== null && t === Ae;
    }
    function Vo(e, t) {
      sn = Pi = true;
      var l = e.pending;
      l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
    }
    function Qo(e, t, l) {
      if ((l & 4194048) !== 0) {
        var a = t.lanes;
        a &= e.pendingLanes, l |= a, t.lanes = l, ml(e, l);
      }
    }
    var is = {
      readContext: Dt,
      use: es,
      useCallback: gt,
      useContext: gt,
      useEffect: gt,
      useImperativeHandle: gt,
      useLayoutEffect: gt,
      useInsertionEffect: gt,
      useMemo: gt,
      useReducer: gt,
      useRef: gt,
      useState: gt,
      useDebugValue: gt,
      useDeferredValue: gt,
      useTransition: gt,
      useSyncExternalStore: gt,
      useId: gt,
      useHostTransitionStatus: gt,
      useFormState: gt,
      useActionState: gt,
      useOptimistic: gt,
      useMemoCache: gt,
      useCacheRefresh: gt
    }, Zo = {
      readContext: Dt,
      use: es,
      useCallback: function(e, t) {
        return Yt().memoizedState = [
          e,
          t === void 0 ? null : t
        ], e;
      },
      useContext: Dt,
      useEffect: _o,
      useImperativeHandle: function(e, t, l) {
        l = l != null ? l.concat([
          e
        ]) : null, as(4194308, 4, Oo.bind(null, t, e), l);
      },
      useLayoutEffect: function(e, t) {
        return as(4194308, 4, e, t);
      },
      useInsertionEffect: function(e, t) {
        as(4, 2, e, t);
      },
      useMemo: function(e, t) {
        var l = Yt();
        t = t === void 0 ? null : t;
        var a = e();
        if (Oa) {
          D(true);
          try {
            e();
          } finally {
            D(false);
          }
        }
        return l.memoizedState = [
          a,
          t
        ], a;
      },
      useReducer: function(e, t, l) {
        var a = Yt();
        if (l !== void 0) {
          var n = l(t);
          if (Oa) {
            D(true);
            try {
              l(t);
            } finally {
              D(false);
            }
          }
        } else n = t;
        return a.memoizedState = a.baseState = n, e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: n
        }, a.queue = e, e = e.dispatch = oh.bind(null, Ae, e), [
          a.memoizedState,
          e
        ];
      },
      useRef: function(e) {
        var t = Yt();
        return e = {
          current: e
        }, t.memoizedState = e;
      },
      useState: function(e) {
        e = Xu(e);
        var t = e.queue, l = Xo.bind(null, Ae, t);
        return t.dispatch = l, [
          e.memoizedState,
          l
        ];
      },
      useDebugValue: Qu,
      useDeferredValue: function(e, t) {
        var l = Yt();
        return Zu(l, e, t);
      },
      useTransition: function() {
        var e = Xu(false);
        return e = qo.bind(null, Ae, e.queue, true, false), Yt().memoizedState = e, [
          false,
          e
        ];
      },
      useSyncExternalStore: function(e, t, l) {
        var a = Ae, n = Yt();
        if ($e) {
          if (l === void 0) throw Error(d(407));
          l = l();
        } else {
          if (l = t(), ut === null) throw Error(d(349));
          (Xe & 124) !== 0 || ho(a, t, l);
        }
        n.memoizedState = l;
        var i = {
          value: l,
          getSnapshot: t
        };
        return n.queue = i, _o(xo.bind(null, a, i, e), [
          e
        ]), a.flags |= 2048, cn(9, ls(), mo.bind(null, a, i, l, t), null), l;
      },
      useId: function() {
        var e = Yt(), t = ut.identifierPrefix;
        if ($e) {
          var l = Dl, a = Al;
          l = (a & ~(1 << 32 - L(a) - 1)).toString(32) + l, t = "\xAB" + t + "R" + l, l = Ii++, 0 < l && (t += "H" + l.toString(32)), t += "\xBB";
        } else l = nh++, t = "\xAB" + t + "r" + l.toString(32) + "\xBB";
        return e.memoizedState = t;
      },
      useHostTransitionStatus: Ju,
      useFormState: No,
      useActionState: No,
      useOptimistic: function(e) {
        var t = Yt();
        t.memoizedState = t.baseState = e;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return t.queue = l, t = $u.bind(null, Ae, true, l), l.dispatch = t, [
          e,
          t
        ];
      },
      useMemoCache: Yu,
      useCacheRefresh: function() {
        return Yt().memoizedState = rh.bind(null, Ae);
      }
    }, Ko = {
      readContext: Dt,
      use: es,
      useCallback: Uo,
      useContext: Dt,
      useEffect: Co,
      useImperativeHandle: Ro,
      useInsertionEffect: Ao,
      useLayoutEffect: Do,
      useMemo: ko,
      useReducer: ts,
      useRef: To,
      useState: function() {
        return ts(Ul);
      },
      useDebugValue: Qu,
      useDeferredValue: function(e, t) {
        var l = vt();
        return Bo(l, lt.memoizedState, e, t);
      },
      useTransition: function() {
        var e = ts(Ul)[0], t = vt().memoizedState;
        return [
          typeof e == "boolean" ? e : Pn(e),
          t
        ];
      },
      useSyncExternalStore: fo,
      useId: Lo,
      useHostTransitionStatus: Ju,
      useFormState: Eo,
      useActionState: Eo,
      useOptimistic: function(e, t) {
        var l = vt();
        return yo(l, lt, e, t);
      },
      useMemoCache: Yu,
      useCacheRefresh: Go
    }, fh = {
      readContext: Dt,
      use: es,
      useCallback: Uo,
      useContext: Dt,
      useEffect: Co,
      useImperativeHandle: Ro,
      useInsertionEffect: Ao,
      useLayoutEffect: Do,
      useMemo: ko,
      useReducer: Gu,
      useRef: To,
      useState: function() {
        return Gu(Ul);
      },
      useDebugValue: Qu,
      useDeferredValue: function(e, t) {
        var l = vt();
        return lt === null ? Zu(l, e, t) : Bo(l, lt.memoizedState, e, t);
      },
      useTransition: function() {
        var e = Gu(Ul)[0], t = vt().memoizedState;
        return [
          typeof e == "boolean" ? e : Pn(e),
          t
        ];
      },
      useSyncExternalStore: fo,
      useId: Lo,
      useHostTransitionStatus: Ju,
      useFormState: Mo,
      useActionState: Mo,
      useOptimistic: function(e, t) {
        var l = vt();
        return lt !== null ? yo(l, lt, e, t) : (l.baseState = e, [
          e,
          l.queue.dispatch
        ]);
      },
      useMemoCache: Yu,
      useCacheRefresh: Go
    }, rn = null, ti = 0;
    function ss(e) {
      var t = ti;
      return ti += 1, rn === null && (rn = []), ao(rn, e, t);
    }
    function li(e, t) {
      t = t.props.ref, e.ref = t !== void 0 ? t : null;
    }
    function us(e, t) {
      throw t.$$typeof === Se ? Error(d(525)) : (e = Object.prototype.toString.call(t), Error(d(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
    }
    function Jo(e) {
      var t = e._init;
      return t(e._payload);
    }
    function $o(e) {
      function t(h, f) {
        if (e) {
          var g = h.deletions;
          g === null ? (h.deletions = [
            f
          ], h.flags |= 16) : g.push(f);
        }
      }
      function l(h, f) {
        if (!e) return null;
        for (; f !== null; ) t(h, f), f = f.sibling;
        return null;
      }
      function a(h) {
        for (var f = /* @__PURE__ */ new Map(); h !== null; ) h.key !== null ? f.set(h.key, h) : f.set(h.index, h), h = h.sibling;
        return f;
      }
      function n(h, f) {
        return h = Cl(h, f), h.index = 0, h.sibling = null, h;
      }
      function i(h, f, g) {
        return h.index = g, e ? (g = h.alternate, g !== null ? (g = g.index, g < f ? (h.flags |= 67108866, f) : g) : (h.flags |= 67108866, f)) : (h.flags |= 1048576, f);
      }
      function u(h) {
        return e && h.alternate === null && (h.flags |= 67108866), h;
      }
      function c(h, f, g, C) {
        return f === null || f.tag !== 6 ? (f = bu(g, h.mode, C), f.return = h, f) : (f = n(f, g), f.return = h, f);
      }
      function o(h, f, g, C) {
        var le = g.type;
        return le === _e ? T(h, f, g.props.children, C, g.key) : f !== null && (f.elementType === le || typeof le == "object" && le !== null && le.$$typeof === Ie && Jo(le) === f.type) ? (f = n(f, g.props), li(f, g), f.return = h, f) : (f = Xi(g.type, g.key, g.props, null, h.mode, C), li(f, g), f.return = h, f);
      }
      function y(h, f, g, C) {
        return f === null || f.tag !== 4 || f.stateNode.containerInfo !== g.containerInfo || f.stateNode.implementation !== g.implementation ? (f = gu(g, h.mode, C), f.return = h, f) : (f = n(f, g.children || []), f.return = h, f);
      }
      function T(h, f, g, C, le) {
        return f === null || f.tag !== 7 ? (f = Ea(g, h.mode, C, le), f.return = h, f) : (f = n(f, g), f.return = h, f);
      }
      function A(h, f, g) {
        if (typeof f == "string" && f !== "" || typeof f == "number" || typeof f == "bigint") return f = bu("" + f, h.mode, g), f.return = h, f;
        if (typeof f == "object" && f !== null) {
          switch (f.$$typeof) {
            case Re:
              return g = Xi(f.type, f.key, f.props, null, h.mode, g), li(g, f), g.return = h, g;
            case E:
              return f = gu(f, h.mode, g), f.return = h, f;
            case Ie:
              var C = f._init;
              return f = C(f._payload), A(h, f, g);
          }
          if (Je(f) || rt(f)) return f = Ea(f, h.mode, g, null), f.return = h, f;
          if (typeof f.then == "function") return A(h, ss(f), g);
          if (f.$$typeof === pe) return A(h, Ki(h, f), g);
          us(h, f);
        }
        return null;
      }
      function p(h, f, g, C) {
        var le = f !== null ? f.key : null;
        if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint") return le !== null ? null : c(h, f, "" + g, C);
        if (typeof g == "object" && g !== null) {
          switch (g.$$typeof) {
            case Re:
              return g.key === le ? o(h, f, g, C) : null;
            case E:
              return g.key === le ? y(h, f, g, C) : null;
            case Ie:
              return le = g._init, g = le(g._payload), p(h, f, g, C);
          }
          if (Je(g) || rt(g)) return le !== null ? null : T(h, f, g, C, null);
          if (typeof g.then == "function") return p(h, f, ss(g), C);
          if (g.$$typeof === pe) return p(h, f, Ki(h, g), C);
          us(h, g);
        }
        return null;
      }
      function v(h, f, g, C, le) {
        if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint") return h = h.get(g) || null, c(f, h, "" + C, le);
        if (typeof C == "object" && C !== null) {
          switch (C.$$typeof) {
            case Re:
              return h = h.get(C.key === null ? g : C.key) || null, o(f, h, C, le);
            case E:
              return h = h.get(C.key === null ? g : C.key) || null, y(f, h, C, le);
            case Ie:
              var Oe = C._init;
              return C = Oe(C._payload), v(h, f, g, C, le);
          }
          if (Je(C) || rt(C)) return h = h.get(g) || null, T(f, h, C, le, null);
          if (typeof C.then == "function") return v(h, f, g, ss(C), le);
          if (C.$$typeof === pe) return v(h, f, g, Ki(f, C), le);
          us(f, C);
        }
        return null;
      }
      function ve(h, f, g, C) {
        for (var le = null, Oe = null, ue = f, ye = f = 0, zt = null; ue !== null && ye < g.length; ye++) {
          ue.index > ye ? (zt = ue, ue = null) : zt = ue.sibling;
          var Ze = p(h, ue, g[ye], C);
          if (Ze === null) {
            ue === null && (ue = zt);
            break;
          }
          e && ue && Ze.alternate === null && t(h, ue), f = i(Ze, f, ye), Oe === null ? le = Ze : Oe.sibling = Ze, Oe = Ze, ue = zt;
        }
        if (ye === g.length) return l(h, ue), $e && Ma(h, ye), le;
        if (ue === null) {
          for (; ye < g.length; ye++) ue = A(h, g[ye], C), ue !== null && (f = i(ue, f, ye), Oe === null ? le = ue : Oe.sibling = ue, Oe = ue);
          return $e && Ma(h, ye), le;
        }
        for (ue = a(ue); ye < g.length; ye++) zt = v(ue, h, ye, g[ye], C), zt !== null && (e && zt.alternate !== null && ue.delete(zt.key === null ? ye : zt.key), f = i(zt, f, ye), Oe === null ? le = zt : Oe.sibling = zt, Oe = zt);
        return e && ue.forEach(function(ba) {
          return t(h, ba);
        }), $e && Ma(h, ye), le;
      }
      function me(h, f, g, C) {
        if (g == null) throw Error(d(151));
        for (var le = null, Oe = null, ue = f, ye = f = 0, zt = null, Ze = g.next(); ue !== null && !Ze.done; ye++, Ze = g.next()) {
          ue.index > ye ? (zt = ue, ue = null) : zt = ue.sibling;
          var ba = p(h, ue, Ze.value, C);
          if (ba === null) {
            ue === null && (ue = zt);
            break;
          }
          e && ue && ba.alternate === null && t(h, ue), f = i(ba, f, ye), Oe === null ? le = ba : Oe.sibling = ba, Oe = ba, ue = zt;
        }
        if (Ze.done) return l(h, ue), $e && Ma(h, ye), le;
        if (ue === null) {
          for (; !Ze.done; ye++, Ze = g.next()) Ze = A(h, Ze.value, C), Ze !== null && (f = i(Ze, f, ye), Oe === null ? le = Ze : Oe.sibling = Ze, Oe = Ze);
          return $e && Ma(h, ye), le;
        }
        for (ue = a(ue); !Ze.done; ye++, Ze = g.next()) Ze = v(ue, h, ye, Ze.value, C), Ze !== null && (e && Ze.alternate !== null && ue.delete(Ze.key === null ? ye : Ze.key), f = i(Ze, f, ye), Oe === null ? le = Ze : Oe.sibling = Ze, Oe = Ze);
        return e && ue.forEach(function(dm) {
          return t(h, dm);
        }), $e && Ma(h, ye), le;
      }
      function nt(h, f, g, C) {
        if (typeof g == "object" && g !== null && g.type === _e && g.key === null && (g = g.props.children), typeof g == "object" && g !== null) {
          switch (g.$$typeof) {
            case Re:
              e: {
                for (var le = g.key; f !== null; ) {
                  if (f.key === le) {
                    if (le = g.type, le === _e) {
                      if (f.tag === 7) {
                        l(h, f.sibling), C = n(f, g.props.children), C.return = h, h = C;
                        break e;
                      }
                    } else if (f.elementType === le || typeof le == "object" && le !== null && le.$$typeof === Ie && Jo(le) === f.type) {
                      l(h, f.sibling), C = n(f, g.props), li(C, g), C.return = h, h = C;
                      break e;
                    }
                    l(h, f);
                    break;
                  } else t(h, f);
                  f = f.sibling;
                }
                g.type === _e ? (C = Ea(g.props.children, h.mode, C, g.key), C.return = h, h = C) : (C = Xi(g.type, g.key, g.props, null, h.mode, C), li(C, g), C.return = h, h = C);
              }
              return u(h);
            case E:
              e: {
                for (le = g.key; f !== null; ) {
                  if (f.key === le) if (f.tag === 4 && f.stateNode.containerInfo === g.containerInfo && f.stateNode.implementation === g.implementation) {
                    l(h, f.sibling), C = n(f, g.children || []), C.return = h, h = C;
                    break e;
                  } else {
                    l(h, f);
                    break;
                  }
                  else t(h, f);
                  f = f.sibling;
                }
                C = gu(g, h.mode, C), C.return = h, h = C;
              }
              return u(h);
            case Ie:
              return le = g._init, g = le(g._payload), nt(h, f, g, C);
          }
          if (Je(g)) return ve(h, f, g, C);
          if (rt(g)) {
            if (le = rt(g), typeof le != "function") throw Error(d(150));
            return g = le.call(g), me(h, f, g, C);
          }
          if (typeof g.then == "function") return nt(h, f, ss(g), C);
          if (g.$$typeof === pe) return nt(h, f, Ki(h, g), C);
          us(h, g);
        }
        return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, f !== null && f.tag === 6 ? (l(h, f.sibling), C = n(f, g), C.return = h, h = C) : (l(h, f), C = bu(g, h.mode, C), C.return = h, h = C), u(h)) : l(h, f);
      }
      return function(h, f, g, C) {
        try {
          ti = 0;
          var le = nt(h, f, g, C);
          return rn = null, le;
        } catch (ue) {
          if (ue === Zn || ue === $i) throw ue;
          var Oe = Zt(29, ue, null, h.mode);
          return Oe.lanes = C, Oe.return = h, Oe;
        } finally {
        }
      };
    }
    var on = $o(true), Wo = $o(false), nl = z(null), pl = null;
    function ta(e) {
      var t = e.alternate;
      F(jt, jt.current & 1), F(nl, e), pl === null && (t === null || nn.current !== null || t.memoizedState !== null) && (pl = e);
    }
    function Fo(e) {
      if (e.tag === 22) {
        if (F(jt, jt.current), F(nl, e), pl === null) {
          var t = e.alternate;
          t !== null && t.memoizedState !== null && (pl = e);
        }
      } else la();
    }
    function la() {
      F(jt, jt.current), F(nl, nl.current);
    }
    function kl(e) {
      I(nl), pl === e && (pl = null), I(jt);
    }
    var jt = z(0);
    function cs(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var l = t.memoizedState;
          if (l !== null && (l = l.dehydrated, l === null || l.data === "$?" || Hc(l))) return t;
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      return null;
    }
    function Wu(e, t, l, a) {
      t = e.memoizedState, l = l(a, t), l = l == null ? t : J({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
    }
    var Fu = {
      enqueueSetState: function(e, t, l) {
        e = e._reactInternals;
        var a = Wt(), n = Pl(a);
        n.payload = t, l != null && (n.callback = l), t = Il(e, n, a), t !== null && (Ft(t, e, a), Jn(t, e, a));
      },
      enqueueReplaceState: function(e, t, l) {
        e = e._reactInternals;
        var a = Wt(), n = Pl(a);
        n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Il(e, n, a), t !== null && (Ft(t, e, a), Jn(t, e, a));
      },
      enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var l = Wt(), a = Pl(l);
        a.tag = 2, t != null && (a.callback = t), t = Il(e, a, l), t !== null && (Ft(t, e, l), Jn(t, e, l));
      }
    };
    function Po(e, t, l, a, n, i, u) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, u) : t.prototype && t.prototype.isPureReactComponent ? !qn(l, a) || !qn(n, i) : true;
    }
    function Io(e, t, l, a) {
      e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Fu.enqueueReplaceState(t, t.state, null);
    }
    function Ra(e, t) {
      var l = t;
      if ("ref" in t) {
        l = {};
        for (var a in t) a !== "ref" && (l[a] = t[a]);
      }
      if (e = e.defaultProps) {
        l === t && (l = J({}, l));
        for (var n in e) l[n] === void 0 && (l[n] = e[n]);
      }
      return l;
    }
    var rs = typeof reportError == "function" ? reportError : function(e) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var t = new window.ErrorEvent("error", {
          bubbles: true,
          cancelable: true,
          message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
          error: e
        });
        if (!window.dispatchEvent(t)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", e);
        return;
      }
      console.error(e);
    };
    function ef(e) {
      rs(e);
    }
    function tf(e) {
      console.error(e);
    }
    function lf(e) {
      rs(e);
    }
    function os(e, t) {
      try {
        var l = e.onUncaughtError;
        l(t.value, {
          componentStack: t.stack
        });
      } catch (a) {
        setTimeout(function() {
          throw a;
        });
      }
    }
    function af(e, t, l) {
      try {
        var a = e.onCaughtError;
        a(l.value, {
          componentStack: l.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null
        });
      } catch (n) {
        setTimeout(function() {
          throw n;
        });
      }
    }
    function Pu(e, t, l) {
      return l = Pl(l), l.tag = 3, l.payload = {
        element: null
      }, l.callback = function() {
        os(e, t);
      }, l;
    }
    function nf(e) {
      return e = Pl(e), e.tag = 3, e;
    }
    function sf(e, t, l, a) {
      var n = l.type.getDerivedStateFromError;
      if (typeof n == "function") {
        var i = a.value;
        e.payload = function() {
          return n(i);
        }, e.callback = function() {
          af(t, l, a);
        };
      }
      var u = l.stateNode;
      u !== null && typeof u.componentDidCatch == "function" && (e.callback = function() {
        af(t, l, a), typeof n != "function" && (ca === null ? ca = /* @__PURE__ */ new Set([
          this
        ]) : ca.add(this));
        var c = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: c !== null ? c : ""
        });
      });
    }
    function dh(e, t, l, a, n) {
      if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
        if (t = l.alternate, t !== null && Xn(t, l, n, true), l = nl.current, l !== null) {
          switch (l.tag) {
            case 13:
              return pl === null ? jc() : l.alternate === null && mt === 0 && (mt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Mu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([
                a
              ]) : t.add(a), Nc(e, a, n)), false;
            case 22:
              return l.flags |= 65536, a === Mu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([
                  a
                ])
              }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([
                a
              ]) : l.add(a)), Nc(e, a, n)), false;
          }
          throw Error(d(435, l.tag));
        }
        return Nc(e, a, n), jc(), false;
      }
      if ($e) return t = nl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== vu && (e = Error(d(422), {
        cause: a
      }), Gn(el(e, l)))) : (a !== vu && (t = Error(d(423), {
        cause: a
      }), Gn(el(t, l))), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = el(a, l), n = Pu(e.stateNode, a, n), Cu(e, n), mt !== 4 && (mt = 2)), false;
      var i = Error(d(520), {
        cause: a
      });
      if (i = el(i, l), ri === null ? ri = [
        i
      ] : ri.push(i), mt !== 4 && (mt = 2), t === null) return true;
      a = el(a, l), l = t;
      do {
        switch (l.tag) {
          case 3:
            return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Pu(l.stateNode, a, e), Cu(l, e), false;
          case 1:
            if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (ca === null || !ca.has(i)))) return l.flags |= 65536, n &= -n, l.lanes |= n, n = nf(n), sf(n, e, l, a), Cu(l, n), false;
        }
        l = l.return;
      } while (l !== null);
      return false;
    }
    var uf = Error(d(461)), Nt = false;
    function Tt(e, t, l, a) {
      t.child = e === null ? Wo(t, null, l, a) : on(t, e.child, l, a);
    }
    function cf(e, t, l, a, n) {
      l = l.render;
      var i = t.ref;
      if ("ref" in a) {
        var u = {};
        for (var c in a) c !== "ref" && (u[c] = a[c]);
      } else u = a;
      return Aa(t), a = Uu(e, t, l, u, i, n), c = ku(), e !== null && !Nt ? (Bu(e, t, n), Bl(e, t, n)) : ($e && c && yu(t), t.flags |= 1, Tt(e, t, a, n), t.child);
    }
    function rf(e, t, l, a, n) {
      if (e === null) {
        var i = l.type;
        return typeof i == "function" && !xu(i) && i.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = i, of(e, t, i, a, n)) : (e = Xi(l.type, null, a, t, t.mode, n), e.ref = t.ref, e.return = t, t.child = e);
      }
      if (i = e.child, !sc(e, n)) {
        var u = i.memoizedProps;
        if (l = l.compare, l = l !== null ? l : qn, l(u, a) && e.ref === t.ref) return Bl(e, t, n);
      }
      return t.flags |= 1, e = Cl(i, a), e.ref = t.ref, e.return = t, t.child = e;
    }
    function of(e, t, l, a, n) {
      if (e !== null) {
        var i = e.memoizedProps;
        if (qn(i, a) && e.ref === t.ref) if (Nt = false, t.pendingProps = a = i, sc(e, n)) (e.flags & 131072) !== 0 && (Nt = true);
        else return t.lanes = e.lanes, Bl(e, t, n);
      }
      return Iu(e, t, l, a, n);
    }
    function ff(e, t, l) {
      var a = t.pendingProps, n = a.children, i = e !== null ? e.memoizedState : null;
      if (a.mode === "hidden") {
        if ((t.flags & 128) !== 0) {
          if (a = i !== null ? i.baseLanes | l : l, e !== null) {
            for (n = t.child = e.child, i = 0; n !== null; ) i = i | n.lanes | n.childLanes, n = n.sibling;
            t.childLanes = i & ~a;
          } else t.childLanes = 0, t.child = null;
          return df(e, t, a, l);
        }
        if ((l & 536870912) !== 0) t.memoizedState = {
          baseLanes: 0,
          cachePool: null
        }, e !== null && Ji(t, i !== null ? i.cachePool : null), i !== null ? co(t, i) : Du(), Fo(t);
        else return t.lanes = t.childLanes = 536870912, df(e, t, i !== null ? i.baseLanes | l : l, l);
      } else i !== null ? (Ji(t, i.cachePool), co(t, i), la(), t.memoizedState = null) : (e !== null && Ji(t, null), Du(), la());
      return Tt(e, t, n, l), t.child;
    }
    function df(e, t, l, a) {
      var n = zu();
      return n = n === null ? null : {
        parent: St._currentValue,
        pool: n
      }, t.memoizedState = {
        baseLanes: l,
        cachePool: n
      }, e !== null && Ji(t, null), Du(), Fo(t), e !== null && Xn(e, t, a, true), null;
    }
    function fs(e, t) {
      var l = t.ref;
      if (l === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof l != "function" && typeof l != "object") throw Error(d(284));
        (e === null || e.ref !== l) && (t.flags |= 4194816);
      }
    }
    function Iu(e, t, l, a, n) {
      return Aa(t), l = Uu(e, t, l, a, void 0, n), a = ku(), e !== null && !Nt ? (Bu(e, t, n), Bl(e, t, n)) : ($e && a && yu(t), t.flags |= 1, Tt(e, t, l, n), t.child);
    }
    function hf(e, t, l, a, n, i) {
      return Aa(t), t.updateQueue = null, l = oo(t, a, l, n), ro(e), a = ku(), e !== null && !Nt ? (Bu(e, t, i), Bl(e, t, i)) : ($e && a && yu(t), t.flags |= 1, Tt(e, t, l, i), t.child);
    }
    function mf(e, t, l, a, n) {
      if (Aa(t), t.stateNode === null) {
        var i = Ia, u = l.contextType;
        typeof u == "object" && u !== null && (i = Dt(u)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Fu, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, Tu(t), u = l.contextType, i.context = typeof u == "object" && u !== null ? Dt(u) : Ia, i.state = t.memoizedState, u = l.getDerivedStateFromProps, typeof u == "function" && (Wu(t, l, u, a), i.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (u = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), u !== i.state && Fu.enqueueReplaceState(i, i.state, null), Wn(t, a, i, n), $n(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = true;
      } else if (e === null) {
        i = t.stateNode;
        var c = t.memoizedProps, o = Ra(l, c);
        i.props = o;
        var y = i.context, T = l.contextType;
        u = Ia, typeof T == "object" && T !== null && (u = Dt(T));
        var A = l.getDerivedStateFromProps;
        T = typeof A == "function" || typeof i.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, T || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c || y !== u) && Io(t, i, a, u), Fl = false;
        var p = t.memoizedState;
        i.state = p, Wn(t, a, i, n), $n(), y = t.memoizedState, c || p !== y || Fl ? (typeof A == "function" && (Wu(t, l, A, a), y = t.memoizedState), (o = Fl || Po(t, l, o, a, p, y, u)) ? (T || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = y), i.props = a, i.state = y, i.context = u, a = o) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = false);
      } else {
        i = t.stateNode, _u(e, t), u = t.memoizedProps, T = Ra(l, u), i.props = T, A = t.pendingProps, p = i.context, y = l.contextType, o = Ia, typeof y == "object" && y !== null && (o = Dt(y)), c = l.getDerivedStateFromProps, (y = typeof c == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== A || p !== o) && Io(t, i, a, o), Fl = false, p = t.memoizedState, i.state = p, Wn(t, a, i, n), $n();
        var v = t.memoizedState;
        u !== A || p !== v || Fl || e !== null && e.dependencies !== null && Zi(e.dependencies) ? (typeof c == "function" && (Wu(t, l, c, a), v = t.memoizedState), (T = Fl || Po(t, l, T, a, p, v, o) || e !== null && e.dependencies !== null && Zi(e.dependencies)) ? (y || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, v, o), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(a, v, o)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = v), i.props = a, i.state = v, i.context = o, a = T) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), a = false);
      }
      return i = a, fs(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = on(t, e.child, null, n), t.child = on(t, null, l, n)) : Tt(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = Bl(e, t, n), e;
    }
    function xf(e, t, l, a) {
      return Ln(), t.flags |= 256, Tt(e, t, l, a), t.child;
    }
    var ec = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function tc(e) {
      return {
        baseLanes: e,
        cachePool: eo()
      };
    }
    function lc(e, t, l) {
      return e = e !== null ? e.childLanes & ~l : 0, t && (e |= il), e;
    }
    function bf(e, t, l) {
      var a = t.pendingProps, n = false, i = (t.flags & 128) !== 0, u;
      if ((u = i) || (u = e !== null && e.memoizedState === null ? false : (jt.current & 2) !== 0), u && (n = true, t.flags &= -129), u = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
        if ($e) {
          if (n ? ta(t) : la(), $e) {
            var c = ht, o;
            if (o = c) {
              e: {
                for (o = c, c = yl; o.nodeType !== 8; ) {
                  if (!c) {
                    c = null;
                    break e;
                  }
                  if (o = hl(o.nextSibling), o === null) {
                    c = null;
                    break e;
                  }
                }
                c = o;
              }
              c !== null ? (t.memoizedState = {
                dehydrated: c,
                treeContext: za !== null ? {
                  id: Al,
                  overflow: Dl
                } : null,
                retryLane: 536870912,
                hydrationErrors: null
              }, o = Zt(18, null, null, 0), o.stateNode = c, o.return = t, t.child = o, Bt = t, ht = null, o = true) : o = false;
            }
            o || _a(t);
          }
          if (c = t.memoizedState, c !== null && (c = c.dehydrated, c !== null)) return Hc(c) ? t.lanes = 32 : t.lanes = 536870912, null;
          kl(t);
        }
        return c = a.children, a = a.fallback, n ? (la(), n = t.mode, c = ds({
          mode: "hidden",
          children: c
        }, n), a = Ea(a, n, l, null), c.return = t, a.return = t, c.sibling = a, t.child = c, n = t.child, n.memoizedState = tc(l), n.childLanes = lc(e, u, l), t.memoizedState = ec, a) : (ta(t), ac(t, c));
      }
      if (o = e.memoizedState, o !== null && (c = o.dehydrated, c !== null)) {
        if (i) t.flags & 256 ? (ta(t), t.flags &= -257, t = nc(e, t, l)) : t.memoizedState !== null ? (la(), t.child = e.child, t.flags |= 128, t = null) : (la(), n = a.fallback, c = t.mode, a = ds({
          mode: "visible",
          children: a.children
        }, c), n = Ea(n, c, l, null), n.flags |= 2, a.return = t, n.return = t, a.sibling = n, t.child = a, on(t, e.child, null, l), a = t.child, a.memoizedState = tc(l), a.childLanes = lc(e, u, l), t.memoizedState = ec, t = n);
        else if (ta(t), Hc(c)) {
          if (u = c.nextSibling && c.nextSibling.dataset, u) var y = u.dgst;
          u = y, a = Error(d(419)), a.stack = "", a.digest = u, Gn({
            value: a,
            source: null,
            stack: null
          }), t = nc(e, t, l);
        } else if (Nt || Xn(e, t, l, false), u = (l & e.childLanes) !== 0, Nt || u) {
          if (u = ut, u !== null && (a = l & -l, a = (a & 42) !== 0 ? 1 : Pt(a), a = (a & (u.suspendedLanes | l)) !== 0 ? 0 : a, a !== 0 && a !== o.retryLane)) throw o.retryLane = a, Pa(e, a), Ft(u, e, a), uf;
          c.data === "$?" || jc(), t = nc(e, t, l);
        } else c.data === "$?" ? (t.flags |= 192, t.child = e.child, t = null) : (e = o.treeContext, ht = hl(c.nextSibling), Bt = t, $e = true, Ta = null, yl = false, e !== null && (ll[al++] = Al, ll[al++] = Dl, ll[al++] = za, Al = e.id, Dl = e.overflow, za = t), t = ac(t, a.children), t.flags |= 4096);
        return t;
      }
      return n ? (la(), n = a.fallback, c = t.mode, o = e.child, y = o.sibling, a = Cl(o, {
        mode: "hidden",
        children: a.children
      }), a.subtreeFlags = o.subtreeFlags & 65011712, y !== null ? n = Cl(y, n) : (n = Ea(n, c, l, null), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, a = n, n = t.child, c = e.child.memoizedState, c === null ? c = tc(l) : (o = c.cachePool, o !== null ? (y = St._currentValue, o = o.parent !== y ? {
        parent: y,
        pool: y
      } : o) : o = eo(), c = {
        baseLanes: c.baseLanes | l,
        cachePool: o
      }), n.memoizedState = c, n.childLanes = lc(e, u, l), t.memoizedState = ec, a) : (ta(t), l = e.child, e = l.sibling, l = Cl(l, {
        mode: "visible",
        children: a.children
      }), l.return = t, l.sibling = null, e !== null && (u = t.deletions, u === null ? (t.deletions = [
        e
      ], t.flags |= 16) : u.push(e)), t.child = l, t.memoizedState = null, l);
    }
    function ac(e, t) {
      return t = ds({
        mode: "visible",
        children: t
      }, e.mode), t.return = e, e.child = t;
    }
    function ds(e, t) {
      return e = Zt(22, e, null, t), e.lanes = 0, e.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }, e;
    }
    function nc(e, t, l) {
      return on(t, e.child, null, l), e = ac(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
    }
    function gf(e, t, l) {
      e.lanes |= t;
      var a = e.alternate;
      a !== null && (a.lanes |= t), ju(e.return, t, l);
    }
    function ic(e, t, l, a, n) {
      var i = e.memoizedState;
      i === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: a,
        tail: l,
        tailMode: n
      } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = l, i.tailMode = n);
    }
    function yf(e, t, l) {
      var a = t.pendingProps, n = a.revealOrder, i = a.tail;
      if (Tt(e, t, a.children, l), a = jt.current, (a & 2) !== 0) a = a & 1 | 2, t.flags |= 128;
      else {
        if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && gf(e, l, t);
          else if (e.tag === 19) gf(e, l, t);
          else if (e.child !== null) {
            e.child.return = e, e = e.child;
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          e.sibling.return = e.return, e = e.sibling;
        }
        a &= 1;
      }
      switch (F(jt, a), n) {
        case "forwards":
          for (l = t.child, n = null; l !== null; ) e = l.alternate, e !== null && cs(e) === null && (n = l), l = l.sibling;
          l = n, l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), ic(t, false, n, l, i);
          break;
        case "backwards":
          for (l = null, n = t.child, t.child = null; n !== null; ) {
            if (e = n.alternate, e !== null && cs(e) === null) {
              t.child = n;
              break;
            }
            e = n.sibling, n.sibling = l, l = n, n = e;
          }
          ic(t, true, l, null, i);
          break;
        case "together":
          ic(t, false, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function Bl(e, t, l) {
      if (e !== null && (t.dependencies = e.dependencies), ua |= t.lanes, (l & t.childLanes) === 0) if (e !== null) {
        if (Xn(e, t, l, false), (l & t.childLanes) === 0) return null;
      } else return null;
      if (e !== null && t.child !== e.child) throw Error(d(153));
      if (t.child !== null) {
        for (e = t.child, l = Cl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; ) e = e.sibling, l = l.sibling = Cl(e, e.pendingProps), l.return = t;
        l.sibling = null;
      }
      return t.child;
    }
    function sc(e, t) {
      return (e.lanes & t) !== 0 ? true : (e = e.dependencies, !!(e !== null && Zi(e)));
    }
    function hh(e, t, l) {
      switch (t.tag) {
        case 3:
          Ne(t, t.stateNode.containerInfo), Wl(t, St, e.memoizedState.cache), Ln();
          break;
        case 27:
        case 5:
          cl(t);
          break;
        case 4:
          Ne(t, t.stateNode.containerInfo);
          break;
        case 10:
          Wl(t, t.type, t.memoizedProps.value);
          break;
        case 13:
          var a = t.memoizedState;
          if (a !== null) return a.dehydrated !== null ? (ta(t), t.flags |= 128, null) : (l & t.child.childLanes) !== 0 ? bf(e, t, l) : (ta(t), e = Bl(e, t, l), e !== null ? e.sibling : null);
          ta(t);
          break;
        case 19:
          var n = (e.flags & 128) !== 0;
          if (a = (l & t.childLanes) !== 0, a || (Xn(e, t, l, false), a = (l & t.childLanes) !== 0), n) {
            if (a) return yf(e, t, l);
            t.flags |= 128;
          }
          if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), F(jt, jt.current), a) break;
          return null;
        case 22:
        case 23:
          return t.lanes = 0, ff(e, t, l);
        case 24:
          Wl(t, St, e.memoizedState.cache);
      }
      return Bl(e, t, l);
    }
    function pf(e, t, l) {
      if (e !== null) if (e.memoizedProps !== t.pendingProps) Nt = true;
      else {
        if (!sc(e, l) && (t.flags & 128) === 0) return Nt = false, hh(e, t, l);
        Nt = (e.flags & 131072) !== 0;
      }
      else Nt = false, $e && (t.flags & 1048576) !== 0 && Kr(t, Qi, t.index);
      switch (t.lanes = 0, t.tag) {
        case 16:
          e: {
            e = t.pendingProps;
            var a = t.elementType, n = a._init;
            if (a = n(a._payload), t.type = a, typeof a == "function") xu(a) ? (e = Ra(a, e), t.tag = 1, t = mf(null, t, a, e, l)) : (t.tag = 0, t = Iu(null, t, a, e, l));
            else {
              if (a != null) {
                if (n = a.$$typeof, n === We) {
                  t.tag = 11, t = cf(null, t, a, e, l);
                  break e;
                } else if (n === ze) {
                  t.tag = 14, t = rf(null, t, a, e, l);
                  break e;
                }
              }
              throw t = xt(a) || a, Error(d(306, t, ""));
            }
          }
          return t;
        case 0:
          return Iu(e, t, t.type, t.pendingProps, l);
        case 1:
          return a = t.type, n = Ra(a, t.pendingProps), mf(e, t, a, n, l);
        case 3:
          e: {
            if (Ne(t, t.stateNode.containerInfo), e === null) throw Error(d(387));
            a = t.pendingProps;
            var i = t.memoizedState;
            n = i.element, _u(e, t), Wn(t, a, null, l);
            var u = t.memoizedState;
            if (a = u.cache, Wl(t, St, a), a !== i.cache && wu(t, [
              St
            ], l, true), $n(), a = u.element, i.isDehydrated) if (i = {
              element: a,
              isDehydrated: false,
              cache: u.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = xf(e, t, a, l);
              break e;
            } else if (a !== n) {
              n = el(Error(d(424)), t), Gn(n), t = xf(e, t, a, l);
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (ht = hl(e.firstChild), Bt = t, $e = true, Ta = null, yl = true, l = Wo(t, null, a, l), t.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
            }
            else {
              if (Ln(), a === n) {
                t = Bl(e, t, l);
                break e;
              }
              Tt(e, t, a, l);
            }
            t = t.child;
          }
          return t;
        case 26:
          return fs(e, t), e === null ? (l = wd(t.type, null, t.pendingProps, null)) ? t.memoizedState = l : $e || (l = t.type, e = t.pendingProps, a = zs(be.current).createElement(l), a[bt] = t, a[At] = e, Ct(a, l, e), De(a), t.stateNode = a) : t.memoizedState = wd(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
        case 27:
          return cl(t), e === null && $e && (a = t.stateNode = vd(t.type, t.pendingProps, be.current), Bt = t, yl = true, n = ht, fa(t.type) ? (Yc = n, ht = hl(a.firstChild)) : ht = n), Tt(e, t, t.pendingProps.children, l), fs(e, t), e === null && (t.flags |= 4194304), t.child;
        case 5:
          return e === null && $e && ((n = a = ht) && (a = Lh(a, t.type, t.pendingProps, yl), a !== null ? (t.stateNode = a, Bt = t, ht = hl(a.firstChild), yl = false, n = true) : n = false), n || _a(t)), cl(t), n = t.type, i = t.pendingProps, u = e !== null ? e.memoizedProps : null, a = i.children, kc(n, i) ? a = null : u !== null && kc(n, u) && (t.flags |= 32), t.memoizedState !== null && (n = Uu(e, t, ih, null, null, l), yi._currentValue = n), fs(e, t), Tt(e, t, a, l), t.child;
        case 6:
          return e === null && $e && ((e = l = ht) && (l = Gh(l, t.pendingProps, yl), l !== null ? (t.stateNode = l, Bt = t, ht = null, e = true) : e = false), e || _a(t)), null;
        case 13:
          return bf(e, t, l);
        case 4:
          return Ne(t, t.stateNode.containerInfo), a = t.pendingProps, e === null ? t.child = on(t, null, a, l) : Tt(e, t, a, l), t.child;
        case 11:
          return cf(e, t, t.type, t.pendingProps, l);
        case 7:
          return Tt(e, t, t.pendingProps, l), t.child;
        case 8:
          return Tt(e, t, t.pendingProps.children, l), t.child;
        case 12:
          return Tt(e, t, t.pendingProps.children, l), t.child;
        case 10:
          return a = t.pendingProps, Wl(t, t.type, a.value), Tt(e, t, a.children, l), t.child;
        case 9:
          return n = t.type._context, a = t.pendingProps.children, Aa(t), n = Dt(n), a = a(n), t.flags |= 1, Tt(e, t, a, l), t.child;
        case 14:
          return rf(e, t, t.type, t.pendingProps, l);
        case 15:
          return of(e, t, t.type, t.pendingProps, l);
        case 19:
          return yf(e, t, l);
        case 31:
          return a = t.pendingProps, l = t.mode, a = {
            mode: a.mode,
            children: a.children
          }, e === null ? (l = ds(a, l), l.ref = t.ref, t.child = l, l.return = t, t = l) : (l = Cl(e.child, a), l.ref = t.ref, t.child = l, l.return = t, t = l), t;
        case 22:
          return ff(e, t, l);
        case 24:
          return Aa(t), a = Dt(St), e === null ? (n = zu(), n === null && (n = ut, i = Nu(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = {
            parent: a,
            cache: n
          }, Tu(t), Wl(t, St, n)) : ((e.lanes & l) !== 0 && (_u(e, t), Wn(t, null, null, l), $n()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = {
            parent: a,
            cache: a
          }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Wl(t, St, a)) : (a = i.cache, Wl(t, St, a), a !== n.cache && wu(t, [
            St
          ], l, true))), Tt(e, t, t.pendingProps.children, l), t.child;
        case 29:
          throw t.pendingProps;
      }
      throw Error(d(156, t.tag));
    }
    function ql(e) {
      e.flags |= 4;
    }
    function vf(e, t) {
      if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0) e.flags &= -16777217;
      else if (e.flags |= 16777216, !Td(t)) {
        if (t = nl.current, t !== null && ((Xe & 4194048) === Xe ? pl !== null : (Xe & 62914560) !== Xe && (Xe & 536870912) === 0 || t !== pl)) throw Kn = Mu, to;
        e.flags |= 8192;
      }
    }
    function hs(e, t) {
      t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? fe() : 536870912, e.lanes |= t, mn |= t);
    }
    function ai(e, t) {
      if (!$e) switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var l = null; t !== null; ) t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
          break;
        case "collapsed":
          l = e.tail;
          for (var a = null; l !== null; ) l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
      }
    }
    function ft(e) {
      var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
      if (t) for (var n = e.child; n !== null; ) l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 65011712, a |= n.flags & 65011712, n.return = e, n = n.sibling;
      else for (n = e.child; n !== null; ) l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
      return e.subtreeFlags |= a, e.childLanes = l, t;
    }
    function mh(e, t, l) {
      var a = t.pendingProps;
      switch (pu(t), t.tag) {
        case 31:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return ft(t), null;
        case 1:
          return ft(t), null;
        case 3:
          return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Rl(St), Xt(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Yn(t) ? ql(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Wr())), ft(t), null;
        case 26:
          return l = t.memoizedState, e === null ? (ql(t), l !== null ? (ft(t), vf(t, l)) : (ft(t), t.flags &= -16777217)) : l ? l !== e.memoizedState ? (ql(t), ft(t), vf(t, l)) : (ft(t), t.flags &= -16777217) : (e.memoizedProps !== a && ql(t), ft(t), t.flags &= -16777217), null;
        case 27:
          wl(t), l = be.current;
          var n = t.type;
          if (e !== null && t.stateNode != null) e.memoizedProps !== a && ql(t);
          else {
            if (!a) {
              if (t.stateNode === null) throw Error(d(166));
              return ft(t), null;
            }
            e = ne.current, Yn(t) ? Jr(t) : (e = vd(n, a, l), t.stateNode = e, ql(t));
          }
          return ft(t), null;
        case 5:
          if (wl(t), l = t.type, e !== null && t.stateNode != null) e.memoizedProps !== a && ql(t);
          else {
            if (!a) {
              if (t.stateNode === null) throw Error(d(166));
              return ft(t), null;
            }
            if (e = ne.current, Yn(t)) Jr(t);
            else {
              switch (n = zs(be.current), e) {
                case 1:
                  e = n.createElementNS("http://www.w3.org/2000/svg", l);
                  break;
                case 2:
                  e = n.createElementNS("http://www.w3.org/1998/Math/MathML", l);
                  break;
                default:
                  switch (l) {
                    case "svg":
                      e = n.createElementNS("http://www.w3.org/2000/svg", l);
                      break;
                    case "math":
                      e = n.createElementNS("http://www.w3.org/1998/Math/MathML", l);
                      break;
                    case "script":
                      e = n.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild);
                      break;
                    case "select":
                      e = typeof a.is == "string" ? n.createElement("select", {
                        is: a.is
                      }) : n.createElement("select"), a.multiple ? e.multiple = true : a.size && (e.size = a.size);
                      break;
                    default:
                      e = typeof a.is == "string" ? n.createElement(l, {
                        is: a.is
                      }) : n.createElement(l);
                  }
              }
              e[bt] = t, e[At] = a;
              e: for (n = t.child; n !== null; ) {
                if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
                else if (n.tag !== 4 && n.tag !== 27 && n.child !== null) {
                  n.child.return = n, n = n.child;
                  continue;
                }
                if (n === t) break e;
                for (; n.sibling === null; ) {
                  if (n.return === null || n.return === t) break e;
                  n = n.return;
                }
                n.sibling.return = n.return, n = n.sibling;
              }
              t.stateNode = e;
              e: switch (Ct(e, l, a), l) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  e = !!a.autoFocus;
                  break e;
                case "img":
                  e = true;
                  break e;
                default:
                  e = false;
              }
              e && ql(t);
            }
          }
          return ft(t), t.flags &= -16777217, null;
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== a && ql(t);
          else {
            if (typeof a != "string" && t.stateNode === null) throw Error(d(166));
            if (e = be.current, Yn(t)) {
              if (e = t.stateNode, l = t.memoizedProps, a = null, n = Bt, n !== null) switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
              e[bt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === true || hd(e.nodeValue, l)), e || _a(t);
            } else e = zs(e).createTextNode(a), e[bt] = t, t.stateNode = e;
          }
          return ft(t), null;
        case 13:
          if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (n = Yn(t), a !== null && a.dehydrated !== null) {
              if (e === null) {
                if (!n) throw Error(d(318));
                if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(d(317));
                n[bt] = t;
              } else Ln(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
              ft(t), n = false;
            } else n = Wr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = true;
            if (!n) return t.flags & 256 ? (kl(t), t) : (kl(t), null);
          }
          if (kl(t), (t.flags & 128) !== 0) return t.lanes = l, t;
          if (l = a !== null, e = e !== null && e.memoizedState !== null, l) {
            a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool);
            var i = null;
            a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048);
          }
          return l !== e && l && (t.child.flags |= 8192), hs(t, t.updateQueue), ft(t), null;
        case 4:
          return Xt(), e === null && Ac(t.stateNode.containerInfo), ft(t), null;
        case 10:
          return Rl(t.type), ft(t), null;
        case 19:
          if (I(jt), n = t.memoizedState, n === null) return ft(t), null;
          if (a = (t.flags & 128) !== 0, i = n.rendering, i === null) if (a) ai(n, false);
          else {
            if (mt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
              if (i = cs(e), i !== null) {
                for (t.flags |= 128, ai(n, false), e = i.updateQueue, t.updateQueue = e, hs(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; ) Zr(l, e), l = l.sibling;
                return F(jt, jt.current & 1 | 2), t.child;
              }
              e = e.sibling;
            }
            n.tail !== null && Rt() > bs && (t.flags |= 128, a = true, ai(n, false), t.lanes = 4194304);
          }
          else {
            if (!a) if (e = cs(i), e !== null) {
              if (t.flags |= 128, a = true, e = e.updateQueue, t.updateQueue = e, hs(t, e), ai(n, true), n.tail === null && n.tailMode === "hidden" && !i.alternate && !$e) return ft(t), null;
            } else 2 * Rt() - n.renderingStartTime > bs && l !== 536870912 && (t.flags |= 128, a = true, ai(n, false), t.lanes = 4194304);
            n.isBackwards ? (i.sibling = t.child, t.child = i) : (e = n.last, e !== null ? e.sibling = i : t.child = i, n.last = i);
          }
          return n.tail !== null ? (t = n.tail, n.rendering = t, n.tail = t.sibling, n.renderingStartTime = Rt(), t.sibling = null, e = jt.current, F(jt, a ? e & 1 | 2 : e & 1), t) : (ft(t), null);
        case 22:
        case 23:
          return kl(t), Ou(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ft(t), l = t.updateQueue, l !== null && hs(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && I(Da), null;
        case 24:
          return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Rl(St), ft(t), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(d(156, t.tag));
    }
    function xh(e, t) {
      switch (pu(t), t.tag) {
        case 1:
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
          return Rl(St), Xt(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
        case 26:
        case 27:
        case 5:
          return wl(t), null;
        case 13:
          if (kl(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
            if (t.alternate === null) throw Error(d(340));
            Ln();
          }
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
          return I(jt), null;
        case 4:
          return Xt(), null;
        case 10:
          return Rl(t.type), null;
        case 22:
        case 23:
          return kl(t), Ou(), e !== null && I(Da), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 24:
          return Rl(St), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Sf(e, t) {
      switch (pu(t), t.tag) {
        case 3:
          Rl(St), Xt();
          break;
        case 26:
        case 27:
        case 5:
          wl(t);
          break;
        case 4:
          Xt();
          break;
        case 13:
          kl(t);
          break;
        case 19:
          I(jt);
          break;
        case 10:
          Rl(t.type);
          break;
        case 22:
        case 23:
          kl(t), Ou(), e !== null && I(Da);
          break;
        case 24:
          Rl(St);
      }
    }
    function ni(e, t) {
      try {
        var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
        if (a !== null) {
          var n = a.next;
          l = n;
          do {
            if ((l.tag & e) === e) {
              a = void 0;
              var i = l.create, u = l.inst;
              a = i(), u.destroy = a;
            }
            l = l.next;
          } while (l !== n);
        }
      } catch (c) {
        st(t, t.return, c);
      }
    }
    function aa(e, t, l) {
      try {
        var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
        if (n !== null) {
          var i = n.next;
          a = i;
          do {
            if ((a.tag & e) === e) {
              var u = a.inst, c = u.destroy;
              if (c !== void 0) {
                u.destroy = void 0, n = t;
                var o = l, y = c;
                try {
                  y();
                } catch (T) {
                  st(n, o, T);
                }
              }
            }
            a = a.next;
          } while (a !== i);
        }
      } catch (T) {
        st(t, t.return, T);
      }
    }
    function jf(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var l = e.stateNode;
        try {
          uo(t, l);
        } catch (a) {
          st(e, e.return, a);
        }
      }
    }
    function wf(e, t, l) {
      l.props = Ra(e.type, e.memoizedProps), l.state = e.memoizedState;
      try {
        l.componentWillUnmount();
      } catch (a) {
        st(e, t, a);
      }
    }
    function ii(e, t) {
      try {
        var l = e.ref;
        if (l !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var a = e.stateNode;
              break;
            case 30:
              a = e.stateNode;
              break;
            default:
              a = e.stateNode;
          }
          typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
        }
      } catch (n) {
        st(e, t, n);
      }
    }
    function vl(e, t) {
      var l = e.ref, a = e.refCleanup;
      if (l !== null) if (typeof a == "function") try {
        a();
      } catch (n) {
        st(e, t, n);
      } finally {
        e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
      }
      else if (typeof l == "function") try {
        l(null);
      } catch (n) {
        st(e, t, n);
      }
      else l.current = null;
    }
    function Nf(e) {
      var t = e.type, l = e.memoizedProps, a = e.stateNode;
      try {
        e: switch (t) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            l.autoFocus && a.focus();
            break e;
          case "img":
            l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
        }
      } catch (n) {
        st(e, e.return, n);
      }
    }
    function uc(e, t, l) {
      try {
        var a = e.stateNode;
        kh(a, e.type, l, t), a[At] = t;
      } catch (n) {
        st(e, e.return, n);
      }
    }
    function Ef(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && fa(e.type) || e.tag === 4;
    }
    function cc(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || Ef(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && fa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function rc(e, t, l) {
      var a = e.tag;
      if (a === 5 || a === 6) e = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(e, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(e), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = Es));
      else if (a !== 4 && (a === 27 && fa(e.type) && (l = e.stateNode, t = null), e = e.child, e !== null)) for (rc(e, t, l), e = e.sibling; e !== null; ) rc(e, t, l), e = e.sibling;
    }
    function ms(e, t, l) {
      var a = e.tag;
      if (a === 5 || a === 6) e = e.stateNode, t ? l.insertBefore(e, t) : l.appendChild(e);
      else if (a !== 4 && (a === 27 && fa(e.type) && (l = e.stateNode), e = e.child, e !== null)) for (ms(e, t, l), e = e.sibling; e !== null; ) ms(e, t, l), e = e.sibling;
    }
    function zf(e) {
      var t = e.stateNode, l = e.memoizedProps;
      try {
        for (var a = e.type, n = t.attributes; n.length; ) t.removeAttributeNode(n[0]);
        Ct(t, a, l), t[bt] = e, t[At] = l;
      } catch (i) {
        st(e, e.return, i);
      }
    }
    var Hl = false, yt = false, oc = false, Mf = typeof WeakSet == "function" ? WeakSet : Set, Et = null;
    function bh(e, t) {
      if (e = e.containerInfo, Rc = Ds, e = kr(e), cu(e)) {
        if ("selectionStart" in e) var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
        else e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var n = a.anchorOffset, i = a.focusNode;
            a = a.focusOffset;
            try {
              l.nodeType, i.nodeType;
            } catch {
              l = null;
              break e;
            }
            var u = 0, c = -1, o = -1, y = 0, T = 0, A = e, p = null;
            t: for (; ; ) {
              for (var v; A !== l || n !== 0 && A.nodeType !== 3 || (c = u + n), A !== i || a !== 0 && A.nodeType !== 3 || (o = u + a), A.nodeType === 3 && (u += A.nodeValue.length), (v = A.firstChild) !== null; ) p = A, A = v;
              for (; ; ) {
                if (A === e) break t;
                if (p === l && ++y === n && (c = u), p === i && ++T === a && (o = u), (v = A.nextSibling) !== null) break;
                A = p, p = A.parentNode;
              }
              A = v;
            }
            l = c === -1 || o === -1 ? null : {
              start: c,
              end: o
            };
          } else l = null;
        }
        l = l || {
          start: 0,
          end: 0
        };
      } else l = null;
      for (Uc = {
        focusedElem: e,
        selectionRange: l
      }, Ds = false, Et = t; Et !== null; ) if (t = Et, e = t.child, (t.subtreeFlags & 1024) !== 0 && e !== null) e.return = t, Et = e;
      else for (; Et !== null; ) {
        switch (t = Et, i = t.alternate, e = t.flags, t.tag) {
          case 0:
            break;
          case 11:
          case 15:
            break;
          case 1:
            if ((e & 1024) !== 0 && i !== null) {
              e = void 0, l = t, n = i.memoizedProps, i = i.memoizedState, a = l.stateNode;
              try {
                var ve = Ra(l.type, n, l.elementType === l.type);
                e = a.getSnapshotBeforeUpdate(ve, i), a.__reactInternalSnapshotBeforeUpdate = e;
              } catch (me) {
                st(l, l.return, me);
              }
            }
            break;
          case 3:
            if ((e & 1024) !== 0) {
              if (e = t.stateNode.containerInfo, l = e.nodeType, l === 9) qc(e);
              else if (l === 1) switch (e.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  qc(e);
                  break;
                default:
                  e.textContent = "";
              }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          default:
            if ((e & 1024) !== 0) throw Error(d(163));
        }
        if (e = t.sibling, e !== null) {
          e.return = t.return, Et = e;
          break;
        }
        Et = t.return;
      }
    }
    function Tf(e, t, l) {
      var a = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          na(e, l), a & 4 && ni(5, l);
          break;
        case 1:
          if (na(e, l), a & 4) if (e = l.stateNode, t === null) try {
            e.componentDidMount();
          } catch (u) {
            st(l, l.return, u);
          }
          else {
            var n = Ra(l.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(n, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (u) {
              st(l, l.return, u);
            }
          }
          a & 64 && jf(l), a & 512 && ii(l, l.return);
          break;
        case 3:
          if (na(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
            if (t = null, l.child !== null) switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
            try {
              uo(e, t);
            } catch (u) {
              st(l, l.return, u);
            }
          }
          break;
        case 27:
          t === null && a & 4 && zf(l);
        case 26:
        case 5:
          na(e, l), t === null && a & 4 && Nf(l), a & 512 && ii(l, l.return);
          break;
        case 12:
          na(e, l);
          break;
        case 13:
          na(e, l), a & 4 && Af(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = Eh.bind(null, l), Xh(e, l))));
          break;
        case 22:
          if (a = l.memoizedState !== null || Hl, !a) {
            t = t !== null && t.memoizedState !== null || yt, n = Hl;
            var i = yt;
            Hl = a, (yt = t) && !i ? ia(e, l, (l.subtreeFlags & 8772) !== 0) : na(e, l), Hl = n, yt = i;
          }
          break;
        case 30:
          break;
        default:
          na(e, l);
      }
    }
    function _f(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, _f(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Tn(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var ot = null, Lt = false;
    function Yl(e, t, l) {
      for (l = l.child; l !== null; ) Cf(e, t, l), l = l.sibling;
    }
    function Cf(e, t, l) {
      if (k && typeof k.onCommitFiberUnmount == "function") try {
        k.onCommitFiberUnmount(Q, l);
      } catch {
      }
      switch (l.tag) {
        case 26:
          yt || vl(l, t), Yl(e, t, l), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
          break;
        case 27:
          yt || vl(l, t);
          var a = ot, n = Lt;
          fa(l.type) && (ot = l.stateNode, Lt = false), Yl(e, t, l), mi(l.stateNode), ot = a, Lt = n;
          break;
        case 5:
          yt || vl(l, t);
        case 6:
          if (a = ot, n = Lt, ot = null, Yl(e, t, l), ot = a, Lt = n, ot !== null) if (Lt) try {
            (ot.nodeType === 9 ? ot.body : ot.nodeName === "HTML" ? ot.ownerDocument.body : ot).removeChild(l.stateNode);
          } catch (i) {
            st(l, t, i);
          }
          else try {
            ot.removeChild(l.stateNode);
          } catch (i) {
            st(l, t, i);
          }
          break;
        case 18:
          ot !== null && (Lt ? (e = ot, yd(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, l.stateNode), ji(e)) : yd(ot, l.stateNode));
          break;
        case 4:
          a = ot, n = Lt, ot = l.stateNode.containerInfo, Lt = true, Yl(e, t, l), ot = a, Lt = n;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          yt || aa(2, l, t), yt || aa(4, l, t), Yl(e, t, l);
          break;
        case 1:
          yt || (vl(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && wf(l, t, a)), Yl(e, t, l);
          break;
        case 21:
          Yl(e, t, l);
          break;
        case 22:
          yt = (a = yt) || l.memoizedState !== null, Yl(e, t, l), yt = a;
          break;
        default:
          Yl(e, t, l);
      }
    }
    function Af(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
        ji(e);
      } catch (l) {
        st(t, t.return, l);
      }
    }
    function gh(e) {
      switch (e.tag) {
        case 13:
        case 19:
          var t = e.stateNode;
          return t === null && (t = e.stateNode = new Mf()), t;
        case 22:
          return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Mf()), t;
        default:
          throw Error(d(435, e.tag));
      }
    }
    function fc(e, t) {
      var l = gh(e);
      t.forEach(function(a) {
        var n = zh.bind(null, e, a);
        l.has(a) || (l.add(a), a.then(n, n));
      });
    }
    function Kt(e, t) {
      var l = t.deletions;
      if (l !== null) for (var a = 0; a < l.length; a++) {
        var n = l[a], i = e, u = t, c = u;
        e: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (fa(c.type)) {
                ot = c.stateNode, Lt = false;
                break e;
              }
              break;
            case 5:
              ot = c.stateNode, Lt = false;
              break e;
            case 3:
            case 4:
              ot = c.stateNode.containerInfo, Lt = true;
              break e;
          }
          c = c.return;
        }
        if (ot === null) throw Error(d(160));
        Cf(i, u, n), ot = null, Lt = false, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
      if (t.subtreeFlags & 13878) for (t = t.child; t !== null; ) Df(t, e), t = t.sibling;
    }
    var dl = null;
    function Df(e, t) {
      var l = e.alternate, a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Kt(t, e), Jt(e), a & 4 && (aa(3, e, e.return), ni(3, e), aa(5, e, e.return));
          break;
        case 1:
          Kt(t, e), Jt(e), a & 512 && (yt || l === null || vl(l, l.return)), a & 64 && Hl && (e = e.updateQueue, e !== null && (a = e.callbacks, a !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
          break;
        case 26:
          var n = dl;
          if (Kt(t, e), Jt(e), a & 512 && (yt || l === null || vl(l, l.return)), a & 4) {
            var i = l !== null ? l.memoizedState : null;
            if (a = e.memoizedState, l === null) if (a === null) if (e.stateNode === null) {
              e: {
                a = e.type, l = e.memoizedProps, n = n.ownerDocument || n;
                t: switch (a) {
                  case "title":
                    i = n.getElementsByTagName("title")[0], (!i || i[El] || i[bt] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = n.createElement(a), n.head.insertBefore(i, n.querySelector("head > title"))), Ct(i, a, l), i[bt] = e, De(i), a = i;
                    break e;
                  case "link":
                    var u = zd("link", "href", n).get(a + (l.href || ""));
                    if (u) {
                      for (var c = 0; c < u.length; c++) if (i = u[c], i.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && i.getAttribute("rel") === (l.rel == null ? null : l.rel) && i.getAttribute("title") === (l.title == null ? null : l.title) && i.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                        u.splice(c, 1);
                        break t;
                      }
                    }
                    i = n.createElement(a), Ct(i, a, l), n.head.appendChild(i);
                    break;
                  case "meta":
                    if (u = zd("meta", "content", n).get(a + (l.content || ""))) {
                      for (c = 0; c < u.length; c++) if (i = u[c], i.getAttribute("content") === (l.content == null ? null : "" + l.content) && i.getAttribute("name") === (l.name == null ? null : l.name) && i.getAttribute("property") === (l.property == null ? null : l.property) && i.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && i.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                        u.splice(c, 1);
                        break t;
                      }
                    }
                    i = n.createElement(a), Ct(i, a, l), n.head.appendChild(i);
                    break;
                  default:
                    throw Error(d(468, a));
                }
                i[bt] = e, De(i), a = i;
              }
              e.stateNode = a;
            } else Md(n, e.type, e.stateNode);
            else e.stateNode = Ed(n, a, e.memoizedProps);
            else i !== a ? (i === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : i.count--, a === null ? Md(n, e.type, e.stateNode) : Ed(n, a, e.memoizedProps)) : a === null && e.stateNode !== null && uc(e, e.memoizedProps, l.memoizedProps);
          }
          break;
        case 27:
          Kt(t, e), Jt(e), a & 512 && (yt || l === null || vl(l, l.return)), l !== null && a & 4 && uc(e, e.memoizedProps, l.memoizedProps);
          break;
        case 5:
          if (Kt(t, e), Jt(e), a & 512 && (yt || l === null || vl(l, l.return)), e.flags & 32) {
            n = e.stateNode;
            try {
              Qa(n, "");
            } catch (v) {
              st(e, e.return, v);
            }
          }
          a & 4 && e.stateNode != null && (n = e.memoizedProps, uc(e, n, l !== null ? l.memoizedProps : n)), a & 1024 && (oc = true);
          break;
        case 6:
          if (Kt(t, e), Jt(e), a & 4) {
            if (e.stateNode === null) throw Error(d(162));
            a = e.memoizedProps, l = e.stateNode;
            try {
              l.nodeValue = a;
            } catch (v) {
              st(e, e.return, v);
            }
          }
          break;
        case 3:
          if (_s = null, n = dl, dl = Ms(t.containerInfo), Kt(t, e), dl = n, Jt(e), a & 4 && l !== null && l.memoizedState.isDehydrated) try {
            ji(t.containerInfo);
          } catch (v) {
            st(e, e.return, v);
          }
          oc && (oc = false, Of(e));
          break;
        case 4:
          a = dl, dl = Ms(e.stateNode.containerInfo), Kt(t, e), Jt(e), dl = a;
          break;
        case 12:
          Kt(t, e), Jt(e);
          break;
        case 13:
          Kt(t, e), Jt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (gc = Rt()), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, fc(e, a)));
          break;
        case 22:
          n = e.memoizedState !== null;
          var o = l !== null && l.memoizedState !== null, y = Hl, T = yt;
          if (Hl = y || n, yt = T || o, Kt(t, e), yt = T, Hl = y, Jt(e), a & 8192) e: for (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, n && (l === null || o || Hl || yt || Ua(e)), l = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (l === null) {
                o = l = t;
                try {
                  if (i = o.stateNode, n) u = i.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none";
                  else {
                    c = o.stateNode;
                    var A = o.memoizedProps.style, p = A != null && A.hasOwnProperty("display") ? A.display : null;
                    c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
                  }
                } catch (v) {
                  st(o, o.return, v);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                o = t;
                try {
                  o.stateNode.nodeValue = n ? "" : o.memoizedProps;
                } catch (v) {
                  st(o, o.return, v);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              l === t && (l = null), t = t.return;
            }
            l === t && (l = null), t.sibling.return = t.return, t = t.sibling;
          }
          a & 4 && (a = e.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, fc(e, l))));
          break;
        case 19:
          Kt(t, e), Jt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, fc(e, a)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          Kt(t, e), Jt(e);
      }
    }
    function Jt(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var l, a = e.return; a !== null; ) {
            if (Ef(a)) {
              l = a;
              break;
            }
            a = a.return;
          }
          if (l == null) throw Error(d(160));
          switch (l.tag) {
            case 27:
              var n = l.stateNode, i = cc(e);
              ms(e, i, n);
              break;
            case 5:
              var u = l.stateNode;
              l.flags & 32 && (Qa(u, ""), l.flags &= -33);
              var c = cc(e);
              ms(e, c, u);
              break;
            case 3:
            case 4:
              var o = l.stateNode.containerInfo, y = cc(e);
              rc(e, y, o);
              break;
            default:
              throw Error(d(161));
          }
        } catch (T) {
          st(e, e.return, T);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function Of(e) {
      if (e.subtreeFlags & 1024) for (e = e.child; e !== null; ) {
        var t = e;
        Of(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
    }
    function na(e, t) {
      if (t.subtreeFlags & 8772) for (t = t.child; t !== null; ) Tf(e, t.alternate, t), t = t.sibling;
    }
    function Ua(e) {
      for (e = e.child; e !== null; ) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            aa(4, t, t.return), Ua(t);
            break;
          case 1:
            vl(t, t.return);
            var l = t.stateNode;
            typeof l.componentWillUnmount == "function" && wf(t, t.return, l), Ua(t);
            break;
          case 27:
            mi(t.stateNode);
          case 26:
          case 5:
            vl(t, t.return), Ua(t);
            break;
          case 22:
            t.memoizedState === null && Ua(t);
            break;
          case 30:
            Ua(t);
            break;
          default:
            Ua(t);
        }
        e = e.sibling;
      }
    }
    function ia(e, t, l) {
      for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
        var a = t.alternate, n = e, i = t, u = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            ia(n, i, l), ni(4, i);
            break;
          case 1:
            if (ia(n, i, l), a = i, n = a.stateNode, typeof n.componentDidMount == "function") try {
              n.componentDidMount();
            } catch (y) {
              st(a, a.return, y);
            }
            if (a = i, n = a.updateQueue, n !== null) {
              var c = a.stateNode;
              try {
                var o = n.shared.hiddenCallbacks;
                if (o !== null) for (n.shared.hiddenCallbacks = null, n = 0; n < o.length; n++) so(o[n], c);
              } catch (y) {
                st(a, a.return, y);
              }
            }
            l && u & 64 && jf(i), ii(i, i.return);
            break;
          case 27:
            zf(i);
          case 26:
          case 5:
            ia(n, i, l), l && a === null && u & 4 && Nf(i), ii(i, i.return);
            break;
          case 12:
            ia(n, i, l);
            break;
          case 13:
            ia(n, i, l), l && u & 4 && Af(n, i);
            break;
          case 22:
            i.memoizedState === null && ia(n, i, l), ii(i, i.return);
            break;
          case 30:
            break;
          default:
            ia(n, i, l);
        }
        t = t.sibling;
      }
    }
    function dc(e, t) {
      var l = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Vn(l));
    }
    function hc(e, t) {
      e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Vn(e));
    }
    function Sl(e, t, l, a) {
      if (t.subtreeFlags & 10256) for (t = t.child; t !== null; ) Rf(e, t, l, a), t = t.sibling;
    }
    function Rf(e, t, l, a) {
      var n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Sl(e, t, l, a), n & 2048 && ni(9, t);
          break;
        case 1:
          Sl(e, t, l, a);
          break;
        case 3:
          Sl(e, t, l, a), n & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Vn(e)));
          break;
        case 12:
          if (n & 2048) {
            Sl(e, t, l, a), e = t.stateNode;
            try {
              var i = t.memoizedProps, u = i.id, c = i.onPostCommit;
              typeof c == "function" && c(u, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
            } catch (o) {
              st(t, t.return, o);
            }
          } else Sl(e, t, l, a);
          break;
        case 13:
          Sl(e, t, l, a);
          break;
        case 23:
          break;
        case 22:
          i = t.stateNode, u = t.alternate, t.memoizedState !== null ? i._visibility & 2 ? Sl(e, t, l, a) : si(e, t) : i._visibility & 2 ? Sl(e, t, l, a) : (i._visibility |= 2, fn(e, t, l, a, (t.subtreeFlags & 10256) !== 0)), n & 2048 && dc(u, t);
          break;
        case 24:
          Sl(e, t, l, a), n & 2048 && hc(t.alternate, t);
          break;
        default:
          Sl(e, t, l, a);
      }
    }
    function fn(e, t, l, a, n) {
      for (n = n && (t.subtreeFlags & 10256) !== 0, t = t.child; t !== null; ) {
        var i = e, u = t, c = l, o = a, y = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            fn(i, u, c, o, n), ni(8, u);
            break;
          case 23:
            break;
          case 22:
            var T = u.stateNode;
            u.memoizedState !== null ? T._visibility & 2 ? fn(i, u, c, o, n) : si(i, u) : (T._visibility |= 2, fn(i, u, c, o, n)), n && y & 2048 && dc(u.alternate, u);
            break;
          case 24:
            fn(i, u, c, o, n), n && y & 2048 && hc(u.alternate, u);
            break;
          default:
            fn(i, u, c, o, n);
        }
        t = t.sibling;
      }
    }
    function si(e, t) {
      if (t.subtreeFlags & 10256) for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            si(l, a), n & 2048 && dc(a.alternate, a);
            break;
          case 24:
            si(l, a), n & 2048 && hc(a.alternate, a);
            break;
          default:
            si(l, a);
        }
        t = t.sibling;
      }
    }
    var ui = 8192;
    function dn(e) {
      if (e.subtreeFlags & ui) for (e = e.child; e !== null; ) Uf(e), e = e.sibling;
    }
    function Uf(e) {
      switch (e.tag) {
        case 26:
          dn(e), e.flags & ui && e.memoizedState !== null && lm(dl, e.memoizedState, e.memoizedProps);
          break;
        case 5:
          dn(e);
          break;
        case 3:
        case 4:
          var t = dl;
          dl = Ms(e.stateNode.containerInfo), dn(e), dl = t;
          break;
        case 22:
          e.memoizedState === null && (t = e.alternate, t !== null && t.memoizedState !== null ? (t = ui, ui = 16777216, dn(e), ui = t) : dn(e));
          break;
        default:
          dn(e);
      }
    }
    function kf(e) {
      var t = e.alternate;
      if (t !== null && (e = t.child, e !== null)) {
        t.child = null;
        do
          t = e.sibling, e.sibling = null, e = t;
        while (e !== null);
      }
    }
    function ci(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null) for (var l = 0; l < t.length; l++) {
          var a = t[l];
          Et = a, qf(a, e);
        }
        kf(e);
      }
      if (e.subtreeFlags & 10256) for (e = e.child; e !== null; ) Bf(e), e = e.sibling;
    }
    function Bf(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          ci(e), e.flags & 2048 && aa(9, e, e.return);
          break;
        case 3:
          ci(e);
          break;
        case 12:
          ci(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, xs(e)) : ci(e);
          break;
        default:
          ci(e);
      }
    }
    function xs(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null) for (var l = 0; l < t.length; l++) {
          var a = t[l];
          Et = a, qf(a, e);
        }
        kf(e);
      }
      for (e = e.child; e !== null; ) {
        switch (t = e, t.tag) {
          case 0:
          case 11:
          case 15:
            aa(8, t, t.return), xs(t);
            break;
          case 22:
            l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, xs(t));
            break;
          default:
            xs(t);
        }
        e = e.sibling;
      }
    }
    function qf(e, t) {
      for (; Et !== null; ) {
        var l = Et;
        switch (l.tag) {
          case 0:
          case 11:
          case 15:
            aa(8, l, t);
            break;
          case 23:
          case 22:
            if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
              var a = l.memoizedState.cachePool.pool;
              a != null && a.refCount++;
            }
            break;
          case 24:
            Vn(l.memoizedState.cache);
        }
        if (a = l.child, a !== null) a.return = l, Et = a;
        else e: for (l = e; Et !== null; ) {
          a = Et;
          var n = a.sibling, i = a.return;
          if (_f(a), a === l) {
            Et = null;
            break e;
          }
          if (n !== null) {
            n.return = i, Et = n;
            break e;
          }
          Et = i;
        }
      }
    }
    var yh = {
      getCacheForType: function(e) {
        var t = Dt(St), l = t.data.get(e);
        return l === void 0 && (l = e(), t.data.set(e, l)), l;
      }
    }, ph = typeof WeakMap == "function" ? WeakMap : Map, Fe = 0, ut = null, Be = null, Xe = 0, Pe = 0, $t = null, sa = false, hn = false, mc = false, Ll = 0, mt = 0, ua = 0, ka = 0, xc = 0, il = 0, mn = 0, ri = null, Gt = null, bc = false, gc = 0, bs = 1 / 0, gs = null, ca = null, _t = 0, ra = null, xn = null, bn = 0, yc = 0, pc = null, Hf = null, oi = 0, vc = null;
    function Wt() {
      if ((Fe & 2) !== 0 && Xe !== 0) return Xe & -Xe;
      if (j.T !== null) {
        var e = ln;
        return e !== 0 ? e : Mc();
      }
      return Ti();
    }
    function Yf() {
      il === 0 && (il = (Xe & 536870912) === 0 || $e ? he() : 536870912);
      var e = nl.current;
      return e !== null && (e.flags |= 32), il;
    }
    function Ft(e, t, l) {
      (e === ut && (Pe === 2 || Pe === 9) || e.cancelPendingCommit !== null) && (gn(e, 0), oa(e, Xe, il, false)), se(e, l), ((Fe & 2) === 0 || e !== ut) && (e === ut && ((Fe & 2) === 0 && (ka |= l), mt === 4 && oa(e, Xe, il, false)), jl(e));
    }
    function Lf(e, t, l) {
      if ((Fe & 6) !== 0) throw Error(d(327));
      var a = !l && (t & 124) === 0 && (t & e.expiredLanes) === 0 || we(e, t), n = a ? jh(e, t) : wc(e, t, true), i = a;
      do {
        if (n === 0) {
          hn && !a && oa(e, t, 0, false);
          break;
        } else {
          if (l = e.current.alternate, i && !vh(l)) {
            n = wc(e, t, false), i = false;
            continue;
          }
          if (n === 2) {
            if (i = t, e.errorRecoveryDisabledLanes & i) var u = 0;
            else u = e.pendingLanes & -536870913, u = u !== 0 ? u : u & 536870912 ? 536870912 : 0;
            if (u !== 0) {
              t = u;
              e: {
                var c = e;
                n = ri;
                var o = c.current.memoizedState.isDehydrated;
                if (o && (gn(c, u).flags |= 256), u = wc(c, u, false), u !== 2) {
                  if (mc && !o) {
                    c.errorRecoveryDisabledLanes |= i, ka |= i, n = 4;
                    break e;
                  }
                  i = Gt, Gt = n, i !== null && (Gt === null ? Gt = i : Gt.push.apply(Gt, i));
                }
                n = u;
              }
              if (i = false, n !== 2) continue;
            }
          }
          if (n === 1) {
            gn(e, 0), oa(e, t, 0, true);
            break;
          }
          e: {
            switch (a = e, i = n, i) {
              case 0:
              case 1:
                throw Error(d(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                oa(a, t, il, !sa);
                break e;
              case 2:
                Gt = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(d(329));
            }
            if ((t & 62914560) === t && (n = gc + 300 - Rt(), 10 < n)) {
              if (oa(a, t, il, !sa), ie(a, 0, true) !== 0) break e;
              a.timeoutHandle = bd(Gf.bind(null, a, l, Gt, gs, bc, t, il, ka, mn, sa, i, 2, -0, 0), n);
              break e;
            }
            Gf(a, l, Gt, gs, bc, t, il, ka, mn, sa, i, 0, -0, 0);
          }
        }
        break;
      } while (true);
      jl(e);
    }
    function Gf(e, t, l, a, n, i, u, c, o, y, T, A, p, v) {
      if (e.timeoutHandle = -1, A = t.subtreeFlags, (A & 8192 || (A & 16785408) === 16785408) && (gi = {
        stylesheets: null,
        count: 0,
        unsuspend: tm
      }, Uf(t), A = am(), A !== null)) {
        e.cancelPendingCommit = A($f.bind(null, e, t, i, l, a, n, u, c, o, T, 1, p, v)), oa(e, i, u, !y);
        return;
      }
      $f(e, t, i, l, a, n, u, c, o);
    }
    function vh(e) {
      for (var t = e; ; ) {
        var l = t.tag;
        if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null))) for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Qt(i(), n)) return false;
          } catch {
            return false;
          }
        }
        if (l = t.child, t.subtreeFlags & 16384 && l !== null) l.return = t, t = l;
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return true;
            t = t.return;
          }
          t.sibling.return = t.return, t = t.sibling;
        }
      }
      return true;
    }
    function oa(e, t, l, a) {
      t &= ~xc, t &= ~ka, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
      for (var n = t; 0 < n; ) {
        var i = 31 - L(n), u = 1 << i;
        a[i] = -1, n &= ~u;
      }
      l !== 0 && qt(e, l, t);
    }
    function ys() {
      return (Fe & 6) === 0 ? (fi(0), false) : true;
    }
    function Sc() {
      if (Be !== null) {
        if (Pe === 0) var e = Be.return;
        else e = Be, Ol = Ca = null, qu(e), rn = null, ti = 0, e = Be;
        for (; e !== null; ) Sf(e.alternate, e), e = e.return;
        Be = null;
      }
    }
    function gn(e, t) {
      var l = e.timeoutHandle;
      l !== -1 && (e.timeoutHandle = -1, qh(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Sc(), ut = e, Be = l = Cl(e.current, null), Xe = t, Pe = 0, $t = null, sa = false, hn = we(e, t), mc = false, mn = il = xc = ka = ua = mt = 0, Gt = ri = null, bc = false, (t & 8) !== 0 && (t |= t & 32);
      var a = e.entangledLanes;
      if (a !== 0) for (e = e.entanglements, a &= t; 0 < a; ) {
        var n = 31 - L(a), i = 1 << n;
        t |= e[n], a &= ~i;
      }
      return Ll = t, Yi(), l;
    }
    function Xf(e, t) {
      Ae = null, j.H = is, t === Zn || t === $i ? (t = no(), Pe = 3) : t === to ? (t = no(), Pe = 4) : Pe = t === uf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, $t = t, Be === null && (mt = 1, os(e, el(t, e.current)));
    }
    function Vf() {
      var e = j.H;
      return j.H = is, e === null ? is : e;
    }
    function Qf() {
      var e = j.A;
      return j.A = yh, e;
    }
    function jc() {
      mt = 4, sa || (Xe & 4194048) !== Xe && nl.current !== null || (hn = true), (ua & 134217727) === 0 && (ka & 134217727) === 0 || ut === null || oa(ut, Xe, il, false);
    }
    function wc(e, t, l) {
      var a = Fe;
      Fe |= 2;
      var n = Vf(), i = Qf();
      (ut !== e || Xe !== t) && (gs = null, gn(e, t)), t = false;
      var u = mt;
      e: do
        try {
          if (Pe !== 0 && Be !== null) {
            var c = Be, o = $t;
            switch (Pe) {
              case 8:
                Sc(), u = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                nl.current === null && (t = true);
                var y = Pe;
                if (Pe = 0, $t = null, yn(e, c, o, y), l && hn) {
                  u = 0;
                  break e;
                }
                break;
              default:
                y = Pe, Pe = 0, $t = null, yn(e, c, o, y);
            }
          }
          Sh(), u = mt;
          break;
        } catch (T) {
          Xf(e, T);
        }
      while (true);
      return t && e.shellSuspendCounter++, Ol = Ca = null, Fe = a, j.H = n, j.A = i, Be === null && (ut = null, Xe = 0, Yi()), u;
    }
    function Sh() {
      for (; Be !== null; ) Zf(Be);
    }
    function jh(e, t) {
      var l = Fe;
      Fe |= 2;
      var a = Vf(), n = Qf();
      ut !== e || Xe !== t ? (gs = null, bs = Rt() + 500, gn(e, t)) : hn = we(e, t);
      e: do
        try {
          if (Pe !== 0 && Be !== null) {
            t = Be;
            var i = $t;
            t: switch (Pe) {
              case 1:
                Pe = 0, $t = null, yn(e, t, i, 1);
                break;
              case 2:
              case 9:
                if (lo(i)) {
                  Pe = 0, $t = null, Kf(t);
                  break;
                }
                t = function() {
                  Pe !== 2 && Pe !== 9 || ut !== e || (Pe = 7), jl(e);
                }, i.then(t, t);
                break e;
              case 3:
                Pe = 7;
                break e;
              case 4:
                Pe = 5;
                break e;
              case 7:
                lo(i) ? (Pe = 0, $t = null, Kf(t)) : (Pe = 0, $t = null, yn(e, t, i, 7));
                break;
              case 5:
                var u = null;
                switch (Be.tag) {
                  case 26:
                    u = Be.memoizedState;
                  case 5:
                  case 27:
                    var c = Be;
                    if (!u || Td(u)) {
                      Pe = 0, $t = null;
                      var o = c.sibling;
                      if (o !== null) Be = o;
                      else {
                        var y = c.return;
                        y !== null ? (Be = y, ps(y)) : Be = null;
                      }
                      break t;
                    }
                }
                Pe = 0, $t = null, yn(e, t, i, 5);
                break;
              case 6:
                Pe = 0, $t = null, yn(e, t, i, 6);
                break;
              case 8:
                Sc(), mt = 6;
                break e;
              default:
                throw Error(d(462));
            }
          }
          wh();
          break;
        } catch (T) {
          Xf(e, T);
        }
      while (true);
      return Ol = Ca = null, j.H = a, j.A = n, Fe = l, Be !== null ? 0 : (ut = null, Xe = 0, Yi(), mt);
    }
    function wh() {
      for (; Be !== null && !La(); ) Zf(Be);
    }
    function Zf(e) {
      var t = pf(e.alternate, e, Ll);
      e.memoizedProps = e.pendingProps, t === null ? ps(e) : Be = t;
    }
    function Kf(e) {
      var t = e, l = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = hf(l, t, t.pendingProps, t.type, void 0, Xe);
          break;
        case 11:
          t = hf(l, t, t.pendingProps, t.type.render, t.ref, Xe);
          break;
        case 5:
          qu(t);
        default:
          Sf(l, t), t = Be = Zr(t, Ll), t = pf(l, t, Ll);
      }
      e.memoizedProps = e.pendingProps, t === null ? ps(e) : Be = t;
    }
    function yn(e, t, l, a) {
      Ol = Ca = null, qu(t), rn = null, ti = 0;
      var n = t.return;
      try {
        if (dh(e, n, t, l, Xe)) {
          mt = 1, os(e, el(l, e.current)), Be = null;
          return;
        }
      } catch (i) {
        if (n !== null) throw Be = n, i;
        mt = 1, os(e, el(l, e.current)), Be = null;
        return;
      }
      t.flags & 32768 ? ($e || a === 1 ? e = true : hn || (Xe & 536870912) !== 0 ? e = false : (sa = e = true, (a === 2 || a === 9 || a === 3 || a === 6) && (a = nl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Jf(t, e)) : ps(t);
    }
    function ps(e) {
      var t = e;
      do {
        if ((t.flags & 32768) !== 0) {
          Jf(t, sa);
          return;
        }
        e = t.return;
        var l = mh(t.alternate, t, Ll);
        if (l !== null) {
          Be = l;
          return;
        }
        if (t = t.sibling, t !== null) {
          Be = t;
          return;
        }
        Be = t = e;
      } while (t !== null);
      mt === 0 && (mt = 5);
    }
    function Jf(e, t) {
      do {
        var l = xh(e.alternate, e);
        if (l !== null) {
          l.flags &= 32767, Be = l;
          return;
        }
        if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
          Be = e;
          return;
        }
        Be = e = l;
      } while (e !== null);
      mt = 6, Be = null;
    }
    function $f(e, t, l, a, n, i, u, c, o) {
      e.cancelPendingCommit = null;
      do
        vs();
      while (_t !== 0);
      if ((Fe & 6) !== 0) throw Error(d(327));
      if (t !== null) {
        if (t === e.current) throw Error(d(177));
        if (i = t.lanes | t.childLanes, i |= hu, it(e, l, i, u, c, o), e === ut && (Be = ut = null, Xe = 0), xn = t, ra = e, bn = l, yc = i, pc = n, Hf = a, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Mh(Nl, function() {
          return ed(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
          a = j.T, j.T = null, n = X.p, X.p = 2, u = Fe, Fe |= 4;
          try {
            bh(e, t, l);
          } finally {
            Fe = u, X.p = n, j.T = a;
          }
        }
        _t = 1, Wf(), Ff(), Pf();
      }
    }
    function Wf() {
      if (_t === 1) {
        _t = 0;
        var e = ra, t = xn, l = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || l) {
          l = j.T, j.T = null;
          var a = X.p;
          X.p = 2;
          var n = Fe;
          Fe |= 4;
          try {
            Df(t, e);
            var i = Uc, u = kr(e.containerInfo), c = i.focusedElem, o = i.selectionRange;
            if (u !== c && c && c.ownerDocument && Ur(c.ownerDocument.documentElement, c)) {
              if (o !== null && cu(c)) {
                var y = o.start, T = o.end;
                if (T === void 0 && (T = y), "selectionStart" in c) c.selectionStart = y, c.selectionEnd = Math.min(T, c.value.length);
                else {
                  var A = c.ownerDocument || document, p = A && A.defaultView || window;
                  if (p.getSelection) {
                    var v = p.getSelection(), ve = c.textContent.length, me = Math.min(o.start, ve), nt = o.end === void 0 ? me : Math.min(o.end, ve);
                    !v.extend && me > nt && (u = nt, nt = me, me = u);
                    var h = Rr(c, me), f = Rr(c, nt);
                    if (h && f && (v.rangeCount !== 1 || v.anchorNode !== h.node || v.anchorOffset !== h.offset || v.focusNode !== f.node || v.focusOffset !== f.offset)) {
                      var g = A.createRange();
                      g.setStart(h.node, h.offset), v.removeAllRanges(), me > nt ? (v.addRange(g), v.extend(f.node, f.offset)) : (g.setEnd(f.node, f.offset), v.addRange(g));
                    }
                  }
                }
              }
              for (A = [], v = c; v = v.parentNode; ) v.nodeType === 1 && A.push({
                element: v,
                left: v.scrollLeft,
                top: v.scrollTop
              });
              for (typeof c.focus == "function" && c.focus(), c = 0; c < A.length; c++) {
                var C = A[c];
                C.element.scrollLeft = C.left, C.element.scrollTop = C.top;
              }
            }
            Ds = !!Rc, Uc = Rc = null;
          } finally {
            Fe = n, X.p = a, j.T = l;
          }
        }
        e.current = t, _t = 2;
      }
    }
    function Ff() {
      if (_t === 2) {
        _t = 0;
        var e = ra, t = xn, l = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || l) {
          l = j.T, j.T = null;
          var a = X.p;
          X.p = 2;
          var n = Fe;
          Fe |= 4;
          try {
            Tf(e, t.alternate, t);
          } finally {
            Fe = n, X.p = a, j.T = l;
          }
        }
        _t = 3;
      }
    }
    function Pf() {
      if (_t === 4 || _t === 3) {
        _t = 0, pa();
        var e = ra, t = xn, l = bn, a = Hf;
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? _t = 5 : (_t = 0, xn = ra = null, If(e, e.pendingLanes));
        var n = e.pendingLanes;
        if (n === 0 && (ca = null), Zl(l), t = t.stateNode, k && typeof k.onCommitFiberRoot == "function") try {
          k.onCommitFiberRoot(Q, t, void 0, (t.current.flags & 128) === 128);
        } catch {
        }
        if (a !== null) {
          t = j.T, n = X.p, X.p = 2, j.T = null;
          try {
            for (var i = e.onRecoverableError, u = 0; u < a.length; u++) {
              var c = a[u];
              i(c.value, {
                componentStack: c.stack
              });
            }
          } finally {
            j.T = t, X.p = n;
          }
        }
        (bn & 3) !== 0 && vs(), jl(e), n = e.pendingLanes, (l & 4194090) !== 0 && (n & 42) !== 0 ? e === vc ? oi++ : (oi = 0, vc = e) : oi = 0, fi(0);
      }
    }
    function If(e, t) {
      (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Vn(t)));
    }
    function vs(e) {
      return Wf(), Ff(), Pf(), ed();
    }
    function ed() {
      if (_t !== 5) return false;
      var e = ra, t = yc;
      yc = 0;
      var l = Zl(bn), a = j.T, n = X.p;
      try {
        X.p = 32 > l ? 32 : l, j.T = null, l = pc, pc = null;
        var i = ra, u = bn;
        if (_t = 0, xn = ra = null, bn = 0, (Fe & 6) !== 0) throw Error(d(331));
        var c = Fe;
        if (Fe |= 4, Bf(i.current), Rf(i, i.current, u, l), Fe = c, fi(0, false), k && typeof k.onPostCommitFiberRoot == "function") try {
          k.onPostCommitFiberRoot(Q, i);
        } catch {
        }
        return true;
      } finally {
        X.p = n, j.T = a, If(e, t);
      }
    }
    function td(e, t, l) {
      t = el(l, t), t = Pu(e.stateNode, t, 2), e = Il(e, t, 2), e !== null && (se(e, 2), jl(e));
    }
    function st(e, t, l) {
      if (e.tag === 3) td(e, e, l);
      else for (; t !== null; ) {
        if (t.tag === 3) {
          td(t, e, l);
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ca === null || !ca.has(a))) {
            e = el(l, e), l = nf(2), a = Il(t, l, 2), a !== null && (sf(l, a, t, e), se(a, 2), jl(a));
            break;
          }
        }
        t = t.return;
      }
    }
    function Nc(e, t, l) {
      var a = e.pingCache;
      if (a === null) {
        a = e.pingCache = new ph();
        var n = /* @__PURE__ */ new Set();
        a.set(t, n);
      } else n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
      n.has(l) || (mc = true, n.add(l), e = Nh.bind(null, e, t, l), t.then(e, e));
    }
    function Nh(e, t, l) {
      var a = e.pingCache;
      a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, ut === e && (Xe & l) === l && (mt === 4 || mt === 3 && (Xe & 62914560) === Xe && 300 > Rt() - gc ? (Fe & 2) === 0 && gn(e, 0) : xc |= l, mn === Xe && (mn = 0)), jl(e);
    }
    function ld(e, t) {
      t === 0 && (t = fe()), e = Pa(e, t), e !== null && (se(e, t), jl(e));
    }
    function Eh(e) {
      var t = e.memoizedState, l = 0;
      t !== null && (l = t.retryLane), ld(e, l);
    }
    function zh(e, t) {
      var l = 0;
      switch (e.tag) {
        case 13:
          var a = e.stateNode, n = e.memoizedState;
          n !== null && (l = n.retryLane);
          break;
        case 19:
          a = e.stateNode;
          break;
        case 22:
          a = e.stateNode._retryCache;
          break;
        default:
          throw Error(d(314));
      }
      a !== null && a.delete(t), ld(e, l);
    }
    function Mh(e, t) {
      return de(e, t);
    }
    var Ss = null, pn = null, Ec = false, js = false, zc = false, Ba = 0;
    function jl(e) {
      e !== pn && e.next === null && (pn === null ? Ss = pn = e : pn = pn.next = e), js = true, Ec || (Ec = true, _h());
    }
    function fi(e, t) {
      if (!zc && js) {
        zc = true;
        do
          for (var l = false, a = Ss; a !== null; ) {
            if (e !== 0) {
              var n = a.pendingLanes;
              if (n === 0) var i = 0;
              else {
                var u = a.suspendedLanes, c = a.pingedLanes;
                i = (1 << 31 - L(42 | e) + 1) - 1, i &= n & ~(u & ~c), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
              }
              i !== 0 && (l = true, sd(a, i));
            } else i = Xe, i = ie(a, a === ut ? i : 0, a.cancelPendingCommit !== null || a.timeoutHandle !== -1), (i & 3) === 0 || we(a, i) || (l = true, sd(a, i));
            a = a.next;
          }
        while (l);
        zc = false;
      }
    }
    function Th() {
      ad();
    }
    function ad() {
      js = Ec = false;
      var e = 0;
      Ba !== 0 && (Bh() && (e = Ba), Ba = 0);
      for (var t = Rt(), l = null, a = Ss; a !== null; ) {
        var n = a.next, i = nd(a, t);
        i === 0 ? (a.next = null, l === null ? Ss = n : l.next = n, n === null && (pn = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (js = true)), a = n;
      }
      fi(e);
    }
    function nd(e, t) {
      for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
        var u = 31 - L(i), c = 1 << u, o = n[u];
        o === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[u] = ge(c, t)) : o <= t && (e.expiredLanes |= c), i &= ~c;
      }
      if (t = ut, l = Xe, l = ie(e, e === t ? l : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), a = e.callbackNode, l === 0 || e === t && (Pe === 2 || Pe === 9) || e.cancelPendingCommit !== null) return a !== null && a !== null && ya(a), e.callbackNode = null, e.callbackPriority = 0;
      if ((l & 3) === 0 || we(e, l)) {
        if (t = l & -l, t === e.callbackPriority) return t;
        switch (a !== null && ya(a), Zl(l)) {
          case 2:
          case 8:
            l = Vl;
            break;
          case 32:
            l = Nl;
            break;
          case 268435456:
            l = Ql;
            break;
          default:
            l = Nl;
        }
        return a = id.bind(null, e), l = de(l, a), e.callbackPriority = t, e.callbackNode = l, t;
      }
      return a !== null && a !== null && ya(a), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function id(e, t) {
      if (_t !== 0 && _t !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
      var l = e.callbackNode;
      if (vs() && e.callbackNode !== l) return null;
      var a = Xe;
      return a = ie(e, e === ut ? a : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), a === 0 ? null : (Lf(e, a, t), nd(e, Rt()), e.callbackNode != null && e.callbackNode === l ? id.bind(null, e) : null);
    }
    function sd(e, t) {
      if (vs()) return null;
      Lf(e, t, true);
    }
    function _h() {
      Hh(function() {
        (Fe & 6) !== 0 ? de(Ut, Th) : ad();
      });
    }
    function Mc() {
      return Ba === 0 && (Ba = he()), Ba;
    }
    function ud(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Oi("" + e);
    }
    function cd(e, t) {
      var l = t.ownerDocument.createElement("input");
      return l.name = t.name, l.value = t.value, e.id && l.setAttribute("form", e.id), t.parentNode.insertBefore(l, t), e = new FormData(e), l.parentNode.removeChild(l), e;
    }
    function Ch(e, t, l, a, n) {
      if (t === "submit" && l && l.stateNode === n) {
        var i = ud((n[At] || null).action), u = a.submitter;
        u && (t = (t = u[At] || null) ? ud(t.formAction) : u.getAttribute("formAction"), t !== null && (i = t, u = null));
        var c = new Bi("action", "action", null, a, n);
        e.push({
          event: c,
          listeners: [
            {
              instance: null,
              listener: function() {
                if (a.defaultPrevented) {
                  if (Ba !== 0) {
                    var o = u ? cd(n, u) : new FormData(n);
                    Ku(l, {
                      pending: true,
                      data: o,
                      method: n.method,
                      action: i
                    }, null, o);
                  }
                } else typeof i == "function" && (c.preventDefault(), o = u ? cd(n, u) : new FormData(n), Ku(l, {
                  pending: true,
                  data: o,
                  method: n.method,
                  action: i
                }, i, o));
              },
              currentTarget: n
            }
          ]
        });
      }
    }
    for (var Tc = 0; Tc < du.length; Tc++) {
      var _c = du[Tc], Ah = _c.toLowerCase(), Dh = _c[0].toUpperCase() + _c.slice(1);
      fl(Ah, "on" + Dh);
    }
    fl(Hr, "onAnimationEnd"), fl(Yr, "onAnimationIteration"), fl(Lr, "onAnimationStart"), fl("dblclick", "onDoubleClick"), fl("focusin", "onFocus"), fl("focusout", "onBlur"), fl($0, "onTransitionRun"), fl(W0, "onTransitionStart"), fl(F0, "onTransitionCancel"), fl(Gr, "onTransitionEnd"), Tl("onMouseEnter", [
      "mouseout",
      "mouseover"
    ]), Tl("onMouseLeave", [
      "mouseout",
      "mouseover"
    ]), Tl("onPointerEnter", [
      "pointerout",
      "pointerover"
    ]), Tl("onPointerLeave", [
      "pointerout",
      "pointerover"
    ]), xl("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), xl("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), xl("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]), xl("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), xl("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), xl("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var di = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Oh = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(di));
    function rd(e, t) {
      t = (t & 4) !== 0;
      for (var l = 0; l < e.length; l++) {
        var a = e[l], n = a.event;
        a = a.listeners;
        e: {
          var i = void 0;
          if (t) for (var u = a.length - 1; 0 <= u; u--) {
            var c = a[u], o = c.instance, y = c.currentTarget;
            if (c = c.listener, o !== i && n.isPropagationStopped()) break e;
            i = c, n.currentTarget = y;
            try {
              i(n);
            } catch (T) {
              rs(T);
            }
            n.currentTarget = null, i = o;
          }
          else for (u = 0; u < a.length; u++) {
            if (c = a[u], o = c.instance, y = c.currentTarget, c = c.listener, o !== i && n.isPropagationStopped()) break e;
            i = c, n.currentTarget = y;
            try {
              i(n);
            } catch (T) {
              rs(T);
            }
            n.currentTarget = null, i = o;
          }
        }
      }
    }
    function qe(e, t) {
      var l = t[zn];
      l === void 0 && (l = t[zn] = /* @__PURE__ */ new Set());
      var a = e + "__bubble";
      l.has(a) || (od(t, e, 2, false), l.add(a));
    }
    function Cc(e, t, l) {
      var a = 0;
      t && (a |= 4), od(l, e, a, t);
    }
    var ws = "_reactListening" + Math.random().toString(36).slice(2);
    function Ac(e) {
      if (!e[ws]) {
        e[ws] = true, Ai.forEach(function(l) {
          l !== "selectionchange" && (Oh.has(l) || Cc(l, false, e), Cc(l, true, e));
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[ws] || (t[ws] = true, Cc("selectionchange", false, t));
      }
    }
    function od(e, t, l, a) {
      switch (Rd(t)) {
        case 2:
          var n = sm;
          break;
        case 8:
          n = um;
          break;
        default:
          n = Qc;
      }
      l = n.bind(null, t, l, e), n = void 0, !Is || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = true), a ? n !== void 0 ? e.addEventListener(t, l, {
        capture: true,
        passive: n
      }) : e.addEventListener(t, l, true) : n !== void 0 ? e.addEventListener(t, l, {
        passive: n
      }) : e.addEventListener(t, l, false);
    }
    function Dc(e, t, l, a, n) {
      var i = a;
      if ((t & 1) === 0 && (t & 2) === 0 && a !== null) e: for (; ; ) {
        if (a === null) return;
        var u = a.tag;
        if (u === 3 || u === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (u === 4) for (u = a.return; u !== null; ) {
            var o = u.tag;
            if ((o === 3 || o === 4) && u.stateNode.containerInfo === n) return;
            u = u.return;
          }
          for (; c !== null; ) {
            if (u = zl(c), u === null) return;
            if (o = u.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = i = u;
              continue e;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
      xr(function() {
        var y = i, T = Fs(l), A = [];
        e: {
          var p = Xr.get(e);
          if (p !== void 0) {
            var v = Bi, ve = e;
            switch (e) {
              case "keypress":
                if (Ui(l) === 0) break e;
              case "keydown":
              case "keyup":
                v = M0;
                break;
              case "focusin":
                ve = "focus", v = au;
                break;
              case "focusout":
                ve = "blur", v = au;
                break;
              case "beforeblur":
              case "afterblur":
                v = au;
                break;
              case "click":
                if (l.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                v = yr;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                v = x0;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                v = C0;
                break;
              case Hr:
              case Yr:
              case Lr:
                v = y0;
                break;
              case Gr:
                v = D0;
                break;
              case "scroll":
              case "scrollend":
                v = h0;
                break;
              case "wheel":
                v = R0;
                break;
              case "copy":
              case "cut":
              case "paste":
                v = v0;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                v = vr;
                break;
              case "toggle":
              case "beforetoggle":
                v = k0;
            }
            var me = (t & 4) !== 0, nt = !me && (e === "scroll" || e === "scrollend"), h = me ? p !== null ? p + "Capture" : null : p;
            me = [];
            for (var f = y, g; f !== null; ) {
              var C = f;
              if (g = C.stateNode, C = C.tag, C !== 5 && C !== 26 && C !== 27 || g === null || h === null || (C = An(f, h), C != null && me.push(hi(f, C, g))), nt) break;
              f = f.return;
            }
            0 < me.length && (p = new v(p, ve, null, l, T), A.push({
              event: p,
              listeners: me
            }));
          }
        }
        if ((t & 7) === 0) {
          e: {
            if (p = e === "mouseover" || e === "pointerover", v = e === "mouseout" || e === "pointerout", p && l !== Ws && (ve = l.relatedTarget || l.fromElement) && (zl(ve) || ve[Kl])) break e;
            if ((v || p) && (p = T.window === T ? T : (p = T.ownerDocument) ? p.defaultView || p.parentWindow : window, v ? (ve = l.relatedTarget || l.toElement, v = y, ve = ve ? zl(ve) : null, ve !== null && (nt = K(ve), me = ve.tag, ve !== nt || me !== 5 && me !== 27 && me !== 6) && (ve = null)) : (v = null, ve = y), v !== ve)) {
              if (me = yr, C = "onMouseLeave", h = "onMouseEnter", f = "mouse", (e === "pointerout" || e === "pointerover") && (me = vr, C = "onPointerLeave", h = "onPointerEnter", f = "pointer"), nt = v == null ? p : va(v), g = ve == null ? p : va(ve), p = new me(C, f + "leave", v, l, T), p.target = nt, p.relatedTarget = g, C = null, zl(T) === y && (me = new me(h, f + "enter", ve, l, T), me.target = g, me.relatedTarget = nt, C = me), nt = C, v && ve) t: {
                for (me = v, h = ve, f = 0, g = me; g; g = vn(g)) f++;
                for (g = 0, C = h; C; C = vn(C)) g++;
                for (; 0 < f - g; ) me = vn(me), f--;
                for (; 0 < g - f; ) h = vn(h), g--;
                for (; f--; ) {
                  if (me === h || h !== null && me === h.alternate) break t;
                  me = vn(me), h = vn(h);
                }
                me = null;
              }
              else me = null;
              v !== null && fd(A, p, v, me, false), ve !== null && nt !== null && fd(A, nt, ve, me, true);
            }
          }
          e: {
            if (p = y ? va(y) : window, v = p.nodeName && p.nodeName.toLowerCase(), v === "select" || v === "input" && p.type === "file") var le = Tr;
            else if (zr(p)) if (_r) le = Z0;
            else {
              le = V0;
              var Oe = X0;
            }
            else v = p.nodeName, !v || v.toLowerCase() !== "input" || p.type !== "checkbox" && p.type !== "radio" ? y && $s(y.elementType) && (le = Tr) : le = Q0;
            if (le && (le = le(e, y))) {
              Mr(A, le, l, T);
              break e;
            }
            Oe && Oe(e, p, y), e === "focusout" && y && p.type === "number" && y.memoizedProps.value != null && Js(p, "number", p.value);
          }
          switch (Oe = y ? va(y) : window, e) {
            case "focusin":
              (zr(Oe) || Oe.contentEditable === "true") && ($a = Oe, ru = y, Hn = null);
              break;
            case "focusout":
              Hn = ru = $a = null;
              break;
            case "mousedown":
              ou = true;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ou = false, Br(A, l, T);
              break;
            case "selectionchange":
              if (J0) break;
            case "keydown":
            case "keyup":
              Br(A, l, T);
          }
          var ue;
          if (iu) e: {
            switch (e) {
              case "compositionstart":
                var ye = "onCompositionStart";
                break e;
              case "compositionend":
                ye = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ye = "onCompositionUpdate";
                break e;
            }
            ye = void 0;
          }
          else Ja ? Nr(e, l) && (ye = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ye = "onCompositionStart");
          ye && (Sr && l.locale !== "ko" && (Ja || ye !== "onCompositionStart" ? ye === "onCompositionEnd" && Ja && (ue = br()) : ($l = T, eu = "value" in $l ? $l.value : $l.textContent, Ja = true)), Oe = Ns(y, ye), 0 < Oe.length && (ye = new pr(ye, e, null, l, T), A.push({
            event: ye,
            listeners: Oe
          }), ue ? ye.data = ue : (ue = Er(l), ue !== null && (ye.data = ue)))), (ue = q0 ? H0(e, l) : Y0(e, l)) && (ye = Ns(y, "onBeforeInput"), 0 < ye.length && (Oe = new pr("onBeforeInput", "beforeinput", null, l, T), A.push({
            event: Oe,
            listeners: ye
          }), Oe.data = ue)), Ch(A, e, y, l, T);
        }
        rd(A, t);
      });
    }
    function hi(e, t, l) {
      return {
        instance: e,
        listener: t,
        currentTarget: l
      };
    }
    function Ns(e, t) {
      for (var l = t + "Capture", a = []; e !== null; ) {
        var n = e, i = n.stateNode;
        if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = An(e, l), n != null && a.unshift(hi(e, n, i)), n = An(e, t), n != null && a.push(hi(e, n, i))), e.tag === 3) return a;
        e = e.return;
      }
      return [];
    }
    function vn(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function fd(e, t, l, a, n) {
      for (var i = t._reactName, u = []; l !== null && l !== a; ) {
        var c = l, o = c.alternate, y = c.stateNode;
        if (c = c.tag, o !== null && o === a) break;
        c !== 5 && c !== 26 && c !== 27 || y === null || (o = y, n ? (y = An(l, i), y != null && u.unshift(hi(l, y, o))) : n || (y = An(l, i), y != null && u.push(hi(l, y, o)))), l = l.return;
      }
      u.length !== 0 && e.push({
        event: t,
        listeners: u
      });
    }
    var Rh = /\r\n?/g, Uh = /\u0000|\uFFFD/g;
    function dd(e) {
      return (typeof e == "string" ? e : "" + e).replace(Rh, `
`).replace(Uh, "");
    }
    function hd(e, t) {
      return t = dd(t), dd(e) === t;
    }
    function Es() {
    }
    function at(e, t, l, a, n, i) {
      switch (l) {
        case "children":
          typeof a == "string" ? t === "body" || t === "textarea" && a === "" || Qa(e, a) : (typeof a == "number" || typeof a == "bigint") && t !== "body" && Qa(e, "" + a);
          break;
        case "className":
          _(e, "class", a);
          break;
        case "tabIndex":
          _(e, "tabindex", a);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          _(e, l, a);
          break;
        case "style":
          hr(e, a, i);
          break;
        case "data":
          if (t !== "object") {
            _(e, "data", a);
            break;
          }
        case "src":
        case "href":
          if (a === "" && (t !== "a" || l !== "href")) {
            e.removeAttribute(l);
            break;
          }
          if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
            e.removeAttribute(l);
            break;
          }
          a = Oi("" + a), e.setAttribute(l, a);
          break;
        case "action":
        case "formAction":
          if (typeof a == "function") {
            e.setAttribute(l, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
            break;
          } else typeof i == "function" && (l === "formAction" ? (t !== "input" && at(e, t, "name", n.name, n, null), at(e, t, "formEncType", n.formEncType, n, null), at(e, t, "formMethod", n.formMethod, n, null), at(e, t, "formTarget", n.formTarget, n, null)) : (at(e, t, "encType", n.encType, n, null), at(e, t, "method", n.method, n, null), at(e, t, "target", n.target, n, null)));
          if (a == null || typeof a == "symbol" || typeof a == "boolean") {
            e.removeAttribute(l);
            break;
          }
          a = Oi("" + a), e.setAttribute(l, a);
          break;
        case "onClick":
          a != null && (e.onclick = Es);
          break;
        case "onScroll":
          a != null && qe("scroll", e);
          break;
        case "onScrollEnd":
          a != null && qe("scrollend", e);
          break;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(d(61));
            if (l = a.__html, l != null) {
              if (n.children != null) throw Error(d(60));
              e.innerHTML = l;
            }
          }
          break;
        case "multiple":
          e.multiple = a && typeof a != "function" && typeof a != "symbol";
          break;
        case "muted":
          e.muted = a && typeof a != "function" && typeof a != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
            e.removeAttribute("xlink:href");
            break;
          }
          l = Oi("" + a), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "" + a) : e.removeAttribute(l);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
          break;
        case "capture":
        case "download":
          a === true ? e.setAttribute(l, "") : a !== false && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
          break;
        case "rowSpan":
        case "start":
          a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
          break;
        case "popover":
          qe("beforetoggle", e), qe("toggle", e), b(e, "popover", a);
          break;
        case "xlinkActuate":
          O(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
          break;
        case "xlinkArcrole":
          O(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
          break;
        case "xlinkRole":
          O(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
          break;
        case "xlinkShow":
          O(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
          break;
        case "xlinkTitle":
          O(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
          break;
        case "xlinkType":
          O(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
          break;
        case "xmlBase":
          O(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
          break;
        case "xmlLang":
          O(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
          break;
        case "xmlSpace":
          O(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
          break;
        case "is":
          b(e, "is", a);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = f0.get(l) || l, b(e, l, a));
      }
    }
    function Oc(e, t, l, a, n, i) {
      switch (l) {
        case "style":
          hr(e, a, i);
          break;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(d(61));
            if (l = a.__html, l != null) {
              if (n.children != null) throw Error(d(60));
              e.innerHTML = l;
            }
          }
          break;
        case "children":
          typeof a == "string" ? Qa(e, a) : (typeof a == "number" || typeof a == "bigint") && Qa(e, "" + a);
          break;
        case "onScroll":
          a != null && qe("scroll", e);
          break;
        case "onScrollEnd":
          a != null && qe("scrollend", e);
          break;
        case "onClick":
          a != null && (e.onclick = Es);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!_n.hasOwnProperty(l)) e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), t = l.slice(2, n ? l.length - 7 : void 0), i = e[At] || null, i = i != null ? i[l] : null, typeof i == "function" && e.removeEventListener(t, i, n), typeof a == "function")) {
              typeof i != "function" && i !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(t, a, n);
              break e;
            }
            l in e ? e[l] = a : a === true ? e.setAttribute(l, "") : b(e, l, a);
          }
      }
    }
    function Ct(e, t, l) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          qe("error", e), qe("load", e);
          var a = false, n = false, i;
          for (i in l) if (l.hasOwnProperty(i)) {
            var u = l[i];
            if (u != null) switch (i) {
              case "src":
                a = true;
                break;
              case "srcSet":
                n = true;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(d(137, t));
              default:
                at(e, t, i, u, l, null);
            }
          }
          n && at(e, t, "srcSet", l.srcSet, l, null), a && at(e, t, "src", l.src, l, null);
          return;
        case "input":
          qe("invalid", e);
          var c = i = u = n = null, o = null, y = null;
          for (a in l) if (l.hasOwnProperty(a)) {
            var T = l[a];
            if (T != null) switch (a) {
              case "name":
                n = T;
                break;
              case "type":
                u = T;
                break;
              case "checked":
                o = T;
                break;
              case "defaultChecked":
                y = T;
                break;
              case "value":
                i = T;
                break;
              case "defaultValue":
                c = T;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null) throw Error(d(137, t));
                break;
              default:
                at(e, t, a, T, l, null);
            }
          }
          rr(e, i, c, o, y, u, n, false), Sa(e);
          return;
        case "select":
          qe("invalid", e), a = u = i = null;
          for (n in l) if (l.hasOwnProperty(n) && (c = l[n], c != null)) switch (n) {
            case "value":
              i = c;
              break;
            case "defaultValue":
              u = c;
              break;
            case "multiple":
              a = c;
            default:
              at(e, t, n, c, l, null);
          }
          t = i, l = u, e.multiple = !!a, t != null ? Va(e, !!a, t, false) : l != null && Va(e, !!a, l, true);
          return;
        case "textarea":
          qe("invalid", e), i = n = a = null;
          for (u in l) if (l.hasOwnProperty(u) && (c = l[u], c != null)) switch (u) {
            case "value":
              a = c;
              break;
            case "defaultValue":
              n = c;
              break;
            case "children":
              i = c;
              break;
            case "dangerouslySetInnerHTML":
              if (c != null) throw Error(d(91));
              break;
            default:
              at(e, t, u, c, l, null);
          }
          fr(e, a, n, i), Sa(e);
          return;
        case "option":
          for (o in l) if (l.hasOwnProperty(o) && (a = l[o], a != null)) switch (o) {
            case "selected":
              e.selected = a && typeof a != "function" && typeof a != "symbol";
              break;
            default:
              at(e, t, o, a, l, null);
          }
          return;
        case "dialog":
          qe("beforetoggle", e), qe("toggle", e), qe("cancel", e), qe("close", e);
          break;
        case "iframe":
        case "object":
          qe("load", e);
          break;
        case "video":
        case "audio":
          for (a = 0; a < di.length; a++) qe(di[a], e);
          break;
        case "image":
          qe("error", e), qe("load", e);
          break;
        case "details":
          qe("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          qe("error", e), qe("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (y in l) if (l.hasOwnProperty(y) && (a = l[y], a != null)) switch (y) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(d(137, t));
            default:
              at(e, t, y, a, l, null);
          }
          return;
        default:
          if ($s(t)) {
            for (T in l) l.hasOwnProperty(T) && (a = l[T], a !== void 0 && Oc(e, t, T, a, l, void 0));
            return;
          }
      }
      for (c in l) l.hasOwnProperty(c) && (a = l[c], a != null && at(e, t, c, a, l, null));
    }
    function kh(e, t, l, a) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var n = null, i = null, u = null, c = null, o = null, y = null, T = null;
          for (v in l) {
            var A = l[v];
            if (l.hasOwnProperty(v) && A != null) switch (v) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = A;
              default:
                a.hasOwnProperty(v) || at(e, t, v, null, a, A);
            }
          }
          for (var p in a) {
            var v = a[p];
            if (A = l[p], a.hasOwnProperty(p) && (v != null || A != null)) switch (p) {
              case "type":
                i = v;
                break;
              case "name":
                n = v;
                break;
              case "checked":
                y = v;
                break;
              case "defaultChecked":
                T = v;
                break;
              case "value":
                u = v;
                break;
              case "defaultValue":
                c = v;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(d(137, t));
                break;
              default:
                v !== A && at(e, t, p, v, a, A);
            }
          }
          Ks(e, u, c, o, y, T, i, n);
          return;
        case "select":
          v = u = c = p = null;
          for (i in l) if (o = l[i], l.hasOwnProperty(i) && o != null) switch (i) {
            case "value":
              break;
            case "multiple":
              v = o;
            default:
              a.hasOwnProperty(i) || at(e, t, i, null, a, o);
          }
          for (n in a) if (i = a[n], o = l[n], a.hasOwnProperty(n) && (i != null || o != null)) switch (n) {
            case "value":
              p = i;
              break;
            case "defaultValue":
              c = i;
              break;
            case "multiple":
              u = i;
            default:
              i !== o && at(e, t, n, i, a, o);
          }
          t = c, l = u, a = v, p != null ? Va(e, !!l, p, false) : !!a != !!l && (t != null ? Va(e, !!l, t, true) : Va(e, !!l, l ? [] : "", false));
          return;
        case "textarea":
          v = p = null;
          for (c in l) if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c)) switch (c) {
            case "value":
              break;
            case "children":
              break;
            default:
              at(e, t, c, null, a, n);
          }
          for (u in a) if (n = a[u], i = l[u], a.hasOwnProperty(u) && (n != null || i != null)) switch (u) {
            case "value":
              p = n;
              break;
            case "defaultValue":
              v = n;
              break;
            case "children":
              break;
            case "dangerouslySetInnerHTML":
              if (n != null) throw Error(d(91));
              break;
            default:
              n !== i && at(e, t, u, n, a, i);
          }
          or(e, p, v);
          return;
        case "option":
          for (var ve in l) if (p = l[ve], l.hasOwnProperty(ve) && p != null && !a.hasOwnProperty(ve)) switch (ve) {
            case "selected":
              e.selected = false;
              break;
            default:
              at(e, t, ve, null, a, p);
          }
          for (o in a) if (p = a[o], v = l[o], a.hasOwnProperty(o) && p !== v && (p != null || v != null)) switch (o) {
            case "selected":
              e.selected = p && typeof p != "function" && typeof p != "symbol";
              break;
            default:
              at(e, t, o, p, a, v);
          }
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var me in l) p = l[me], l.hasOwnProperty(me) && p != null && !a.hasOwnProperty(me) && at(e, t, me, null, a, p);
          for (y in a) if (p = a[y], v = l[y], a.hasOwnProperty(y) && p !== v && (p != null || v != null)) switch (y) {
            case "children":
            case "dangerouslySetInnerHTML":
              if (p != null) throw Error(d(137, t));
              break;
            default:
              at(e, t, y, p, a, v);
          }
          return;
        default:
          if ($s(t)) {
            for (var nt in l) p = l[nt], l.hasOwnProperty(nt) && p !== void 0 && !a.hasOwnProperty(nt) && Oc(e, t, nt, void 0, a, p);
            for (T in a) p = a[T], v = l[T], !a.hasOwnProperty(T) || p === v || p === void 0 && v === void 0 || Oc(e, t, T, p, a, v);
            return;
          }
      }
      for (var h in l) p = l[h], l.hasOwnProperty(h) && p != null && !a.hasOwnProperty(h) && at(e, t, h, null, a, p);
      for (A in a) p = a[A], v = l[A], !a.hasOwnProperty(A) || p === v || p == null && v == null || at(e, t, A, p, a, v);
    }
    var Rc = null, Uc = null;
    function zs(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function md(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function xd(e, t) {
      if (e === 0) switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
      return e === 1 && t === "foreignObject" ? 0 : e;
    }
    function kc(e, t) {
      return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    var Bc = null;
    function Bh() {
      var e = window.event;
      return e && e.type === "popstate" ? e === Bc ? false : (Bc = e, true) : (Bc = null, false);
    }
    var bd = typeof setTimeout == "function" ? setTimeout : void 0, qh = typeof clearTimeout == "function" ? clearTimeout : void 0, gd = typeof Promise == "function" ? Promise : void 0, Hh = typeof queueMicrotask == "function" ? queueMicrotask : typeof gd < "u" ? function(e) {
      return gd.resolve(null).then(e).catch(Yh);
    } : bd;
    function Yh(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function fa(e) {
      return e === "head";
    }
    function yd(e, t) {
      var l = t, a = 0, n = 0;
      do {
        var i = l.nextSibling;
        if (e.removeChild(l), i && i.nodeType === 8) if (l = i.data, l === "/$") {
          if (0 < a && 8 > a) {
            l = a;
            var u = e.ownerDocument;
            if (l & 1 && mi(u.documentElement), l & 2 && mi(u.body), l & 4) for (l = u.head, mi(l), u = l.firstChild; u; ) {
              var c = u.nextSibling, o = u.nodeName;
              u[El] || o === "SCRIPT" || o === "STYLE" || o === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = c;
            }
          }
          if (n === 0) {
            e.removeChild(i), ji(t);
            return;
          }
          n--;
        } else l === "$" || l === "$?" || l === "$!" ? n++ : a = l.charCodeAt(0) - 48;
        else a = 0;
        l = i;
      } while (l);
      ji(t);
    }
    function qc(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var l = t;
        switch (t = t.nextSibling, l.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            qc(l), Tn(l);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (l.rel.toLowerCase() === "stylesheet") continue;
        }
        e.removeChild(l);
      }
    }
    function Lh(e, t, l, a) {
      for (; e.nodeType === 1; ) {
        var n = l;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
        } else if (a) {
          if (!e[El]) switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence")) break;
              if (i !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title)) break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
              return e;
            default:
              return e;
          }
        } else if (t === "input" && e.type === "hidden") {
          var i = n.name == null ? null : "" + n.name;
          if (n.type === "hidden" && e.getAttribute("name") === i) return e;
        } else return e;
        if (e = hl(e.nextSibling), e === null) break;
      }
      return null;
    }
    function Gh(e, t, l) {
      if (t === "") return null;
      for (; e.nodeType !== 3; ) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = hl(e.nextSibling), e === null)) return null;
      return e;
    }
    function Hc(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState === "complete";
    }
    function Xh(e, t) {
      var l = e.ownerDocument;
      if (e.data !== "$?" || l.readyState === "complete") t();
      else {
        var a = function() {
          t(), l.removeEventListener("DOMContentLoaded", a);
        };
        l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
      }
    }
    function hl(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "F!" || t === "F") break;
          if (t === "/$") return null;
        }
      }
      return e;
    }
    var Yc = null;
    function pd(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var l = e.data;
          if (l === "$" || l === "$!" || l === "$?") {
            if (t === 0) return e;
            t--;
          } else l === "/$" && t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function vd(e, t, l) {
      switch (t = zs(l), e) {
        case "html":
          if (e = t.documentElement, !e) throw Error(d(452));
          return e;
        case "head":
          if (e = t.head, !e) throw Error(d(453));
          return e;
        case "body":
          if (e = t.body, !e) throw Error(d(454));
          return e;
        default:
          throw Error(d(451));
      }
    }
    function mi(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      Tn(e);
    }
    var sl = /* @__PURE__ */ new Map(), Sd = /* @__PURE__ */ new Set();
    function Ms(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var Gl = X.d;
    X.d = {
      f: Vh,
      r: Qh,
      D: Zh,
      C: Kh,
      L: Jh,
      m: $h,
      X: Fh,
      S: Wh,
      M: Ph
    };
    function Vh() {
      var e = Gl.f(), t = ys();
      return e || t;
    }
    function Qh(e) {
      var t = Ml(e);
      t !== null && t.tag === 5 && t.type === "form" ? Yo(t) : Gl.r(e);
    }
    var Sn = typeof document > "u" ? null : document;
    function jd(e, t, l) {
      var a = Sn;
      if (a && typeof t == "string" && t) {
        var n = It(t);
        n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Sd.has(n) || (Sd.add(n), e = {
          rel: e,
          crossOrigin: l,
          href: t
        }, a.querySelector(n) === null && (t = a.createElement("link"), Ct(t, "link", e), De(t), a.head.appendChild(t)));
      }
    }
    function Zh(e) {
      Gl.D(e), jd("dns-prefetch", e, null);
    }
    function Kh(e, t) {
      Gl.C(e, t), jd("preconnect", e, t);
    }
    function Jh(e, t, l) {
      Gl.L(e, t, l);
      var a = Sn;
      if (a && e && t) {
        var n = 'link[rel="preload"][as="' + It(t) + '"]';
        t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + It(l.imageSrcSet) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + It(l.imageSizes) + '"]')) : n += '[href="' + It(e) + '"]';
        var i = n;
        switch (t) {
          case "style":
            i = jn(e);
            break;
          case "script":
            i = wn(e);
        }
        sl.has(i) || (e = J({
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        }, l), sl.set(i, e), a.querySelector(n) !== null || t === "style" && a.querySelector(xi(i)) || t === "script" && a.querySelector(bi(i)) || (t = a.createElement("link"), Ct(t, "link", e), De(t), a.head.appendChild(t)));
      }
    }
    function $h(e, t) {
      Gl.m(e, t);
      var l = Sn;
      if (l && e) {
        var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + It(a) + '"][href="' + It(e) + '"]', i = n;
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            i = wn(e);
        }
        if (!sl.has(i) && (e = J({
          rel: "modulepreload",
          href: e
        }, t), sl.set(i, e), l.querySelector(n) === null)) {
          switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (l.querySelector(bi(i))) return;
          }
          a = l.createElement("link"), Ct(a, "link", e), De(a), l.head.appendChild(a);
        }
      }
    }
    function Wh(e, t, l) {
      Gl.S(e, t, l);
      var a = Sn;
      if (a && e) {
        var n = Jl(a).hoistableStyles, i = jn(e);
        t = t || "default";
        var u = n.get(i);
        if (!u) {
          var c = {
            loading: 0,
            preload: null
          };
          if (u = a.querySelector(xi(i))) c.loading = 5;
          else {
            e = J({
              rel: "stylesheet",
              href: e,
              "data-precedence": t
            }, l), (l = sl.get(i)) && Lc(e, l);
            var o = u = a.createElement("link");
            De(o), Ct(o, "link", e), o._p = new Promise(function(y, T) {
              o.onload = y, o.onerror = T;
            }), o.addEventListener("load", function() {
              c.loading |= 1;
            }), o.addEventListener("error", function() {
              c.loading |= 2;
            }), c.loading |= 4, Ts(u, t, a);
          }
          u = {
            type: "stylesheet",
            instance: u,
            count: 1,
            state: c
          }, n.set(i, u);
        }
      }
    }
    function Fh(e, t) {
      Gl.X(e, t);
      var l = Sn;
      if (l && e) {
        var a = Jl(l).hoistableScripts, n = wn(e), i = a.get(n);
        i || (i = l.querySelector(bi(n)), i || (e = J({
          src: e,
          async: true
        }, t), (t = sl.get(n)) && Gc(e, t), i = l.createElement("script"), De(i), Ct(i, "link", e), l.head.appendChild(i)), i = {
          type: "script",
          instance: i,
          count: 1,
          state: null
        }, a.set(n, i));
      }
    }
    function Ph(e, t) {
      Gl.M(e, t);
      var l = Sn;
      if (l && e) {
        var a = Jl(l).hoistableScripts, n = wn(e), i = a.get(n);
        i || (i = l.querySelector(bi(n)), i || (e = J({
          src: e,
          async: true,
          type: "module"
        }, t), (t = sl.get(n)) && Gc(e, t), i = l.createElement("script"), De(i), Ct(i, "link", e), l.head.appendChild(i)), i = {
          type: "script",
          instance: i,
          count: 1,
          state: null
        }, a.set(n, i));
      }
    }
    function wd(e, t, l, a) {
      var n = (n = be.current) ? Ms(n) : null;
      if (!n) throw Error(d(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof l.precedence == "string" && typeof l.href == "string" ? (t = jn(l.href), l = Jl(n).hoistableStyles, a = l.get(t), a || (a = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, l.set(t, a)), a) : {
            type: "void",
            instance: null,
            count: 0,
            state: null
          };
        case "link":
          if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
            e = jn(l.href);
            var i = Jl(n).hoistableStyles, u = i.get(e);
            if (u || (n = n.ownerDocument || n, u = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: {
                loading: 0,
                preload: null
              }
            }, i.set(e, u), (i = n.querySelector(xi(e))) && !i._p && (u.instance = i, u.state.loading = 5), sl.has(e) || (l = {
              rel: "preload",
              as: "style",
              href: l.href,
              crossOrigin: l.crossOrigin,
              integrity: l.integrity,
              media: l.media,
              hrefLang: l.hrefLang,
              referrerPolicy: l.referrerPolicy
            }, sl.set(e, l), i || Ih(n, e, l, u.state))), t && a === null) throw Error(d(528, ""));
            return u;
          }
          if (t && a !== null) throw Error(d(529, ""));
          return null;
        case "script":
          return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = wn(l), l = Jl(n).hoistableScripts, a = l.get(t), a || (a = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, l.set(t, a)), a) : {
            type: "void",
            instance: null,
            count: 0,
            state: null
          };
        default:
          throw Error(d(444, e));
      }
    }
    function jn(e) {
      return 'href="' + It(e) + '"';
    }
    function xi(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function Nd(e) {
      return J({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function Ih(e, t, l, a) {
      e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? a.loading = 1 : (t = e.createElement("link"), a.preload = t, t.addEventListener("load", function() {
        return a.loading |= 1;
      }), t.addEventListener("error", function() {
        return a.loading |= 2;
      }), Ct(t, "link", l), De(t), e.head.appendChild(t));
    }
    function wn(e) {
      return '[src="' + It(e) + '"]';
    }
    function bi(e) {
      return "script[async]" + e;
    }
    function Ed(e, t, l) {
      if (t.count++, t.instance === null) switch (t.type) {
        case "style":
          var a = e.querySelector('style[data-href~="' + It(l.href) + '"]');
          if (a) return t.instance = a, De(a), a;
          var n = J({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement("style"), De(a), Ct(a, "style", n), Ts(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = jn(l.href);
          var i = e.querySelector(xi(n));
          if (i) return t.state.loading |= 4, t.instance = i, De(i), i;
          a = Nd(l), (n = sl.get(n)) && Lc(a, n), i = (e.ownerDocument || e).createElement("link"), De(i);
          var u = i;
          return u._p = new Promise(function(c, o) {
            u.onload = c, u.onerror = o;
          }), Ct(i, "link", a), t.state.loading |= 4, Ts(i, l.precedence, e), t.instance = i;
        case "script":
          return i = wn(l.src), (n = e.querySelector(bi(i))) ? (t.instance = n, De(n), n) : (a = l, (n = sl.get(i)) && (a = J({}, l), Gc(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), De(n), Ct(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(d(443, t.type));
      }
      else t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Ts(a, l.precedence, e));
      return t.instance;
    }
    function Ts(e, t, l) {
      for (var a = l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), n = a.length ? a[a.length - 1] : null, i = n, u = 0; u < a.length; u++) {
        var c = a[u];
        if (c.dataset.precedence === t) i = c;
        else if (i !== n) break;
      }
      i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
    }
    function Lc(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
    }
    function Gc(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
    }
    var _s = null;
    function zd(e, t, l) {
      if (_s === null) {
        var a = /* @__PURE__ */ new Map(), n = _s = /* @__PURE__ */ new Map();
        n.set(l, a);
      } else n = _s, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
      if (a.has(e)) return a;
      for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
        var i = l[n];
        if (!(i[El] || i[bt] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
          var u = i.getAttribute(t) || "";
          u = e + u;
          var c = a.get(u);
          c ? c.push(i) : a.set(u, [
            i
          ]);
        }
      }
      return a;
    }
    function Md(e, t, l) {
      e = e.ownerDocument || e, e.head.insertBefore(l, t === "title" ? e.querySelector("head > title") : null);
    }
    function em(e, t, l) {
      if (l === 1 || t.itemProp != null) return false;
      switch (e) {
        case "meta":
        case "title":
          return true;
        case "style":
          if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
          return true;
        case "link":
          if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
          switch (t.rel) {
            case "stylesheet":
              return e = t.disabled, typeof t.precedence == "string" && e == null;
            default:
              return true;
          }
        case "script":
          if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return true;
      }
      return false;
    }
    function Td(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    var gi = null;
    function tm() {
    }
    function lm(e, t, l) {
      if (gi === null) throw Error(d(475));
      var a = gi;
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== false) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var n = jn(l.href), i = e.querySelector(xi(n));
          if (i) {
            e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (a.count++, a = Cs.bind(a), e.then(a, a)), t.state.loading |= 4, t.instance = i, De(i);
            return;
          }
          i = e.ownerDocument || e, l = Nd(l), (n = sl.get(n)) && Lc(l, n), i = i.createElement("link"), De(i);
          var u = i;
          u._p = new Promise(function(c, o) {
            u.onload = c, u.onerror = o;
          }), Ct(i, "link", l), t.instance = i;
        }
        a.stylesheets === null && (a.stylesheets = /* @__PURE__ */ new Map()), a.stylesheets.set(t, e), (e = t.state.preload) && (t.state.loading & 3) === 0 && (a.count++, t = Cs.bind(a), e.addEventListener("load", t), e.addEventListener("error", t));
      }
    }
    function am() {
      if (gi === null) throw Error(d(475));
      var e = gi;
      return e.stylesheets && e.count === 0 && Xc(e, e.stylesheets), 0 < e.count ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && Xc(e, e.stylesheets), e.unsuspend) {
            var a = e.unsuspend;
            e.unsuspend = null, a();
          }
        }, 6e4);
        return e.unsuspend = t, function() {
          e.unsuspend = null, clearTimeout(l);
        };
      } : null;
    }
    function Cs() {
      if (this.count--, this.count === 0) {
        if (this.stylesheets) Xc(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    var As = null;
    function Xc(e, t) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, As = /* @__PURE__ */ new Map(), t.forEach(nm, e), As = null, Cs.call(e));
    }
    function nm(e, t) {
      if (!(t.state.loading & 4)) {
        var l = As.get(e);
        if (l) var a = l.get(null);
        else {
          l = /* @__PURE__ */ new Map(), As.set(e, l);
          for (var n = e.querySelectorAll("link[data-precedence],style[data-precedence]"), i = 0; i < n.length; i++) {
            var u = n[i];
            (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") && (l.set(u.dataset.precedence, u), a = u);
          }
          a && l.set(null, a);
        }
        n = t.instance, u = n.getAttribute("data-precedence"), i = l.get(u) || a, i === a && l.set(null, n), l.set(u, n), this.count++, a = Cs.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
      }
    }
    var yi = {
      $$typeof: pe,
      Provider: null,
      Consumer: null,
      _currentValue: ae,
      _currentValue2: ae,
      _threadCount: 0
    };
    function im(e, t, l, a, n, i, u, c) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = te(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = te(0), this.hiddenUpdates = te(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = u, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function _d(e, t, l, a, n, i, u, c, o, y, T, A) {
      return e = new im(e, t, l, u, c, o, y, A), t = 1, i === true && (t |= 24), i = Zt(3, null, null, t), e.current = i, i.stateNode = e, t = Nu(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
        element: a,
        isDehydrated: l,
        cache: t
      }, Tu(i), e;
    }
    function Cd(e) {
      return e ? (e = Ia, e) : Ia;
    }
    function Ad(e, t, l, a, n, i) {
      n = Cd(n), a.context === null ? a.context = n : a.pendingContext = n, a = Pl(t), a.payload = {
        element: l
      }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Il(e, a, t), l !== null && (Ft(l, e, t), Jn(l, e, t));
    }
    function Dd(e, t) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var l = e.retryLane;
        e.retryLane = l !== 0 && l < t ? l : t;
      }
    }
    function Vc(e, t) {
      Dd(e, t), (e = e.alternate) && Dd(e, t);
    }
    function Od(e) {
      if (e.tag === 13) {
        var t = Pa(e, 67108864);
        t !== null && Ft(t, e, 67108864), Vc(e, 67108864);
      }
    }
    var Ds = true;
    function sm(e, t, l, a) {
      var n = j.T;
      j.T = null;
      var i = X.p;
      try {
        X.p = 2, Qc(e, t, l, a);
      } finally {
        X.p = i, j.T = n;
      }
    }
    function um(e, t, l, a) {
      var n = j.T;
      j.T = null;
      var i = X.p;
      try {
        X.p = 8, Qc(e, t, l, a);
      } finally {
        X.p = i, j.T = n;
      }
    }
    function Qc(e, t, l, a) {
      if (Ds) {
        var n = Zc(a);
        if (n === null) Dc(e, t, a, Os, l), Ud(e, a);
        else if (rm(n, e, t, l, a)) a.stopPropagation();
        else if (Ud(e, a), t & 4 && -1 < cm.indexOf(e)) {
          for (; n !== null; ) {
            var i = Ml(n);
            if (i !== null) switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var u = oe(i.pendingLanes);
                  if (u !== 0) {
                    var c = i;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; u; ) {
                      var o = 1 << 31 - L(u);
                      c.entanglements[1] |= o, u &= ~o;
                    }
                    jl(i), (Fe & 6) === 0 && (bs = Rt() + 500, fi(0));
                  }
                }
                break;
              case 13:
                c = Pa(i, 2), c !== null && Ft(c, i, 2), ys(), Vc(i, 2);
            }
            if (i = Zc(a), i === null && Dc(e, t, a, Os, l), i === n) break;
            n = i;
          }
          n !== null && a.stopPropagation();
        } else Dc(e, t, a, null, l);
      }
    }
    function Zc(e) {
      return e = Fs(e), Kc(e);
    }
    var Os = null;
    function Kc(e) {
      if (Os = null, e = zl(e), e !== null) {
        var t = K(e);
        if (t === null) e = null;
        else {
          var l = t.tag;
          if (l === 13) {
            if (e = ce(t), e !== null) return e;
            e = null;
          } else if (l === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return Os = e, null;
    }
    function Rd(e) {
      switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (rl()) {
            case Ut:
              return 2;
            case Vl:
              return 8;
            case Nl:
            case ct:
              return 32;
            case Ql:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Jc = false, da = null, ha = null, ma = null, pi = /* @__PURE__ */ new Map(), vi = /* @__PURE__ */ new Map(), xa = [], cm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function Ud(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          da = null;
          break;
        case "dragenter":
        case "dragleave":
          ha = null;
          break;
        case "mouseover":
        case "mouseout":
          ma = null;
          break;
        case "pointerover":
        case "pointerout":
          pi.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          vi.delete(t.pointerId);
      }
    }
    function Si(e, t, l, a, n, i) {
      return e === null || e.nativeEvent !== i ? (e = {
        blockedOn: t,
        domEventName: l,
        eventSystemFlags: a,
        nativeEvent: i,
        targetContainers: [
          n
        ]
      }, t !== null && (t = Ml(t), t !== null && Od(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
    }
    function rm(e, t, l, a, n) {
      switch (t) {
        case "focusin":
          return da = Si(da, e, t, l, a, n), true;
        case "dragenter":
          return ha = Si(ha, e, t, l, a, n), true;
        case "mouseover":
          return ma = Si(ma, e, t, l, a, n), true;
        case "pointerover":
          var i = n.pointerId;
          return pi.set(i, Si(pi.get(i) || null, e, t, l, a, n)), true;
        case "gotpointercapture":
          return i = n.pointerId, vi.set(i, Si(vi.get(i) || null, e, t, l, a, n)), true;
      }
      return false;
    }
    function kd(e) {
      var t = zl(e.target);
      if (t !== null) {
        var l = K(t);
        if (l !== null) {
          if (t = l.tag, t === 13) {
            if (t = ce(l), t !== null) {
              e.blockedOn = t, _i(e.priority, function() {
                if (l.tag === 13) {
                  var a = Wt();
                  a = Pt(a);
                  var n = Pa(l, a);
                  n !== null && Ft(n, l, a), Vc(l, a);
                }
              });
              return;
            }
          } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
            e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Rs(e) {
      if (e.blockedOn !== null) return false;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var l = Zc(e.nativeEvent);
        if (l === null) {
          l = e.nativeEvent;
          var a = new l.constructor(l.type, l);
          Ws = a, l.target.dispatchEvent(a), Ws = null;
        } else return t = Ml(l), t !== null && Od(t), e.blockedOn = l, false;
        t.shift();
      }
      return true;
    }
    function Bd(e, t, l) {
      Rs(e) && l.delete(t);
    }
    function om() {
      Jc = false, da !== null && Rs(da) && (da = null), ha !== null && Rs(ha) && (ha = null), ma !== null && Rs(ma) && (ma = null), pi.forEach(Bd), vi.forEach(Bd);
    }
    function Us(e, t) {
      e.blockedOn === t && (e.blockedOn = null, Jc || (Jc = true, S.unstable_scheduleCallback(S.unstable_NormalPriority, om)));
    }
    var ks = null;
    function qd(e) {
      ks !== e && (ks = e, S.unstable_scheduleCallback(S.unstable_NormalPriority, function() {
        ks === e && (ks = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Kc(a || l) === null) continue;
            break;
          }
          var i = Ml(l);
          i !== null && (e.splice(t, 3), t -= 3, Ku(i, {
            pending: true,
            data: n,
            method: l.method,
            action: a
          }, a, n));
        }
      }));
    }
    function ji(e) {
      function t(o) {
        return Us(o, e);
      }
      da !== null && Us(da, e), ha !== null && Us(ha, e), ma !== null && Us(ma, e), pi.forEach(t), vi.forEach(t);
      for (var l = 0; l < xa.length; l++) {
        var a = xa[l];
        a.blockedOn === e && (a.blockedOn = null);
      }
      for (; 0 < xa.length && (l = xa[0], l.blockedOn === null); ) kd(l), l.blockedOn === null && xa.shift();
      if (l = (e.ownerDocument || e).$$reactFormReplay, l != null) for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], u = n[At] || null;
        if (typeof i == "function") u || qd(l);
        else if (u) {
          var c = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, u = i[At] || null) c = u.formAction;
            else if (Kc(n) !== null) continue;
          } else c = u.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), qd(l);
        }
      }
    }
    function $c(e) {
      this._internalRoot = e;
    }
    Bs.prototype.render = $c.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null) throw Error(d(409));
      var l = t.current, a = Wt();
      Ad(l, a, e, t, null, null);
    }, Bs.prototype.unmount = $c.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        Ad(e.current, 2, null, e, null, null), ys(), t[Kl] = null;
      }
    };
    function Bs(e) {
      this._internalRoot = e;
    }
    Bs.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var t = Ti();
        e = {
          blockedOn: null,
          target: e,
          priority: t
        };
        for (var l = 0; l < xa.length && t !== 0 && t < xa[l].priority; l++) ;
        xa.splice(l, 0, e), l === 0 && kd(e);
      }
    };
    var Hd = M.version;
    if (Hd !== "19.1.0") throw Error(d(527, Hd, "19.1.0"));
    X.findDOMNode = function(e) {
      var t = e._reactInternals;
      if (t === void 0) throw typeof e.render == "function" ? Error(d(188)) : (e = Object.keys(e).join(","), Error(d(268, e)));
      return e = U(t), e = e !== null ? N(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var fm = {
      bundleType: 0,
      version: "19.1.0",
      rendererPackageName: "react-dom",
      currentDispatcherRef: j,
      reconcilerVersion: "19.1.0"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
      var qs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!qs.isDisabled && qs.supportsFiber) try {
        Q = qs.inject(fm), k = qs;
      } catch {
      }
    }
    return Ni.createRoot = function(e, t) {
      if (!W(e)) throw Error(d(299));
      var l = false, a = "", n = ef, i = tf, u = lf, c = null;
      return t != null && (t.unstable_strictMode === true && (l = true), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (u = t.onRecoverableError), t.unstable_transitionCallbacks !== void 0 && (c = t.unstable_transitionCallbacks)), t = _d(e, 1, false, null, null, l, a, n, i, u, c, null), e[Kl] = t.current, Ac(e), new $c(t);
    }, Ni.hydrateRoot = function(e, t, l) {
      if (!W(e)) throw Error(d(299));
      var a = false, n = "", i = ef, u = tf, c = lf, o = null, y = null;
      return l != null && (l.unstable_strictMode === true && (a = true), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (u = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.unstable_transitionCallbacks !== void 0 && (o = l.unstable_transitionCallbacks), l.formState !== void 0 && (y = l.formState)), t = _d(e, 1, true, t, l ?? null, a, n, i, u, c, o, y), t.context = Cd(null), l = t.current, a = Wt(), a = Pt(a), n = Pl(a), n.callback = null, Il(l, n, a), l = a, t.current.lanes = l, se(t, l), jl(t), e[Kl] = t.current, Ac(e), new Bs(t);
    }, Ni.version = "19.1.0", Ni;
  }
  var $d;
  function wm() {
    if ($d) return Pc.exports;
    $d = 1;
    function S() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(S);
      } catch (M) {
        console.error(M);
      }
    }
    return S(), Pc.exports = jm(), Pc.exports;
  }
  var Nm = wm();
  const Em = (S) => S.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), zm = (S) => S.replace(/^([A-Z])|[\s-_]+(\w)/g, (M, m, d) => d ? d.toUpperCase() : m.toLowerCase()), Wd = (S) => {
    const M = zm(S);
    return M.charAt(0).toUpperCase() + M.slice(1);
  }, n0 = (...S) => S.filter((M, m, d) => !!M && M.trim() !== "" && d.indexOf(M) === m).join(" ").trim(), Mm = (S) => {
    for (const M in S) if (M.startsWith("aria-") || M === "role" || M === "title") return true;
  };
  var Tm = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  const _m = Y.forwardRef(({ color: S = "currentColor", size: M = 24, strokeWidth: m = 2, absoluteStrokeWidth: d, className: W = "", children: K, iconNode: ce, ...w }, U) => Y.createElement("svg", {
    ref: U,
    ...Tm,
    width: M,
    height: M,
    stroke: S,
    strokeWidth: d ? Number(m) * 24 / Number(M) : m,
    className: n0("lucide", W),
    ...!K && !Mm(w) && {
      "aria-hidden": "true"
    },
    ...w
  }, [
    ...ce.map(([N, J]) => Y.createElement(N, J)),
    ...Array.isArray(K) ? K : [
      K
    ]
  ]));
  const Le = (S, M) => {
    const m = Y.forwardRef(({ className: d, ...W }, K) => Y.createElement(_m, {
      ref: K,
      iconNode: M,
      className: n0(`lucide-${Em(Wd(S))}`, `lucide-${S}`, d),
      ...W
    }));
    return m.displayName = Wd(S), m;
  };
  const Cm = [
    [
      "path",
      {
        d: "m12 19-7-7 7-7",
        key: "1l729n"
      }
    ],
    [
      "path",
      {
        d: "M19 12H5",
        key: "x3x0zl"
      }
    ]
  ], Am = Le("arrow-left", Cm);
  const Dm = [
    [
      "path",
      {
        d: "M12 7v14",
        key: "1akyts"
      }
    ],
    [
      "path",
      {
        d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
        key: "ruj8y"
      }
    ]
  ], Fd = Le("book-open", Dm);
  const Om = [
    [
      "path",
      {
        d: "m11 10 3 3",
        key: "fzmg1i"
      }
    ],
    [
      "path",
      {
        d: "M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z",
        key: "p4q2r7"
      }
    ],
    [
      "path",
      {
        d: "M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031",
        key: "wy6l02"
      }
    ]
  ], ga = Le("brush", Om);
  const Rm = [
    [
      "path",
      {
        d: "m6 9 6 6 6-6",
        key: "qrunsl"
      }
    ]
  ], i0 = Le("chevron-down", Rm);
  const Um = [
    [
      "path",
      {
        d: "m15 18-6-6 6-6",
        key: "1wnfg3"
      }
    ]
  ], km = Le("chevron-left", Um);
  const Bm = [
    [
      "path",
      {
        d: "m9 18 6-6-6-6",
        key: "mthhwq"
      }
    ]
  ], ir = Le("chevron-right", Bm);
  const qm = [
    [
      "path",
      {
        d: "m18 15-6-6-6 6",
        key: "153udz"
      }
    ]
  ], Hm = Le("chevron-up", qm);
  const Ym = [
    [
      "rect",
      {
        width: "8",
        height: "4",
        x: "8",
        y: "2",
        rx: "1",
        ry: "1",
        key: "tgr4d6"
      }
    ],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ]
  ], Gs = Le("clipboard", Ym);
  const Lm = [
    [
      "rect",
      {
        width: "14",
        height: "14",
        x: "8",
        y: "8",
        rx: "2",
        ry: "2",
        key: "17jyea"
      }
    ],
    [
      "path",
      {
        d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
        key: "zix9uf"
      }
    ]
  ], Xs = Le("copy", Lm);
  const Gm = [
    [
      "circle",
      {
        cx: "12",
        cy: "12",
        r: "1",
        key: "41hilf"
      }
    ],
    [
      "circle",
      {
        cx: "19",
        cy: "12",
        r: "1",
        key: "1wjl8i"
      }
    ],
    [
      "circle",
      {
        cx: "5",
        cy: "12",
        r: "1",
        key: "1pcz8c"
      }
    ]
  ], Xm = Le("ellipsis", Gm);
  const Vm = [
    [
      "path",
      {
        d: "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21",
        key: "g5wo59"
      }
    ],
    [
      "path",
      {
        d: "m5.082 11.09 8.828 8.828",
        key: "1wx5vj"
      }
    ]
  ], Vs = Le("eraser", Vm);
  const Qm = [
    [
      "path",
      {
        d: "M16 5h6",
        key: "1vod17"
      }
    ],
    [
      "path",
      {
        d: "M19 2v6",
        key: "4bpg5p"
      }
    ],
    [
      "path",
      {
        d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",
        key: "1ue2ih"
      }
    ],
    [
      "path",
      {
        d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
        key: "1xmnt7"
      }
    ],
    [
      "circle",
      {
        cx: "9",
        cy: "9",
        r: "2",
        key: "af1f0g"
      }
    ]
  ], Zm = Le("image-plus", Qm);
  const Km = [
    [
      "circle",
      {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
      }
    ],
    [
      "path",
      {
        d: "M12 16v-4",
        key: "1dtifu"
      }
    ],
    [
      "path",
      {
        d: "M12 8h.01",
        key: "e9boi3"
      }
    ]
  ], Pd = Le("info", Km);
  const Jm = [
    [
      "path",
      {
        d: "m16 6 4 14",
        key: "ji33uf"
      }
    ],
    [
      "path",
      {
        d: "M12 6v14",
        key: "1n7gus"
      }
    ],
    [
      "path",
      {
        d: "M8 8v12",
        key: "1gg7y9"
      }
    ],
    [
      "path",
      {
        d: "M4 4v16",
        key: "6qkkli"
      }
    ]
  ], Id = Le("library", Jm);
  const $m = [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb"
      }
    ],
    [
      "path",
      {
        d: "M9 18h6",
        key: "x1upvd"
      }
    ],
    [
      "path",
      {
        d: "M10 22h4",
        key: "ceow96"
      }
    ]
  ], lr = Le("lightbulb", $m);
  const Wm = [
    [
      "path",
      {
        d: "M12 2v20",
        key: "t6zp3m"
      }
    ],
    [
      "path",
      {
        d: "m15 19-3 3-3-3",
        key: "11eu04"
      }
    ],
    [
      "path",
      {
        d: "m19 9 3 3-3 3",
        key: "1mg7y2"
      }
    ],
    [
      "path",
      {
        d: "M2 12h20",
        key: "9i4pu4"
      }
    ],
    [
      "path",
      {
        d: "m5 9-3 3 3 3",
        key: "j64kie"
      }
    ],
    [
      "path",
      {
        d: "m9 5 3-3 3 3",
        key: "l8vdw6"
      }
    ]
  ], Qs = Le("move", Wm);
  const Fm = [
    [
      "path",
      {
        d: "M19 12H2",
        key: "pryw86"
      }
    ],
    [
      "path",
      {
        d: "M21.145 18.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1-1.145 1.88c-.575.46-.855 1.02-.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2-2.025c0-.58-.285-1.13-.855-1.595",
        key: "1nkol4"
      }
    ],
    [
      "path",
      {
        d: "m6 2 5 5",
        key: "1qb0ky"
      }
    ],
    [
      "path",
      {
        d: "m8.5 4.5 2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33",
        key: "1nk1rd"
      }
    ]
  ], Nn = Le("paint-bucket", Fm);
  const Pm = [
    [
      "rect",
      {
        x: "14",
        y: "3",
        width: "5",
        height: "18",
        rx: "1",
        key: "kaeet6"
      }
    ],
    [
      "rect",
      {
        x: "5",
        y: "3",
        width: "5",
        height: "18",
        rx: "1",
        key: "1wsw3u"
      }
    ]
  ], s0 = Le("pause", Pm);
  const Im = [
    [
      "path",
      {
        d: "m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12",
        key: "1y3wsu"
      }
    ],
    [
      "path",
      {
        d: "m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z",
        key: "110lr1"
      }
    ],
    [
      "path",
      {
        d: "m2 22 .414-.414",
        key: "jhxm08"
      }
    ]
  ], Mi = Le("pipette", Im);
  const ex = [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
        key: "10ikf1"
      }
    ]
  ], u0 = Le("play", ex);
  const tx = [
    [
      "path",
      {
        d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
        key: "1c8476"
      }
    ],
    [
      "path",
      {
        d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
        key: "1ydtos"
      }
    ],
    [
      "path",
      {
        d: "M7 3v4a1 1 0 0 0 1 1h7",
        key: "t51u73"
      }
    ]
  ], e0 = Le("save", tx);
  const lx = [
    [
      "circle",
      {
        cx: "6",
        cy: "6",
        r: "3",
        key: "1lh9wr"
      }
    ],
    [
      "path",
      {
        d: "M8.12 8.12 12 12",
        key: "1alkpv"
      }
    ],
    [
      "path",
      {
        d: "M20 4 8.12 15.88",
        key: "xgtan2"
      }
    ],
    [
      "circle",
      {
        cx: "6",
        cy: "18",
        r: "3",
        key: "fqmcym"
      }
    ],
    [
      "path",
      {
        d: "M14.8 14.8 20 20",
        key: "ptml3r"
      }
    ]
  ], Zs = Le("scissors", lx);
  const ax = [
    [
      "path",
      {
        d: "m21 21-4.34-4.34",
        key: "14j7rj"
      }
    ],
    [
      "circle",
      {
        cx: "11",
        cy: "11",
        r: "8",
        key: "4ej97u"
      }
    ]
  ], nx = Le("search", ax);
  const ix = [
    [
      "circle",
      {
        cx: "18",
        cy: "5",
        r: "3",
        key: "gq8acd"
      }
    ],
    [
      "circle",
      {
        cx: "6",
        cy: "12",
        r: "3",
        key: "w7nqdw"
      }
    ],
    [
      "circle",
      {
        cx: "18",
        cy: "19",
        r: "3",
        key: "1xt0gg"
      }
    ],
    [
      "line",
      {
        x1: "8.59",
        x2: "15.42",
        y1: "13.51",
        y2: "17.49",
        key: "47mynk"
      }
    ],
    [
      "line",
      {
        x1: "15.41",
        x2: "8.59",
        y1: "6.51",
        y2: "10.49",
        key: "1n3mei"
      }
    ]
  ], Hs = Le("share-2", ix);
  const sx = [
    [
      "path",
      {
        d: "M22 2 2 22",
        key: "y4kqgn"
      }
    ]
  ], En = Le("slash", sx);
  const ux = [
    [
      "path",
      {
        d: "M10 5H3",
        key: "1qgfaw"
      }
    ],
    [
      "path",
      {
        d: "M12 19H3",
        key: "yhmn1j"
      }
    ],
    [
      "path",
      {
        d: "M14 3v4",
        key: "1sua03"
      }
    ],
    [
      "path",
      {
        d: "M16 17v4",
        key: "1q0r14"
      }
    ],
    [
      "path",
      {
        d: "M21 12h-9",
        key: "1o4lsq"
      }
    ],
    [
      "path",
      {
        d: "M21 19h-5",
        key: "1rlt1p"
      }
    ],
    [
      "path",
      {
        d: "M21 5h-7",
        key: "1oszz2"
      }
    ],
    [
      "path",
      {
        d: "M8 10v4",
        key: "tgpxqk"
      }
    ],
    [
      "path",
      {
        d: "M8 12H3",
        key: "a7s4jb"
      }
    ]
  ], cx = Le("sliders-horizontal", ux);
  const rx = [
    [
      "path",
      {
        d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
        key: "1s2grr"
      }
    ],
    [
      "path",
      {
        d: "M20 2v4",
        key: "1rf3ol"
      }
    ],
    [
      "path",
      {
        d: "M22 4h-4",
        key: "gwowj6"
      }
    ],
    [
      "circle",
      {
        cx: "4",
        cy: "20",
        r: "2",
        key: "6kqj1y"
      }
    ]
  ], Ys = Le("sparkles", rx);
  const ox = [
    [
      "path",
      {
        d: "M5 3a2 2 0 0 0-2 2",
        key: "y57alp"
      }
    ],
    [
      "path",
      {
        d: "M19 3a2 2 0 0 1 2 2",
        key: "18rm91"
      }
    ],
    [
      "path",
      {
        d: "M21 19a2 2 0 0 1-2 2",
        key: "1j7049"
      }
    ],
    [
      "path",
      {
        d: "M5 21a2 2 0 0 1-2-2",
        key: "sbafld"
      }
    ],
    [
      "path",
      {
        d: "M9 3h1",
        key: "1yesri"
      }
    ],
    [
      "path",
      {
        d: "M9 21h1",
        key: "15o7lz"
      }
    ],
    [
      "path",
      {
        d: "M14 3h1",
        key: "1ec4yj"
      }
    ],
    [
      "path",
      {
        d: "M14 21h1",
        key: "v9vybs"
      }
    ],
    [
      "path",
      {
        d: "M3 9v1",
        key: "1r0deq"
      }
    ],
    [
      "path",
      {
        d: "M21 9v1",
        key: "mxsmne"
      }
    ],
    [
      "path",
      {
        d: "M3 14v1",
        key: "vnatye"
      }
    ],
    [
      "path",
      {
        d: "M21 14v1",
        key: "169vum"
      }
    ]
  ], c0 = Le("square-dashed", ox);
  const fx = [
    [
      "rect",
      {
        width: "18",
        height: "18",
        x: "3",
        y: "3",
        rx: "2",
        key: "afitv7"
      }
    ]
  ], zi = Le("square", fx);
  const dx = [
    [
      "path",
      {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
        key: "r04s7s"
      }
    ]
  ], hx = Le("star", dx);
  const mx = [
    [
      "path",
      {
        d: "M10 11v6",
        key: "nco0om"
      }
    ],
    [
      "path",
      {
        d: "M14 11v6",
        key: "outv1u"
      }
    ],
    [
      "path",
      {
        d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
        key: "miytrc"
      }
    ],
    [
      "path",
      {
        d: "M3 6h18",
        key: "d0wm0j"
      }
    ],
    [
      "path",
      {
        d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
        key: "e791ji"
      }
    ]
  ], ur = Le("trash-2", mx);
  const xx = [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    [
      "path",
      {
        d: "M12 9v4",
        key: "juzpu7"
      }
    ],
    [
      "path",
      {
        d: "M12 17h.01",
        key: "p32p05"
      }
    ]
  ], bx = Le("triangle-alert", xx);
  const gx = [
    [
      "path",
      {
        d: "M9 14 4 9l5-5",
        key: "102s5s"
      }
    ],
    [
      "path",
      {
        d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
        key: "f3b9sd"
      }
    ]
  ], r0 = Le("undo-2", gx);
  const yx = [
    [
      "path",
      {
        d: "M12 3v12",
        key: "1x0j5s"
      }
    ],
    [
      "path",
      {
        d: "m17 8-5-5-5 5",
        key: "7q97r8"
      }
    ],
    [
      "path",
      {
        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
        key: "ih7n3h"
      }
    ]
  ], t0 = Le("upload", yx);
  const px = [
    [
      "path",
      {
        d: "M18 6 6 18",
        key: "1bl5f8"
      }
    ],
    [
      "path",
      {
        d: "m6 6 12 12",
        key: "d8bk6v"
      }
    ]
  ], Xl = Le("x", px), vx = "modulepreload", Sx = function(S, M) {
    return new URL(S, M).href;
  }, l0 = {}, ar = function(M, m, d) {
    let W = Promise.resolve();
    if (m && m.length > 0) {
      const ce = document.getElementsByTagName("link"), w = document.querySelector("meta[property=csp-nonce]"), U = (w == null ? void 0 : w.nonce) || (w == null ? void 0 : w.getAttribute("nonce"));
      W = Promise.allSettled(m.map((N) => {
        if (N = Sx(N, d), N in l0) return;
        l0[N] = true;
        const J = N.endsWith(".css"), Se = J ? '[rel="stylesheet"]' : "";
        if (!!d) for (let _e = ce.length - 1; _e >= 0; _e--) {
          const Ve = ce[_e];
          if (Ve.href === N && (!J || Ve.rel === "stylesheet")) return;
        }
        else if (document.querySelector(`link[href="${N}"]${Se}`)) return;
        const E = document.createElement("link");
        if (E.rel = J ? "stylesheet" : vx, J || (E.as = "script"), E.crossOrigin = "", E.href = N, U && E.setAttribute("nonce", U), document.head.appendChild(E), J) return new Promise((_e, Ve) => {
          E.addEventListener("load", _e), E.addEventListener("error", () => Ve(new Error(`Unable to preload CSS for ${N}`)));
        });
      }));
    }
    function K(ce) {
      const w = new Event("vite:preloadError", {
        cancelable: true
      });
      if (w.payload = ce, window.dispatchEvent(w), !w.defaultPrevented) throw ce;
    }
    return W.then((ce) => {
      for (const w of ce || []) w.status === "rejected" && K(w.reason);
      return M().catch(K);
    });
  };
  function jx(S, M) {
    const m = S.querySelector("#sand-canvas"), d = S.querySelector("#fluid-canvas"), W = S.querySelector("#fps");
    if (!m || !d || !W) return () => {
    };
    const K = Math.max(1, Math.min(2, Math.ceil(window.devicePixelRatio || 1)));
    function ce() {
      const R = S.clientWidth, Q = S.clientHeight, k = document.getElementById("top-bar"), D = document.getElementById("bottom-bar"), L = ((k == null ? void 0 : k.offsetHeight) ?? 56) + 8, H = ((D == null ? void 0 : D.offsetHeight) ?? 0) + 8, Z = Math.max(64, Math.min(R, Q - L - H));
      [
        d,
        m
      ].forEach((V, $) => {
        V.style.position = "absolute", V.style.left = "0px", V.style.right = "0px", V.style.top = `${L}px`, V.style.bottom = `${H}px`, V.style.margin = "auto", V.style.maxWidth = "calc(100% - 3px)", V.style.zIndex = String($), V.width = Math.max(64, Math.floor(Z * K)), V.height = Math.max(64, Math.floor(Z * K)), V.style.width = `${Math.floor(Z)}px`, V.style.height = `${Math.floor(Z)}px`, V.style.imageRendering = "pixelated";
      });
    }
    ce(), setTimeout(ce, 100), setTimeout(ce, 300), window.addEventListener("resize", ce, {
      passive: true
    });
    let w = null, U = null, N = null, J = null, Se = null, Re = null;
    (async () => {
      var _a;
      try {
        const R = await ar(() => import("./sandtable-Ct2dYRwn.js"), [], import.meta.url);
        if (R && R.Universe) {
          if (U = (await (R.default || R.init || R)()).memory, N = R.Species ?? null, w = R.Universe.new(256, 256), w && U) {
            try {
              const { startRenderer: k } = await ar(async () => {
                const { startRenderer: L } = await import("./render-BfGDMr7t.js");
                return {
                  startRenderer: L
                };
              }, [], import.meta.url), D = k({
                canvas: m,
                universe: w,
                memory: U
              });
              D && (_e = D);
            } catch (k) {
              console.warn("GPU renderer failed, using fallback:", k);
            }
            _e || (J = document.createElement("canvas"), J.width = w.width(), J.height = w.height(), Se = J.getContext("2d"), Se && (Re = Se.createImageData(J.width, J.height)));
          }
          console.info("WASM Universe initialized successfully", {
            universe: w,
            memory: U
          }), w && U && ((_a = M == null ? void 0 : M.onReady) == null ? void 0 : _a.call(M));
        }
      } catch (R) {
        console.error("WASM Universe failed to load:", R);
      }
    })();
    const E = m.getContext("2d");
    let _e = null, Ve = null;
    function Ge(R, Q, k) {
      var _a, _b;
      if (w && N) try {
        const D = ((_a = w.width) == null ? void 0 : _a.call(w)) ?? 256, L = ((_b = w.height) == null ? void 0 : _b.call(w)) ?? 256, H = Math.max(0, Math.min(D - 1, Math.floor(R / m.width * D))), Z = Math.max(0, Math.min(L - 1, Math.floor(Q / m.height * L))), V = (M == null ? void 0 : M.getBrush) ? M.getBrush() : {
          speciesId: N.Sand ?? 2,
          size: 6
        }, $ = V.speciesId ?? N.Sand ?? 2;
        w.paint(Z, H, Math.max(1, V.size | 0), $);
      } catch (D) {
        console.warn("Paint failed:", D);
      }
    }
    function Ke(R) {
      const Q = m.getBoundingClientRect(), k = m.width / Q.width, D = m.height / Q.height, L = (R.clientX - Q.left) * k, H = (R.clientY - Q.top) * D;
      return {
        x: L,
        y: H
      };
    }
    let Ue = "#c2b280", pe = false, We = null, xe = false, Ce = null, ze = null, Ie = false, q = null, et = null;
    function He(R, Q, k, D, L) {
      const H = Math.round(R), Z = Math.round(Q), V = Math.round(k), $ = Math.round(D), re = Math.abs(V - H), oe = Math.abs($ - Z), ie = H < V ? 1 : -1, we = Z < $ ? 1 : -1;
      let ge = re - oe, he = H, fe = Z;
      const te = Math.max(re, oe) * 2 + 10;
      let se = 0;
      for (; se < te && (se++, Ge(he, fe), !(he === V && fe === $)); ) {
        const it = 2 * ge;
        it > -oe && (ge -= oe, he += ie), it < re && (ge += re, fe += we);
      }
    }
    function rt(R, Q) {
      var _a, _b, _c;
      if (!w || !U) return;
      const k = ((_a = w.width) == null ? void 0 : _a.call(w)) ?? 256, D = ((_b = w.height) == null ? void 0 : _b.call(w)) ?? 256, L = Math.max(0, Math.min(k - 1, Math.floor(R / m.width * k))), H = Math.max(0, Math.min(D - 1, Math.floor(Q / m.height * D))), Z = (_c = w.cells) == null ? void 0 : _c.call(w);
      if (typeof Z != "number" || Z <= 0) return;
      const V = new Uint8Array(U.buffer, Z, k * D * 4), $ = (H * D + L) * 4, re = V[$];
      (M == null ? void 0 : M.onToolAction) && M.onToolAction({
        type: "eyedropper",
        speciesId: re
      });
    }
    const Mt = (R) => {
      var _a, _b, _c, _d, _e2;
      try {
        (_a = m.setPointerCapture) == null ? void 0 : _a.call(m, R.pointerId);
      } catch {
      }
      (M == null ? void 0 : M.onFirstInteraction) && M.onFirstInteraction();
      const Q = ((_b = M == null ? void 0 : M.getTool) == null ? void 0 : _b.call(M)) ?? "brush", k = m.getBoundingClientRect(), D = R.clientX - k.left, L = R.clientY - k.top, H = Ke(R);
      if (We = H, Q === "eyedropper") {
        rt(H.x, H.y);
        return;
      }
      if (Q === "move") {
        if (de) {
          if (D >= de.x && D <= de.x + de.width && L >= de.y && L <= de.y + de.height) de.dragging = true, de.offsetX = D - de.x, de.offsetY = L - de.y;
          else {
            try {
              (w == null ? void 0 : w.push_undo) && w.push_undo();
            } catch {
            }
            Ut();
          }
          return;
        }
        if (Ce && ze) {
          const Z = m.getBoundingClientRect(), V = Ce.x / m.width * Z.width, $ = Ce.y / m.height * Z.height, re = ze.x / m.width * Z.width, oe = ze.y / m.height * Z.height, ie = Math.min(V, re), we = Math.max(V, re), ge = Math.min($, oe), he = Math.max($, oe);
          if (D >= ie && D <= we && L >= ge && L <= he) {
            try {
              (w == null ? void 0 : w.push_undo) && w.push_undo();
            } catch {
            }
            rl(D, L);
            return;
          }
        }
      }
      if (Q === "select") {
        xe = true, Ce = H, ze = H, (M == null ? void 0 : M.onSelectionChange) && M.onSelectionChange(null);
        return;
      }
      if (Q === "line") {
        Ie = true, q = H, et = H;
        return;
      }
      try {
        (w == null ? void 0 : w.push_undo) && w.push_undo();
      } catch {
      }
      if (pe = true, Q === "bucket") {
        if (w && N) try {
          const Z = ((_c = w.width) == null ? void 0 : _c.call(w)) ?? 256, V = ((_d = w.height) == null ? void 0 : _d.call(w)) ?? 256, $ = Math.max(0, Math.min(Z - 1, Math.floor(H.x / m.width * Z))), re = Math.max(0, Math.min(V - 1, Math.floor(H.y / m.height * V))), ie = ((M == null ? void 0 : M.getBrush) ? M.getBrush() : {
            speciesId: N.Sand ?? 2,
            size: 6
          }).speciesId ?? N.Sand ?? 2;
          (_e2 = w.flood_fill) == null ? void 0 : _e2.call(w, re, $, ie);
        } catch (Z) {
          console.warn("Flood fill failed:", Z);
        }
        return;
      }
      (M == null ? void 0 : M.getBrush) && (Ue = M.getBrush().color ?? Ue), Ge(H.x, H.y);
    }, xt = (R) => {
      var _a;
      const Q = Ke(R);
      We = Q;
      const k = ((_a = M == null ? void 0 : M.getTool) == null ? void 0 : _a.call(M)) ?? "brush", D = m.getBoundingClientRect(), L = R.clientX - D.left, H = R.clientY - D.top;
      if (k === "move" && de && de.dragging) {
        de.x = L - de.offsetX, de.y = H - de.offsetY, (M == null ? void 0 : M.onToolAction) && M.onToolAction({
          type: "paste-preview",
          x: de.x,
          y: de.y,
          width: de.width,
          height: de.height
        });
        return;
      }
      if (k === "select" && xe) {
        ze = Q;
        return;
      }
      if (k === "line" && Ie) {
        et = Q;
        return;
      }
      pe && ((M == null ? void 0 : M.getBrush) && (Ue = M.getBrush().color ?? Ue), Ge(Q.x, Q.y));
    }, Je = (R) => {
      var _a, _b;
      const Q = ((_a = M == null ? void 0 : M.getTool) == null ? void 0 : _a.call(M)) ?? "brush";
      if (Q === "move" && de && de.dragging && (de.dragging = false), Q === "select" && xe && (xe = false, Ce && ze && (M == null ? void 0 : M.onSelectionChange))) {
        const k = m.getBoundingClientRect();
        M.onSelectionChange({
          x1: Ce.x / m.width * k.width,
          y1: Ce.y / m.height * k.height,
          x2: ze.x / m.width * k.width,
          y2: ze.y / m.height * k.height
        });
      }
      if (Q === "line" && Ie) {
        if (Ie = false, q && et) {
          try {
            (w == null ? void 0 : w.push_undo) && w.push_undo();
          } catch {
          }
          (M == null ? void 0 : M.getBrush) && (Ue = M.getBrush().color ?? Ue), He(q.x, q.y, et.x, et.y);
        }
        q = null, et = null;
      }
      pe = false, We = null;
      try {
        R && ((_b = m.releasePointerCapture) == null ? void 0 : _b.call(m, R.pointerId));
      } catch {
      }
    };
    m.addEventListener("pointerdown", Mt), m.addEventListener("pointermove", xt), m.addEventListener("pointerup", Je), m.addEventListener("pointercancel", Je), m.addEventListener("touchmove", (R) => {
      (pe || Ie || xe || de && de.dragging) && R.cancelable && R.preventDefault();
    }, {
      passive: false
    });
    let j = performance.now(), X = 0, ae = 0, Ee = 60, r = performance.now();
    function z(R) {
      var _a, _b, _c, _d, _e2, _f, _g, _h;
      const Q = R - r;
      if (Q < 1e3 / Ee) {
        ae = requestAnimationFrame(z);
        return;
      }
      r = R - Q % (1e3 / Ee);
      const k = ((_a = M == null ? void 0 : M.getSimulationSpeed) == null ? void 0 : _a.call(M)) ?? {
        paused: false,
        speed: 1
      }, D = k.paused, L = Math.max(0.1, Math.min(10, k.speed));
      if (!D && w && U) try {
        Ve ? Ve.update() : ar(() => import("./fluid-Dc5z6c92.js"), [], import.meta.url).then((H) => {
          const Z = H.startFluid({
            canvas: d,
            universe: w,
            memory: U
          });
          Z && (Ve = Z);
        }).catch(() => {
        });
      } catch {
      }
      if (X++, R - j > 1e3 && (W.textContent = `${X} FPS`, X = 0, j = R), E.clearRect(0, 0, m.width, m.height), pe && We) try {
        (M == null ? void 0 : M.getBrush) && (Ue = M.getBrush().color ?? Ue), Ge(We.x, We.y, Ue);
      } catch {
      }
      if (!D && w && U) try {
        const H = Math.floor(L), Z = L - H;
        for (let V = 0; V < H; V++) (_b = w.tick) == null ? void 0 : _b.call(w);
        Z > 0 && Math.random() < Z && ((_c = w.tick) == null ? void 0 : _c.call(w));
      } catch (H) {
        console.warn("Tick failed:", H);
      }
      if (w && U) try {
        if (_e) _e.draw();
        else if (Se && Re && J) {
          const H = ((_d = w.width) == null ? void 0 : _d.call(w)) ?? J.width, Z = ((_e2 = w.height) == null ? void 0 : _e2.call(w)) ?? J.height, V = (_f = w.cells) == null ? void 0 : _f.call(w);
          if (typeof V == "number" && V > 0) {
            const $ = new Uint8Array(U.buffer, V, H * Z * 4), re = Re.data;
            for (let oe = 0, ie = 0; oe < H * Z; oe++, ie += 4) {
              const we = $[ie], ge = $[ie + 1], he = $[ie + 2];
              let fe = 0, te = 0, se = 0, it = 255;
              switch (we) {
                case 0:
                  fe = 10, te = 10, se = 10, it = 30;
                  break;
                case 1:
                  fe = 120, te = 120, se = 120;
                  break;
                case 2:
                  fe = 194, te = 178, se = 128;
                  break;
                case 3:
                  fe = 50, te = 120, se = 220;
                  break;
                case 4:
                  fe = 200, te = 200, se = 200, it = 120;
                  break;
                case 5:
                  fe = 200, te = 0, se = 200;
                  break;
                case 6:
                  fe = 255, te = 120, se = 30;
                  break;
                case 7:
                  fe = 120, te = 80, se = 40;
                  break;
                case 8:
                  fe = 255, te = 80, se = 0;
                  break;
                case 9:
                  fe = 160, te = 210, se = 255;
                  break;
                case 11:
                  fe = 60, te = 180, se = 80;
                  break;
                case 12:
                  fe = 180, te = 220, se = 60;
                  break;
                case 13:
                  fe = 100, te = 100, se = 110;
                  break;
                case 14:
                  fe = 200, te = 60, se = 200;
                  break;
                case 15:
                  fe = 255, te = 100, se = 200;
                  break;
                case 16:
                  fe = 40, te = 60, se = 40;
                  break;
                case 17:
                  fe = 240, te = 240, se = 240;
                  break;
                case 18:
                  fe = 200, te = 120, se = 220;
                  break;
                case 19:
                  fe = 240, te = 220, se = 80;
                  break;
                default:
                  fe = 80, te = 80, se = 80;
                  break;
              }
              fe = Math.min(255, fe + (ge >> 3)), te = Math.min(255, te + (he >> 3)), re[ie] = fe, re[ie + 1] = te, re[ie + 2] = se, re[ie + 3] = it;
            }
            Se.putImageData(Re, 0, 0), E.imageSmoothingEnabled = false, E.clearRect(0, 0, m.width, m.height), E.drawImage(J, 0, 0, m.width, m.height);
          }
        }
      } catch (H) {
        console.warn("Render failed:", H);
      }
      if (Ce && ze) {
        const H = Math.min(Ce.x, ze.x), Z = Math.min(Ce.y, ze.y), V = Math.max(Ce.x, ze.x), $ = Math.max(Ce.y, ze.y), re = V - H, oe = $ - Z;
        E.strokeStyle = "#fff", E.lineWidth = 2, E.setLineDash([
          5,
          5
        ]), E.lineDashOffset = -(R / 50), E.strokeRect(H, Z, re, oe), E.setLineDash([]);
      }
      if (q && et && (E.strokeStyle = ((_g = M == null ? void 0 : M.getBrush) == null ? void 0 : _g.call(M).color) ?? "#c2b280", E.lineWidth = Math.max(2, (((_h = M == null ? void 0 : M.getBrush) == null ? void 0 : _h.call(M).size) ?? 6) / 2), E.lineCap = "round", E.setLineDash([
        5,
        5
      ]), E.lineDashOffset = -(R / 50), E.beginPath(), E.moveTo(q.x, q.y), E.lineTo(et.x, et.y), E.stroke(), E.setLineDash([])), de && je) {
        const H = m.getBoundingClientRect(), Z = m.width / H.width, V = m.height / H.height, $ = de.x * Z, re = de.y * V, oe = de.width * Z, ie = de.height * V;
        if (je.length >= 8) {
          const we = je[0] | je[1] << 8 | je[2] << 16 | je[3] << 24, ge = je[4] | je[5] << 8 | je[6] << 16 | je[7] << 24, he = ge, fe = we;
          if (je.length === 8 + we * ge * 4) {
            const te = oe / he, se = ie / fe;
            for (let it = 0; it < fe; it++) for (let qt = 0; qt < he; qt++) {
              const ml = 8 + (qt * we + it) * 4, Pt = je[ml], Zl = ya(Pt);
              Zl && (E.fillStyle = Zl, E.fillRect($ + qt * te, re + it * se, Math.ceil(te), Math.ceil(se)));
            }
          }
        }
        E.strokeStyle = "#4af", E.lineWidth = 2, E.setLineDash([
          6,
          4
        ]), E.lineDashOffset = -(R / 40), E.strokeRect($, re, oe, ie), E.setLineDash([]);
      }
      ae = requestAnimationFrame(z);
    }
    ae = requestAnimationFrame(z);
    function I() {
      var _a, _b;
      cancelAnimationFrame(ae), window.removeEventListener("resize", ce), S.removeEventListener("pointerdown", Mt), S.removeEventListener("pointermove", xt), S.removeEventListener("pointerup", Je), S.removeEventListener("pointercancel", Je);
      try {
        (_a = _e == null ? void 0 : _e.destroy) == null ? void 0 : _a.call(_e);
      } catch {
      }
      try {
        (_b = Ve == null ? void 0 : Ve.destroy) == null ? void 0 : _b.call(Ve);
      } catch {
      }
    }
    function F() {
      if (w == null ? void 0 : w.reset) try {
        w.reset();
      } catch (R) {
        console.warn("Clear failed:", R);
      }
    }
    function ne() {
      if (w == null ? void 0 : w.pop_undo) try {
        w.pop_undo();
      } catch (R) {
        console.warn("Undo failed:", R);
      }
    }
    function ke() {
    }
    function be(R) {
      var _a;
      try {
        (_a = w == null ? void 0 : w.set_open_boundaries) == null ? void 0 : _a.call(w, !!R);
      } catch (Q) {
        console.warn("setOpenBoundaries failed:", Q);
      }
    }
    function dt(R, Q, k, D) {
      if (D < 16) return 0;
      const L = [
        {
          id: 0,
          c: [
            10,
            10,
            10
          ]
        },
        {
          id: 1,
          c: [
            120,
            120,
            120
          ]
        },
        {
          id: 2,
          c: [
            194,
            178,
            128
          ]
        },
        {
          id: 3,
          c: [
            50,
            120,
            220
          ]
        },
        {
          id: 4,
          c: [
            200,
            200,
            200
          ]
        },
        {
          id: 5,
          c: [
            200,
            0,
            200
          ]
        },
        {
          id: 6,
          c: [
            255,
            120,
            30
          ]
        },
        {
          id: 7,
          c: [
            120,
            80,
            40
          ]
        },
        {
          id: 8,
          c: [
            255,
            80,
            0
          ]
        },
        {
          id: 9,
          c: [
            160,
            210,
            255
          ]
        },
        {
          id: 11,
          c: [
            60,
            180,
            80
          ]
        },
        {
          id: 12,
          c: [
            180,
            220,
            60
          ]
        },
        {
          id: 13,
          c: [
            100,
            100,
            110
          ]
        },
        {
          id: 14,
          c: [
            200,
            60,
            200
          ]
        },
        {
          id: 15,
          c: [
            255,
            100,
            200
          ]
        },
        {
          id: 16,
          c: [
            40,
            60,
            40
          ]
        },
        {
          id: 17,
          c: [
            240,
            240,
            240
          ]
        },
        {
          id: 18,
          c: [
            200,
            120,
            220
          ]
        },
        {
          id: 19,
          c: [
            240,
            220,
            80
          ]
        }
      ];
      let H = 0, Z = 1 / 0;
      for (const { id: V, c: $ } of L) {
        const re = R - $[0], oe = Q - $[1], ie = k - $[2], we = re * re + oe * oe + ie * ie;
        we < Z && (Z = we, H = V);
      }
      return R + Q + k < 30 ? 0 : H;
    }
    async function Ne() {
      var _a, _b, _c;
      if (!w || !U) return null;
      const R = ((_a = w.width) == null ? void 0 : _a.call(w)) ?? 256, Q = ((_b = w.height) == null ? void 0 : _b.call(w)) ?? 256, k = (_c = w.cells) == null ? void 0 : _c.call(w);
      if (typeof k != "number" || k <= 0) return null;
      const D = new Uint8Array(U.buffer, k, R * Q * 4), L = document.createElement("canvas");
      L.width = R, L.height = Q;
      const H = L.getContext("2d");
      if (!H) return null;
      const Z = H.createImageData(R, Q);
      for (let V = 0; V < R; V++) for (let $ = 0; $ < Q; $++) {
        const re = ($ + V * Q) * 4, oe = (V + $ * R) * 4;
        Z.data[oe] = D[re], Z.data[oe + 1] = D[re + 1], Z.data[oe + 2] = D[re + 2], Z.data[oe + 3] = 255;
      }
      return H.putImageData(Z, 0, 0), L.toDataURL("image/png");
    }
    async function Xt(R) {
      var _a, _b, _c, _d, _e2;
      if (!w || !U) return false;
      try {
        const Q = new Image(), k = ((_a = w.width) == null ? void 0 : _a.call(w)) ?? 256, D = ((_b = w.height) == null ? void 0 : _b.call(w)) ?? 256;
        await new Promise((ie, we) => {
          Q.onload = () => ie(), Q.onerror = (ge) => we(ge), Q.src = R;
        });
        const L = (_c = w.cells) == null ? void 0 : _c.call(w);
        if (typeof L != "number" || L <= 0) return false;
        const H = new Uint8Array(U.buffer, L, k * D * 4), Z = document.createElement("canvas");
        Z.width = k, Z.height = D;
        const V = Z.getContext("2d");
        if (!V) return false;
        V.translate(k / 2, D / 2), V.rotate(-90 * Math.PI / 180), V.scale(-1, 1), V.translate(-k / 2, -D / 2), V.drawImage(Q, 0, 0, k, D);
        let $ = V.getImageData(0, 0, k, D), re = 0, oe = 0;
        for (let ie = 0; ie < $.data.length; ie += Math.max(4, k * D | 0)) {
          const we = $.data[ie], ge = $.data[ie + 3];
          if (re++, ge >= 250 && we <= 25 && oe++, re > 40) break;
        }
        if (oe / Math.max(1, re) > 0.6) for (let ie = 0, we = k * D * 4; ie < we; ie++) H[ie] = $.data[ie];
        else {
          const ie = document.createElement("canvas");
          ie.width = k, ie.height = D;
          const we = ie.getContext("2d");
          if (!we) return false;
          we.drawImage(Q, 0, 0, k, D), $ = we.getImageData(0, 0, k, D);
          for (let ge = 0; ge < k; ge++) for (let he = 0; he < D; he++) {
            const fe = (he + ge * D) * 4, te = (ge + he * k) * 4, se = $.data[te], it = $.data[te + 1], qt = $.data[te + 2], ml = $.data[te + 3], Pt = dt(se, it, qt, ml);
            H[fe] = Pt, H[fe + 1] = 120, H[fe + 2] = 0, H[fe + 3] = 0;
          }
        }
        try {
          (_d = w.flush_undos) == null ? void 0 : _d.call(w);
        } catch {
        }
        try {
          (_e2 = w.push_undo) == null ? void 0 : _e2.call(w);
        } catch {
        }
        return true;
      } catch (Q) {
        return console.warn("loadFromPNGDataUrl failed:", Q), false;
      }
    }
    function cl() {
      var _a, _b, _c;
      if (!w || !U) return null;
      const R = ((_a = w.width) == null ? void 0 : _a.call(w)) ?? 256, Q = ((_b = w.height) == null ? void 0 : _b.call(w)) ?? 256, k = (_c = w.cells) == null ? void 0 : _c.call(w);
      if (typeof k != "number" || k <= 0) return null;
      const D = new Uint8Array(U.buffer, k, R * Q * 4), L = new Uint8Array(R * Q);
      for (let ge = 0; ge < R; ge++) for (let he = 0; he < Q; he++) {
        const fe = (he + ge * Q) * 4;
        L[he + ge * Q] = D[fe];
      }
      const H = [], Z = (ge) => {
        let he = ge >>> 0;
        for (; he >= 128; ) H.push(he & 127 | 128), he >>>= 7;
        H.push(he & 127);
      };
      H.push(80, 88, 83, 66), H.push(1), H.push(R & 255, R >>> 8 & 255), H.push(Q & 255, Q >>> 8 & 255);
      let V = L[0], $ = 1;
      for (let ge = 1; ge < L.length; ge++) {
        const he = L[ge];
        he === V ? $++ : (H.push(V), Z($), V = he, $ = 1);
      }
      H.push(V), Z($);
      const re = new Uint8Array(H);
      let oe = "";
      const ie = 32768;
      for (let ge = 0; ge < re.length; ge += ie) {
        const he = re.subarray(ge, Math.min(re.length, ge + ie));
        oe += String.fromCharCode.apply(null, Array.from(he));
      }
      return `PXSB1:${btoa(oe)}`;
    }
    async function wl(R) {
      var _a, _b, _c, _d, _e2;
      if (!w || !U || !R) return false;
      try {
        if (!R.startsWith("PXSB1:")) return false;
        const Q = R.slice(6), k = atob(Q), D = new Uint8Array(k.length);
        for (let te = 0; te < k.length; te++) D[te] = k.charCodeAt(te) & 255;
        let L = 0;
        const H = (te) => {
          const se = D[L++];
          if (se !== te) throw new Error(`hdr mismatch ${se}!=${te}`);
        };
        if (H(80), H(88), H(83), H(66), D[L++] !== 1) throw new Error("unsupported version");
        const V = D[L++] | D[L++] << 8, $ = D[L++] | D[L++] << 8, re = ((_a = w.width) == null ? void 0 : _a.call(w)) ?? 256, oe = ((_b = w.height) == null ? void 0 : _b.call(w)) ?? 256;
        if (V !== re || $ !== oe) return console.warn("Shared build dimensions differ; expected", {
          uw: re,
          uh: oe,
          got: {
            w: V,
            h: $
          }
        }), false;
        const ie = new Uint8Array(V * $);
        let we = 0;
        const ge = () => {
          let te = 0, se = 0;
          for (; ; ) {
            if (L >= D.length) throw new Error("truncated varint");
            const it = D[L++];
            if (se |= (it & 127) << te, (it & 128) === 0) break;
            te += 7;
          }
          return se >>> 0;
        };
        for (; L < D.length && we < ie.length; ) {
          const te = D[L++], se = ge();
          ie.fill(te, we, Math.min(ie.length, we + se)), we += se;
        }
        if (we !== ie.length) throw new Error("decoded length mismatch");
        const he = (_c = w.cells) == null ? void 0 : _c.call(w);
        if (typeof he != "number" || he <= 0) return false;
        const fe = new Uint8Array(U.buffer, he, V * $ * 4);
        for (let te = 0; te < V; te++) for (let se = 0; se < $; se++) {
          const it = (se + te * $) * 4, qt = ie[se + te * $];
          fe[it] = qt, fe[it + 1] = 120, fe[it + 2] = 0, fe[it + 3] = 0;
        }
        try {
          (_d = w.flush_undos) == null ? void 0 : _d.call(w);
        } catch {
        }
        try {
          (_e2 = w.push_undo) == null ? void 0 : _e2.call(w);
        } catch {
        }
        return true;
      } catch (Q) {
        return console.warn("importBuildCode failed:", Q), false;
      }
    }
    let je = null, de = null;
    function ya(R) {
      return {
        0: "#0a0a0a",
        1: "#787878",
        2: "#c2b280",
        3: "#4a90e2",
        4: "#8b4513",
        5: "#ff4500",
        6: "#32cd32",
        7: "#708090",
        8: "#ffd700",
        9: "#c0c0c0",
        10: "#8a2be2",
        11: "#ff1493",
        12: "#00ced1",
        13: "#ffff00",
        14: "#ff69b4"
      }[R] || null;
    }
    function La(R, Q, k, D) {
      var _a, _b, _c;
      if (!w || !U) return false;
      try {
        const L = ((_a = w.width) == null ? void 0 : _a.call(w)) ?? 256, H = ((_b = w.height) == null ? void 0 : _b.call(w)) ?? 256, Z = m.getBoundingClientRect(), V = m.width / Z.width, $ = m.height / Z.height, re = R * V, oe = Q * $, ie = k * V, we = D * $, ge = Math.floor(re / m.width * L), he = Math.floor(oe / m.height * H), fe = Math.floor(ie / m.width * L), te = Math.floor(we / m.height * H), se = (_c = w.copy_region) == null ? void 0 : _c.call(w, he, ge, te, fe);
        return se && se.length > 0 ? (je = new Uint8Array(se), true) : false;
      } catch (L) {
        return console.error("copyRegion failed:", L), false;
      }
    }
    function pa(R, Q, k, D) {
      var _a, _b, _c, _d;
      if (!w || !U) return false;
      try {
        const L = ((_a = w.width) == null ? void 0 : _a.call(w)) ?? 256, H = ((_b = w.height) == null ? void 0 : _b.call(w)) ?? 256, Z = m.getBoundingClientRect(), V = m.width / Z.width, $ = m.height / Z.height, re = R * V, oe = Q * $, ie = k * V, we = D * $, ge = Math.floor(re / m.width * L), he = Math.floor(oe / m.height * H), fe = Math.floor(ie / m.width * L), te = Math.floor(we / m.height * H), se = (_c = w.copy_region) == null ? void 0 : _c.call(w, he, ge, te, fe);
        return se && se.length > 0 ? (je = new Uint8Array(se), (_d = w.clear_region) == null ? void 0 : _d.call(w, he, ge, te, fe), true) : false;
      } catch (L) {
        return console.error("cutRegion failed:", L), false;
      }
    }
    function Rt() {
      var _a, _b;
      if (!je) return false;
      const R = Ql();
      if (!R) return false;
      const Q = ((_a = w == null ? void 0 : w.width) == null ? void 0 : _a.call(w)) ?? 256, k = ((_b = w == null ? void 0 : w.height) == null ? void 0 : _b.call(w)) ?? 256, D = m.getBoundingClientRect(), L = R.width / Q * D.width, H = R.height / k * D.height, Z = D.width / 2 - L / 2, V = D.height / 2 - H / 2;
      return de = {
        x: Z,
        y: V,
        width: L,
        height: H,
        dragging: false,
        offsetX: 0,
        offsetY: 0
      }, (M == null ? void 0 : M.onToolAction) && M.onToolAction({
        type: "paste-preview",
        x: Z,
        y: V,
        width: L,
        height: H
      }), true;
    }
    function rl(R, Q) {
      var _a, _b;
      if (!Ce || !ze) return false;
      const k = m.getBoundingClientRect(), D = Ce.x / m.width * k.width, L = Ce.y / m.height * k.height, H = ze.x / m.width * k.width, Z = ze.y / m.height * k.height;
      if (!pa(D, L, H, Z)) return false;
      Ce = null, ze = null, (M == null ? void 0 : M.onSelectionChange) && M.onSelectionChange(null);
      const $ = Ql();
      if (!$) return false;
      const re = ((_a = w == null ? void 0 : w.width) == null ? void 0 : _a.call(w)) ?? 256, oe = ((_b = w == null ? void 0 : w.height) == null ? void 0 : _b.call(w)) ?? 256, ie = $.width / re * k.width, we = $.height / oe * k.height, ge = Math.min(D, H), he = Math.min(L, Z);
      return de = {
        x: ge,
        y: he,
        width: ie,
        height: we,
        dragging: true,
        offsetX: R - ge,
        offsetY: Q - he
      }, (M == null ? void 0 : M.onToolAction) && M.onToolAction({
        type: "paste-preview",
        x: ge,
        y: he,
        width: ie,
        height: we
      }), true;
    }
    function Ut() {
      var _a, _b, _c;
      if (!w || !U || !je || !de) return false;
      try {
        const R = ((_a = w.width) == null ? void 0 : _a.call(w)) ?? 256, Q = ((_b = w.height) == null ? void 0 : _b.call(w)) ?? 256, k = m.getBoundingClientRect(), D = m.width / k.width, L = m.height / k.height, H = de.x * D, Z = de.y * L, V = Math.floor(H / m.width * R), $ = Math.floor(Z / m.height * Q);
        return (_c = w.paste_region) == null ? void 0 : _c.call(w, $, V, je), de = null, (M == null ? void 0 : M.onToolAction) && M.onToolAction({
          type: "paste-commit"
        }), true;
      } catch (R) {
        return console.error("commitFloatingPaste failed:", R), false;
      }
    }
    function Vl() {
      de = null, (M == null ? void 0 : M.onToolAction) && M.onToolAction({
        type: "paste-cancel"
      });
    }
    function Nl() {
      return de;
    }
    function ct(R, Q) {
      var _a, _b, _c;
      if (!w || !U || !je) return false;
      try {
        const k = ((_a = w.width) == null ? void 0 : _a.call(w)) ?? 256, D = ((_b = w.height) == null ? void 0 : _b.call(w)) ?? 256, L = m.getBoundingClientRect(), H = m.width / L.width, Z = m.height / L.height, V = R * H, $ = Q * Z, re = Math.floor(V / m.width * k), oe = Math.floor($ / m.height * D);
        return (_c = w.paste_region) == null ? void 0 : _c.call(w, oe, re, je), true;
      } catch (k) {
        return console.error("pasteRegion failed:", k), false;
      }
    }
    function Ql() {
      if (!je || je.length < 8) return null;
      const R = je[0] | je[1] << 8 | je[2] << 16 | je[3] << 24;
      return {
        width: je[4] | je[5] << 8 | je[6] << 16 | je[7] << 24,
        height: R
      };
    }
    function Ga() {
      Ce = null, ze = null;
    }
    return {
      destroy: I,
      clear: F,
      undo: ne,
      redo: ke,
      setOpenBoundaries: be,
      loadFromPNGDataUrl: Xt,
      exportCellsPNGDataUrl: Ne,
      exportBuildCode: cl,
      importBuildCode: wl,
      copyRegion: La,
      cutRegion: pa,
      pasteRegion: ct,
      getClipboardDimensions: Ql,
      clearSelection: Ga,
      startFloatingPaste: Rt,
      cutSelectionAndStartDrag: rl,
      commitFloatingPaste: Ut,
      cancelFloatingPaste: Vl,
      getFloatingPaste: Nl
    };
  }
  async function a0() {
    return null;
  }
  function wx(S) {
    window.open(S, "_blank", "noopener,noreferrer");
  }
  const Nx = ({ state: S, setState: M, onAction: m, elements: d, selection: W, hasClipboard: K, floatingPaste: ce, canRemix: w, isPostAuthor: U, hasCleared: N, isModerator: J, parentPostId: Se, childPostId: Re, layout: E, favoriteMaterials: _e = /* @__PURE__ */ new Set(), onToggleFavorite: Ve }) => {
    const Ge = E !== "mobile", Ke = E === "wide", Ue = E === "square" || E === "mobile", [pe, We] = Y.useState(null), [xe, Ce] = Y.useState("size"), [ze, Ie] = Y.useState(true), [q, et] = Y.useState(false), [He, rt] = Y.useState(200);
    Y.useEffect(() => {
      if (E === "mobile") {
        const r = () => {
          const z = document.getElementById("bottom-bar");
          z && rt(z.offsetHeight);
        };
        return r(), window.addEventListener("resize", r), () => window.removeEventListener("resize", r);
      }
    }, [
      E
    ]);
    const Mt = Y.useRef(null), xt = Y.useRef(null), Je = (r, z) => {
      if ((pe == null ? void 0 : pe.type) === r) We(null);
      else if (z.current) {
        const I = z.current.getBoundingClientRect();
        We({
          type: r,
          rect: I
        });
      }
    }, j = () => We(null), X = (r) => {
      M((z) => ({
        ...z,
        selectedTool: r,
        ...r === "eraser" ? {
          selectedElement: 0
        } : {}
      })), m("tool-change");
    }, ae = (r) => {
      M((z) => ({
        ...z,
        selectedElement: r
      })), j(), m("element-change");
    }, Ee = d.find((r) => r.id === S.selectedElement) || d[0];
    return s.jsxs(s.Fragment, {
      children: [
        pe && s.jsx("div", {
          className: "fixed inset-0 z-[40]",
          onClick: j
        }),
        s.jsxs("div", {
          id: "top-bar",
          className: `fixed top-0 left-0 right-0 z-50 bg-neutral-900/95 backdrop-blur-xl border-b border-neutral-800 shadow-2xl select-none ${E === "square" ? "h-12" : "h-14"}`,
          children: [
            s.jsxs("div", {
              className: `w-full h-full px-2 lg:px-6 flex items-center justify-between ${E === "square" ? "gap-2" : "gap-3"}`,
              children: [
                s.jsxs("div", {
                  className: `flex items-center shrink-0 ${E === "square" ? "gap-2" : "gap-3"}`,
                  children: [
                    s.jsx("button", {
                      onClick: () => M((r) => ({
                        ...r,
                        isPlaying: !r.isPlaying
                      })),
                      className: `
                  flex items-center justify-center rounded-xl transition-all duration-200 shadow-lg
                  ${E === "square" ? "h-8 w-8" : "h-10 w-10"}
                  ${S.isPlaying ? "bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white border border-amber-500/20" : "bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white border border-green-500/20"}
                `,
                      children: S.isPlaying ? s.jsx(s0, {
                        size: E === "square" ? 16 : 20,
                        fill: "currentColor",
                        className: "opacity-90"
                      }) : s.jsx(u0, {
                        size: E === "square" ? 16 : 20,
                        fill: "currentColor",
                        className: "opacity-90"
                      })
                    }),
                    Ge && s.jsxs("div", {
                      className: `relative flex items-center gap-2 rounded-xl bg-neutral-900 border border-neutral-800 ${E === "square" ? "px-2 py-1" : "px-3 py-2"}`,
                      onMouseEnter: () => E === "square" && et(true),
                      onMouseLeave: () => et(false),
                      children: [
                        E === "square" ? s.jsx("button", {
                          onClick: () => {
                            Ce((r) => r === "speed" ? "size" : "speed"), Ie(false);
                          },
                          className: "text-[10px] font-medium text-neutral-400 hover:text-white transition-colors w-8 text-left",
                          children: xe === "speed" ? "Spd" : "Size"
                        }) : s.jsx("span", {
                          className: "text-xs text-neutral-400 font-medium",
                          children: "Speed"
                        }),
                        E === "square" && xe === "size" ? s.jsxs(s.Fragment, {
                          children: [
                            s.jsx("input", {
                              type: "range",
                              min: 1,
                              max: 50,
                              step: 1,
                              value: S.brushSize,
                              onChange: (r) => M((z) => ({
                                ...z,
                                brushSize: parseInt(r.target.value)
                              })),
                              className: "accent-amber-500 w-16"
                            }),
                            s.jsxs("span", {
                              className: "font-mono text-white text-right text-[10px] w-8",
                              children: [
                                S.brushSize,
                                "px"
                              ]
                            })
                          ]
                        }) : s.jsxs(s.Fragment, {
                          children: [
                            s.jsx("input", {
                              type: "range",
                              min: 0.5,
                              max: 5,
                              step: 0.1,
                              value: S.speed,
                              onChange: (r) => M((z) => ({
                                ...z,
                                speed: parseFloat(r.target.value)
                              })),
                              className: `accent-blue-500 ${E === "square" ? "w-16" : "w-24"}`
                            }),
                            s.jsxs("span", {
                              className: `font-mono text-white text-right ${E === "square" ? "text-[10px] w-8" : "text-xs w-10"}`,
                              children: [
                                S.speed.toFixed(1),
                                "x"
                              ]
                            })
                          ]
                        }),
                        E === "square" && ze && q && s.jsx("div", {
                          className: "absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 animate-fade-in",
                          children: s.jsxs("div", {
                            className: "relative bg-neutral-800 text-white text-[10px] px-2 py-1 rounded-md shadow-lg whitespace-nowrap",
                            children: [
                              s.jsx("div", {
                                className: "absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-800 rotate-45"
                              }),
                              "Click to toggle Size/Speed"
                            ]
                          })
                        })
                      ]
                    }),
                    Ge && s.jsxs("button", {
                      onClick: () => {
                        M((r) => ({
                          ...r,
                          openEdges: !r.openEdges
                        })), m("toggle-edges");
                      },
                      className: `
                   flex items-center gap-2 rounded-xl transition-all
                   ${E === "square" ? "px-2 py-1" : "px-3 py-2"}
                   ${S.openEdges ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/50" : "bg-neutral-900 text-neutral-400 border border-neutral-800 hover:text-white"}
                 `,
                      children: [
                        s.jsx(c0, {
                          size: E === "square" ? 14 : 16
                        }),
                        s.jsx("span", {
                          className: `font-medium ${E === "square" ? "text-[10px]" : "text-xs"}`,
                          children: "Open Edges"
                        })
                      ]
                    })
                  ]
                }),
                s.jsx("div", {
                  className: `flex-1 flex justify-center ${E === "square" ? "max-w-[140px]" : "max-w-[400px]"}`,
                  children: s.jsxs("button", {
                    ref: Mt,
                    onClick: () => Je("ELEMENTS", Mt),
                    className: `
                 w-full flex items-center rounded-xl border transition-all duration-200
                 ${E === "square" ? "h-8 gap-2 px-2" : "h-10 gap-3 px-3"}
                 ${(pe == null ? void 0 : pe.type) === "ELEMENTS" ? "bg-neutral-800 border-neutral-600 ring-1 ring-neutral-700" : "bg-neutral-800/40 border-neutral-700 hover:bg-neutral-800 hover:border-neutral-600"}
              `,
                    children: [
                      s.jsx("div", {
                        className: `shrink-0 rounded-md shadow-sm ring-1 ring-inset ring-black/20 flex items-center justify-center text-[10px] font-bold text-black/50 transition-colors ${E === "square" ? "w-5 h-5" : "w-6 h-6"}`,
                        style: {
                          backgroundColor: Ee.color,
                          backgroundSize: "cover",
                          backgroundPosition: "center"
                        },
                        children: Ee.label[0]
                      }),
                      s.jsxs("div", {
                        className: "flex flex-col items-start leading-none overflow-hidden flex-1 min-w-0",
                        children: [
                          s.jsx("span", {
                            className: `text-neutral-500 font-bold uppercase tracking-wider ${E === "square" ? "text-[8px]" : "text-[9px]"}`,
                            children: "Material"
                          }),
                          s.jsx("span", {
                            className: `font-medium text-white truncate w-full text-left ${E === "square" ? "text-xs" : "text-sm"}`,
                            children: Ee.label
                          })
                        ]
                      }),
                      s.jsx(i0, {
                        size: E === "square" ? 12 : 14,
                        className: `ml-1 text-neutral-500 shrink-0 transition-transform ${(pe == null ? void 0 : pe.type) === "ELEMENTS" ? "rotate-180" : ""}`
                      })
                    ]
                  })
                }),
                s.jsxs("div", {
                  className: `flex items-center shrink-0 ${E === "square" ? "gap-1" : "gap-2"}`,
                  children: [
                    Ge && s.jsxs("div", {
                      className: `flex items-center gap-0.5 rounded-xl bg-neutral-900 border border-neutral-800 ${E === "square" ? "px-0.5 py-0.5" : "px-1 py-1"}`,
                      children: [
                        s.jsx(qa, {
                          active: S.selectedTool === "brush",
                          onClick: () => X("brush"),
                          icon: s.jsx(ga, {
                            size: E === "square" ? 14 : 16
                          }),
                          compact: E === "square"
                        }),
                        s.jsx(qa, {
                          active: S.selectedTool === "line",
                          onClick: () => X("line"),
                          icon: s.jsx(En, {
                            size: E === "square" ? 14 : 16,
                            className: "rotate-90"
                          }),
                          compact: E === "square"
                        }),
                        s.jsx(qa, {
                          active: S.selectedTool === "select",
                          onClick: () => X("select"),
                          icon: s.jsx(zi, {
                            size: E === "square" ? 14 : 16
                          }),
                          compact: E === "square"
                        }),
                        s.jsx(qa, {
                          active: S.selectedTool === "eraser",
                          onClick: () => X("eraser"),
                          icon: s.jsx(Vs, {
                            size: E === "square" ? 14 : 16
                          }),
                          compact: E === "square"
                        }),
                        s.jsx(qa, {
                          active: S.selectedTool === "bucket",
                          onClick: () => X("bucket"),
                          icon: s.jsx(Nn, {
                            size: E === "square" ? 14 : 16
                          }),
                          compact: E === "square"
                        }),
                        s.jsx(qa, {
                          active: S.selectedTool === "eyedropper",
                          onClick: () => X("eyedropper"),
                          icon: s.jsx(Mi, {
                            size: E === "square" ? 14 : 16
                          }),
                          compact: E === "square"
                        }),
                        s.jsx(qa, {
                          active: S.selectedTool === "move",
                          onClick: () => X("move"),
                          icon: s.jsx(Qs, {
                            size: E === "square" ? 14 : 16
                          }),
                          compact: E === "square"
                        })
                      ]
                    }),
                    Ke && s.jsxs("div", {
                      className: "flex items-center gap-1 px-1 py-1 rounded-xl bg-neutral-900 border border-neutral-800",
                      children: [
                        s.jsx(nr, {
                          onClick: () => m("cut"),
                          icon: s.jsx(Zs, {
                            size: 16
                          }),
                          disabled: !W
                        }),
                        s.jsx(nr, {
                          onClick: () => m("copy"),
                          icon: s.jsx(Xs, {
                            size: 16
                          }),
                          disabled: !W
                        }),
                        s.jsx(nr, {
                          onClick: () => m("paste"),
                          icon: s.jsx(Gs, {
                            size: 16
                          }),
                          disabled: !K
                        })
                      ]
                    }),
                    Ke && s.jsxs("div", {
                      className: "flex items-center gap-1",
                      children: [
                        s.jsx(Ha, {
                          onClick: () => m("save"),
                          icon: s.jsx(e0, {
                            size: 18
                          }),
                          label: "Save"
                        }),
                        s.jsx(Ha, {
                          onClick: () => m("load"),
                          icon: s.jsx(t0, {
                            size: 18
                          }),
                          label: "Load"
                        }),
                        w || U || N ? s.jsx(Ha, {
                          onClick: () => m("share"),
                          icon: s.jsx(Hs, {
                            size: 18
                          }),
                          label: "Share"
                        }) : s.jsx(Ha, {
                          onClick: () => m("remix-disabled"),
                          icon: s.jsx(Hs, {
                            size: 18
                          }),
                          label: "Remix off",
                          disabled: true
                        }),
                        s.jsx(Ha, {
                          onClick: () => m("browse"),
                          icon: s.jsx(Id, {
                            size: 18
                          }),
                          label: "Browse"
                        }),
                        s.jsx(Ha, {
                          onClick: () => m("element-guide"),
                          icon: s.jsx(Fd, {
                            size: 18
                          }),
                          label: "Guide"
                        }),
                        s.jsx(Ha, {
                          onClick: () => m("about"),
                          icon: s.jsx(Pd, {
                            size: 18
                          }),
                          label: "About"
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      className: `flex items-center pl-2 ${E === "square" ? "gap-1" : "gap-2"} ${Ke ? "border-l border-neutral-800/50" : ""}`,
                      children: [
                        s.jsx("button", {
                          onClick: () => m("undo"),
                          className: `flex items-center justify-center rounded-xl transition-colors text-neutral-400 hover:text-white hover:bg-neutral-800 ${E === "square" ? "h-7 w-7" : "h-10 w-10"}`,
                          children: s.jsx(r0, {
                            size: E === "square" ? 14 : 18
                          })
                        }),
                        Ue && s.jsx("button", {
                          ref: xt,
                          onClick: () => Je("MORE", xt),
                          className: `
                      flex items-center justify-center rounded-xl transition-colors
                      ${E === "square" ? "h-7 w-7" : "h-10 w-10"}
                      ${(pe == null ? void 0 : pe.type) === "MORE" ? "bg-neutral-800 text-white" : "text-neutral-400 hover:text-white hover:bg-neutral-800"}
                    `,
                          children: (pe == null ? void 0 : pe.type) === "MORE" ? s.jsx(Xl, {
                            size: E === "square" ? 14 : 18
                          }) : s.jsx(Xm, {
                            size: E === "square" ? 14 : 18
                          })
                        })
                      ]
                    })
                  ]
                })
              ]
            }),
            pe && s.jsxs("div", {
              className: "fixed z-[70]",
              style: {
                top: pe.rect.bottom + 8,
                ...pe.type === "ELEMENTS" && E === "mobile" ? {
                  left: 0,
                  right: 0
                } : pe.type === "ELEMENTS" ? {
                  left: pe.rect.left
                } : {
                  right: window.innerWidth - pe.rect.right
                }
              },
              children: [
                pe.type === "ELEMENTS" && s.jsxs("div", {
                  className: `bg-neutral-900 backdrop-blur-2xl border-x border-b border-neutral-700 shadow-2xl overflow-hidden flex flex-col ring-1 ring-white/10 ${E === "mobile" ? "rounded-none border-t-0" : "w-[90vw] max-w-[360px] md:max-w-[480px] rounded-2xl border-t"}`,
                  style: E === "mobile" ? {
                    maxHeight: `calc(100vh - ${pe.rect.bottom + 8}px - ${He}px)`
                  } : void 0,
                  children: [
                    s.jsxs("div", {
                      className: "px-4 py-3 bg-white/5 border-b border-white/5 flex justify-between items-center shrink-0",
                      children: [
                        s.jsx("span", {
                          className: "text-[10px] font-bold text-neutral-400 uppercase tracking-widest",
                          children: "Select Material"
                        }),
                        s.jsxs("span", {
                          className: "text-[10px] text-neutral-600 font-mono",
                          children: [
                            d.length,
                            " ITEMS"
                          ]
                        })
                      ]
                    }),
                    s.jsx("div", {
                      className: `p-2 grid gap-2 overflow-y-auto overscroll-contain ${E === "mobile" ? "grid-cols-2" : "grid-cols-2 md:grid-cols-3 max-h-[60vh]"}`,
                      children: d.map((r) => {
                        const z = _e.has(r.id);
                        return s.jsxs("div", {
                          className: `
                              relative flex items-center gap-2.5 p-2 rounded-xl transition-all duration-150
                              ${S.selectedElement === r.id ? "bg-blue-600/20 ring-2 ring-blue-500 text-white" : "bg-neutral-800/50 hover:bg-neutral-700/70 text-neutral-300 hover:text-white ring-1 ring-transparent hover:ring-neutral-600"}
                            `,
                          children: [
                            s.jsxs("button", {
                              onClick: () => ae(r.id),
                              className: "flex items-center gap-2.5 flex-1 min-w-0",
                              children: [
                                s.jsx("div", {
                                  className: "w-8 h-8 shrink-0 rounded-lg shadow-md ring-1 ring-inset ring-black/30",
                                  style: {
                                    backgroundColor: r.color,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center"
                                  }
                                }),
                                s.jsx("span", {
                                  className: "text-xs font-medium truncate",
                                  children: r.label
                                })
                              ]
                            }),
                            Ve && s.jsx("button", {
                              onClick: (I) => {
                                I.stopPropagation(), Ve(r.id);
                              },
                              className: `shrink-0 p-1 rounded-md transition-colors ${z ? "text-yellow-400 hover:text-yellow-300" : "text-neutral-600 hover:text-neutral-400"}`,
                              "aria-label": z ? "Remove from favorites" : "Add to favorites",
                              children: s.jsx(hx, {
                                size: 14,
                                fill: z ? "currentColor" : "none"
                              })
                            })
                          ]
                        }, r.id);
                      })
                    })
                  ]
                }),
                pe.type === "MORE" && Ue && s.jsxs("div", {
                  className: "w-56 bg-neutral-900/95 backdrop-blur-xl border border-neutral-700 rounded-xl shadow-2xl p-1.5 ring-1 ring-white/10",
                  children: [
                    s.jsxs("div", {
                      children: [
                        s.jsx("div", {
                          className: "px-3 py-2 text-[10px] font-bold text-neutral-500 uppercase tracking-widest",
                          children: "Project"
                        }),
                        s.jsx(ul, {
                          icon: s.jsx(e0, {
                            size: 16
                          }),
                          label: "Save Scene",
                          onClick: () => {
                            m("save"), j();
                          }
                        }),
                        s.jsx(ul, {
                          icon: s.jsx(t0, {
                            size: 16
                          }),
                          label: "Load Scene",
                          onClick: () => {
                            m("load"), j();
                          }
                        }),
                        w || U || N ? s.jsx(ul, {
                          icon: s.jsx(Hs, {
                            size: 16
                          }),
                          label: "Share",
                          onClick: () => {
                            m("share"), j();
                          }
                        }) : s.jsx(ul, {
                          icon: s.jsx(Hs, {
                            size: 16
                          }),
                          label: "Remix Disabled",
                          onClick: () => {
                            m("remix-disabled"), j();
                          }
                        })
                      ]
                    }),
                    E !== "mobile" && s.jsxs("div", {
                      children: [
                        s.jsx("div", {
                          className: "my-1 border-t border-neutral-800"
                        }),
                        s.jsx("div", {
                          className: "px-3 py-2 text-[10px] font-bold text-neutral-500 uppercase tracking-widest",
                          children: "Edit"
                        }),
                        s.jsx(ul, {
                          icon: s.jsx(Zs, {
                            size: 16
                          }),
                          label: "Cut Selection",
                          onClick: () => {
                            m("cut"), j();
                          }
                        }),
                        s.jsx(ul, {
                          icon: s.jsx(Xs, {
                            size: 16
                          }),
                          label: "Copy Selection",
                          onClick: () => {
                            m("copy"), j();
                          }
                        }),
                        s.jsx(ul, {
                          icon: s.jsx(Gs, {
                            size: 16
                          }),
                          label: "Paste",
                          onClick: () => {
                            m("paste"), j();
                          }
                        }),
                        s.jsx(ul, {
                          icon: s.jsx(ur, {
                            size: 16
                          }),
                          label: "Clear Canvas",
                          onClick: () => {
                            m("clear"), j();
                          }
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsx("div", {
                          className: "my-1 border-t border-neutral-800"
                        }),
                        s.jsx("div", {
                          className: "px-3 py-2 text-[10px] font-bold text-neutral-500 uppercase tracking-widest",
                          children: "Info"
                        }),
                        s.jsx(ul, {
                          icon: s.jsx(Pd, {
                            size: 16
                          }),
                          label: "About",
                          onClick: () => {
                            m("about"), j();
                          }
                        }),
                        s.jsx(ul, {
                          icon: s.jsx(Fd, {
                            size: 16
                          }),
                          label: "Guide",
                          onClick: () => {
                            m("element-guide"), j();
                          }
                        }),
                        s.jsx(ul, {
                          icon: s.jsx(Id, {
                            size: 16
                          }),
                          label: "Browse Builds",
                          onClick: () => {
                            m("browse"), j();
                          }
                        })
                      ]
                    }),
                    J && s.jsxs("div", {
                      children: [
                        s.jsx("div", {
                          className: "my-1 border-t border-neutral-800"
                        }),
                        s.jsx("div", {
                          className: "px-3 py-2 text-[10px] font-bold text-amber-500 uppercase tracking-widest",
                          children: "Mod Tools"
                        }),
                        s.jsx(ul, {
                          icon: s.jsx(Zm, {
                            size: 16
                          }),
                          label: "Set Splash Image",
                          onClick: () => {
                            m("set-splash"), j();
                          }
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        })
      ]
    });
  }, qa = ({ active: S, onClick: M, icon: m, compact: d }) => s.jsx("button", {
    onClick: M,
    className: `rounded-md transition-all ${d ? "p-1.5" : "p-2"} ${S ? "bg-blue-600 text-white shadow-lg" : "text-neutral-400 hover:text-white hover:bg-neutral-800"}`,
    children: m
  }), nr = ({ onClick: S, icon: M, disabled: m }) => s.jsx("button", {
    onClick: S,
    disabled: m,
    className: `p-2 rounded-md transition-all ${m ? "text-neutral-600 cursor-not-allowed" : "text-neutral-400 hover:text-white hover:bg-neutral-800"}`,
    children: M
  }), Ha = ({ onClick: S, icon: M, label: m, hideLabelOnMobile: d, disabled: W }) => s.jsxs("button", {
    onClick: S,
    disabled: W,
    className: `
      h-10 px-3 flex items-center gap-2 rounded-xl transition-colors
      ${W ? "text-neutral-600 cursor-not-allowed" : "text-neutral-400 hover:bg-neutral-800 hover:text-white"}
    `,
    children: [
      M,
      s.jsx("span", {
        className: `text-xs font-medium ${d ? "hidden lg:inline" : "hidden md:hidden lg:inline"}`,
        children: m
      })
    ]
  }), ul = ({ icon: S, label: M, onClick: m, active: d }) => s.jsxs("button", {
    onClick: m,
    className: `w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${d ? "bg-neutral-800 text-white" : "text-neutral-300 hover:bg-neutral-800 hover:text-white"}`,
    children: [
      S,
      " ",
      M
    ]
  }), Ex = 1, zx = 24, Mx = 0.25, Tx = 4, _x = ({ state: S, setState: M, onAction: m, selection: d, hasClipboard: W, floatingPaste: K, layout: ce }) => {
    const w = (U) => {
      M((N) => ({
        ...N,
        selectedTool: U,
        ...U === "eraser" ? {
          selectedElement: 0
        } : {}
      })), m("tool-change");
    };
    return ce !== "mobile" ? null : s.jsx("div", {
      id: "bottom-bar",
      className: "fixed bottom-0 left-0 right-0 z-40 bg-neutral-900 border-t border-neutral-800 pb-[env(safe-area-inset-bottom)]",
      children: s.jsxs("div", {
        className: "flex flex-col gap-2 p-3",
        children: [
          s.jsxs("div", {
            className: "flex items-center gap-4 px-1",
            children: [
              s.jsxs("div", {
                className: "flex-1 flex flex-col gap-1",
                children: [
                  s.jsxs("div", {
                    className: "flex justify-between text-[10px] font-bold text-neutral-500 uppercase tracking-wider",
                    children: [
                      s.jsx("span", {
                        children: "Size"
                      }),
                      s.jsxs("span", {
                        className: "text-neutral-300",
                        children: [
                          S.brushSize,
                          "px"
                        ]
                      })
                    ]
                  }),
                  s.jsx("input", {
                    type: "range",
                    min: Ex,
                    max: zx,
                    step: 1,
                    value: S.brushSize,
                    onChange: (U) => M((N) => ({
                      ...N,
                      brushSize: parseInt(U.target.value)
                    })),
                    className: "w-full h-1.5 bg-neutral-800 rounded-full appearance-none accent-white"
                  })
                ]
              }),
              s.jsx("div", {
                className: "w-[1px] h-8 bg-neutral-800"
              }),
              s.jsxs("div", {
                className: "flex-1 flex flex-col gap-1",
                children: [
                  s.jsxs("div", {
                    className: "flex justify-between text-[10px] font-bold text-neutral-500 uppercase tracking-wider",
                    children: [
                      s.jsx("span", {
                        children: "Speed"
                      }),
                      s.jsxs("span", {
                        className: "text-amber-500",
                        children: [
                          S.speed,
                          "x"
                        ]
                      })
                    ]
                  }),
                  s.jsx("input", {
                    type: "range",
                    min: Mx,
                    max: Tx,
                    step: 0.25,
                    value: S.speed,
                    onChange: (U) => M((N) => ({
                      ...N,
                      speed: parseFloat(U.target.value)
                    })),
                    className: "w-full h-1.5 bg-neutral-800 rounded-full appearance-none accent-amber-500"
                  })
                ]
              })
            ]
          }),
          s.jsxs("div", {
            className: "flex items-center gap-2 overflow-x-auto hide-scrollbar py-2",
            children: [
              s.jsx(Ya, {
                active: S.selectedTool === "brush",
                onClick: () => w("brush"),
                icon: s.jsx(ga, {
                  size: 20
                }),
                label: "Brush"
              }),
              s.jsx(Ya, {
                active: S.selectedTool === "line",
                onClick: () => w("line"),
                icon: s.jsx(En, {
                  size: 20,
                  className: "rotate-90"
                }),
                label: "Line"
              }),
              s.jsx(Ya, {
                active: S.selectedTool === "select",
                onClick: () => w("select"),
                icon: s.jsx(zi, {
                  size: 20
                }),
                label: "Rect"
              }),
              s.jsx(Ya, {
                active: S.selectedTool === "eraser",
                onClick: () => w("eraser"),
                icon: s.jsx(Vs, {
                  size: 20
                }),
                label: "Erase",
                danger: true
              }),
              s.jsx(Ya, {
                active: S.selectedTool === "bucket",
                onClick: () => w("bucket"),
                icon: s.jsx(Nn, {
                  size: 20
                }),
                label: "Fill"
              }),
              s.jsx(Ya, {
                active: S.selectedTool === "eyedropper",
                onClick: () => w("eyedropper"),
                icon: s.jsx(Mi, {
                  size: 20
                }),
                label: "Pick"
              }),
              s.jsx("div", {
                className: "w-[1px] h-8 bg-neutral-800 shrink-0 mx-1"
              }),
              s.jsx(Ya, {
                active: S.selectedTool === "move",
                onClick: () => w("move"),
                icon: s.jsx(Qs, {
                  size: 20
                }),
                label: "Move",
                disabled: !K && !d
              })
            ]
          }),
          s.jsxs("div", {
            className: "flex items-center justify-between gap-2 pt-2 border-t border-neutral-800/50",
            children: [
              s.jsxs("div", {
                className: "flex items-center gap-1",
                children: [
                  s.jsx(Ls, {
                    onClick: () => {
                      M((U) => ({
                        ...U,
                        openEdges: !U.openEdges
                      })), m("toggle-edges");
                    },
                    active: S.openEdges,
                    icon: s.jsx(c0, {
                      size: 16
                    })
                  }),
                  s.jsx(Ls, {
                    onClick: () => m("cut"),
                    icon: s.jsx(Zs, {
                      size: 16
                    }),
                    disabled: !d
                  }),
                  s.jsx(Ls, {
                    onClick: () => m("copy"),
                    icon: s.jsx(Xs, {
                      size: 16
                    }),
                    disabled: !d
                  }),
                  s.jsx(Ls, {
                    onClick: () => m("paste"),
                    icon: s.jsx(Gs, {
                      size: 16
                    }),
                    disabled: !W
                  })
                ]
              }),
              s.jsxs("button", {
                onClick: () => m("clear"),
                className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-500 border border-red-500/20 text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform",
                children: [
                  s.jsx(ur, {
                    size: 14
                  }),
                  " Clear"
                ]
              })
            ]
          })
        ]
      })
    });
  }, Ya = ({ active: S, onClick: M, icon: m, label: d, danger: W, disabled: K }) => s.jsxs("button", {
    onClick: M,
    disabled: K,
    className: `
      flex flex-col items-center justify-center gap-1 min-w-[3.5rem] h-14 rounded-xl transition-all active:scale-95 shrink-0
      ${K ? "bg-neutral-800/50 text-neutral-600 cursor-not-allowed" : S ? W ? "bg-red-500/20 text-red-400 ring-1 ring-red-500/50" : "bg-blue-600 text-white shadow-lg ring-1 ring-blue-400" : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white"}
    `,
    children: [
      m,
      s.jsx("span", {
        className: "text-[9px] font-bold uppercase tracking-tight",
        children: d
      })
    ]
  }), Ls = ({ active: S, onClick: M, icon: m, disabled: d }) => s.jsx("button", {
    onClick: M,
    disabled: d,
    className: `
      w-9 h-9 flex items-center justify-center rounded-lg transition-all active:scale-95
      ${d ? "bg-neutral-800/30 text-neutral-600 cursor-not-allowed" : S ? "bg-indigo-500/20 text-indigo-400 ring-1 ring-indigo-500/50" : "bg-neutral-800/50 text-neutral-400 hover:bg-neutral-800 hover:text-white"}
    `,
    children: m
  }), Cx = ({ isOpen: S, onClose: M, elements: m, speciesInfo: d, speciesReactions: W, toolsInfo: K = [], clipboardInfo: ce = [] }) => {
    var _a, _b;
    const [w, U] = Y.useState("howtoplay"), [N, J] = Y.useState(((_a = m[0]) == null ? void 0 : _a.id) ?? 2), [Se, Re] = Y.useState(((_b = K[0]) == null ? void 0 : _b.id) ?? "brush"), [E, _e] = Y.useState(""), [Ve, Ge] = Y.useState(false);
    if (Y.useEffect(() => {
      S && (Ge(false), _e(""), U("howtoplay"));
    }, [
      S
    ]), !S) return null;
    const Ke = m.find((q) => q.id === N) || m[0], Ue = [
      ...K,
      ...ce
    ].find((q) => q.id === Se) || K[0], pe = m.filter((q) => q.label.toLowerCase().includes(E.toLowerCase())), We = [
      ...K,
      ...ce
    ].filter((q) => q.name.toLowerCase().includes(E.toLowerCase())), xe = (q) => {
      J(q), Ge(true);
    }, Ce = (q) => {
      Re(q), Ge(true);
    }, ze = (q) => {
      U(q), Ge(false), _e("");
    }, Ie = (q, et = 20) => {
      const He = {
        size: et
      };
      switch (q) {
        case "Brush":
          return s.jsx(ga, {
            ...He
          });
        case "Slash":
          return s.jsx(En, {
            ...He,
            className: "rotate-90"
          });
        case "Square":
          return s.jsx(zi, {
            ...He
          });
        case "Eraser":
          return s.jsx(Vs, {
            ...He
          });
        case "PaintBucket":
          return s.jsx(Nn, {
            ...He
          });
        case "Pipette":
          return s.jsx(Mi, {
            ...He
          });
        case "Move":
          return s.jsx(Qs, {
            ...He
          });
        case "Scissors":
          return s.jsx(Zs, {
            ...He
          });
        case "Copy":
          return s.jsx(Xs, {
            ...He
          });
        case "Clipboard":
          return s.jsx(Gs, {
            ...He
          });
        default:
          return s.jsx(ga, {
            ...He
          });
      }
    };
    return s.jsx("div", {
      className: "fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex justify-center items-center md:block md:bg-neutral-900",
      children: s.jsxs("div", {
        className: "fixed inset-0 bg-neutral-900 text-white flex flex-row overflow-hidden animate-in fade-in duration-200",
        children: [
          s.jsxs("div", {
            className: `
          flex flex-col h-full bg-neutral-950 border-r border-neutral-800
          w-full md:w-80 lg:w-96 shrink-0
          absolute md:relative inset-0 z-10
          ${Ve ? "translate-x-[-100%] md:translate-x-0" : "translate-x-0"}
          transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
        `,
            children: [
              s.jsxs("div", {
                className: "md:hidden flex items-center justify-between p-4 border-b border-neutral-800 bg-neutral-950",
                children: [
                  s.jsx("span", {
                    className: "font-bold text-lg tracking-tight",
                    children: "Guide"
                  }),
                  s.jsx("button", {
                    onClick: M,
                    className: "p-2 bg-neutral-800 rounded-full hover:bg-neutral-700 active:scale-95 transition-transform",
                    children: s.jsx(Xl, {
                      size: 20
                    })
                  })
                ]
              }),
              s.jsxs("div", {
                className: "hidden md:flex items-center justify-between p-4 border-b border-neutral-800 bg-neutral-950",
                children: [
                  s.jsx("span", {
                    className: "font-bold text-lg tracking-tight",
                    children: "Guide"
                  }),
                  s.jsx("button", {
                    onClick: M,
                    className: "p-2 bg-neutral-800 rounded-full hover:bg-neutral-700 active:scale-95 transition-transform",
                    children: s.jsx(Xl, {
                      size: 20
                    })
                  })
                ]
              }),
              s.jsxs("div", {
                className: "flex border-b border-neutral-800 bg-neutral-950",
                children: [
                  s.jsxs("button", {
                    onClick: () => ze("howtoplay"),
                    className: `flex-1 px-4 py-3 text-sm font-semibold transition-colors relative ${w === "howtoplay" ? "text-white bg-neutral-900" : "text-neutral-400 hover:text-white hover:bg-neutral-900/50"}`,
                    children: [
                      "How to Play",
                      w === "howtoplay" && s.jsx("div", {
                        className: "absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                      })
                    ]
                  }),
                  s.jsxs("button", {
                    onClick: () => ze("elements"),
                    className: `flex-1 px-4 py-3 text-sm font-semibold transition-colors relative ${w === "elements" ? "text-white bg-neutral-900" : "text-neutral-400 hover:text-white hover:bg-neutral-900/50"}`,
                    children: [
                      "Elements",
                      w === "elements" && s.jsx("div", {
                        className: "absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                      })
                    ]
                  }),
                  s.jsxs("button", {
                    onClick: () => ze("tools"),
                    className: `flex-1 px-4 py-3 text-sm font-semibold transition-colors relative ${w === "tools" ? "text-white bg-neutral-900" : "text-neutral-400 hover:text-white hover:bg-neutral-900/50"}`,
                    children: [
                      "Tools",
                      w === "tools" && s.jsx("div", {
                        className: "absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                      })
                    ]
                  })
                ]
              }),
              w !== "howtoplay" && s.jsx("div", {
                className: "p-4 border-b border-neutral-800",
                children: s.jsxs("div", {
                  className: "relative group",
                  children: [
                    s.jsx(nx, {
                      className: "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-blue-500 transition-colors",
                      size: 16
                    }),
                    s.jsx("input", {
                      type: "text",
                      placeholder: "Search elements...",
                      value: E,
                      onChange: (q) => _e(q.target.value),
                      className: "w-full bg-neutral-900 border border-neutral-700 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-neutral-600"
                    })
                  ]
                })
              }),
              w === "howtoplay" && s.jsx("div", {
                className: "flex-1 overflow-y-auto p-6 custom-scrollbar",
                children: s.jsxs("div", {
                  className: "space-y-6 text-neutral-300",
                  children: [
                    s.jsxs("div", {
                      children: [
                        s.jsx("h3", {
                          className: "text-lg font-bold text-white mb-3",
                          children: "Welcome to Pixel Sandbox!"
                        }),
                        s.jsx("p", {
                          className: "text-sm leading-relaxed",
                          children: "This is a falling sand physics simulation where you can create, experiment, and watch elements interact in real-time."
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "border-t border-neutral-800 pt-4",
                      children: [
                        s.jsx("h4", {
                          className: "text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3",
                          children: "Quick Start Guide"
                        }),
                        s.jsxs("div", {
                          className: "space-y-3 text-sm",
                          children: [
                            s.jsxs("div", {
                              children: [
                                s.jsx("p", {
                                  className: "font-semibold text-white mb-1",
                                  children: "1. Select a Material"
                                }),
                                s.jsx("p", {
                                  className: "text-neutral-400 text-xs leading-relaxed",
                                  children: "Click the element picker in the top bar to choose from sand, water, fire, and many more materials."
                                })
                              ]
                            }),
                            s.jsxs("div", {
                              children: [
                                s.jsx("p", {
                                  className: "font-semibold text-white mb-1",
                                  children: "2. Choose a Tool"
                                }),
                                s.jsxs("div", {
                                  className: "text-neutral-400 text-xs leading-relaxed space-y-1.5",
                                  children: [
                                    s.jsxs("div", {
                                      className: "flex items-center gap-2",
                                      children: [
                                        s.jsx("div", {
                                          className: "w-5 h-5 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center shrink-0",
                                          children: s.jsx(ga, {
                                            size: 12,
                                            className: "text-neutral-400"
                                          })
                                        }),
                                        s.jsx("span", {
                                          children: "Brush (B) to paint"
                                        })
                                      ]
                                    }),
                                    s.jsxs("div", {
                                      className: "flex items-center gap-2",
                                      children: [
                                        s.jsx("div", {
                                          className: "w-5 h-5 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center shrink-0",
                                          children: s.jsx(En, {
                                            size: 12,
                                            className: "text-neutral-400 rotate-90"
                                          })
                                        }),
                                        s.jsx("span", {
                                          children: "Line (L) for straight lines"
                                        })
                                      ]
                                    }),
                                    s.jsxs("div", {
                                      className: "flex items-center gap-2",
                                      children: [
                                        s.jsx("div", {
                                          className: "w-5 h-5 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center shrink-0",
                                          children: s.jsx(zi, {
                                            size: 12,
                                            className: "text-neutral-400"
                                          })
                                        }),
                                        s.jsx("span", {
                                          children: "Rectangle (R) for selecting"
                                        })
                                      ]
                                    }),
                                    s.jsxs("div", {
                                      className: "flex items-center gap-2",
                                      children: [
                                        s.jsx("div", {
                                          className: "w-5 h-5 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center shrink-0",
                                          children: s.jsx(Nn, {
                                            size: 12,
                                            className: "text-neutral-400"
                                          })
                                        }),
                                        s.jsx("span", {
                                          children: "Fill (F) for enclosed areas"
                                        })
                                      ]
                                    })
                                  ]
                                })
                              ]
                            }),
                            s.jsxs("div", {
                              children: [
                                s.jsx("p", {
                                  className: "font-semibold text-white mb-1",
                                  children: "3. Draw on Canvas"
                                }),
                                s.jsx("p", {
                                  className: "text-neutral-400 text-xs leading-relaxed",
                                  children: "Click and drag on the canvas to place your selected material. Watch as physics takes over!"
                                })
                              ]
                            }),
                            s.jsxs("div", {
                              children: [
                                s.jsx("p", {
                                  className: "font-semibold text-white mb-1",
                                  children: "4. Experiment!"
                                }),
                                s.jsx("p", {
                                  className: "text-neutral-400 text-xs leading-relaxed",
                                  children: "Try mixing elements, creating structures, or just watching the chaos unfold. There's no wrong way to play!"
                                })
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "border-t border-neutral-800 pt-4",
                      children: [
                        s.jsx("h4", {
                          className: "text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3",
                          children: "Essential Controls"
                        }),
                        s.jsxs("div", {
                          className: "space-y-2 text-xs",
                          children: [
                            s.jsxs("div", {
                              className: "flex justify-between items-center gap-2",
                              children: [
                                s.jsx("span", {
                                  className: "text-neutral-300",
                                  children: "Brush Tool"
                                }),
                                s.jsxs("div", {
                                  className: "flex items-center gap-1.5",
                                  children: [
                                    s.jsx("div", {
                                      className: "px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center",
                                      children: s.jsx(ga, {
                                        size: 12,
                                        className: "text-neutral-400"
                                      })
                                    }),
                                    s.jsx("kbd", {
                                      className: "px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 font-mono text-neutral-400",
                                      children: "B"
                                    })
                                  ]
                                })
                              ]
                            }),
                            s.jsxs("div", {
                              className: "flex justify-between items-center gap-2",
                              children: [
                                s.jsx("span", {
                                  className: "text-neutral-300",
                                  children: "Eraser"
                                }),
                                s.jsxs("div", {
                                  className: "flex items-center gap-1.5",
                                  children: [
                                    s.jsx("div", {
                                      className: "px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center",
                                      children: s.jsx(Vs, {
                                        size: 12,
                                        className: "text-neutral-400"
                                      })
                                    }),
                                    s.jsx("kbd", {
                                      className: "px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 font-mono text-neutral-400",
                                      children: "E"
                                    })
                                  ]
                                })
                              ]
                            }),
                            s.jsxs("div", {
                              className: "flex justify-between items-center gap-2",
                              children: [
                                s.jsx("span", {
                                  className: "text-neutral-300",
                                  children: "Undo"
                                }),
                                s.jsxs("div", {
                                  className: "flex items-center gap-1.5",
                                  children: [
                                    s.jsx("div", {
                                      className: "px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center",
                                      children: s.jsx(r0, {
                                        size: 12,
                                        className: "text-neutral-400"
                                      })
                                    }),
                                    s.jsx("kbd", {
                                      className: "px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 font-mono text-neutral-400",
                                      children: "Ctrl+Z"
                                    })
                                  ]
                                })
                              ]
                            }),
                            s.jsxs("div", {
                              className: "flex justify-between items-center gap-2",
                              children: [
                                s.jsx("span", {
                                  className: "text-neutral-300",
                                  children: "Play/Pause"
                                }),
                                s.jsxs("div", {
                                  className: "flex items-center gap-1.5",
                                  children: [
                                    s.jsx("div", {
                                      className: "px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center",
                                      children: s.jsx(u0, {
                                        size: 12,
                                        fill: "currentColor",
                                        className: "text-neutral-400 opacity-90"
                                      })
                                    }),
                                    s.jsx("div", {
                                      className: "px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center",
                                      children: s.jsx(s0, {
                                        size: 12,
                                        fill: "currentColor",
                                        className: "text-neutral-400 opacity-90"
                                      })
                                    }),
                                    s.jsx("kbd", {
                                      className: "px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 font-mono text-neutral-400",
                                      children: "P"
                                    })
                                  ]
                                })
                              ]
                            }),
                            s.jsxs("div", {
                              className: "flex justify-between items-center gap-2",
                              children: [
                                s.jsx("span", {
                                  className: "text-neutral-300",
                                  children: "Brush Size"
                                }),
                                s.jsxs("div", {
                                  className: "flex items-center gap-1.5",
                                  children: [
                                    s.jsx("div", {
                                      className: "px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center",
                                      children: s.jsx(cx, {
                                        size: 12,
                                        className: "text-neutral-400"
                                      })
                                    }),
                                    s.jsx("kbd", {
                                      className: "px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 font-mono text-neutral-400",
                                      children: "[ ]"
                                    })
                                  ]
                                })
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "border-t border-neutral-800 pt-4",
                      children: [
                        s.jsx("h4", {
                          className: "text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3",
                          children: "Pro Tips"
                        }),
                        s.jsxs("ul", {
                          className: "space-y-2 text-xs text-neutral-400",
                          children: [
                            s.jsxs("li", {
                              className: "flex gap-2",
                              children: [
                                s.jsx("span", {
                                  className: "text-blue-400 shrink-0",
                                  children: "\u2022"
                                }),
                                s.jsx("span", {
                                  children: "Pause (P) to build complex structures without physics interfering"
                                })
                              ]
                            }),
                            s.jsxs("li", {
                              className: "flex gap-2",
                              children: [
                                s.jsx("span", {
                                  className: "text-blue-400 shrink-0",
                                  children: "\u2022"
                                }),
                                s.jsx("span", {
                                  children: "Use Rectangle tool to select, copy, and paste areas"
                                })
                              ]
                            }),
                            s.jsxs("li", {
                              className: "flex gap-2",
                              children: [
                                s.jsx("span", {
                                  className: "text-blue-400 shrink-0",
                                  children: "\u2022"
                                }),
                                s.jsx("span", {
                                  children: "Eyedropper (I) lets you pick any element from the canvas"
                                })
                              ]
                            }),
                            s.jsxs("li", {
                              className: "flex gap-2",
                              children: [
                                s.jsx("span", {
                                  className: "text-blue-400 shrink-0",
                                  children: "\u2022"
                                }),
                                s.jsx("span", {
                                  children: "Save your creations to share with the community!"
                                })
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    s.jsx("div", {
                      className: "border-t border-neutral-800 pt-4",
                      children: s.jsxs("p", {
                        className: "text-xs text-neutral-500 leading-relaxed",
                        children: [
                          "Scroll right to see the complete guide with detailed tool descriptions, keyboard shortcuts, and advanced tips. Check out the ",
                          s.jsx("span", {
                            className: "text-white font-semibold",
                            children: "Elements"
                          }),
                          " and ",
                          s.jsx("span", {
                            className: "text-white font-semibold",
                            children: "Tools"
                          }),
                          " tabs for in-depth information!"
                        ]
                      })
                    })
                  ]
                })
              }),
              w === "elements" && s.jsxs("div", {
                className: "flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar",
                children: [
                  pe.map((q) => s.jsxs("button", {
                    onClick: () => xe(q.id),
                    className: `
                    w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-left group
                    ${N === q.id ? "bg-neutral-800 shadow-md ring-1 ring-neutral-700 md:bg-neutral-800" : "hover:bg-neutral-900 text-neutral-400 hover:text-white"}
                  `,
                    children: [
                      s.jsx("div", {
                        className: "w-10 h-10 rounded-lg shadow-sm shrink-0 transition-transform group-hover:scale-105",
                        style: {
                          backgroundColor: q.color,
                          backgroundSize: "cover",
                          backgroundPosition: "center"
                        }
                      }),
                      s.jsxs("div", {
                        className: "flex flex-col min-w-0 flex-1",
                        children: [
                          s.jsx("span", {
                            className: `text-sm font-semibold truncate ${N === q.id ? "text-white" : "text-inherit"}`,
                            children: q.label
                          }),
                          s.jsxs("span", {
                            className: "text-xs text-neutral-500 truncate",
                            children: [
                              (d[q.id] || q.description || "").substring(0, 40),
                              "..."
                            ]
                          })
                        ]
                      }),
                      s.jsx(ir, {
                        size: 16,
                        className: "text-neutral-600 md:hidden"
                      })
                    ]
                  }, q.id)),
                  pe.length === 0 && s.jsx("div", {
                    className: "p-8 text-center text-neutral-500 text-sm",
                    children: "No elements found."
                  })
                ]
              }),
              w === "tools" && s.jsxs("div", {
                className: "flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar",
                children: [
                  We.map((q) => s.jsxs("button", {
                    onClick: () => Ce(q.id),
                    className: `
                    w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-left group
                    ${Se === q.id ? "bg-neutral-800 shadow-md ring-1 ring-neutral-700 md:bg-neutral-800" : "hover:bg-neutral-900 text-neutral-400 hover:text-white"}
                  `,
                    children: [
                      s.jsx("div", {
                        className: "w-10 h-10 rounded-lg shadow-sm shrink-0 transition-transform group-hover:scale-105 bg-neutral-800 flex items-center justify-center text-neutral-400",
                        children: Ie(q.icon, 20)
                      }),
                      s.jsxs("div", {
                        className: "flex flex-col min-w-0 flex-1",
                        children: [
                          s.jsx("span", {
                            className: `text-sm font-semibold truncate ${Se === q.id ? "text-white" : "text-inherit"}`,
                            children: q.name
                          }),
                          s.jsxs("span", {
                            className: "text-xs text-neutral-500 truncate",
                            children: [
                              "Keyboard: ",
                              q.keyboard
                            ]
                          })
                        ]
                      }),
                      s.jsx(ir, {
                        size: 16,
                        className: "text-neutral-600 md:hidden"
                      })
                    ]
                  }, q.id)),
                  We.length === 0 && s.jsx("div", {
                    className: "p-8 text-center text-neutral-500 text-sm",
                    children: "No tools found."
                  })
                ]
              })
            ]
          }),
          s.jsxs("div", {
            className: `
          flex flex-col h-full bg-neutral-900
          w-full md:flex-1
          absolute md:relative inset-0 z-20 md:z-0
          transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${Ve ? "translate-x-0" : "translate-x-full md:translate-x-0"}
        `,
            children: [
              s.jsxs("div", {
                className: "md:hidden flex items-center justify-between p-4 border-b border-neutral-800 bg-neutral-900 shrink-0",
                children: [
                  s.jsxs("div", {
                    className: "flex items-center gap-2",
                    children: [
                      s.jsx("button", {
                        onClick: () => Ge(false),
                        className: "p-2 -ml-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-full active:scale-95 transition-all",
                        children: s.jsx(Am, {
                          size: 20
                        })
                      }),
                      s.jsx("span", {
                        className: "font-bold text-lg tracking-tight",
                        children: w === "howtoplay" ? "How to Play" : w === "elements" ? Ke == null ? void 0 : Ke.label : Ue == null ? void 0 : Ue.name
                      })
                    ]
                  }),
                  s.jsx("button", {
                    onClick: M,
                    className: "p-2 bg-neutral-800 rounded-full hover:bg-neutral-700 active:scale-95 transition-transform",
                    children: s.jsx(Xl, {
                      size: 20
                    })
                  })
                ]
              }),
              s.jsx("button", {
                onClick: M,
                className: "hidden md:flex absolute top-6 right-6 z-20 p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-full transition-colors",
                children: s.jsx(Xl, {
                  size: 24
                })
              }),
              s.jsxs("div", {
                className: "flex-1 overflow-y-auto p-6 md:p-12 max-w-4xl mx-auto w-full custom-scrollbar",
                children: [
                  w === "howtoplay" && s.jsxs(s.Fragment, {
                    children: [
                      s.jsxs("div", {
                        className: "mb-8 animate-in slide-in-from-bottom-4 duration-500",
                        children: [
                          s.jsx("h1", {
                            className: "text-3xl md:text-5xl font-bold tracking-tight mb-3 text-white",
                            children: "How to Play"
                          }),
                          s.jsx("p", {
                            className: "text-lg text-neutral-400",
                            children: "Learn the basics of Pixel Sandbox and start creating!"
                          })
                        ]
                      }),
                      s.jsxs("div", {
                        className: "bg-neutral-800/30 border border-neutral-800 rounded-2xl p-6 md:p-8 mb-8 backdrop-blur-sm animate-in slide-in-from-bottom-5 duration-500 delay-100",
                        children: [
                          s.jsxs("h2", {
                            className: "text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4 flex items-center gap-2",
                            children: [
                              s.jsx(Ys, {
                                size: 14,
                                className: "text-amber-500"
                              }),
                              " Getting Started"
                            ]
                          }),
                          s.jsxs("div", {
                            className: "space-y-4 text-neutral-200",
                            children: [
                              s.jsx("p", {
                                className: "leading-relaxed",
                                children: "Pixel Sandbox is a physics-based sandbox where elements fall, flow, burn, and interact with each other. Your goal is to experiment, create interesting patterns, and discover how different materials behave."
                              }),
                              s.jsx("p", {
                                className: "leading-relaxed",
                                children: s.jsx("strong", {
                                  className: "text-white",
                                  children: "Basic Controls:"
                                })
                              }),
                              s.jsxs("ul", {
                                className: "list-disc list-inside space-y-2 ml-2",
                                children: [
                                  s.jsxs("li", {
                                    children: [
                                      s.jsx("strong", {
                                        className: "text-white",
                                        children: "Click and drag"
                                      }),
                                      " on the canvas to paint with the selected element"
                                    ]
                                  }),
                                  s.jsxs("li", {
                                    children: [
                                      s.jsx("strong", {
                                        className: "text-white",
                                        children: "Select materials"
                                      }),
                                      " from the element picker in the top bar"
                                    ]
                                  }),
                                  s.jsxs("li", {
                                    children: [
                                      s.jsx("strong", {
                                        className: "text-white",
                                        children: "Choose tools"
                                      }),
                                      " from the toolbar to draw, erase, fill, or select areas"
                                    ]
                                  }),
                                  s.jsxs("li", {
                                    children: [
                                      s.jsx("strong", {
                                        className: "text-white",
                                        children: "Play/Pause"
                                      }),
                                      " the simulation with the button in the top-right corner"
                                    ]
                                  })
                                ]
                              })
                            ]
                          })
                        ]
                      }),
                      s.jsxs("div", {
                        className: "mb-8 animate-in slide-in-from-bottom-5 duration-500 delay-200",
                        children: [
                          s.jsxs("h2", {
                            className: "text-xs font-bold text-neutral-500 uppercase tracking-widest mb-6 flex items-center gap-2",
                            children: [
                              s.jsx(ga, {
                                size: 14,
                                className: "text-blue-500"
                              }),
                              " Tools Overview"
                            ]
                          }),
                          s.jsxs("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                            children: [
                              s.jsxs("div", {
                                className: "p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsxs("div", {
                                    className: "flex items-center gap-3 mb-2",
                                    children: [
                                      s.jsx("div", {
                                        className: "w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center",
                                        children: s.jsx(ga, {
                                          size: 16,
                                          className: "text-neutral-400"
                                        })
                                      }),
                                      s.jsx("h3", {
                                        className: "font-bold text-white",
                                        children: "Brush (B)"
                                      })
                                    ]
                                  }),
                                  s.jsx("p", {
                                    className: "text-sm text-neutral-400",
                                    children: "Paint freehand with the selected element. Adjust size with [ and ] keys."
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsxs("div", {
                                    className: "flex items-center gap-3 mb-2",
                                    children: [
                                      s.jsx("div", {
                                        className: "w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center",
                                        children: s.jsx(En, {
                                          size: 16,
                                          className: "text-neutral-400 rotate-90"
                                        })
                                      }),
                                      s.jsx("h3", {
                                        className: "font-bold text-white",
                                        children: "Line (L)"
                                      })
                                    ]
                                  }),
                                  s.jsx("p", {
                                    className: "text-sm text-neutral-400",
                                    children: "Draw straight lines between two points."
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsxs("div", {
                                    className: "flex items-center gap-3 mb-2",
                                    children: [
                                      s.jsx("div", {
                                        className: "w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center",
                                        children: s.jsx(zi, {
                                          size: 16,
                                          className: "text-neutral-400"
                                        })
                                      }),
                                      s.jsx("h3", {
                                        className: "font-bold text-white",
                                        children: "Rectangle (R)"
                                      })
                                    ]
                                  }),
                                  s.jsx("p", {
                                    className: "text-sm text-neutral-400",
                                    children: "Draw rectangles or select areas for copy/cut/paste operations."
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsxs("div", {
                                    className: "flex items-center gap-3 mb-2",
                                    children: [
                                      s.jsx("div", {
                                        className: "w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center",
                                        children: s.jsx(Nn, {
                                          size: 16,
                                          className: "text-neutral-400"
                                        })
                                      }),
                                      s.jsx("h3", {
                                        className: "font-bold text-white",
                                        children: "Fill (F)"
                                      })
                                    ]
                                  }),
                                  s.jsx("p", {
                                    className: "text-sm text-neutral-400",
                                    children: "Fill enclosed areas with the selected element."
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsxs("div", {
                                    className: "flex items-center gap-3 mb-2",
                                    children: [
                                      s.jsx("div", {
                                        className: "w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center",
                                        children: s.jsx(Mi, {
                                          size: 16,
                                          className: "text-neutral-400"
                                        })
                                      }),
                                      s.jsx("h3", {
                                        className: "font-bold text-white",
                                        children: "Eyedropper (I)"
                                      })
                                    ]
                                  }),
                                  s.jsx("p", {
                                    className: "text-sm text-neutral-400",
                                    children: "Click any element on the canvas to select it as your active material."
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsxs("div", {
                                    className: "flex items-center gap-3 mb-2",
                                    children: [
                                      s.jsx("div", {
                                        className: "w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center",
                                        children: s.jsx(Qs, {
                                          size: 16,
                                          className: "text-neutral-400"
                                        })
                                      }),
                                      s.jsx("h3", {
                                        className: "font-bold text-white",
                                        children: "Pan (Space)"
                                      })
                                    ]
                                  }),
                                  s.jsx("p", {
                                    className: "text-sm text-neutral-400",
                                    children: "Move around the canvas. Hold Space or use this tool to pan the view."
                                  })
                                ]
                              })
                            ]
                          })
                        ]
                      }),
                      s.jsxs("div", {
                        className: "mb-8 animate-in slide-in-from-bottom-5 duration-500 delay-300",
                        children: [
                          s.jsxs("h2", {
                            className: "text-xs font-bold text-neutral-500 uppercase tracking-widest mb-6 flex items-center gap-2",
                            children: [
                              s.jsx(lr, {
                                size: 14,
                                className: "text-yellow-500"
                              }),
                              " Keyboard Shortcuts"
                            ]
                          }),
                          s.jsxs("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 gap-3",
                            children: [
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Brush Tool"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "B"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Line Tool"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "L"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Rectangle Tool"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "R"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Fill Tool"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "F"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Eyedropper"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "I"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Eraser"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "E"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Increase Brush Size"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "]"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Decrease Brush Size"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "["
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Undo"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "Ctrl+Z"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Copy Selection"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "Ctrl+C"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Cut Selection"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "Ctrl+X"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Paste"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "Ctrl+V"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Pan View"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "Space"
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("span", {
                                    className: "text-sm text-neutral-300",
                                    children: "Play/Pause"
                                  }),
                                  s.jsx("kbd", {
                                    className: "px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-400",
                                    children: "P"
                                  })
                                ]
                              })
                            ]
                          })
                        ]
                      }),
                      s.jsxs("div", {
                        className: "mb-8 animate-in slide-in-from-bottom-5 duration-500 delay-400",
                        children: [
                          s.jsxs("h2", {
                            className: "text-xs font-bold text-neutral-500 uppercase tracking-widest mb-6 flex items-center gap-2",
                            children: [
                              s.jsx(lr, {
                                size: 14,
                                className: "text-yellow-500"
                              }),
                              " Tips & Tricks"
                            ]
                          }),
                          s.jsxs("div", {
                            className: "space-y-3",
                            children: [
                              s.jsxs("div", {
                                className: "flex gap-3 p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("div", {
                                    className: "w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5",
                                    children: "1"
                                  }),
                                  s.jsxs("p", {
                                    className: "text-sm text-neutral-300 leading-relaxed flex-1",
                                    children: [
                                      s.jsx("strong", {
                                        className: "text-white",
                                        children: "Experiment with combinations:"
                                      }),
                                      " Try mixing different elements like water and lava, or fire and wood to see what happens!"
                                    ]
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex gap-3 p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("div", {
                                    className: "w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5",
                                    children: "2"
                                  }),
                                  s.jsxs("p", {
                                    className: "text-sm text-neutral-300 leading-relaxed flex-1",
                                    children: [
                                      s.jsx("strong", {
                                        className: "text-white",
                                        children: "Use the Rectangle tool for selections:"
                                      }),
                                      " Draw a rectangle to select an area, then use Cut (Ctrl+X), Copy (Ctrl+C), or Paste (Ctrl+V) to move elements around."
                                    ]
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex gap-3 p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("div", {
                                    className: "w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5",
                                    children: "3"
                                  }),
                                  s.jsxs("p", {
                                    className: "text-sm text-neutral-300 leading-relaxed flex-1",
                                    children: [
                                      s.jsx("strong", {
                                        className: "text-white",
                                        children: "Pause to build:"
                                      }),
                                      " Press P or click the pause button to freeze the simulation while you create complex structures."
                                    ]
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex gap-3 p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("div", {
                                    className: "w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5",
                                    children: "4"
                                  }),
                                  s.jsxs("p", {
                                    className: "text-sm text-neutral-300 leading-relaxed flex-1",
                                    children: [
                                      s.jsx("strong", {
                                        className: "text-white",
                                        children: "Save your creations:"
                                      }),
                                      " Use the Save button in the top menu to save your work and share it with others!"
                                    ]
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex gap-3 p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                                children: [
                                  s.jsx("div", {
                                    className: "w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5",
                                    children: "5"
                                  }),
                                  s.jsxs("p", {
                                    className: "text-sm text-neutral-300 leading-relaxed flex-1",
                                    children: [
                                      s.jsx("strong", {
                                        className: "text-white",
                                        children: "Explore the Elements tab:"
                                      }),
                                      " Each element has unique properties and reactions. Check the Elements tab to learn what each material does!"
                                    ]
                                  })
                                ]
                              })
                            ]
                          })
                        ]
                      }),
                      s.jsx("div", {
                        className: "h-10"
                      })
                    ]
                  }),
                  w === "elements" && s.jsxs(s.Fragment, {
                    children: [
                      s.jsxs("div", {
                        className: "flex items-start gap-6 mb-8 animate-in slide-in-from-bottom-4 duration-500",
                        children: [
                          s.jsx("div", {
                            className: "w-20 h-20 md:w-24 md:h-24 rounded-3xl shadow-2xl shrink-0 ring-1 ring-white/10",
                            style: {
                              backgroundColor: Ke == null ? void 0 : Ke.color,
                              backgroundSize: "cover",
                              backgroundPosition: "center",
                              boxShadow: `0 20px 40px -10px ${Ke == null ? void 0 : Ke.color}40`
                            }
                          }),
                          s.jsx("div", {
                            className: "pt-1",
                            children: s.jsx("h1", {
                              className: "text-3xl md:text-5xl font-bold tracking-tight mb-3 text-white",
                              children: Ke == null ? void 0 : Ke.label
                            })
                          })
                        ]
                      }),
                      s.jsxs("div", {
                        className: "bg-neutral-800/30 border border-neutral-800 rounded-2xl p-6 md:p-8 mb-8 backdrop-blur-sm animate-in slide-in-from-bottom-5 duration-500 delay-100",
                        children: [
                          s.jsxs("h2", {
                            className: "text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4 flex items-center gap-2",
                            children: [
                              s.jsx(Ys, {
                                size: 14,
                                className: "text-amber-500"
                              }),
                              " Description"
                            ]
                          }),
                          s.jsx("p", {
                            className: "text-lg text-neutral-200 leading-relaxed font-light",
                            children: d[(Ke == null ? void 0 : Ke.id) ?? 0] || (Ke == null ? void 0 : Ke.description) || "No description available for this element."
                          })
                        ]
                      }),
                      s.jsxs("div", {
                        className: "animate-in slide-in-from-bottom-5 duration-500 delay-200",
                        children: [
                          s.jsxs("h2", {
                            className: "text-xs font-bold text-neutral-500 uppercase tracking-widest mb-6 flex items-center gap-2",
                            children: [
                              s.jsx(bx, {
                                size: 14,
                                className: "text-blue-500"
                              }),
                              " Reactions & Interactions"
                            ]
                          }),
                          W && W[(Ke == null ? void 0 : Ke.id) ?? 0] && W[(Ke == null ? void 0 : Ke.id) ?? 0].length > 0 ? s.jsx("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                            children: W[(Ke == null ? void 0 : Ke.id) ?? 0].map((q, et) => {
                              const He = q.targetId === -1 ? null : m.find((rt) => rt.id === q.targetId);
                              return s.jsxs("div", {
                                className: "flex gap-4 p-4 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-700 transition-colors group",
                                children: [
                                  He ? s.jsx("div", {
                                    className: "w-12 h-12 rounded-xl shrink-0 shadow-sm flex items-center justify-center font-bold text-black/20",
                                    style: {
                                      backgroundColor: He.color,
                                      backgroundSize: "cover",
                                      backgroundPosition: "center"
                                    },
                                    children: He.label[0]
                                  }) : s.jsx("div", {
                                    className: "w-12 h-12 rounded-xl bg-gradient-to-br from-neutral-700 to-neutral-800 shrink-0 flex items-center justify-center",
                                    children: s.jsx(Ys, {
                                      size: 20,
                                      className: "text-neutral-500"
                                    })
                                  }),
                                  s.jsxs("div", {
                                    children: [
                                      s.jsx("div", {
                                        className: "font-bold text-sm mb-1 text-white group-hover:text-blue-400 transition-colors",
                                        children: He ? He.label : "Special Behavior"
                                      }),
                                      s.jsx("p", {
                                        className: "text-sm text-neutral-400 leading-relaxed",
                                        children: q.description
                                      })
                                    ]
                                  })
                                ]
                              }, et);
                            })
                          }) : s.jsxs("div", {
                            className: "p-8 border border-dashed border-neutral-800 rounded-2xl text-center text-neutral-500 bg-neutral-800/10",
                            children: [
                              s.jsx("span", {
                                className: "block mb-2 font-medium",
                                children: "Inert Material"
                              }),
                              s.jsx("span", {
                                className: "text-xs opacity-60",
                                children: "This element does not have specific reactions with others in the simulation."
                              })
                            ]
                          })
                        ]
                      }),
                      s.jsx("div", {
                        className: "h-10"
                      })
                    ]
                  }),
                  w === "tools" && Ue && s.jsxs(s.Fragment, {
                    children: [
                      s.jsxs("div", {
                        className: "flex items-start gap-6 mb-8 animate-in slide-in-from-bottom-4 duration-500",
                        children: [
                          s.jsx("div", {
                            className: "w-20 h-20 md:w-24 md:h-24 rounded-3xl shadow-2xl shrink-0 ring-1 ring-white/10 bg-neutral-800 flex items-center justify-center text-neutral-400",
                            children: Ie(Ue.icon, 48)
                          }),
                          s.jsxs("div", {
                            className: "pt-1",
                            children: [
                              s.jsx("h1", {
                                className: "text-3xl md:text-5xl font-bold tracking-tight mb-3 text-white",
                                children: Ue.name
                              }),
                              s.jsx("div", {
                                className: "flex items-center gap-2",
                                children: s.jsxs("span", {
                                  className: "px-2.5 py-1 rounded-md bg-neutral-800 border border-neutral-700 text-neutral-400 text-xs font-mono uppercase tracking-wider",
                                  children: [
                                    "Key: ",
                                    Ue.keyboard
                                  ]
                                })
                              })
                            ]
                          })
                        ]
                      }),
                      s.jsxs("div", {
                        className: "bg-neutral-800/30 border border-neutral-800 rounded-2xl p-6 md:p-8 mb-8 backdrop-blur-sm animate-in slide-in-from-bottom-5 duration-500 delay-100",
                        children: [
                          s.jsxs("h2", {
                            className: "text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4 flex items-center gap-2",
                            children: [
                              s.jsx(Ys, {
                                size: 14,
                                className: "text-amber-500"
                              }),
                              " Description"
                            ]
                          }),
                          s.jsx("p", {
                            className: "text-lg text-neutral-200 leading-relaxed font-light",
                            children: Ue.description
                          })
                        ]
                      }),
                      Ue.tips && Ue.tips.length > 0 && s.jsxs("div", {
                        className: "animate-in slide-in-from-bottom-5 duration-500 delay-200",
                        children: [
                          s.jsxs("h2", {
                            className: "text-xs font-bold text-neutral-500 uppercase tracking-widest mb-6 flex items-center gap-2",
                            children: [
                              s.jsx(lr, {
                                size: 14,
                                className: "text-yellow-500"
                              }),
                              " Tips & Usage"
                            ]
                          }),
                          s.jsx("div", {
                            className: "space-y-3",
                            children: Ue.tips.map((q, et) => s.jsxs("div", {
                              className: "flex gap-3 p-4 rounded-xl bg-neutral-950 border border-neutral-800",
                              children: [
                                s.jsx("div", {
                                  className: "w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5",
                                  children: et + 1
                                }),
                                s.jsx("p", {
                                  className: "text-sm text-neutral-300 leading-relaxed flex-1",
                                  children: q
                                })
                              ]
                            }, et))
                          })
                        ]
                      }),
                      s.jsx("div", {
                        className: "h-10"
                      })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      })
    });
  }, Ei = [
    {
      id: 0,
      label: "Eraser",
      color: "#111",
      slug: "eraser"
    },
    {
      id: 1,
      label: "Wall",
      color: "#777",
      slug: "wall"
    },
    {
      id: 2,
      label: "Sand",
      color: "#c2b280",
      slug: "sand"
    },
    {
      id: 3,
      label: "Water",
      color: "#3c7be0",
      slug: "water"
    },
    {
      id: 4,
      label: "Gas",
      color: "#bbb",
      slug: "gas"
    },
    {
      id: 5,
      label: "Cloner",
      color: "#a020f0",
      slug: "cloner"
    },
    {
      id: 6,
      label: "Fire",
      color: "#ff6a00",
      slug: "fire"
    },
    {
      id: 7,
      label: "Wood",
      color: "#7b4f2a",
      slug: "wood"
    },
    {
      id: 8,
      label: "Lava",
      color: "#ff4a00",
      slug: "lava"
    },
    {
      id: 9,
      label: "Ice",
      color: "#aee0ff",
      slug: "ice"
    },
    {
      id: 11,
      label: "Plant",
      color: "#3aaa55",
      slug: "plant"
    },
    {
      id: 12,
      label: "Acid",
      color: "#c2e03a",
      slug: "acid"
    },
    {
      id: 13,
      label: "Stone",
      color: "#777",
      slug: "stone"
    },
    {
      id: 14,
      label: "Dust",
      color: "#b76fb7",
      slug: "dust"
    },
    {
      id: 15,
      label: "Mite",
      color: "#ff7fbf",
      slug: "mite"
    },
    {
      id: 16,
      label: "Oil",
      color: "#2e3b2e",
      slug: "oil"
    },
    {
      id: 17,
      label: "Rocket",
      color: "#eee",
      slug: "rocket"
    },
    {
      id: 18,
      label: "Fungus",
      color: "#c080e0",
      slug: "fungus"
    },
    {
      id: 19,
      label: "Seed",
      color: "#e0c23a",
      slug: "seed"
    }
  ], Ax = {
    0: "Erase particles.",
    1: "Solid barrier that blocks particles.",
    2: "Falls and piles up like real sand.",
    3: "Flows and fills empty spaces; extinguishes fire.",
    4: "Rises upward and disperses.",
    5: "Copies the first material it touches.",
    6: "Ignites flammables; spreads heat.",
    7: "Flammable solid; burns with fire.",
    8: "Hot liquid; melts and burns nearby.",
    9: "Freezes/ melts; cools neighbors.",
    11: "Grows with water; burns with fire.",
    12: "Dissolves many materials.",
    13: "Heavy solid rock.",
    14: "Very light powder.",
    15: "Crawling critters that chew through materials.",
    16: "Slow, flammable liquid; floats on water.",
    17: "Propelled particle; explosive on impact.",
    18: "Spreads across neighbors over time.",
    19: "Can sprout into plants when watered."
  }, Dx = {
    2: [
      {
        targetId: 3,
        description: "Sinks through water"
      },
      {
        targetId: 12,
        description: "Dissolves slowly in acid"
      }
    ],
    3: [
      {
        targetId: 6,
        description: "Extinguishes fire"
      },
      {
        targetId: 9,
        description: "Freezes into ice when touching ice"
      },
      {
        targetId: 8,
        description: "Evaporates into gas when touching lava"
      }
    ],
    4: [
      {
        targetId: 6,
        description: "Highly flammable - ignites into fire"
      }
    ],
    5: [
      {
        targetId: -1,
        description: "Copies the first non-wall element it touches and spawns clones"
      }
    ],
    6: [
      {
        targetId: 7,
        description: "Burns wood"
      },
      {
        targetId: 11,
        description: "Burns plants"
      },
      {
        targetId: 16,
        description: "Ignites oil"
      },
      {
        targetId: 3,
        description: "Extinguished by water"
      }
    ],
    7: [
      {
        targetId: 6,
        description: "Catches fire and burns"
      },
      {
        targetId: 12,
        description: "Dissolves in acid"
      }
    ],
    8: [
      {
        targetId: 9,
        description: "Melts ice into water"
      },
      {
        targetId: 3,
        description: "Evaporates water into gas"
      },
      {
        targetId: 7,
        description: "Ignites wood into fire"
      },
      {
        targetId: 11,
        description: "Ignites plants into fire"
      },
      {
        targetId: 16,
        description: "Ignites oil into fire"
      }
    ],
    9: [
      {
        targetId: 3,
        description: "Freezes nearby water"
      },
      {
        targetId: 8,
        description: "Melts into water from lava"
      }
    ],
    11: [
      {
        targetId: 3,
        description: "Grows and spreads with water nearby"
      },
      {
        targetId: 6,
        description: "Burns easily in fire"
      },
      {
        targetId: 12,
        description: "Dissolves in acid"
      }
    ],
    12: [
      {
        targetId: 2,
        description: "Dissolves sand"
      },
      {
        targetId: 3,
        description: "Dissolves water"
      },
      {
        targetId: 7,
        description: "Dissolves wood"
      },
      {
        targetId: 9,
        description: "Dissolves ice"
      },
      {
        targetId: 11,
        description: "Dissolves plants"
      },
      {
        targetId: 14,
        description: "Dissolves dust"
      },
      {
        targetId: 16,
        description: "Dissolves oil"
      }
    ],
    14: [
      {
        targetId: 3,
        description: "Sinks through water"
      },
      {
        targetId: 6,
        description: "Ignites into fire when touched by fire"
      },
      {
        targetId: 8,
        description: "Ignites into fire when touched by lava"
      },
      {
        targetId: 12,
        description: "Dissolves in acid"
      },
      {
        targetId: -1,
        description: "Explodes into fire under high pressure"
      }
    ],
    15: [
      {
        targetId: 7,
        description: "Eats wood"
      },
      {
        targetId: 11,
        description: "Eats plants"
      },
      {
        targetId: 14,
        description: "Loves eating dust"
      },
      {
        targetId: 9,
        description: "Slides on ice"
      }
    ],
    16: [
      {
        targetId: 6,
        description: "Catches fire and burns for a long time"
      },
      {
        targetId: 3,
        description: "Floats on top of water"
      }
    ],
    17: [
      {
        targetId: -1,
        description: "Propels upward and explodes on impact"
      }
    ],
    18: [
      {
        targetId: -1,
        description: "Spreads slowly across all surfaces"
      }
    ],
    19: [
      {
        targetId: 2,
        description: "Grows into plant when on sand"
      },
      {
        targetId: 11,
        description: "Grows into plant when on plant"
      },
      {
        targetId: 18,
        description: "Grows into plant when on fungus"
      }
    ]
  }, Ox = [
    {
      id: "brush",
      name: "Brush",
      icon: "Brush",
      keyboard: "B",
      description: "Paint with the selected element. Click and drag to draw freehand on the canvas.",
      tips: [
        "Adjust brush size with [ and ] keys or the size slider",
        "Hold and drag for continuous painting",
        "Switch elements while painting for quick changes"
      ]
    },
    {
      id: "line",
      name: "Line",
      icon: "Slash",
      keyboard: "L",
      description: "Draw straight lines between two points. Click and hold to draw the line, then release to finish.",
      tips: [
        "Perfect for creating walls and barriers",
        "Line thickness matches your brush size",
        "Great for precise geometric shapes"
      ]
    },
    {
      id: "select",
      name: "Rectangle",
      icon: "Square",
      keyboard: "S",
      description: "Select using square or rectangle shapes. Click and drag to define the rectangle area, release to select the given area.",
      tips: [
        "Use to select areas for copy/cut operations",
        "Can also fill the selected area with the current element",
        "Combine with clipboard actions to duplicate structures"
      ]
    },
    {
      id: "eraser",
      name: "Eraser",
      icon: "Eraser",
      keyboard: "E",
      description: "Remove particles from the canvas. Works like the brush tool but erases instead of painting.",
      tips: [
        "Automatically selects the Empty element",
        "Adjust eraser size with [ and ] keys",
        "Use to clean up mistakes or create empty spaces"
      ]
    },
    {
      id: "bucket",
      name: "Fill",
      icon: "PaintBucket",
      keyboard: "F",
      description: "Flood fill an area with the selected element. Click on any area to fill all connected particles of the same type.",
      tips: [
        "Great for filling enclosed spaces quickly",
        "Only fills connected areas of the same element",
        "Use walls to create boundaries before filling"
      ]
    },
    {
      id: "eyedropper",
      name: "Eyedropper",
      icon: "Pipette",
      keyboard: "I",
      description: "Sample an element from the canvas. Click on any particle to select that element as your active brush.",
      tips: [
        "Quick way to match existing elements",
        "Automatically switches your selected element",
        "Useful when working with many different materials"
      ]
    },
    {
      id: "move",
      name: "Move",
      icon: "Move",
      keyboard: "M",
      description: "Reposition content. Click and drag or touch and drag to move selected areas or pasted content.",
      tips: [
        "Works with selections and pasted content",
        "Click and drag to reposition",
        "Press Enter to commit, Escape to cancel"
      ]
    }
  ], Rx = [
    {
      id: "cut",
      name: "Cut",
      icon: "Scissors",
      keyboard: "Ctrl+X",
      description: "Remove the selected area and copy it to clipboard. First use the Rectangle tool to select an area.",
      tips: [
        "Removes the selection from the canvas",
        "Stores it in clipboard for pasting",
        "Use Ctrl+V or Paste button to place it elsewhere"
      ]
    },
    {
      id: "copy",
      name: "Copy",
      icon: "Copy",
      keyboard: "Ctrl+C",
      description: "Copy the selected area to clipboard without removing it. First use the Rectangle tool to select an area.",
      tips: [
        "Keeps the original selection intact",
        "Stores a copy in clipboard for pasting",
        "Great for duplicating patterns or structures"
      ]
    },
    {
      id: "paste",
      name: "Paste",
      icon: "Clipboard",
      keyboard: "Ctrl+V",
      description: "Place clipboard content on the canvas. After pasting, click and drag or touch and drag to position it, then press Enter to commit.",
      tips: [
        "Creates a floating preview you can reposition",
        "Click and drag to adjust placement",
        "Press Enter to commit, Escape to cancel"
      ]
    }
  ];
  function Ux() {
    var _a, _b, _c;
    const S = Y.useRef(null), [M, m] = Y.useState(2), [d, W] = Y.useState(6), [K, ce] = Y.useState("brush"), w = Y.useMemo(() => Ei.find((x) => x.id === M), [
      M
    ]), U = (w == null ? void 0 : w.color) ?? "#c2b280";
    w == null ? void 0 : w.slug;
    const [N, J] = Y.useState(false), [Se, Re] = Y.useState(() => {
      try {
        const x = localStorage.getItem("sand-favorites");
        if (x) return new Set(JSON.parse(x));
      } catch (x) {
        console.error("Failed to load favorites", x);
      }
      return /* @__PURE__ */ new Set();
    }), [E, _e] = Y.useState(null), [Ve, Ge] = Y.useState(false), [Ke, Ue] = Y.useState(null), [pe, We] = Y.useState(false), [xe, Ce] = Y.useState(1), ze = Y.useRef(xe), Ie = Y.useRef(pe);
    Y.useEffect(() => {
      ze.current = xe;
    }, [
      xe
    ]), Y.useEffect(() => {
      Ie.current = pe;
    }, [
      pe
    ]);
    const q = Y.useRef(null), [et, He] = Y.useState(false), [rt, Mt] = Y.useState(false), [xt, Je] = Y.useState(false), [j, X] = Y.useState("latest"), [ae, Ee] = Y.useState(1), [r, z] = Y.useState(null), [I, F] = Y.useState(false), [ne, ke] = Y.useState([]), [be, dt] = Y.useState(false), [Ne, Xt] = Y.useState(null), [cl, wl] = Y.useState(1), [je, de] = Y.useState(null), [ya, La] = Y.useState(false), [pa, Rt] = Y.useState(false), [rl, Ut] = Y.useState(/* @__PURE__ */ new Map()), [Vl, Nl] = Y.useState(/* @__PURE__ */ new Map()), [ct, Ql] = Y.useState(6), [Ga, R] = Y.useState(/* @__PURE__ */ new Map()), [Q, k] = Y.useState(/* @__PURE__ */ new Map()), D = Y.useRef(null), L = [
      "Build \u{1F6E0}\uFE0F",
      "Art \u{1F58C}\uFE0F",
      "Destroy \u{1F525}"
    ], [H, Z] = Y.useState(true), [V, $] = Y.useState(false), [re, oe] = Y.useState(false), [ie, we] = Y.useState(false), [ge, he] = Y.useState(false), [fe, te] = Y.useState(null), [se, it] = Y.useState(null), [qt, ml] = Y.useState(null), [Pt, Zl] = Y.useState(null);
    Y.useRef(false), Y.useEffect(() => {
      try {
        localStorage.setItem("sand-favorites", JSON.stringify(Array.from(Se)));
      } catch (x) {
        console.error("Failed to save favorites", x);
      }
    }, [
      Se
    ]);
    const Ti = (x) => {
      Re((b) => {
        const _ = new Set(b);
        return _.has(x) ? _.delete(x) : _.add(x), _;
      });
    }, _i = async () => {
    }, ol = async (x) => {
      try {
        const b = await fetch("/api/play", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            postId: x
          })
        });
        if (b.ok) {
          const _ = await b.json();
          _.playCount !== void 0 && (k((O) => new Map(O).set(x, _.playCount)), z((O) => O && {
            ...O,
            posts: O.posts.map((P) => P.id === x ? {
              ...P,
              playCount: _.playCount
            } : P)
          }), de((O) => O ? {
            ...O,
            posts: O.posts.map((P) => P.id === x ? {
              ...P,
              playCount: _.playCount
            } : P)
          } : null));
        }
      } catch (b) {
        console.warn("Failed to track play", b);
      }
    }, bt = (x) => {
      At();
      const b = setTimeout(() => {
        ol(x), D.current = null;
      }, 1e3);
      D.current = {
        postId: x,
        timeoutId: b,
        remainingMs: 1e3,
        startTime: Date.now()
      };
    }, At = () => {
      var _a2;
      ((_a2 = D.current) == null ? void 0 : _a2.timeoutId) && (clearTimeout(D.current.timeoutId), D.current = null);
    }, Kl = () => {
      if (!D.current || !D.current.timeoutId) return;
      const x = Date.now() - D.current.startTime, b = Math.max(0, D.current.remainingMs - x);
      clearTimeout(D.current.timeoutId), D.current = {
        ...D.current,
        timeoutId: null,
        remainingMs: b
      };
    }, zn = () => {
      if (!D.current || D.current.timeoutId) return;
      const { postId: x, remainingMs: b } = D.current, _ = setTimeout(() => {
        ol(x), D.current = null;
      }, b);
      D.current = {
        postId: x,
        timeoutId: _,
        remainingMs: b,
        startTime: Date.now()
      };
    };
    Y.useEffect(() => {
      const x = () => {
        const b = window.innerWidth, _ = window.innerHeight, O = 40, P = 60, G = 50, B = 32, ee = _ - O - P - G - B;
        let Ye = 2;
        b >= 1024 ? Ye = 4 : b >= 640 && (Ye = 3);
        const Qe = (b - B - (Ye - 1) * 8) / Ye * 0.8 + 32, tt = Math.max(1, Math.floor(ee / Qe)), bl = Ye * tt;
        Ql(bl);
      };
      return x(), window.addEventListener("resize", x), () => window.removeEventListener("resize", x);
    }, []);
    const [Mn, Ci] = Y.useState(null), Te = (x, b = "success") => {
      Ci({
        message: x,
        kind: b
      }), window.setTimeout(() => Ci(null), 2500);
    }, El = Y.useMemo(() => ({
      selectedElement: M,
      selectedTool: K,
      brushSize: d,
      speed: xe,
      isPlaying: !pe,
      openEdges: N
    }), [
      M,
      K,
      d,
      xe,
      pe,
      N
    ]), Tn = Y.useMemo(() => [
      ...Ei
    ].sort((x, b) => {
      const _ = Se.has(x.id), O = Se.has(b.id);
      return _ && !O ? -1 : !_ && O ? 1 : 0;
    }), [
      Se
    ]), zl = (x) => {
      var _a2, _b2;
      const b = typeof x == "function" ? x(El) : x;
      b.selectedElement !== M && m(b.selectedElement), b.selectedTool !== K && ce(b.selectedTool), b.brushSize !== d && W(b.brushSize), b.speed !== xe && Ce(b.speed), b.isPlaying !== !pe && We(!b.isPlaying), b.openEdges !== N && (J(b.openEdges), (_b2 = (_a2 = q.current) == null ? void 0 : _a2.setOpenBoundaries) == null ? void 0 : _b2.call(_a2, b.openEdges));
    }, Ml = async (x) => {
      var _a2, _b2, _c2, _d, _e2, _f, _g, _h, _i2, _j, _k, _l, _m2, _n2, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x2;
      switch (_i(), x) {
        case "undo":
          (_b2 = (_a2 = q.current) == null ? void 0 : _a2.undo) == null ? void 0 : _b2.call(_a2);
          break;
        case "clear":
          (_d = (_c2 = q.current) == null ? void 0 : _c2.clear) == null ? void 0 : _d.call(_c2), oe(true);
          break;
        case "save":
          try {
            const b = await ((_f = (_e2 = q.current) == null ? void 0 : _e2.exportCellsPNGDataUrl) == null ? void 0 : _f.call(_e2));
            if (!b) throw new Error("Failed to export cells");
            const _ = await fetch("/api/init");
            if (!_.ok) throw new Error("Failed to get postId");
            const P = (_g = await _.json()) == null ? void 0 : _g.postId;
            if (!P) throw new Error("No postId available");
            localStorage.setItem(`sand-save:${P}`, b), Te("Saved!", "success");
          } catch (b) {
            console.error("Save failed", b), Te("Save failed", "error");
          }
          break;
        case "load":
          try {
            const b = await fetch("/api/init");
            if (!b.ok) throw new Error("Failed to get postId");
            const O = (_h = await b.json()) == null ? void 0 : _h.postId;
            if (!O) throw new Error("No postId available");
            const P = localStorage.getItem(`sand-save:${O}`);
            P ? await ((_j = (_i2 = q.current) == null ? void 0 : _i2.loadFromPNGDataUrl) == null ? void 0 : _j.call(_i2, P)) ? Te("Loaded!", "success") : Te("Loaded image, but failed to import into simulation.", "error") : Te("No saved state found", "error");
          } catch (b) {
            console.error("Load failed", b), Te("Load failed", "error");
          }
          break;
        case "share":
          try {
            const b = (_l = (_k = q.current) == null ? void 0 : _k.exportBuildCode) == null ? void 0 : _l.call(_k);
            if (!b) {
              Te("Nothing to share yet", "error");
              return;
            }
            let _;
            try {
              const Vt = document.getElementById("sand-canvas");
              Vt && (_ = Vt.toDataURL("image/png"));
            } catch {
            }
            let O;
            if (V && fe && !qt) {
              const Vt = await a0({
                title: "Create new version?",
                fields: [
                  {
                    type: "select",
                    name: "versionType",
                    label: "Share as",
                    required: true,
                    options: [
                      {
                        label: "New version of this build",
                        value: "version"
                      },
                      {
                        label: "New separate build",
                        value: "separate"
                      }
                    ]
                  }
                ],
                acceptLabel: "Continue",
                cancelLabel: "Cancel"
              });
              if (!Vt || Vt.action && Vt.action === "CANCELED") {
                Te("Share canceled", "error");
                return;
              }
              const gl = Vt && Vt.values ? Vt.values : Vt;
              (typeof gl.versionType == "string" ? gl.versionType : Array.isArray(gl.versionType) && gl.versionType.length > 0 ? gl.versionType[0] : "") === "version" && (O = fe);
            }
            const P = await a0({
              title: "Share build",
              fields: [
                {
                  type: "string",
                  name: "title",
                  label: "Post title",
                  required: true,
                  placeholder: "Enter a title for your build"
                },
                {
                  type: "select",
                  name: "flair",
                  label: "Post flair",
                  required: true,
                  options: [
                    {
                      label: "Build \u{1F6E0}\uFE0F",
                      value: "build"
                    },
                    {
                      label: "Art \u{1F58C}\uFE0F",
                      value: "art"
                    },
                    {
                      label: "Destroy \u{1F525}",
                      value: "destroy"
                    }
                  ]
                },
                {
                  type: "boolean",
                  name: "autoPauseOnStart",
                  label: "Start paused",
                  helpText: "Simulation starts paused when loaded (recommended for Art)",
                  defaultValue: false
                },
                {
                  type: "boolean",
                  name: "openEdges",
                  label: "Open edges",
                  helpText: "Particles can fall off the edges of the world",
                  defaultValue: N
                },
                {
                  type: "boolean",
                  name: "allowRemix",
                  label: "Allow remixing",
                  helpText: "Others can share their own versions of your build",
                  defaultValue: true
                }
              ],
              acceptLabel: "Share",
              cancelLabel: "Cancel"
            });
            if (!P || P.action && P.action === "CANCELED") {
              Te("Share canceled", "error");
              return;
            }
            const G = P && P.values ? P.values : P, B = typeof G.title == "string" && G.title.trim() ? G.title.trim().slice(0, 280) : "", ee = typeof G.flair == "string" && G.flair.trim() ? G.flair.trim() : Array.isArray(G.flair) && G.flair.length > 0 ? G.flair[0] : "", Ye = G.autoPauseOnStart === true || ee === "art" && G.autoPauseOnStart !== false, wt = G.openEdges === true, Qe = G.allowRemix !== false;
            if (!B) {
              Te("Title is required", "error");
              return;
            }
            if (!ee) {
              Te("Flair selection is required", "error");
              return;
            }
            const bl = {
              buildCode: b,
              title: B,
              splashPngDataUrl: _,
              flair: ee,
              autoPauseOnStart: Ye,
              openEdges: wt,
              allowRemix: Qe,
              isOriginalCreation: re
            };
            O && (bl.parentPostId = O);
            const kt = await fetch("/api/share", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify(bl)
            });
            if (!kt.ok) throw new Error(`HTTP ${kt.status}`);
            const Sa = await kt.json();
            (Sa == null ? void 0 : Sa.url) ? (Te("Post created!", "success"), wx(Sa.url)) : Te("Shared, but no URL returned", "error");
          } catch (b) {
            console.error("Share failed", b), Te("Share failed", "error");
          }
          break;
        case "remix-disabled":
          he(true);
          break;
        case "about":
          He(true);
          break;
        case "element-guide":
          Mt(true);
          break;
        case "browse":
          Je(true);
          break;
        case "toggle-edges":
          (_n2 = (_m2 = q.current) == null ? void 0 : _m2.setOpenBoundaries) == null ? void 0 : _n2.call(_m2, !N);
          break;
        case "cut":
          E && ((_p = (_o = q.current) == null ? void 0 : _o.cutRegion) == null ? void 0 : _p.call(_o, E.x1, E.y1, E.x2, E.y2)) && (Ge(true), _e(null), (_r = (_q = q.current) == null ? void 0 : _q.clearSelection) == null ? void 0 : _r.call(_q), Te("Cut to clipboard", "success"));
          break;
        case "copy":
          E && ((_t = (_s = q.current) == null ? void 0 : _s.copyRegion) == null ? void 0 : _t.call(_s, E.x1, E.y1, E.x2, E.y2)) && (Ge(true), _e(null), (_v = (_u = q.current) == null ? void 0 : _u.clearSelection) == null ? void 0 : _v.call(_u), Te("Copied to clipboard", "success"));
          break;
        case "paste":
          Ve && ((_x2 = (_w = q.current) == null ? void 0 : _w.startFloatingPaste) == null ? void 0 : _x2.call(_w)) && (ce("move"), Te("Drag to position, click outside to place", "success"));
          break;
        case "tool-change":
        case "element-change":
          break;
        case "set-splash":
          if (!ie) {
            Te("Moderator access required", "error");
            return;
          }
          try {
            const b = document.getElementById("sand-canvas");
            if (!b) {
              Te("Canvas not found", "error");
              return;
            }
            const _ = b.toDataURL("image/png"), O = await fetch("/api/set-splash", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                splashPngDataUrl: _
              })
            });
            if (!O.ok) {
              const G = await O.json().catch(() => ({
                message: "Unknown error"
              }));
              throw new Error(G.message || `HTTP ${O.status}`);
            }
            const P = await O.json();
            (P == null ? void 0 : P.splashUrl) ? (Te("Splash image updated!", "success"), console.log("[SET-SPLASH] New splash URL:", P.splashUrl)) : Te("Splash set, but no URL returned", "error");
          } catch (b) {
            console.error("Set splash failed:", b), Te(`Failed: ${b instanceof Error ? b.message : "Unknown error"}`, "error");
          }
          break;
        default:
          console.warn("Unknown action:", x);
      }
    }, va = async (x, b, _) => {
      const O = `${x}:full:${ct}`;
      if (_.length > 0 && rl.has(O)) {
        const B = rl.get(O).posts.filter((kt) => kt.flair && _.includes(kt.flair)), ee = (b - 1) * ct, Ye = ee + ct, wt = B.slice(ee, Ye), Qe = B.length > Ye;
        z({
          type: "browse",
          posts: wt,
          page: b,
          pageSize: ct,
          hasMore: Qe
        });
        const tt = /* @__PURE__ */ new Map(), bl = /* @__PURE__ */ new Map();
        wt.forEach((kt) => {
          kt.userVote !== void 0 && tt.set(kt.id, kt.userVote), kt.playCount !== void 0 && bl.set(kt.id, kt.playCount);
        }), R(tt), k(bl);
        return;
      }
      const P = `${x}:${b}:${ct}:${_.sort().join(",")}`;
      if (rl.has(P)) {
        const G = rl.get(P);
        z(G);
        const B = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Map();
        G.posts.forEach((Ye) => {
          Ye.userVote !== void 0 && B.set(Ye.id, Ye.userVote), Ye.playCount !== void 0 && ee.set(Ye.id, Ye.playCount);
        }), R(B), k(ee);
        return;
      }
      F(true);
      try {
        const G = _.length > 0 ? `&flairs=${encodeURIComponent(_.join(","))}` : "", B = await fetch(`/api/browse?tab=${x}&page=${b}&pageSize=${ct}${G}`);
        if (!B.ok) throw new Error(`HTTP ${B.status}`);
        const ee = await B.json();
        z(ee);
        const Ye = /* @__PURE__ */ new Map(), wt = /* @__PURE__ */ new Map();
        ee.posts.forEach((Qe) => {
          Qe.userVote !== void 0 && Ye.set(Qe.id, Qe.userVote), Qe.playCount !== void 0 && wt.set(Qe.id, Qe.playCount);
        }), R(Ye), k(wt), Ut((Qe) => new Map(Qe).set(P, ee)), b === 1 && _.length === 0 && Ut((Qe) => new Map(Qe).set(O, ee));
      } catch (G) {
        console.error("Failed to fetch browse data", G), Te("Failed to load builds", "error");
      } finally {
        F(false);
      }
    }, Jl = async (x, b) => {
      const _ = `${x}:${b}:${ct}`;
      if (Vl.has(_)) {
        const O = Vl.get(_);
        de(O);
        const P = /* @__PURE__ */ new Map(), G = /* @__PURE__ */ new Map();
        O.posts.forEach((B) => {
          B.userVote !== void 0 && P.set(B.id, B.userVote), B.playCount !== void 0 && G.set(B.id, B.playCount);
        }), R(P), k(G);
        return;
      }
      La(true);
      try {
        const O = await fetch(`/api/player?username=${encodeURIComponent(x)}&page=${b}&pageSize=${ct}`);
        if (!O.ok) throw new Error(`HTTP ${O.status}`);
        const P = await O.json();
        de(P);
        const G = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map();
        P.posts.forEach((ee) => {
          ee.userVote !== void 0 && G.set(ee.id, ee.userVote), ee.playCount !== void 0 && B.set(ee.id, ee.playCount);
        }), R(G), k(B), Nl((ee) => new Map(ee).set(_, P));
      } catch (O) {
        console.error("Failed to fetch player data", O), Te("Failed to load player builds", "error");
      } finally {
        La(false);
      }
    };
    Y.useEffect(() => {
      ct > 0 && setTimeout(async () => {
        const b = [
          "latest",
          "alltime",
          "dailies"
        ];
        for (const _ of b) {
          const O = `${_}:1:${ct}:`;
          if (!rl.has(O)) try {
            const P = await fetch(`/api/browse?tab=${_}&page=1&pageSize=${ct}`);
            if (P.ok) {
              const G = await P.json();
              Ut((ee) => new Map(ee).set(O, G));
              const B = `${_}:full:${ct}`;
              Ut((ee) => new Map(ee).set(B, G));
            }
          } catch (P) {
            console.warn(`Failed to preload ${_}`, P);
          }
        }
      }, 500);
    }, [
      ct
    ]), Y.useEffect(() => {
      if (xt && ct > 0 && (va(j, ae, ne), r == null ? void 0 : r.hasMore)) {
        const x = ae + 1, b = `${j}:${x}:${ct}:${ne.sort().join(",")}`;
        rl.has(b) || setTimeout(async () => {
          try {
            const _ = ne.length > 0 ? `&flairs=${encodeURIComponent(ne.join(","))}` : "", O = await fetch(`/api/browse?tab=${j}&page=${x}&pageSize=${ct}${_}`);
            if (O.ok) {
              const P = await O.json();
              Ut((G) => new Map(G).set(b, P));
            }
          } catch (_) {
            console.warn("Failed to prefetch next page", _);
          }
        }, 100);
      }
    }, [
      xt,
      j,
      ae,
      ne,
      ct,
      r == null ? void 0 : r.hasMore
    ]), Y.useEffect(() => {
      if (be && Ne && ct > 0 && (Jl(Ne.username, cl), je == null ? void 0 : je.hasMore)) {
        const x = cl + 1, b = `${Ne.username}:${x}:${ct}`;
        Vl.has(b) || setTimeout(async () => {
          try {
            const _ = await fetch(`/api/player?username=${encodeURIComponent(Ne.username)}&page=${x}&pageSize=${ct}`);
            if (_.ok) {
              const O = await _.json();
              Nl((P) => new Map(P).set(b, O));
            }
          } catch (_) {
            console.warn("Failed to prefetch next player page", _);
          }
        }, 100);
      }
    }, [
      be,
      Ne == null ? void 0 : Ne.username,
      cl,
      ct,
      je == null ? void 0 : je.hasMore
    ]), Y.useEffect(() => {
      xt && pa && Ne && (dt(true), Rt(false));
    }, [
      xt,
      pa,
      Ne
    ]), Y.useEffect(() => {
      xt ? Kl() : zn();
    }, [
      xt
    ]);
    const [De, Ai] = Y.useState(null), _n = Y.useRef(M), xl = Y.useRef(d), Tl = Y.useRef(U), Di = Y.useRef(K);
    Y.useEffect(() => {
      _n.current = M;
    }, [
      M
    ]), Y.useEffect(() => {
      xl.current = d;
    }, [
      d
    ]), Y.useEffect(() => {
      Tl.current = U;
    }, [
      U
    ]), Y.useEffect(() => {
      Di.current = K;
    }, [
      K
    ]);
    const [Cn, Xa] = Y.useState("square");
    return Y.useEffect(() => {
      const x = () => {
        const b = window.innerWidth || 0, _ = window.innerHeight || 1, O = b / _;
        b < 600 || O < 0.75 ? Xa("mobile") : O > 1.25 && b >= 900 ? Xa("wide") : Xa("square");
      };
      return x(), window.addEventListener("resize", x), () => window.removeEventListener("resize", x);
    }, []), Y.useEffect(() => {
      if (!S.current) return;
      const x = S.current;
      q.current = jx(x, {
        getBrush: () => ({
          speciesId: _n.current,
          size: xl.current,
          color: Tl.current
        }),
        getSimulationSpeed: () => ({
          paused: Ie.current,
          speed: ze.current
        }),
        getTool: () => Di.current,
        onFirstInteraction: _i,
        onToolAction: (_) => {
          _.type === "eyedropper" ? m(_.speciesId) : _.type === "paste-preview" ? Ue({
            x: _.x,
            y: _.y,
            width: _.width,
            height: _.height
          }) : (_.type === "paste-commit" || _.type === "paste-cancel") && Ue(null);
        },
        onSelectionChange: (_) => {
          _e(_);
        },
        onReady: () => {
          window.parent.postMessage({
            type: "portfolio-game-ready",
            game: "pixelsandbox"
          }, window.location.origin);
        }
      });
      const b = (_) => {
        const O = x.getBoundingClientRect();
        Ai({
          x: _.clientX - O.left,
          y: _.clientY - O.top
        });
      };
      return x.addEventListener("pointermove", b), () => {
        var _a2, _b2;
        (_b2 = (_a2 = q.current) == null ? void 0 : _a2.destroy) == null ? void 0 : _b2.call(_a2), x.removeEventListener("pointermove", b);
      };
    }, []), Y.useEffect(() => {
      (async () => {
        var _a2, _b2, _c2, _d;
        try {
          const x = await fetch("/api/init");
          if (!x.ok) return;
          const b = await x.json(), _ = b == null ? void 0 : b.postId, O = (b == null ? void 0 : b.autoPauseOnStart) === true, P = (b == null ? void 0 : b.openEdges) === true;
          O && (We(true), Ie.current = true), P && (J(true), (_b2 = (_a2 = q.current) == null ? void 0 : _a2.setOpenBoundaries) == null ? void 0 : _b2.call(_a2, true)), (b == null ? void 0 : b.username) && Zl(b.username), (b == null ? void 0 : b.allowRemix) === false && Z(false);
          const G = b == null ? void 0 : b.postAuthor;
          if ((b == null ? void 0 : b.username) && G && b.username === G && $(true), (b == null ? void 0 : b.isModerator) && we(true), _ && te(_), (b == null ? void 0 : b.parentPostId) && it(b.parentPostId), (b == null ? void 0 : b.childPostId) && ml(b.childPostId), (b == null ? void 0 : b.sharedBuildCode) && ((_c2 = q.current) == null ? void 0 : _c2.importBuildCode)) await q.current.importBuildCode(b.sharedBuildCode) && _ && bt(_);
          else if ((b == null ? void 0 : b.sharedBuildKey) && ((_d = q.current) == null ? void 0 : _d.importBuildCode)) {
            const B = await fetch(`/api/share/resolve?key=${encodeURIComponent(b.sharedBuildKey)}`);
            if (B.ok) {
              const ee = await B.json();
              (ee == null ? void 0 : ee.buildCode) && await q.current.importBuildCode(ee.buildCode) && _ && bt(_);
            }
          }
        } catch (x) {
          console.warn("init load failed", x);
        }
      })();
    }, []), Y.useEffect(() => {
      try {
        const x = sessionStorage.getItem("openProfile");
        if (x) {
          sessionStorage.removeItem("openProfile");
          const b = JSON.parse(x);
          Xt({
            username: b.username,
            avatarUrl: b.avatarUrl || null
          }), Je(true), dt(true);
        }
      } catch (x) {
        console.warn("Failed to open profile from splash", x);
      }
    }, []), Y.useEffect(() => {
      const x = (b) => {
        var _a2, _b2, _c2, _d, _e2, _f, _g, _h, _i2, _j, _k, _l, _m2, _n2, _o, _p, _q, _r, _s, _t;
        if ((b.ctrlKey || b.metaKey) && b.key.toLowerCase() === "c" && E) {
          b.preventDefault(), ((_b2 = (_a2 = q.current) == null ? void 0 : _a2.copyRegion) == null ? void 0 : _b2.call(_a2, E.x1, E.y1, E.x2, E.y2)) && (Ge(true), _e(null), (_d = (_c2 = q.current) == null ? void 0 : _c2.clearSelection) == null ? void 0 : _d.call(_c2), Te("Copied to clipboard", "success"));
          return;
        }
        if ((b.ctrlKey || b.metaKey) && b.key.toLowerCase() === "x" && E) {
          b.preventDefault(), ((_f = (_e2 = q.current) == null ? void 0 : _e2.cutRegion) == null ? void 0 : _f.call(_e2, E.x1, E.y1, E.x2, E.y2)) && (Ge(true), _e(null), (_h = (_g = q.current) == null ? void 0 : _g.clearSelection) == null ? void 0 : _h.call(_g), Te("Cut to clipboard", "success"));
          return;
        }
        if ((b.ctrlKey || b.metaKey) && b.key.toLowerCase() === "v" && Ve) {
          b.preventDefault(), ((_j = (_i2 = q.current) == null ? void 0 : _i2.startFloatingPaste) == null ? void 0 : _j.call(_i2)) && (ce("move"), Te("Drag to position, click outside to place", "success"));
          return;
        }
        if (b.key === "Escape" && Ke) {
          b.preventDefault(), (_l = (_k = q.current) == null ? void 0 : _k.cancelFloatingPaste) == null ? void 0 : _l.call(_k), Ue(null), ce("brush");
          return;
        }
        if (b.key === "Enter" && Ke) {
          b.preventDefault(), ((_n2 = (_m2 = q.current) == null ? void 0 : _m2.commitFloatingPaste) == null ? void 0 : _n2.call(_m2)) && Te("Pasted", "success"), Ue(null), ce("brush");
          return;
        }
        const _ = parseInt(b.key, 10);
        if (!isNaN(_)) {
          if (_ === 0) m(0);
          else if (_ >= 1 && _ <= Ei.length - 1) {
            const O = Ei[_];
            O && m(O.id);
          }
          return;
        }
        b.key === "[" ? W((O) => Math.max(1, O - 1)) : b.key === "]" ? W((O) => Math.min(24, O + 1)) : b.key.toLowerCase() === "z" && !b.ctrlKey && !b.metaKey ? (_p = (_o = q.current) == null ? void 0 : _o.undo) == null ? void 0 : _p.call(_o) : b.key.toLowerCase() === "x" && !b.ctrlKey && !b.metaKey ? (_r = (_q = q.current) == null ? void 0 : _q.redo) == null ? void 0 : _r.call(_q) : b.key.toLowerCase() === "c" && !b.ctrlKey && !b.metaKey ? ((_t = (_s = q.current) == null ? void 0 : _s.clear) == null ? void 0 : _t.call(_s), oe(true)) : b.key === " " ? (b.preventDefault(), We((O) => !O)) : b.key === "-" || b.key === "_" ? Ce((O) => Math.max(0.1, O - 0.25)) : b.key === "=" || b.key === "+" ? Ce((O) => Math.min(10, O + 0.25)) : b.key.toLowerCase() === "b" ? ce("brush") : b.key.toLowerCase() === "e" ? (ce("eraser"), m(0)) : b.key.toLowerCase() === "s" ? ce("select") : b.key.toLowerCase() === "l" ? ce("line") : b.key.toLowerCase() === "f" ? ce("bucket") : b.key.toLowerCase() === "i" ? ce("eyedropper") : b.key.toLowerCase() === "m" && Ke && ce("move");
      };
      return window.addEventListener("keydown", x), () => window.removeEventListener("keydown", x);
    }, [
      E,
      Ve,
      De,
      Ke
    ]), Y.useEffect(() => {
      const x = (b) => {
        b.key === "Escape" && (He(false), Mt(false));
      };
      return window.addEventListener("keydown", x), () => window.removeEventListener("keydown", x);
    }, []), s.jsxs("div", {
      ref: S,
      id: "background",
      className: "w-full h-screen bg-black text-white overflow-hidden relative selection:bg-neutral-700",
      children: [
        s.jsx("div", {
          id: "ui"
        }),
        s.jsx("div", {
          id: "fps",
          style: {
            position: "absolute",
            top: 8,
            right: 80,
            color: "#888",
            fontSize: 11,
            fontFamily: "monospace",
            zIndex: 10
          }
        }),
        s.jsx("canvas", {
          id: "sand-canvas"
        }),
        s.jsx("canvas", {
          id: "fluid-canvas"
        }),
        De && K === "brush" && s.jsx("div", {
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate(${De.x - d / 2}px, ${De.y - d / 2}px)`,
            width: d,
            height: d,
            borderRadius: "50%",
            border: `2px solid ${U}`,
            background: `${U}22`,
            pointerEvents: "none",
            zIndex: 9
          }
        }),
        De && K === "eraser" && s.jsx("div", {
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate(${De.x - d / 2}px, ${De.y - d / 2}px)`,
            width: d,
            height: d,
            borderRadius: "50%",
            border: "2px solid #fff",
            background: "#fff2",
            pointerEvents: "none",
            zIndex: 9
          }
        }),
        De && K === "select" && s.jsx("div", {
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate(${De.x}px, ${De.y}px)`,
            width: 2,
            height: 2,
            border: "1px solid #fff",
            pointerEvents: "none",
            zIndex: 9
          }
        }),
        De && K === "line" && s.jsx("div", {
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate(${De.x - 8}px, ${De.y - 8}px)`,
            width: 16,
            height: 16,
            pointerEvents: "none",
            zIndex: 9
          },
          children: s.jsx(En, {
            className: "h-4 w-4 text-white drop-shadow-[0_0_2px_rgba(0,0,0,0.8)]"
          })
        }),
        De && K === "bucket" && s.jsx("div", {
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate(${De.x - 8}px, ${De.y - 8}px)`,
            width: 16,
            height: 16,
            pointerEvents: "none",
            zIndex: 9
          },
          children: s.jsx(Nn, {
            className: "h-4 w-4 text-white drop-shadow-[0_0_2px_rgba(0,0,0,0.8)]"
          })
        }),
        De && K === "eyedropper" && s.jsx("div", {
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate(${De.x - 8}px, ${De.y - 8}px)`,
            width: 16,
            height: 16,
            pointerEvents: "none",
            zIndex: 9
          },
          children: s.jsx(Mi, {
            className: "h-4 w-4 text-white drop-shadow-[0_0_2px_rgba(0,0,0,0.8)]"
          })
        }),
        s.jsx(Nx, {
          state: El,
          setState: zl,
          onAction: Ml,
          elements: Tn,
          canRemix: H,
          isPostAuthor: V,
          hasCleared: re,
          isModerator: ie,
          parentPostId: se,
          childPostId: qt,
          selection: E,
          hasClipboard: Ve,
          floatingPaste: Ke,
          layout: Cn,
          favoriteMaterials: Se,
          onToggleFavorite: Ti
        }),
        s.jsx(_x, {
          state: El,
          setState: zl,
          onAction: Ml,
          selection: E,
          hasClipboard: Ve,
          floatingPaste: Ke,
          layout: Cn
        }),
        Mn && s.jsx("div", {
          className: `fixed bottom-3 right-3 z-[70] rounded-md px-3 py-2 text-[12px] ${Mn.kind === "success" ? "bg-emerald-700/90 border border-emerald-900" : "bg-red-700/90 border border-red-900"}`,
          children: Mn.message
        }),
        s.jsx(Cx, {
          isOpen: rt,
          onClose: () => Mt(false),
          elements: Ei,
          speciesInfo: Ax,
          speciesReactions: Dx,
          toolsInfo: Ox,
          clipboardInfo: Rx
        }),
        et && s.jsx("div", {
          className: "fixed inset-0 z-[60] bg-black/75 backdrop-blur-[1px] flex items-center justify-center",
          onClick: () => He(false),
          children: s.jsxs("div", {
            className: "mx-4 max-w-md w-full rounded-lg border border-zinc-700 bg-zinc-900/95 text-white shadow-xl",
            onClick: (x) => x.stopPropagation(),
            children: [
              s.jsxs("div", {
                className: "flex items-center justify-between border-b border-zinc-700 px-4 py-3",
                children: [
                  s.jsx("h2", {
                    className: "text-sm font-semibold",
                    children: "About Pixel Sandbox"
                  }),
                  s.jsx("button", {
                    "aria-label": "Close",
                    onClick: () => He(false),
                    className: "rounded-md p-1 hover:bg-zinc-800/80",
                    children: s.jsx(Xl, {
                      className: "h-4 w-4"
                    })
                  })
                ]
              }),
              s.jsxs("div", {
                className: "p-6 space-y-4 text-sm leading-relaxed",
                children: [
                  s.jsx("p", {
                    className: "text-zinc-300",
                    children: "Pixel Sandbox is a falling-sand playground. Paint elements and watch them interact \u2014 sand piles up, water flows, fire burns, and more."
                  }),
                  s.jsx("div", {
                    className: "pt-2 border-t border-zinc-700",
                    children: s.jsxs("p", {
                      className: "text-zinc-400",
                      children: [
                        "Game made by ",
                        s.jsx("span", {
                          className: "text-white font-semibold",
                          children: "u/FrailCriminal"
                        })
                      ]
                    })
                  })
                ]
              })
            ]
          })
        }),
        ge && s.jsx("div", {
          className: "fixed inset-0 z-[65] bg-black/80 backdrop-blur-[2px] flex items-center justify-center",
          onClick: () => he(false),
          children: s.jsxs("div", {
            className: "mx-4 max-w-sm rounded-lg border border-zinc-700 bg-zinc-900/95 p-4 text-white shadow-xl",
            onClick: (x) => x.stopPropagation(),
            children: [
              s.jsxs("div", {
                className: "flex items-center justify-between mb-3",
                children: [
                  s.jsx("h2", {
                    className: "text-sm font-semibold",
                    children: "Remixing Disabled"
                  }),
                  s.jsx("button", {
                    "aria-label": "Close",
                    onClick: () => he(false),
                    className: "rounded-md p-1 hover:bg-zinc-800/80",
                    children: s.jsx(Xl, {
                      className: "h-4 w-4"
                    })
                  })
                ]
              }),
              s.jsxs("div", {
                className: "space-y-3 text-xs leading-relaxed",
                children: [
                  s.jsx("p", {
                    className: "text-zinc-300",
                    children: "The creator of this build has disabled remixing/sharing."
                  }),
                  s.jsxs("p", {
                    className: "text-zinc-300",
                    children: [
                      "To share your own creation, press the ",
                      s.jsx("strong", {
                        className: "text-white",
                        children: "Clear"
                      }),
                      " button to start fresh, then build something new!"
                    ]
                  }),
                  s.jsxs("button", {
                    onClick: () => {
                      var _a2, _b2;
                      (_b2 = (_a2 = q.current) == null ? void 0 : _a2.clear) == null ? void 0 : _b2.call(_a2), oe(true), he(false), Te("Canvas cleared! Now create your own build.", "success");
                    },
                    className: "w-full mt-2 inline-flex items-center justify-center gap-2 rounded-md border border-zinc-600 bg-zinc-800 px-3 py-2 text-xs font-medium hover:bg-zinc-700",
                    children: [
                      s.jsx(ur, {
                        className: "h-4 w-4"
                      }),
                      "Clear & Start Fresh"
                    ]
                  })
                ]
              })
            ]
          })
        }),
        xt && s.jsx("div", {
          className: "fixed inset-0 z-[60] bg-black/75 backdrop-blur-[1px] overflow-hidden flex items-center justify-center",
          onClick: () => Je(false),
          children: s.jsx("div", {
            className: "h-full w-full flex flex-col",
            onClick: (x) => x.stopPropagation(),
            children: s.jsxs("div", {
              className: "bg-zinc-900/95 text-white border-t border-zinc-700 flex flex-col h-full overflow-hidden",
              children: [
                s.jsxs("div", {
                  className: "flex items-center justify-between border-b border-zinc-700 px-2 py-2 flex-shrink-0",
                  children: [
                    s.jsx("h2", {
                      className: "text-[12px] font-semibold",
                      children: "Browse Community Builds"
                    }),
                    s.jsx("button", {
                      "aria-label": "Close",
                      onClick: () => Je(false),
                      className: "rounded-md p-1 hover:bg-zinc-800/80",
                      children: s.jsx(Xl, {
                        className: "h-3.5 w-3.5"
                      })
                    })
                  ]
                }),
                s.jsxs("div", {
                  className: "border-b border-zinc-700 px-2 py-1.5 flex-shrink-0",
                  children: [
                    s.jsxs("div", {
                      className: "flex gap-1 mb-1.5",
                      children: [
                        s.jsx("button", {
                          onClick: () => {
                            X("latest"), Ee(1);
                          },
                          className: `px-2 py-1 text-[10px] rounded ${j === "latest" ? "bg-zinc-700 font-semibold" : "hover:bg-zinc-800/80"}`,
                          children: "Latest"
                        }),
                        s.jsx("button", {
                          onClick: () => {
                            X("alltime"), Ee(1);
                          },
                          className: `px-2 py-1 text-[10px] rounded ${j === "alltime" ? "bg-zinc-700 font-semibold" : "hover:bg-zinc-800/80"}`,
                          children: "All-time"
                        }),
                        s.jsx("button", {
                          onClick: () => {
                            X("dailies"), Ee(1);
                          },
                          className: `px-2 py-1 text-[10px] rounded ${j === "dailies" ? "bg-zinc-700 font-semibold" : "hover:bg-zinc-800/80"}`,
                          children: "Dailies"
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "flex gap-1.5 items-center",
                      children: [
                        s.jsx("span", {
                          className: "text-[9px] opacity-70",
                          children: "Filter:"
                        }),
                        L.map((x) => s.jsx("button", {
                          onClick: () => {
                            ke((b) => b.includes(x) ? b.filter((_) => _ !== x) : [
                              ...b,
                              x
                            ]), Ee(1);
                          },
                          className: `px-1.5 py-0.5 text-[9px] rounded border transition-colors ${ne.includes(x) ? "bg-zinc-600 border-zinc-500 font-semibold" : "border-zinc-700 hover:bg-zinc-800/80"}`,
                          children: x
                        }, x)),
                        ne.length > 0 && s.jsx("button", {
                          onClick: () => {
                            ke([]), Ee(1);
                          },
                          className: "px-1.5 py-0.5 text-[9px] rounded border border-zinc-700 hover:bg-zinc-800/80 opacity-70",
                          children: "Clear"
                        })
                      ]
                    })
                  ]
                }),
                s.jsx("div", {
                  className: "flex-1 p-2 flex flex-col min-h-0",
                  children: I ? s.jsx("div", {
                    className: "text-center py-8 text-[10px] opacity-70",
                    children: "Loading builds..."
                  }) : r && r.posts.length > 0 ? s.jsxs(s.Fragment, {
                    children: [
                      s.jsx("div", {
                        className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 content-start",
                        children: r.posts.map((x) => {
                          const b = Ga.get(x.id) || 0;
                          return s.jsxs("div", {
                            className: "flex flex-col gap-1",
                            children: [
                              s.jsxs("button", {
                                onClick: async () => {
                                  var _a2, _b2;
                                  if (!x.buildCode && !x.buildKey) {
                                    Te("This post has no build data", "error");
                                    return;
                                  }
                                  try {
                                    let _ = x.buildCode;
                                    if (!_ && x.buildKey) {
                                      const P = await fetch(`/api/share/resolve?key=${x.buildKey}`);
                                      if (!P.ok) throw new Error(`HTTP ${P.status}`);
                                      _ = (await P.json()).buildCode;
                                    }
                                    if (!_) throw new Error("No build code found");
                                    if (await ((_b2 = (_a2 = q.current) == null ? void 0 : _a2.importBuildCode) == null ? void 0 : _b2.call(_a2, _))) Te("Build loaded!", "success"), Je(false), oe(false), Z(x.allowRemix !== false), $(Pt !== null && x.author === Pt), te(x.id), it(x.parentPostId ?? null), ml(x.childPostId ?? null), bt(x.id);
                                    else throw new Error("Import failed");
                                  } catch (_) {
                                    console.error("Failed to load build", _), Te("Failed to load build", "error");
                                  }
                                },
                                className: "group relative aspect-square rounded border border-zinc-700/60 bg-zinc-800/40 overflow-hidden hover:border-zinc-600 hover:bg-zinc-700/40 transition-colors",
                                children: [
                                  x.thumbnailUrl ? s.jsx("img", {
                                    src: x.thumbnailUrl,
                                    alt: x.title,
                                    className: "w-full h-full object-cover"
                                  }) : s.jsx("div", {
                                    className: "w-full h-full flex items-center justify-center text-[8px] opacity-50",
                                    children: "No preview"
                                  }),
                                  s.jsxs("div", {
                                    className: "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-2",
                                    children: [
                                      s.jsx("div", {
                                        className: "text-[11px] font-medium truncate text-center",
                                        children: x.title
                                      }),
                                      s.jsxs("button", {
                                        onClick: (_) => {
                                          _.stopPropagation(), Xt({
                                            username: x.author,
                                            avatarUrl: x.authorSnoovatarUrl
                                          }), dt(true);
                                        },
                                        className: "text-[10px] opacity-70 truncate flex items-center justify-center gap-1 hover:opacity-100 transition-opacity w-full",
                                        children: [
                                          x.authorSnoovatarUrl && s.jsx("img", {
                                            src: x.authorSnoovatarUrl,
                                            alt: `${x.author}'s avatar`,
                                            className: "w-4 h-4 rounded-full flex-shrink-0"
                                          }),
                                          s.jsxs("span", {
                                            children: [
                                              "by ",
                                              x.author
                                            ]
                                          })
                                        ]
                                      })
                                    ]
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center justify-between gap-1 bg-zinc-800/60 rounded px-1 py-0.5 border border-zinc-700/40",
                                children: [
                                  s.jsxs("div", {
                                    className: "flex items-center gap-0.5 text-zinc-400",
                                    children: [
                                      s.jsxs("svg", {
                                        className: "h-3 w-3",
                                        fill: "none",
                                        stroke: "currentColor",
                                        viewBox: "0 0 24 24",
                                        children: [
                                          s.jsx("path", {
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            strokeWidth: 2,
                                            d: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                                          }),
                                          s.jsx("path", {
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            strokeWidth: 2,
                                            d: "M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                          })
                                        ]
                                      }),
                                      s.jsx("span", {
                                        className: "text-[9px] font-medium",
                                        children: x.playCount
                                      })
                                    ]
                                  }),
                                  s.jsxs("div", {
                                    className: "flex items-center gap-1",
                                    children: [
                                      s.jsx("button", {
                                        onClick: async () => {
                                          const _ = b, O = b === 1 ? 0 : 1, P = O - _;
                                          R((G) => new Map(G).set(x.id, O)), z((G) => G && {
                                            ...G,
                                            posts: G.posts.map((B) => B.id === x.id ? {
                                              ...B,
                                              score: B.score + P,
                                              userVote: O
                                            } : B)
                                          }), Ut((G) => {
                                            const B = new Map(G);
                                            return B.forEach((ee, Ye) => {
                                              const wt = ee.posts.map((Qe) => Qe.id === x.id ? {
                                                ...Qe,
                                                score: Qe.score + P,
                                                userVote: O
                                              } : Qe);
                                              B.set(Ye, {
                                                ...ee,
                                                posts: wt
                                              });
                                            }), B;
                                          });
                                          try {
                                            await fetch("/api/vote", {
                                              method: "POST",
                                              headers: {
                                                "Content-Type": "application/json"
                                              },
                                              body: JSON.stringify({
                                                postId: x.id,
                                                vote: O
                                              })
                                            });
                                          } catch (G) {
                                            console.error("Vote failed", G), R((B) => new Map(B).set(x.id, _)), z((B) => B && {
                                              ...B,
                                              posts: B.posts.map((ee) => ee.id === x.id ? {
                                                ...ee,
                                                score: ee.score - P,
                                                userVote: _
                                              } : ee)
                                            }), Ut((B) => {
                                              const ee = new Map(B);
                                              return ee.forEach((Ye, wt) => {
                                                const Qe = Ye.posts.map((tt) => tt.id === x.id ? {
                                                  ...tt,
                                                  score: tt.score - P,
                                                  userVote: _
                                                } : tt);
                                                ee.set(wt, {
                                                  ...Ye,
                                                  posts: Qe
                                                });
                                              }), ee;
                                            });
                                          }
                                        },
                                        className: `p-0.5 rounded transition-colors ${b === 1 ? "text-orange-500" : "text-zinc-500 hover:text-orange-400"}`,
                                        children: s.jsx(Hm, {
                                          className: "h-3 w-3"
                                        })
                                      }),
                                      s.jsx("span", {
                                        className: "text-[9px] font-medium min-w-[20px] text-center",
                                        children: x.score
                                      }),
                                      s.jsx("button", {
                                        onClick: async () => {
                                          const _ = b, O = b === -1 ? 0 : -1, P = O - _;
                                          R((G) => new Map(G).set(x.id, O)), z((G) => G && {
                                            ...G,
                                            posts: G.posts.map((B) => B.id === x.id ? {
                                              ...B,
                                              score: B.score + P,
                                              userVote: O
                                            } : B)
                                          }), Ut((G) => {
                                            const B = new Map(G);
                                            return B.forEach((ee, Ye) => {
                                              const wt = ee.posts.map((Qe) => Qe.id === x.id ? {
                                                ...Qe,
                                                score: Qe.score + P,
                                                userVote: O
                                              } : Qe);
                                              B.set(Ye, {
                                                ...ee,
                                                posts: wt
                                              });
                                            }), B;
                                          });
                                          try {
                                            await fetch("/api/vote", {
                                              method: "POST",
                                              headers: {
                                                "Content-Type": "application/json"
                                              },
                                              body: JSON.stringify({
                                                postId: x.id,
                                                vote: O
                                              })
                                            });
                                          } catch (G) {
                                            console.error("Vote failed", G), R((B) => new Map(B).set(x.id, _)), z((B) => B && {
                                              ...B,
                                              posts: B.posts.map((ee) => ee.id === x.id ? {
                                                ...ee,
                                                score: ee.score - P,
                                                userVote: _
                                              } : ee)
                                            }), Ut((B) => {
                                              const ee = new Map(B);
                                              return ee.forEach((Ye, wt) => {
                                                const Qe = Ye.posts.map((tt) => tt.id === x.id ? {
                                                  ...tt,
                                                  score: tt.score - P,
                                                  userVote: _
                                                } : tt);
                                                ee.set(wt, {
                                                  ...Ye,
                                                  posts: Qe
                                                });
                                              }), ee;
                                            });
                                          }
                                        },
                                        className: `p-0.5 rounded transition-colors ${b === -1 ? "text-blue-500" : "text-zinc-500 hover:text-blue-400"}`,
                                        children: s.jsx(i0, {
                                          className: "h-3 w-3"
                                        })
                                      })
                                    ]
                                  })
                                ]
                              })
                            ]
                          }, x.id);
                        })
                      }),
                      s.jsxs("div", {
                        className: "flex items-center justify-center gap-3 mt-3 pt-2 border-t border-zinc-700 flex-shrink-0",
                        children: [
                          s.jsx("button", {
                            onClick: () => Ee((x) => Math.max(1, x - 1)),
                            disabled: ae === 1,
                            className: "px-6 py-1 text-[10px] rounded border border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700/80 disabled:opacity-30 disabled:cursor-not-allowed",
                            children: s.jsx(km, {
                              className: "h-3 w-3"
                            })
                          }),
                          s.jsxs("span", {
                            className: "text-[10px]",
                            children: [
                              "Page ",
                              ae
                            ]
                          }),
                          s.jsx("button", {
                            onClick: () => Ee((x) => x + 1),
                            disabled: !r.hasMore,
                            className: "px-6 py-1 text-[10px] rounded border border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700/80 disabled:opacity-30 disabled:cursor-not-allowed",
                            children: s.jsx(ir, {
                              className: "h-3 w-3"
                            })
                          })
                        ]
                      })
                    ]
                  }) : s.jsx("div", {
                    className: "text-center py-8 text-[10px] opacity-70",
                    children: "No builds found"
                  })
                })
              ]
            })
          })
        }),
        be && Ne && s.jsx("div", {
          className: "fixed inset-0 z-[70] bg-black/75 backdrop-blur-[1px] flex items-center justify-center p-4",
          onClick: () => dt(false),
          children: s.jsxs("div", {
            className: "w-full max-w-sm bg-zinc-900/95 text-white border border-zinc-700 rounded-lg flex flex-col max-h-[90vh]",
            onClick: (x) => x.stopPropagation(),
            children: [
              s.jsxs("div", {
                className: "flex items-center justify-between border-b border-zinc-700 px-3 py-2 flex-shrink-0",
                children: [
                  s.jsx("h2", {
                    className: "text-xs font-semibold",
                    children: "User Levels"
                  }),
                  s.jsx("button", {
                    "aria-label": "Close",
                    onClick: () => dt(false),
                    className: "rounded-md p-1 hover:bg-zinc-800/80",
                    children: s.jsx(Xl, {
                      className: "h-3 w-3"
                    })
                  })
                ]
              }),
              s.jsxs("div", {
                className: "p-3 space-y-3 flex-shrink-0",
                children: [
                  s.jsxs("div", {
                    className: "flex items-center gap-2",
                    children: [
                      Ne.avatarUrl ? s.jsx("img", {
                        src: Ne.avatarUrl,
                        alt: `${Ne.username}'s avatar`,
                        className: "w-12 h-12 rounded-full border-2 border-zinc-700 flex-shrink-0"
                      }) : s.jsx("div", {
                        className: "w-12 h-12 rounded-full bg-zinc-800 border-2 border-zinc-700 flex items-center justify-center flex-shrink-0",
                        children: s.jsx("span", {
                          className: "text-xl opacity-50",
                          children: "\u{1F464}"
                        })
                      }),
                      s.jsx("div", {
                        className: "flex-1 min-w-0",
                        children: s.jsxs("h3", {
                          className: `font-semibold break-all ${Ne.username.length > 24 ? "text-[7px]" : Ne.username.length > 20 ? "text-[8px]" : Ne.username.length > 16 ? "text-[9px]" : Ne.username.length > 12 ? "text-[10px]" : "text-xs"}`,
                          children: [
                            "u/",
                            Ne.username
                          ]
                        })
                      }),
                      s.jsxs("div", {
                        className: "flex gap-2 ml-auto flex-shrink-0",
                        children: [
                          s.jsxs("div", {
                            className: "bg-zinc-800/50 rounded-lg px-2 py-1.5 text-center border border-zinc-700/50",
                            children: [
                              s.jsx("div", {
                                className: "text-sm font-bold text-green-400",
                                children: ((_a = je == null ? void 0 : je.stats) == null ? void 0 : _a.totalPlaysReceived) ?? "..."
                              }),
                              s.jsx("div", {
                                className: "text-[8px] opacity-70",
                                children: "Plays Rcvd"
                              })
                            ]
                          }),
                          s.jsxs("div", {
                            className: "bg-zinc-800/50 rounded-lg px-2 py-1.5 text-center border border-zinc-700/50",
                            children: [
                              s.jsx("div", {
                                className: "text-sm font-bold text-blue-400",
                                children: ((_b = je == null ? void 0 : je.stats) == null ? void 0 : _b.totalPlaysMade) ?? "..."
                              }),
                              s.jsx("div", {
                                className: "text-[8px] opacity-70",
                                children: "Levels Played"
                              })
                            ]
                          }),
                          s.jsxs("div", {
                            className: "bg-zinc-800/50 rounded-lg px-2 py-1.5 text-center border border-zinc-700/50",
                            children: [
                              s.jsx("div", {
                                className: "text-sm font-bold text-purple-400",
                                children: ((_c = je == null ? void 0 : je.stats) == null ? void 0 : _c.totalBuilds) ?? "..."
                              }),
                              s.jsx("div", {
                                className: "text-[8px] opacity-70",
                                children: "Builds"
                              })
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  s.jsx("div", {
                    className: "grid grid-cols-2 gap-2",
                    children: ya ? s.jsx("div", {
                      className: "col-span-2 text-center py-8 text-[10px] opacity-70",
                      children: "Loading builds..."
                    }) : je && je.posts.length > 0 ? je.posts.map((x) => {
                      const b = Ga.get(x.id) || 0;
                      return s.jsxs("div", {
                        className: "flex flex-col gap-1",
                        children: [
                          s.jsxs("button", {
                            onClick: async () => {
                              var _a2, _b2;
                              if (!x.buildCode && !x.buildKey) {
                                Te("This post has no build data", "error");
                                return;
                              }
                              try {
                                let _ = x.buildCode;
                                if (!_ && x.buildKey) {
                                  const P = await fetch(`/api/share/resolve?key=${x.buildKey}`);
                                  if (!P.ok) throw new Error(`HTTP ${P.status}`);
                                  _ = (await P.json()).buildCode;
                                }
                                if (!_) throw new Error("No build code found");
                                if (await ((_b2 = (_a2 = q.current) == null ? void 0 : _a2.importBuildCode) == null ? void 0 : _b2.call(_a2, _))) Te("Build loaded!", "success"), Rt(true), dt(false), Je(false), oe(false), Z(x.allowRemix !== false), $(Pt !== null && x.author === Pt), te(x.id), it(x.parentPostId ?? null), ml(x.childPostId ?? null), bt(x.id);
                                else throw new Error("Import failed");
                              } catch (_) {
                                console.error("Failed to load build", _), Te("Failed to load build", "error");
                              }
                            },
                            className: "group relative aspect-square rounded border border-zinc-700/60 bg-zinc-800/40 overflow-hidden hover:border-zinc-600 hover:bg-zinc-700/40 transition-colors",
                            children: [
                              x.thumbnailUrl ? s.jsx("img", {
                                src: x.thumbnailUrl,
                                alt: x.title,
                                className: "w-full h-full object-cover"
                              }) : s.jsx("div", {
                                className: "w-full h-full flex items-center justify-center text-[8px] opacity-50",
                                children: "No preview"
                              }),
                              s.jsx("div", {
                                className: "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-1.5",
                                children: s.jsx("div", {
                                  className: "text-[9px] font-medium truncate text-center",
                                  children: x.title
                                })
                              })
                            ]
                          }),
                          s.jsxs("div", {
                            className: "flex items-center justify-between gap-1 bg-zinc-800/60 rounded px-1 py-0.5 border border-zinc-700/40",
                            children: [
                              s.jsxs("div", {
                                className: "flex items-center gap-0.5 text-zinc-400",
                                children: [
                                  s.jsxs("svg", {
                                    className: "h-3 w-3",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: [
                                      s.jsx("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                                      }),
                                      s.jsx("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                      })
                                    ]
                                  }),
                                  s.jsx("span", {
                                    className: "text-[9px] font-medium",
                                    children: x.playCount
                                  })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center gap-1",
                                children: [
                                  s.jsx("button", {
                                    onClick: async () => {
                                      const _ = b, O = b === 1 ? 0 : 1, P = O - _;
                                      R((G) => new Map(G).set(x.id, O)), de((G) => G ? {
                                        ...G,
                                        posts: G.posts.map((B) => B.id === x.id ? {
                                          ...B,
                                          score: B.score + P,
                                          userVote: O
                                        } : B)
                                      } : null);
                                      try {
                                        const G = await fetch("/api/vote", {
                                          method: "POST",
                                          headers: {
                                            "Content-Type": "application/json"
                                          },
                                          body: JSON.stringify({
                                            postId: x.id,
                                            vote: O
                                          })
                                        });
                                        if (!G.ok) throw new Error(`HTTP ${G.status}`);
                                      } catch (G) {
                                        console.error("Failed to vote", G), R((B) => new Map(B).set(x.id, _)), de((B) => B ? {
                                          ...B,
                                          posts: B.posts.map((ee) => ee.id === x.id ? {
                                            ...ee,
                                            score: ee.score - P,
                                            userVote: _
                                          } : ee)
                                        } : null), Te("Failed to vote", "error");
                                      }
                                    },
                                    className: `text-[10px] transition-colors ${b === 1 ? "text-orange-400" : "text-zinc-400 hover:text-orange-400"}`,
                                    children: "\u25B2"
                                  }),
                                  s.jsx("span", {
                                    className: "text-[9px] font-medium min-w-[20px] text-center",
                                    children: x.score
                                  }),
                                  s.jsx("button", {
                                    onClick: async () => {
                                      const _ = b, O = b === -1 ? 0 : -1, P = O - _;
                                      R((G) => new Map(G).set(x.id, O)), de((G) => G ? {
                                        ...G,
                                        posts: G.posts.map((B) => B.id === x.id ? {
                                          ...B,
                                          score: B.score + P,
                                          userVote: O
                                        } : B)
                                      } : null);
                                      try {
                                        const G = await fetch("/api/vote", {
                                          method: "POST",
                                          headers: {
                                            "Content-Type": "application/json"
                                          },
                                          body: JSON.stringify({
                                            postId: x.id,
                                            vote: O
                                          })
                                        });
                                        if (!G.ok) throw new Error(`HTTP ${G.status}`);
                                      } catch (G) {
                                        console.error("Failed to vote", G), R((B) => new Map(B).set(x.id, _)), de((B) => B ? {
                                          ...B,
                                          posts: B.posts.map((ee) => ee.id === x.id ? {
                                            ...ee,
                                            score: ee.score - P,
                                            userVote: _
                                          } : ee)
                                        } : null), Te("Failed to vote", "error");
                                      }
                                    },
                                    className: `text-[10px] transition-colors ${b === -1 ? "text-blue-400" : "text-zinc-400 hover:text-blue-400"}`,
                                    children: "\u25BC"
                                  })
                                ]
                              })
                            ]
                          })
                        ]
                      }, x.id);
                    }) : s.jsx("div", {
                      className: "col-span-2 text-center py-8 text-[10px] opacity-70",
                      children: "No builds found"
                    })
                  }),
                  je && je.posts.length > 0 && s.jsxs("div", {
                    className: "flex items-center justify-center gap-2 pt-2 border-t border-zinc-800",
                    children: [
                      s.jsx("button", {
                        onClick: () => wl((x) => Math.max(1, x - 1)),
                        disabled: cl === 1,
                        className: "px-2 py-1 text-[10px] text-zinc-400 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed",
                        children: "<"
                      }),
                      s.jsxs("span", {
                        className: "text-[10px] text-zinc-400",
                        children: [
                          "Page ",
                          cl
                        ]
                      }),
                      s.jsx("button", {
                        onClick: () => wl((x) => x + 1),
                        disabled: !je.hasMore,
                        className: "px-2 py-1 text-[10px] text-zinc-400 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed",
                        children: ">"
                      })
                    ]
                  })
                ]
              })
            ]
          })
        })
      ]
    });
  }
  const kx = () => s.jsx(Ux, {});
  Nm.createRoot(document.getElementById("root")).render(s.jsx(Y.StrictMode, {
    children: s.jsx(kx, {})
  }));
})();
