import e1, { useRef as kE, useMemo as $E, useEffect as WE } from "react";
import g2 from "react-dom";
import { gsap as Lv } from "gsap";
function FE(E) {
  return E && E.__esModule && Object.prototype.hasOwnProperty.call(E, "default") ? E.default : E;
}
var Ov = { exports: {} }, v0 = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var QT;
function IE() {
  if (QT) return v0;
  QT = 1;
  var E = Symbol.for("react.transitional.element"), p = Symbol.for("react.fragment");
  function A(m, v, O) {
    var X = null;
    if (O !== void 0 && (X = "" + O), v.key !== void 0 && (X = "" + v.key), "key" in v) {
      O = {};
      for (var C in v)
        C !== "key" && (O[C] = v[C]);
    } else O = v;
    return v = O.ref, {
      $$typeof: E,
      type: m,
      key: X,
      ref: v !== void 0 ? v : null,
      props: O
    };
  }
  return v0.Fragment = p, v0.jsx = A, v0.jsxs = A, v0;
}
var b0 = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ZT;
function PE() {
  return ZT || (ZT = 1, process.env.NODE_ENV !== "production" && function() {
    function E(S) {
      if (S == null) return null;
      if (typeof S == "function")
        return S.$$typeof === fe ? null : S.displayName || S.name || null;
      if (typeof S == "string") return S;
      switch (S) {
        case Pe:
          return "Fragment";
        case Ye:
          return "Profiler";
        case Me:
          return "StrictMode";
        case Jt:
          return "Suspense";
        case Ge:
          return "SuspenseList";
        case he:
          return "Activity";
      }
      if (typeof S == "object")
        switch (typeof S.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), S.$$typeof) {
          case ce:
            return "Portal";
          case et:
            return (S.displayName || "Context") + ".Provider";
          case rt:
            return (S._context.displayName || "Context") + ".Consumer";
          case Ae:
            var ne = S.render;
            return S = S.displayName, S || (S = ne.displayName || ne.name || "", S = S !== "" ? "ForwardRef(" + S + ")" : "ForwardRef"), S;
          case oe:
            return ne = S.displayName || null, ne !== null ? ne : E(S.type) || "Memo";
          case Et:
            ne = S._payload, S = S._init;
            try {
              return E(S(ne));
            } catch {
            }
        }
      return null;
    }
    function p(S) {
      return "" + S;
    }
    function A(S) {
      try {
        p(S);
        var ne = !1;
      } catch {
        ne = !0;
      }
      if (ne) {
        ne = console;
        var ae = ne.error, Se = typeof Symbol == "function" && Symbol.toStringTag && S[Symbol.toStringTag] || S.constructor.name || "Object";
        return ae.call(
          ne,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          Se
        ), p(S);
      }
    }
    function m(S) {
      if (S === Pe) return "<>";
      if (typeof S == "object" && S !== null && S.$$typeof === Et)
        return "<...>";
      try {
        var ne = E(S);
        return ne ? "<" + ne + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function v() {
      var S = Ce.A;
      return S === null ? null : S.getOwner();
    }
    function O() {
      return Error("react-stack-top-frame");
    }
    function X(S) {
      if (le.call(S, "key")) {
        var ne = Object.getOwnPropertyDescriptor(S, "key").get;
        if (ne && ne.isReactWarning) return !1;
      }
      return S.key !== void 0;
    }
    function C(S, ne) {
      function ae() {
        vt || (vt = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          ne
        ));
      }
      ae.isReactWarning = !0, Object.defineProperty(S, "key", {
        get: ae,
        configurable: !0
      });
    }
    function G() {
      var S = E(this.type);
      return M[S] || (M[S] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), S = this.props.ref, S !== void 0 ? S : null;
    }
    function de(S, ne, ae, Se, xe, dt, Oe, Yt) {
      return ae = dt.ref, S = {
        $$typeof: J,
        type: S,
        key: ne,
        props: dt,
        _owner: xe
      }, (ae !== void 0 ? ae : null) !== null ? Object.defineProperty(S, "ref", {
        enumerable: !1,
        get: G
      }) : Object.defineProperty(S, "ref", { enumerable: !1, value: null }), S._store = {}, Object.defineProperty(S._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(S, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(S, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: Oe
      }), Object.defineProperty(S, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: Yt
      }), Object.freeze && (Object.freeze(S.props), Object.freeze(S)), S;
    }
    function ye(S, ne, ae, Se, xe, dt, Oe, Yt) {
      var nt = ne.children;
      if (nt !== void 0)
        if (Se)
          if (Gt(nt)) {
            for (Se = 0; Se < nt.length; Se++)
              pe(nt[Se]);
            Object.freeze && Object.freeze(nt);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else pe(nt);
      if (le.call(ne, "key")) {
        nt = E(S);
        var At = Object.keys(ne).filter(function(fl) {
          return fl !== "key";
        });
        Se = 0 < At.length ? "{key: someKey, " + At.join(": ..., ") + ": ...}" : "{key: someKey}", se[nt + Se] || (At = 0 < At.length ? "{" + At.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          Se,
          nt,
          At,
          nt
        ), se[nt + Se] = !0);
      }
      if (nt = null, ae !== void 0 && (A(ae), nt = "" + ae), X(ne) && (A(ne.key), nt = "" + ne.key), "key" in ne) {
        ae = {};
        for (var Al in ne)
          Al !== "key" && (ae[Al] = ne[Al]);
      } else ae = ne;
      return nt && C(
        ae,
        typeof S == "function" ? S.displayName || S.name || "Unknown" : S
      ), de(
        S,
        nt,
        dt,
        xe,
        v(),
        ae,
        Oe,
        Yt
      );
    }
    function pe(S) {
      typeof S == "object" && S !== null && S.$$typeof === J && S._store && (S._store.validated = 1);
    }
    var P = e1, J = Symbol.for("react.transitional.element"), ce = Symbol.for("react.portal"), Pe = Symbol.for("react.fragment"), Me = Symbol.for("react.strict_mode"), Ye = Symbol.for("react.profiler"), rt = Symbol.for("react.consumer"), et = Symbol.for("react.context"), Ae = Symbol.for("react.forward_ref"), Jt = Symbol.for("react.suspense"), Ge = Symbol.for("react.suspense_list"), oe = Symbol.for("react.memo"), Et = Symbol.for("react.lazy"), he = Symbol.for("react.activity"), fe = Symbol.for("react.client.reference"), Ce = P.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, le = Object.prototype.hasOwnProperty, Gt = Array.isArray, gt = console.createTask ? console.createTask : function() {
      return null;
    };
    P = {
      react_stack_bottom_frame: function(S) {
        return S();
      }
    };
    var vt, M = {}, j = P.react_stack_bottom_frame.bind(
      P,
      O
    )(), I = gt(m(O)), se = {};
    b0.Fragment = Pe, b0.jsx = function(S, ne, ae, Se, xe) {
      var dt = 1e4 > Ce.recentlyCreatedOwnerStacks++;
      return ye(
        S,
        ne,
        ae,
        !1,
        Se,
        xe,
        dt ? Error("react-stack-top-frame") : j,
        dt ? gt(m(S)) : I
      );
    }, b0.jsxs = function(S, ne, ae, Se, xe) {
      var dt = 1e4 > Ce.recentlyCreatedOwnerStacks++;
      return ye(
        S,
        ne,
        ae,
        !0,
        Se,
        xe,
        dt ? Error("react-stack-top-frame") : j,
        dt ? gt(m(S)) : I
      );
    };
  }()), b0;
}
var JT;
function eA() {
  return JT || (JT = 1, process.env.NODE_ENV === "production" ? Ov.exports = IE() : Ov.exports = PE()), Ov.exports;
}
var x0 = eA(), Mv = { exports: {} }, S0 = {}, xv = { exports: {} }, bb = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var KT;
function tA() {
  return KT || (KT = 1, function(E) {
    function p(M, j) {
      var I = M.length;
      M.push(j);
      e: for (; 0 < I; ) {
        var se = I - 1 >>> 1, S = M[se];
        if (0 < v(S, j))
          M[se] = j, M[I] = S, I = se;
        else break e;
      }
    }
    function A(M) {
      return M.length === 0 ? null : M[0];
    }
    function m(M) {
      if (M.length === 0) return null;
      var j = M[0], I = M.pop();
      if (I !== j) {
        M[0] = I;
        e: for (var se = 0, S = M.length, ne = S >>> 1; se < ne; ) {
          var ae = 2 * (se + 1) - 1, Se = M[ae], xe = ae + 1, dt = M[xe];
          if (0 > v(Se, I))
            xe < S && 0 > v(dt, Se) ? (M[se] = dt, M[xe] = I, se = xe) : (M[se] = Se, M[ae] = I, se = ae);
          else if (xe < S && 0 > v(dt, I))
            M[se] = dt, M[xe] = I, se = xe;
          else break e;
        }
      }
      return j;
    }
    function v(M, j) {
      var I = M.sortIndex - j.sortIndex;
      return I !== 0 ? I : M.id - j.id;
    }
    if (E.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var O = performance;
      E.unstable_now = function() {
        return O.now();
      };
    } else {
      var X = Date, C = X.now();
      E.unstable_now = function() {
        return X.now() - C;
      };
    }
    var G = [], de = [], ye = 1, pe = null, P = 3, J = !1, ce = !1, Pe = !1, Me = !1, Ye = typeof setTimeout == "function" ? setTimeout : null, rt = typeof clearTimeout == "function" ? clearTimeout : null, et = typeof setImmediate < "u" ? setImmediate : null;
    function Ae(M) {
      for (var j = A(de); j !== null; ) {
        if (j.callback === null) m(de);
        else if (j.startTime <= M)
          m(de), j.sortIndex = j.expirationTime, p(G, j);
        else break;
        j = A(de);
      }
    }
    function Jt(M) {
      if (Pe = !1, Ae(M), !ce)
        if (A(G) !== null)
          ce = !0, Ge || (Ge = !0, le());
        else {
          var j = A(de);
          j !== null && vt(Jt, j.startTime - M);
        }
    }
    var Ge = !1, oe = -1, Et = 5, he = -1;
    function fe() {
      return Me ? !0 : !(E.unstable_now() - he < Et);
    }
    function Ce() {
      if (Me = !1, Ge) {
        var M = E.unstable_now();
        he = M;
        var j = !0;
        try {
          e: {
            ce = !1, Pe && (Pe = !1, rt(oe), oe = -1), J = !0;
            var I = P;
            try {
              t: {
                for (Ae(M), pe = A(G); pe !== null && !(pe.expirationTime > M && fe()); ) {
                  var se = pe.callback;
                  if (typeof se == "function") {
                    pe.callback = null, P = pe.priorityLevel;
                    var S = se(
                      pe.expirationTime <= M
                    );
                    if (M = E.unstable_now(), typeof S == "function") {
                      pe.callback = S, Ae(M), j = !0;
                      break t;
                    }
                    pe === A(G) && m(G), Ae(M);
                  } else m(G);
                  pe = A(G);
                }
                if (pe !== null) j = !0;
                else {
                  var ne = A(de);
                  ne !== null && vt(
                    Jt,
                    ne.startTime - M
                  ), j = !1;
                }
              }
              break e;
            } finally {
              pe = null, P = I, J = !1;
            }
            j = void 0;
          }
        } finally {
          j ? le() : Ge = !1;
        }
      }
    }
    var le;
    if (typeof et == "function")
      le = function() {
        et(Ce);
      };
    else if (typeof MessageChannel < "u") {
      var Gt = new MessageChannel(), gt = Gt.port2;
      Gt.port1.onmessage = Ce, le = function() {
        gt.postMessage(null);
      };
    } else
      le = function() {
        Ye(Ce, 0);
      };
    function vt(M, j) {
      oe = Ye(function() {
        M(E.unstable_now());
      }, j);
    }
    E.unstable_IdlePriority = 5, E.unstable_ImmediatePriority = 1, E.unstable_LowPriority = 4, E.unstable_NormalPriority = 3, E.unstable_Profiling = null, E.unstable_UserBlockingPriority = 2, E.unstable_cancelCallback = function(M) {
      M.callback = null;
    }, E.unstable_forceFrameRate = function(M) {
      0 > M || 125 < M ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Et = 0 < M ? Math.floor(1e3 / M) : 5;
    }, E.unstable_getCurrentPriorityLevel = function() {
      return P;
    }, E.unstable_next = function(M) {
      switch (P) {
        case 1:
        case 2:
        case 3:
          var j = 3;
          break;
        default:
          j = P;
      }
      var I = P;
      P = j;
      try {
        return M();
      } finally {
        P = I;
      }
    }, E.unstable_requestPaint = function() {
      Me = !0;
    }, E.unstable_runWithPriority = function(M, j) {
      switch (M) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          M = 3;
      }
      var I = P;
      P = M;
      try {
        return j();
      } finally {
        P = I;
      }
    }, E.unstable_scheduleCallback = function(M, j, I) {
      var se = E.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? se + I : se) : I = se, M) {
        case 1:
          var S = -1;
          break;
        case 2:
          S = 250;
          break;
        case 5:
          S = 1073741823;
          break;
        case 4:
          S = 1e4;
          break;
        default:
          S = 5e3;
      }
      return S = I + S, M = {
        id: ye++,
        callback: j,
        priorityLevel: M,
        startTime: I,
        expirationTime: S,
        sortIndex: -1
      }, I > se ? (M.sortIndex = I, p(de, M), A(G) === null && M === A(de) && (Pe ? (rt(oe), oe = -1) : Pe = !0, vt(Jt, I - se))) : (M.sortIndex = S, p(G, M), ce || J || (ce = !0, Ge || (Ge = !0, le()))), M;
    }, E.unstable_shouldYield = fe, E.unstable_wrapCallback = function(M) {
      var j = P;
      return function() {
        var I = P;
        P = j;
        try {
          return M.apply(this, arguments);
        } finally {
          P = I;
        }
      };
    };
  }(bb)), bb;
}
var Sb = {};
/**
 * @license React
 * scheduler.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kT;
function lA() {
  return kT || (kT = 1, function(E) {
    process.env.NODE_ENV !== "production" && function() {
      function p() {
        if (Jt = !1, he) {
          var M = E.unstable_now();
          le = M;
          var j = !0;
          try {
            e: {
              et = !1, Ae && (Ae = !1, oe(fe), fe = -1), rt = !0;
              var I = Ye;
              try {
                t: {
                  for (X(M), Me = m(J); Me !== null && !(Me.expirationTime > M && G()); ) {
                    var se = Me.callback;
                    if (typeof se == "function") {
                      Me.callback = null, Ye = Me.priorityLevel;
                      var S = se(
                        Me.expirationTime <= M
                      );
                      if (M = E.unstable_now(), typeof S == "function") {
                        Me.callback = S, X(M), j = !0;
                        break t;
                      }
                      Me === m(J) && v(J), X(M);
                    } else v(J);
                    Me = m(J);
                  }
                  if (Me !== null) j = !0;
                  else {
                    var ne = m(ce);
                    ne !== null && de(
                      C,
                      ne.startTime - M
                    ), j = !1;
                  }
                }
                break e;
              } finally {
                Me = null, Ye = I, rt = !1;
              }
              j = void 0;
            }
          } finally {
            j ? Gt() : he = !1;
          }
        }
      }
      function A(M, j) {
        var I = M.length;
        M.push(j);
        e: for (; 0 < I; ) {
          var se = I - 1 >>> 1, S = M[se];
          if (0 < O(S, j))
            M[se] = j, M[I] = S, I = se;
          else break e;
        }
      }
      function m(M) {
        return M.length === 0 ? null : M[0];
      }
      function v(M) {
        if (M.length === 0) return null;
        var j = M[0], I = M.pop();
        if (I !== j) {
          M[0] = I;
          e: for (var se = 0, S = M.length, ne = S >>> 1; se < ne; ) {
            var ae = 2 * (se + 1) - 1, Se = M[ae], xe = ae + 1, dt = M[xe];
            if (0 > O(Se, I))
              xe < S && 0 > O(dt, Se) ? (M[se] = dt, M[xe] = I, se = xe) : (M[se] = Se, M[ae] = I, se = ae);
            else if (xe < S && 0 > O(dt, I))
              M[se] = dt, M[xe] = I, se = xe;
            else break e;
          }
        }
        return j;
      }
      function O(M, j) {
        var I = M.sortIndex - j.sortIndex;
        return I !== 0 ? I : M.id - j.id;
      }
      function X(M) {
        for (var j = m(ce); j !== null; ) {
          if (j.callback === null) v(ce);
          else if (j.startTime <= M)
            v(ce), j.sortIndex = j.expirationTime, A(J, j);
          else break;
          j = m(ce);
        }
      }
      function C(M) {
        if (Ae = !1, X(M), !et)
          if (m(J) !== null)
            et = !0, he || (he = !0, Gt());
          else {
            var j = m(ce);
            j !== null && de(
              C,
              j.startTime - M
            );
          }
      }
      function G() {
        return Jt ? !0 : !(E.unstable_now() - le < Ce);
      }
      function de(M, j) {
        fe = Ge(function() {
          M(E.unstable_now());
        }, j);
      }
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error()), E.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
        var ye = performance;
        E.unstable_now = function() {
          return ye.now();
        };
      } else {
        var pe = Date, P = pe.now();
        E.unstable_now = function() {
          return pe.now() - P;
        };
      }
      var J = [], ce = [], Pe = 1, Me = null, Ye = 3, rt = !1, et = !1, Ae = !1, Jt = !1, Ge = typeof setTimeout == "function" ? setTimeout : null, oe = typeof clearTimeout == "function" ? clearTimeout : null, Et = typeof setImmediate < "u" ? setImmediate : null, he = !1, fe = -1, Ce = 5, le = -1;
      if (typeof Et == "function")
        var Gt = function() {
          Et(p);
        };
      else if (typeof MessageChannel < "u") {
        var gt = new MessageChannel(), vt = gt.port2;
        gt.port1.onmessage = p, Gt = function() {
          vt.postMessage(null);
        };
      } else
        Gt = function() {
          Ge(p, 0);
        };
      E.unstable_IdlePriority = 5, E.unstable_ImmediatePriority = 1, E.unstable_LowPriority = 4, E.unstable_NormalPriority = 3, E.unstable_Profiling = null, E.unstable_UserBlockingPriority = 2, E.unstable_cancelCallback = function(M) {
        M.callback = null;
      }, E.unstable_forceFrameRate = function(M) {
        0 > M || 125 < M ? console.error(
          "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
        ) : Ce = 0 < M ? Math.floor(1e3 / M) : 5;
      }, E.unstable_getCurrentPriorityLevel = function() {
        return Ye;
      }, E.unstable_next = function(M) {
        switch (Ye) {
          case 1:
          case 2:
          case 3:
            var j = 3;
            break;
          default:
            j = Ye;
        }
        var I = Ye;
        Ye = j;
        try {
          return M();
        } finally {
          Ye = I;
        }
      }, E.unstable_requestPaint = function() {
        Jt = !0;
      }, E.unstable_runWithPriority = function(M, j) {
        switch (M) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            M = 3;
        }
        var I = Ye;
        Ye = M;
        try {
          return j();
        } finally {
          Ye = I;
        }
      }, E.unstable_scheduleCallback = function(M, j, I) {
        var se = E.unstable_now();
        switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? se + I : se) : I = se, M) {
          case 1:
            var S = -1;
            break;
          case 2:
            S = 250;
            break;
          case 5:
            S = 1073741823;
            break;
          case 4:
            S = 1e4;
            break;
          default:
            S = 5e3;
        }
        return S = I + S, M = {
          id: Pe++,
          callback: j,
          priorityLevel: M,
          startTime: I,
          expirationTime: S,
          sortIndex: -1
        }, I > se ? (M.sortIndex = I, A(ce, M), m(J) === null && M === m(ce) && (Ae ? (oe(fe), fe = -1) : Ae = !0, de(C, I - se))) : (M.sortIndex = S, A(J, M), et || rt || (et = !0, he || (he = !0, Gt()))), M;
      }, E.unstable_shouldYield = G, E.unstable_wrapCallback = function(M) {
        var j = Ye;
        return function() {
          var I = Ye;
          Ye = j;
          try {
            return M.apply(this, arguments);
          } finally {
            Ye = I;
          }
        };
      }, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    }();
  }(Sb)), Sb;
}
var $T;
function v2() {
  return $T || ($T = 1, process.env.NODE_ENV === "production" ? xv.exports = tA() : xv.exports = lA()), xv.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var WT;
function aA() {
  if (WT) return S0;
  WT = 1;
  var E = v2(), p = e1, A = g2;
  function m(l) {
    var n = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        n += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function v(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function O(l) {
    var n = l, u = l;
    if (l.alternate) for (; n.return; ) n = n.return;
    else {
      l = n;
      do
        n = l, (n.flags & 4098) !== 0 && (u = n.return), l = n.return;
      while (l);
    }
    return n.tag === 3 ? u : null;
  }
  function X(l) {
    if (l.tag === 13) {
      var n = l.memoizedState;
      if (n === null && (l = l.alternate, l !== null && (n = l.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function C(l) {
    if (O(l) !== l)
      throw Error(m(188));
  }
  function G(l) {
    var n = l.alternate;
    if (!n) {
      if (n = O(l), n === null) throw Error(m(188));
      return n !== l ? null : l;
    }
    for (var u = l, c = n; ; ) {
      var s = u.return;
      if (s === null) break;
      var r = s.alternate;
      if (r === null) {
        if (c = s.return, c !== null) {
          u = c;
          continue;
        }
        break;
      }
      if (s.child === r.child) {
        for (r = s.child; r; ) {
          if (r === u) return C(s), l;
          if (r === c) return C(s), n;
          r = r.sibling;
        }
        throw Error(m(188));
      }
      if (u.return !== c.return) u = s, c = r;
      else {
        for (var y = !1, g = s.child; g; ) {
          if (g === u) {
            y = !0, u = s, c = r;
            break;
          }
          if (g === c) {
            y = !0, c = s, u = r;
            break;
          }
          g = g.sibling;
        }
        if (!y) {
          for (g = r.child; g; ) {
            if (g === u) {
              y = !0, u = r, c = s;
              break;
            }
            if (g === c) {
              y = !0, c = r, u = s;
              break;
            }
            g = g.sibling;
          }
          if (!y) throw Error(m(189));
        }
      }
      if (u.alternate !== c) throw Error(m(190));
    }
    if (u.tag !== 3) throw Error(m(188));
    return u.stateNode.current === u ? l : n;
  }
  function de(l) {
    var n = l.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return l;
    for (l = l.child; l !== null; ) {
      if (n = de(l), n !== null) return n;
      l = l.sibling;
    }
    return null;
  }
  var ye = Object.assign, pe = Symbol.for("react.element"), P = Symbol.for("react.transitional.element"), J = Symbol.for("react.portal"), ce = Symbol.for("react.fragment"), Pe = Symbol.for("react.strict_mode"), Me = Symbol.for("react.profiler"), Ye = Symbol.for("react.provider"), rt = Symbol.for("react.consumer"), et = Symbol.for("react.context"), Ae = Symbol.for("react.forward_ref"), Jt = Symbol.for("react.suspense"), Ge = Symbol.for("react.suspense_list"), oe = Symbol.for("react.memo"), Et = Symbol.for("react.lazy"), he = Symbol.for("react.activity"), fe = Symbol.for("react.memo_cache_sentinel"), Ce = Symbol.iterator;
  function le(l) {
    return l === null || typeof l != "object" ? null : (l = Ce && l[Ce] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var Gt = Symbol.for("react.client.reference");
  function gt(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === Gt ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case ce:
        return "Fragment";
      case Me:
        return "Profiler";
      case Pe:
        return "StrictMode";
      case Jt:
        return "Suspense";
      case Ge:
        return "SuspenseList";
      case he:
        return "Activity";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case J:
          return "Portal";
        case et:
          return (l.displayName || "Context") + ".Provider";
        case rt:
          return (l._context.displayName || "Context") + ".Consumer";
        case Ae:
          var n = l.render;
          return l = l.displayName, l || (l = n.displayName || n.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case oe:
          return n = l.displayName || null, n !== null ? n : gt(l.type) || "Memo";
        case Et:
          n = l._payload, l = l._init;
          try {
            return gt(l(n));
          } catch {
          }
      }
    return null;
  }
  var vt = Array.isArray, M = p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = A.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, se = [], S = -1;
  function ne(l) {
    return { current: l };
  }
  function ae(l) {
    0 > S || (l.current = se[S], se[S] = null, S--);
  }
  function Se(l, n) {
    S++, se[S] = l.current, l.current = n;
  }
  var xe = ne(null), dt = ne(null), Oe = ne(null), Yt = ne(null);
  function nt(l, n) {
    switch (Se(Oe, n), Se(dt, l), Se(xe, null), n.nodeType) {
      case 9:
      case 11:
        l = (l = n.documentElement) && (l = l.namespaceURI) ? Qi(l) : 0;
        break;
      default:
        if (l = n.tagName, n = n.namespaceURI)
          n = Qi(n), l = jf(n, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    ae(xe), Se(xe, l);
  }
  function At() {
    ae(xe), ae(dt), ae(Oe);
  }
  function Al(l) {
    l.memoizedState !== null && Se(Yt, l);
    var n = xe.current, u = jf(n, l.type);
    n !== u && (Se(dt, l), Se(xe, u));
  }
  function fl(l) {
    dt.current === l && (ae(xe), ae(dt)), Yt.current === l && (ae(Yt), un._currentValue = I);
  }
  var wl = Object.prototype.hasOwnProperty, $e = E.unstable_scheduleCallback, It = E.unstable_cancelCallback, ba = E.unstable_shouldYield, Rl = E.unstable_requestPaint, V = E.unstable_now, Gl = E.unstable_getCurrentPriorityLevel, Yn = E.unstable_ImmediatePriority, qn = E.unstable_UserBlockingPriority, Xt = E.unstable_NormalPriority, rn = E.unstable_LowPriority, Ua = E.unstable_IdlePriority, Ei = E.log, Dl = E.unstable_setDisableYieldValue, Ca = null, it = null;
  function zl(l) {
    if (typeof Ei == "function" && Dl(l), it && typeof it.setStrictMode == "function")
      try {
        it.setStrictMode(Ca, l);
      } catch {
      }
  }
  var Kt = Math.clz32 ? Math.clz32 : hl, dn = Math.log, lc = Math.LN2;
  function hl(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (dn(l) / lc | 0) | 0;
  }
  var uu = 256, Xl = 4194304;
  function _l(l) {
    var n = l & 42;
    if (n !== 0) return n;
    switch (l & -l) {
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
        return l & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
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
        return l;
    }
  }
  function Ha(l, n, u) {
    var c = l.pendingLanes;
    if (c === 0) return 0;
    var s = 0, r = l.suspendedLanes, y = l.pingedLanes;
    l = l.warmLanes;
    var g = c & 134217727;
    return g !== 0 ? (c = g & ~r, c !== 0 ? s = _l(c) : (y &= g, y !== 0 ? s = _l(y) : u || (u = g & ~l, u !== 0 && (s = _l(u))))) : (g = c & ~r, g !== 0 ? s = _l(g) : y !== 0 ? s = _l(y) : u || (u = c & ~l, u !== 0 && (s = _l(u)))), s === 0 ? 0 : n !== 0 && n !== s && (n & r) === 0 && (r = s & -s, u = n & -n, r >= u || r === 32 && (u & 4194048) !== 0) ? n : s;
  }
  function Vl(l, n) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & n) === 0;
  }
  function $t(l, n) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return n + 250;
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
        return n + 5e3;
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
  function Xe() {
    var l = uu;
    return uu <<= 1, (uu & 4194048) === 0 && (uu = 256), l;
  }
  function Na() {
    var l = Xl;
    return Xl <<= 1, (Xl & 62914560) === 0 && (Xl = 4194304), l;
  }
  function Ul(l) {
    for (var n = [], u = 0; 31 > u; u++) n.push(l);
    return n;
  }
  function Ll(l, n) {
    l.pendingLanes |= n, n !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Qa(l, n, u, c, s, r) {
    var y = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var g = l.entanglements, R = l.expirationTimes, N = l.hiddenUpdates;
    for (u = y & ~u; 0 < u; ) {
      var $ = 31 - Kt(u), F = 1 << $;
      g[$] = 0, R[$] = -1;
      var Y = N[$];
      if (Y !== null)
        for (N[$] = null, $ = 0; $ < Y.length; $++) {
          var w = Y[$];
          w !== null && (w.lane &= -536870913);
        }
      u &= ~F;
    }
    c !== 0 && hn(l, c, 0), r !== 0 && s === 0 && l.tag !== 0 && (l.suspendedLanes |= r & ~(y & ~n));
  }
  function hn(l, n, u) {
    l.pendingLanes |= n, l.suspendedLanes &= ~n;
    var c = 31 - Kt(n);
    l.entangledLanes |= n, l.entanglements[c] = l.entanglements[c] | 1073741824 | u & 4194090;
  }
  function wn(l, n) {
    var u = l.entangledLanes |= n;
    for (l = l.entanglements; u; ) {
      var c = 31 - Kt(u), s = 1 << c;
      s & n | l[c] & n && (l[c] |= n), u &= ~s;
    }
  }
  function Ol(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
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
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function Mu(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ve() {
    var l = j.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Hp(l.type));
  }
  function _e(l, n) {
    var u = j.p;
    try {
      return j.p = l, n();
    } finally {
      j.p = u;
    }
  }
  var Ue = Math.random().toString(36).slice(2), te = "__reactFiber$" + Ue, Te = "__reactProps$" + Ue, Ee = "__reactContainer$" + Ue, Be = "__reactEvents$" + Ue, Ml = "__reactListeners$" + Ue, Fe = "__reactHandles$" + Ue, al = "__reactResources$" + Ue, ue = "__reactMarker$" + Ue;
  function Vt(l) {
    delete l[te], delete l[Te], delete l[Be], delete l[Ml], delete l[Fe];
  }
  function Qe(l) {
    var n = l[te];
    if (n) return n;
    for (var u = l.parentNode; u; ) {
      if (n = u[Ee] || u[te]) {
        if (u = n.alternate, n.child !== null || u !== null && u.child !== null)
          for (l = da(l); l !== null; ) {
            if (u = l[te]) return u;
            l = da(l);
          }
        return n;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function bt(l) {
    if (l = l[te] || l[Ee]) {
      var n = l.tag;
      if (n === 5 || n === 6 || n === 13 || n === 26 || n === 27 || n === 3)
        return l;
    }
    return null;
  }
  function na(l) {
    var n = l.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return l.stateNode;
    throw Error(m(33));
  }
  function Dt(l) {
    var n = l[al];
    return n || (n = l[al] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function zt(l) {
    l[ue] = !0;
  }
  var Sa = /* @__PURE__ */ new Set(), Ct = {};
  function Wt(l, n) {
    Pt(l, n), Pt(l + "Capture", n);
  }
  function Pt(l, n) {
    for (Ct[l] = n, l = 0; l < n.length; l++)
      Sa.add(n[l]);
  }
  var xu = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ai = {}, Cl = {};
  function yl(l) {
    return wl.call(Cl, l) ? !0 : wl.call(Ai, l) ? !1 : xu.test(l) ? Cl[l] = !0 : (Ai[l] = !0, !1);
  }
  function Hl(l, n, u) {
    if (yl(n))
      if (u === null) l.removeAttribute(n);
      else {
        switch (typeof u) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(n);
            return;
          case "boolean":
            var c = n.toLowerCase().slice(0, 5);
            if (c !== "data-" && c !== "aria-") {
              l.removeAttribute(n);
              return;
            }
        }
        l.setAttribute(n, "" + u);
      }
  }
  function Ri(l, n, u) {
    if (u === null) l.removeAttribute(n);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(n);
          return;
      }
      l.setAttribute(n, "" + u);
    }
  }
  function yn(l, n, u, c) {
    if (c === null) l.removeAttribute(u);
    else {
      switch (typeof c) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(u);
          return;
      }
      l.setAttributeNS(n, u, "" + c);
    }
  }
  var _u, Za;
  function mn(l) {
    if (_u === void 0)
      try {
        throw Error();
      } catch (u) {
        var n = u.stack.trim().match(/\n( *(at )?)/);
        _u = n && n[1] || "", Za = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + _u + l + Za;
  }
  var Nl = !1;
  function ua(l, n) {
    if (!l || Nl) return "";
    Nl = !0;
    var u = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var c = {
        DetermineComponentFrameRoot: function() {
          try {
            if (n) {
              var F = function() {
                throw Error();
              };
              if (Object.defineProperty(F.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(F, []);
                } catch (w) {
                  var Y = w;
                }
                Reflect.construct(l, [], F);
              } else {
                try {
                  F.call();
                } catch (w) {
                  Y = w;
                }
                l.call(F.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (w) {
                Y = w;
              }
              (F = l()) && typeof F.catch == "function" && F.catch(function() {
              });
            }
          } catch (w) {
            if (w && Y && typeof w.stack == "string")
              return [w.stack, Y.stack];
          }
          return [null, null];
        }
      };
      c.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        c.DetermineComponentFrameRoot,
        "name"
      );
      s && s.configurable && Object.defineProperty(
        c.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var r = c.DetermineComponentFrameRoot(), y = r[0], g = r[1];
      if (y && g) {
        var R = y.split(`
`), N = g.split(`
`);
        for (s = c = 0; c < R.length && !R[c].includes("DetermineComponentFrameRoot"); )
          c++;
        for (; s < N.length && !N[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (c === R.length || s === N.length)
          for (c = R.length - 1, s = N.length - 1; 1 <= c && 0 <= s && R[c] !== N[s]; )
            s--;
        for (; 1 <= c && 0 <= s; c--, s--)
          if (R[c] !== N[s]) {
            if (c !== 1 || s !== 1)
              do
                if (c--, s--, 0 > s || R[c] !== N[s]) {
                  var $ = `
` + R[c].replace(" at new ", " at ");
                  return l.displayName && $.includes("<anonymous>") && ($ = $.replace("<anonymous>", l.displayName)), $;
                }
              while (1 <= c && 0 <= s);
            break;
          }
      }
    } finally {
      Nl = !1, Error.prepareStackTrace = u;
    }
    return (u = l ? l.displayName || l.name : "") ? mn(u) : "";
  }
  function Jc(l) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return mn(l.type);
      case 16:
        return mn("Lazy");
      case 13:
        return mn("Suspense");
      case 19:
        return mn("SuspenseList");
      case 0:
      case 15:
        return ua(l.type, !1);
      case 11:
        return ua(l.type.render, !1);
      case 1:
        return ua(l.type, !0);
      case 31:
        return mn("Activity");
      default:
        return "";
    }
  }
  function Cy(l) {
    try {
      var n = "";
      do
        n += Jc(l), l = l.return;
      while (l);
      return n;
    } catch (u) {
      return `
Error generating stack: ` + u.message + `
` + u.stack;
    }
  }
  function Ta(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function vs(l) {
    var n = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function Hy(l) {
    var n = vs(l) ? "checked" : "value", u = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      n
    ), c = "" + l[n];
    if (!l.hasOwnProperty(n) && typeof u < "u" && typeof u.get == "function" && typeof u.set == "function") {
      var s = u.get, r = u.set;
      return Object.defineProperty(l, n, {
        configurable: !0,
        get: function() {
          return s.call(this);
        },
        set: function(y) {
          c = "" + y, r.call(this, y);
        }
      }), Object.defineProperty(l, n, {
        enumerable: u.enumerable
      }), {
        getValue: function() {
          return c;
        },
        setValue: function(y) {
          c = "" + y;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[n];
        }
      };
    }
  }
  function ac(l) {
    l._valueTracker || (l._valueTracker = Hy(l));
  }
  function Kc(l) {
    if (!l) return !1;
    var n = l._valueTracker;
    if (!n) return !0;
    var u = n.getValue(), c = "";
    return l && (c = vs(l) ? l.checked ? "true" : "false" : l.value), l = c, l !== u ? (n.setValue(l), !0) : !1;
  }
  function Po(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  var l1 = /[\n"\\]/g;
  function Gn(l) {
    return l.replace(
      l1,
      function(n) {
        return "\\" + n.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function id(l, n, u, c, s, r, y, g) {
    l.name = "", y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? l.type = y : l.removeAttribute("type"), n != null ? y === "number" ? (n === 0 && l.value === "" || l.value != n) && (l.value = "" + Ta(n)) : l.value !== "" + Ta(n) && (l.value = "" + Ta(n)) : y !== "submit" && y !== "reset" || l.removeAttribute("value"), n != null ? bs(l, y, Ta(n)) : u != null ? bs(l, y, Ta(u)) : c != null && l.removeAttribute("value"), s == null && r != null && (l.defaultChecked = !!r), s != null && (l.checked = s && typeof s != "function" && typeof s != "symbol"), g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? l.name = "" + Ta(g) : l.removeAttribute("name");
  }
  function cd(l, n, u, c, s, r, y, g) {
    if (r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (l.type = r), n != null || u != null) {
      if (!(r !== "submit" && r !== "reset" || n != null))
        return;
      u = u != null ? "" + Ta(u) : "", n = n != null ? "" + Ta(n) : u, g || n === l.value || (l.value = n), l.defaultValue = n;
    }
    c = c ?? s, c = typeof c != "function" && typeof c != "symbol" && !!c, l.checked = g ? l.checked : !!c, l.defaultChecked = !!c, y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" && (l.name = y);
  }
  function bs(l, n, u) {
    n === "number" && Po(l.ownerDocument) === l || l.defaultValue === "" + u || (l.defaultValue = "" + u);
  }
  function kc(l, n, u, c) {
    if (l = l.options, n) {
      n = {};
      for (var s = 0; s < u.length; s++)
        n["$" + u[s]] = !0;
      for (u = 0; u < l.length; u++)
        s = n.hasOwnProperty("$" + l[u].value), l[u].selected !== s && (l[u].selected = s), s && c && (l[u].defaultSelected = !0);
    } else {
      for (u = "" + Ta(u), n = null, s = 0; s < l.length; s++) {
        if (l[s].value === u) {
          l[s].selected = !0, c && (l[s].defaultSelected = !0);
          return;
        }
        n !== null || l[s].disabled || (n = l[s]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function Ny(l, n, u) {
    if (n != null && (n = "" + Ta(n), n !== l.value && (l.value = n), u == null)) {
      l.defaultValue !== n && (l.defaultValue = n);
      return;
    }
    l.defaultValue = u != null ? "" + Ta(u) : "";
  }
  function By(l, n, u, c) {
    if (n == null) {
      if (c != null) {
        if (u != null) throw Error(m(92));
        if (vt(c)) {
          if (1 < c.length) throw Error(m(93));
          c = c[0];
        }
        u = c;
      }
      u == null && (u = ""), n = u;
    }
    u = Ta(n), l.defaultValue = u, c = l.textContent, c === u && c !== "" && c !== null && (l.value = c);
  }
  function ef(l, n) {
    if (n) {
      var u = l.firstChild;
      if (u && u === l.lastChild && u.nodeType === 3) {
        u.nodeValue = n;
        return;
      }
    }
    l.textContent = n;
  }
  var V0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function od(l, n, u) {
    var c = n.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? c ? l.setProperty(n, "") : n === "float" ? l.cssFloat = "" : l[n] = "" : c ? l.setProperty(n, u) : typeof u != "number" || u === 0 || V0.has(n) ? n === "float" ? l.cssFloat = u : l[n] = ("" + u).trim() : l[n] = u + "px";
  }
  function Ss(l, n, u) {
    if (n != null && typeof n != "object")
      throw Error(m(62));
    if (l = l.style, u != null) {
      for (var c in u)
        !u.hasOwnProperty(c) || n != null && n.hasOwnProperty(c) || (c.indexOf("--") === 0 ? l.setProperty(c, "") : c === "float" ? l.cssFloat = "" : l[c] = "");
      for (var s in n)
        c = n[s], n.hasOwnProperty(s) && u[s] !== c && od(l, s, c);
    } else
      for (var r in n)
        n.hasOwnProperty(r) && od(l, r, n[r]);
  }
  function $c(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var a1 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), L0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ts(l) {
    return L0.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  var Wc = null;
  function fd(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var tf = null, lf = null;
  function j0(l) {
    var n = bt(l);
    if (n && (l = n.stateNode)) {
      var u = l[Te] || null;
      e: switch (l = n.stateNode, n.type) {
        case "input":
          if (id(
            l,
            u.value,
            u.defaultValue,
            u.defaultValue,
            u.checked,
            u.defaultChecked,
            u.type,
            u.name
          ), n = u.name, u.type === "radio" && n != null) {
            for (u = l; u.parentNode; ) u = u.parentNode;
            for (u = u.querySelectorAll(
              'input[name="' + Gn(
                "" + n
              ) + '"][type="radio"]'
            ), n = 0; n < u.length; n++) {
              var c = u[n];
              if (c !== l && c.form === l.form) {
                var s = c[Te] || null;
                if (!s) throw Error(m(90));
                id(
                  c,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (n = 0; n < u.length; n++)
              c = u[n], c.form === l.form && Kc(c);
          }
          break e;
        case "textarea":
          Ny(l, u.value, u.defaultValue);
          break e;
        case "select":
          n = u.value, n != null && kc(l, !!u.multiple, n, !1);
      }
    }
  }
  var Yy = !1;
  function af(l, n, u) {
    if (Yy) return l(n, u);
    Yy = !0;
    try {
      var c = l(n);
      return c;
    } finally {
      if (Yy = !1, (tf !== null || lf !== null) && (xo(), tf && (n = tf, l = lf, lf = tf = null, j0(n), l)))
        for (n = 0; n < l.length; n++) j0(l[n]);
    }
  }
  function Fc(l, n) {
    var u = l.stateNode;
    if (u === null) return null;
    var c = u[Te] || null;
    if (c === null) return null;
    u = c[n];
    e: switch (n) {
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
        (c = !c.disabled) || (l = l.type, c = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !c;
        break e;
      default:
        l = !1;
    }
    if (l) return null;
    if (u && typeof u != "function")
      throw Error(
        m(231, n, typeof u)
      );
    return u;
  }
  var Uu = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), sd = !1;
  if (Uu)
    try {
      var Di = {};
      Object.defineProperty(Di, "passive", {
        get: function() {
          sd = !0;
        }
      }), window.addEventListener("test", Di, Di), window.removeEventListener("test", Di, Di);
    } catch {
      sd = !1;
    }
  var zi = null, nf = null, Ic = null;
  function qy() {
    if (Ic) return Ic;
    var l, n = nf, u = n.length, c, s = "value" in zi ? zi.value : zi.textContent, r = s.length;
    for (l = 0; l < u && n[l] === s[l]; l++) ;
    var y = u - l;
    for (c = 1; c <= y && n[u - c] === s[r - c]; c++) ;
    return Ic = s.slice(l, 1 < c ? 1 - c : void 0);
  }
  function ia(l) {
    var n = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && n === 13 && (l = 13)) : l = n, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function rd() {
    return !0;
  }
  function dd() {
    return !1;
  }
  function Ba(l) {
    function n(u, c, s, r, y) {
      this._reactName = u, this._targetInst = s, this.type = c, this.nativeEvent = r, this.target = y, this.currentTarget = null;
      for (var g in l)
        l.hasOwnProperty(g) && (u = l[g], this[g] = u ? u(r) : r[g]);
      return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? rd : dd, this.isPropagationStopped = dd, this;
    }
    return ye(n.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = rd);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = rd);
      },
      persist: function() {
      },
      isPersistent: rd
    }), n;
  }
  var nc = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, hd = Ba(nc), Es = ye({}, nc, { view: 0, detail: 0 }), Q0 = Ba(Es), wy, yd, As, Pc = ye({}, Es, {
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
    getModifierState: Oi,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== As && (As && l.type === "mousemove" ? (wy = l.screenX - As.screenX, yd = l.screenY - As.screenY) : yd = wy = 0, As = l), wy);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : yd;
    }
  }), Gy = Ba(Pc), Z0 = ye({}, Pc, { dataTransfer: 0 }), J0 = Ba(Z0), n1 = ye({}, Es, { relatedTarget: 0 }), Xy = Ba(n1), u1 = ye({}, nc, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), i1 = Ba(u1), c1 = ye({}, nc, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Rs = Ba(c1), K0 = ye({}, nc, { data: 0 }), Vy = Ba(K0), k0 = {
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
  }, $0 = {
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
  }, Ly = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function W0(l) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(l) : (l = Ly[l]) ? !!n[l] : !1;
  }
  function Oi() {
    return W0;
  }
  var eo = ye({}, Es, {
    key: function(l) {
      if (l.key) {
        var n = k0[l.key] || l.key;
        if (n !== "Unidentified") return n;
      }
      return l.type === "keypress" ? (l = ia(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? $0[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Oi,
    charCode: function(l) {
      return l.type === "keypress" ? ia(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? ia(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), iu = Ba(eo), pn = ye({}, Pc, {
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
  }), Ds = Ba(pn), md = ye({}, Es, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Oi
  }), jy = Ba(md), Ja = ye({}, nc, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), F0 = Ba(Ja), pd = ye({}, Pc, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), to = Ba(pd), Qy = ye({}, nc, {
    newState: 0,
    oldState: 0
  }), I0 = Ba(Qy), P0 = [9, 13, 27, 32], zs = Uu && "CompositionEvent" in window, Os = null;
  Uu && "documentMode" in document && (Os = document.documentMode);
  var Zy = Uu && "TextEvent" in window && !Os, Cu = Uu && (!zs || Os && 8 < Os && 11 >= Os), Jy = " ", gd = !1;
  function Ms(l, n) {
    switch (l) {
      case "keyup":
        return P0.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function uc(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var ic = !1;
  function Ky(l, n) {
    switch (l) {
      case "compositionend":
        return uc(n);
      case "keypress":
        return n.which !== 32 ? null : (gd = !0, Jy);
      case "textInput":
        return l = n.data, l === Jy && gd ? null : l;
      default:
        return null;
    }
  }
  function lo(l, n) {
    if (ic)
      return l === "compositionend" || !zs && Ms(l, n) ? (l = qy(), Ic = nf = zi = null, ic = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
          if (n.char && 1 < n.char.length)
            return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return Cu && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var eg = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function vd(l) {
    var n = l && l.nodeName && l.nodeName.toLowerCase();
    return n === "input" ? !!eg[l.type] : n === "textarea";
  }
  function bd(l, n, u, c) {
    tf ? lf ? lf.push(c) : lf = [c] : tf = c, n = Lf(n, "onChange"), 0 < n.length && (u = new hd(
      "onChange",
      "change",
      null,
      u,
      c
    ), l.push({ event: u, listeners: n }));
  }
  var cu = null, ou = null;
  function ky(l) {
    Ho(l, 0);
  }
  function Hu(l) {
    var n = na(l);
    if (Kc(n)) return l;
  }
  function $y(l, n) {
    if (l === "change") return n;
  }
  var Wy = !1;
  if (Uu) {
    var ao;
    if (Uu) {
      var no = "oninput" in document;
      if (!no) {
        var Fy = document.createElement("div");
        Fy.setAttribute("oninput", "return;"), no = typeof Fy.oninput == "function";
      }
      ao = no;
    } else ao = !1;
    Wy = ao && (!document.documentMode || 9 < document.documentMode);
  }
  function uf() {
    cu && (cu.detachEvent("onpropertychange", Iy), ou = cu = null);
  }
  function Iy(l) {
    if (l.propertyName === "value" && Hu(ou)) {
      var n = [];
      bd(
        n,
        ou,
        l,
        fd(l)
      ), af(ky, n);
    }
  }
  function Sd(l, n, u) {
    l === "focusin" ? (uf(), cu = n, ou = u, cu.attachEvent("onpropertychange", Iy)) : l === "focusout" && uf();
  }
  function cc(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Hu(ou);
  }
  function Mi(l, n) {
    if (l === "click") return Hu(n);
  }
  function Py(l, n) {
    if (l === "input" || l === "change")
      return Hu(n);
  }
  function em(l, n) {
    return l === n && (l !== 0 || 1 / l === 1 / n) || l !== l && n !== n;
  }
  var ca = typeof Object.is == "function" ? Object.is : em;
  function oc(l, n) {
    if (ca(l, n)) return !0;
    if (typeof l != "object" || l === null || typeof n != "object" || n === null)
      return !1;
    var u = Object.keys(l), c = Object.keys(n);
    if (u.length !== c.length) return !1;
    for (c = 0; c < u.length; c++) {
      var s = u[c];
      if (!wl.call(n, s) || !ca(l[s], n[s]))
        return !1;
    }
    return !0;
  }
  function fc(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function el(l, n) {
    var u = fc(l);
    l = 0;
    for (var c; u; ) {
      if (u.nodeType === 3) {
        if (c = l + u.textContent.length, l <= n && c >= n)
          return { node: u, offset: n - l };
        l = c;
      }
      e: {
        for (; u; ) {
          if (u.nextSibling) {
            u = u.nextSibling;
            break e;
          }
          u = u.parentNode;
        }
        u = void 0;
      }
      u = fc(u);
    }
  }
  function xs(l, n) {
    return l && n ? l === n ? !0 : l && l.nodeType === 3 ? !1 : n && n.nodeType === 3 ? xs(l, n.parentNode) : "contains" in l ? l.contains(n) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function tm(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var n = Po(l.document); n instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof n.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = n.contentWindow;
      else break;
      n = Po(l.document);
    }
    return n;
  }
  function _s(l) {
    var n = l && l.nodeName && l.nodeName.toLowerCase();
    return n && (n === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || n === "textarea" || l.contentEditable === "true");
  }
  var uo = Uu && "documentMode" in document && 11 >= document.documentMode, Nu = null, fu = null, sc = null, io = !1;
  function Td(l, n, u) {
    var c = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    io || Nu == null || Nu !== Po(c) || (c = Nu, "selectionStart" in c && _s(c) ? c = { start: c.selectionStart, end: c.selectionEnd } : (c = (c.ownerDocument && c.ownerDocument.defaultView || window).getSelection(), c = {
      anchorNode: c.anchorNode,
      anchorOffset: c.anchorOffset,
      focusNode: c.focusNode,
      focusOffset: c.focusOffset
    }), sc && oc(sc, c) || (sc = c, c = Lf(fu, "onSelect"), 0 < c.length && (n = new hd(
      "onSelect",
      "select",
      null,
      n,
      u
    ), l.push({ event: n, listeners: c }), n.target = Nu)));
  }
  function xi(l, n) {
    var u = {};
    return u[l.toLowerCase()] = n.toLowerCase(), u["Webkit" + l] = "webkit" + n, u["Moz" + l] = "moz" + n, u;
  }
  var co = {
    animationend: xi("Animation", "AnimationEnd"),
    animationiteration: xi("Animation", "AnimationIteration"),
    animationstart: xi("Animation", "AnimationStart"),
    transitionrun: xi("Transition", "TransitionRun"),
    transitionstart: xi("Transition", "TransitionStart"),
    transitioncancel: xi("Transition", "TransitionCancel"),
    transitionend: xi("Transition", "TransitionEnd")
  }, Xn = {}, su = {};
  Uu && (su = document.createElement("div").style, "AnimationEvent" in window || (delete co.animationend.animation, delete co.animationiteration.animation, delete co.animationstart.animation), "TransitionEvent" in window || delete co.transitionend.transition);
  function Bu(l) {
    if (Xn[l]) return Xn[l];
    if (!co[l]) return l;
    var n = co[l], u;
    for (u in n)
      if (n.hasOwnProperty(u) && u in su)
        return Xn[l] = n[u];
    return l;
  }
  var tg = Bu("animationend"), lm = Bu("animationiteration"), lg = Bu("animationstart"), am = Bu("transitionrun"), Ed = Bu("transitionstart"), ag = Bu("transitioncancel"), nm = Bu("transitionend"), um = /* @__PURE__ */ new Map(), cf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  cf.push("scrollEnd");
  function Vn(l, n) {
    um.set(l, n), Wt(n, [l]);
  }
  var im = /* @__PURE__ */ new WeakMap();
  function gn(l, n) {
    if (typeof l == "object" && l !== null) {
      var u = im.get(l);
      return u !== void 0 ? u : (n = {
        value: l,
        source: n,
        stack: Cy(n)
      }, im.set(l, n), n);
    }
    return {
      value: l,
      source: n,
      stack: Cy(n)
    };
  }
  var Ka = [], rc = 0, Yu = 0;
  function ru() {
    for (var l = rc, n = Yu = rc = 0; n < l; ) {
      var u = Ka[n];
      Ka[n++] = null;
      var c = Ka[n];
      Ka[n++] = null;
      var s = Ka[n];
      Ka[n++] = null;
      var r = Ka[n];
      if (Ka[n++] = null, c !== null && s !== null) {
        var y = c.pending;
        y === null ? s.next = s : (s.next = y.next, y.next = s), c.pending = s;
      }
      r !== 0 && ff(u, s, r);
    }
  }
  function dc(l, n, u, c) {
    Ka[rc++] = l, Ka[rc++] = n, Ka[rc++] = u, Ka[rc++] = c, Yu |= c, l.lanes |= c, l = l.alternate, l !== null && (l.lanes |= c);
  }
  function of(l, n, u, c) {
    return dc(l, n, u, c), Us(l);
  }
  function qu(l, n) {
    return dc(l, null, null, n), Us(l);
  }
  function ff(l, n, u) {
    l.lanes |= u;
    var c = l.alternate;
    c !== null && (c.lanes |= u);
    for (var s = !1, r = l.return; r !== null; )
      r.childLanes |= u, c = r.alternate, c !== null && (c.childLanes |= u), r.tag === 22 && (l = r.stateNode, l === null || l._visibility & 1 || (s = !0)), l = r, r = r.return;
    return l.tag === 3 ? (r = l.stateNode, s && n !== null && (s = 31 - Kt(u), l = r.hiddenUpdates, c = l[s], c === null ? l[s] = [n] : c.push(n), n.lane = u | 536870912), r) : null;
  }
  function Us(l) {
    if (50 < Yf)
      throw Yf = 0, ip = null, Error(m(185));
    for (var n = l.return; n !== null; )
      l = n, n = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var sf = {};
  function ng(l, n, u, c) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = c, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ka(l, n, u, c) {
    return new ng(l, n, u, c);
  }
  function Cs(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function du(l, n) {
    var u = l.alternate;
    return u === null ? (u = ka(
      l.tag,
      n,
      l.key,
      l.mode
    ), u.elementType = l.elementType, u.type = l.type, u.stateNode = l.stateNode, u.alternate = l, l.alternate = u) : (u.pendingProps = n, u.type = l.type, u.flags = 0, u.subtreeFlags = 0, u.deletions = null), u.flags = l.flags & 65011712, u.childLanes = l.childLanes, u.lanes = l.lanes, u.child = l.child, u.memoizedProps = l.memoizedProps, u.memoizedState = l.memoizedState, u.updateQueue = l.updateQueue, n = l.dependencies, u.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, u.sibling = l.sibling, u.index = l.index, u.ref = l.ref, u.refCleanup = l.refCleanup, u;
  }
  function tt(l, n) {
    l.flags &= 65011714;
    var u = l.alternate;
    return u === null ? (l.childLanes = 0, l.lanes = n, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, n = u.dependencies, l.dependencies = n === null ? null : {
      lanes: n.lanes,
      firstContext: n.firstContext
    }), l;
  }
  function ee(l, n, u, c, s, r) {
    var y = 0;
    if (c = l, typeof l == "function") Cs(l) && (y = 1);
    else if (typeof l == "string")
      y = wg(
        l,
        u,
        xe.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      e: switch (l) {
        case he:
          return l = ka(31, u, n, s), l.elementType = he, l.lanes = r, l;
        case ce:
          return Ln(u.children, s, r, n);
        case Pe:
          y = 8, s |= 24;
          break;
        case Me:
          return l = ka(12, u, n, s | 2), l.elementType = Me, l.lanes = r, l;
        case Jt:
          return l = ka(13, u, n, s), l.elementType = Jt, l.lanes = r, l;
        case Ge:
          return l = ka(19, u, n, s), l.elementType = Ge, l.lanes = r, l;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case Ye:
              case et:
                y = 10;
                break e;
              case rt:
                y = 9;
                break e;
              case Ae:
                y = 11;
                break e;
              case oe:
                y = 14;
                break e;
              case Et:
                y = 16, c = null;
                break e;
            }
          y = 29, u = Error(
            m(130, l === null ? "null" : typeof l, "")
          ), c = null;
      }
    return n = ka(y, u, n, s), n.elementType = l, n.type = c, n.lanes = r, n;
  }
  function Ln(l, n, u, c) {
    return l = ka(7, l, c, n), l.lanes = u, l;
  }
  function rf(l, n, u) {
    return l = ka(6, l, null, n), l.lanes = u, l;
  }
  function sl(l, n, u) {
    return n = ka(
      4,
      l.children !== null ? l.children : [],
      l.key,
      n
    ), n.lanes = u, n.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, n;
  }
  var hc = [], yc = 0, Hs = null, df = 0, jn = [], $a = 0, _i = null, hu = 1, ml = "";
  function St(l, n) {
    hc[yc++] = df, hc[yc++] = Hs, Hs = l, df = n;
  }
  function Ad(l, n, u) {
    jn[$a++] = hu, jn[$a++] = ml, jn[$a++] = _i, _i = l;
    var c = hu;
    l = ml;
    var s = 32 - Kt(c) - 1;
    c &= ~(1 << s), u += 1;
    var r = 32 - Kt(n) + s;
    if (30 < r) {
      var y = s - s % 5;
      r = (c & (1 << y) - 1).toString(32), c >>= y, s -= y, hu = 1 << 32 - Kt(n) + s | u << s | c, ml = r + l;
    } else
      hu = 1 << r | u << s | c, ml = l;
  }
  function oo(l) {
    l.return !== null && (St(l, 1), Ad(l, 1, 0));
  }
  function wu(l) {
    for (; l === Hs; )
      Hs = hc[--yc], hc[yc] = null, df = hc[--yc], hc[yc] = null;
    for (; l === _i; )
      _i = jn[--$a], jn[$a] = null, ml = jn[--$a], jn[$a] = null, hu = jn[--$a], jn[$a] = null;
  }
  var xl = null, Mt = null, Ot = !1, Qn = null, Zn = !1, fo = Error(m(519));
  function Ui(l) {
    var n = Error(m(418, ""));
    throw mf(gn(n, l)), fo;
  }
  function Ns(l) {
    var n = l.stateNode, u = l.type, c = l.memoizedProps;
    switch (n[te] = l, n[Te] = c, u) {
      case "dialog":
        Je("cancel", n), Je("close", n);
        break;
      case "iframe":
      case "object":
      case "embed":
        Je("load", n);
        break;
      case "video":
      case "audio":
        for (u = 0; u < br.length; u++)
          Je(br[u], n);
        break;
      case "source":
        Je("error", n);
        break;
      case "img":
      case "image":
      case "link":
        Je("error", n), Je("load", n);
        break;
      case "details":
        Je("toggle", n);
        break;
      case "input":
        Je("invalid", n), cd(
          n,
          c.value,
          c.defaultValue,
          c.checked,
          c.defaultChecked,
          c.type,
          c.name,
          !0
        ), ac(n);
        break;
      case "select":
        Je("invalid", n);
        break;
      case "textarea":
        Je("invalid", n), By(n, c.value, c.defaultValue, c.children), ac(n);
    }
    u = c.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || n.textContent === "" + u || c.suppressHydrationWarning === !0 || Sp(n.textContent, u) ? (c.popover != null && (Je("beforetoggle", n), Je("toggle", n)), c.onScroll != null && Je("scroll", n), c.onScrollEnd != null && Je("scrollend", n), c.onClick != null && (n.onclick = Hh), n = !0) : n = !1, n || Ui(l);
  }
  function cm(l) {
    for (xl = l.return; xl; )
      switch (xl.tag) {
        case 5:
        case 13:
          Zn = !1;
          return;
        case 27:
        case 3:
          Zn = !0;
          return;
        default:
          xl = xl.return;
      }
  }
  function hf(l) {
    if (l !== xl) return !1;
    if (!Ot) return cm(l), Ot = !0, !1;
    var n = l.tag, u;
    if ((u = n !== 3 && n !== 27) && ((u = n === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || ni(l.type, l.memoizedProps)), u = !u), u && Mt && Ui(l), cm(l), n === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      e: {
        for (l = l.nextSibling, n = 0; l; ) {
          if (l.nodeType === 8)
            if (u = l.data, u === "/$") {
              if (n === 0) {
                Mt = bu(l.nextSibling);
                break e;
              }
              n--;
            } else
              u !== "$" && u !== "$!" && u !== "$?" || n++;
          l = l.nextSibling;
        }
        Mt = null;
      }
    } else
      n === 27 ? (n = Mt, Cc(l.type) ? (l = Hc, Hc = null, Mt = l) : Mt = n) : Mt = xl ? bu(l.stateNode.nextSibling) : null;
    return !0;
  }
  function yf() {
    Mt = xl = null, Ot = !1;
  }
  function om() {
    var l = Qn;
    return l !== null && (tn === null ? tn = l : tn.push.apply(
      tn,
      l
    ), Qn = null), l;
  }
  function mf(l) {
    Qn === null ? Qn = [l] : Qn.push(l);
  }
  var Bs = ne(null), Ci = null, yu = null;
  function Hi(l, n, u) {
    Se(Bs, n._currentValue), n._currentValue = u;
  }
  function Gu(l) {
    l._currentValue = Bs.current, ae(Bs);
  }
  function Rd(l, n, u) {
    for (; l !== null; ) {
      var c = l.alternate;
      if ((l.childLanes & n) !== n ? (l.childLanes |= n, c !== null && (c.childLanes |= n)) : c !== null && (c.childLanes & n) !== n && (c.childLanes |= n), l === u) break;
      l = l.return;
    }
  }
  function fm(l, n, u, c) {
    var s = l.child;
    for (s !== null && (s.return = l); s !== null; ) {
      var r = s.dependencies;
      if (r !== null) {
        var y = s.child;
        r = r.firstContext;
        e: for (; r !== null; ) {
          var g = r;
          r = s;
          for (var R = 0; R < n.length; R++)
            if (g.context === n[R]) {
              r.lanes |= u, g = r.alternate, g !== null && (g.lanes |= u), Rd(
                r.return,
                u,
                l
              ), c || (y = null);
              break e;
            }
          r = g.next;
        }
      } else if (s.tag === 18) {
        if (y = s.return, y === null) throw Error(m(341));
        y.lanes |= u, r = y.alternate, r !== null && (r.lanes |= u), Rd(y, u, l), y = null;
      } else y = s.child;
      if (y !== null) y.return = s;
      else
        for (y = s; y !== null; ) {
          if (y === l) {
            y = null;
            break;
          }
          if (s = y.sibling, s !== null) {
            s.return = y.return, y = s;
            break;
          }
          y = y.return;
        }
      s = y;
    }
  }
  function pf(l, n, u, c) {
    l = null;
    for (var s = n, r = !1; s !== null; ) {
      if (!r) {
        if ((s.flags & 524288) !== 0) r = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var y = s.alternate;
        if (y === null) throw Error(m(387));
        if (y = y.memoizedProps, y !== null) {
          var g = s.type;
          ca(s.pendingProps.value, y.value) || (l !== null ? l.push(g) : l = [g]);
        }
      } else if (s === Yt.current) {
        if (y = s.alternate, y === null) throw Error(m(387));
        y.memoizedState.memoizedState !== s.memoizedState.memoizedState && (l !== null ? l.push(un) : l = [un]);
      }
      s = s.return;
    }
    l !== null && fm(
      n,
      l,
      u,
      c
    ), n.flags |= 262144;
  }
  function Ys(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!ca(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function mc(l) {
    Ci = l, yu = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Wl(l) {
    return sm(Ci, l);
  }
  function qs(l, n) {
    return Ci === null && mc(l), sm(l, n);
  }
  function sm(l, n) {
    var u = n._currentValue;
    if (n = { context: n, memoizedValue: u, next: null }, yu === null) {
      if (l === null) throw Error(m(308));
      yu = n, l.dependencies = { lanes: 0, firstContext: n }, l.flags |= 524288;
    } else yu = yu.next = n;
    return u;
  }
  var gf = typeof AbortController < "u" ? AbortController : function() {
    var l = [], n = this.signal = {
      aborted: !1,
      addEventListener: function(u, c) {
        l.push(c);
      }
    };
    this.abort = function() {
      n.aborted = !0, l.forEach(function(u) {
        return u();
      });
    };
  }, Dd = E.unstable_scheduleCallback, ug = E.unstable_NormalPriority, jl = {
    $$typeof: et,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function vf() {
    return {
      controller: new gf(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Xu(l) {
    l.refCount--, l.refCount === 0 && Dd(ug, function() {
      l.controller.abort();
    });
  }
  var pc = null, ws = 0, Jn = 0, Ql = null;
  function zd(l, n) {
    if (pc === null) {
      var u = pc = [];
      ws = 0, Jn = Co(), Ql = {
        status: "pending",
        value: void 0,
        then: function(c) {
          u.push(c);
        }
      };
    }
    return ws++, n.then(Od, Od), n;
  }
  function Od() {
    if (--ws === 0 && pc !== null) {
      Ql !== null && (Ql.status = "fulfilled");
      var l = pc;
      pc = null, Jn = 0, Ql = null;
      for (var n = 0; n < l.length; n++) (0, l[n])();
    }
  }
  function ig(l, n) {
    var u = [], c = {
      status: "pending",
      value: null,
      reason: null,
      then: function(s) {
        u.push(s);
      }
    };
    return l.then(
      function() {
        c.status = "fulfilled", c.value = n;
        for (var s = 0; s < u.length; s++) (0, u[s])(n);
      },
      function(s) {
        for (c.status = "rejected", c.reason = s, s = 0; s < u.length; s++)
          (0, u[s])(void 0);
      }
    ), c;
  }
  var Md = M.S;
  M.S = function(l, n) {
    typeof n == "object" && n !== null && typeof n.then == "function" && zd(l, n), Md !== null && Md(l, n);
  };
  var Vu = ne(null);
  function Gs() {
    var l = Vu.current;
    return l !== null ? l : kt.pooledCache;
  }
  function so(l, n) {
    n === null ? Se(Vu, Vu.current) : Se(Vu, n.pool);
  }
  function xd() {
    var l = Gs();
    return l === null ? null : { parent: jl._currentValue, pool: l };
  }
  var gc = Error(m(460)), _d = Error(m(474)), Xs = Error(m(542)), Ud = { then: function() {
  } };
  function Cd(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Vs() {
  }
  function rm(l, n, u) {
    switch (u = l[u], u === void 0 ? l.push(n) : u !== n && (n.then(Vs, Vs), n = u), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw l = n.reason, hm(l), l;
      default:
        if (typeof n.status == "string") n.then(Vs, Vs);
        else {
          if (l = kt, l !== null && 100 < l.shellSuspendCounter)
            throw Error(m(482));
          l = n, l.status = "pending", l.then(
            function(c) {
              if (n.status === "pending") {
                var s = n;
                s.status = "fulfilled", s.value = c;
              }
            },
            function(c) {
              if (n.status === "pending") {
                var s = n;
                s.status = "rejected", s.reason = c;
              }
            }
          );
        }
        switch (n.status) {
          case "fulfilled":
            return n.value;
          case "rejected":
            throw l = n.reason, hm(l), l;
        }
        throw ro = n, gc;
    }
  }
  var ro = null;
  function dm() {
    if (ro === null) throw Error(m(459));
    var l = ro;
    return ro = null, l;
  }
  function hm(l) {
    if (l === gc || l === Xs)
      throw Error(m(483));
  }
  var Lu = !1;
  function Hd(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Nd(l, n) {
    l = l.updateQueue, n.updateQueue === l && (n.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Wa(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function ju(l, n, u) {
    var c = l.updateQueue;
    if (c === null) return null;
    if (c = c.shared, (Nt & 2) !== 0) {
      var s = c.pending;
      return s === null ? n.next = n : (n.next = s.next, s.next = n), c.pending = n, n = Us(l), ff(l, null, u), n;
    }
    return dc(l, c, n, u), Us(l);
  }
  function ho(l, n, u) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (u & 4194048) !== 0)) {
      var c = n.lanes;
      c &= l.pendingLanes, u |= c, n.lanes = u, wn(l, u);
    }
  }
  function ym(l, n) {
    var u = l.updateQueue, c = l.alternate;
    if (c !== null && (c = c.updateQueue, u === c)) {
      var s = null, r = null;
      if (u = u.firstBaseUpdate, u !== null) {
        do {
          var y = {
            lane: u.lane,
            tag: u.tag,
            payload: u.payload,
            callback: null,
            next: null
          };
          r === null ? s = r = y : r = r.next = y, u = u.next;
        } while (u !== null);
        r === null ? s = r = n : r = r.next = n;
      } else s = r = n;
      u = {
        baseState: c.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: r,
        shared: c.shared,
        callbacks: c.callbacks
      }, l.updateQueue = u;
      return;
    }
    l = u.lastBaseUpdate, l === null ? u.firstBaseUpdate = n : l.next = n, u.lastBaseUpdate = n;
  }
  var mm = !1;
  function bf() {
    if (mm) {
      var l = Ql;
      if (l !== null) throw l;
    }
  }
  function Ni(l, n, u, c) {
    mm = !1;
    var s = l.updateQueue;
    Lu = !1;
    var r = s.firstBaseUpdate, y = s.lastBaseUpdate, g = s.shared.pending;
    if (g !== null) {
      s.shared.pending = null;
      var R = g, N = R.next;
      R.next = null, y === null ? r = N : y.next = N, y = R;
      var $ = l.alternate;
      $ !== null && ($ = $.updateQueue, g = $.lastBaseUpdate, g !== y && (g === null ? $.firstBaseUpdate = N : g.next = N, $.lastBaseUpdate = R));
    }
    if (r !== null) {
      var F = s.baseState;
      y = 0, $ = N = R = null, g = r;
      do {
        var Y = g.lane & -536870913, w = Y !== g.lane;
        if (w ? (ot & Y) === Y : (c & Y) === Y) {
          Y !== 0 && Y === Jn && (mm = !0), $ !== null && ($ = $.next = {
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: null,
            next: null
          });
          e: {
            var De = l, ze = g;
            Y = n;
            var _t = u;
            switch (ze.tag) {
              case 1:
                if (De = ze.payload, typeof De == "function") {
                  F = De.call(_t, F, Y);
                  break e;
                }
                F = De;
                break e;
              case 3:
                De.flags = De.flags & -65537 | 128;
              case 0:
                if (De = ze.payload, Y = typeof De == "function" ? De.call(_t, F, Y) : De, Y == null) break e;
                F = ye({}, F, Y);
                break e;
              case 2:
                Lu = !0;
            }
          }
          Y = g.callback, Y !== null && (l.flags |= 64, w && (l.flags |= 8192), w = s.callbacks, w === null ? s.callbacks = [Y] : w.push(Y));
        } else
          w = {
            lane: Y,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          }, $ === null ? (N = $ = w, R = F) : $ = $.next = w, y |= Y;
        if (g = g.next, g === null) {
          if (g = s.shared.pending, g === null)
            break;
          w = g, g = w.next, w.next = null, s.lastBaseUpdate = w, s.shared.pending = null;
        }
      } while (!0);
      $ === null && (R = F), s.baseState = R, s.firstBaseUpdate = N, s.lastBaseUpdate = $, r === null && (s.shared.lanes = 0), Vi |= y, l.lanes = y, l.memoizedState = F;
    }
  }
  function Bd(l, n) {
    if (typeof l != "function")
      throw Error(m(191, l));
    l.call(n);
  }
  function Ls(l, n) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        Bd(u[l], n);
  }
  var yo = ne(null), js = ne(0);
  function Fl(l, n) {
    l = Xi, Se(js, l), Se(yo, n), Xi = l | n.baseLanes;
  }
  function Sf() {
    Se(js, Xi), Se(yo, yo.current);
  }
  function Tf() {
    Xi = js.current, ae(yo), ae(js);
  }
  var Kn = 0, Ze = null, Ht = null, rl = null, Qs = !1, vn = !1, vc = !1, mu = 0, bn = 0, Bi = null, pm = 0;
  function dl() {
    throw Error(m(321));
  }
  function Yd(l, n) {
    if (n === null) return !1;
    for (var u = 0; u < n.length && u < l.length; u++)
      if (!ca(l[u], n[u])) return !1;
    return !0;
  }
  function qd(l, n, u, c, s, r) {
    return Kn = r, Ze = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, M.H = l === null || l.memoizedState === null ? Um : Cm, vc = !1, r = u(c, s), vc = !1, vn && (r = gm(
      n,
      u,
      c,
      s
    )), bc(l), r;
  }
  function bc(l) {
    M.H = eh;
    var n = Ht !== null && Ht.next !== null;
    if (Kn = 0, rl = Ht = Ze = null, Qs = !1, bn = 0, Bi = null, n) throw Error(m(300));
    l === null || Zl || (l = l.dependencies, l !== null && Ys(l) && (Zl = !0));
  }
  function gm(l, n, u, c) {
    Ze = l;
    var s = 0;
    do {
      if (vn && (Bi = null), bn = 0, vn = !1, 25 <= s) throw Error(m(301));
      if (s += 1, rl = Ht = null, l.updateQueue != null) {
        var r = l.updateQueue;
        r.lastEffect = null, r.events = null, r.stores = null, r.memoCache != null && (r.memoCache.index = 0);
      }
      M.H = Yi, r = n(u, c);
    } while (vn);
    return r;
  }
  function cg() {
    var l = M.H, n = l.useState()[0];
    return n = typeof n.then == "function" ? Js(n) : n, l = l.useState()[0], (Ht !== null ? Ht.memoizedState : null) !== l && (Ze.flags |= 1024), n;
  }
  function wd() {
    var l = mu !== 0;
    return mu = 0, l;
  }
  function Ef(l, n, u) {
    n.updateQueue = l.updateQueue, n.flags &= -2053, l.lanes &= ~u;
  }
  function Gd(l) {
    if (Qs) {
      for (l = l.memoizedState; l !== null; ) {
        var n = l.queue;
        n !== null && (n.pending = null), l = l.next;
      }
      Qs = !1;
    }
    Kn = 0, rl = Ht = Ze = null, vn = !1, bn = mu = 0, Bi = null;
  }
  function Ea() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return rl === null ? Ze.memoizedState = rl = l : rl = rl.next = l, rl;
  }
  function pl() {
    if (Ht === null) {
      var l = Ze.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = Ht.next;
    var n = rl === null ? Ze.memoizedState : rl.next;
    if (n !== null)
      rl = n, Ht = l;
    else {
      if (l === null)
        throw Ze.alternate === null ? Error(m(467)) : Error(m(310));
      Ht = l, l = {
        memoizedState: Ht.memoizedState,
        baseState: Ht.baseState,
        baseQueue: Ht.baseQueue,
        queue: Ht.queue,
        next: null
      }, rl === null ? Ze.memoizedState = rl = l : rl = rl.next = l;
    }
    return rl;
  }
  function Zs() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Js(l) {
    var n = bn;
    return bn += 1, Bi === null && (Bi = []), l = rm(Bi, l, n), n = Ze, (rl === null ? n.memoizedState : rl.next) === null && (n = n.alternate, M.H = n === null || n.memoizedState === null ? Um : Cm), l;
  }
  function Bl(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Js(l);
      if (l.$$typeof === et) return Wl(l);
    }
    throw Error(m(438, String(l)));
  }
  function Xd(l) {
    var n = null, u = Ze.updateQueue;
    if (u !== null && (n = u.memoCache), n == null) {
      var c = Ze.alternate;
      c !== null && (c = c.updateQueue, c !== null && (c = c.memoCache, c != null && (n = {
        data: c.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (n == null && (n = { data: [], index: 0 }), u === null && (u = Zs(), Ze.updateQueue = u), u.memoCache = n, u = n.data[n.index], u === void 0)
      for (u = n.data[n.index] = Array(l), c = 0; c < l; c++)
        u[c] = fe;
    return n.index++, u;
  }
  function Qu(l, n) {
    return typeof n == "function" ? n(l) : n;
  }
  function Ks(l) {
    var n = pl();
    return Vd(n, Ht, l);
  }
  function Vd(l, n, u) {
    var c = l.queue;
    if (c === null) throw Error(m(311));
    c.lastRenderedReducer = u;
    var s = l.baseQueue, r = c.pending;
    if (r !== null) {
      if (s !== null) {
        var y = s.next;
        s.next = r.next, r.next = y;
      }
      n.baseQueue = s = r, c.pending = null;
    }
    if (r = l.baseState, s === null) l.memoizedState = r;
    else {
      n = s.next;
      var g = y = null, R = null, N = n, $ = !1;
      do {
        var F = N.lane & -536870913;
        if (F !== N.lane ? (ot & F) === F : (Kn & F) === F) {
          var Y = N.revertLane;
          if (Y === 0)
            R !== null && (R = R.next = {
              lane: 0,
              revertLane: 0,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), F === Jn && ($ = !0);
          else if ((Kn & Y) === Y) {
            N = N.next, Y === Jn && ($ = !0);
            continue;
          } else
            F = {
              lane: 0,
              revertLane: N.revertLane,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, R === null ? (g = R = F, y = r) : R = R.next = F, Ze.lanes |= Y, Vi |= Y;
          F = N.action, vc && u(r, F), r = N.hasEagerState ? N.eagerState : u(r, F);
        } else
          Y = {
            lane: F,
            revertLane: N.revertLane,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, R === null ? (g = R = Y, y = r) : R = R.next = Y, Ze.lanes |= F, Vi |= F;
        N = N.next;
      } while (N !== null && N !== n);
      if (R === null ? y = r : R.next = g, !ca(r, l.memoizedState) && (Zl = !0, $ && (u = Ql, u !== null)))
        throw u;
      l.memoizedState = r, l.baseState = y, l.baseQueue = R, c.lastRenderedState = r;
    }
    return s === null && (c.lanes = 0), [l.memoizedState, c.dispatch];
  }
  function Ld(l) {
    var n = pl(), u = n.queue;
    if (u === null) throw Error(m(311));
    u.lastRenderedReducer = l;
    var c = u.dispatch, s = u.pending, r = n.memoizedState;
    if (s !== null) {
      u.pending = null;
      var y = s = s.next;
      do
        r = l(r, y.action), y = y.next;
      while (y !== s);
      ca(r, n.memoizedState) || (Zl = !0), n.memoizedState = r, n.baseQueue === null && (n.baseState = r), u.lastRenderedState = r;
    }
    return [r, c];
  }
  function ks(l, n, u) {
    var c = Ze, s = pl(), r = Ot;
    if (r) {
      if (u === void 0) throw Error(m(407));
      u = u();
    } else u = n();
    var y = !ca(
      (Ht || s).memoizedState,
      u
    );
    y && (s.memoizedState = u, Zl = !0), s = s.queue;
    var g = bm.bind(null, c, s, l);
    if (Lt(2048, 8, g, [l]), s.getSnapshot !== n || y || rl !== null && rl.memoizedState.tag & 1) {
      if (c.flags |= 2048, Fa(
        9,
        Fs(),
        vm.bind(
          null,
          c,
          s,
          u,
          n
        ),
        null
      ), kt === null) throw Error(m(349));
      r || (Kn & 124) !== 0 || jd(c, n, u);
    }
    return u;
  }
  function jd(l, n, u) {
    l.flags |= 16384, l = { getSnapshot: n, value: u }, n = Ze.updateQueue, n === null ? (n = Zs(), Ze.updateQueue = n, n.stores = [l]) : (u = n.stores, u === null ? n.stores = [l] : u.push(l));
  }
  function vm(l, n, u, c) {
    n.value = u, n.getSnapshot = c, Sm(n) && Qd(l);
  }
  function bm(l, n, u) {
    return u(function() {
      Sm(n) && Qd(l);
    });
  }
  function Sm(l) {
    var n = l.getSnapshot;
    l = l.value;
    try {
      var u = n();
      return !ca(l, u);
    } catch {
      return !0;
    }
  }
  function Qd(l) {
    var n = qu(l, 2);
    n !== null && En(n, l, 2);
  }
  function $s(l) {
    var n = Ea();
    if (typeof l == "function") {
      var u = l;
      if (l = u(), vc) {
        zl(!0);
        try {
          u();
        } finally {
          zl(!1);
        }
      }
    }
    return n.memoizedState = n.baseState = l, n.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Qu,
      lastRenderedState: l
    }, n;
  }
  function Zd(l, n, u, c) {
    return l.baseState = u, Vd(
      l,
      Ht,
      typeof c == "function" ? c : Qu
    );
  }
  function og(l, n, u, c, s) {
    if (vo(l)) throw Error(m(485));
    if (l = n.action, l !== null) {
      var r = {
        payload: s,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(y) {
          r.listeners.push(y);
        }
      };
      M.T !== null ? u(!0) : r.isTransition = !1, c(r), u = n.pending, u === null ? (r.next = n.pending = r, Jd(n, r)) : (r.next = u.next, n.pending = u.next = r);
    }
  }
  function Jd(l, n) {
    var u = n.action, c = n.payload, s = l.state;
    if (n.isTransition) {
      var r = M.T, y = {};
      M.T = y;
      try {
        var g = u(s, c), R = M.S;
        R !== null && R(y, g), Ws(l, n, g);
      } catch (N) {
        kd(l, n, N);
      } finally {
        M.T = r;
      }
    } else
      try {
        r = u(s, c), Ws(l, n, r);
      } catch (N) {
        kd(l, n, N);
      }
  }
  function Ws(l, n, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(c) {
        Kd(l, n, c);
      },
      function(c) {
        return kd(l, n, c);
      }
    ) : Kd(l, n, u);
  }
  function Kd(l, n, u) {
    n.status = "fulfilled", n.value = u, Tm(n), l.state = u, n = l.pending, n !== null && (u = n.next, u === n ? l.pending = null : (u = u.next, n.next = u, Jd(l, u)));
  }
  function kd(l, n, u) {
    var c = l.pending;
    if (l.pending = null, c !== null) {
      c = c.next;
      do
        n.status = "rejected", n.reason = u, Tm(n), n = n.next;
      while (n !== c);
    }
    l.action = null;
  }
  function Tm(l) {
    l = l.listeners;
    for (var n = 0; n < l.length; n++) (0, l[n])();
  }
  function $d(l, n) {
    return n;
  }
  function Em(l, n) {
    if (Ot) {
      var u = kt.formState;
      if (u !== null) {
        e: {
          var c = Ze;
          if (Ot) {
            if (Mt) {
              t: {
                for (var s = Mt, r = Zn; s.nodeType !== 8; ) {
                  if (!r) {
                    s = null;
                    break t;
                  }
                  if (s = bu(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break t;
                  }
                }
                r = s.data, s = r === "F!" || r === "F" ? s : null;
              }
              if (s) {
                Mt = bu(
                  s.nextSibling
                ), c = s.data === "F!";
                break e;
              }
            }
            Ui(c);
          }
          c = !1;
        }
        c && (n = u[0]);
      }
    }
    return u = Ea(), u.memoizedState = u.baseState = n, c = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: $d,
      lastRenderedState: n
    }, u.queue = c, u = xm.bind(
      null,
      Ze,
      c
    ), c.dispatch = u, c = $s(!1), r = er.bind(
      null,
      Ze,
      !1,
      c.queue
    ), c = Ea(), s = {
      state: n,
      dispatch: null,
      action: l,
      pending: null
    }, c.queue = s, u = og.bind(
      null,
      Ze,
      s,
      r,
      u
    ), s.dispatch = u, c.memoizedState = l, [n, u, !1];
  }
  function Zu(l) {
    var n = pl();
    return Wd(n, Ht, l);
  }
  function Wd(l, n, u) {
    if (n = Vd(
      l,
      n,
      $d
    )[0], l = Ks(Qu)[0], typeof n == "object" && n !== null && typeof n.then == "function")
      try {
        var c = Js(n);
      } catch (y) {
        throw y === gc ? Xs : y;
      }
    else c = n;
    n = pl();
    var s = n.queue, r = s.dispatch;
    return u !== n.memoizedState && (Ze.flags |= 2048, Fa(
      9,
      Fs(),
      o1.bind(null, s, u),
      null
    )), [c, r, l];
  }
  function o1(l, n) {
    l.action = n;
  }
  function Fd(l) {
    var n = pl(), u = Ht;
    if (u !== null)
      return Wd(n, u, l);
    pl(), n = n.memoizedState, u = pl();
    var c = u.queue.dispatch;
    return u.memoizedState = l, [n, c, !1];
  }
  function Fa(l, n, u, c) {
    return l = { tag: l, create: u, deps: c, inst: n, next: null }, n = Ze.updateQueue, n === null && (n = Zs(), Ze.updateQueue = n), u = n.lastEffect, u === null ? n.lastEffect = l.next = l : (c = u.next, u.next = l, l.next = c, n.lastEffect = l), l;
  }
  function Fs() {
    return { destroy: void 0, resource: void 0 };
  }
  function Is() {
    return pl().memoizedState;
  }
  function Sc(l, n, u, c) {
    var s = Ea();
    c = c === void 0 ? null : c, Ze.flags |= l, s.memoizedState = Fa(
      1 | n,
      Fs(),
      u,
      c
    );
  }
  function Lt(l, n, u, c) {
    var s = pl();
    c = c === void 0 ? null : c;
    var r = s.memoizedState.inst;
    Ht !== null && c !== null && Yd(c, Ht.memoizedState.deps) ? s.memoizedState = Fa(n, r, u, c) : (Ze.flags |= l, s.memoizedState = Fa(
      1 | n,
      r,
      u,
      c
    ));
  }
  function fg(l, n) {
    Sc(8390656, 8, l, n);
  }
  function sg(l, n) {
    Lt(2048, 8, l, n);
  }
  function Am(l, n) {
    return Lt(4, 2, l, n);
  }
  function pu(l, n) {
    return Lt(4, 4, l, n);
  }
  function Rm(l, n) {
    if (typeof n == "function") {
      l = l();
      var u = n(l);
      return function() {
        typeof u == "function" ? u() : n(null);
      };
    }
    if (n != null)
      return l = l(), n.current = l, function() {
        n.current = null;
      };
  }
  function Id(l, n, u) {
    u = u != null ? u.concat([l]) : null, Lt(4, 4, Rm.bind(null, n, l), u);
  }
  function mo() {
  }
  function po(l, n) {
    var u = pl();
    n = n === void 0 ? null : n;
    var c = u.memoizedState;
    return n !== null && Yd(n, c[1]) ? c[0] : (u.memoizedState = [l, n], l);
  }
  function Dm(l, n) {
    var u = pl();
    n = n === void 0 ? null : n;
    var c = u.memoizedState;
    if (n !== null && Yd(n, c[1]))
      return c[0];
    if (c = l(), vc) {
      zl(!0);
      try {
        l();
      } finally {
        zl(!1);
      }
    }
    return u.memoizedState = [c, n], c;
  }
  function Ps(l, n, u) {
    return u === void 0 || (Kn & 1073741824) !== 0 ? l.memoizedState = n : (l.memoizedState = u, l = cp(), Ze.lanes |= l, Vi |= l, u);
  }
  function zm(l, n, u, c) {
    return ca(u, n) ? u : yo.current !== null ? (l = Ps(l, u, c), ca(l, n) || (Zl = !0), l) : (Kn & 42) === 0 ? (Zl = !0, l.memoizedState = u) : (l = cp(), Ze.lanes |= l, Vi |= l, n);
  }
  function rg(l, n, u, c, s) {
    var r = j.p;
    j.p = r !== 0 && 8 > r ? r : 8;
    var y = M.T, g = {};
    M.T = g, er(l, !1, n, u);
    try {
      var R = s(), N = M.S;
      if (N !== null && N(g, R), R !== null && typeof R == "object" && typeof R.then == "function") {
        var $ = ig(
          R,
          c
        );
        go(
          l,
          n,
          $,
          Tn(l)
        );
      } else
        go(
          l,
          n,
          c,
          Tn(l)
        );
    } catch (F) {
      go(
        l,
        n,
        { then: function() {
        }, status: "rejected", reason: F },
        Tn()
      );
    } finally {
      j.p = r, M.T = y;
    }
  }
  function f1() {
  }
  function Pd(l, n, u, c) {
    if (l.tag !== 5) throw Error(m(476));
    var s = dg(l).queue;
    rg(
      l,
      s,
      n,
      I,
      u === null ? f1 : function() {
        return Af(l), u(c);
      }
    );
  }
  function dg(l) {
    var n = l.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: I,
      baseState: I,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Qu,
        lastRenderedState: I
      },
      next: null
    };
    var u = {};
    return n.next = {
      memoizedState: u,
      baseState: u,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Qu,
        lastRenderedState: u
      },
      next: null
    }, l.memoizedState = n, l = l.alternate, l !== null && (l.memoizedState = n), n;
  }
  function Af(l) {
    var n = dg(l).next.queue;
    go(l, n, {}, Tn());
  }
  function kn() {
    return Wl(un);
  }
  function Om() {
    return pl().memoizedState;
  }
  function hg() {
    return pl().memoizedState;
  }
  function yg(l) {
    for (var n = l.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var u = Tn();
          l = Wa(u);
          var c = ju(n, l, u);
          c !== null && (En(c, n, u), ho(c, n, u)), n = { cache: vf() }, l.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function Mm(l, n, u) {
    var c = Tn();
    u = {
      lane: c,
      revertLane: 0,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, vo(l) ? mg(n, u) : (u = of(l, n, u, c), u !== null && (En(u, l, c), _m(u, n, c)));
  }
  function xm(l, n, u) {
    var c = Tn();
    go(l, n, u, c);
  }
  function go(l, n, u, c) {
    var s = {
      lane: c,
      revertLane: 0,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (vo(l)) mg(n, s);
    else {
      var r = l.alternate;
      if (l.lanes === 0 && (r === null || r.lanes === 0) && (r = n.lastRenderedReducer, r !== null))
        try {
          var y = n.lastRenderedState, g = r(y, u);
          if (s.hasEagerState = !0, s.eagerState = g, ca(g, y))
            return dc(l, n, s, 0), kt === null && ru(), !1;
        } catch {
        } finally {
        }
      if (u = of(l, n, s, c), u !== null)
        return En(u, l, c), _m(u, n, c), !0;
    }
    return !1;
  }
  function er(l, n, u, c) {
    if (c = {
      lane: 2,
      revertLane: Co(),
      action: c,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, vo(l)) {
      if (n) throw Error(m(479));
    } else
      n = of(
        l,
        u,
        c,
        2
      ), n !== null && En(n, l, 2);
  }
  function vo(l) {
    var n = l.alternate;
    return l === Ze || n !== null && n === Ze;
  }
  function mg(l, n) {
    vn = Qs = !0;
    var u = l.pending;
    u === null ? n.next = n : (n.next = u.next, u.next = n), l.pending = n;
  }
  function _m(l, n, u) {
    if ((u & 4194048) !== 0) {
      var c = n.lanes;
      c &= l.pendingLanes, u |= c, n.lanes = u, wn(l, u);
    }
  }
  var eh = {
    readContext: Wl,
    use: Bl,
    useCallback: dl,
    useContext: dl,
    useEffect: dl,
    useImperativeHandle: dl,
    useLayoutEffect: dl,
    useInsertionEffect: dl,
    useMemo: dl,
    useReducer: dl,
    useRef: dl,
    useState: dl,
    useDebugValue: dl,
    useDeferredValue: dl,
    useTransition: dl,
    useSyncExternalStore: dl,
    useId: dl,
    useHostTransitionStatus: dl,
    useFormState: dl,
    useActionState: dl,
    useOptimistic: dl,
    useMemoCache: dl,
    useCacheRefresh: dl
  }, Um = {
    readContext: Wl,
    use: Bl,
    useCallback: function(l, n) {
      return Ea().memoizedState = [
        l,
        n === void 0 ? null : n
      ], l;
    },
    useContext: Wl,
    useEffect: fg,
    useImperativeHandle: function(l, n, u) {
      u = u != null ? u.concat([l]) : null, Sc(
        4194308,
        4,
        Rm.bind(null, n, l),
        u
      );
    },
    useLayoutEffect: function(l, n) {
      return Sc(4194308, 4, l, n);
    },
    useInsertionEffect: function(l, n) {
      Sc(4, 2, l, n);
    },
    useMemo: function(l, n) {
      var u = Ea();
      n = n === void 0 ? null : n;
      var c = l();
      if (vc) {
        zl(!0);
        try {
          l();
        } finally {
          zl(!1);
        }
      }
      return u.memoizedState = [c, n], c;
    },
    useReducer: function(l, n, u) {
      var c = Ea();
      if (u !== void 0) {
        var s = u(n);
        if (vc) {
          zl(!0);
          try {
            u(n);
          } finally {
            zl(!1);
          }
        }
      } else s = n;
      return c.memoizedState = c.baseState = s, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: s
      }, c.queue = l, l = l.dispatch = Mm.bind(
        null,
        Ze,
        l
      ), [c.memoizedState, l];
    },
    useRef: function(l) {
      var n = Ea();
      return l = { current: l }, n.memoizedState = l;
    },
    useState: function(l) {
      l = $s(l);
      var n = l.queue, u = xm.bind(null, Ze, n);
      return n.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: mo,
    useDeferredValue: function(l, n) {
      var u = Ea();
      return Ps(u, l, n);
    },
    useTransition: function() {
      var l = $s(!1);
      return l = rg.bind(
        null,
        Ze,
        l.queue,
        !0,
        !1
      ), Ea().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, n, u) {
      var c = Ze, s = Ea();
      if (Ot) {
        if (u === void 0)
          throw Error(m(407));
        u = u();
      } else {
        if (u = n(), kt === null)
          throw Error(m(349));
        (ot & 124) !== 0 || jd(c, n, u);
      }
      s.memoizedState = u;
      var r = { value: u, getSnapshot: n };
      return s.queue = r, fg(bm.bind(null, c, r, l), [
        l
      ]), c.flags |= 2048, Fa(
        9,
        Fs(),
        vm.bind(
          null,
          c,
          r,
          u,
          n
        ),
        null
      ), u;
    },
    useId: function() {
      var l = Ea(), n = kt.identifierPrefix;
      if (Ot) {
        var u = ml, c = hu;
        u = (c & ~(1 << 32 - Kt(c) - 1)).toString(32) + u, n = "«" + n + "R" + u, u = mu++, 0 < u && (n += "H" + u.toString(32)), n += "»";
      } else
        u = pm++, n = "«" + n + "r" + u.toString(32) + "»";
      return l.memoizedState = n;
    },
    useHostTransitionStatus: kn,
    useFormState: Em,
    useActionState: Em,
    useOptimistic: function(l) {
      var n = Ea();
      n.memoizedState = n.baseState = l;
      var u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return n.queue = u, n = er.bind(
        null,
        Ze,
        !0,
        u
      ), u.dispatch = n, [l, n];
    },
    useMemoCache: Xd,
    useCacheRefresh: function() {
      return Ea().memoizedState = yg.bind(
        null,
        Ze
      );
    }
  }, Cm = {
    readContext: Wl,
    use: Bl,
    useCallback: po,
    useContext: Wl,
    useEffect: sg,
    useImperativeHandle: Id,
    useInsertionEffect: Am,
    useLayoutEffect: pu,
    useMemo: Dm,
    useReducer: Ks,
    useRef: Is,
    useState: function() {
      return Ks(Qu);
    },
    useDebugValue: mo,
    useDeferredValue: function(l, n) {
      var u = pl();
      return zm(
        u,
        Ht.memoizedState,
        l,
        n
      );
    },
    useTransition: function() {
      var l = Ks(Qu)[0], n = pl().memoizedState;
      return [
        typeof l == "boolean" ? l : Js(l),
        n
      ];
    },
    useSyncExternalStore: ks,
    useId: Om,
    useHostTransitionStatus: kn,
    useFormState: Zu,
    useActionState: Zu,
    useOptimistic: function(l, n) {
      var u = pl();
      return Zd(u, Ht, l, n);
    },
    useMemoCache: Xd,
    useCacheRefresh: hg
  }, Yi = {
    readContext: Wl,
    use: Bl,
    useCallback: po,
    useContext: Wl,
    useEffect: sg,
    useImperativeHandle: Id,
    useInsertionEffect: Am,
    useLayoutEffect: pu,
    useMemo: Dm,
    useReducer: Ld,
    useRef: Is,
    useState: function() {
      return Ld(Qu);
    },
    useDebugValue: mo,
    useDeferredValue: function(l, n) {
      var u = pl();
      return Ht === null ? Ps(u, l, n) : zm(
        u,
        Ht.memoizedState,
        l,
        n
      );
    },
    useTransition: function() {
      var l = Ld(Qu)[0], n = pl().memoizedState;
      return [
        typeof l == "boolean" ? l : Js(l),
        n
      ];
    },
    useSyncExternalStore: ks,
    useId: Om,
    useHostTransitionStatus: kn,
    useFormState: Fd,
    useActionState: Fd,
    useOptimistic: function(l, n) {
      var u = pl();
      return Ht !== null ? Zd(u, Ht, l, n) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: Xd,
    useCacheRefresh: hg
  }, bo = null, Rf = 0;
  function th(l) {
    var n = Rf;
    return Rf += 1, bo === null && (bo = []), rm(bo, l, n);
  }
  function So(l, n) {
    n = n.props.ref, l.ref = n !== void 0 ? n : null;
  }
  function Aa(l, n) {
    throw n.$$typeof === pe ? Error(m(525)) : (l = Object.prototype.toString.call(n), Error(
      m(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : l
      )
    ));
  }
  function Hm(l) {
    var n = l._init;
    return n(l._payload);
  }
  function Ia(l) {
    function n(U, _) {
      if (l) {
        var H = U.deletions;
        H === null ? (U.deletions = [_], U.flags |= 16) : H.push(_);
      }
    }
    function u(U, _) {
      if (!l) return null;
      for (; _ !== null; )
        n(U, _), _ = _.sibling;
      return null;
    }
    function c(U) {
      for (var _ = /* @__PURE__ */ new Map(); U !== null; )
        U.key !== null ? _.set(U.key, U) : _.set(U.index, U), U = U.sibling;
      return _;
    }
    function s(U, _) {
      return U = du(U, _), U.index = 0, U.sibling = null, U;
    }
    function r(U, _, H) {
      return U.index = H, l ? (H = U.alternate, H !== null ? (H = H.index, H < _ ? (U.flags |= 67108866, _) : H) : (U.flags |= 67108866, _)) : (U.flags |= 1048576, _);
    }
    function y(U) {
      return l && U.alternate === null && (U.flags |= 67108866), U;
    }
    function g(U, _, H, W) {
      return _ === null || _.tag !== 6 ? (_ = rf(H, U.mode, W), _.return = U, _) : (_ = s(_, H), _.return = U, _);
    }
    function R(U, _, H, W) {
      var me = H.type;
      return me === ce ? $(
        U,
        _,
        H.props.children,
        W,
        H.key
      ) : _ !== null && (_.elementType === me || typeof me == "object" && me !== null && me.$$typeof === Et && Hm(me) === _.type) ? (_ = s(_, H.props), So(_, H), _.return = U, _) : (_ = ee(
        H.type,
        H.key,
        H.props,
        null,
        U.mode,
        W
      ), So(_, H), _.return = U, _);
    }
    function N(U, _, H, W) {
      return _ === null || _.tag !== 4 || _.stateNode.containerInfo !== H.containerInfo || _.stateNode.implementation !== H.implementation ? (_ = sl(H, U.mode, W), _.return = U, _) : (_ = s(_, H.children || []), _.return = U, _);
    }
    function $(U, _, H, W, me) {
      return _ === null || _.tag !== 7 ? (_ = Ln(
        H,
        U.mode,
        W,
        me
      ), _.return = U, _) : (_ = s(_, H), _.return = U, _);
    }
    function F(U, _, H) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return _ = rf(
          "" + _,
          U.mode,
          H
        ), _.return = U, _;
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case P:
            return H = ee(
              _.type,
              _.key,
              _.props,
              null,
              U.mode,
              H
            ), So(H, _), H.return = U, H;
          case J:
            return _ = sl(
              _,
              U.mode,
              H
            ), _.return = U, _;
          case Et:
            var W = _._init;
            return _ = W(_._payload), F(U, _, H);
        }
        if (vt(_) || le(_))
          return _ = Ln(
            _,
            U.mode,
            H,
            null
          ), _.return = U, _;
        if (typeof _.then == "function")
          return F(U, th(_), H);
        if (_.$$typeof === et)
          return F(
            U,
            qs(U, _),
            H
          );
        Aa(U, _);
      }
      return null;
    }
    function Y(U, _, H, W) {
      var me = _ !== null ? _.key : null;
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return me !== null ? null : g(U, _, "" + H, W);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case P:
            return H.key === me ? R(U, _, H, W) : null;
          case J:
            return H.key === me ? N(U, _, H, W) : null;
          case Et:
            return me = H._init, H = me(H._payload), Y(U, _, H, W);
        }
        if (vt(H) || le(H))
          return me !== null ? null : $(U, _, H, W, null);
        if (typeof H.then == "function")
          return Y(
            U,
            _,
            th(H),
            W
          );
        if (H.$$typeof === et)
          return Y(
            U,
            _,
            qs(U, H),
            W
          );
        Aa(U, H);
      }
      return null;
    }
    function w(U, _, H, W, me) {
      if (typeof W == "string" && W !== "" || typeof W == "number" || typeof W == "bigint")
        return U = U.get(H) || null, g(_, U, "" + W, me);
      if (typeof W == "object" && W !== null) {
        switch (W.$$typeof) {
          case P:
            return U = U.get(
              W.key === null ? H : W.key
            ) || null, R(_, U, W, me);
          case J:
            return U = U.get(
              W.key === null ? H : W.key
            ) || null, N(_, U, W, me);
          case Et:
            var lt = W._init;
            return W = lt(W._payload), w(
              U,
              _,
              H,
              W,
              me
            );
        }
        if (vt(W) || le(W))
          return U = U.get(H) || null, $(_, U, W, me, null);
        if (typeof W.then == "function")
          return w(
            U,
            _,
            H,
            th(W),
            me
          );
        if (W.$$typeof === et)
          return w(
            U,
            _,
            H,
            qs(_, W),
            me
          );
        Aa(_, W);
      }
      return null;
    }
    function De(U, _, H, W) {
      for (var me = null, lt = null, Re = _, Ne = _ = 0, ea = null; Re !== null && Ne < H.length; Ne++) {
        Re.index > Ne ? (ea = Re, Re = null) : ea = Re.sibling;
        var Rt = Y(
          U,
          Re,
          H[Ne],
          W
        );
        if (Rt === null) {
          Re === null && (Re = ea);
          break;
        }
        l && Re && Rt.alternate === null && n(U, Re), _ = r(Rt, _, Ne), lt === null ? me = Rt : lt.sibling = Rt, lt = Rt, Re = ea;
      }
      if (Ne === H.length)
        return u(U, Re), Ot && St(U, Ne), me;
      if (Re === null) {
        for (; Ne < H.length; Ne++)
          Re = F(U, H[Ne], W), Re !== null && (_ = r(
            Re,
            _,
            Ne
          ), lt === null ? me = Re : lt.sibling = Re, lt = Re);
        return Ot && St(U, Ne), me;
      }
      for (Re = c(Re); Ne < H.length; Ne++)
        ea = w(
          Re,
          U,
          Ne,
          H[Ne],
          W
        ), ea !== null && (l && ea.alternate !== null && Re.delete(
          ea.key === null ? Ne : ea.key
        ), _ = r(
          ea,
          _,
          Ne
        ), lt === null ? me = ea : lt.sibling = ea, lt = ea);
      return l && Re.forEach(function(wc) {
        return n(U, wc);
      }), Ot && St(U, Ne), me;
    }
    function ze(U, _, H, W) {
      if (H == null) throw Error(m(151));
      for (var me = null, lt = null, Re = _, Ne = _ = 0, ea = null, Rt = H.next(); Re !== null && !Rt.done; Ne++, Rt = H.next()) {
        Re.index > Ne ? (ea = Re, Re = null) : ea = Re.sibling;
        var wc = Y(U, Re, Rt.value, W);
        if (wc === null) {
          Re === null && (Re = ea);
          break;
        }
        l && Re && wc.alternate === null && n(U, Re), _ = r(wc, _, Ne), lt === null ? me = wc : lt.sibling = wc, lt = wc, Re = ea;
      }
      if (Rt.done)
        return u(U, Re), Ot && St(U, Ne), me;
      if (Re === null) {
        for (; !Rt.done; Ne++, Rt = H.next())
          Rt = F(U, Rt.value, W), Rt !== null && (_ = r(Rt, _, Ne), lt === null ? me = Rt : lt.sibling = Rt, lt = Rt);
        return Ot && St(U, Ne), me;
      }
      for (Re = c(Re); !Rt.done; Ne++, Rt = H.next())
        Rt = w(Re, U, Ne, Rt.value, W), Rt !== null && (l && Rt.alternate !== null && Re.delete(Rt.key === null ? Ne : Rt.key), _ = r(Rt, _, Ne), lt === null ? me = Rt : lt.sibling = Rt, lt = Rt);
      return l && Re.forEach(function(T1) {
        return n(U, T1);
      }), Ot && St(U, Ne), me;
    }
    function _t(U, _, H, W) {
      if (typeof H == "object" && H !== null && H.type === ce && H.key === null && (H = H.props.children), typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case P:
            e: {
              for (var me = H.key; _ !== null; ) {
                if (_.key === me) {
                  if (me = H.type, me === ce) {
                    if (_.tag === 7) {
                      u(
                        U,
                        _.sibling
                      ), W = s(
                        _,
                        H.props.children
                      ), W.return = U, U = W;
                      break e;
                    }
                  } else if (_.elementType === me || typeof me == "object" && me !== null && me.$$typeof === Et && Hm(me) === _.type) {
                    u(
                      U,
                      _.sibling
                    ), W = s(_, H.props), So(W, H), W.return = U, U = W;
                    break e;
                  }
                  u(U, _);
                  break;
                } else n(U, _);
                _ = _.sibling;
              }
              H.type === ce ? (W = Ln(
                H.props.children,
                U.mode,
                W,
                H.key
              ), W.return = U, U = W) : (W = ee(
                H.type,
                H.key,
                H.props,
                null,
                U.mode,
                W
              ), So(W, H), W.return = U, U = W);
            }
            return y(U);
          case J:
            e: {
              for (me = H.key; _ !== null; ) {
                if (_.key === me)
                  if (_.tag === 4 && _.stateNode.containerInfo === H.containerInfo && _.stateNode.implementation === H.implementation) {
                    u(
                      U,
                      _.sibling
                    ), W = s(_, H.children || []), W.return = U, U = W;
                    break e;
                  } else {
                    u(U, _);
                    break;
                  }
                else n(U, _);
                _ = _.sibling;
              }
              W = sl(H, U.mode, W), W.return = U, U = W;
            }
            return y(U);
          case Et:
            return me = H._init, H = me(H._payload), _t(
              U,
              _,
              H,
              W
            );
        }
        if (vt(H))
          return De(
            U,
            _,
            H,
            W
          );
        if (le(H)) {
          if (me = le(H), typeof me != "function") throw Error(m(150));
          return H = me.call(H), ze(
            U,
            _,
            H,
            W
          );
        }
        if (typeof H.then == "function")
          return _t(
            U,
            _,
            th(H),
            W
          );
        if (H.$$typeof === et)
          return _t(
            U,
            _,
            qs(U, H),
            W
          );
        Aa(U, H);
      }
      return typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint" ? (H = "" + H, _ !== null && _.tag === 6 ? (u(U, _.sibling), W = s(_, H), W.return = U, U = W) : (u(U, _), W = rf(H, U.mode, W), W.return = U, U = W), y(U)) : u(U, _);
    }
    return function(U, _, H, W) {
      try {
        Rf = 0;
        var me = _t(
          U,
          _,
          H,
          W
        );
        return bo = null, me;
      } catch (Re) {
        if (Re === gc || Re === Xs) throw Re;
        var lt = ka(29, Re, null, U.mode);
        return lt.lanes = W, lt.return = U, lt;
      } finally {
      }
    };
  }
  var To = Ia(!0), Ju = Ia(!1), Sn = ne(null), Ra = null;
  function qi(l) {
    var n = l.alternate;
    Se(jt, jt.current & 1), Se(Sn, l), Ra === null && (n === null || yo.current !== null || n.memoizedState !== null) && (Ra = l);
  }
  function Ku(l) {
    if (l.tag === 22) {
      if (Se(jt, jt.current), Se(Sn, l), Ra === null) {
        var n = l.alternate;
        n !== null && n.memoizedState !== null && (Ra = l);
      }
    } else ku();
  }
  function ku() {
    Se(jt, jt.current), Se(Sn, Sn.current);
  }
  function gu(l) {
    ae(Sn), Ra === l && (Ra = null), ae(jt);
  }
  var jt = ne(0);
  function tr(l) {
    for (var n = l; n !== null; ) {
      if (n.tag === 13) {
        var u = n.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || u.data === "$?" || Rr(u)))
          return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== void 0) {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === l) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === l) return null;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
    return null;
  }
  function Tc(l, n, u, c) {
    n = l.memoizedState, u = u(c, n), u = u == null ? n : ye({}, n, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var lh = {
    enqueueSetState: function(l, n, u) {
      l = l._reactInternals;
      var c = Tn(), s = Wa(c);
      s.payload = n, u != null && (s.callback = u), n = ju(l, s, c), n !== null && (En(n, l, c), ho(n, l, c));
    },
    enqueueReplaceState: function(l, n, u) {
      l = l._reactInternals;
      var c = Tn(), s = Wa(c);
      s.tag = 1, s.payload = n, u != null && (s.callback = u), n = ju(l, s, c), n !== null && (En(n, l, c), ho(n, l, c));
    },
    enqueueForceUpdate: function(l, n) {
      l = l._reactInternals;
      var u = Tn(), c = Wa(u);
      c.tag = 2, n != null && (c.callback = n), n = ju(l, c, u), n !== null && (En(n, l, u), ho(n, l, u));
    }
  };
  function Df(l, n, u, c, s, r, y) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(c, r, y) : n.prototype && n.prototype.isPureReactComponent ? !oc(u, c) || !oc(s, r) : !0;
  }
  function Eo(l, n, u, c) {
    l = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(u, c), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(u, c), n.state !== l && lh.enqueueReplaceState(n, n.state, null);
  }
  function Ec(l, n) {
    var u = n;
    if ("ref" in n) {
      u = {};
      for (var c in n)
        c !== "ref" && (u[c] = n[c]);
    }
    if (l = l.defaultProps) {
      u === n && (u = ye({}, u));
      for (var s in l)
        u[s] === void 0 && (u[s] = l[s]);
    }
    return u;
  }
  var lr = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var n = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(n)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  };
  function zf(l) {
    lr(l);
  }
  function Nm(l) {
    console.error(l);
  }
  function ar(l) {
    lr(l);
  }
  function nr(l, n) {
    try {
      var u = l.onUncaughtError;
      u(n.value, { componentStack: n.stack });
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  function Bm(l, n, u) {
    try {
      var c = l.onCaughtError;
      c(u.value, {
        componentStack: u.stack,
        errorBoundary: n.tag === 1 ? n.stateNode : null
      });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function Ym(l, n, u) {
    return u = Wa(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      nr(l, n);
    }, u;
  }
  function qm(l) {
    return l = Wa(l), l.tag = 3, l;
  }
  function Pa(l, n, u, c) {
    var s = u.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var r = c.value;
      l.payload = function() {
        return s(r);
      }, l.callback = function() {
        Bm(n, u, c);
      };
    }
    var y = u.stateNode;
    y !== null && typeof y.componentDidCatch == "function" && (l.callback = function() {
      Bm(n, u, c), typeof s != "function" && (zc === null ? zc = /* @__PURE__ */ new Set([this]) : zc.add(this));
      var g = c.stack;
      this.componentDidCatch(c.value, {
        componentStack: g !== null ? g : ""
      });
    });
  }
  function pg(l, n, u, c, s) {
    if (u.flags |= 32768, c !== null && typeof c == "object" && typeof c.then == "function") {
      if (n = u.alternate, n !== null && pf(
        n,
        u,
        s,
        !0
      ), u = Sn.current, u !== null) {
        switch (u.tag) {
          case 13:
            return Ra === null ? Uo() : u.alternate === null && Sl === 0 && (Sl = 3), u.flags &= -257, u.flags |= 65536, u.lanes = s, c === Ud ? u.flags |= 16384 : (n = u.updateQueue, n === null ? u.updateQueue = /* @__PURE__ */ new Set([c]) : n.add(c), Mh(l, c, s)), !1;
          case 22:
            return u.flags |= 65536, c === Ud ? u.flags |= 16384 : (n = u.updateQueue, n === null ? (n = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([c])
            }, u.updateQueue = n) : (u = n.retryQueue, u === null ? n.retryQueue = /* @__PURE__ */ new Set([c]) : u.add(c)), Mh(l, c, s)), !1;
        }
        throw Error(m(435, u.tag));
      }
      return Mh(l, c, s), Uo(), !1;
    }
    if (Ot)
      return n = Sn.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = s, c !== fo && (l = Error(m(422), { cause: c }), mf(gn(l, u)))) : (c !== fo && (n = Error(m(423), {
        cause: c
      }), mf(
        gn(n, u)
      )), l = l.current.alternate, l.flags |= 65536, s &= -s, l.lanes |= s, c = gn(c, u), s = Ym(
        l.stateNode,
        c,
        s
      ), ym(l, s), Sl !== 4 && (Sl = 2)), !1;
    var r = Error(m(520), { cause: c });
    if (r = gn(r, u), Hf === null ? Hf = [r] : Hf.push(r), Sl !== 4 && (Sl = 2), n === null) return !0;
    c = gn(c, u), u = n;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = s & -s, u.lanes |= l, l = Ym(u.stateNode, c, l), ym(u, l), !1;
        case 1:
          if (n = u.type, r = u.stateNode, (u.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || r !== null && typeof r.componentDidCatch == "function" && (zc === null || !zc.has(r))))
            return u.flags |= 65536, s &= -s, u.lanes |= s, s = qm(s), Pa(
              s,
              l,
              u,
              c
            ), ym(u, s), !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var gl = Error(m(461)), Zl = !1;
  function Il(l, n, u, c) {
    n.child = l === null ? Ju(n, null, u, c) : To(
      n,
      l.child,
      u,
      c
    );
  }
  function gg(l, n, u, c, s) {
    u = u.render;
    var r = n.ref;
    if ("ref" in c) {
      var y = {};
      for (var g in c)
        g !== "ref" && (y[g] = c[g]);
    } else y = c;
    return mc(n), c = qd(
      l,
      n,
      u,
      y,
      r,
      s
    ), g = wd(), l !== null && !Zl ? (Ef(l, n, s), $u(l, n, s)) : (Ot && g && oo(n), n.flags |= 1, Il(l, n, c, s), n.child);
  }
  function wi(l, n, u, c, s) {
    if (l === null) {
      var r = u.type;
      return typeof r == "function" && !Cs(r) && r.defaultProps === void 0 && u.compare === null ? (n.tag = 15, n.type = r, Ao(
        l,
        n,
        r,
        c,
        s
      )) : (l = ee(
        u.type,
        null,
        c,
        n,
        n.mode,
        s
      ), l.ref = n.ref, l.return = n, n.child = l);
    }
    if (r = l.child, !dh(l, s)) {
      var y = r.memoizedProps;
      if (u = u.compare, u = u !== null ? u : oc, u(y, c) && l.ref === n.ref)
        return $u(l, n, s);
    }
    return n.flags |= 1, l = du(r, c), l.ref = n.ref, l.return = n, n.child = l;
  }
  function Ao(l, n, u, c, s) {
    if (l !== null) {
      var r = l.memoizedProps;
      if (oc(r, c) && l.ref === n.ref)
        if (Zl = !1, n.pendingProps = c = r, dh(l, s))
          (l.flags & 131072) !== 0 && (Zl = !0);
        else
          return n.lanes = l.lanes, $u(l, n, s);
    }
    return nh(
      l,
      n,
      u,
      c,
      s
    );
  }
  function ah(l, n, u) {
    var c = n.pendingProps, s = c.children, r = l !== null ? l.memoizedState : null;
    if (c.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (c = r !== null ? r.baseLanes | u : u, l !== null) {
          for (s = n.child = l.child, r = 0; s !== null; )
            r = r | s.lanes | s.childLanes, s = s.sibling;
          n.childLanes = r & ~c;
        } else n.childLanes = 0, n.child = null;
        return Ro(
          l,
          n,
          c,
          u
        );
      }
      if ((u & 536870912) !== 0)
        n.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && so(
          n,
          r !== null ? r.cachePool : null
        ), r !== null ? Fl(n, r) : Sf(), Ku(n);
      else
        return n.lanes = n.childLanes = 536870912, Ro(
          l,
          n,
          r !== null ? r.baseLanes | u : u,
          u
        );
    } else
      r !== null ? (so(n, r.cachePool), Fl(n, r), ku(), n.memoizedState = null) : (l !== null && so(n, null), Sf(), ku());
    return Il(l, n, s, u), n.child;
  }
  function Ro(l, n, u, c) {
    var s = Gs();
    return s = s === null ? null : { parent: jl._currentValue, pool: s }, n.memoizedState = {
      baseLanes: u,
      cachePool: s
    }, l !== null && so(n, null), Sf(), Ku(n), l !== null && pf(l, n, c, !0), null;
  }
  function ur(l, n) {
    var u = n.ref;
    if (u === null)
      l !== null && l.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof u != "function" && typeof u != "object")
        throw Error(m(284));
      (l === null || l.ref !== u) && (n.flags |= 4194816);
    }
  }
  function nh(l, n, u, c, s) {
    return mc(n), u = qd(
      l,
      n,
      u,
      c,
      void 0,
      s
    ), c = wd(), l !== null && !Zl ? (Ef(l, n, s), $u(l, n, s)) : (Ot && c && oo(n), n.flags |= 1, Il(l, n, u, s), n.child);
  }
  function wm(l, n, u, c, s, r) {
    return mc(n), n.updateQueue = null, u = gm(
      n,
      c,
      u,
      s
    ), bc(l), c = wd(), l !== null && !Zl ? (Ef(l, n, r), $u(l, n, r)) : (Ot && c && oo(n), n.flags |= 1, Il(l, n, u, r), n.child);
  }
  function uh(l, n, u, c, s) {
    if (mc(n), n.stateNode === null) {
      var r = sf, y = u.contextType;
      typeof y == "object" && y !== null && (r = Wl(y)), r = new u(c, r), n.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = lh, n.stateNode = r, r._reactInternals = n, r = n.stateNode, r.props = c, r.state = n.memoizedState, r.refs = {}, Hd(n), y = u.contextType, r.context = typeof y == "object" && y !== null ? Wl(y) : sf, r.state = n.memoizedState, y = u.getDerivedStateFromProps, typeof y == "function" && (Tc(
        n,
        u,
        y,
        c
      ), r.state = n.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (y = r.state, typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(), y !== r.state && lh.enqueueReplaceState(r, r.state, null), Ni(n, c, r, s), bf(), r.state = n.memoizedState), typeof r.componentDidMount == "function" && (n.flags |= 4194308), c = !0;
    } else if (l === null) {
      r = n.stateNode;
      var g = n.memoizedProps, R = Ec(u, g);
      r.props = R;
      var N = r.context, $ = u.contextType;
      y = sf, typeof $ == "object" && $ !== null && (y = Wl($));
      var F = u.getDerivedStateFromProps;
      $ = typeof F == "function" || typeof r.getSnapshotBeforeUpdate == "function", g = n.pendingProps !== g, $ || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (g || N !== y) && Eo(
        n,
        r,
        c,
        y
      ), Lu = !1;
      var Y = n.memoizedState;
      r.state = Y, Ni(n, c, r, s), bf(), N = n.memoizedState, g || Y !== N || Lu ? (typeof F == "function" && (Tc(
        n,
        u,
        F,
        c
      ), N = n.memoizedState), (R = Lu || Df(
        n,
        u,
        R,
        c,
        Y,
        N,
        y
      )) ? ($ || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount()), typeof r.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof r.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = c, n.memoizedState = N), r.props = c, r.state = N, r.context = y, c = R) : (typeof r.componentDidMount == "function" && (n.flags |= 4194308), c = !1);
    } else {
      r = n.stateNode, Nd(l, n), y = n.memoizedProps, $ = Ec(u, y), r.props = $, F = n.pendingProps, Y = r.context, N = u.contextType, R = sf, typeof N == "object" && N !== null && (R = Wl(N)), g = u.getDerivedStateFromProps, (N = typeof g == "function" || typeof r.getSnapshotBeforeUpdate == "function") || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (y !== F || Y !== R) && Eo(
        n,
        r,
        c,
        R
      ), Lu = !1, Y = n.memoizedState, r.state = Y, Ni(n, c, r, s), bf();
      var w = n.memoizedState;
      y !== F || Y !== w || Lu || l !== null && l.dependencies !== null && Ys(l.dependencies) ? (typeof g == "function" && (Tc(
        n,
        u,
        g,
        c
      ), w = n.memoizedState), ($ = Lu || Df(
        n,
        u,
        $,
        c,
        Y,
        w,
        R
      ) || l !== null && l.dependencies !== null && Ys(l.dependencies)) ? (N || typeof r.UNSAFE_componentWillUpdate != "function" && typeof r.componentWillUpdate != "function" || (typeof r.componentWillUpdate == "function" && r.componentWillUpdate(c, w, R), typeof r.UNSAFE_componentWillUpdate == "function" && r.UNSAFE_componentWillUpdate(
        c,
        w,
        R
      )), typeof r.componentDidUpdate == "function" && (n.flags |= 4), typeof r.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof r.componentDidUpdate != "function" || y === l.memoizedProps && Y === l.memoizedState || (n.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || y === l.memoizedProps && Y === l.memoizedState || (n.flags |= 1024), n.memoizedProps = c, n.memoizedState = w), r.props = c, r.state = w, r.context = R, c = $) : (typeof r.componentDidUpdate != "function" || y === l.memoizedProps && Y === l.memoizedState || (n.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || y === l.memoizedProps && Y === l.memoizedState || (n.flags |= 1024), c = !1);
    }
    return r = c, ur(l, n), c = (n.flags & 128) !== 0, r || c ? (r = n.stateNode, u = c && typeof u.getDerivedStateFromError != "function" ? null : r.render(), n.flags |= 1, l !== null && c ? (n.child = To(
      n,
      l.child,
      null,
      s
    ), n.child = To(
      n,
      null,
      u,
      s
    )) : Il(l, n, u, s), n.memoizedState = r.state, l = n.child) : l = $u(
      l,
      n,
      s
    ), l;
  }
  function ih(l, n, u, c) {
    return yf(), n.flags |= 256, Il(l, n, u, c), n.child;
  }
  var ch = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Gm(l) {
    return { baseLanes: l, cachePool: xd() };
  }
  function Xm(l, n, u) {
    return l = l !== null ? l.childLanes & ~u : 0, n && (l |= Fn), l;
  }
  function Vm(l, n, u) {
    var c = n.pendingProps, s = !1, r = (n.flags & 128) !== 0, y;
    if ((y = r) || (y = l !== null && l.memoizedState === null ? !1 : (jt.current & 2) !== 0), y && (s = !0, n.flags &= -129), y = (n.flags & 32) !== 0, n.flags &= -33, l === null) {
      if (Ot) {
        if (s ? qi(n) : ku(), Ot) {
          var g = Mt, R;
          if (R = g) {
            e: {
              for (R = g, g = Zn; R.nodeType !== 8; ) {
                if (!g) {
                  g = null;
                  break e;
                }
                if (R = bu(
                  R.nextSibling
                ), R === null) {
                  g = null;
                  break e;
                }
              }
              g = R;
            }
            g !== null ? (n.memoizedState = {
              dehydrated: g,
              treeContext: _i !== null ? { id: hu, overflow: ml } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, R = ka(
              18,
              null,
              null,
              0
            ), R.stateNode = g, R.return = n, n.child = R, xl = n, Mt = null, R = !0) : R = !1;
          }
          R || Ui(n);
        }
        if (g = n.memoizedState, g !== null && (g = g.dehydrated, g !== null))
          return Rr(g) ? n.lanes = 32 : n.lanes = 536870912, null;
        gu(n);
      }
      return g = c.children, c = c.fallback, s ? (ku(), s = n.mode, g = fh(
        { mode: "hidden", children: g },
        s
      ), c = Ln(
        c,
        s,
        u,
        null
      ), g.return = n, c.return = n, g.sibling = c, n.child = g, s = n.child, s.memoizedState = Gm(u), s.childLanes = Xm(
        l,
        y,
        u
      ), n.memoizedState = ch, c) : (qi(n), oh(n, g));
    }
    if (R = l.memoizedState, R !== null && (g = R.dehydrated, g !== null)) {
      if (r)
        n.flags & 256 ? (qi(n), n.flags &= -257, n = Ac(
          l,
          n,
          u
        )) : n.memoizedState !== null ? (ku(), n.child = l.child, n.flags |= 128, n = null) : (ku(), s = c.fallback, g = n.mode, c = fh(
          { mode: "visible", children: c.children },
          g
        ), s = Ln(
          s,
          g,
          u,
          null
        ), s.flags |= 2, c.return = n, s.return = n, c.sibling = s, n.child = c, To(
          n,
          l.child,
          null,
          u
        ), c = n.child, c.memoizedState = Gm(u), c.childLanes = Xm(
          l,
          y,
          u
        ), n.memoizedState = ch, n = s);
      else if (qi(n), Rr(g)) {
        if (y = g.nextSibling && g.nextSibling.dataset, y) var N = y.dgst;
        y = N, c = Error(m(419)), c.stack = "", c.digest = y, mf({ value: c, source: null, stack: null }), n = Ac(
          l,
          n,
          u
        );
      } else if (Zl || pf(l, n, u, !1), y = (u & l.childLanes) !== 0, Zl || y) {
        if (y = kt, y !== null && (c = u & -u, c = (c & 42) !== 0 ? 1 : Ol(c), c = (c & (y.suspendedLanes | u)) !== 0 ? 0 : c, c !== 0 && c !== R.retryLane))
          throw R.retryLane = c, qu(l, c), En(y, l, c), gl;
        g.data === "$?" || Uo(), n = Ac(
          l,
          n,
          u
        );
      } else
        g.data === "$?" ? (n.flags |= 192, n.child = l.child, n = null) : (l = R.treeContext, Mt = bu(
          g.nextSibling
        ), xl = n, Ot = !0, Qn = null, Zn = !1, l !== null && (jn[$a++] = hu, jn[$a++] = ml, jn[$a++] = _i, hu = l.id, ml = l.overflow, _i = n), n = oh(
          n,
          c.children
        ), n.flags |= 4096);
      return n;
    }
    return s ? (ku(), s = c.fallback, g = n.mode, R = l.child, N = R.sibling, c = du(R, {
      mode: "hidden",
      children: c.children
    }), c.subtreeFlags = R.subtreeFlags & 65011712, N !== null ? s = du(N, s) : (s = Ln(
      s,
      g,
      u,
      null
    ), s.flags |= 2), s.return = n, c.return = n, c.sibling = s, n.child = c, c = s, s = n.child, g = l.child.memoizedState, g === null ? g = Gm(u) : (R = g.cachePool, R !== null ? (N = jl._currentValue, R = R.parent !== N ? { parent: N, pool: N } : R) : R = xd(), g = {
      baseLanes: g.baseLanes | u,
      cachePool: R
    }), s.memoizedState = g, s.childLanes = Xm(
      l,
      y,
      u
    ), n.memoizedState = ch, c) : (qi(n), u = l.child, l = u.sibling, u = du(u, {
      mode: "visible",
      children: c.children
    }), u.return = n, u.sibling = null, l !== null && (y = n.deletions, y === null ? (n.deletions = [l], n.flags |= 16) : y.push(l)), n.child = u, n.memoizedState = null, u);
  }
  function oh(l, n) {
    return n = fh(
      { mode: "visible", children: n },
      l.mode
    ), n.return = l, l.child = n;
  }
  function fh(l, n) {
    return l = ka(22, l, null, n), l.lanes = 0, l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }, l;
  }
  function Ac(l, n, u) {
    return To(n, l.child, null, u), l = oh(
      n,
      n.pendingProps.children
    ), l.flags |= 2, n.memoizedState = null, l;
  }
  function ir(l, n, u) {
    l.lanes |= n;
    var c = l.alternate;
    c !== null && (c.lanes |= n), Rd(l.return, n, u);
  }
  function sh(l, n, u, c, s) {
    var r = l.memoizedState;
    r === null ? l.memoizedState = {
      isBackwards: n,
      rendering: null,
      renderingStartTime: 0,
      last: c,
      tail: u,
      tailMode: s
    } : (r.isBackwards = n, r.rendering = null, r.renderingStartTime = 0, r.last = c, r.tail = u, r.tailMode = s);
  }
  function rh(l, n, u) {
    var c = n.pendingProps, s = c.revealOrder, r = c.tail;
    if (Il(l, n, c.children, u), c = jt.current, (c & 2) !== 0)
      c = c & 1 | 2, n.flags |= 128;
    else {
      if (l !== null && (l.flags & 128) !== 0)
        e: for (l = n.child; l !== null; ) {
          if (l.tag === 13)
            l.memoizedState !== null && ir(l, u, n);
          else if (l.tag === 19)
            ir(l, u, n);
          else if (l.child !== null) {
            l.child.return = l, l = l.child;
            continue;
          }
          if (l === n) break e;
          for (; l.sibling === null; ) {
            if (l.return === null || l.return === n)
              break e;
            l = l.return;
          }
          l.sibling.return = l.return, l = l.sibling;
        }
      c &= 1;
    }
    switch (Se(jt, c), s) {
      case "forwards":
        for (u = n.child, s = null; u !== null; )
          l = u.alternate, l !== null && tr(l) === null && (s = u), u = u.sibling;
        u = s, u === null ? (s = n.child, n.child = null) : (s = u.sibling, u.sibling = null), sh(
          n,
          !1,
          s,
          u,
          r
        );
        break;
      case "backwards":
        for (u = null, s = n.child, n.child = null; s !== null; ) {
          if (l = s.alternate, l !== null && tr(l) === null) {
            n.child = s;
            break;
          }
          l = s.sibling, s.sibling = u, u = s, s = l;
        }
        sh(
          n,
          !0,
          u,
          null,
          r
        );
        break;
      case "together":
        sh(n, !1, null, null, void 0);
        break;
      default:
        n.memoizedState = null;
    }
    return n.child;
  }
  function $u(l, n, u) {
    if (l !== null && (n.dependencies = l.dependencies), Vi |= n.lanes, (u & n.childLanes) === 0)
      if (l !== null) {
        if (pf(
          l,
          n,
          u,
          !1
        ), (u & n.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && n.child !== l.child)
      throw Error(m(153));
    if (n.child !== null) {
      for (l = n.child, u = du(l, l.pendingProps), n.child = u, u.return = n; l.sibling !== null; )
        l = l.sibling, u = u.sibling = du(l, l.pendingProps), u.return = n;
      u.sibling = null;
    }
    return n.child;
  }
  function dh(l, n) {
    return (l.lanes & n) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Ys(l)));
  }
  function vg(l, n, u) {
    switch (n.tag) {
      case 3:
        nt(n, n.stateNode.containerInfo), Hi(n, jl, l.memoizedState.cache), yf();
        break;
      case 27:
      case 5:
        Al(n);
        break;
      case 4:
        nt(n, n.stateNode.containerInfo);
        break;
      case 10:
        Hi(
          n,
          n.type,
          n.memoizedProps.value
        );
        break;
      case 13:
        var c = n.memoizedState;
        if (c !== null)
          return c.dehydrated !== null ? (qi(n), n.flags |= 128, null) : (u & n.child.childLanes) !== 0 ? Vm(l, n, u) : (qi(n), l = $u(
            l,
            n,
            u
          ), l !== null ? l.sibling : null);
        qi(n);
        break;
      case 19:
        var s = (l.flags & 128) !== 0;
        if (c = (u & n.childLanes) !== 0, c || (pf(
          l,
          n,
          u,
          !1
        ), c = (u & n.childLanes) !== 0), s) {
          if (c)
            return rh(
              l,
              n,
              u
            );
          n.flags |= 128;
        }
        if (s = n.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), Se(jt, jt.current), c) break;
        return null;
      case 22:
      case 23:
        return n.lanes = 0, ah(l, n, u);
      case 24:
        Hi(n, jl, l.memoizedState.cache);
    }
    return $u(l, n, u);
  }
  function bg(l, n, u) {
    if (l !== null)
      if (l.memoizedProps !== n.pendingProps)
        Zl = !0;
      else {
        if (!dh(l, u) && (n.flags & 128) === 0)
          return Zl = !1, vg(
            l,
            n,
            u
          );
        Zl = (l.flags & 131072) !== 0;
      }
    else
      Zl = !1, Ot && (n.flags & 1048576) !== 0 && Ad(n, df, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        e: {
          l = n.pendingProps;
          var c = n.elementType, s = c._init;
          if (c = s(c._payload), n.type = c, typeof c == "function")
            Cs(c) ? (l = Ec(c, l), n.tag = 1, n = uh(
              null,
              n,
              c,
              l,
              u
            )) : (n.tag = 0, n = nh(
              null,
              n,
              c,
              l,
              u
            ));
          else {
            if (c != null) {
              if (s = c.$$typeof, s === Ae) {
                n.tag = 11, n = gg(
                  null,
                  n,
                  c,
                  l,
                  u
                );
                break e;
              } else if (s === oe) {
                n.tag = 14, n = wi(
                  null,
                  n,
                  c,
                  l,
                  u
                );
                break e;
              }
            }
            throw n = gt(c) || c, Error(m(306, n, ""));
          }
        }
        return n;
      case 0:
        return nh(
          l,
          n,
          n.type,
          n.pendingProps,
          u
        );
      case 1:
        return c = n.type, s = Ec(
          c,
          n.pendingProps
        ), uh(
          l,
          n,
          c,
          s,
          u
        );
      case 3:
        e: {
          if (nt(
            n,
            n.stateNode.containerInfo
          ), l === null) throw Error(m(387));
          c = n.pendingProps;
          var r = n.memoizedState;
          s = r.element, Nd(l, n), Ni(n, c, null, u);
          var y = n.memoizedState;
          if (c = y.cache, Hi(n, jl, c), c !== r.cache && fm(
            n,
            [jl],
            u,
            !0
          ), bf(), c = y.element, r.isDehydrated)
            if (r = {
              element: c,
              isDehydrated: !1,
              cache: y.cache
            }, n.updateQueue.baseState = r, n.memoizedState = r, n.flags & 256) {
              n = ih(
                l,
                n,
                c,
                u
              );
              break e;
            } else if (c !== s) {
              s = gn(
                Error(m(424)),
                n
              ), mf(s), n = ih(
                l,
                n,
                c,
                u
              );
              break e;
            } else {
              switch (l = n.stateNode.containerInfo, l.nodeType) {
                case 9:
                  l = l.body;
                  break;
                default:
                  l = l.nodeName === "HTML" ? l.ownerDocument.body : l;
              }
              for (Mt = bu(l.firstChild), xl = n, Ot = !0, Qn = null, Zn = !0, u = Ju(
                n,
                null,
                c,
                u
              ), n.child = u; u; )
                u.flags = u.flags & -3 | 4096, u = u.sibling;
            }
          else {
            if (yf(), c === s) {
              n = $u(
                l,
                n,
                u
              );
              break e;
            }
            Il(
              l,
              n,
              c,
              u
            );
          }
          n = n.child;
        }
        return n;
      case 26:
        return ur(l, n), l === null ? (u = Bg(
          n.type,
          null,
          n.pendingProps,
          null
        )) ? n.memoizedState = u : Ot || (u = n.type, l = n.pendingProps, c = Pn(
          Oe.current
        ).createElement(u), c[te] = n, c[Te] = l, qe(c, u, l), zt(c), n.stateNode = c) : n.memoizedState = Bg(
          n.type,
          l.memoizedProps,
          n.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Al(n), l === null && Ot && (c = n.stateNode = re(
          n.type,
          n.pendingProps,
          Oe.current
        ), xl = n, Zn = !0, s = Mt, Cc(n.type) ? (Hc = s, Mt = bu(
          c.firstChild
        )) : Mt = s), Il(
          l,
          n,
          n.pendingProps.children,
          u
        ), ur(l, n), l === null && (n.flags |= 4194304), n.child;
      case 5:
        return l === null && Ot && ((s = c = Mt) && (c = Zf(
          c,
          n.type,
          n.pendingProps,
          Zn
        ), c !== null ? (n.stateNode = c, xl = n, Mt = bu(
          c.firstChild
        ), Zn = !1, s = !0) : s = !1), s || Ui(n)), Al(n), s = n.type, r = n.pendingProps, y = l !== null ? l.memoizedProps : null, c = r.children, ni(s, r) ? c = null : y !== null && ni(s, y) && (n.flags |= 32), n.memoizedState !== null && (s = qd(
          l,
          n,
          cg,
          null,
          null,
          u
        ), un._currentValue = s), ur(l, n), Il(l, n, c, u), n.child;
      case 6:
        return l === null && Ot && ((l = u = Mt) && (u = v1(
          u,
          n.pendingProps,
          Zn
        ), u !== null ? (n.stateNode = u, xl = n, Mt = null, l = !0) : l = !1), l || Ui(n)), null;
      case 13:
        return Vm(l, n, u);
      case 4:
        return nt(
          n,
          n.stateNode.containerInfo
        ), c = n.pendingProps, l === null ? n.child = To(
          n,
          null,
          c,
          u
        ) : Il(
          l,
          n,
          c,
          u
        ), n.child;
      case 11:
        return gg(
          l,
          n,
          n.type,
          n.pendingProps,
          u
        );
      case 7:
        return Il(
          l,
          n,
          n.pendingProps,
          u
        ), n.child;
      case 8:
        return Il(
          l,
          n,
          n.pendingProps.children,
          u
        ), n.child;
      case 12:
        return Il(
          l,
          n,
          n.pendingProps.children,
          u
        ), n.child;
      case 10:
        return c = n.pendingProps, Hi(n, n.type, c.value), Il(
          l,
          n,
          c.children,
          u
        ), n.child;
      case 9:
        return s = n.type._context, c = n.pendingProps.children, mc(n), s = Wl(s), c = c(s), n.flags |= 1, Il(l, n, c, u), n.child;
      case 14:
        return wi(
          l,
          n,
          n.type,
          n.pendingProps,
          u
        );
      case 15:
        return Ao(
          l,
          n,
          n.type,
          n.pendingProps,
          u
        );
      case 19:
        return rh(l, n, u);
      case 31:
        return c = n.pendingProps, u = n.mode, c = {
          mode: c.mode,
          children: c.children
        }, l === null ? (u = fh(
          c,
          u
        ), u.ref = n.ref, n.child = u, u.return = n, n = u) : (u = du(l.child, c), u.ref = n.ref, n.child = u, u.return = n, n = u), n;
      case 22:
        return ah(l, n, u);
      case 24:
        return mc(n), c = Wl(jl), l === null ? (s = Gs(), s === null && (s = kt, r = vf(), s.pooledCache = r, r.refCount++, r !== null && (s.pooledCacheLanes |= u), s = r), n.memoizedState = {
          parent: c,
          cache: s
        }, Hd(n), Hi(n, jl, s)) : ((l.lanes & u) !== 0 && (Nd(l, n), Ni(n, null, null, u), bf()), s = l.memoizedState, r = n.memoizedState, s.parent !== c ? (s = { parent: c, cache: c }, n.memoizedState = s, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = s), Hi(n, jl, c)) : (c = r.cache, Hi(n, jl, c), c !== s.cache && fm(
          n,
          [jl],
          u,
          !0
        ))), Il(
          l,
          n,
          n.pendingProps.children,
          u
        ), n.child;
      case 29:
        throw n.pendingProps;
    }
    throw Error(m(156, n.tag));
  }
  function Wu(l) {
    l.flags |= 4;
  }
  function Of(l, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Rp(n)) {
      if (n = Sn.current, n !== null && ((ot & 4194048) === ot ? Ra !== null : (ot & 62914560) !== ot && (ot & 536870912) === 0 || n !== Ra))
        throw ro = Ud, _d;
      l.flags |= 8192;
    }
  }
  function cr(l, n) {
    n !== null && (l.flags |= 4), l.flags & 16384 && (n = l.tag !== 22 ? Na() : 536870912, l.lanes |= n, Cf |= n);
  }
  function Mf(l, n) {
    if (!Ot)
      switch (l.tailMode) {
        case "hidden":
          n = l.tail;
          for (var u = null; n !== null; )
            n.alternate !== null && (u = n), n = n.sibling;
          u === null ? l.tail = null : u.sibling = null;
          break;
        case "collapsed":
          u = l.tail;
          for (var c = null; u !== null; )
            u.alternate !== null && (c = u), u = u.sibling;
          c === null ? n || l.tail === null ? l.tail = null : l.tail.sibling = null : c.sibling = null;
      }
  }
  function He(l) {
    var n = l.alternate !== null && l.alternate.child === l.child, u = 0, c = 0;
    if (n)
      for (var s = l.child; s !== null; )
        u |= s.lanes | s.childLanes, c |= s.subtreeFlags & 65011712, c |= s.flags & 65011712, s.return = l, s = s.sibling;
    else
      for (s = l.child; s !== null; )
        u |= s.lanes | s.childLanes, c |= s.subtreeFlags, c |= s.flags, s.return = l, s = s.sibling;
    return l.subtreeFlags |= c, l.childLanes = u, n;
  }
  function Lm(l, n, u) {
    var c = n.pendingProps;
    switch (wu(n), n.tag) {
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
        return He(n), null;
      case 1:
        return He(n), null;
      case 3:
        return u = n.stateNode, c = null, l !== null && (c = l.memoizedState.cache), n.memoizedState.cache !== c && (n.flags |= 2048), Gu(jl), At(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (hf(n) ? Wu(n) : l === null || l.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, om())), He(n), null;
      case 26:
        return u = n.memoizedState, l === null ? (Wu(n), u !== null ? (He(n), Of(n, u)) : (He(n), n.flags &= -16777217)) : u ? u !== l.memoizedState ? (Wu(n), He(n), Of(n, u)) : (He(n), n.flags &= -16777217) : (l.memoizedProps !== c && Wu(n), He(n), n.flags &= -16777217), null;
      case 27:
        fl(n), u = Oe.current;
        var s = n.type;
        if (l !== null && n.stateNode != null)
          l.memoizedProps !== c && Wu(n);
        else {
          if (!c) {
            if (n.stateNode === null)
              throw Error(m(166));
            return He(n), null;
          }
          l = xe.current, hf(n) ? Ns(n) : (l = re(s, c, u), n.stateNode = l, Wu(n));
        }
        return He(n), null;
      case 5:
        if (fl(n), u = n.type, l !== null && n.stateNode != null)
          l.memoizedProps !== c && Wu(n);
        else {
          if (!c) {
            if (n.stateNode === null)
              throw Error(m(166));
            return He(n), null;
          }
          if (l = xe.current, hf(n))
            Ns(n);
          else {
            switch (s = Pn(
              Oe.current
            ), l) {
              case 1:
                l = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                l = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    l = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    l = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    l = s.createElement("div"), l.innerHTML = "<script><\/script>", l = l.removeChild(l.firstChild);
                    break;
                  case "select":
                    l = typeof c.is == "string" ? s.createElement("select", { is: c.is }) : s.createElement("select"), c.multiple ? l.multiple = !0 : c.size && (l.size = c.size);
                    break;
                  default:
                    l = typeof c.is == "string" ? s.createElement(u, { is: c.is }) : s.createElement(u);
                }
            }
            l[te] = n, l[Te] = c;
            e: for (s = n.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                l.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s, s = s.child;
                continue;
              }
              if (s === n) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === n)
                  break e;
                s = s.return;
              }
              s.sibling.return = s.return, s = s.sibling;
            }
            n.stateNode = l;
            e: switch (qe(l, u, c), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!c.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && Wu(n);
          }
        }
        return He(n), n.flags &= -16777217, null;
      case 6:
        if (l && n.stateNode != null)
          l.memoizedProps !== c && Wu(n);
        else {
          if (typeof c != "string" && n.stateNode === null)
            throw Error(m(166));
          if (l = Oe.current, hf(n)) {
            if (l = n.stateNode, u = n.memoizedProps, c = null, s = xl, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  c = s.memoizedProps;
              }
            l[te] = n, l = !!(l.nodeValue === u || c !== null && c.suppressHydrationWarning === !0 || Sp(l.nodeValue, u)), l || Ui(n);
          } else
            l = Pn(l).createTextNode(
              c
            ), l[te] = n, n.stateNode = l;
        }
        return He(n), null;
      case 13:
        if (c = n.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (s = hf(n), c !== null && c.dehydrated !== null) {
            if (l === null) {
              if (!s) throw Error(m(318));
              if (s = n.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(m(317));
              s[te] = n;
            } else
              yf(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            He(n), s = !1;
          } else
            s = om(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return n.flags & 256 ? (gu(n), n) : (gu(n), null);
        }
        if (gu(n), (n.flags & 128) !== 0)
          return n.lanes = u, n;
        if (u = c !== null, l = l !== null && l.memoizedState !== null, u) {
          c = n.child, s = null, c.alternate !== null && c.alternate.memoizedState !== null && c.alternate.memoizedState.cachePool !== null && (s = c.alternate.memoizedState.cachePool.pool);
          var r = null;
          c.memoizedState !== null && c.memoizedState.cachePool !== null && (r = c.memoizedState.cachePool.pool), r !== s && (c.flags |= 2048);
        }
        return u !== l && u && (n.child.flags |= 8192), cr(n, n.updateQueue), He(n), null;
      case 4:
        return At(), l === null && vp(n.stateNode.containerInfo), He(n), null;
      case 10:
        return Gu(n.type), He(n), null;
      case 19:
        if (ae(jt), s = n.memoizedState, s === null) return He(n), null;
        if (c = (n.flags & 128) !== 0, r = s.rendering, r === null)
          if (c) Mf(s, !1);
          else {
            if (Sl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = n.child; l !== null; ) {
                if (r = tr(l), r !== null) {
                  for (n.flags |= 128, Mf(s, !1), l = r.updateQueue, n.updateQueue = l, cr(n, l), n.subtreeFlags = 0, l = u, u = n.child; u !== null; )
                    tt(u, l), u = u.sibling;
                  return Se(
                    jt,
                    jt.current & 1 | 2
                  ), n.child;
                }
                l = l.sibling;
              }
            s.tail !== null && V() > Th && (n.flags |= 128, c = !0, Mf(s, !1), n.lanes = 4194304);
          }
        else {
          if (!c)
            if (l = tr(r), l !== null) {
              if (n.flags |= 128, c = !0, l = l.updateQueue, n.updateQueue = l, cr(n, l), Mf(s, !0), s.tail === null && s.tailMode === "hidden" && !r.alternate && !Ot)
                return He(n), null;
            } else
              2 * V() - s.renderingStartTime > Th && u !== 536870912 && (n.flags |= 128, c = !0, Mf(s, !1), n.lanes = 4194304);
          s.isBackwards ? (r.sibling = n.child, n.child = r) : (l = s.last, l !== null ? l.sibling = r : n.child = r, s.last = r);
        }
        return s.tail !== null ? (n = s.tail, s.rendering = n, s.tail = n.sibling, s.renderingStartTime = V(), n.sibling = null, l = jt.current, Se(jt, c ? l & 1 | 2 : l & 1), n) : (He(n), null);
      case 22:
      case 23:
        return gu(n), Tf(), c = n.memoizedState !== null, l !== null ? l.memoizedState !== null !== c && (n.flags |= 8192) : c && (n.flags |= 8192), c ? (u & 536870912) !== 0 && (n.flags & 128) === 0 && (He(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : He(n), u = n.updateQueue, u !== null && cr(n, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), c = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (c = n.memoizedState.cachePool.pool), c !== u && (n.flags |= 2048), l !== null && ae(Vu), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), n.memoizedState.cache !== u && (n.flags |= 2048), Gu(jl), He(n), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(m(156, n.tag));
  }
  function s1(l, n) {
    switch (wu(n), n.tag) {
      case 1:
        return l = n.flags, l & 65536 ? (n.flags = l & -65537 | 128, n) : null;
      case 3:
        return Gu(jl), At(), l = n.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (n.flags = l & -65537 | 128, n) : null;
      case 26:
      case 27:
      case 5:
        return fl(n), null;
      case 13:
        if (gu(n), l = n.memoizedState, l !== null && l.dehydrated !== null) {
          if (n.alternate === null)
            throw Error(m(340));
          yf();
        }
        return l = n.flags, l & 65536 ? (n.flags = l & -65537 | 128, n) : null;
      case 19:
        return ae(jt), null;
      case 4:
        return At(), null;
      case 10:
        return Gu(n.type), null;
      case 22:
      case 23:
        return gu(n), Tf(), l !== null && ae(Vu), l = n.flags, l & 65536 ? (n.flags = l & -65537 | 128, n) : null;
      case 24:
        return Gu(jl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function jm(l, n) {
    switch (wu(n), n.tag) {
      case 3:
        Gu(jl), At();
        break;
      case 26:
      case 27:
      case 5:
        fl(n);
        break;
      case 4:
        At();
        break;
      case 13:
        gu(n);
        break;
      case 19:
        ae(jt);
        break;
      case 10:
        Gu(n.type);
        break;
      case 22:
      case 23:
        gu(n), Tf(), l !== null && ae(Vu);
        break;
      case 24:
        Gu(jl);
    }
  }
  function or(l, n) {
    try {
      var u = n.updateQueue, c = u !== null ? u.lastEffect : null;
      if (c !== null) {
        var s = c.next;
        u = s;
        do {
          if ((u.tag & l) === l) {
            c = void 0;
            var r = u.create, y = u.inst;
            c = r(), y.destroy = c;
          }
          u = u.next;
        } while (u !== s);
      }
    } catch (g) {
      qt(n, n.return, g);
    }
  }
  function Rc(l, n, u) {
    try {
      var c = n.updateQueue, s = c !== null ? c.lastEffect : null;
      if (s !== null) {
        var r = s.next;
        c = r;
        do {
          if ((c.tag & l) === l) {
            var y = c.inst, g = y.destroy;
            if (g !== void 0) {
              y.destroy = void 0, s = n;
              var R = u, N = g;
              try {
                N();
              } catch ($) {
                qt(
                  s,
                  R,
                  $
                );
              }
            }
          }
          c = c.next;
        } while (c !== r);
      }
    } catch ($) {
      qt(n, n.return, $);
    }
  }
  function hh(l) {
    var n = l.updateQueue;
    if (n !== null) {
      var u = l.stateNode;
      try {
        Ls(n, u);
      } catch (c) {
        qt(l, l.return, c);
      }
    }
  }
  function Qm(l, n, u) {
    u.props = Ec(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (c) {
      qt(l, n, c);
    }
  }
  function xf(l, n) {
    try {
      var u = l.ref;
      if (u !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var c = l.stateNode;
            break;
          case 30:
            c = l.stateNode;
            break;
          default:
            c = l.stateNode;
        }
        typeof u == "function" ? l.refCleanup = u(c) : u.current = c;
      }
    } catch (s) {
      qt(l, n, s);
    }
  }
  function vu(l, n) {
    var u = l.ref, c = l.refCleanup;
    if (u !== null)
      if (typeof c == "function")
        try {
          c();
        } catch (s) {
          qt(l, n, s);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (s) {
          qt(l, n, s);
        }
      else u.current = null;
  }
  function _f(l) {
    var n = l.type, u = l.memoizedProps, c = l.stateNode;
    try {
      e: switch (n) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          u.autoFocus && c.focus();
          break e;
        case "img":
          u.src ? c.src = u.src : u.srcSet && (c.srcset = u.srcSet);
      }
    } catch (s) {
      qt(l, l.return, s);
    }
  }
  function Zm(l, n, u) {
    try {
      var c = l.stateNode;
      m1(c, l.type, u, n), c[Te] = n;
    } catch (s) {
      qt(l, l.return, s);
    }
  }
  function Sg(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Cc(l.type) || l.tag === 4;
  }
  function $n(l) {
    e: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || Sg(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Cc(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue e;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Do(l, n, u) {
    var c = l.tag;
    if (c === 5 || c === 6)
      l = l.stateNode, n ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(l, n) : (n = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, n.appendChild(l), u = u._reactRootContainer, u != null || n.onclick !== null || (n.onclick = Hh));
    else if (c !== 4 && (c === 27 && Cc(l.type) && (u = l.stateNode, n = null), l = l.child, l !== null))
      for (Do(l, n, u), l = l.sibling; l !== null; )
        Do(l, n, u), l = l.sibling;
  }
  function yh(l, n, u) {
    var c = l.tag;
    if (c === 5 || c === 6)
      l = l.stateNode, n ? u.insertBefore(l, n) : u.appendChild(l);
    else if (c !== 4 && (c === 27 && Cc(l.type) && (u = l.stateNode), l = l.child, l !== null))
      for (yh(l, n, u), l = l.sibling; l !== null; )
        yh(l, n, u), l = l.sibling;
  }
  function mh(l) {
    var n = l.stateNode, u = l.memoizedProps;
    try {
      for (var c = l.type, s = n.attributes; s.length; )
        n.removeAttributeNode(s[0]);
      qe(n, c, u), n[te] = l, n[Te] = u;
    } catch (r) {
      qt(l, l.return, r);
    }
  }
  var Fu = !1, vl = !1, ph = !1, gh = typeof WeakSet == "function" ? WeakSet : Set, Jl = null;
  function Jm(l, n) {
    if (l = l.containerInfo, Tr = Or, l = tm(l), _s(l)) {
      if ("selectionStart" in l)
        var u = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        e: {
          u = (u = l.ownerDocument) && u.defaultView || window;
          var c = u.getSelection && u.getSelection();
          if (c && c.rangeCount !== 0) {
            u = c.anchorNode;
            var s = c.anchorOffset, r = c.focusNode;
            c = c.focusOffset;
            try {
              u.nodeType, r.nodeType;
            } catch {
              u = null;
              break e;
            }
            var y = 0, g = -1, R = -1, N = 0, $ = 0, F = l, Y = null;
            t: for (; ; ) {
              for (var w; F !== u || s !== 0 && F.nodeType !== 3 || (g = y + s), F !== r || c !== 0 && F.nodeType !== 3 || (R = y + c), F.nodeType === 3 && (y += F.nodeValue.length), (w = F.firstChild) !== null; )
                Y = F, F = w;
              for (; ; ) {
                if (F === l) break t;
                if (Y === u && ++N === s && (g = y), Y === r && ++$ === c && (R = y), (w = F.nextSibling) !== null) break;
                F = Y, Y = F.parentNode;
              }
              F = w;
            }
            u = g === -1 || R === -1 ? null : { start: g, end: R };
          } else u = null;
        }
      u = u || { start: 0, end: 0 };
    } else u = null;
    for (Er = { focusedElem: l, selectionRange: u }, Or = !1, Jl = n; Jl !== null; )
      if (n = Jl, l = n.child, (n.subtreeFlags & 1024) !== 0 && l !== null)
        l.return = n, Jl = l;
      else
        for (; Jl !== null; ) {
          switch (n = Jl, r = n.alternate, l = n.flags, n.tag) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((l & 1024) !== 0 && r !== null) {
                l = void 0, u = n, s = r.memoizedProps, r = r.memoizedState, c = u.stateNode;
                try {
                  var De = Ec(
                    u.type,
                    s,
                    u.elementType === u.type
                  );
                  l = c.getSnapshotBeforeUpdate(
                    De,
                    r
                  ), c.__reactInternalSnapshotBeforeUpdate = l;
                } catch (ze) {
                  qt(
                    u,
                    u.return,
                    ze
                  );
                }
              }
              break;
            case 3:
              if ((l & 1024) !== 0) {
                if (l = n.stateNode.containerInfo, u = l.nodeType, u === 9)
                  Ar(l);
                else if (u === 1)
                  switch (l.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Ar(l);
                      break;
                    default:
                      l.textContent = "";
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
              if ((l & 1024) !== 0) throw Error(m(163));
          }
          if (l = n.sibling, l !== null) {
            l.return = n.return, Jl = l;
            break;
          }
          Jl = n.return;
        }
  }
  function Km(l, n, u) {
    var c = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        Pu(l, u), c & 4 && or(5, u);
        break;
      case 1:
        if (Pu(l, u), c & 4)
          if (l = u.stateNode, n === null)
            try {
              l.componentDidMount();
            } catch (y) {
              qt(u, u.return, y);
            }
          else {
            var s = Ec(
              u.type,
              n.memoizedProps
            );
            n = n.memoizedState;
            try {
              l.componentDidUpdate(
                s,
                n,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (y) {
              qt(
                u,
                u.return,
                y
              );
            }
          }
        c & 64 && hh(u), c & 512 && xf(u, u.return);
        break;
      case 3:
        if (Pu(l, u), c & 64 && (l = u.updateQueue, l !== null)) {
          if (n = null, u.child !== null)
            switch (u.child.tag) {
              case 27:
              case 5:
                n = u.child.stateNode;
                break;
              case 1:
                n = u.child.stateNode;
            }
          try {
            Ls(l, n);
          } catch (y) {
            qt(u, u.return, y);
          }
        }
        break;
      case 27:
        n === null && c & 4 && mh(u);
      case 26:
      case 5:
        Pu(l, u), n === null && c & 4 && _f(u), c & 512 && xf(u, u.return);
        break;
      case 12:
        Pu(l, u);
        break;
      case 13:
        Pu(l, u), c & 4 && vh(l, u), c & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = r1.bind(
          null,
          u
        ), b1(l, u))));
        break;
      case 22:
        if (c = u.memoizedState !== null || Fu, !c) {
          n = n !== null && n.memoizedState !== null || vl, s = Fu;
          var r = vl;
          Fu = c, (vl = n) && !r ? Dc(
            l,
            u,
            (u.subtreeFlags & 8772) !== 0
          ) : Pu(l, u), Fu = s, vl = r;
        }
        break;
      case 30:
        break;
      default:
        Pu(l, u);
    }
  }
  function km(l) {
    var n = l.alternate;
    n !== null && (l.alternate = null, km(n)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (n = l.stateNode, n !== null && Vt(n)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var nl = null, oa = !1;
  function Iu(l, n, u) {
    for (u = u.child; u !== null; )
      ut(l, n, u), u = u.sibling;
  }
  function ut(l, n, u) {
    if (it && typeof it.onCommitFiberUnmount == "function")
      try {
        it.onCommitFiberUnmount(Ca, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        vl || vu(u, n), Iu(
          l,
          n,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        vl || vu(u, n);
        var c = nl, s = oa;
        Cc(u.type) && (nl = u.stateNode, oa = !1), Iu(
          l,
          n,
          u
        ), an(u.stateNode), nl = c, oa = s;
        break;
      case 5:
        vl || vu(u, n);
      case 6:
        if (c = nl, s = oa, nl = null, Iu(
          l,
          n,
          u
        ), nl = c, oa = s, nl !== null)
          if (oa)
            try {
              (nl.nodeType === 9 ? nl.body : nl.nodeName === "HTML" ? nl.ownerDocument.body : nl).removeChild(u.stateNode);
            } catch (r) {
              qt(
                u,
                n,
                r
              );
            }
          else
            try {
              nl.removeChild(u.stateNode);
            } catch (r) {
              qt(
                u,
                n,
                r
              );
            }
        break;
      case 18:
        nl !== null && (oa ? (l = nl, Bh(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), ci(l)) : Bh(nl, u.stateNode));
        break;
      case 4:
        c = nl, s = oa, nl = u.stateNode.containerInfo, oa = !0, Iu(
          l,
          n,
          u
        ), nl = c, oa = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        vl || Rc(2, u, n), vl || Rc(4, u, n), Iu(
          l,
          n,
          u
        );
        break;
      case 1:
        vl || (vu(u, n), c = u.stateNode, typeof c.componentWillUnmount == "function" && Qm(
          u,
          n,
          c
        )), Iu(
          l,
          n,
          u
        );
        break;
      case 21:
        Iu(
          l,
          n,
          u
        );
        break;
      case 22:
        vl = (c = vl) || u.memoizedState !== null, Iu(
          l,
          n,
          u
        ), vl = c;
        break;
      default:
        Iu(
          l,
          n,
          u
        );
    }
  }
  function vh(l, n) {
    if (n.memoizedState === null && (l = n.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ci(l);
      } catch (u) {
        qt(n, n.return, u);
      }
  }
  function $m(l) {
    switch (l.tag) {
      case 13:
      case 19:
        var n = l.stateNode;
        return n === null && (n = l.stateNode = new gh()), n;
      case 22:
        return l = l.stateNode, n = l._retryCache, n === null && (n = l._retryCache = new gh()), n;
      default:
        throw Error(m(435, l.tag));
    }
  }
  function bh(l, n) {
    var u = $m(l);
    n.forEach(function(c) {
      var s = d1.bind(null, l, c);
      u.has(c) || (u.add(c), c.then(s, s));
    });
  }
  function Ya(l, n) {
    var u = n.deletions;
    if (u !== null)
      for (var c = 0; c < u.length; c++) {
        var s = u[c], r = l, y = n, g = y;
        e: for (; g !== null; ) {
          switch (g.tag) {
            case 27:
              if (Cc(g.type)) {
                nl = g.stateNode, oa = !1;
                break e;
              }
              break;
            case 5:
              nl = g.stateNode, oa = !1;
              break e;
            case 3:
            case 4:
              nl = g.stateNode.containerInfo, oa = !0;
              break e;
          }
          g = g.return;
        }
        if (nl === null) throw Error(m(160));
        ut(r, y, s), nl = null, oa = !1, r = s.alternate, r !== null && (r.return = null), s.return = null;
      }
    if (n.subtreeFlags & 13878)
      for (n = n.child; n !== null; )
        fr(n, l), n = n.sibling;
  }
  var qa = null;
  function fr(l, n) {
    var u = l.alternate, c = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Ya(n, l), Pl(l), c & 4 && (Rc(3, l, l.return), or(3, l), Rc(5, l, l.return));
        break;
      case 1:
        Ya(n, l), Pl(l), c & 512 && (vl || u === null || vu(u, u.return)), c & 64 && Fu && (l = l.updateQueue, l !== null && (c = l.callbacks, c !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? c : u.concat(c))));
        break;
      case 26:
        var s = qa;
        if (Ya(n, l), Pl(l), c & 512 && (vl || u === null || vu(u, u.return)), c & 4) {
          var r = u !== null ? u.memoizedState : null;
          if (c = l.memoizedState, u === null)
            if (c === null)
              if (l.stateNode === null) {
                e: {
                  c = l.type, u = l.memoizedProps, s = s.ownerDocument || s;
                  t: switch (c) {
                    case "title":
                      r = s.getElementsByTagName("title")[0], (!r || r[ue] || r[te] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = s.createElement(c), s.head.insertBefore(
                        r,
                        s.querySelector("head > title")
                      )), qe(r, c, u), r[te] = l, zt(r), c = r;
                      break e;
                    case "link":
                      var y = Ep(
                        "link",
                        "href",
                        s
                      ).get(c + (u.href || ""));
                      if (y) {
                        for (var g = 0; g < y.length; g++)
                          if (r = y[g], r.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && r.getAttribute("rel") === (u.rel == null ? null : u.rel) && r.getAttribute("title") === (u.title == null ? null : u.title) && r.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                            y.splice(g, 1);
                            break t;
                          }
                      }
                      r = s.createElement(c), qe(r, c, u), s.head.appendChild(r);
                      break;
                    case "meta":
                      if (y = Ep(
                        "meta",
                        "content",
                        s
                      ).get(c + (u.content || ""))) {
                        for (g = 0; g < y.length; g++)
                          if (r = y[g], r.getAttribute("content") === (u.content == null ? null : "" + u.content) && r.getAttribute("name") === (u.name == null ? null : u.name) && r.getAttribute("property") === (u.property == null ? null : u.property) && r.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && r.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                            y.splice(g, 1);
                            break t;
                          }
                      }
                      r = s.createElement(c), qe(r, c, u), s.head.appendChild(r);
                      break;
                    default:
                      throw Error(m(468, c));
                  }
                  r[te] = l, zt(r), c = r;
                }
                l.stateNode = c;
              } else
                Ap(
                  s,
                  l.type,
                  l.stateNode
                );
            else
              l.stateNode = qg(
                s,
                c,
                l.memoizedProps
              );
          else
            r !== c ? (r === null ? u.stateNode !== null && (u = u.stateNode, u.parentNode.removeChild(u)) : r.count--, c === null ? Ap(
              s,
              l.type,
              l.stateNode
            ) : qg(
              s,
              c,
              l.memoizedProps
            )) : c === null && l.stateNode !== null && Zm(
              l,
              l.memoizedProps,
              u.memoizedProps
            );
        }
        break;
      case 27:
        Ya(n, l), Pl(l), c & 512 && (vl || u === null || vu(u, u.return)), u !== null && c & 4 && Zm(
          l,
          l.memoizedProps,
          u.memoizedProps
        );
        break;
      case 5:
        if (Ya(n, l), Pl(l), c & 512 && (vl || u === null || vu(u, u.return)), l.flags & 32) {
          s = l.stateNode;
          try {
            ef(s, "");
          } catch (w) {
            qt(l, l.return, w);
          }
        }
        c & 4 && l.stateNode != null && (s = l.memoizedProps, Zm(
          l,
          s,
          u !== null ? u.memoizedProps : s
        )), c & 1024 && (ph = !0);
        break;
      case 6:
        if (Ya(n, l), Pl(l), c & 4) {
          if (l.stateNode === null)
            throw Error(m(162));
          c = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = c;
          } catch (w) {
            qt(l, l.return, w);
          }
        }
        break;
      case 3:
        if (Yc = null, s = qa, qa = Yh(n.containerInfo), Ya(n, l), qa = s, Pl(l), c & 4 && u !== null && u.memoizedState.isDehydrated)
          try {
            ci(n.containerInfo);
          } catch (w) {
            qt(l, l.return, w);
          }
        ph && (ph = !1, Wm(l));
        break;
      case 4:
        c = qa, qa = Yh(
          l.stateNode.containerInfo
        ), Ya(n, l), Pl(l), qa = c;
        break;
      case 12:
        Ya(n, l), Pl(l);
        break;
      case 13:
        Ya(n, l), Pl(l), l.child.flags & 8192 && l.memoizedState !== null != (u !== null && u.memoizedState !== null) && (np = V()), c & 4 && (c = l.updateQueue, c !== null && (l.updateQueue = null, bh(l, c)));
        break;
      case 22:
        s = l.memoizedState !== null;
        var R = u !== null && u.memoizedState !== null, N = Fu, $ = vl;
        if (Fu = N || s, vl = $ || R, Ya(n, l), vl = $, Fu = N, Pl(l), c & 8192)
          e: for (n = l.stateNode, n._visibility = s ? n._visibility & -2 : n._visibility | 1, s && (u === null || R || Fu || vl || ul(l)), u = null, n = l; ; ) {
            if (n.tag === 5 || n.tag === 26) {
              if (u === null) {
                R = u = n;
                try {
                  if (r = R.stateNode, s)
                    y = r.style, typeof y.setProperty == "function" ? y.setProperty("display", "none", "important") : y.display = "none";
                  else {
                    g = R.stateNode;
                    var F = R.memoizedProps.style, Y = F != null && F.hasOwnProperty("display") ? F.display : null;
                    g.style.display = Y == null || typeof Y == "boolean" ? "" : ("" + Y).trim();
                  }
                } catch (w) {
                  qt(R, R.return, w);
                }
              }
            } else if (n.tag === 6) {
              if (u === null) {
                R = n;
                try {
                  R.stateNode.nodeValue = s ? "" : R.memoizedProps;
                } catch (w) {
                  qt(R, R.return, w);
                }
              }
            } else if ((n.tag !== 22 && n.tag !== 23 || n.memoizedState === null || n === l) && n.child !== null) {
              n.child.return = n, n = n.child;
              continue;
            }
            if (n === l) break e;
            for (; n.sibling === null; ) {
              if (n.return === null || n.return === l) break e;
              u === n && (u = null), n = n.return;
            }
            u === n && (u = null), n.sibling.return = n.return, n = n.sibling;
          }
        c & 4 && (c = l.updateQueue, c !== null && (u = c.retryQueue, u !== null && (c.retryQueue = null, bh(l, u))));
        break;
      case 19:
        Ya(n, l), Pl(l), c & 4 && (c = l.updateQueue, c !== null && (l.updateQueue = null, bh(l, c)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Ya(n, l), Pl(l);
    }
  }
  function Pl(l) {
    var n = l.flags;
    if (n & 2) {
      try {
        for (var u, c = l.return; c !== null; ) {
          if (Sg(c)) {
            u = c;
            break;
          }
          c = c.return;
        }
        if (u == null) throw Error(m(160));
        switch (u.tag) {
          case 27:
            var s = u.stateNode, r = $n(l);
            yh(l, r, s);
            break;
          case 5:
            var y = u.stateNode;
            u.flags & 32 && (ef(y, ""), u.flags &= -33);
            var g = $n(l);
            yh(l, g, y);
            break;
          case 3:
          case 4:
            var R = u.stateNode.containerInfo, N = $n(l);
            Do(
              l,
              N,
              R
            );
            break;
          default:
            throw Error(m(161));
        }
      } catch ($) {
        qt(l, l.return, $);
      }
      l.flags &= -3;
    }
    n & 4096 && (l.flags &= -4097);
  }
  function Wm(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var n = l;
        Wm(n), n.tag === 5 && n.flags & 1024 && n.stateNode.reset(), l = l.sibling;
      }
  }
  function Pu(l, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; )
        Km(l, n.alternate, n), n = n.sibling;
  }
  function ul(l) {
    for (l = l.child; l !== null; ) {
      var n = l;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Rc(4, n, n.return), ul(n);
          break;
        case 1:
          vu(n, n.return);
          var u = n.stateNode;
          typeof u.componentWillUnmount == "function" && Qm(
            n,
            n.return,
            u
          ), ul(n);
          break;
        case 27:
          an(n.stateNode);
        case 26:
        case 5:
          vu(n, n.return), ul(n);
          break;
        case 22:
          n.memoizedState === null && ul(n);
          break;
        case 30:
          ul(n);
          break;
        default:
          ul(n);
      }
      l = l.sibling;
    }
  }
  function Dc(l, n, u) {
    for (u = u && (n.subtreeFlags & 8772) !== 0, n = n.child; n !== null; ) {
      var c = n.alternate, s = l, r = n, y = r.flags;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          Dc(
            s,
            r,
            u
          ), or(4, r);
          break;
        case 1:
          if (Dc(
            s,
            r,
            u
          ), c = r, s = c.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (N) {
              qt(c, c.return, N);
            }
          if (c = r, s = c.updateQueue, s !== null) {
            var g = c.stateNode;
            try {
              var R = s.shared.hiddenCallbacks;
              if (R !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < R.length; s++)
                  Bd(R[s], g);
            } catch (N) {
              qt(c, c.return, N);
            }
          }
          u && y & 64 && hh(r), xf(r, r.return);
          break;
        case 27:
          mh(r);
        case 26:
        case 5:
          Dc(
            s,
            r,
            u
          ), u && c === null && y & 4 && _f(r), xf(r, r.return);
          break;
        case 12:
          Dc(
            s,
            r,
            u
          );
          break;
        case 13:
          Dc(
            s,
            r,
            u
          ), u && y & 4 && vh(s, r);
          break;
        case 22:
          r.memoizedState === null && Dc(
            s,
            r,
            u
          ), xf(r, r.return);
          break;
        case 30:
          break;
        default:
          Dc(
            s,
            r,
            u
          );
      }
      n = n.sibling;
    }
  }
  function Wn(l, n) {
    var u = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), l = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (l = n.memoizedState.cachePool.pool), l !== u && (l != null && l.refCount++, u != null && Xu(u));
  }
  function Sh(l, n) {
    l = null, n.alternate !== null && (l = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== l && (n.refCount++, l != null && Xu(l));
  }
  function fa(l, n, u, c) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; )
        Fm(
          l,
          n,
          u,
          c
        ), n = n.sibling;
  }
  function Fm(l, n, u, c) {
    var s = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        fa(
          l,
          n,
          u,
          c
        ), s & 2048 && or(9, n);
        break;
      case 1:
        fa(
          l,
          n,
          u,
          c
        );
        break;
      case 3:
        fa(
          l,
          n,
          u,
          c
        ), s & 2048 && (l = null, n.alternate !== null && (l = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== l && (n.refCount++, l != null && Xu(l)));
        break;
      case 12:
        if (s & 2048) {
          fa(
            l,
            n,
            u,
            c
          ), l = n.stateNode;
          try {
            var r = n.memoizedProps, y = r.id, g = r.onPostCommit;
            typeof g == "function" && g(
              y,
              n.alternate === null ? "mount" : "update",
              l.passiveEffectDuration,
              -0
            );
          } catch (R) {
            qt(n, n.return, R);
          }
        } else
          fa(
            l,
            n,
            u,
            c
          );
        break;
      case 13:
        fa(
          l,
          n,
          u,
          c
        );
        break;
      case 23:
        break;
      case 22:
        r = n.stateNode, y = n.alternate, n.memoizedState !== null ? r._visibility & 2 ? fa(
          l,
          n,
          u,
          c
        ) : xt(l, n) : r._visibility & 2 ? fa(
          l,
          n,
          u,
          c
        ) : (r._visibility |= 2, Gi(
          l,
          n,
          u,
          c,
          (n.subtreeFlags & 10256) !== 0
        )), s & 2048 && Wn(y, n);
        break;
      case 24:
        fa(
          l,
          n,
          u,
          c
        ), s & 2048 && Sh(n.alternate, n);
        break;
      default:
        fa(
          l,
          n,
          u,
          c
        );
    }
  }
  function Gi(l, n, u, c, s) {
    for (s = s && (n.subtreeFlags & 10256) !== 0, n = n.child; n !== null; ) {
      var r = l, y = n, g = u, R = c, N = y.flags;
      switch (y.tag) {
        case 0:
        case 11:
        case 15:
          Gi(
            r,
            y,
            g,
            R,
            s
          ), or(8, y);
          break;
        case 23:
          break;
        case 22:
          var $ = y.stateNode;
          y.memoizedState !== null ? $._visibility & 2 ? Gi(
            r,
            y,
            g,
            R,
            s
          ) : xt(
            r,
            y
          ) : ($._visibility |= 2, Gi(
            r,
            y,
            g,
            R,
            s
          )), s && N & 2048 && Wn(
            y.alternate,
            y
          );
          break;
        case 24:
          Gi(
            r,
            y,
            g,
            R,
            s
          ), s && N & 2048 && Sh(y.alternate, y);
          break;
        default:
          Gi(
            r,
            y,
            g,
            R,
            s
          );
      }
      n = n.sibling;
    }
  }
  function xt(l, n) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) {
        var u = l, c = n, s = c.flags;
        switch (c.tag) {
          case 22:
            xt(u, c), s & 2048 && Wn(
              c.alternate,
              c
            );
            break;
          case 24:
            xt(u, c), s & 2048 && Sh(c.alternate, c);
            break;
          default:
            xt(u, c);
        }
        n = n.sibling;
      }
  }
  var zo = 8192;
  function bl(l) {
    if (l.subtreeFlags & zo)
      for (l = l.child; l !== null; )
        Tg(l), l = l.sibling;
  }
  function Tg(l) {
    switch (l.tag) {
      case 26:
        bl(l), l.flags & zo && l.memoizedState !== null && Xg(
          qa,
          l.memoizedState,
          l.memoizedProps
        );
        break;
      case 5:
        bl(l);
        break;
      case 3:
      case 4:
        var n = qa;
        qa = Yh(l.stateNode.containerInfo), bl(l), qa = n;
        break;
      case 22:
        l.memoizedState === null && (n = l.alternate, n !== null && n.memoizedState !== null ? (n = zo, zo = 16777216, bl(l), zo = n) : bl(l));
        break;
      default:
        bl(l);
    }
  }
  function Im(l) {
    var n = l.alternate;
    if (n !== null && (l = n.child, l !== null)) {
      n.child = null;
      do
        n = l.sibling, l.sibling = null, l = n;
      while (l !== null);
    }
  }
  function Oo(l) {
    var n = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (n !== null)
        for (var u = 0; u < n.length; u++) {
          var c = n[u];
          Jl = c, ep(
            c,
            l
          );
        }
      Im(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Pm(l), l = l.sibling;
  }
  function Pm(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Oo(l), l.flags & 2048 && Rc(9, l, l.return);
        break;
      case 3:
        Oo(l);
        break;
      case 12:
        Oo(l);
        break;
      case 22:
        var n = l.stateNode;
        l.memoizedState !== null && n._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (n._visibility &= -3, wa(l)) : Oo(l);
        break;
      default:
        Oo(l);
    }
  }
  function wa(l) {
    var n = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (n !== null)
        for (var u = 0; u < n.length; u++) {
          var c = n[u];
          Jl = c, ep(
            c,
            l
          );
        }
      Im(l);
    }
    for (l = l.child; l !== null; ) {
      switch (n = l, n.tag) {
        case 0:
        case 11:
        case 15:
          Rc(8, n, n.return), wa(n);
          break;
        case 22:
          u = n.stateNode, u._visibility & 2 && (u._visibility &= -3, wa(n));
          break;
        default:
          wa(n);
      }
      l = l.sibling;
    }
  }
  function ep(l, n) {
    for (; Jl !== null; ) {
      var u = Jl;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Rc(8, u, n);
          break;
        case 23:
        case 22:
          if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
            var c = u.memoizedState.cachePool.pool;
            c != null && c.refCount++;
          }
          break;
        case 24:
          Xu(u.memoizedState.cache);
      }
      if (c = u.child, c !== null) c.return = u, Jl = c;
      else
        e: for (u = l; Jl !== null; ) {
          c = Jl;
          var s = c.sibling, r = c.return;
          if (km(c), c === u) {
            Jl = null;
            break e;
          }
          if (s !== null) {
            s.return = r, Jl = s;
            break e;
          }
          Jl = r;
        }
    }
  }
  var tp = {
    getCacheForType: function(l) {
      var n = Wl(jl), u = n.data.get(l);
      return u === void 0 && (u = l(), n.data.set(l, u)), u;
    }
  }, Eg = typeof WeakMap == "function" ? WeakMap : Map, Nt = 0, kt = null, ct = null, ot = 0, Bt = 0, en = null, ei = !1, Uf = !1, lp = !1, Xi = 0, Sl = 0, Vi = 0, Mo = 0, ti = 0, Fn = 0, Cf = 0, Hf = null, tn = null, ap = !1, np = 0, Th = 1 / 0, Nf = null, zc = null, sa = 0, li = null, Bf = null, ra = 0, Eh = 0, Ah = null, up = null, Yf = 0, ip = null;
  function Tn() {
    if ((Nt & 2) !== 0 && ot !== 0)
      return ot & -ot;
    if (M.T !== null) {
      var l = Jn;
      return l !== 0 ? l : Co();
    }
    return Ve();
  }
  function cp() {
    Fn === 0 && (Fn = (ot & 536870912) === 0 || Ot ? Xe() : 536870912);
    var l = Sn.current;
    return l !== null && (l.flags |= 32), Fn;
  }
  function En(l, n, u) {
    (l === kt && (Bt === 2 || Bt === 9) || l.cancelPendingCommit !== null) && (ai(l, 0), Li(
      l,
      ot,
      Fn,
      !1
    )), Ll(l, u), ((Nt & 2) === 0 || l !== kt) && (l === kt && ((Nt & 2) === 0 && (Mo |= u), Sl === 4 && Li(
      l,
      ot,
      Fn,
      !1
    )), ln(l));
  }
  function qf(l, n, u) {
    if ((Nt & 6) !== 0) throw Error(m(327));
    var c = !u && (n & 124) === 0 && (n & l.expiredLanes) === 0 || Vl(l, n), s = c ? fp(l, n) : Rh(l, n, !0), r = c;
    do {
      if (s === 0) {
        Uf && !c && Li(l, n, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, r && !Ag(u)) {
          s = Rh(l, n, !1), r = !1;
          continue;
        }
        if (s === 2) {
          if (r = n, l.errorRecoveryDisabledLanes & r)
            var y = 0;
          else
            y = l.pendingLanes & -536870913, y = y !== 0 ? y : y & 536870912 ? 536870912 : 0;
          if (y !== 0) {
            n = y;
            e: {
              var g = l;
              s = Hf;
              var R = g.current.memoizedState.isDehydrated;
              if (R && (ai(g, y).flags |= 256), y = Rh(
                g,
                y,
                !1
              ), y !== 2) {
                if (lp && !R) {
                  g.errorRecoveryDisabledLanes |= r, Mo |= r, s = 4;
                  break e;
                }
                r = tn, tn = s, r !== null && (tn === null ? tn = r : tn.push.apply(
                  tn,
                  r
                ));
              }
              s = y;
            }
            if (r = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          ai(l, 0), Li(l, n, 0, !0);
          break;
        }
        e: {
          switch (c = l, r = s, r) {
            case 0:
            case 1:
              throw Error(m(345));
            case 4:
              if ((n & 4194048) !== n) break;
            case 6:
              Li(
                c,
                n,
                Fn,
                !ei
              );
              break e;
            case 2:
              tn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(m(329));
          }
          if ((n & 62914560) === n && (s = np + 300 - V(), 10 < s)) {
            if (Li(
              c,
              n,
              Fn,
              !ei
            ), Ha(c, 0, !0) !== 0) break e;
            c.timeoutHandle = Nh(
              sr.bind(
                null,
                c,
                u,
                tn,
                Nf,
                ap,
                n,
                Fn,
                Mo,
                Cf,
                ei,
                r,
                2,
                -0,
                0
              ),
              s
            );
            break e;
          }
          sr(
            c,
            u,
            tn,
            Nf,
            ap,
            n,
            Fn,
            Mo,
            Cf,
            ei,
            r,
            0,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ln(l);
  }
  function sr(l, n, u, c, s, r, y, g, R, N, $, F, Y, w) {
    if (l.timeoutHandle = -1, F = n.subtreeFlags, (F & 8192 || (F & 16785408) === 16785408) && ($f = { stylesheets: null, count: 0, unsuspend: Gg }, Tg(n), F = Dp(), F !== null)) {
      l.cancelPendingCommit = F(
        zg.bind(
          null,
          l,
          n,
          r,
          u,
          c,
          s,
          y,
          g,
          R,
          $,
          1,
          Y,
          w
        )
      ), Li(l, r, y, !N);
      return;
    }
    zg(
      l,
      n,
      r,
      u,
      c,
      s,
      y,
      g,
      R
    );
  }
  function Ag(l) {
    for (var n = l; ; ) {
      var u = n.tag;
      if ((u === 0 || u === 11 || u === 15) && n.flags & 16384 && (u = n.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var c = 0; c < u.length; c++) {
          var s = u[c], r = s.getSnapshot;
          s = s.value;
          try {
            if (!ca(r(), s)) return !1;
          } catch {
            return !1;
          }
        }
      if (u = n.child, n.subtreeFlags & 16384 && u !== null)
        u.return = n, n = u;
      else {
        if (n === l) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === l) return !0;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
    }
    return !0;
  }
  function Li(l, n, u, c) {
    n &= ~ti, n &= ~Mo, l.suspendedLanes |= n, l.pingedLanes &= ~n, c && (l.warmLanes |= n), c = l.expirationTimes;
    for (var s = n; 0 < s; ) {
      var r = 31 - Kt(s), y = 1 << r;
      c[r] = -1, s &= ~y;
    }
    u !== 0 && hn(l, u, n);
  }
  function xo() {
    return (Nt & 6) === 0 ? (yr(0), !1) : !0;
  }
  function Oc() {
    if (ct !== null) {
      if (Bt === 0)
        var l = ct.return;
      else
        l = ct, yu = Ci = null, Gd(l), bo = null, Rf = 0, l = ct;
      for (; l !== null; )
        jm(l.alternate, l), l = l.return;
      ct = null;
    }
  }
  function ai(l, n) {
    var u = l.timeoutHandle;
    u !== -1 && (l.timeoutHandle = -1, p1(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), Oc(), kt = l, ct = u = du(l.current, null), ot = n, Bt = 0, en = null, ei = !1, Uf = Vl(l, n), lp = !1, Cf = Fn = ti = Mo = Vi = Sl = 0, tn = Hf = null, ap = !1, (n & 8) !== 0 && (n |= n & 32);
    var c = l.entangledLanes;
    if (c !== 0)
      for (l = l.entanglements, c &= n; 0 < c; ) {
        var s = 31 - Kt(c), r = 1 << s;
        n |= l[s], c &= ~r;
      }
    return Xi = n, ru(), u;
  }
  function op(l, n) {
    Ze = null, M.H = eh, n === gc || n === Xs ? (n = dm(), Bt = 3) : n === _d ? (n = dm(), Bt = 4) : Bt = n === gl ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, en = n, ct === null && (Sl = 1, nr(
      l,
      gn(n, l.current)
    ));
  }
  function Rg() {
    var l = M.H;
    return M.H = eh, l === null ? eh : l;
  }
  function _o() {
    var l = M.A;
    return M.A = tp, l;
  }
  function Uo() {
    Sl = 4, ei || (ot & 4194048) !== ot && Sn.current !== null || (Uf = !0), (Vi & 134217727) === 0 && (Mo & 134217727) === 0 || kt === null || Li(
      kt,
      ot,
      Fn,
      !1
    );
  }
  function Rh(l, n, u) {
    var c = Nt;
    Nt |= 2;
    var s = Rg(), r = _o();
    (kt !== l || ot !== n) && (Nf = null, ai(l, n)), n = !1;
    var y = Sl;
    e: do
      try {
        if (Bt !== 0 && ct !== null) {
          var g = ct, R = en;
          switch (Bt) {
            case 8:
              Oc(), y = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Sn.current === null && (n = !0);
              var N = Bt;
              if (Bt = 0, en = null, wf(l, g, R, N), u && Uf) {
                y = 0;
                break e;
              }
              break;
            default:
              N = Bt, Bt = 0, en = null, wf(l, g, R, N);
          }
        }
        Dh(), y = Sl;
        break;
      } catch ($) {
        op(l, $);
      }
    while (!0);
    return n && l.shellSuspendCounter++, yu = Ci = null, Nt = c, M.H = s, M.A = r, ct === null && (kt = null, ot = 0, ru()), y;
  }
  function Dh() {
    for (; ct !== null; ) rp(ct);
  }
  function fp(l, n) {
    var u = Nt;
    Nt |= 2;
    var c = Rg(), s = _o();
    kt !== l || ot !== n ? (Nf = null, Th = V() + 500, ai(l, n)) : Uf = Vl(
      l,
      n
    );
    e: do
      try {
        if (Bt !== 0 && ct !== null) {
          n = ct;
          var r = en;
          t: switch (Bt) {
            case 1:
              Bt = 0, en = null, wf(l, n, r, 1);
              break;
            case 2:
            case 9:
              if (Cd(r)) {
                Bt = 0, en = null, dp(n);
                break;
              }
              n = function() {
                Bt !== 2 && Bt !== 9 || kt !== l || (Bt = 7), ln(l);
              }, r.then(n, n);
              break e;
            case 3:
              Bt = 7;
              break e;
            case 4:
              Bt = 5;
              break e;
            case 7:
              Cd(r) ? (Bt = 0, en = null, dp(n)) : (Bt = 0, en = null, wf(l, n, r, 7));
              break;
            case 5:
              var y = null;
              switch (ct.tag) {
                case 26:
                  y = ct.memoizedState;
                case 5:
                case 27:
                  var g = ct;
                  if (!y || Rp(y)) {
                    Bt = 0, en = null;
                    var R = g.sibling;
                    if (R !== null) ct = R;
                    else {
                      var N = g.return;
                      N !== null ? (ct = N, rr(N)) : ct = null;
                    }
                    break t;
                  }
              }
              Bt = 0, en = null, wf(l, n, r, 5);
              break;
            case 6:
              Bt = 0, en = null, wf(l, n, r, 6);
              break;
            case 8:
              Oc(), Sl = 6;
              break e;
            default:
              throw Error(m(462));
          }
        }
        sp();
        break;
      } catch ($) {
        op(l, $);
      }
    while (!0);
    return yu = Ci = null, M.H = c, M.A = s, Nt = u, ct !== null ? 0 : (kt = null, ot = 0, ru(), Sl);
  }
  function sp() {
    for (; ct !== null && !ba(); )
      rp(ct);
  }
  function rp(l) {
    var n = bg(l.alternate, l, Xi);
    l.memoizedProps = l.pendingProps, n === null ? rr(l) : ct = n;
  }
  function dp(l) {
    var n = l, u = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = wm(
          u,
          n,
          n.pendingProps,
          n.type,
          void 0,
          ot
        );
        break;
      case 11:
        n = wm(
          u,
          n,
          n.pendingProps,
          n.type.render,
          n.ref,
          ot
        );
        break;
      case 5:
        Gd(n);
      default:
        jm(u, n), n = ct = tt(n, Xi), n = bg(u, n, Xi);
    }
    l.memoizedProps = l.pendingProps, n === null ? rr(l) : ct = n;
  }
  function wf(l, n, u, c) {
    yu = Ci = null, Gd(n), bo = null, Rf = 0;
    var s = n.return;
    try {
      if (pg(
        l,
        s,
        n,
        u,
        ot
      )) {
        Sl = 1, nr(
          l,
          gn(u, l.current)
        ), ct = null;
        return;
      }
    } catch (r) {
      if (s !== null) throw ct = s, r;
      Sl = 1, nr(
        l,
        gn(u, l.current)
      ), ct = null;
      return;
    }
    n.flags & 32768 ? (Ot || c === 1 ? l = !0 : Uf || (ot & 536870912) !== 0 ? l = !1 : (ei = l = !0, (c === 2 || c === 9 || c === 3 || c === 6) && (c = Sn.current, c !== null && c.tag === 13 && (c.flags |= 16384))), Dg(n, l)) : rr(n);
  }
  function rr(l) {
    var n = l;
    do {
      if ((n.flags & 32768) !== 0) {
        Dg(
          n,
          ei
        );
        return;
      }
      l = n.return;
      var u = Lm(
        n.alternate,
        n,
        Xi
      );
      if (u !== null) {
        ct = u;
        return;
      }
      if (n = n.sibling, n !== null) {
        ct = n;
        return;
      }
      ct = n = l;
    } while (n !== null);
    Sl === 0 && (Sl = 5);
  }
  function Dg(l, n) {
    do {
      var u = s1(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, ct = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !n && (l = l.sibling, l !== null)) {
        ct = l;
        return;
      }
      ct = l = u;
    } while (l !== null);
    Sl = 6, ct = null;
  }
  function zg(l, n, u, c, s, r, y, g, R) {
    l.cancelPendingCommit = null;
    do
      Oh();
    while (sa !== 0);
    if ((Nt & 6) !== 0) throw Error(m(327));
    if (n !== null) {
      if (n === l.current) throw Error(m(177));
      if (r = n.lanes | n.childLanes, r |= Yu, Qa(
        l,
        u,
        r,
        y,
        g,
        R
      ), l === kt && (ct = kt = null, ot = 0), Bf = n, li = l, ra = u, Eh = r, Ah = s, up = c, (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, h1(Xt, function() {
        return hp(), null;
      })) : (l.callbackNode = null, l.callbackPriority = 0), c = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || c) {
        c = M.T, M.T = null, s = j.p, j.p = 2, y = Nt, Nt |= 4;
        try {
          Jm(l, n, u);
        } finally {
          Nt = y, j.p = s, M.T = c;
        }
      }
      sa = 1, Og(), dr(), zh();
    }
  }
  function Og() {
    if (sa === 1) {
      sa = 0;
      var l = li, n = Bf, u = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || u) {
        u = M.T, M.T = null;
        var c = j.p;
        j.p = 2;
        var s = Nt;
        Nt |= 4;
        try {
          fr(n, l);
          var r = Er, y = tm(l.containerInfo), g = r.focusedElem, R = r.selectionRange;
          if (y !== g && g && g.ownerDocument && xs(
            g.ownerDocument.documentElement,
            g
          )) {
            if (R !== null && _s(g)) {
              var N = R.start, $ = R.end;
              if ($ === void 0 && ($ = N), "selectionStart" in g)
                g.selectionStart = N, g.selectionEnd = Math.min(
                  $,
                  g.value.length
                );
              else {
                var F = g.ownerDocument || document, Y = F && F.defaultView || window;
                if (Y.getSelection) {
                  var w = Y.getSelection(), De = g.textContent.length, ze = Math.min(R.start, De), _t = R.end === void 0 ? ze : Math.min(R.end, De);
                  !w.extend && ze > _t && (y = _t, _t = ze, ze = y);
                  var U = el(
                    g,
                    ze
                  ), _ = el(
                    g,
                    _t
                  );
                  if (U && _ && (w.rangeCount !== 1 || w.anchorNode !== U.node || w.anchorOffset !== U.offset || w.focusNode !== _.node || w.focusOffset !== _.offset)) {
                    var H = F.createRange();
                    H.setStart(U.node, U.offset), w.removeAllRanges(), ze > _t ? (w.addRange(H), w.extend(_.node, _.offset)) : (H.setEnd(_.node, _.offset), w.addRange(H));
                  }
                }
              }
            }
            for (F = [], w = g; w = w.parentNode; )
              w.nodeType === 1 && F.push({
                element: w,
                left: w.scrollLeft,
                top: w.scrollTop
              });
            for (typeof g.focus == "function" && g.focus(), g = 0; g < F.length; g++) {
              var W = F[g];
              W.element.scrollLeft = W.left, W.element.scrollTop = W.top;
            }
          }
          Or = !!Tr, Er = Tr = null;
        } finally {
          Nt = s, j.p = c, M.T = u;
        }
      }
      l.current = n, sa = 2;
    }
  }
  function dr() {
    if (sa === 2) {
      sa = 0;
      var l = li, n = Bf, u = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || u) {
        u = M.T, M.T = null;
        var c = j.p;
        j.p = 2;
        var s = Nt;
        Nt |= 4;
        try {
          Km(l, n.alternate, n);
        } finally {
          Nt = s, j.p = c, M.T = u;
        }
      }
      sa = 3;
    }
  }
  function zh() {
    if (sa === 4 || sa === 3) {
      sa = 0, Rl();
      var l = li, n = Bf, u = ra, c = up;
      (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? sa = 5 : (sa = 0, Bf = li = null, Mg(l, l.pendingLanes));
      var s = l.pendingLanes;
      if (s === 0 && (zc = null), Mu(u), n = n.stateNode, it && typeof it.onCommitFiberRoot == "function")
        try {
          it.onCommitFiberRoot(
            Ca,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (c !== null) {
        n = M.T, s = j.p, j.p = 2, M.T = null;
        try {
          for (var r = l.onRecoverableError, y = 0; y < c.length; y++) {
            var g = c[y];
            r(g.value, {
              componentStack: g.stack
            });
          }
        } finally {
          M.T = n, j.p = s;
        }
      }
      (ra & 3) !== 0 && Oh(), ln(l), s = l.pendingLanes, (u & 4194090) !== 0 && (s & 42) !== 0 ? l === ip ? Yf++ : (Yf = 0, ip = l) : Yf = 0, yr(0);
    }
  }
  function Mg(l, n) {
    (l.pooledCacheLanes &= n) === 0 && (n = l.pooledCache, n != null && (l.pooledCache = null, Xu(n)));
  }
  function Oh(l) {
    return Og(), dr(), zh(), hp();
  }
  function hp() {
    if (sa !== 5) return !1;
    var l = li, n = Eh;
    Eh = 0;
    var u = Mu(ra), c = M.T, s = j.p;
    try {
      j.p = 32 > u ? 32 : u, M.T = null, u = Ah, Ah = null;
      var r = li, y = ra;
      if (sa = 0, Bf = li = null, ra = 0, (Nt & 6) !== 0) throw Error(m(331));
      var g = Nt;
      if (Nt |= 4, Pm(r.current), Fm(
        r,
        r.current,
        y,
        u
      ), Nt = g, yr(0, !1), it && typeof it.onPostCommitFiberRoot == "function")
        try {
          it.onPostCommitFiberRoot(Ca, r);
        } catch {
        }
      return !0;
    } finally {
      j.p = s, M.T = c, Mg(l, n);
    }
  }
  function yp(l, n, u) {
    n = gn(u, n), n = Ym(l.stateNode, n, 2), l = ju(l, n, 2), l !== null && (Ll(l, 2), ln(l));
  }
  function qt(l, n, u) {
    if (l.tag === 3)
      yp(l, l, u);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          yp(
            n,
            l,
            u
          );
          break;
        } else if (n.tag === 1) {
          var c = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof c.componentDidCatch == "function" && (zc === null || !zc.has(c))) {
            l = gn(u, l), u = qm(2), c = ju(n, u, 2), c !== null && (Pa(
              u,
              c,
              n,
              l
            ), Ll(c, 2), ln(c));
            break;
          }
        }
        n = n.return;
      }
  }
  function Mh(l, n, u) {
    var c = l.pingCache;
    if (c === null) {
      c = l.pingCache = new Eg();
      var s = /* @__PURE__ */ new Set();
      c.set(n, s);
    } else
      s = c.get(n), s === void 0 && (s = /* @__PURE__ */ new Set(), c.set(n, s));
    s.has(u) || (lp = !0, s.add(u), l = mp.bind(null, l, n, u), n.then(l, l));
  }
  function mp(l, n, u) {
    var c = l.pingCache;
    c !== null && c.delete(n), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, kt === l && (ot & u) === u && (Sl === 4 || Sl === 3 && (ot & 62914560) === ot && 300 > V() - np ? (Nt & 2) === 0 && ai(l, 0) : ti |= u, Cf === ot && (Cf = 0)), ln(l);
  }
  function pp(l, n) {
    n === 0 && (n = Na()), l = qu(l, n), l !== null && (Ll(l, n), ln(l));
  }
  function r1(l) {
    var n = l.memoizedState, u = 0;
    n !== null && (u = n.retryLane), pp(l, u);
  }
  function d1(l, n) {
    var u = 0;
    switch (l.tag) {
      case 13:
        var c = l.stateNode, s = l.memoizedState;
        s !== null && (u = s.retryLane);
        break;
      case 19:
        c = l.stateNode;
        break;
      case 22:
        c = l.stateNode._retryCache;
        break;
      default:
        throw Error(m(314));
    }
    c !== null && c.delete(n), pp(l, u);
  }
  function h1(l, n) {
    return $e(l, n);
  }
  var xh = null, Mc = null, hr = !1, Gf = !1, _h = !1, xc = 0;
  function ln(l) {
    l !== Mc && l.next === null && (Mc === null ? xh = Mc = l : Mc = Mc.next = l), Gf = !0, hr || (hr = !0, Ug());
  }
  function yr(l, n) {
    if (!_h && Gf) {
      _h = !0;
      do
        for (var u = !1, c = xh; c !== null; ) {
          if (l !== 0) {
            var s = c.pendingLanes;
            if (s === 0) var r = 0;
            else {
              var y = c.suspendedLanes, g = c.pingedLanes;
              r = (1 << 31 - Kt(42 | l) + 1) - 1, r &= s & ~(y & ~g), r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0;
            }
            r !== 0 && (u = !0, pr(c, r));
          } else
            r = ot, r = Ha(
              c,
              c === kt ? r : 0,
              c.cancelPendingCommit !== null || c.timeoutHandle !== -1
            ), (r & 3) === 0 || Vl(c, r) || (u = !0, pr(c, r));
          c = c.next;
        }
      while (u);
      _h = !1;
    }
  }
  function xg() {
    mr();
  }
  function mr() {
    Gf = hr = !1;
    var l = 0;
    xc !== 0 && (Zi() && (l = xc), xc = 0);
    for (var n = V(), u = null, c = xh; c !== null; ) {
      var s = c.next, r = gp(c, n);
      r === 0 ? (c.next = null, u === null ? xh = s : u.next = s, s === null && (Mc = u)) : (u = c, (l !== 0 || (r & 3) !== 0) && (Gf = !0)), c = s;
    }
    yr(l);
  }
  function gp(l, n) {
    for (var u = l.suspendedLanes, c = l.pingedLanes, s = l.expirationTimes, r = l.pendingLanes & -62914561; 0 < r; ) {
      var y = 31 - Kt(r), g = 1 << y, R = s[y];
      R === -1 ? ((g & u) === 0 || (g & c) !== 0) && (s[y] = $t(g, n)) : R <= n && (l.expiredLanes |= g), r &= ~g;
    }
    if (n = kt, u = ot, u = Ha(
      l,
      l === n ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), c = l.callbackNode, u === 0 || l === n && (Bt === 2 || Bt === 9) || l.cancelPendingCommit !== null)
      return c !== null && c !== null && It(c), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || Vl(l, u)) {
      if (n = u & -u, n === l.callbackPriority) return n;
      switch (c !== null && It(c), Mu(u)) {
        case 2:
        case 8:
          u = qn;
          break;
        case 32:
          u = Xt;
          break;
        case 268435456:
          u = Ua;
          break;
        default:
          u = Xt;
      }
      return c = _g.bind(null, l), u = $e(u, c), l.callbackPriority = n, l.callbackNode = u, n;
    }
    return c !== null && c !== null && It(c), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function _g(l, n) {
    if (sa !== 0 && sa !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (Oh() && l.callbackNode !== u)
      return null;
    var c = ot;
    return c = Ha(
      l,
      l === kt ? c : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), c === 0 ? null : (qf(l, c, n), gp(l, V()), l.callbackNode != null && l.callbackNode === u ? _g.bind(null, l) : null);
  }
  function pr(l, n) {
    if (Oh()) return null;
    qf(l, n, !0);
  }
  function Ug() {
    g1(function() {
      (Nt & 6) !== 0 ? $e(
        Yn,
        xg
      ) : mr();
    });
  }
  function Co() {
    return xc === 0 && (xc = Xe()), xc;
  }
  function Uh(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Ts("" + l);
  }
  function gr(l, n) {
    var u = n.ownerDocument.createElement("input");
    return u.name = n.name, u.value = n.value, l.id && u.setAttribute("form", l.id), n.parentNode.insertBefore(u, n), l = new FormData(l), u.parentNode.removeChild(u), l;
  }
  function Cg(l, n, u, c, s) {
    if (n === "submit" && u && u.stateNode === s) {
      var r = Uh(
        (s[Te] || null).action
      ), y = c.submitter;
      y && (n = (n = y[Te] || null) ? Uh(n.formAction) : y.getAttribute("formAction"), n !== null && (r = n, y = null));
      var g = new hd(
        "action",
        "action",
        null,
        c,
        s
      );
      l.push({
        event: g,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (c.defaultPrevented) {
                if (xc !== 0) {
                  var R = y ? gr(s, y) : new FormData(s);
                  Pd(
                    u,
                    {
                      pending: !0,
                      data: R,
                      method: s.method,
                      action: r
                    },
                    null,
                    R
                  );
                }
              } else
                typeof r == "function" && (g.preventDefault(), R = y ? gr(s, y) : new FormData(s), Pd(
                  u,
                  {
                    pending: !0,
                    data: R,
                    method: s.method,
                    action: r
                  },
                  r,
                  R
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var Tl = 0; Tl < cf.length; Tl++) {
    var vr = cf[Tl], y1 = vr.toLowerCase(), Ie = vr[0].toUpperCase() + vr.slice(1);
    Vn(
      y1,
      "on" + Ie
    );
  }
  Vn(tg, "onAnimationEnd"), Vn(lm, "onAnimationIteration"), Vn(lg, "onAnimationStart"), Vn("dblclick", "onDoubleClick"), Vn("focusin", "onFocus"), Vn("focusout", "onBlur"), Vn(am, "onTransitionRun"), Vn(Ed, "onTransitionStart"), Vn(ag, "onTransitionCancel"), Vn(nm, "onTransitionEnd"), Pt("onMouseEnter", ["mouseout", "mouseover"]), Pt("onMouseLeave", ["mouseout", "mouseover"]), Pt("onPointerEnter", ["pointerout", "pointerover"]), Pt("onPointerLeave", ["pointerout", "pointerover"]), Wt(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Wt(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Wt("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Wt(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Wt(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Wt(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var br = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), _c = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(br)
  );
  function Ho(l, n) {
    n = (n & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var c = l[u], s = c.event;
      c = c.listeners;
      e: {
        var r = void 0;
        if (n)
          for (var y = c.length - 1; 0 <= y; y--) {
            var g = c[y], R = g.instance, N = g.currentTarget;
            if (g = g.listener, R !== r && s.isPropagationStopped())
              break e;
            r = g, s.currentTarget = N;
            try {
              r(s);
            } catch ($) {
              lr($);
            }
            s.currentTarget = null, r = R;
          }
        else
          for (y = 0; y < c.length; y++) {
            if (g = c[y], R = g.instance, N = g.currentTarget, g = g.listener, R !== r && s.isPropagationStopped())
              break e;
            r = g, s.currentTarget = N;
            try {
              r(s);
            } catch ($) {
              lr($);
            }
            s.currentTarget = null, r = R;
          }
      }
    }
  }
  function Je(l, n) {
    var u = n[Be];
    u === void 0 && (u = n[Be] = /* @__PURE__ */ new Set());
    var c = l + "__bubble";
    u.has(c) || (Ch(n, l, 2, !1), u.add(c));
  }
  function Xf(l, n, u) {
    var c = 0;
    n && (c |= 4), Ch(
      u,
      l,
      c,
      n
    );
  }
  var Vf = "_reactListening" + Math.random().toString(36).slice(2);
  function vp(l) {
    if (!l[Vf]) {
      l[Vf] = !0, Sa.forEach(function(u) {
        u !== "selectionchange" && (_c.has(u) || Xf(u, !1, l), Xf(u, !0, l));
      });
      var n = l.nodeType === 9 ? l : l.ownerDocument;
      n === null || n[Vf] || (n[Vf] = !0, Xf("selectionchange", !1, n));
    }
  }
  function Ch(l, n, u, c) {
    switch (Hp(n)) {
      case 2:
        var s = Vg;
        break;
      case 8:
        s = Lg;
        break;
      default:
        s = Up;
    }
    u = s.bind(
      null,
      n,
      u,
      l
    ), s = void 0, !sd || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (s = !0), c ? s !== void 0 ? l.addEventListener(n, u, {
      capture: !0,
      passive: s
    }) : l.addEventListener(n, u, !0) : s !== void 0 ? l.addEventListener(n, u, {
      passive: s
    }) : l.addEventListener(n, u, !1);
  }
  function In(l, n, u, c, s) {
    var r = c;
    if ((n & 1) === 0 && (n & 2) === 0 && c !== null)
      e: for (; ; ) {
        if (c === null) return;
        var y = c.tag;
        if (y === 3 || y === 4) {
          var g = c.stateNode.containerInfo;
          if (g === s) break;
          if (y === 4)
            for (y = c.return; y !== null; ) {
              var R = y.tag;
              if ((R === 3 || R === 4) && y.stateNode.containerInfo === s)
                return;
              y = y.return;
            }
          for (; g !== null; ) {
            if (y = Qe(g), y === null) return;
            if (R = y.tag, R === 5 || R === 6 || R === 26 || R === 27) {
              c = r = y;
              continue e;
            }
            g = g.parentNode;
          }
        }
        c = c.return;
      }
    af(function() {
      var N = r, $ = fd(u), F = [];
      e: {
        var Y = um.get(l);
        if (Y !== void 0) {
          var w = hd, De = l;
          switch (l) {
            case "keypress":
              if (ia(u) === 0) break e;
            case "keydown":
            case "keyup":
              w = iu;
              break;
            case "focusin":
              De = "focus", w = Xy;
              break;
            case "focusout":
              De = "blur", w = Xy;
              break;
            case "beforeblur":
            case "afterblur":
              w = Xy;
              break;
            case "click":
              if (u.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              w = Gy;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              w = J0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              w = jy;
              break;
            case tg:
            case lm:
            case lg:
              w = i1;
              break;
            case nm:
              w = F0;
              break;
            case "scroll":
            case "scrollend":
              w = Q0;
              break;
            case "wheel":
              w = to;
              break;
            case "copy":
            case "cut":
            case "paste":
              w = Rs;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              w = Ds;
              break;
            case "toggle":
            case "beforetoggle":
              w = I0;
          }
          var ze = (n & 4) !== 0, _t = !ze && (l === "scroll" || l === "scrollend"), U = ze ? Y !== null ? Y + "Capture" : null : Y;
          ze = [];
          for (var _ = N, H; _ !== null; ) {
            var W = _;
            if (H = W.stateNode, W = W.tag, W !== 5 && W !== 26 && W !== 27 || H === null || U === null || (W = Fc(_, U), W != null && ze.push(
              ji(_, W, H)
            )), _t) break;
            _ = _.return;
          }
          0 < ze.length && (Y = new w(
            Y,
            De,
            null,
            u,
            $
          ), F.push({ event: Y, listeners: ze }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (Y = l === "mouseover" || l === "pointerover", w = l === "mouseout" || l === "pointerout", Y && u !== Wc && (De = u.relatedTarget || u.fromElement) && (Qe(De) || De[Ee]))
            break e;
          if ((w || Y) && (Y = $.window === $ ? $ : (Y = $.ownerDocument) ? Y.defaultView || Y.parentWindow : window, w ? (De = u.relatedTarget || u.toElement, w = N, De = De ? Qe(De) : null, De !== null && (_t = O(De), ze = De.tag, De !== _t || ze !== 5 && ze !== 27 && ze !== 6) && (De = null)) : (w = null, De = N), w !== De)) {
            if (ze = Gy, W = "onMouseLeave", U = "onMouseEnter", _ = "mouse", (l === "pointerout" || l === "pointerover") && (ze = Ds, W = "onPointerLeave", U = "onPointerEnter", _ = "pointer"), _t = w == null ? Y : na(w), H = De == null ? Y : na(De), Y = new ze(
              W,
              _ + "leave",
              w,
              u,
              $
            ), Y.target = _t, Y.relatedTarget = H, W = null, Qe($) === N && (ze = new ze(
              U,
              _ + "enter",
              De,
              u,
              $
            ), ze.target = H, ze.relatedTarget = _t, W = ze), _t = W, w && De)
              t: {
                for (ze = w, U = De, _ = 0, H = ze; H; H = Uc(H))
                  _++;
                for (H = 0, W = U; W; W = Uc(W))
                  H++;
                for (; 0 < _ - H; )
                  ze = Uc(ze), _--;
                for (; 0 < H - _; )
                  U = Uc(U), H--;
                for (; _--; ) {
                  if (ze === U || U !== null && ze === U.alternate)
                    break t;
                  ze = Uc(ze), U = Uc(U);
                }
                ze = null;
              }
            else ze = null;
            w !== null && Sr(
              F,
              Y,
              w,
              ze,
              !1
            ), De !== null && _t !== null && Sr(
              F,
              _t,
              De,
              ze,
              !0
            );
          }
        }
        e: {
          if (Y = N ? na(N) : window, w = Y.nodeName && Y.nodeName.toLowerCase(), w === "select" || w === "input" && Y.type === "file")
            var me = $y;
          else if (vd(Y))
            if (Wy)
              me = Py;
            else {
              me = cc;
              var lt = Sd;
            }
          else
            w = Y.nodeName, !w || w.toLowerCase() !== "input" || Y.type !== "checkbox" && Y.type !== "radio" ? N && $c(N.elementType) && (me = $y) : me = Mi;
          if (me && (me = me(l, N))) {
            bd(
              F,
              me,
              u,
              $
            );
            break e;
          }
          lt && lt(l, Y, N), l === "focusout" && N && Y.type === "number" && N.memoizedProps.value != null && bs(Y, "number", Y.value);
        }
        switch (lt = N ? na(N) : window, l) {
          case "focusin":
            (vd(lt) || lt.contentEditable === "true") && (Nu = lt, fu = N, sc = null);
            break;
          case "focusout":
            sc = fu = Nu = null;
            break;
          case "mousedown":
            io = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            io = !1, Td(F, u, $);
            break;
          case "selectionchange":
            if (uo) break;
          case "keydown":
          case "keyup":
            Td(F, u, $);
        }
        var Re;
        if (zs)
          e: {
            switch (l) {
              case "compositionstart":
                var Ne = "onCompositionStart";
                break e;
              case "compositionend":
                Ne = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Ne = "onCompositionUpdate";
                break e;
            }
            Ne = void 0;
          }
        else
          ic ? Ms(l, u) && (Ne = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (Ne = "onCompositionStart");
        Ne && (Cu && u.locale !== "ko" && (ic || Ne !== "onCompositionStart" ? Ne === "onCompositionEnd" && ic && (Re = qy()) : (zi = $, nf = "value" in zi ? zi.value : zi.textContent, ic = !0)), lt = Lf(N, Ne), 0 < lt.length && (Ne = new Vy(
          Ne,
          l,
          null,
          u,
          $
        ), F.push({ event: Ne, listeners: lt }), Re ? Ne.data = Re : (Re = uc(u), Re !== null && (Ne.data = Re)))), (Re = Zy ? Ky(l, u) : lo(l, u)) && (Ne = Lf(N, "onBeforeInput"), 0 < Ne.length && (lt = new Vy(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          $
        ), F.push({
          event: lt,
          listeners: Ne
        }), lt.data = Re)), Cg(
          F,
          l,
          N,
          u,
          $
        );
      }
      Ho(F, n);
    });
  }
  function ji(l, n, u) {
    return {
      instance: l,
      listener: n,
      currentTarget: u
    };
  }
  function Lf(l, n) {
    for (var u = n + "Capture", c = []; l !== null; ) {
      var s = l, r = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || r === null || (s = Fc(l, u), s != null && c.unshift(
        ji(l, s, r)
      ), s = Fc(l, n), s != null && c.push(
        ji(l, s, r)
      )), l.tag === 3) return c;
      l = l.return;
    }
    return [];
  }
  function Uc(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function Sr(l, n, u, c, s) {
    for (var r = n._reactName, y = []; u !== null && u !== c; ) {
      var g = u, R = g.alternate, N = g.stateNode;
      if (g = g.tag, R !== null && R === c) break;
      g !== 5 && g !== 26 && g !== 27 || N === null || (R = N, s ? (N = Fc(u, r), N != null && y.unshift(
        ji(u, N, R)
      )) : s || (N = Fc(u, r), N != null && y.push(
        ji(u, N, R)
      ))), u = u.return;
    }
    y.length !== 0 && l.push({ event: n, listeners: y });
  }
  var An = /\r\n?/g, bp = /\u0000|\uFFFD/g;
  function Hg(l) {
    return (typeof l == "string" ? l : "" + l).replace(An, `
`).replace(bp, "");
  }
  function Sp(l, n) {
    return n = Hg(n), Hg(l) === n;
  }
  function Hh() {
  }
  function Le(l, n, u, c, s, r) {
    switch (u) {
      case "children":
        typeof c == "string" ? n === "body" || n === "textarea" && c === "" || ef(l, c) : (typeof c == "number" || typeof c == "bigint") && n !== "body" && ef(l, "" + c);
        break;
      case "className":
        Ri(l, "class", c);
        break;
      case "tabIndex":
        Ri(l, "tabindex", c);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ri(l, u, c);
        break;
      case "style":
        Ss(l, c, r);
        break;
      case "data":
        if (n !== "object") {
          Ri(l, "data", c);
          break;
        }
      case "src":
      case "href":
        if (c === "" && (n !== "a" || u !== "href")) {
          l.removeAttribute(u);
          break;
        }
        if (c == null || typeof c == "function" || typeof c == "symbol" || typeof c == "boolean") {
          l.removeAttribute(u);
          break;
        }
        c = Ts("" + c), l.setAttribute(u, c);
        break;
      case "action":
      case "formAction":
        if (typeof c == "function") {
          l.setAttribute(
            u,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof r == "function" && (u === "formAction" ? (n !== "input" && Le(l, n, "name", s.name, s, null), Le(
            l,
            n,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Le(
            l,
            n,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Le(
            l,
            n,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Le(l, n, "encType", s.encType, s, null), Le(l, n, "method", s.method, s, null), Le(l, n, "target", s.target, s, null)));
        if (c == null || typeof c == "symbol" || typeof c == "boolean") {
          l.removeAttribute(u);
          break;
        }
        c = Ts("" + c), l.setAttribute(u, c);
        break;
      case "onClick":
        c != null && (l.onclick = Hh);
        break;
      case "onScroll":
        c != null && Je("scroll", l);
        break;
      case "onScrollEnd":
        c != null && Je("scrollend", l);
        break;
      case "dangerouslySetInnerHTML":
        if (c != null) {
          if (typeof c != "object" || !("__html" in c))
            throw Error(m(61));
          if (u = c.__html, u != null) {
            if (s.children != null) throw Error(m(60));
            l.innerHTML = u;
          }
        }
        break;
      case "multiple":
        l.multiple = c && typeof c != "function" && typeof c != "symbol";
        break;
      case "muted":
        l.muted = c && typeof c != "function" && typeof c != "symbol";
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
        if (c == null || typeof c == "function" || typeof c == "boolean" || typeof c == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        u = Ts("" + c), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          u
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        c != null && typeof c != "function" && typeof c != "symbol" ? l.setAttribute(u, "" + c) : l.removeAttribute(u);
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
        c && typeof c != "function" && typeof c != "symbol" ? l.setAttribute(u, "") : l.removeAttribute(u);
        break;
      case "capture":
      case "download":
        c === !0 ? l.setAttribute(u, "") : c !== !1 && c != null && typeof c != "function" && typeof c != "symbol" ? l.setAttribute(u, c) : l.removeAttribute(u);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        c != null && typeof c != "function" && typeof c != "symbol" && !isNaN(c) && 1 <= c ? l.setAttribute(u, c) : l.removeAttribute(u);
        break;
      case "rowSpan":
      case "start":
        c == null || typeof c == "function" || typeof c == "symbol" || isNaN(c) ? l.removeAttribute(u) : l.setAttribute(u, c);
        break;
      case "popover":
        Je("beforetoggle", l), Je("toggle", l), Hl(l, "popover", c);
        break;
      case "xlinkActuate":
        yn(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          c
        );
        break;
      case "xlinkArcrole":
        yn(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          c
        );
        break;
      case "xlinkRole":
        yn(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          c
        );
        break;
      case "xlinkShow":
        yn(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          c
        );
        break;
      case "xlinkTitle":
        yn(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          c
        );
        break;
      case "xlinkType":
        yn(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          c
        );
        break;
      case "xmlBase":
        yn(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          c
        );
        break;
      case "xmlLang":
        yn(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          c
        );
        break;
      case "xmlSpace":
        yn(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          c
        );
        break;
      case "is":
        Hl(l, "is", c);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N") && (u = a1.get(u) || u, Hl(l, u, c));
    }
  }
  function L(l, n, u, c, s, r) {
    switch (u) {
      case "style":
        Ss(l, c, r);
        break;
      case "dangerouslySetInnerHTML":
        if (c != null) {
          if (typeof c != "object" || !("__html" in c))
            throw Error(m(61));
          if (u = c.__html, u != null) {
            if (s.children != null) throw Error(m(60));
            l.innerHTML = u;
          }
        }
        break;
      case "children":
        typeof c == "string" ? ef(l, c) : (typeof c == "number" || typeof c == "bigint") && ef(l, "" + c);
        break;
      case "onScroll":
        c != null && Je("scroll", l);
        break;
      case "onScrollEnd":
        c != null && Je("scrollend", l);
        break;
      case "onClick":
        c != null && (l.onclick = Hh);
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
        if (!Ct.hasOwnProperty(u))
          e: {
            if (u[0] === "o" && u[1] === "n" && (s = u.endsWith("Capture"), n = u.slice(2, s ? u.length - 7 : void 0), r = l[Te] || null, r = r != null ? r[u] : null, typeof r == "function" && l.removeEventListener(n, r, s), typeof c == "function")) {
              typeof r != "function" && r !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, c, s);
              break e;
            }
            u in l ? l[u] = c : c === !0 ? l.setAttribute(u, "") : Hl(l, u, c);
          }
    }
  }
  function qe(l, n, u) {
    switch (n) {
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
        Je("error", l), Je("load", l);
        var c = !1, s = !1, r;
        for (r in u)
          if (u.hasOwnProperty(r)) {
            var y = u[r];
            if (y != null)
              switch (r) {
                case "src":
                  c = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(m(137, n));
                default:
                  Le(l, n, r, y, u, null);
              }
          }
        s && Le(l, n, "srcSet", u.srcSet, u, null), c && Le(l, n, "src", u.src, u, null);
        return;
      case "input":
        Je("invalid", l);
        var g = r = y = s = null, R = null, N = null;
        for (c in u)
          if (u.hasOwnProperty(c)) {
            var $ = u[c];
            if ($ != null)
              switch (c) {
                case "name":
                  s = $;
                  break;
                case "type":
                  y = $;
                  break;
                case "checked":
                  R = $;
                  break;
                case "defaultChecked":
                  N = $;
                  break;
                case "value":
                  r = $;
                  break;
                case "defaultValue":
                  g = $;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if ($ != null)
                    throw Error(m(137, n));
                  break;
                default:
                  Le(l, n, c, $, u, null);
              }
          }
        cd(
          l,
          r,
          g,
          R,
          N,
          y,
          s,
          !1
        ), ac(l);
        return;
      case "select":
        Je("invalid", l), c = y = r = null;
        for (s in u)
          if (u.hasOwnProperty(s) && (g = u[s], g != null))
            switch (s) {
              case "value":
                r = g;
                break;
              case "defaultValue":
                y = g;
                break;
              case "multiple":
                c = g;
              default:
                Le(l, n, s, g, u, null);
            }
        n = r, u = y, l.multiple = !!c, n != null ? kc(l, !!c, n, !1) : u != null && kc(l, !!c, u, !0);
        return;
      case "textarea":
        Je("invalid", l), r = s = c = null;
        for (y in u)
          if (u.hasOwnProperty(y) && (g = u[y], g != null))
            switch (y) {
              case "value":
                c = g;
                break;
              case "defaultValue":
                s = g;
                break;
              case "children":
                r = g;
                break;
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(m(91));
                break;
              default:
                Le(l, n, y, g, u, null);
            }
        By(l, c, s, r), ac(l);
        return;
      case "option":
        for (R in u)
          if (u.hasOwnProperty(R) && (c = u[R], c != null))
            switch (R) {
              case "selected":
                l.selected = c && typeof c != "function" && typeof c != "symbol";
                break;
              default:
                Le(l, n, R, c, u, null);
            }
        return;
      case "dialog":
        Je("beforetoggle", l), Je("toggle", l), Je("cancel", l), Je("close", l);
        break;
      case "iframe":
      case "object":
        Je("load", l);
        break;
      case "video":
      case "audio":
        for (c = 0; c < br.length; c++)
          Je(br[c], l);
        break;
      case "image":
        Je("error", l), Je("load", l);
        break;
      case "details":
        Je("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        Je("error", l), Je("load", l);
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
        for (N in u)
          if (u.hasOwnProperty(N) && (c = u[N], c != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(m(137, n));
              default:
                Le(l, n, N, c, u, null);
            }
        return;
      default:
        if ($c(n)) {
          for ($ in u)
            u.hasOwnProperty($) && (c = u[$], c !== void 0 && L(
              l,
              n,
              $,
              c,
              u,
              void 0
            ));
          return;
        }
    }
    for (g in u)
      u.hasOwnProperty(g) && (c = u[g], c != null && Le(l, n, g, c, u, null));
  }
  function m1(l, n, u, c) {
    switch (n) {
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
        var s = null, r = null, y = null, g = null, R = null, N = null, $ = null;
        for (w in u) {
          var F = u[w];
          if (u.hasOwnProperty(w) && F != null)
            switch (w) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                R = F;
              default:
                c.hasOwnProperty(w) || Le(l, n, w, null, c, F);
            }
        }
        for (var Y in c) {
          var w = c[Y];
          if (F = u[Y], c.hasOwnProperty(Y) && (w != null || F != null))
            switch (Y) {
              case "type":
                r = w;
                break;
              case "name":
                s = w;
                break;
              case "checked":
                N = w;
                break;
              case "defaultChecked":
                $ = w;
                break;
              case "value":
                y = w;
                break;
              case "defaultValue":
                g = w;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (w != null)
                  throw Error(m(137, n));
                break;
              default:
                w !== F && Le(
                  l,
                  n,
                  Y,
                  w,
                  c,
                  F
                );
            }
        }
        id(
          l,
          y,
          g,
          R,
          N,
          $,
          r,
          s
        );
        return;
      case "select":
        w = y = g = Y = null;
        for (r in u)
          if (R = u[r], u.hasOwnProperty(r) && R != null)
            switch (r) {
              case "value":
                break;
              case "multiple":
                w = R;
              default:
                c.hasOwnProperty(r) || Le(
                  l,
                  n,
                  r,
                  null,
                  c,
                  R
                );
            }
        for (s in c)
          if (r = c[s], R = u[s], c.hasOwnProperty(s) && (r != null || R != null))
            switch (s) {
              case "value":
                Y = r;
                break;
              case "defaultValue":
                g = r;
                break;
              case "multiple":
                y = r;
              default:
                r !== R && Le(
                  l,
                  n,
                  s,
                  r,
                  c,
                  R
                );
            }
        n = g, u = y, c = w, Y != null ? kc(l, !!u, Y, !1) : !!c != !!u && (n != null ? kc(l, !!u, n, !0) : kc(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        w = Y = null;
        for (g in u)
          if (s = u[g], u.hasOwnProperty(g) && s != null && !c.hasOwnProperty(g))
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                Le(l, n, g, null, c, s);
            }
        for (y in c)
          if (s = c[y], r = u[y], c.hasOwnProperty(y) && (s != null || r != null))
            switch (y) {
              case "value":
                Y = s;
                break;
              case "defaultValue":
                w = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(m(91));
                break;
              default:
                s !== r && Le(l, n, y, s, c, r);
            }
        Ny(l, Y, w);
        return;
      case "option":
        for (var De in u)
          if (Y = u[De], u.hasOwnProperty(De) && Y != null && !c.hasOwnProperty(De))
            switch (De) {
              case "selected":
                l.selected = !1;
                break;
              default:
                Le(
                  l,
                  n,
                  De,
                  null,
                  c,
                  Y
                );
            }
        for (R in c)
          if (Y = c[R], w = u[R], c.hasOwnProperty(R) && Y !== w && (Y != null || w != null))
            switch (R) {
              case "selected":
                l.selected = Y && typeof Y != "function" && typeof Y != "symbol";
                break;
              default:
                Le(
                  l,
                  n,
                  R,
                  Y,
                  c,
                  w
                );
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
        for (var ze in u)
          Y = u[ze], u.hasOwnProperty(ze) && Y != null && !c.hasOwnProperty(ze) && Le(l, n, ze, null, c, Y);
        for (N in c)
          if (Y = c[N], w = u[N], c.hasOwnProperty(N) && Y !== w && (Y != null || w != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (Y != null)
                  throw Error(m(137, n));
                break;
              default:
                Le(
                  l,
                  n,
                  N,
                  Y,
                  c,
                  w
                );
            }
        return;
      default:
        if ($c(n)) {
          for (var _t in u)
            Y = u[_t], u.hasOwnProperty(_t) && Y !== void 0 && !c.hasOwnProperty(_t) && L(
              l,
              n,
              _t,
              void 0,
              c,
              Y
            );
          for ($ in c)
            Y = c[$], w = u[$], !c.hasOwnProperty($) || Y === w || Y === void 0 && w === void 0 || L(
              l,
              n,
              $,
              Y,
              c,
              w
            );
          return;
        }
    }
    for (var U in u)
      Y = u[U], u.hasOwnProperty(U) && Y != null && !c.hasOwnProperty(U) && Le(l, n, U, null, c, Y);
    for (F in c)
      Y = c[F], w = u[F], !c.hasOwnProperty(F) || Y === w || Y == null && w == null || Le(l, n, F, Y, c, w);
  }
  var Tr = null, Er = null;
  function Pn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function Qi(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function jf(l, n) {
    if (l === 0)
      switch (n) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && n === "foreignObject" ? 0 : l;
  }
  function ni(l, n) {
    return l === "textarea" || l === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var Qf = null;
  function Zi() {
    var l = window.event;
    return l && l.type === "popstate" ? l === Qf ? !1 : (Qf = l, !0) : (Qf = null, !1);
  }
  var Nh = typeof setTimeout == "function" ? setTimeout : void 0, p1 = typeof clearTimeout == "function" ? clearTimeout : void 0, Ng = typeof Promise == "function" ? Promise : void 0, g1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ng < "u" ? function(l) {
    return Ng.resolve(null).then(l).catch(ui);
  } : Nh;
  function ui(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Cc(l) {
    return l === "head";
  }
  function Bh(l, n) {
    var u = n, c = 0, s = 0;
    do {
      var r = u.nextSibling;
      if (l.removeChild(u), r && r.nodeType === 8)
        if (u = r.data, u === "/$") {
          if (0 < c && 8 > c) {
            u = c;
            var y = l.ownerDocument;
            if (u & 1 && an(y.documentElement), u & 2 && an(y.body), u & 4)
              for (u = y.head, an(u), y = u.firstChild; y; ) {
                var g = y.nextSibling, R = y.nodeName;
                y[ue] || R === "SCRIPT" || R === "STYLE" || R === "LINK" && y.rel.toLowerCase() === "stylesheet" || u.removeChild(y), y = g;
              }
          }
          if (s === 0) {
            l.removeChild(r), ci(n);
            return;
          }
          s--;
        } else
          u === "$" || u === "$?" || u === "$!" ? s++ : c = u.charCodeAt(0) - 48;
      else c = 0;
      u = r;
    } while (u);
    ci(n);
  }
  function Ar(l) {
    var n = l.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var u = n;
      switch (n = n.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ar(u), Vt(u);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (u.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(u);
    }
  }
  function Zf(l, n, u, c) {
    for (; l.nodeType === 1; ) {
      var s = u;
      if (l.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!c && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (c) {
        if (!l[ue])
          switch (n) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (r = l.getAttribute("rel"), r === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (r !== s.rel || l.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || l.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || l.getAttribute("title") !== (s.title == null ? null : s.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (r = l.getAttribute("src"), (r !== (s.src == null ? null : s.src) || l.getAttribute("type") !== (s.type == null ? null : s.type) || l.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && r && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (n === "input" && l.type === "hidden") {
        var r = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && l.getAttribute("name") === r)
          return l;
      } else return l;
      if (l = bu(l.nextSibling), l === null) break;
    }
    return null;
  }
  function v1(l, n, u) {
    if (n === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = bu(l.nextSibling), l === null)) return null;
    return l;
  }
  function Rr(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState === "complete";
  }
  function b1(l, n) {
    var u = l.ownerDocument;
    if (l.data !== "$?" || u.readyState === "complete")
      n();
    else {
      var c = function() {
        n(), u.removeEventListener("DOMContentLoaded", c);
      };
      u.addEventListener("DOMContentLoaded", c), l._reactRetry = c;
    }
  }
  function bu(l) {
    for (; l != null; l = l.nextSibling) {
      var n = l.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (n = l.data, n === "$" || n === "$!" || n === "$?" || n === "F!" || n === "F")
          break;
        if (n === "/$") return null;
      }
    }
    return l;
  }
  var Hc = null;
  function da(l) {
    l = l.previousSibling;
    for (var n = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "$" || u === "$!" || u === "$?") {
          if (n === 0) return l;
          n--;
        } else u === "/$" && n++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function re(l, n, u) {
    switch (n = Pn(u), l) {
      case "html":
        if (l = n.documentElement, !l) throw Error(m(452));
        return l;
      case "head":
        if (l = n.head, !l) throw Error(m(453));
        return l;
      case "body":
        if (l = n.body, !l) throw Error(m(454));
        return l;
      default:
        throw Error(m(451));
    }
  }
  function an(l) {
    for (var n = l.attributes; n.length; )
      l.removeAttributeNode(n[0]);
    Vt(l);
  }
  var El = /* @__PURE__ */ new Map(), Da = /* @__PURE__ */ new Set();
  function Yh(l) {
    return typeof l.getRootNode == "function" ? l.getRootNode() : l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Ji = j.d;
  j.d = {
    f: qh,
    r: wh,
    D: Ki,
    C: Gh,
    L: Nc,
    m: za,
    X: Bc,
    S: nn,
    M: Tp
  };
  function qh() {
    var l = Ji.f(), n = xo();
    return l || n;
  }
  function wh(l) {
    var n = bt(l);
    n !== null && n.tag === 5 && n.type === "form" ? Af(n) : Ji.r(l);
  }
  var ha = typeof document > "u" ? null : document;
  function Su(l, n, u) {
    var c = ha;
    if (c && typeof n == "string" && n) {
      var s = Gn(n);
      s = 'link[rel="' + l + '"][href="' + s + '"]', typeof u == "string" && (s += '[crossorigin="' + u + '"]'), Da.has(s) || (Da.add(s), l = { rel: l, crossOrigin: u, href: n }, c.querySelector(s) === null && (n = c.createElement("link"), qe(n, "link", l), zt(n), c.head.appendChild(n)));
    }
  }
  function Ki(l) {
    Ji.D(l), Su("dns-prefetch", l, null);
  }
  function Gh(l, n) {
    Ji.C(l, n), Su("preconnect", l, n);
  }
  function Nc(l, n, u) {
    Ji.L(l, n, u);
    var c = ha;
    if (c && l && n) {
      var s = 'link[rel="preload"][as="' + Gn(n) + '"]';
      n === "image" && u && u.imageSrcSet ? (s += '[imagesrcset="' + Gn(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (s += '[imagesizes="' + Gn(
        u.imageSizes
      ) + '"]')) : s += '[href="' + Gn(l) + '"]';
      var r = s;
      switch (n) {
        case "style":
          r = Jf(l);
          break;
        case "script":
          r = eu(l);
      }
      El.has(r) || (l = ye(
        {
          rel: "preload",
          href: n === "image" && u && u.imageSrcSet ? void 0 : l,
          as: n
        },
        u
      ), El.set(r, l), c.querySelector(s) !== null || n === "style" && c.querySelector(Kf(r)) || n === "script" && c.querySelector(No(r)) || (n = c.createElement("link"), qe(n, "link", l), zt(n), c.head.appendChild(n)));
    }
  }
  function za(l, n) {
    Ji.m(l, n);
    var u = ha;
    if (u && l) {
      var c = n && typeof n.as == "string" ? n.as : "script", s = 'link[rel="modulepreload"][as="' + Gn(c) + '"][href="' + Gn(l) + '"]', r = s;
      switch (c) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = eu(l);
      }
      if (!El.has(r) && (l = ye({ rel: "modulepreload", href: l }, n), El.set(r, l), u.querySelector(s) === null)) {
        switch (c) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (u.querySelector(No(r)))
              return;
        }
        c = u.createElement("link"), qe(c, "link", l), zt(c), u.head.appendChild(c);
      }
    }
  }
  function nn(l, n, u) {
    Ji.S(l, n, u);
    var c = ha;
    if (c && l) {
      var s = Dt(c).hoistableStyles, r = Jf(l);
      n = n || "default";
      var y = s.get(r);
      if (!y) {
        var g = { loading: 0, preload: null };
        if (y = c.querySelector(
          Kf(r)
        ))
          g.loading = 5;
        else {
          l = ye(
            { rel: "stylesheet", href: l, "data-precedence": n },
            u
          ), (u = El.get(r)) && Vh(l, u);
          var R = y = c.createElement("link");
          zt(R), qe(R, "link", l), R._p = new Promise(function(N, $) {
            R.onload = N, R.onerror = $;
          }), R.addEventListener("load", function() {
            g.loading |= 1;
          }), R.addEventListener("error", function() {
            g.loading |= 2;
          }), g.loading |= 4, Xh(y, n, c);
        }
        y = {
          type: "stylesheet",
          instance: y,
          count: 1,
          state: g
        }, s.set(r, y);
      }
    }
  }
  function Bc(l, n) {
    Ji.X(l, n);
    var u = ha;
    if (u && l) {
      var c = Dt(u).hoistableScripts, s = eu(l), r = c.get(s);
      r || (r = u.querySelector(No(s)), r || (l = ye({ src: l, async: !0 }, n), (n = El.get(s)) && Lh(l, n), r = u.createElement("script"), zt(r), qe(r, "link", l), u.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, c.set(s, r));
    }
  }
  function Tp(l, n) {
    Ji.M(l, n);
    var u = ha;
    if (u && l) {
      var c = Dt(u).hoistableScripts, s = eu(l), r = c.get(s);
      r || (r = u.querySelector(No(s)), r || (l = ye({ src: l, async: !0, type: "module" }, n), (n = El.get(s)) && Lh(l, n), r = u.createElement("script"), zt(r), qe(r, "link", l), u.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, c.set(s, r));
    }
  }
  function Bg(l, n, u, c) {
    var s = (s = Oe.current) ? Yh(s) : null;
    if (!s) throw Error(m(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof u.precedence == "string" && typeof u.href == "string" ? (n = Jf(u.href), u = Dt(
          s
        ).hoistableStyles, c = u.get(n), c || (c = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, u.set(n, c)), c) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
          l = Jf(u.href);
          var r = Dt(
            s
          ).hoistableStyles, y = r.get(l);
          if (y || (s = s.ownerDocument || s, y = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, r.set(l, y), (r = s.querySelector(
            Kf(l)
          )) && !r._p && (y.instance = r, y.state.loading = 5), El.has(l) || (u = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, El.set(l, u), r || Yg(
            s,
            l,
            u,
            y.state
          ))), n && c === null)
            throw Error(m(528, ""));
          return y;
        }
        if (n && c !== null)
          throw Error(m(529, ""));
        return null;
      case "script":
        return n = u.async, u = u.src, typeof u == "string" && n && typeof n != "function" && typeof n != "symbol" ? (n = eu(u), u = Dt(
          s
        ).hoistableScripts, c = u.get(n), c || (c = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, u.set(n, c)), c) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(m(444, l));
    }
  }
  function Jf(l) {
    return 'href="' + Gn(l) + '"';
  }
  function Kf(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function kf(l) {
    return ye({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Yg(l, n, u, c) {
    l.querySelector('link[rel="preload"][as="style"][' + n + "]") ? c.loading = 1 : (n = l.createElement("link"), c.preload = n, n.addEventListener("load", function() {
      return c.loading |= 1;
    }), n.addEventListener("error", function() {
      return c.loading |= 2;
    }), qe(n, "link", u), zt(n), l.head.appendChild(n));
  }
  function eu(l) {
    return '[src="' + Gn(l) + '"]';
  }
  function No(l) {
    return "script[async]" + l;
  }
  function qg(l, n, u) {
    if (n.count++, n.instance === null)
      switch (n.type) {
        case "style":
          var c = l.querySelector(
            'style[data-href~="' + Gn(u.href) + '"]'
          );
          if (c)
            return n.instance = c, zt(c), c;
          var s = ye({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return c = (l.ownerDocument || l).createElement(
            "style"
          ), zt(c), qe(c, "style", s), Xh(c, u.precedence, l), n.instance = c;
        case "stylesheet":
          s = Jf(u.href);
          var r = l.querySelector(
            Kf(s)
          );
          if (r)
            return n.state.loading |= 4, n.instance = r, zt(r), r;
          c = kf(u), (s = El.get(s)) && Vh(c, s), r = (l.ownerDocument || l).createElement("link"), zt(r);
          var y = r;
          return y._p = new Promise(function(g, R) {
            y.onload = g, y.onerror = R;
          }), qe(r, "link", c), n.state.loading |= 4, Xh(r, u.precedence, l), n.instance = r;
        case "script":
          return r = eu(u.src), (s = l.querySelector(
            No(r)
          )) ? (n.instance = s, zt(s), s) : (c = u, (s = El.get(r)) && (c = ye({}, u), Lh(c, s)), l = l.ownerDocument || l, s = l.createElement("script"), zt(s), qe(s, "link", c), l.head.appendChild(s), n.instance = s);
        case "void":
          return null;
        default:
          throw Error(m(443, n.type));
      }
    else
      n.type === "stylesheet" && (n.state.loading & 4) === 0 && (c = n.instance, n.state.loading |= 4, Xh(c, u.precedence, l));
    return n.instance;
  }
  function Xh(l, n, u) {
    for (var c = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = c.length ? c[c.length - 1] : null, r = s, y = 0; y < c.length; y++) {
      var g = c[y];
      if (g.dataset.precedence === n) r = g;
      else if (r !== s) break;
    }
    r ? r.parentNode.insertBefore(l, r.nextSibling) : (n = u.nodeType === 9 ? u.head : u, n.insertBefore(l, n.firstChild));
  }
  function Vh(l, n) {
    l.crossOrigin == null && (l.crossOrigin = n.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = n.referrerPolicy), l.title == null && (l.title = n.title);
  }
  function Lh(l, n) {
    l.crossOrigin == null && (l.crossOrigin = n.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = n.referrerPolicy), l.integrity == null && (l.integrity = n.integrity);
  }
  var Yc = null;
  function Ep(l, n, u) {
    if (Yc === null) {
      var c = /* @__PURE__ */ new Map(), s = Yc = /* @__PURE__ */ new Map();
      s.set(u, c);
    } else
      s = Yc, c = s.get(u), c || (c = /* @__PURE__ */ new Map(), s.set(u, c));
    if (c.has(l)) return c;
    for (c.set(l, null), u = u.getElementsByTagName(l), s = 0; s < u.length; s++) {
      var r = u[s];
      if (!(r[ue] || r[te] || l === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
        var y = r.getAttribute(n) || "";
        y = l + y;
        var g = c.get(y);
        g ? g.push(r) : c.set(y, [r]);
      }
    }
    return c;
  }
  function Ap(l, n, u) {
    l = l.ownerDocument || l, l.head.insertBefore(
      u,
      n === "title" ? l.querySelector("head > title") : null
    );
  }
  function wg(l, n, u) {
    if (u === 1 || n.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof n.precedence != "string" || typeof n.href != "string" || n.href === "")
          break;
        return !0;
      case "link":
        if (typeof n.rel != "string" || typeof n.href != "string" || n.href === "" || n.onLoad || n.onError)
          break;
        switch (n.rel) {
          case "stylesheet":
            return l = n.disabled, typeof n.precedence == "string" && l == null;
          default:
            return !0;
        }
      case "script":
        if (n.async && typeof n.async != "function" && typeof n.async != "symbol" && !n.onLoad && !n.onError && n.src && typeof n.src == "string")
          return !0;
    }
    return !1;
  }
  function Rp(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  var $f = null;
  function Gg() {
  }
  function Xg(l, n, u) {
    if ($f === null) throw Error(m(475));
    var c = $f;
    if (n.type === "stylesheet" && (typeof u.media != "string" || matchMedia(u.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var s = Jf(u.href), r = l.querySelector(
          Kf(s)
        );
        if (r) {
          l = r._p, l !== null && typeof l == "object" && typeof l.then == "function" && (c.count++, c = Dr.bind(c), l.then(c, c)), n.state.loading |= 4, n.instance = r, zt(r);
          return;
        }
        r = l.ownerDocument || l, u = kf(u), (s = El.get(s)) && Vh(u, s), r = r.createElement("link"), zt(r);
        var y = r;
        y._p = new Promise(function(g, R) {
          y.onload = g, y.onerror = R;
        }), qe(r, "link", u), n.instance = r;
      }
      c.stylesheets === null && (c.stylesheets = /* @__PURE__ */ new Map()), c.stylesheets.set(n, l), (l = n.state.preload) && (n.state.loading & 3) === 0 && (c.count++, n = Dr.bind(c), l.addEventListener("load", n), l.addEventListener("error", n));
    }
  }
  function Dp() {
    if ($f === null) throw Error(m(475));
    var l = $f;
    return l.stylesheets && l.count === 0 && zr(l, l.stylesheets), 0 < l.count ? function(n) {
      var u = setTimeout(function() {
        if (l.stylesheets && zr(l, l.stylesheets), l.unsuspend) {
          var c = l.unsuspend;
          l.unsuspend = null, c();
        }
      }, 6e4);
      return l.unsuspend = n, function() {
        l.unsuspend = null, clearTimeout(u);
      };
    } : null;
  }
  function Dr() {
    if (this.count--, this.count === 0) {
      if (this.stylesheets) zr(this, this.stylesheets);
      else if (this.unsuspend) {
        var l = this.unsuspend;
        this.unsuspend = null, l();
      }
    }
  }
  var Wf = null;
  function zr(l, n) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Wf = /* @__PURE__ */ new Map(), n.forEach(Rn, l), Wf = null, Dr.call(l));
  }
  function Rn(l, n) {
    if (!(n.state.loading & 4)) {
      var u = Wf.get(l);
      if (u) var c = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), Wf.set(l, u);
        for (var s = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), r = 0; r < s.length; r++) {
          var y = s[r];
          (y.nodeName === "LINK" || y.getAttribute("media") !== "not all") && (u.set(y.dataset.precedence, y), c = y);
        }
        c && u.set(null, c);
      }
      s = n.instance, y = s.getAttribute("data-precedence"), r = u.get(y) || c, r === c && u.set(null, s), u.set(y, s), this.count++, c = Dr.bind(this), s.addEventListener("load", c), s.addEventListener("error", c), r ? r.parentNode.insertBefore(s, r.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(s, l.firstChild)), n.state.loading |= 4;
    }
  }
  var un = {
    $$typeof: et,
    Provider: null,
    Consumer: null,
    _currentValue: I,
    _currentValue2: I,
    _threadCount: 0
  };
  function S1(l, n, u, c, s, r, y, g) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ul(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ul(0), this.hiddenUpdates = Ul(null), this.identifierPrefix = c, this.onUncaughtError = s, this.onCaughtError = r, this.onRecoverableError = y, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = g, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function zp(l, n, u, c, s, r, y, g, R, N, $, F) {
    return l = new S1(
      l,
      n,
      u,
      y,
      g,
      R,
      N,
      F
    ), n = 1, r === !0 && (n |= 24), r = ka(3, null, null, n), l.current = r, r.stateNode = l, n = vf(), n.refCount++, l.pooledCache = n, n.refCount++, r.memoizedState = {
      element: c,
      isDehydrated: u,
      cache: n
    }, Hd(r), l;
  }
  function Op(l) {
    return l ? (l = sf, l) : sf;
  }
  function Mp(l, n, u, c, s, r) {
    s = Op(s), c.context === null ? c.context = s : c.pendingContext = s, c = Wa(n), c.payload = { element: u }, r = r === void 0 ? null : r, r !== null && (c.callback = r), u = ju(l, c, n), u !== null && (En(u, l, n), ho(u, l, n));
  }
  function xp(l, n) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < n ? u : n;
    }
  }
  function jh(l, n) {
    xp(l, n), (l = l.alternate) && xp(l, n);
  }
  function _p(l) {
    if (l.tag === 13) {
      var n = qu(l, 67108864);
      n !== null && En(n, l, 67108864), jh(l, 67108864);
    }
  }
  var Or = !0;
  function Vg(l, n, u, c) {
    var s = M.T;
    M.T = null;
    var r = j.p;
    try {
      j.p = 2, Up(l, n, u, c);
    } finally {
      j.p = r, M.T = s;
    }
  }
  function Lg(l, n, u, c) {
    var s = M.T;
    M.T = null;
    var r = j.p;
    try {
      j.p = 8, Up(l, n, u, c);
    } finally {
      j.p = r, M.T = s;
    }
  }
  function Up(l, n, u, c) {
    if (Or) {
      var s = Qh(c);
      if (s === null)
        In(
          l,
          n,
          c,
          Zh,
          u
        ), Bo(l, c);
      else if (Qg(
        s,
        l,
        n,
        u,
        c
      ))
        c.stopPropagation();
      else if (Bo(l, c), n & 4 && -1 < jg.indexOf(l)) {
        for (; s !== null; ) {
          var r = bt(s);
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (r = r.stateNode, r.current.memoizedState.isDehydrated) {
                  var y = _l(r.pendingLanes);
                  if (y !== 0) {
                    var g = r;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; y; ) {
                      var R = 1 << 31 - Kt(y);
                      g.entanglements[1] |= R, y &= ~R;
                    }
                    ln(r), (Nt & 6) === 0 && (Th = V() + 500, yr(0));
                  }
                }
                break;
              case 13:
                g = qu(r, 2), g !== null && En(g, r, 2), xo(), jh(r, 2);
            }
          if (r = Qh(c), r === null && In(
            l,
            n,
            c,
            Zh,
            u
          ), r === s) break;
          s = r;
        }
        s !== null && c.stopPropagation();
      } else
        In(
          l,
          n,
          c,
          null,
          u
        );
    }
  }
  function Qh(l) {
    return l = fd(l), Cp(l);
  }
  var Zh = null;
  function Cp(l) {
    if (Zh = null, l = Qe(l), l !== null) {
      var n = O(l);
      if (n === null) l = null;
      else {
        var u = n.tag;
        if (u === 13) {
          if (l = X(n), l !== null) return l;
          l = null;
        } else if (u === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated)
            return n.tag === 3 ? n.stateNode.containerInfo : null;
          l = null;
        } else n !== l && (l = null);
      }
    }
    return Zh = l, null;
  }
  function Hp(l) {
    switch (l) {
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
        switch (Gl()) {
          case Yn:
            return 2;
          case qn:
            return 8;
          case Xt:
          case rn:
            return 32;
          case Ua:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ff = !1, ii = null, ki = null, $i = null, Mr = /* @__PURE__ */ new Map(), xr = /* @__PURE__ */ new Map(), qc = [], jg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Bo(l, n) {
    switch (l) {
      case "focusin":
      case "focusout":
        ii = null;
        break;
      case "dragenter":
      case "dragleave":
        ki = null;
        break;
      case "mouseover":
      case "mouseout":
        $i = null;
        break;
      case "pointerover":
      case "pointerout":
        Mr.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        xr.delete(n.pointerId);
    }
  }
  function Yo(l, n, u, c, s, r) {
    return l === null || l.nativeEvent !== r ? (l = {
      blockedOn: n,
      domEventName: u,
      eventSystemFlags: c,
      nativeEvent: r,
      targetContainers: [s]
    }, n !== null && (n = bt(n), n !== null && _p(n)), l) : (l.eventSystemFlags |= c, n = l.targetContainers, s !== null && n.indexOf(s) === -1 && n.push(s), l);
  }
  function Qg(l, n, u, c, s) {
    switch (n) {
      case "focusin":
        return ii = Yo(
          ii,
          l,
          n,
          u,
          c,
          s
        ), !0;
      case "dragenter":
        return ki = Yo(
          ki,
          l,
          n,
          u,
          c,
          s
        ), !0;
      case "mouseover":
        return $i = Yo(
          $i,
          l,
          n,
          u,
          c,
          s
        ), !0;
      case "pointerover":
        var r = s.pointerId;
        return Mr.set(
          r,
          Yo(
            Mr.get(r) || null,
            l,
            n,
            u,
            c,
            s
          )
        ), !0;
      case "gotpointercapture":
        return r = s.pointerId, xr.set(
          r,
          Yo(
            xr.get(r) || null,
            l,
            n,
            u,
            c,
            s
          )
        ), !0;
    }
    return !1;
  }
  function Np(l) {
    var n = Qe(l.target);
    if (n !== null) {
      var u = O(n);
      if (u !== null) {
        if (n = u.tag, n === 13) {
          if (n = X(u), n !== null) {
            l.blockedOn = n, _e(l.priority, function() {
              if (u.tag === 13) {
                var c = Tn();
                c = Ol(c);
                var s = qu(u, c);
                s !== null && En(s, u, c), jh(u, c);
              }
            });
            return;
          }
        } else if (n === 3 && u.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = u.tag === 3 ? u.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function _r(l) {
    if (l.blockedOn !== null) return !1;
    for (var n = l.targetContainers; 0 < n.length; ) {
      var u = Qh(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var c = new u.constructor(
          u.type,
          u
        );
        Wc = c, u.target.dispatchEvent(c), Wc = null;
      } else
        return n = bt(u), n !== null && _p(n), l.blockedOn = u, !1;
      n.shift();
    }
    return !0;
  }
  function Ur(l, n, u) {
    _r(l) && u.delete(n);
  }
  function If() {
    Ff = !1, ii !== null && _r(ii) && (ii = null), ki !== null && _r(ki) && (ki = null), $i !== null && _r($i) && ($i = null), Mr.forEach(Ur), xr.forEach(Ur);
  }
  function Jh(l, n) {
    l.blockedOn === n && (l.blockedOn = null, Ff || (Ff = !0, E.unstable_scheduleCallback(
      E.unstable_NormalPriority,
      If
    )));
  }
  var qo = null;
  function Bp(l) {
    qo !== l && (qo = l, E.unstable_scheduleCallback(
      E.unstable_NormalPriority,
      function() {
        qo === l && (qo = null);
        for (var n = 0; n < l.length; n += 3) {
          var u = l[n], c = l[n + 1], s = l[n + 2];
          if (typeof c != "function") {
            if (Cp(c || u) === null)
              continue;
            break;
          }
          var r = bt(u);
          r !== null && (l.splice(n, 3), n -= 3, Pd(
            r,
            {
              pending: !0,
              data: s,
              method: u.method,
              action: c
            },
            c,
            s
          ));
        }
      }
    ));
  }
  function ci(l) {
    function n(R) {
      return Jh(R, l);
    }
    ii !== null && Jh(ii, l), ki !== null && Jh(ki, l), $i !== null && Jh($i, l), Mr.forEach(n), xr.forEach(n);
    for (var u = 0; u < qc.length; u++) {
      var c = qc[u];
      c.blockedOn === l && (c.blockedOn = null);
    }
    for (; 0 < qc.length && (u = qc[0], u.blockedOn === null); )
      Np(u), u.blockedOn === null && qc.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (c = 0; c < u.length; c += 3) {
        var s = u[c], r = u[c + 1], y = s[Te] || null;
        if (typeof r == "function")
          y || Bp(u);
        else if (y) {
          var g = null;
          if (r && r.hasAttribute("formAction")) {
            if (s = r, y = r[Te] || null)
              g = y.formAction;
            else if (Cp(s) !== null) continue;
          } else g = y.action;
          typeof g == "function" ? u[c + 1] = g : (u.splice(c, 3), c -= 3), Bp(u);
        }
      }
  }
  function Yp(l) {
    this._internalRoot = l;
  }
  Kh.prototype.render = Yp.prototype.render = function(l) {
    var n = this._internalRoot;
    if (n === null) throw Error(m(409));
    var u = n.current, c = Tn();
    Mp(u, c, l, n, null, null);
  }, Kh.prototype.unmount = Yp.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var n = l.containerInfo;
      Mp(l.current, 2, null, l, null, null), xo(), n[Ee] = null;
    }
  };
  function Kh(l) {
    this._internalRoot = l;
  }
  Kh.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var n = Ve();
      l = { blockedOn: null, target: l, priority: n };
      for (var u = 0; u < qc.length && n !== 0 && n < qc[u].priority; u++) ;
      qc.splice(u, 0, l), u === 0 && Np(l);
    }
  };
  var qp = p.version;
  if (qp !== "19.1.1")
    throw Error(
      m(
        527,
        qp,
        "19.1.1"
      )
    );
  j.findDOMNode = function(l) {
    var n = l._reactInternals;
    if (n === void 0)
      throw typeof l.render == "function" ? Error(m(188)) : (l = Object.keys(l).join(","), Error(m(268, l)));
    return l = G(n), l = l !== null ? de(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var Ga = {
    bundleType: 0,
    version: "19.1.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: M,
    reconcilerVersion: "19.1.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Cr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Cr.isDisabled && Cr.supportsFiber)
      try {
        Ca = Cr.inject(
          Ga
        ), it = Cr;
      } catch {
      }
  }
  return S0.createRoot = function(l, n) {
    if (!v(l)) throw Error(m(299));
    var u = !1, c = "", s = zf, r = Nm, y = ar, g = null;
    return n != null && (n.unstable_strictMode === !0 && (u = !0), n.identifierPrefix !== void 0 && (c = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (r = n.onCaughtError), n.onRecoverableError !== void 0 && (y = n.onRecoverableError), n.unstable_transitionCallbacks !== void 0 && (g = n.unstable_transitionCallbacks)), n = zp(
      l,
      1,
      !1,
      null,
      null,
      u,
      c,
      s,
      r,
      y,
      g,
      null
    ), l[Ee] = n.current, vp(l), new Yp(n);
  }, S0.hydrateRoot = function(l, n, u) {
    if (!v(l)) throw Error(m(299));
    var c = !1, s = "", r = zf, y = Nm, g = ar, R = null, N = null;
    return u != null && (u.unstable_strictMode === !0 && (c = !0), u.identifierPrefix !== void 0 && (s = u.identifierPrefix), u.onUncaughtError !== void 0 && (r = u.onUncaughtError), u.onCaughtError !== void 0 && (y = u.onCaughtError), u.onRecoverableError !== void 0 && (g = u.onRecoverableError), u.unstable_transitionCallbacks !== void 0 && (R = u.unstable_transitionCallbacks), u.formState !== void 0 && (N = u.formState)), n = zp(
      l,
      1,
      !0,
      n,
      u ?? null,
      c,
      s,
      r,
      y,
      g,
      R,
      N
    ), n.context = Op(null), u = n.current, c = Tn(), c = Ol(c), s = Wa(c), s.callback = null, ju(u, s, c), u = c, n.current.lanes = u, Ll(n, u), ln(n), l[Ee] = n.current, vp(l), new Kh(n);
  }, S0.version = "19.1.1", S0;
}
var T0 = {};
/**
 * @license React
 * react-dom-client.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var FT;
function nA() {
  return FT || (FT = 1, process.env.NODE_ENV !== "production" && function() {
    function E(e, t) {
      for (e = e.memoizedState; e !== null && 0 < t; )
        e = e.next, t--;
      return e;
    }
    function p(e, t, a, i) {
      if (a >= t.length) return i;
      var o = t[a], f = Le(e) ? e.slice() : Ie({}, e);
      return f[o] = p(e[o], t, a + 1, i), f;
    }
    function A(e, t, a) {
      if (t.length !== a.length)
        console.warn("copyWithRename() expects paths of the same length");
      else {
        for (var i = 0; i < a.length - 1; i++)
          if (t[i] !== a[i]) {
            console.warn(
              "copyWithRename() expects paths to be the same except for the deepest key"
            );
            return;
          }
        return m(e, t, a, 0);
      }
    }
    function m(e, t, a, i) {
      var o = t[i], f = Le(e) ? e.slice() : Ie({}, e);
      return i + 1 === t.length ? (f[a[i]] = f[o], Le(f) ? f.splice(o, 1) : delete f[o]) : f[o] = m(
        e[o],
        t,
        a,
        i + 1
      ), f;
    }
    function v(e, t, a) {
      var i = t[a], o = Le(e) ? e.slice() : Ie({}, e);
      return a + 1 === t.length ? (Le(o) ? o.splice(i, 1) : delete o[i], o) : (o[i] = v(e[i], t, a + 1), o);
    }
    function O() {
      return !1;
    }
    function X() {
      return null;
    }
    function C() {
    }
    function G() {
      console.error(
        "Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks"
      );
    }
    function de() {
      console.error(
        "Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."
      );
    }
    function ye() {
    }
    function pe(e) {
      var t = [];
      return e.forEach(function(a) {
        t.push(a);
      }), t.sort().join(", ");
    }
    function P(e, t, a, i) {
      return new Os(e, t, a, i);
    }
    function J(e, t) {
      e.context === Pf && (qt(e.current, 2, t, e, null, null), Ao());
    }
    function ce(e, t) {
      if (fi !== null) {
        var a = t.staleFamilies;
        t = t.updatedFamilies, Of(), zs(
          e.current,
          t,
          a
        ), Ao();
      }
    }
    function Pe(e) {
      fi = e;
    }
    function Me(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function Ye(e) {
      var t = e, a = e;
      if (e.alternate) for (; t.return; ) t = t.return;
      else {
        e = t;
        do
          t = e, (t.flags & 4098) !== 0 && (a = t.return), e = t.return;
        while (e);
      }
      return t.tag === 3 ? a : null;
    }
    function rt(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
      }
      return null;
    }
    function et(e) {
      if (Ye(e) !== e)
        throw Error("Unable to find node on an unmounted component.");
    }
    function Ae(e) {
      var t = e.alternate;
      if (!t) {
        if (t = Ye(e), t === null)
          throw Error("Unable to find node on an unmounted component.");
        return t !== e ? null : e;
      }
      for (var a = e, i = t; ; ) {
        var o = a.return;
        if (o === null) break;
        var f = o.alternate;
        if (f === null) {
          if (i = o.return, i !== null) {
            a = i;
            continue;
          }
          break;
        }
        if (o.child === f.child) {
          for (f = o.child; f; ) {
            if (f === a) return et(o), e;
            if (f === i) return et(o), t;
            f = f.sibling;
          }
          throw Error("Unable to find node on an unmounted component.");
        }
        if (a.return !== i.return) a = o, i = f;
        else {
          for (var d = !1, h = o.child; h; ) {
            if (h === a) {
              d = !0, a = o, i = f;
              break;
            }
            if (h === i) {
              d = !0, i = o, a = f;
              break;
            }
            h = h.sibling;
          }
          if (!d) {
            for (h = f.child; h; ) {
              if (h === a) {
                d = !0, a = f, i = o;
                break;
              }
              if (h === i) {
                d = !0, i = f, a = o;
                break;
              }
              h = h.sibling;
            }
            if (!d)
              throw Error(
                "Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue."
              );
          }
        }
        if (a.alternate !== i)
          throw Error(
            "Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue."
          );
      }
      if (a.tag !== 3)
        throw Error("Unable to find node on an unmounted component.");
      return a.stateNode.current === a ? e : t;
    }
    function Jt(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (t = Jt(e), t !== null) return t;
        e = e.sibling;
      }
      return null;
    }
    function Ge(e) {
      return e === null || typeof e != "object" ? null : (e = Sp && e[Sp] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    function oe(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === Hh ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case Je:
          return "Fragment";
        case Vf:
          return "Profiler";
        case Xf:
          return "StrictMode";
        case Lf:
          return "Suspense";
        case Uc:
          return "SuspenseList";
        case bp:
          return "Activity";
      }
      if (typeof e == "object")
        switch (typeof e.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), e.$$typeof) {
          case Ho:
            return "Portal";
          case In:
            return (e.displayName || "Context") + ".Provider";
          case Ch:
            return (e._context.displayName || "Context") + ".Consumer";
          case ji:
            var t = e.render;
            return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case Sr:
            return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
          case An:
            t = e._payload, e = e._init;
            try {
              return oe(e(t));
            } catch {
            }
        }
      return null;
    }
    function Et(e) {
      return typeof e.tag == "number" ? he(e) : typeof e.name == "string" ? e.name : null;
    }
    function he(e) {
      var t = e.type;
      switch (e.tag) {
        case 31:
          return "Activity";
        case 24:
          return "Cache";
        case 9:
          return (t._context.displayName || "Context") + ".Consumer";
        case 10:
          return (t.displayName || "Context") + ".Provider";
        case 18:
          return "DehydratedFragment";
        case 11:
          return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
        case 7:
          return "Fragment";
        case 26:
        case 27:
        case 5:
          return t;
        case 4:
          return "Portal";
        case 3:
          return "Root";
        case 6:
          return "Text";
        case 16:
          return oe(t);
        case 8:
          return t === Xf ? "StrictMode" : "Mode";
        case 22:
          return "Offscreen";
        case 12:
          return "Profiler";
        case 21:
          return "Scope";
        case 13:
          return "Suspense";
        case 19:
          return "SuspenseList";
        case 25:
          return "TracingMarker";
        case 1:
        case 0:
        case 14:
        case 15:
          if (typeof t == "function")
            return t.displayName || t.name || null;
          if (typeof t == "string") return t;
          break;
        case 29:
          if (t = e._debugInfo, t != null) {
            for (var a = t.length - 1; 0 <= a; a--)
              if (typeof t[a].name == "string") return t[a].name;
          }
          if (e.return !== null)
            return he(e.return);
      }
      return null;
    }
    function fe(e) {
      return { current: e };
    }
    function Ce(e, t) {
      0 > Pn ? console.error("Unexpected pop.") : (t !== Er[Pn] && console.error("Unexpected Fiber popped."), e.current = Tr[Pn], Tr[Pn] = null, Er[Pn] = null, Pn--);
    }
    function le(e, t, a) {
      Pn++, Tr[Pn] = e.current, Er[Pn] = a, e.current = t;
    }
    function Gt(e) {
      return e === null && console.error(
        "Expected host context to exist. This error is likely caused by a bug in React. Please file an issue."
      ), e;
    }
    function gt(e, t) {
      le(ni, t, e), le(jf, e, e), le(Qi, null, e);
      var a = t.nodeType;
      switch (a) {
        case 9:
        case 11:
          a = a === 9 ? "#document" : "#fragment", t = (t = t.documentElement) && (t = t.namespaceURI) ? Bt(t) : Ko;
          break;
        default:
          if (a = t.tagName, t = t.namespaceURI)
            t = Bt(t), t = en(
              t,
              a
            );
          else
            switch (a) {
              case "svg":
                t = Ty;
                break;
              case "math":
                t = Sv;
                break;
              default:
                t = Ko;
            }
      }
      a = a.toLowerCase(), a = Ny(null, a), a = {
        context: t,
        ancestorInfo: a
      }, Ce(Qi, e), le(Qi, a, e);
    }
    function vt(e) {
      Ce(Qi, e), Ce(jf, e), Ce(ni, e);
    }
    function M() {
      return Gt(Qi.current);
    }
    function j(e) {
      e.memoizedState !== null && le(Qf, e, e);
      var t = Gt(Qi.current), a = e.type, i = en(t.context, a);
      a = Ny(t.ancestorInfo, a), i = { context: i, ancestorInfo: a }, t !== i && (le(jf, e, e), le(Qi, i, e));
    }
    function I(e) {
      jf.current === e && (Ce(Qi, e), Ce(jf, e)), Qf.current === e && (Ce(Qf, e), m0._currentValue = Wr);
    }
    function se(e) {
      return typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
    }
    function S(e) {
      try {
        return ne(e), !1;
      } catch {
        return !0;
      }
    }
    function ne(e) {
      return "" + e;
    }
    function ae(e, t) {
      if (S(e))
        return console.error(
          "The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.",
          t,
          se(e)
        ), ne(e);
    }
    function Se(e, t) {
      if (S(e))
        return console.error(
          "The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.",
          t,
          se(e)
        ), ne(e);
    }
    function xe(e) {
      if (S(e))
        return console.error(
          "Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.",
          se(e)
        ), ne(e);
    }
    function dt(e) {
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") return !1;
      var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (t.isDisabled) return !0;
      if (!t.supportsFiber)
        return console.error(
          "The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools"
        ), !0;
      try {
        Hc = t.inject(e), da = t;
      } catch (a) {
        console.error("React instrumentation encountered an error: %s.", a);
      }
      return !!t.checkDCE;
    }
    function Oe(e) {
      if (typeof b1 == "function" && bu(e), da && typeof da.setStrictMode == "function")
        try {
          da.setStrictMode(Hc, e);
        } catch (t) {
          an || (an = !0, console.error(
            "React instrumentation encountered an error: %s",
            t
          ));
        }
    }
    function Yt(e) {
      re = e;
    }
    function nt() {
      re !== null && typeof re.markCommitStopped == "function" && re.markCommitStopped();
    }
    function At(e) {
      re !== null && typeof re.markComponentRenderStarted == "function" && re.markComponentRenderStarted(e);
    }
    function Al() {
      re !== null && typeof re.markComponentRenderStopped == "function" && re.markComponentRenderStopped();
    }
    function fl(e) {
      re !== null && typeof re.markRenderStarted == "function" && re.markRenderStarted(e);
    }
    function wl() {
      re !== null && typeof re.markRenderStopped == "function" && re.markRenderStopped();
    }
    function $e(e, t) {
      re !== null && typeof re.markStateUpdateScheduled == "function" && re.markStateUpdateScheduled(e, t);
    }
    function It(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (Yh(e) / Ji | 0) | 0;
    }
    function ba(e) {
      if (e & 1) return "SyncHydrationLane";
      if (e & 2) return "Sync";
      if (e & 4) return "InputContinuousHydration";
      if (e & 8) return "InputContinuous";
      if (e & 16) return "DefaultHydration";
      if (e & 32) return "Default";
      if (e & 128) return "TransitionHydration";
      if (e & 4194048) return "Transition";
      if (e & 62914560) return "Retry";
      if (e & 67108864) return "SelectiveHydration";
      if (e & 134217728) return "IdleHydration";
      if (e & 268435456) return "Idle";
      if (e & 536870912) return "Offscreen";
      if (e & 1073741824) return "Deferred";
    }
    function Rl(e) {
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
          return console.error(
            "Should have found matching lanes. This is a bug in React."
          ), e;
      }
    }
    function V(e, t, a) {
      var i = e.pendingLanes;
      if (i === 0) return 0;
      var o = 0, f = e.suspendedLanes, d = e.pingedLanes;
      e = e.warmLanes;
      var h = i & 134217727;
      return h !== 0 ? (i = h & ~f, i !== 0 ? o = Rl(i) : (d &= h, d !== 0 ? o = Rl(d) : a || (a = h & ~e, a !== 0 && (o = Rl(a))))) : (h = i & ~f, h !== 0 ? o = Rl(h) : d !== 0 ? o = Rl(d) : a || (a = i & ~e, a !== 0 && (o = Rl(a)))), o === 0 ? 0 : t !== 0 && t !== o && (t & f) === 0 && (f = o & -o, a = t & -t, f >= a || f === 32 && (a & 4194048) !== 0) ? t : o;
    }
    function Gl(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function Yn(e, t) {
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
          return console.error(
            "Should have found matching lanes. This is a bug in React."
          ), -1;
      }
    }
    function qn() {
      var e = qh;
      return qh <<= 1, (qh & 4194048) === 0 && (qh = 256), e;
    }
    function Xt() {
      var e = wh;
      return wh <<= 1, (wh & 62914560) === 0 && (wh = 4194304), e;
    }
    function rn(e) {
      for (var t = [], a = 0; 31 > a; a++) t.push(e);
      return t;
    }
    function Ua(e, t) {
      e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function Ei(e, t, a, i, o, f) {
      var d = e.pendingLanes;
      e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
      var h = e.entanglements, b = e.expirationTimes, T = e.hiddenUpdates;
      for (a = d & ~a; 0 < a; ) {
        var q = 31 - Da(a), Z = 1 << q;
        h[q] = 0, b[q] = -1;
        var B = T[q];
        if (B !== null)
          for (T[q] = null, q = 0; q < B.length; q++) {
            var K = B[q];
            K !== null && (K.lane &= -536870913);
          }
        a &= ~Z;
      }
      i !== 0 && Dl(e, i, 0), f !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= f & ~(d & ~t));
    }
    function Dl(e, t, a) {
      e.pendingLanes |= t, e.suspendedLanes &= ~t;
      var i = 31 - Da(t);
      e.entangledLanes |= t, e.entanglements[i] = e.entanglements[i] | 1073741824 | a & 4194090;
    }
    function Ca(e, t) {
      var a = e.entangledLanes |= t;
      for (e = e.entanglements; a; ) {
        var i = 31 - Da(a), o = 1 << i;
        o & t | e[i] & t && (e[i] |= t), a &= ~o;
      }
    }
    function it(e) {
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
    function zl(e, t, a) {
      if (El)
        for (e = e.pendingUpdatersLaneMap; 0 < a; ) {
          var i = 31 - Da(a), o = 1 << i;
          e[i].add(t), a &= ~o;
        }
    }
    function Kt(e, t) {
      if (El)
        for (var a = e.pendingUpdatersLaneMap, i = e.memoizedUpdaters; 0 < t; ) {
          var o = 31 - Da(t);
          e = 1 << o, o = a[o], 0 < o.size && (o.forEach(function(f) {
            var d = f.alternate;
            d !== null && i.has(d) || i.add(f);
          }), o.clear()), t &= ~e;
        }
    }
    function dn(e) {
      return e &= -e, ha < e ? Su < e ? (e & 134217727) !== 0 ? Ki : Gh : Su : ha;
    }
    function lc() {
      var e = qe.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? Ki : _h(e.type));
    }
    function hl(e, t) {
      var a = qe.p;
      try {
        return qe.p = e, t();
      } finally {
        qe.p = a;
      }
    }
    function uu(e) {
      delete e[za], delete e[nn], delete e[Tp], delete e[Bg], delete e[Jf];
    }
    function Xl(e) {
      var t = e[za];
      if (t) return t;
      for (var a = e.parentNode; a; ) {
        if (t = a[Bc] || a[za]) {
          if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
            for (e = Yf(e); e !== null; ) {
              if (a = e[za])
                return a;
              e = Yf(e);
            }
          return t;
        }
        e = a, a = e.parentNode;
      }
      return null;
    }
    function _l(e) {
      if (e = e[za] || e[Bc]) {
        var t = e.tag;
        if (t === 5 || t === 6 || t === 13 || t === 26 || t === 27 || t === 3)
          return e;
      }
      return null;
    }
    function Ha(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6)
        return e.stateNode;
      throw Error("getNodeFromInstance: Invalid argument.");
    }
    function Vl(e) {
      var t = e[Kf];
      return t || (t = e[Kf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
    }
    function $t(e) {
      e[kf] = !0;
    }
    function Xe(e, t) {
      Na(e, t), Na(e + "Capture", t);
    }
    function Na(e, t) {
      eu[e] && console.error(
        "EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.",
        e
      ), eu[e] = t;
      var a = e.toLowerCase();
      for (No[a] = e, e === "onDoubleClick" && (No.ondblclick = e), e = 0; e < t.length; e++)
        Yg.add(t[e]);
    }
    function Ul(e, t) {
      qg[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || console.error(
        e === "select" ? "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`." : "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."
      ), t.onChange || t.readOnly || t.disabled || t.checked == null || console.error(
        "You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`."
      );
    }
    function Ll(e) {
      return Zi.call(Lh, e) ? !0 : Zi.call(Vh, e) ? !1 : Xh.test(e) ? Lh[e] = !0 : (Vh[e] = !0, console.error("Invalid attribute name: `%s`", e), !1);
    }
    function Qa(e, t, a) {
      if (Ll(t)) {
        if (!e.hasAttribute(t)) {
          switch (typeof a) {
            case "symbol":
            case "object":
              return a;
            case "function":
              return a;
            case "boolean":
              if (a === !1) return a;
          }
          return a === void 0 ? void 0 : null;
        }
        return e = e.getAttribute(t), e === "" && a === !0 ? !0 : (ae(a, t), e === "" + a ? a : e);
      }
    }
    function hn(e, t, a) {
      if (Ll(t))
        if (a === null) e.removeAttribute(t);
        else {
          switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
              e.removeAttribute(t);
              return;
            case "boolean":
              var i = t.toLowerCase().slice(0, 5);
              if (i !== "data-" && i !== "aria-") {
                e.removeAttribute(t);
                return;
              }
          }
          ae(a, t), e.setAttribute(t, "" + a);
        }
    }
    function wn(e, t, a) {
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(t);
            return;
        }
        ae(a, t), e.setAttribute(t, "" + a);
      }
    }
    function Ol(e, t, a, i) {
      if (i === null) e.removeAttribute(a);
      else {
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(a);
            return;
        }
        ae(i, a), e.setAttributeNS(t, a, "" + i);
      }
    }
    function Mu() {
    }
    function Ve() {
      if (Yc === 0) {
        Ep = console.log, Ap = console.info, wg = console.warn, Rp = console.error, $f = console.group, Gg = console.groupCollapsed, Xg = console.groupEnd;
        var e = {
          configurable: !0,
          enumerable: !0,
          value: Mu,
          writable: !0
        };
        Object.defineProperties(console, {
          info: e,
          log: e,
          warn: e,
          error: e,
          group: e,
          groupCollapsed: e,
          groupEnd: e
        });
      }
      Yc++;
    }
    function _e() {
      if (Yc--, Yc === 0) {
        var e = { configurable: !0, enumerable: !0, writable: !0 };
        Object.defineProperties(console, {
          log: Ie({}, e, { value: Ep }),
          info: Ie({}, e, { value: Ap }),
          warn: Ie({}, e, { value: wg }),
          error: Ie({}, e, { value: Rp }),
          group: Ie({}, e, { value: $f }),
          groupCollapsed: Ie({}, e, { value: Gg }),
          groupEnd: Ie({}, e, { value: Xg })
        });
      }
      0 > Yc && console.error(
        "disabledDepth fell below zero. This is a bug in React. Please file an issue."
      );
    }
    function Ue(e) {
      if (Dp === void 0)
        try {
          throw Error();
        } catch (a) {
          var t = a.stack.trim().match(/\n( *(at )?)/);
          Dp = t && t[1] || "", Dr = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + Dp + e + Dr;
    }
    function te(e, t) {
      if (!e || Wf) return "";
      var a = zr.get(e);
      if (a !== void 0) return a;
      Wf = !0, a = Error.prepareStackTrace, Error.prepareStackTrace = void 0;
      var i = null;
      i = L.H, L.H = null, Ve();
      try {
        var o = {
          DetermineComponentFrameRoot: function() {
            try {
              if (t) {
                var B = function() {
                  throw Error();
                };
                if (Object.defineProperty(B.prototype, "props", {
                  set: function() {
                    throw Error();
                  }
                }), typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(B, []);
                  } catch (ge) {
                    var K = ge;
                  }
                  Reflect.construct(e, [], B);
                } else {
                  try {
                    B.call();
                  } catch (ge) {
                    K = ge;
                  }
                  e.call(B.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (ge) {
                  K = ge;
                }
                (B = e()) && typeof B.catch == "function" && B.catch(function() {
                });
              }
            } catch (ge) {
              if (ge && K && typeof ge.stack == "string")
                return [ge.stack, K.stack];
            }
            return [null, null];
          }
        };
        o.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var f = Object.getOwnPropertyDescriptor(
          o.DetermineComponentFrameRoot,
          "name"
        );
        f && f.configurable && Object.defineProperty(
          o.DetermineComponentFrameRoot,
          "name",
          { value: "DetermineComponentFrameRoot" }
        );
        var d = o.DetermineComponentFrameRoot(), h = d[0], b = d[1];
        if (h && b) {
          var T = h.split(`
`), q = b.split(`
`);
          for (d = f = 0; f < T.length && !T[f].includes(
            "DetermineComponentFrameRoot"
          ); )
            f++;
          for (; d < q.length && !q[d].includes(
            "DetermineComponentFrameRoot"
          ); )
            d++;
          if (f === T.length || d === q.length)
            for (f = T.length - 1, d = q.length - 1; 1 <= f && 0 <= d && T[f] !== q[d]; )
              d--;
          for (; 1 <= f && 0 <= d; f--, d--)
            if (T[f] !== q[d]) {
              if (f !== 1 || d !== 1)
                do
                  if (f--, d--, 0 > d || T[f] !== q[d]) {
                    var Z = `
` + T[f].replace(
                      " at new ",
                      " at "
                    );
                    return e.displayName && Z.includes("<anonymous>") && (Z = Z.replace("<anonymous>", e.displayName)), typeof e == "function" && zr.set(e, Z), Z;
                  }
                while (1 <= f && 0 <= d);
              break;
            }
        }
      } finally {
        Wf = !1, L.H = i, _e(), Error.prepareStackTrace = a;
      }
      return T = (T = e ? e.displayName || e.name : "") ? Ue(T) : "", typeof e == "function" && zr.set(e, T), T;
    }
    function Te(e) {
      var t = Error.prepareStackTrace;
      if (Error.prepareStackTrace = void 0, e = e.stack, Error.prepareStackTrace = t, e.startsWith(`Error: react-stack-top-frame
`) && (e = e.slice(29)), t = e.indexOf(`
`), t !== -1 && (e = e.slice(t + 1)), t = e.indexOf("react_stack_bottom_frame"), t !== -1 && (t = e.lastIndexOf(
        `
`,
        t
      )), t !== -1)
        e = e.slice(0, t);
      else return "";
      return e;
    }
    function Ee(e) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Ue(e.type);
        case 16:
          return Ue("Lazy");
        case 13:
          return Ue("Suspense");
        case 19:
          return Ue("SuspenseList");
        case 0:
        case 15:
          return te(e.type, !1);
        case 11:
          return te(e.type.render, !1);
        case 1:
          return te(e.type, !0);
        case 31:
          return Ue("Activity");
        default:
          return "";
      }
    }
    function Be(e) {
      try {
        var t = "";
        do {
          t += Ee(e);
          var a = e._debugInfo;
          if (a)
            for (var i = a.length - 1; 0 <= i; i--) {
              var o = a[i];
              if (typeof o.name == "string") {
                var f = t, d = o.env, h = Ue(
                  o.name + (d ? " [" + d + "]" : "")
                );
                t = f + h;
              }
            }
          e = e.return;
        } while (e);
        return t;
      } catch (b) {
        return `
Error generating stack: ` + b.message + `
` + b.stack;
      }
    }
    function Ml(e) {
      return (e = e ? e.displayName || e.name : "") ? Ue(e) : "";
    }
    function Fe() {
      if (Rn === null) return null;
      var e = Rn._debugOwner;
      return e != null ? Et(e) : null;
    }
    function al() {
      if (Rn === null) return "";
      var e = Rn;
      try {
        var t = "";
        switch (e.tag === 6 && (e = e.return), e.tag) {
          case 26:
          case 27:
          case 5:
            t += Ue(e.type);
            break;
          case 13:
            t += Ue("Suspense");
            break;
          case 19:
            t += Ue("SuspenseList");
            break;
          case 31:
            t += Ue("Activity");
            break;
          case 30:
          case 0:
          case 15:
          case 1:
            e._debugOwner || t !== "" || (t += Ml(
              e.type
            ));
            break;
          case 11:
            e._debugOwner || t !== "" || (t += Ml(
              e.type.render
            ));
        }
        for (; e; )
          if (typeof e.tag == "number") {
            var a = e;
            e = a._debugOwner;
            var i = a._debugStack;
            e && i && (typeof i != "string" && (a._debugStack = i = Te(i)), i !== "" && (t += `
` + i));
          } else if (e.debugStack != null) {
            var o = e.debugStack;
            (e = e.owner) && o && (t += `
` + Te(o));
          } else break;
        var f = t;
      } catch (d) {
        f = `
Error generating stack: ` + d.message + `
` + d.stack;
      }
      return f;
    }
    function ue(e, t, a, i, o, f, d) {
      var h = Rn;
      Vt(e);
      try {
        return e !== null && e._debugTask ? e._debugTask.run(
          t.bind(null, a, i, o, f, d)
        ) : t(a, i, o, f, d);
      } finally {
        Vt(h);
      }
      throw Error(
        "runWithFiberInDEV should never be called in production. This is a bug in React."
      );
    }
    function Vt(e) {
      L.getCurrentStack = e === null ? null : al, un = !1, Rn = e;
    }
    function Qe(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return xe(e), e;
        default:
          return "";
      }
    }
    function bt(e) {
      var t = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
    }
    function na(e) {
      var t = bt(e) ? "checked" : "value", a = Object.getOwnPropertyDescriptor(
        e.constructor.prototype,
        t
      );
      xe(e[t]);
      var i = "" + e[t];
      if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
        var o = a.get, f = a.set;
        return Object.defineProperty(e, t, {
          configurable: !0,
          get: function() {
            return o.call(this);
          },
          set: function(d) {
            xe(d), i = "" + d, f.call(this, d);
          }
        }), Object.defineProperty(e, t, {
          enumerable: a.enumerable
        }), {
          getValue: function() {
            return i;
          },
          setValue: function(d) {
            xe(d), i = "" + d;
          },
          stopTracking: function() {
            e._valueTracker = null, delete e[t];
          }
        };
      }
    }
    function Dt(e) {
      e._valueTracker || (e._valueTracker = na(e));
    }
    function zt(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var a = t.getValue(), i = "";
      return e && (i = bt(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== a ? (t.setValue(e), !0) : !1;
    }
    function Sa(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function Ct(e) {
      return e.replace(
        S1,
        function(t) {
          return "\\" + t.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function Wt(e, t) {
      t.checked === void 0 || t.defaultChecked === void 0 || Op || (console.error(
        "%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components",
        Fe() || "A component",
        t.type
      ), Op = !0), t.value === void 0 || t.defaultValue === void 0 || zp || (console.error(
        "%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components",
        Fe() || "A component",
        t.type
      ), zp = !0);
    }
    function Pt(e, t, a, i, o, f, d, h) {
      e.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? (ae(d, "type"), e.type = d) : e.removeAttribute("type"), t != null ? d === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Qe(t)) : e.value !== "" + Qe(t) && (e.value = "" + Qe(t)) : d !== "submit" && d !== "reset" || e.removeAttribute("value"), t != null ? Ai(e, d, Qe(t)) : a != null ? Ai(e, d, Qe(a)) : i != null && e.removeAttribute("value"), o == null && f != null && (e.defaultChecked = !!f), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? (ae(h, "name"), e.name = "" + Qe(h)) : e.removeAttribute("name");
    }
    function xu(e, t, a, i, o, f, d, h) {
      if (f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (ae(f, "type"), e.type = f), t != null || a != null) {
        if (!(f !== "submit" && f !== "reset" || t != null))
          return;
        a = a != null ? "" + Qe(a) : "", t = t != null ? "" + Qe(t) : a, h || t === e.value || (e.value = t), e.defaultValue = t;
      }
      i = i ?? o, i = typeof i != "function" && typeof i != "symbol" && !!i, e.checked = h ? e.checked : !!i, e.defaultChecked = !!i, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (ae(d, "name"), e.name = d);
    }
    function Ai(e, t, a) {
      t === "number" && Sa(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
    }
    function Cl(e, t) {
      t.value == null && (typeof t.children == "object" && t.children !== null ? vr.Children.forEach(t.children, function(a) {
        a == null || typeof a == "string" || typeof a == "number" || typeof a == "bigint" || xp || (xp = !0, console.error(
          "Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."
        ));
      }) : t.dangerouslySetInnerHTML == null || jh || (jh = !0, console.error(
        "Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."
      ))), t.selected == null || Mp || (console.error(
        "Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."
      ), Mp = !0);
    }
    function yl() {
      var e = Fe();
      return e ? `

Check the render method of \`` + e + "`." : "";
    }
    function Hl(e, t, a, i) {
      if (e = e.options, t) {
        t = {};
        for (var o = 0; o < a.length; o++)
          t["$" + a[o]] = !0;
        for (a = 0; a < e.length; a++)
          o = t.hasOwnProperty("$" + e[a].value), e[a].selected !== o && (e[a].selected = o), o && i && (e[a].defaultSelected = !0);
      } else {
        for (a = "" + Qe(a), t = null, o = 0; o < e.length; o++) {
          if (e[o].value === a) {
            e[o].selected = !0, i && (e[o].defaultSelected = !0);
            return;
          }
          t !== null || e[o].disabled || (t = e[o]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function Ri(e, t) {
      for (e = 0; e < Or.length; e++) {
        var a = Or[e];
        if (t[a] != null) {
          var i = Le(t[a]);
          t.multiple && !i ? console.error(
            "The `%s` prop supplied to <select> must be an array if `multiple` is true.%s",
            a,
            yl()
          ) : !t.multiple && i && console.error(
            "The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s",
            a,
            yl()
          );
        }
      }
      t.value === void 0 || t.defaultValue === void 0 || _p || (console.error(
        "Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components"
      ), _p = !0);
    }
    function yn(e, t) {
      t.value === void 0 || t.defaultValue === void 0 || Vg || (console.error(
        "%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components",
        Fe() || "A component"
      ), Vg = !0), t.children != null && t.value == null && console.error(
        "Use the `defaultValue` or `value` props instead of setting children on <textarea>."
      );
    }
    function _u(e, t, a) {
      if (t != null && (t = "" + Qe(t), t !== e.value && (e.value = t), a == null)) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = a != null ? "" + Qe(a) : "";
    }
    function Za(e, t, a, i) {
      if (t == null) {
        if (i != null) {
          if (a != null)
            throw Error(
              "If you supply `defaultValue` on a <textarea>, do not pass children."
            );
          if (Le(i)) {
            if (1 < i.length)
              throw Error("<textarea> can only have at most one child.");
            i = i[0];
          }
          a = i;
        }
        a == null && (a = ""), t = a;
      }
      a = Qe(t), e.defaultValue = a, i = e.textContent, i === a && i !== "" && i !== null && (e.value = i);
    }
    function mn(e, t) {
      return e.serverProps === void 0 && e.serverTail.length === 0 && e.children.length === 1 && 3 < e.distanceFromLeaf && e.distanceFromLeaf > 15 - t ? mn(e.children[0], t) : e;
    }
    function Nl(e) {
      return "  " + "  ".repeat(e);
    }
    function ua(e) {
      return "+ " + "  ".repeat(e);
    }
    function Jc(e) {
      return "- " + "  ".repeat(e);
    }
    function Cy(e) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return e.type;
        case 16:
          return "Lazy";
        case 13:
          return "Suspense";
        case 19:
          return "SuspenseList";
        case 0:
        case 15:
          return e = e.type, e.displayName || e.name || null;
        case 11:
          return e = e.type.render, e.displayName || e.name || null;
        case 1:
          return e = e.type, e.displayName || e.name || null;
        default:
          return null;
      }
    }
    function Ta(e, t) {
      return Lg.test(e) ? (e = JSON.stringify(e), e.length > t - 2 ? 8 > t ? '{"..."}' : "{" + e.slice(0, t - 7) + '..."}' : "{" + e + "}") : e.length > t ? 5 > t ? '{"..."}' : e.slice(0, t - 3) + "..." : e;
    }
    function vs(e, t, a) {
      var i = 120 - 2 * a;
      if (t === null)
        return ua(a) + Ta(e, i) + `
`;
      if (typeof t == "string") {
        for (var o = 0; o < t.length && o < e.length && t.charCodeAt(o) === e.charCodeAt(o); o++) ;
        return o > i - 8 && 10 < o && (e = "..." + e.slice(o - 8), t = "..." + t.slice(o - 8)), ua(a) + Ta(e, i) + `
` + Jc(a) + Ta(t, i) + `
`;
      }
      return Nl(a) + Ta(e, i) + `
`;
    }
    function Hy(e) {
      return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/, function(t, a) {
        return a;
      });
    }
    function ac(e, t) {
      switch (typeof e) {
        case "string":
          return e = JSON.stringify(e), e.length > t ? 5 > t ? '"..."' : e.slice(0, t - 4) + '..."' : e;
        case "object":
          if (e === null) return "null";
          if (Le(e)) return "[...]";
          if (e.$$typeof === _c)
            return (t = oe(e.type)) ? "<" + t + ">" : "<...>";
          var a = Hy(e);
          if (a === "Object") {
            a = "", t -= 2;
            for (var i in e)
              if (e.hasOwnProperty(i)) {
                var o = JSON.stringify(i);
                if (o !== '"' + i + '"' && (i = o), t -= i.length - 2, o = ac(
                  e[i],
                  15 > t ? t : 15
                ), t -= o.length, 0 > t) {
                  a += a === "" ? "..." : ", ...";
                  break;
                }
                a += (a === "" ? "" : ",") + i + ":" + o;
              }
            return "{" + a + "}";
          }
          return a;
        case "function":
          return (t = e.displayName || e.name) ? "function " + t : "function";
        default:
          return String(e);
      }
    }
    function Kc(e, t) {
      return typeof e != "string" || Lg.test(e) ? "{" + ac(e, t - 2) + "}" : e.length > t - 2 ? 5 > t ? '"..."' : '"' + e.slice(0, t - 5) + '..."' : '"' + e + '"';
    }
    function Po(e, t, a) {
      var i = 120 - a.length - e.length, o = [], f;
      for (f in t)
        if (t.hasOwnProperty(f) && f !== "children") {
          var d = Kc(
            t[f],
            120 - a.length - f.length - 1
          );
          i -= f.length + d.length + 2, o.push(f + "=" + d);
        }
      return o.length === 0 ? a + "<" + e + `>
` : 0 < i ? a + "<" + e + " " + o.join(" ") + `>
` : a + "<" + e + `
` + a + "  " + o.join(`
` + a + "  ") + `
` + a + `>
`;
    }
    function l1(e, t, a) {
      var i = "", o = Ie({}, t), f;
      for (f in e)
        if (e.hasOwnProperty(f)) {
          delete o[f];
          var d = 120 - 2 * a - f.length - 2, h = ac(e[f], d);
          t.hasOwnProperty(f) ? (d = ac(t[f], d), i += ua(a) + f + ": " + h + `
`, i += Jc(a) + f + ": " + d + `
`) : i += ua(a) + f + ": " + h + `
`;
        }
      for (var b in o)
        o.hasOwnProperty(b) && (e = ac(
          o[b],
          120 - 2 * a - b.length - 2
        ), i += Jc(a) + b + ": " + e + `
`);
      return i;
    }
    function Gn(e, t, a, i) {
      var o = "", f = /* @__PURE__ */ new Map();
      for (T in a)
        a.hasOwnProperty(T) && f.set(
          T.toLowerCase(),
          T
        );
      if (f.size === 1 && f.has("children"))
        o += Po(
          e,
          t,
          Nl(i)
        );
      else {
        for (var d in t)
          if (t.hasOwnProperty(d) && d !== "children") {
            var h = 120 - 2 * (i + 1) - d.length - 1, b = f.get(d.toLowerCase());
            if (b !== void 0) {
              f.delete(d.toLowerCase());
              var T = t[d];
              b = a[b];
              var q = Kc(
                T,
                h
              );
              h = Kc(
                b,
                h
              ), typeof T == "object" && T !== null && typeof b == "object" && b !== null && Hy(T) === "Object" && Hy(b) === "Object" && (2 < Object.keys(T).length || 2 < Object.keys(b).length || -1 < q.indexOf("...") || -1 < h.indexOf("...")) ? o += Nl(i + 1) + d + `={{
` + l1(
                T,
                b,
                i + 2
              ) + Nl(i + 1) + `}}
` : (o += ua(i + 1) + d + "=" + q + `
`, o += Jc(i + 1) + d + "=" + h + `
`);
            } else
              o += Nl(i + 1) + d + "=" + Kc(t[d], h) + `
`;
          }
        f.forEach(function(Z) {
          if (Z !== "children") {
            var B = 120 - 2 * (i + 1) - Z.length - 1;
            o += Jc(i + 1) + Z + "=" + Kc(a[Z], B) + `
`;
          }
        }), o = o === "" ? Nl(i) + "<" + e + `>
` : Nl(i) + "<" + e + `
` + o + Nl(i) + `>
`;
      }
      return e = a.children, t = t.children, typeof e == "string" || typeof e == "number" || typeof e == "bigint" ? (f = "", (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (f = "" + t), o += vs(f, "" + e, i + 1)) : (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (o = e == null ? o + vs("" + t, null, i + 1) : o + vs("" + t, void 0, i + 1)), o;
    }
    function id(e, t) {
      var a = Cy(e);
      if (a === null) {
        for (a = "", e = e.child; e; )
          a += id(e, t), e = e.sibling;
        return a;
      }
      return Nl(t) + "<" + a + `>
`;
    }
    function cd(e, t) {
      var a = mn(e, t);
      if (a !== e && (e.children.length !== 1 || e.children[0] !== a))
        return Nl(t) + `...
` + cd(a, t + 1);
      a = "";
      var i = e.fiber._debugInfo;
      if (i)
        for (var o = 0; o < i.length; o++) {
          var f = i[o].name;
          typeof f == "string" && (a += Nl(t) + "<" + f + `>
`, t++);
        }
      if (i = "", o = e.fiber.pendingProps, e.fiber.tag === 6)
        i = vs(o, e.serverProps, t), t++;
      else if (f = Cy(e.fiber), f !== null)
        if (e.serverProps === void 0) {
          i = t;
          var d = 120 - 2 * i - f.length - 2, h = "";
          for (T in o)
            if (o.hasOwnProperty(T) && T !== "children") {
              var b = Kc(o[T], 15);
              if (d -= T.length + b.length + 2, 0 > d) {
                h += " ...";
                break;
              }
              h += " " + T + "=" + b;
            }
          i = Nl(i) + "<" + f + h + `>
`, t++;
        } else
          e.serverProps === null ? (i = Po(
            f,
            o,
            ua(t)
          ), t++) : typeof e.serverProps == "string" ? console.error(
            "Should not have matched a non HostText fiber to a Text node. This is a bug in React."
          ) : (i = Gn(
            f,
            o,
            e.serverProps,
            t
          ), t++);
      var T = "";
      for (o = e.fiber.child, f = 0; o && f < e.children.length; )
        d = e.children[f], d.fiber === o ? (T += cd(d, t), f++) : T += id(o, t), o = o.sibling;
      for (o && 0 < e.children.length && (T += Nl(t) + `...
`), o = e.serverTail, e.serverProps === null && t--, e = 0; e < o.length; e++)
        f = o[e], T = typeof f == "string" ? T + (Jc(t) + Ta(f, 120 - 2 * t) + `
`) : T + Po(
          f.type,
          f.props,
          Jc(t)
        );
      return a + i + T;
    }
    function bs(e) {
      try {
        return `

` + cd(e, 0);
      } catch {
        return "";
      }
    }
    function kc(e, t, a) {
      for (var i = t, o = null, f = 0; i; )
        i === e && (f = 0), o = {
          fiber: i,
          children: o !== null ? [o] : [],
          serverProps: i === t ? a : i === e ? null : void 0,
          serverTail: [],
          distanceFromLeaf: f
        }, f++, i = i.return;
      return o !== null ? bs(o).replaceAll(/^[+-]/gm, ">") : "";
    }
    function Ny(e, t) {
      var a = Ie({}, e || Hp), i = { tag: t };
      return Qh.indexOf(t) !== -1 && (a.aTagInScope = null, a.buttonTagInScope = null, a.nobrTagInScope = null), Zh.indexOf(t) !== -1 && (a.pTagInButtonScope = null), Up.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (a.listItemTagAutoclosing = null, a.dlItemTagAutoclosing = null), a.current = i, t === "form" && (a.formTag = i), t === "a" && (a.aTagInScope = i), t === "button" && (a.buttonTagInScope = i), t === "nobr" && (a.nobrTagInScope = i), t === "p" && (a.pTagInButtonScope = i), t === "li" && (a.listItemTagAutoclosing = i), (t === "dd" || t === "dt") && (a.dlItemTagAutoclosing = i), t === "#document" || t === "html" ? a.containerTagInScope = null : a.containerTagInScope || (a.containerTagInScope = i), e !== null || t !== "#document" && t !== "html" && t !== "body" ? a.implicitRootScope === !0 && (a.implicitRootScope = !1) : a.implicitRootScope = !0, a;
    }
    function By(e, t, a) {
      switch (t) {
        case "select":
          return e === "hr" || e === "option" || e === "optgroup" || e === "script" || e === "template" || e === "#text";
        case "optgroup":
          return e === "option" || e === "#text";
        case "option":
          return e === "#text";
        case "tr":
          return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
        case "tbody":
        case "thead":
        case "tfoot":
          return e === "tr" || e === "style" || e === "script" || e === "template";
        case "colgroup":
          return e === "col" || e === "template";
        case "table":
          return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
        case "head":
          return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
        case "html":
          if (a) break;
          return e === "head" || e === "body" || e === "frameset";
        case "frameset":
          return e === "frame";
        case "#document":
          if (!a) return e === "html";
      }
      switch (e) {
        case "h1":
        case "h2":
        case "h3":
        case "h4":
        case "h5":
        case "h6":
          return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
        case "rp":
        case "rt":
          return Cp.indexOf(t) === -1;
        case "caption":
        case "col":
        case "colgroup":
        case "frameset":
        case "frame":
        case "tbody":
        case "td":
        case "tfoot":
        case "th":
        case "thead":
        case "tr":
          return t == null;
        case "head":
          return a || t === null;
        case "html":
          return a && t === "#document" || t === null;
        case "body":
          return a && (t === "#document" || t === "html") || t === null;
      }
      return !0;
    }
    function ef(e, t) {
      switch (e) {
        case "address":
        case "article":
        case "aside":
        case "blockquote":
        case "center":
        case "details":
        case "dialog":
        case "dir":
        case "div":
        case "dl":
        case "fieldset":
        case "figcaption":
        case "figure":
        case "footer":
        case "header":
        case "hgroup":
        case "main":
        case "menu":
        case "nav":
        case "ol":
        case "p":
        case "section":
        case "summary":
        case "ul":
        case "pre":
        case "listing":
        case "table":
        case "hr":
        case "xmp":
        case "h1":
        case "h2":
        case "h3":
        case "h4":
        case "h5":
        case "h6":
          return t.pTagInButtonScope;
        case "form":
          return t.formTag || t.pTagInButtonScope;
        case "li":
          return t.listItemTagAutoclosing;
        case "dd":
        case "dt":
          return t.dlItemTagAutoclosing;
        case "button":
          return t.buttonTagInScope;
        case "a":
          return t.aTagInScope;
        case "nobr":
          return t.nobrTagInScope;
      }
      return null;
    }
    function V0(e, t) {
      for (; e; ) {
        switch (e.tag) {
          case 5:
          case 26:
          case 27:
            if (e.type === t) return e;
        }
        e = e.return;
      }
      return null;
    }
    function od(e, t) {
      t = t || Hp;
      var a = t.current;
      if (t = (a = By(
        e,
        a && a.tag,
        t.implicitRootScope
      ) ? null : a) ? null : ef(e, t), t = a || t, !t) return !0;
      var i = t.tag;
      if (t = String(!!a) + "|" + e + "|" + i, Ff[t]) return !1;
      Ff[t] = !0;
      var o = (t = Rn) ? V0(t.return, i) : null, f = t !== null && o !== null ? kc(o, t, null) : "", d = "<" + e + ">";
      return a ? (a = "", i === "table" && e === "tr" && (a += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), console.error(
        `In HTML, %s cannot be a child of <%s>.%s
This will cause a hydration error.%s`,
        d,
        i,
        a,
        f
      )) : console.error(
        `In HTML, %s cannot be a descendant of <%s>.
This will cause a hydration error.%s`,
        d,
        i,
        f
      ), t && (e = t.return, o === null || e === null || o === e && e._debugOwner === t._debugOwner || ue(o, function() {
        console.error(
          `<%s> cannot contain a nested %s.
See this log for the ancestor stack trace.`,
          i,
          d
        );
      })), !1;
    }
    function Ss(e, t, a) {
      if (a || By("#text", t, !1))
        return !0;
      if (a = "#text|" + t, Ff[a]) return !1;
      Ff[a] = !0;
      var i = (a = Rn) ? V0(a, t) : null;
      return a = a !== null && i !== null ? kc(
        i,
        a,
        a.tag !== 6 ? { children: null } : null
      ) : "", /\S/.test(e) ? console.error(
        `In HTML, text nodes cannot be a child of <%s>.
This will cause a hydration error.%s`,
        t,
        a
      ) : console.error(
        `In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.
This will cause a hydration error.%s`,
        t,
        a
      ), !1;
    }
    function $c(e, t) {
      if (t) {
        var a = e.firstChild;
        if (a && a === e.lastChild && a.nodeType === 3) {
          a.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    function a1(e) {
      return e.replace(qc, function(t, a) {
        return a.toUpperCase();
      });
    }
    function L0(e, t, a) {
      var i = t.indexOf("--") === 0;
      i || (-1 < t.indexOf("-") ? Bo.hasOwnProperty(t) && Bo[t] || (Bo[t] = !0, console.error(
        "Unsupported style property %s. Did you mean %s?",
        t,
        a1(t.replace(xr, "ms-"))
      )) : Mr.test(t) ? Bo.hasOwnProperty(t) && Bo[t] || (Bo[t] = !0, console.error(
        "Unsupported vendor-prefixed style property %s. Did you mean %s?",
        t,
        t.charAt(0).toUpperCase() + t.slice(1)
      )) : !jg.test(a) || Yo.hasOwnProperty(a) && Yo[a] || (Yo[a] = !0, console.error(
        `Style property values shouldn't contain a semicolon. Try "%s: %s" instead.`,
        t,
        a.replace(jg, "")
      )), typeof a == "number" && (isNaN(a) ? Qg || (Qg = !0, console.error(
        "`NaN` is an invalid value for the `%s` css style property.",
        t
      )) : isFinite(a) || Np || (Np = !0, console.error(
        "`Infinity` is an invalid value for the `%s` css style property.",
        t
      )))), a == null || typeof a == "boolean" || a === "" ? i ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : i ? e.setProperty(t, a) : typeof a != "number" || a === 0 || _r.has(t) ? t === "float" ? e.cssFloat = a : (Se(a, t), e[t] = ("" + a).trim()) : e[t] = a + "px";
    }
    function Ts(e, t, a) {
      if (t != null && typeof t != "object")
        throw Error(
          "The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX."
        );
      if (t && Object.freeze(t), e = e.style, a != null) {
        if (t) {
          var i = {};
          if (a) {
            for (var o in a)
              if (a.hasOwnProperty(o) && !t.hasOwnProperty(o))
                for (var f = ii[o] || [o], d = 0; d < f.length; d++)
                  i[f[d]] = o;
          }
          for (var h in t)
            if (t.hasOwnProperty(h) && (!a || a[h] !== t[h]))
              for (o = ii[h] || [h], f = 0; f < o.length; f++)
                i[o[f]] = h;
          h = {};
          for (var b in t)
            for (o = ii[b] || [b], f = 0; f < o.length; f++)
              h[o[f]] = b;
          b = {};
          for (var T in i)
            if (o = i[T], (f = h[T]) && o !== f && (d = o + "," + f, !b[d])) {
              b[d] = !0, d = console;
              var q = t[o];
              d.error.call(
                d,
                "%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.",
                q == null || typeof q == "boolean" || q === "" ? "Removing" : "Updating",
                o,
                f
              );
            }
        }
        for (var Z in a)
          !a.hasOwnProperty(Z) || t != null && t.hasOwnProperty(Z) || (Z.indexOf("--") === 0 ? e.setProperty(Z, "") : Z === "float" ? e.cssFloat = "" : e[Z] = "");
        for (var B in t)
          T = t[B], t.hasOwnProperty(B) && a[B] !== T && L0(e, B, T);
      } else
        for (i in t)
          t.hasOwnProperty(i) && L0(e, i, t[i]);
    }
    function Wc(e) {
      if (e.indexOf("-") === -1) return !1;
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    function fd(e) {
      return Jh.get(e) || e;
    }
    function tf(e, t) {
      if (Zi.call(ci, t) && ci[t])
        return !0;
      if (Kh.test(t)) {
        if (e = "aria-" + t.slice(4).toLowerCase(), e = Bp.hasOwnProperty(e) ? e : null, e == null)
          return console.error(
            "Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.",
            t
          ), ci[t] = !0;
        if (t !== e)
          return console.error(
            "Invalid ARIA attribute `%s`. Did you mean `%s`?",
            t,
            e
          ), ci[t] = !0;
      }
      if (Yp.test(t)) {
        if (e = t.toLowerCase(), e = Bp.hasOwnProperty(e) ? e : null, e == null) return ci[t] = !0, !1;
        t !== e && (console.error(
          "Unknown ARIA attribute `%s`. Did you mean `%s`?",
          t,
          e
        ), ci[t] = !0);
      }
      return !0;
    }
    function lf(e, t) {
      var a = [], i;
      for (i in t)
        tf(e, i) || a.push(i);
      t = a.map(function(o) {
        return "`" + o + "`";
      }).join(", "), a.length === 1 ? console.error(
        "Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props",
        t,
        e
      ) : 1 < a.length && console.error(
        "Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props",
        t,
        e
      );
    }
    function j0(e, t, a, i) {
      if (Zi.call(Ga, t) && Ga[t])
        return !0;
      var o = t.toLowerCase();
      if (o === "onfocusin" || o === "onfocusout")
        return console.error(
          "React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."
        ), Ga[t] = !0;
      if (typeof a == "function" && (e === "form" && t === "action" || e === "input" && t === "formAction" || e === "button" && t === "formAction"))
        return !0;
      if (i != null) {
        if (e = i.possibleRegistrationNames, i.registrationNameDependencies.hasOwnProperty(t))
          return !0;
        if (i = e.hasOwnProperty(o) ? e[o] : null, i != null)
          return console.error(
            "Invalid event handler property `%s`. Did you mean `%s`?",
            t,
            i
          ), Ga[t] = !0;
        if (Cr.test(t))
          return console.error(
            "Unknown event handler property `%s`. It will be ignored.",
            t
          ), Ga[t] = !0;
      } else if (Cr.test(t))
        return l.test(t) && console.error(
          "Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.",
          t
        ), Ga[t] = !0;
      if (n.test(t) || u.test(t)) return !0;
      if (o === "innerhtml")
        return console.error(
          "Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."
        ), Ga[t] = !0;
      if (o === "aria")
        return console.error(
          "The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."
        ), Ga[t] = !0;
      if (o === "is" && a !== null && a !== void 0 && typeof a != "string")
        return console.error(
          "Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.",
          typeof a
        ), Ga[t] = !0;
      if (typeof a == "number" && isNaN(a))
        return console.error(
          "Received NaN for the `%s` attribute. If this is expected, cast the value to a string.",
          t
        ), Ga[t] = !0;
      if (qo.hasOwnProperty(o)) {
        if (o = qo[o], o !== t)
          return console.error(
            "Invalid DOM property `%s`. Did you mean `%s`?",
            t,
            o
          ), Ga[t] = !0;
      } else if (t !== o)
        return console.error(
          "React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.",
          t,
          o
        ), Ga[t] = !0;
      switch (t) {
        case "dangerouslySetInnerHTML":
        case "children":
        case "style":
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          return !0;
        case "innerText":
        case "textContent":
          return !0;
      }
      switch (typeof a) {
        case "boolean":
          switch (t) {
            case "autoFocus":
            case "checked":
            case "multiple":
            case "muted":
            case "selected":
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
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
            case "capture":
            case "download":
            case "inert":
              return !0;
            default:
              return o = t.toLowerCase().slice(0, 5), o === "data-" || o === "aria-" ? !0 : (a ? console.error(
                'Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.',
                a,
                t,
                t,
                a,
                t
              ) : console.error(
                'Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.',
                a,
                t,
                t,
                a,
                t,
                t,
                t
              ), Ga[t] = !0);
          }
        case "function":
        case "symbol":
          return Ga[t] = !0, !1;
        case "string":
          if (a === "false" || a === "true") {
            switch (t) {
              case "checked":
              case "selected":
              case "multiple":
              case "muted":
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
              case "inert":
                break;
              default:
                return !0;
            }
            console.error(
              "Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?",
              a,
              t,
              a === "false" ? "The browser will interpret it as a truthy value." : 'Although this works, it will not work as expected if you pass the string "false".',
              t,
              a
            ), Ga[t] = !0;
          }
      }
      return !0;
    }
    function Yy(e, t, a) {
      var i = [], o;
      for (o in t)
        j0(e, o, t[o], a) || i.push(o);
      t = i.map(function(f) {
        return "`" + f + "`";
      }).join(", "), i.length === 1 ? console.error(
        "Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ",
        t,
        e
      ) : 1 < i.length && console.error(
        "Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior ",
        t,
        e
      );
    }
    function af(e) {
      return c.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function Fc(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    function Uu(e) {
      var t = _l(e);
      if (t && (e = t.stateNode)) {
        var a = e[nn] || null;
        e: switch (e = t.stateNode, t.type) {
          case "input":
            if (Pt(
              e,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name
            ), t = a.name, a.type === "radio" && t != null) {
              for (a = e; a.parentNode; ) a = a.parentNode;
              for (ae(t, "name"), a = a.querySelectorAll(
                'input[name="' + Ct(
                  "" + t
                ) + '"][type="radio"]'
              ), t = 0; t < a.length; t++) {
                var i = a[t];
                if (i !== e && i.form === e.form) {
                  var o = i[nn] || null;
                  if (!o)
                    throw Error(
                      "ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported."
                    );
                  Pt(
                    i,
                    o.value,
                    o.defaultValue,
                    o.defaultValue,
                    o.checked,
                    o.defaultChecked,
                    o.type,
                    o.name
                  );
                }
              }
              for (t = 0; t < a.length; t++)
                i = a[t], i.form === e.form && zt(i);
            }
            break e;
          case "textarea":
            _u(e, a.value, a.defaultValue);
            break e;
          case "select":
            t = a.value, t != null && Hl(e, !!a.multiple, t, !1);
        }
      }
    }
    function sd(e, t, a) {
      if (g) return e(t, a);
      g = !0;
      try {
        var i = e(t);
        return i;
      } finally {
        if (g = !1, (r !== null || y !== null) && (Ao(), r && (t = r, e = y, y = r = null, Uu(t), e)))
          for (t = 0; t < e.length; t++) Uu(e[t]);
      }
    }
    function Di(e, t) {
      var a = e.stateNode;
      if (a === null) return null;
      var i = a[nn] || null;
      if (i === null) return null;
      a = i[t];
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
          (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
          break e;
        default:
          e = !1;
      }
      if (e) return null;
      if (a && typeof a != "function")
        throw Error(
          "Expected `" + t + "` listener to be a function, instead got a value of `" + typeof a + "` type."
        );
      return a;
    }
    function zi() {
      if (w) return w;
      var e, t = Y, a = t.length, i, o = "value" in F ? F.value : F.textContent, f = o.length;
      for (e = 0; e < a && t[e] === o[e]; e++) ;
      var d = a - e;
      for (i = 1; i <= d && t[a - i] === o[f - i]; i++) ;
      return w = o.slice(e, 1 < i ? 1 - i : void 0);
    }
    function nf(e) {
      var t = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function Ic() {
      return !0;
    }
    function qy() {
      return !1;
    }
    function ia(e) {
      function t(a, i, o, f, d) {
        this._reactName = a, this._targetInst = o, this.type = i, this.nativeEvent = f, this.target = d, this.currentTarget = null;
        for (var h in e)
          e.hasOwnProperty(h) && (a = e[h], this[h] = a ? a(f) : f[h]);
        return this.isDefaultPrevented = (f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1) ? Ic : qy, this.isPropagationStopped = qy, this;
      }
      return Ie(t.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Ic);
        },
        stopPropagation: function() {
          var a = this.nativeEvent;
          a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Ic);
        },
        persist: function() {
        },
        isPersistent: Ic
      }), t;
    }
    function rd(e) {
      var t = this.nativeEvent;
      return t.getModifierState ? t.getModifierState(e) : (e = $2[e]) ? !!t[e] : !1;
    }
    function dd() {
      return rd;
    }
    function Ba(e, t) {
      switch (e) {
        case "keyup":
          return cE.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== kb;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function nc(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    function hd(e, t) {
      switch (e) {
        case "compositionend":
          return nc(t);
        case "keypress":
          return t.which !== Wb ? null : (Ib = !0, Fb);
        case "textInput":
          return e = t.data, e === Fb && Ib ? null : e;
        default:
          return null;
      }
    }
    function Es(e, t) {
      if (kh)
        return e === "compositionend" || !E1 && Ba(e, t) ? (e = zi(), w = Y = F = null, kh = !1, e) : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
              return t.char;
            if (t.which)
              return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return $b && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    function Q0(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!fE[e.type] : t === "textarea";
    }
    function wy(e) {
      if (!R) return !1;
      e = "on" + e;
      var t = e in document;
      return t || (t = document.createElement("div"), t.setAttribute(e, "return;"), t = typeof t[e] == "function"), t;
    }
    function yd(e, t, a, i) {
      r ? y ? y.push(i) : y = [i] : r = i, t = fr(t, "onChange"), 0 < t.length && (a = new ze(
        "onChange",
        "change",
        null,
        a,
        i
      ), e.push({ event: a, listeners: t }));
    }
    function As(e) {
      Iu(e, 0);
    }
    function Pc(e) {
      var t = Ha(e);
      if (zt(t)) return e;
    }
    function Gy(e, t) {
      if (e === "change") return t;
    }
    function Z0() {
      Gp && (Gp.detachEvent("onpropertychange", J0), Xp = Gp = null);
    }
    function J0(e) {
      if (e.propertyName === "value" && Pc(Xp)) {
        var t = [];
        yd(
          t,
          Xp,
          e,
          Fc(e)
        ), sd(As, t);
      }
    }
    function n1(e, t, a) {
      e === "focusin" ? (Z0(), Gp = t, Xp = a, Gp.attachEvent("onpropertychange", J0)) : e === "focusout" && Z0();
    }
    function Xy(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Pc(Xp);
    }
    function u1(e, t) {
      if (e === "click") return Pc(t);
    }
    function i1(e, t) {
      if (e === "input" || e === "change")
        return Pc(t);
    }
    function c1(e, t) {
      return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    function Rs(e, t) {
      if (Dn(e, t)) return !0;
      if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
      var a = Object.keys(e), i = Object.keys(t);
      if (a.length !== i.length) return !1;
      for (i = 0; i < a.length; i++) {
        var o = a[i];
        if (!Zi.call(t, o) || !Dn(e[o], t[o]))
          return !1;
      }
      return !0;
    }
    function K0(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function Vy(e, t) {
      var a = K0(e);
      e = 0;
      for (var i; a; ) {
        if (a.nodeType === 3) {
          if (i = e + a.textContent.length, e <= t && i >= t)
            return { node: a, offset: t - e };
          e = i;
        }
        e: {
          for (; a; ) {
            if (a.nextSibling) {
              a = a.nextSibling;
              break e;
            }
            a = a.parentNode;
          }
          a = void 0;
        }
        a = K0(a);
      }
    }
    function k0(e, t) {
      return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? k0(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
    }
    function $0(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var t = Sa(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var a = typeof t.contentWindow.location.href == "string";
        } catch {
          a = !1;
        }
        if (a) e = t.contentWindow;
        else break;
        t = Sa(e.document);
      }
      return t;
    }
    function Ly(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
    }
    function W0(e, t, a) {
      var i = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      R1 || $h == null || $h !== Sa(i) || (i = $h, "selectionStart" in i && Ly(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
        anchorNode: i.anchorNode,
        anchorOffset: i.anchorOffset,
        focusNode: i.focusNode,
        focusOffset: i.focusOffset
      }), Vp && Rs(Vp, i) || (Vp = i, i = fr(A1, "onSelect"), 0 < i.length && (t = new ze(
        "onSelect",
        "select",
        null,
        t,
        a
      ), e.push({ event: t, listeners: i }), t.target = $h)));
    }
    function Oi(e, t) {
      var a = {};
      return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
    }
    function eo(e) {
      if (D1[e]) return D1[e];
      if (!Wh[e]) return e;
      var t = Wh[e], a;
      for (a in t)
        if (t.hasOwnProperty(a) && a in eS)
          return D1[e] = t[a];
      return e;
    }
    function iu(e, t) {
      uS.set(e, t), Xe(t, [e]);
    }
    function pn(e, t) {
      if (typeof e == "object" && e !== null) {
        var a = O1.get(e);
        return a !== void 0 ? a : (t = {
          value: e,
          source: t,
          stack: Be(t)
        }, O1.set(e, t), t);
      }
      return {
        value: e,
        source: t,
        stack: Be(t)
      };
    }
    function Ds() {
      for (var e = Fh, t = M1 = Fh = 0; t < e; ) {
        var a = oi[t];
        oi[t++] = null;
        var i = oi[t];
        oi[t++] = null;
        var o = oi[t];
        oi[t++] = null;
        var f = oi[t];
        if (oi[t++] = null, i !== null && o !== null) {
          var d = i.pending;
          d === null ? o.next = o : (o.next = d.next, d.next = o), i.pending = o;
        }
        f !== 0 && F0(a, o, f);
      }
    }
    function md(e, t, a, i) {
      oi[Fh++] = e, oi[Fh++] = t, oi[Fh++] = a, oi[Fh++] = i, M1 |= i, e.lanes |= i, e = e.alternate, e !== null && (e.lanes |= i);
    }
    function jy(e, t, a, i) {
      return md(e, t, a, i), pd(e);
    }
    function Ja(e, t) {
      return md(e, null, null, t), pd(e);
    }
    function F0(e, t, a) {
      e.lanes |= a;
      var i = e.alternate;
      i !== null && (i.lanes |= a);
      for (var o = !1, f = e.return; f !== null; )
        f.childLanes |= a, i = f.alternate, i !== null && (i.childLanes |= a), f.tag === 22 && (e = f.stateNode, e === null || e._visibility & Zg || (o = !0)), e = f, f = f.return;
      return e.tag === 3 ? (f = e.stateNode, o && t !== null && (o = 31 - Da(a), e = f.hiddenUpdates, i = e[o], i === null ? e[o] = [t] : i.push(t), t.lane = a | 536870912), f) : null;
    }
    function pd(e) {
      if (f0 > CE)
        throw Zr = f0 = 0, s0 = nb = null, Error(
          "Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops."
        );
      Zr > HE && (Zr = 0, s0 = null, console.error(
        "Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render."
      )), e.alternate === null && (e.flags & 4098) !== 0 && vu(e);
      for (var t = e, a = t.return; a !== null; )
        t.alternate === null && (t.flags & 4098) !== 0 && vu(e), t = a, a = t.return;
      return t.tag === 3 ? t.stateNode : null;
    }
    function to(e) {
      if (fi === null) return e;
      var t = fi(e);
      return t === void 0 ? e : t.current;
    }
    function Qy(e) {
      if (fi === null) return e;
      var t = fi(e);
      return t === void 0 ? e != null && typeof e.render == "function" && (t = to(e.render), e.render !== t) ? (t = { $$typeof: ji, render: t }, e.displayName !== void 0 && (t.displayName = e.displayName), t) : e : t.current;
    }
    function I0(e, t) {
      if (fi === null) return !1;
      var a = e.elementType;
      t = t.type;
      var i = !1, o = typeof t == "object" && t !== null ? t.$$typeof : null;
      switch (e.tag) {
        case 1:
          typeof t == "function" && (i = !0);
          break;
        case 0:
          (typeof t == "function" || o === An) && (i = !0);
          break;
        case 11:
          (o === ji || o === An) && (i = !0);
          break;
        case 14:
        case 15:
          (o === Sr || o === An) && (i = !0);
          break;
        default:
          return !1;
      }
      return !!(i && (e = fi(a), e !== void 0 && e === fi(t)));
    }
    function P0(e) {
      fi !== null && typeof WeakSet == "function" && (Ih === null && (Ih = /* @__PURE__ */ new WeakSet()), Ih.add(e));
    }
    function zs(e, t, a) {
      var i = e.alternate, o = e.child, f = e.sibling, d = e.tag, h = e.type, b = null;
      switch (d) {
        case 0:
        case 15:
        case 1:
          b = h;
          break;
        case 11:
          b = h.render;
      }
      if (fi === null)
        throw Error("Expected resolveFamily to be set during hot reload.");
      var T = !1;
      h = !1, b !== null && (b = fi(b), b !== void 0 && (a.has(b) ? h = !0 : t.has(b) && (d === 1 ? h = !0 : T = !0))), Ih !== null && (Ih.has(e) || i !== null && Ih.has(i)) && (h = !0), h && (e._debugNeedsRemount = !0), (h || T) && (i = Ja(e, 2), i !== null && gl(i, e, 2)), o === null || h || zs(
        o,
        t,
        a
      ), f !== null && zs(
        f,
        t,
        a
      );
    }
    function Os(e, t, a, i) {
      this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null, this.actualDuration = -0, this.actualStartTime = -1.1, this.treeBaseDuration = this.selfBaseDuration = -0, this._debugTask = this._debugStack = this._debugOwner = this._debugInfo = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, cS || typeof Object.preventExtensions != "function" || Object.preventExtensions(this);
    }
    function Zy(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function Cu(e, t) {
      var a = e.alternate;
      switch (a === null ? (a = P(
        e.tag,
        t,
        e.key,
        e.mode
      ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a._debugOwner = e._debugOwner, a._debugStack = e._debugStack, a._debugTask = e._debugTask, a._debugHookTypes = e._debugHookTypes, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null, a.actualDuration = -0, a.actualStartTime = -1.1), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext,
        _debugThenableState: t._debugThenableState
      }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a.selfBaseDuration = e.selfBaseDuration, a.treeBaseDuration = e.treeBaseDuration, a._debugInfo = e._debugInfo, a._debugNeedsRemount = e._debugNeedsRemount, a.tag) {
        case 0:
        case 15:
          a.type = to(e.type);
          break;
        case 1:
          a.type = to(e.type);
          break;
        case 11:
          a.type = Qy(e.type);
      }
      return a;
    }
    function Jy(e, t) {
      e.flags &= 65011714;
      var a = e.alternate;
      return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext,
        _debugThenableState: t._debugThenableState
      }, e.selfBaseDuration = a.selfBaseDuration, e.treeBaseDuration = a.treeBaseDuration), e;
    }
    function gd(e, t, a, i, o, f) {
      var d = 0, h = e;
      if (typeof e == "function")
        Zy(e) && (d = 1), h = to(h);
      else if (typeof e == "string")
        d = M(), d = wf(e, a, d) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case bp:
            return t = P(31, a, t, o), t.elementType = bp, t.lanes = f, t;
          case Je:
            return uc(
              a.children,
              o,
              f,
              t
            );
          case Xf:
            d = 8, o |= cn, o |= Wi;
            break;
          case Vf:
            return e = a, i = o, typeof e.id != "string" && console.error(
              'Profiler must specify an "id" of type `string` as a prop. Received the type `%s` instead.',
              typeof e.id
            ), t = P(12, e, t, i | Xa), t.elementType = Vf, t.lanes = f, t.stateNode = { effectDuration: 0, passiveEffectDuration: 0 }, t;
          case Lf:
            return t = P(13, a, t, o), t.elementType = Lf, t.lanes = f, t;
          case Uc:
            return t = P(19, a, t, o), t.elementType = Uc, t.lanes = f, t;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case vp:
                case In:
                  d = 10;
                  break e;
                case Ch:
                  d = 9;
                  break e;
                case ji:
                  d = 11, h = Qy(h);
                  break e;
                case Sr:
                  d = 14;
                  break e;
                case An:
                  d = 16, h = null;
                  break e;
              }
            h = "", (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (h += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports."), e === null ? a = "null" : Le(e) ? a = "array" : e !== void 0 && e.$$typeof === _c ? (a = "<" + (oe(e.type) || "Unknown") + " />", h = " Did you accidentally export a JSX literal instead of a component?") : a = typeof e, (d = i ? Et(i) : null) && (h += `

Check the render method of \`` + d + "`."), d = 29, a = Error(
              "Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (a + "." + h)
            ), h = null;
        }
      return t = P(d, a, t, o), t.elementType = e, t.type = h, t.lanes = f, t._debugOwner = i, t;
    }
    function Ms(e, t, a) {
      return t = gd(
        e.type,
        e.key,
        e.props,
        e._owner,
        t,
        a
      ), t._debugOwner = e._owner, t._debugStack = e._debugStack, t._debugTask = e._debugTask, t;
    }
    function uc(e, t, a, i) {
      return e = P(7, e, i, t), e.lanes = a, e;
    }
    function ic(e, t, a) {
      return e = P(6, e, null, t), e.lanes = a, e;
    }
    function Ky(e, t, a) {
      return t = P(
        4,
        e.children !== null ? e.children : [],
        e.key,
        t
      ), t.lanes = a, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
      }, t;
    }
    function lo(e, t) {
      cu(), Ph[ey++] = Kg, Ph[ey++] = Jg, Jg = e, Kg = t;
    }
    function eg(e, t, a) {
      cu(), si[ri++] = Go, si[ri++] = Xo, si[ri++] = Hr, Hr = e;
      var i = Go;
      e = Xo;
      var o = 32 - Da(i) - 1;
      i &= ~(1 << o), a += 1;
      var f = 32 - Da(t) + o;
      if (30 < f) {
        var d = o - o % 5;
        f = (i & (1 << d) - 1).toString(32), i >>= d, o -= d, Go = 1 << 32 - Da(t) + o | a << o | i, Xo = f + e;
      } else
        Go = 1 << f | a << o | i, Xo = e;
    }
    function vd(e) {
      cu(), e.return !== null && (lo(e, 1), eg(e, 1, 0));
    }
    function bd(e) {
      for (; e === Jg; )
        Jg = Ph[--ey], Ph[ey] = null, Kg = Ph[--ey], Ph[ey] = null;
      for (; e === Hr; )
        Hr = si[--ri], si[ri] = null, Xo = si[--ri], si[ri] = null, Go = si[--ri], si[ri] = null;
    }
    function cu() {
      Ut || console.error(
        "Expected to be hydrating. This is a bug in React. Please file an issue."
      );
    }
    function ou(e, t) {
      if (e.return === null) {
        if (di === null)
          di = {
            fiber: e,
            children: [],
            serverProps: void 0,
            serverTail: [],
            distanceFromLeaf: t
          };
        else {
          if (di.fiber !== e)
            throw Error(
              "Saw multiple hydration diff roots in a pass. This is a bug in React."
            );
          di.distanceFromLeaf > t && (di.distanceFromLeaf = t);
        }
        return di;
      }
      var a = ou(
        e.return,
        t + 1
      ).children;
      return 0 < a.length && a[a.length - 1].fiber === e ? (a = a[a.length - 1], a.distanceFromLeaf > t && (a.distanceFromLeaf = t), a) : (t = {
        fiber: e,
        children: [],
        serverProps: void 0,
        serverTail: [],
        distanceFromLeaf: t
      }, a.push(t), t);
    }
    function ky(e, t) {
      Vo || (e = ou(e, 0), e.serverProps = null, t !== null && (t = Eh(t), e.serverTail.push(t)));
    }
    function Hu(e) {
      var t = "", a = di;
      throw a !== null && (di = null, t = bs(a)), uf(
        pn(
          Error(
            `Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

https://react.dev/link/hydration-mismatch` + t
          ),
          e
        )
      ), x1;
    }
    function $y(e) {
      var t = e.stateNode, a = e.type, i = e.memoizedProps;
      switch (t[za] = e, t[nn] = i, Pu(a, i), a) {
        case "dialog":
          ut("cancel", t), ut("close", t);
          break;
        case "iframe":
        case "object":
        case "embed":
          ut("load", t);
          break;
        case "video":
        case "audio":
          for (a = 0; a < r0.length; a++)
            ut(r0[a], t);
          break;
        case "source":
          ut("error", t);
          break;
        case "img":
        case "image":
        case "link":
          ut("error", t), ut("load", t);
          break;
        case "details":
          ut("toggle", t);
          break;
        case "input":
          Ul("input", i), ut("invalid", t), Wt(t, i), xu(
            t,
            i.value,
            i.defaultValue,
            i.checked,
            i.defaultChecked,
            i.type,
            i.name,
            !0
          ), Dt(t);
          break;
        case "option":
          Cl(t, i);
          break;
        case "select":
          Ul("select", i), ut("invalid", t), Ri(t, i);
          break;
        case "textarea":
          Ul("textarea", i), ut("invalid", t), yn(t, i), Za(
            t,
            i.value,
            i.defaultValue,
            i.children
          ), Dt(t);
      }
      a = i.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || i.suppressHydrationWarning === !0 || Fm(t.textContent, a) ? (i.popover != null && (ut("beforetoggle", t), ut("toggle", t)), i.onScroll != null && ut("scroll", t), i.onScrollEnd != null && ut("scrollend", t), i.onClick != null && (t.onclick = Gi), t = !0) : t = !1, t || Hu(e);
    }
    function Wy(e) {
      for (zn = e.return; zn; )
        switch (zn.tag) {
          case 5:
          case 13:
            Gc = !1;
            return;
          case 27:
          case 3:
            Gc = !0;
            return;
          default:
            zn = zn.return;
        }
    }
    function ao(e) {
      if (e !== zn) return !1;
      if (!Ut)
        return Wy(e), Ut = !0, !1;
      var t = e.tag, a;
      if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || ei(e.type, e.memoizedProps)), a = !a), a && Yl) {
        for (a = Yl; a; ) {
          var i = ou(e, 0), o = Eh(a);
          i.serverTail.push(o), a = o.type === "Suspense" ? up(a) : ra(a.nextSibling);
        }
        Hu(e);
      }
      if (Wy(e), t === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e)
          throw Error(
            "Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue."
          );
        Yl = up(e);
      } else
        t === 27 ? (t = Yl, ti(e.type) ? (e = pb, pb = null, Yl = e) : Yl = t) : Yl = zn ? ra(e.stateNode.nextSibling) : null;
      return !0;
    }
    function no() {
      Yl = zn = null, Vo = Ut = !1;
    }
    function Fy() {
      var e = Nr;
      return e !== null && (xn === null ? xn = e : xn.push.apply(
        xn,
        e
      ), Nr = null), e;
    }
    function uf(e) {
      Nr === null ? Nr = [e] : Nr.push(e);
    }
    function Iy() {
      var e = di;
      if (e !== null) {
        di = null;
        for (var t = bs(e); 0 < e.children.length; )
          e = e.children[0];
        ue(e.fiber, function() {
          console.error(
            `A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

%s%s`,
            "https://react.dev/link/hydration-mismatch",
            t
          );
        });
      }
    }
    function Sd() {
      ty = kg = null, ly = !1;
    }
    function cc(e, t, a) {
      le(_1, t._currentValue, e), t._currentValue = a, le(U1, t._currentRenderer, e), t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== rS && console.error(
        "Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."
      ), t._currentRenderer = rS;
    }
    function Mi(e, t) {
      e._currentValue = _1.current;
      var a = U1.current;
      Ce(U1, t), e._currentRenderer = a, Ce(_1, t);
    }
    function Py(e, t, a) {
      for (; e !== null; ) {
        var i = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === a) break;
        e = e.return;
      }
      e !== a && console.error(
        "Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue."
      );
    }
    function em(e, t, a, i) {
      var o = e.child;
      for (o !== null && (o.return = e); o !== null; ) {
        var f = o.dependencies;
        if (f !== null) {
          var d = o.child;
          f = f.firstContext;
          e: for (; f !== null; ) {
            var h = f;
            f = o;
            for (var b = 0; b < t.length; b++)
              if (h.context === t[b]) {
                f.lanes |= a, h = f.alternate, h !== null && (h.lanes |= a), Py(
                  f.return,
                  a,
                  e
                ), i || (d = null);
                break e;
              }
            f = h.next;
          }
        } else if (o.tag === 18) {
          if (d = o.return, d === null)
            throw Error(
              "We just came from a parent so we must have had a parent. This is a bug in React."
            );
          d.lanes |= a, f = d.alternate, f !== null && (f.lanes |= a), Py(
            d,
            a,
            e
          ), d = null;
        } else d = o.child;
        if (d !== null) d.return = o;
        else
          for (d = o; d !== null; ) {
            if (d === e) {
              d = null;
              break;
            }
            if (o = d.sibling, o !== null) {
              o.return = d.return, d = o;
              break;
            }
            d = d.return;
          }
        o = d;
      }
    }
    function ca(e, t, a, i) {
      e = null;
      for (var o = t, f = !1; o !== null; ) {
        if (!f) {
          if ((o.flags & 524288) !== 0) f = !0;
          else if ((o.flags & 262144) !== 0) break;
        }
        if (o.tag === 10) {
          var d = o.alternate;
          if (d === null)
            throw Error("Should have a current fiber. This is a bug in React.");
          if (d = d.memoizedProps, d !== null) {
            var h = o.type;
            Dn(o.pendingProps.value, d.value) || (e !== null ? e.push(h) : e = [h]);
          }
        } else if (o === Qf.current) {
          if (d = o.alternate, d === null)
            throw Error("Should have a current fiber. This is a bug in React.");
          d.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(m0) : e = [m0]);
        }
        o = o.return;
      }
      e !== null && em(
        t,
        e,
        a,
        i
      ), t.flags |= 262144;
    }
    function oc(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!Dn(
          e.context._currentValue,
          e.memoizedValue
        ))
          return !0;
        e = e.next;
      }
      return !1;
    }
    function fc(e) {
      kg = e, ty = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function el(e) {
      return ly && console.error(
        "Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."
      ), tm(kg, e);
    }
    function xs(e, t) {
      return kg === null && fc(e), tm(e, t);
    }
    function tm(e, t) {
      var a = t._currentValue;
      if (t = { context: t, memoizedValue: a, next: null }, ty === null) {
        if (e === null)
          throw Error(
            "Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."
          );
        ty = t, e.dependencies = {
          lanes: 0,
          firstContext: t,
          _debugThenableState: null
        }, e.flags |= 524288;
      } else ty = ty.next = t;
      return a;
    }
    function _s() {
      return {
        controller: new gE(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function uo(e) {
      e.controller.signal.aborted && console.warn(
        "A cache instance was retained after it was already freed. This likely indicates a bug in React."
      ), e.refCount++;
    }
    function Nu(e) {
      e.refCount--, 0 > e.refCount && console.warn(
        "A cache instance was released after it was already freed. This likely indicates a bug in React."
      ), e.refCount === 0 && vE(bE, function() {
        e.controller.abort();
      });
    }
    function fu() {
      var e = Br;
      return Br = 0, e;
    }
    function sc(e) {
      var t = Br;
      return Br = e, t;
    }
    function io(e) {
      var t = Br;
      return Br += e, t;
    }
    function Td(e) {
      tu = ay(), 0 > e.actualStartTime && (e.actualStartTime = tu);
    }
    function xi(e) {
      if (0 <= tu) {
        var t = ay() - tu;
        e.actualDuration += t, e.selfBaseDuration = t, tu = -1;
      }
    }
    function co(e) {
      if (0 <= tu) {
        var t = ay() - tu;
        e.actualDuration += t, tu = -1;
      }
    }
    function Xn() {
      if (0 <= tu) {
        var e = ay() - tu;
        tu = -1, Br += e;
      }
    }
    function su() {
      tu = ay();
    }
    function Bu(e) {
      for (var t = e.child; t; )
        e.actualDuration += t.actualDuration, t = t.sibling;
    }
    function tg(e, t) {
      if (Lp === null) {
        var a = Lp = [];
        C1 = 0, Yr = Jm(), ny = {
          status: "pending",
          value: void 0,
          then: function(i) {
            a.push(i);
          }
        };
      }
      return C1++, t.then(lm, lm), t;
    }
    function lm() {
      if (--C1 === 0 && Lp !== null) {
        ny !== null && (ny.status = "fulfilled");
        var e = Lp;
        Lp = null, Yr = 0, ny = null;
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function lg(e, t) {
      var a = [], i = {
        status: "pending",
        value: null,
        reason: null,
        then: function(o) {
          a.push(o);
        }
      };
      return e.then(
        function() {
          i.status = "fulfilled", i.value = t;
          for (var o = 0; o < a.length; o++) (0, a[o])(t);
        },
        function(o) {
          for (i.status = "rejected", i.reason = o, o = 0; o < a.length; o++)
            (0, a[o])(void 0);
        }
      ), i;
    }
    function am() {
      var e = qr.current;
      return e !== null ? e : tl.pooledCache;
    }
    function Ed(e, t) {
      t === null ? le(qr, qr.current, e) : le(qr, t.pool, e);
    }
    function ag() {
      var e = am();
      return e === null ? null : { parent: ya._currentValue, pool: e };
    }
    function nm() {
      return { didWarnAboutUncachedPromise: !1, thenables: [] };
    }
    function um(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function cf() {
    }
    function Vn(e, t, a) {
      L.actQueue !== null && (L.didUsePromise = !0);
      var i = e.thenables;
      switch (a = i[a], a === void 0 ? i.push(t) : a !== t && (e.didWarnAboutUncachedPromise || (e.didWarnAboutUncachedPromise = !0, console.error(
        "A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework."
      )), t.then(cf, cf), t = a), t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw e = t.reason, gn(e), e;
        default:
          if (typeof t.status == "string")
            t.then(cf, cf);
          else {
            if (e = tl, e !== null && 100 < e.shellSuspendCounter)
              throw Error(
                "An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server."
              );
            e = t, e.status = "pending", e.then(
              function(o) {
                if (t.status === "pending") {
                  var f = t;
                  f.status = "fulfilled", f.value = o;
                }
              },
              function(o) {
                if (t.status === "pending") {
                  var f = t;
                  f.status = "rejected", f.reason = o;
                }
              }
            );
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw e = t.reason, gn(e), e;
          }
          throw Wp = t, ev = !0, $p;
      }
    }
    function im() {
      if (Wp === null)
        throw Error(
          "Expected a suspended thenable. This is a bug in React. Please file an issue."
        );
      var e = Wp;
      return Wp = null, ev = !1, e;
    }
    function gn(e) {
      if (e === $p || e === Pg)
        throw Error(
          "Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server."
        );
    }
    function Ka(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function rc(e, t) {
      e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function Yu(e) {
      return {
        lane: e,
        tag: pS,
        payload: null,
        callback: null,
        next: null
      };
    }
    function ru(e, t, a) {
      var i = e.updateQueue;
      if (i === null) return null;
      if (i = i.shared, B1 === i && !bS) {
        var o = he(e);
        console.error(
          `An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.

Please update the following component: %s`,
          o
        ), bS = !0;
      }
      return (wt & Mn) !== Tu ? (o = i.pending, o === null ? t.next = t : (t.next = o.next, o.next = t), i.pending = t, t = pd(e), F0(e, null, a), t) : (md(e, i, t, a), pd(e));
    }
    function dc(e, t, a) {
      if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
        var i = t.lanes;
        i &= e.pendingLanes, a |= i, t.lanes = a, Ca(e, a);
      }
    }
    function of(e, t) {
      var a = e.updateQueue, i = e.alternate;
      if (i !== null && (i = i.updateQueue, a === i)) {
        var o = null, f = null;
        if (a = a.firstBaseUpdate, a !== null) {
          do {
            var d = {
              lane: a.lane,
              tag: a.tag,
              payload: a.payload,
              callback: null,
              next: null
            };
            f === null ? o = f = d : f = f.next = d, a = a.next;
          } while (a !== null);
          f === null ? o = f = t : f = f.next = t;
        } else o = f = t;
        a = {
          baseState: i.baseState,
          firstBaseUpdate: o,
          lastBaseUpdate: f,
          shared: i.shared,
          callbacks: i.callbacks
        }, e.updateQueue = a;
        return;
      }
      e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
    }
    function qu() {
      if (Y1) {
        var e = ny;
        if (e !== null) throw e;
      }
    }
    function ff(e, t, a, i) {
      Y1 = !1;
      var o = e.updateQueue;
      es = !1, B1 = o.shared;
      var f = o.firstBaseUpdate, d = o.lastBaseUpdate, h = o.shared.pending;
      if (h !== null) {
        o.shared.pending = null;
        var b = h, T = b.next;
        b.next = null, d === null ? f = T : d.next = T, d = b;
        var q = e.alternate;
        q !== null && (q = q.updateQueue, h = q.lastBaseUpdate, h !== d && (h === null ? q.firstBaseUpdate = T : h.next = T, q.lastBaseUpdate = b));
      }
      if (f !== null) {
        var Z = o.baseState;
        d = 0, q = T = b = null, h = f;
        do {
          var B = h.lane & -536870913, K = B !== h.lane;
          if (K ? (ht & B) === B : (i & B) === B) {
            B !== 0 && B === Yr && (Y1 = !0), q !== null && (q = q.next = {
              lane: 0,
              tag: h.tag,
              payload: h.payload,
              callback: null,
              next: null
            });
            e: {
              B = e;
              var ge = h, we = t, ll = a;
              switch (ge.tag) {
                case gS:
                  if (ge = ge.payload, typeof ge == "function") {
                    ly = !0;
                    var Tt = ge.call(
                      ll,
                      Z,
                      we
                    );
                    if (B.mode & cn) {
                      Oe(!0);
                      try {
                        ge.call(ll, Z, we);
                      } finally {
                        Oe(!1);
                      }
                    }
                    ly = !1, Z = Tt;
                    break e;
                  }
                  Z = ge;
                  break e;
                case N1:
                  B.flags = B.flags & -65537 | 128;
                case pS:
                  if (Tt = ge.payload, typeof Tt == "function") {
                    if (ly = !0, ge = Tt.call(
                      ll,
                      Z,
                      we
                    ), B.mode & cn) {
                      Oe(!0);
                      try {
                        Tt.call(ll, Z, we);
                      } finally {
                        Oe(!1);
                      }
                    }
                    ly = !1;
                  } else ge = Tt;
                  if (ge == null) break e;
                  Z = Ie({}, Z, ge);
                  break e;
                case vS:
                  es = !0;
              }
            }
            B = h.callback, B !== null && (e.flags |= 64, K && (e.flags |= 8192), K = o.callbacks, K === null ? o.callbacks = [B] : K.push(B));
          } else
            K = {
              lane: B,
              tag: h.tag,
              payload: h.payload,
              callback: h.callback,
              next: null
            }, q === null ? (T = q = K, b = Z) : q = q.next = K, d |= B;
          if (h = h.next, h === null) {
            if (h = o.shared.pending, h === null)
              break;
            K = h, h = K.next, K.next = null, o.lastBaseUpdate = K, o.shared.pending = null;
          }
        } while (!0);
        q === null && (b = Z), o.baseState = b, o.firstBaseUpdate = T, o.lastBaseUpdate = q, f === null && (o.shared.lanes = 0), ns |= d, e.lanes = d, e.memoizedState = Z;
      }
      B1 = null;
    }
    function Us(e, t) {
      if (typeof e != "function")
        throw Error(
          "Invalid argument passed as callback. Expected a function. Instead received: " + e
        );
      e.call(t);
    }
    function sf(e, t) {
      var a = e.shared.hiddenCallbacks;
      if (a !== null)
        for (e.shared.hiddenCallbacks = null, e = 0; e < a.length; e++)
          Us(a[e], t);
    }
    function ng(e, t) {
      var a = e.callbacks;
      if (a !== null)
        for (e.callbacks = null, e = 0; e < a.length; e++)
          Us(a[e], t);
    }
    function ka(e, t) {
      var a = Lc;
      le(tv, a, e), le(uy, t, e), Lc = a | t.baseLanes;
    }
    function Cs(e) {
      le(tv, Lc, e), le(
        uy,
        uy.current,
        e
      );
    }
    function du(e) {
      Lc = tv.current, Ce(uy, e), Ce(tv, e);
    }
    function tt() {
      var e = Q;
      mi === null ? mi = [e] : mi.push(e);
    }
    function ee() {
      var e = Q;
      if (mi !== null && (jo++, mi[jo] !== e)) {
        var t = he(je);
        if (!SS.has(t) && (SS.add(t), mi !== null)) {
          for (var a = "", i = 0; i <= jo; i++) {
            var o = mi[i], f = i === jo ? e : o;
            for (o = i + 1 + ". " + o; 30 > o.length; )
              o += " ";
            o += f + `
`, a += o;
          }
          console.error(
            `React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks

   Previous render            Next render
   ------------------------------------------------------
%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
`,
            t,
            a
          );
        }
      }
    }
    function Ln(e) {
      e == null || Le(e) || console.error(
        "%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.",
        Q,
        typeof e
      );
    }
    function rf() {
      var e = he(je);
      ES.has(e) || (ES.add(e), console.error(
        "ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.",
        e
      ));
    }
    function sl() {
      throw Error(
        `Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`
      );
    }
    function hc(e, t) {
      if (Ip) return !1;
      if (t === null)
        return console.error(
          "%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.",
          Q
        ), !1;
      e.length !== t.length && console.error(
        `The final argument passed to %s changed size between renders. The order and size of this array must remain constant.

Previous: %s
Incoming: %s`,
        Q,
        "[" + t.join(", ") + "]",
        "[" + e.join(", ") + "]"
      );
      for (var a = 0; a < t.length && a < e.length; a++)
        if (!Dn(e[a], t[a])) return !1;
      return !0;
    }
    function yc(e, t, a, i, o, f) {
      ts = f, je = t, mi = e !== null ? e._debugHookTypes : null, jo = -1, Ip = e !== null && e.type !== t.type, (Object.prototype.toString.call(a) === "[object AsyncFunction]" || Object.prototype.toString.call(a) === "[object AsyncGeneratorFunction]") && (f = he(je), q1.has(f) || (q1.add(f), console.error(
        "%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.",
        f === null ? "An unknown Component" : "<" + f + ">"
      ))), t.memoizedState = null, t.updateQueue = null, t.lanes = 0, L.H = e !== null && e.memoizedState !== null ? G1 : mi !== null ? AS : w1, Gr = f = (t.mode & cn) !== il;
      var d = X1(a, i, o);
      if (Gr = !1, cy && (d = df(
        t,
        a,
        i,
        o
      )), f) {
        Oe(!0);
        try {
          d = df(
            t,
            a,
            i,
            o
          );
        } finally {
          Oe(!1);
        }
      }
      return Hs(e, t), d;
    }
    function Hs(e, t) {
      t._debugHookTypes = mi, t.dependencies === null ? Lo !== null && (t.dependencies = {
        lanes: 0,
        firstContext: null,
        _debugThenableState: Lo
      }) : t.dependencies._debugThenableState = Lo, L.H = nv;
      var a = Ft !== null && Ft.next !== null;
      if (ts = 0, mi = Q = ta = Ft = je = null, jo = -1, e !== null && (e.flags & 65011712) !== (t.flags & 65011712) && console.error(
        "Internal React error: Expected static flag was missing. Please notify the React team."
      ), lv = !1, Fp = 0, Lo = null, a)
        throw Error(
          "Rendered fewer hooks than expected. This may be caused by an accidental early return statement."
        );
      e === null || Oa || (e = e.dependencies, e !== null && oc(e) && (Oa = !0)), ev ? (ev = !1, e = !0) : e = !1, e && (t = he(t) || "Unknown", TS.has(t) || q1.has(t) || (TS.add(t), console.error(
        "`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary."
      )));
    }
    function df(e, t, a, i) {
      je = e;
      var o = 0;
      do {
        if (cy && (Lo = null), Fp = 0, cy = !1, o >= TE)
          throw Error(
            "Too many re-renders. React limits the number of renders to prevent an infinite loop."
          );
        if (o += 1, Ip = !1, ta = Ft = null, e.updateQueue != null) {
          var f = e.updateQueue;
          f.lastEffect = null, f.events = null, f.stores = null, f.memoCache != null && (f.memoCache.index = 0);
        }
        jo = -1, L.H = RS, f = X1(t, a, i);
      } while (cy);
      return f;
    }
    function jn() {
      var e = L.H, t = e.useState()[0];
      return t = typeof t.then == "function" ? oo(t) : t, e = e.useState()[0], (Ft !== null ? Ft.memoizedState : null) !== e && (je.flags |= 1024), t;
    }
    function $a() {
      var e = av !== 0;
      return av = 0, e;
    }
    function _i(e, t, a) {
      t.updateQueue = e.updateQueue, t.flags = (t.mode & Wi) !== il ? t.flags & -402655237 : t.flags & -2053, e.lanes &= ~a;
    }
    function hu(e) {
      if (lv) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), e = e.next;
        }
        lv = !1;
      }
      ts = 0, mi = ta = Ft = je = null, jo = -1, Q = null, cy = !1, Fp = av = 0, Lo = null;
    }
    function ml() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return ta === null ? je.memoizedState = ta = e : ta = ta.next = e, ta;
    }
    function St() {
      if (Ft === null) {
        var e = je.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Ft.next;
      var t = ta === null ? je.memoizedState : ta.next;
      if (t !== null)
        ta = t, Ft = e;
      else {
        if (e === null)
          throw je.alternate === null ? Error(
            "Update hook called on initial render. This is likely a bug in React. Please file an issue."
          ) : Error("Rendered more hooks than during the previous render.");
        Ft = e, e = {
          memoizedState: Ft.memoizedState,
          baseState: Ft.baseState,
          baseQueue: Ft.baseQueue,
          queue: Ft.queue,
          next: null
        }, ta === null ? je.memoizedState = ta = e : ta = ta.next = e;
      }
      return ta;
    }
    function Ad() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function oo(e) {
      var t = Fp;
      return Fp += 1, Lo === null && (Lo = nm()), e = Vn(Lo, e, t), t = je, (ta === null ? t.memoizedState : ta.next) === null && (t = t.alternate, L.H = t !== null && t.memoizedState !== null ? G1 : w1), e;
    }
    function wu(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return oo(e);
        if (e.$$typeof === In) return el(e);
      }
      throw Error("An unsupported type was passed to use(): " + String(e));
    }
    function xl(e) {
      var t = null, a = je.updateQueue;
      if (a !== null && (t = a.memoCache), t == null) {
        var i = je.alternate;
        i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (t = {
          data: i.data.map(function(o) {
            return o.slice();
          }),
          index: 0
        })));
      }
      if (t == null && (t = { data: [], index: 0 }), a === null && (a = Ad(), je.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0 || Ip)
        for (a = t.data[t.index] = Array(e), i = 0; i < e; i++)
          a[i] = Hg;
      else
        a.length !== e && console.error(
          "Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.",
          a.length,
          e
        );
      return t.index++, a;
    }
    function Mt(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function Ot(e, t, a) {
      var i = ml();
      if (a !== void 0) {
        var o = a(t);
        if (Gr) {
          Oe(!0);
          try {
            a(t);
          } finally {
            Oe(!1);
          }
        }
      } else o = t;
      return i.memoizedState = i.baseState = o, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: o
      }, i.queue = e, e = e.dispatch = mm.bind(
        null,
        je,
        e
      ), [i.memoizedState, e];
    }
    function Qn(e) {
      var t = St();
      return Zn(t, Ft, e);
    }
    function Zn(e, t, a) {
      var i = e.queue;
      if (i === null)
        throw Error(
          "Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)"
        );
      i.lastRenderedReducer = a;
      var o = e.baseQueue, f = i.pending;
      if (f !== null) {
        if (o !== null) {
          var d = o.next;
          o.next = f.next, f.next = d;
        }
        t.baseQueue !== o && console.error(
          "Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."
        ), t.baseQueue = o = f, i.pending = null;
      }
      if (f = e.baseState, o === null) e.memoizedState = f;
      else {
        t = o.next;
        var h = d = null, b = null, T = t, q = !1;
        do {
          var Z = T.lane & -536870913;
          if (Z !== T.lane ? (ht & Z) === Z : (ts & Z) === Z) {
            var B = T.revertLane;
            if (B === 0)
              b !== null && (b = b.next = {
                lane: 0,
                revertLane: 0,
                action: T.action,
                hasEagerState: T.hasEagerState,
                eagerState: T.eagerState,
                next: null
              }), Z === Yr && (q = !0);
            else if ((ts & B) === B) {
              T = T.next, B === Yr && (q = !0);
              continue;
            } else
              Z = {
                lane: 0,
                revertLane: T.revertLane,
                action: T.action,
                hasEagerState: T.hasEagerState,
                eagerState: T.eagerState,
                next: null
              }, b === null ? (h = b = Z, d = f) : b = b.next = Z, je.lanes |= B, ns |= B;
            Z = T.action, Gr && a(f, Z), f = T.hasEagerState ? T.eagerState : a(f, Z);
          } else
            B = {
              lane: Z,
              revertLane: T.revertLane,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }, b === null ? (h = b = B, d = f) : b = b.next = B, je.lanes |= Z, ns |= Z;
          T = T.next;
        } while (T !== null && T !== t);
        if (b === null ? d = f : b.next = h, !Dn(f, e.memoizedState) && (Oa = !0, q && (a = ny, a !== null)))
          throw a;
        e.memoizedState = f, e.baseState = d, e.baseQueue = b, i.lastRenderedState = f;
      }
      return o === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
    }
    function fo(e) {
      var t = St(), a = t.queue;
      if (a === null)
        throw Error(
          "Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)"
        );
      a.lastRenderedReducer = e;
      var i = a.dispatch, o = a.pending, f = t.memoizedState;
      if (o !== null) {
        a.pending = null;
        var d = o = o.next;
        do
          f = e(f, d.action), d = d.next;
        while (d !== o);
        Dn(f, t.memoizedState) || (Oa = !0), t.memoizedState = f, t.baseQueue === null && (t.baseState = f), a.lastRenderedState = f;
      }
      return [f, i];
    }
    function Ui(e, t, a) {
      var i = je, o = ml();
      if (Ut) {
        if (a === void 0)
          throw Error(
            "Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering."
          );
        var f = a();
        iy || f === a() || (console.error(
          "The result of getServerSnapshot should be cached to avoid an infinite loop"
        ), iy = !0);
      } else {
        if (f = t(), iy || (a = t(), Dn(f, a) || (console.error(
          "The result of getSnapshot should be cached to avoid an infinite loop"
        ), iy = !0)), tl === null)
          throw Error(
            "Expected a work-in-progress root. This is a bug in React. Please file an issue."
          );
        (ht & 124) !== 0 || cm(i, t, f);
      }
      return o.memoizedState = f, a = { value: f, getSnapshot: t }, o.queue = a, zd(
        yf.bind(null, i, a, e),
        [e]
      ), i.flags |= 2048, Xu(
        yi | ma,
        pc(),
        hf.bind(
          null,
          i,
          a,
          f,
          t
        ),
        null
      ), f;
    }
    function Ns(e, t, a) {
      var i = je, o = St(), f = Ut;
      if (f) {
        if (a === void 0)
          throw Error(
            "Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering."
          );
        a = a();
      } else if (a = t(), !iy) {
        var d = t();
        Dn(a, d) || (console.error(
          "The result of getSnapshot should be cached to avoid an infinite loop"
        ), iy = !0);
      }
      (d = !Dn(
        (Ft || o).memoizedState,
        a
      )) && (o.memoizedState = a, Oa = !0), o = o.queue;
      var h = yf.bind(null, i, o, e);
      if (Ql(2048, ma, h, [e]), o.getSnapshot !== t || d || ta !== null && ta.memoizedState.tag & yi) {
        if (i.flags |= 2048, Xu(
          yi | ma,
          pc(),
          hf.bind(
            null,
            i,
            o,
            a,
            t
          ),
          null
        ), tl === null)
          throw Error(
            "Expected a work-in-progress root. This is a bug in React. Please file an issue."
          );
        f || (ts & 124) !== 0 || cm(i, t, a);
      }
      return a;
    }
    function cm(e, t, a) {
      e.flags |= 16384, e = { getSnapshot: t, value: a }, t = je.updateQueue, t === null ? (t = Ad(), je.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
    }
    function hf(e, t, a, i) {
      t.value = a, t.getSnapshot = i, om(t) && mf(e);
    }
    function yf(e, t, a) {
      return a(function() {
        om(t) && mf(e);
      });
    }
    function om(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var a = t();
        return !Dn(e, a);
      } catch {
        return !0;
      }
    }
    function mf(e) {
      var t = Ja(e, 2);
      t !== null && gl(t, e, 2);
    }
    function Bs(e) {
      var t = ml();
      if (typeof e == "function") {
        var a = e;
        if (e = a(), Gr) {
          Oe(!0);
          try {
            a();
          } finally {
            Oe(!1);
          }
        }
      }
      return t.memoizedState = t.baseState = e, t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Mt,
        lastRenderedState: e
      }, t;
    }
    function Ci(e) {
      e = Bs(e);
      var t = e.queue, a = bf.bind(null, je, t);
      return t.dispatch = a, [e.memoizedState, a];
    }
    function yu(e) {
      var t = ml();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = Bd.bind(
        null,
        je,
        !0,
        a
      ), a.dispatch = t, [e, t];
    }
    function Hi(e, t) {
      var a = St();
      return Gu(a, Ft, e, t);
    }
    function Gu(e, t, a, i) {
      return e.baseState = a, Zn(
        e,
        Ft,
        typeof i == "function" ? i : Mt
      );
    }
    function Rd(e, t) {
      var a = St();
      return Ft !== null ? Gu(a, Ft, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    }
    function fm(e, t, a, i, o) {
      if (Ls(e))
        throw Error("Cannot update form state while rendering.");
      if (e = t.action, e !== null) {
        var f = {
          payload: o,
          action: e,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function(d) {
            f.listeners.push(d);
          }
        };
        L.T !== null ? a(!0) : f.isTransition = !1, i(f), a = t.pending, a === null ? (f.next = t.pending = f, pf(t, f)) : (f.next = a.next, t.pending = a.next = f);
      }
    }
    function pf(e, t) {
      var a = t.action, i = t.payload, o = e.state;
      if (t.isTransition) {
        var f = L.T, d = {};
        L.T = d, L.T._updatedFibers = /* @__PURE__ */ new Set();
        try {
          var h = a(o, i), b = L.S;
          b !== null && b(d, h), Ys(e, t, h);
        } catch (T) {
          Wl(e, t, T);
        } finally {
          L.T = f, f === null && d._updatedFibers && (e = d._updatedFibers.size, d._updatedFibers.clear(), 10 < e && console.warn(
            "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
          ));
        }
      } else
        try {
          d = a(o, i), Ys(e, t, d);
        } catch (T) {
          Wl(e, t, T);
        }
    }
    function Ys(e, t, a) {
      a !== null && typeof a == "object" && typeof a.then == "function" ? (a.then(
        function(i) {
          mc(e, t, i);
        },
        function(i) {
          return Wl(e, t, i);
        }
      ), t.isTransition || console.error(
        "An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop."
      )) : mc(e, t, a);
    }
    function mc(e, t, a) {
      t.status = "fulfilled", t.value = a, qs(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, pf(e, a)));
    }
    function Wl(e, t, a) {
      var i = e.pending;
      if (e.pending = null, i !== null) {
        i = i.next;
        do
          t.status = "rejected", t.reason = a, qs(t), t = t.next;
        while (t !== i);
      }
      e.action = null;
    }
    function qs(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function sm(e, t) {
      return t;
    }
    function gf(e, t) {
      if (Ut) {
        var a = tl.formState;
        if (a !== null) {
          e: {
            var i = je;
            if (Ut) {
              if (Yl) {
                t: {
                  for (var o = Yl, f = Gc; o.nodeType !== 8; ) {
                    if (!f) {
                      o = null;
                      break t;
                    }
                    if (o = ra(
                      o.nextSibling
                    ), o === null) {
                      o = null;
                      break t;
                    }
                  }
                  f = o.data, o = f === db || f === ET ? o : null;
                }
                if (o) {
                  Yl = ra(
                    o.nextSibling
                  ), i = o.data === db;
                  break e;
                }
              }
              Hu(i);
            }
            i = !1;
          }
          i && (t = a[0]);
        }
      }
      return a = ml(), a.memoizedState = a.baseState = t, i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: sm,
        lastRenderedState: t
      }, a.queue = i, a = bf.bind(
        null,
        je,
        i
      ), i.dispatch = a, i = Bs(!1), f = Bd.bind(
        null,
        je,
        !1,
        i.queue
      ), i = ml(), o = {
        state: t,
        dispatch: null,
        action: e,
        pending: null
      }, i.queue = o, a = fm.bind(
        null,
        je,
        o,
        f,
        a
      ), o.dispatch = a, i.memoizedState = e, [t, a, !1];
    }
    function Dd(e) {
      var t = St();
      return ug(t, Ft, e);
    }
    function ug(e, t, a) {
      if (t = Zn(
        e,
        t,
        sm
      )[0], e = Qn(Mt)[0], typeof t == "object" && t !== null && typeof t.then == "function")
        try {
          var i = oo(t);
        } catch (d) {
          throw d === $p ? Pg : d;
        }
      else i = t;
      t = St();
      var o = t.queue, f = o.dispatch;
      return a !== t.memoizedState && (je.flags |= 2048, Xu(
        yi | ma,
        pc(),
        jl.bind(null, o, a),
        null
      )), [i, f, e];
    }
    function jl(e, t) {
      e.action = t;
    }
    function vf(e) {
      var t = St(), a = Ft;
      if (a !== null)
        return ug(t, a, e);
      St(), t = t.memoizedState, a = St();
      var i = a.queue.dispatch;
      return a.memoizedState = e, [t, i, !1];
    }
    function Xu(e, t, a, i) {
      return e = {
        tag: e,
        create: a,
        deps: i,
        inst: t,
        next: null
      }, t = je.updateQueue, t === null && (t = Ad(), je.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (i = a.next, a.next = e, e.next = i, t.lastEffect = e), e;
    }
    function pc() {
      return { destroy: void 0, resource: void 0 };
    }
    function ws(e) {
      var t = ml();
      return e = { current: e }, t.memoizedState = e;
    }
    function Jn(e, t, a, i) {
      var o = ml();
      i = i === void 0 ? null : i, je.flags |= e, o.memoizedState = Xu(
        yi | t,
        pc(),
        a,
        i
      );
    }
    function Ql(e, t, a, i) {
      var o = St();
      i = i === void 0 ? null : i;
      var f = o.memoizedState.inst;
      Ft !== null && i !== null && hc(i, Ft.memoizedState.deps) ? o.memoizedState = Xu(t, f, a, i) : (je.flags |= e, o.memoizedState = Xu(
        yi | t,
        f,
        a,
        i
      ));
    }
    function zd(e, t) {
      (je.mode & Wi) !== il && (je.mode & iS) === il ? Jn(276826112, ma, e, t) : Jn(8390656, ma, e, t);
    }
    function Od(e, t) {
      var a = 4194308;
      return (je.mode & Wi) !== il && (a |= 134217728), Jn(a, Va, e, t);
    }
    function ig(e, t) {
      if (typeof t == "function") {
        e = e();
        var a = t(e);
        return function() {
          typeof a == "function" ? a() : t(null);
        };
      }
      if (t != null)
        return t.hasOwnProperty("current") || console.error(
          "Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.",
          "an object with keys {" + Object.keys(t).join(", ") + "}"
        ), e = e(), t.current = e, function() {
          t.current = null;
        };
    }
    function Md(e, t, a) {
      typeof t != "function" && console.error(
        "Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.",
        t !== null ? typeof t : "null"
      ), a = a != null ? a.concat([e]) : null;
      var i = 4194308;
      (je.mode & Wi) !== il && (i |= 134217728), Jn(
        i,
        Va,
        ig.bind(null, t, e),
        a
      );
    }
    function Vu(e, t, a) {
      typeof t != "function" && console.error(
        "Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.",
        t !== null ? typeof t : "null"
      ), a = a != null ? a.concat([e]) : null, Ql(
        4,
        Va,
        ig.bind(null, t, e),
        a
      );
    }
    function Gs(e, t) {
      return ml().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    }
    function so(e, t) {
      var a = St();
      t = t === void 0 ? null : t;
      var i = a.memoizedState;
      return t !== null && hc(t, i[1]) ? i[0] : (a.memoizedState = [e, t], e);
    }
    function xd(e, t) {
      var a = ml();
      t = t === void 0 ? null : t;
      var i = e();
      if (Gr) {
        Oe(!0);
        try {
          e();
        } finally {
          Oe(!1);
        }
      }
      return a.memoizedState = [i, t], i;
    }
    function gc(e, t) {
      var a = St();
      t = t === void 0 ? null : t;
      var i = a.memoizedState;
      if (t !== null && hc(t, i[1]))
        return i[0];
      if (i = e(), Gr) {
        Oe(!0);
        try {
          e();
        } finally {
          Oe(!1);
        }
      }
      return a.memoizedState = [i, t], i;
    }
    function _d(e, t) {
      var a = ml();
      return Cd(a, e, t);
    }
    function Xs(e, t) {
      var a = St();
      return Vs(
        a,
        Ft.memoizedState,
        e,
        t
      );
    }
    function Ud(e, t) {
      var a = St();
      return Ft === null ? Cd(a, e, t) : Vs(
        a,
        Ft.memoizedState,
        e,
        t
      );
    }
    function Cd(e, t, a) {
      return a === void 0 || (ts & 1073741824) !== 0 ? e.memoizedState = t : (e.memoizedState = a, e = pg(), je.lanes |= e, ns |= e, a);
    }
    function Vs(e, t, a, i) {
      return Dn(a, t) ? a : uy.current !== null ? (e = Cd(e, a, i), Dn(e, t) || (Oa = !0), e) : (ts & 42) === 0 ? (Oa = !0, e.memoizedState = a) : (e = pg(), je.lanes |= e, ns |= e, t);
    }
    function rm(e, t, a, i, o) {
      var f = qe.p;
      qe.p = f !== 0 && f < Su ? f : Su;
      var d = L.T, h = {};
      L.T = h, Bd(e, !1, t, a), h._updatedFibers = /* @__PURE__ */ new Set();
      try {
        var b = o(), T = L.S;
        if (T !== null && T(h, b), b !== null && typeof b == "object" && typeof b.then == "function") {
          var q = lg(
            b,
            i
          );
          Ni(
            e,
            t,
            q,
            Pa(e)
          );
        } else
          Ni(
            e,
            t,
            i,
            Pa(e)
          );
      } catch (Z) {
        Ni(
          e,
          t,
          { then: function() {
          }, status: "rejected", reason: Z },
          Pa(e)
        );
      } finally {
        qe.p = f, L.T = d, d === null && h._updatedFibers && (e = h._updatedFibers.size, h._updatedFibers.clear(), 10 < e && console.warn(
          "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
        ));
      }
    }
    function ro(e, t, a, i) {
      if (e.tag !== 5)
        throw Error(
          "Expected the form instance to be a HostComponent. This is a bug in React."
        );
      var o = dm(e).queue;
      rm(
        e,
        o,
        t,
        Wr,
        a === null ? ye : function() {
          return hm(e), a(i);
        }
      );
    }
    function dm(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: Wr,
        baseState: Wr,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Mt,
          lastRenderedState: Wr
        },
        next: null
      };
      var a = {};
      return t.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Mt,
          lastRenderedState: a
        },
        next: null
      }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
    }
    function hm(e) {
      L.T === null && console.error(
        "requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition."
      );
      var t = dm(e).next.queue;
      Ni(
        e,
        t,
        {},
        Pa(e)
      );
    }
    function Lu() {
      var e = Bs(!1);
      return e = rm.bind(
        null,
        je,
        e.queue,
        !0,
        !1
      ), ml().memoizedState = e, [!1, e];
    }
    function Hd() {
      var e = Qn(Mt)[0], t = St().memoizedState;
      return [
        typeof e == "boolean" ? e : oo(e),
        t
      ];
    }
    function Nd() {
      var e = fo(Mt)[0], t = St().memoizedState;
      return [
        typeof e == "boolean" ? e : oo(e),
        t
      ];
    }
    function Wa() {
      return el(m0);
    }
    function ju() {
      var e = ml(), t = tl.identifierPrefix;
      if (Ut) {
        var a = Xo, i = Go;
        a = (i & ~(1 << 32 - Da(i) - 1)).toString(32) + a, t = "«" + t + "R" + a, a = av++, 0 < a && (t += "H" + a.toString(32)), t += "»";
      } else
        a = SE++, t = "«" + t + "r" + a.toString(32) + "»";
      return e.memoizedState = t;
    }
    function ho() {
      return ml().memoizedState = ym.bind(
        null,
        je
      );
    }
    function ym(e, t) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var i = Pa(a);
            e = Yu(i);
            var o = ru(a, e, i);
            o !== null && (gl(o, a, i), dc(o, a, i)), a = _s(), t != null && o !== null && console.error(
              "The seed argument is not enabled outside experimental channels."
            ), e.payload = { cache: a };
            return;
        }
        a = a.return;
      }
    }
    function mm(e, t, a) {
      var i = arguments;
      typeof i[3] == "function" && console.error(
        "State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."
      ), i = Pa(e);
      var o = {
        lane: i,
        revertLane: 0,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      Ls(e) ? yo(t, o) : (o = jy(e, t, o, i), o !== null && (gl(o, e, i), js(o, t, i))), $e(e, i);
    }
    function bf(e, t, a) {
      var i = arguments;
      typeof i[3] == "function" && console.error(
        "State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."
      ), i = Pa(e), Ni(e, t, a, i), $e(e, i);
    }
    function Ni(e, t, a, i) {
      var o = {
        lane: i,
        revertLane: 0,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (Ls(e)) yo(t, o);
      else {
        var f = e.alternate;
        if (e.lanes === 0 && (f === null || f.lanes === 0) && (f = t.lastRenderedReducer, f !== null)) {
          var d = L.H;
          L.H = Ii;
          try {
            var h = t.lastRenderedState, b = f(h, a);
            if (o.hasEagerState = !0, o.eagerState = b, Dn(b, h))
              return md(e, t, o, 0), tl === null && Ds(), !1;
          } catch {
          } finally {
            L.H = d;
          }
        }
        if (a = jy(e, t, o, i), a !== null)
          return gl(a, e, i), js(a, t, i), !0;
      }
      return !1;
    }
    function Bd(e, t, a, i) {
      if (L.T === null && Yr === 0 && console.error(
        "An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition."
      ), i = {
        lane: 2,
        revertLane: Jm(),
        action: i,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Ls(e)) {
        if (t)
          throw Error("Cannot update optimistic state while rendering.");
        console.error("Cannot call startTransition while rendering.");
      } else
        t = jy(
          e,
          a,
          i,
          2
        ), t !== null && gl(t, e, 2);
      $e(e, 2);
    }
    function Ls(e) {
      var t = e.alternate;
      return e === je || t !== null && t === je;
    }
    function yo(e, t) {
      cy = lv = !0;
      var a = e.pending;
      a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
    }
    function js(e, t, a) {
      if ((a & 4194048) !== 0) {
        var i = t.lanes;
        i &= e.pendingLanes, a |= i, t.lanes = a, Ca(e, a);
      }
    }
    function Fl(e) {
      var t = at;
      return e != null && (at = t === null ? e : t.concat(e)), t;
    }
    function Sf(e, t, a) {
      for (var i = Object.keys(e.props), o = 0; o < i.length; o++) {
        var f = i[o];
        if (f !== "children" && f !== "key") {
          t === null && (t = Ms(e, a.mode, 0), t._debugInfo = at, t.return = a), ue(
            t,
            function(d) {
              console.error(
                "Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.",
                d
              );
            },
            f
          );
          break;
        }
      }
    }
    function Tf(e) {
      var t = Pp;
      return Pp += 1, oy === null && (oy = nm()), Vn(oy, e, t);
    }
    function Kn(e, t) {
      t = t.props.ref, e.ref = t !== void 0 ? t : null;
    }
    function Ze(e, t) {
      throw t.$$typeof === br ? Error(
        `A React Element from an older version of React was rendered. This is not supported. It can happen if:
- Multiple copies of the "react" package is used.
- A library pre-bundled an old copy of "react" or "react/jsx-runtime".
- A compiler tries to "inline" JSX instead of using the runtime.`
      ) : (e = Object.prototype.toString.call(t), Error(
        "Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead."
      ));
    }
    function Ht(e, t) {
      var a = he(e) || "Component";
      GS[a] || (GS[a] = !0, t = t.displayName || t.name || "Component", e.tag === 3 ? console.error(
        `Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  root.render(%s)`,
        t,
        t,
        t
      ) : console.error(
        `Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  <%s>{%s}</%s>`,
        t,
        t,
        a,
        t,
        a
      ));
    }
    function rl(e, t) {
      var a = he(e) || "Component";
      XS[a] || (XS[a] = !0, t = String(t), e.tag === 3 ? console.error(
        `Symbols are not valid as a React child.
  root.render(%s)`,
        t
      ) : console.error(
        `Symbols are not valid as a React child.
  <%s>%s</%s>`,
        a,
        t,
        a
      ));
    }
    function Qs(e) {
      function t(D, z) {
        if (e) {
          var x = D.deletions;
          x === null ? (D.deletions = [z], D.flags |= 16) : x.push(z);
        }
      }
      function a(D, z) {
        if (!e) return null;
        for (; z !== null; )
          t(D, z), z = z.sibling;
        return null;
      }
      function i(D) {
        for (var z = /* @__PURE__ */ new Map(); D !== null; )
          D.key !== null ? z.set(D.key, D) : z.set(D.index, D), D = D.sibling;
        return z;
      }
      function o(D, z) {
        return D = Cu(D, z), D.index = 0, D.sibling = null, D;
      }
      function f(D, z, x) {
        return D.index = x, e ? (x = D.alternate, x !== null ? (x = x.index, x < z ? (D.flags |= 67108866, z) : x) : (D.flags |= 67108866, z)) : (D.flags |= 1048576, z);
      }
      function d(D) {
        return e && D.alternate === null && (D.flags |= 67108866), D;
      }
      function h(D, z, x, k) {
        return z === null || z.tag !== 6 ? (z = ic(
          x,
          D.mode,
          k
        ), z.return = D, z._debugOwner = D, z._debugTask = D._debugTask, z._debugInfo = at, z) : (z = o(z, x), z.return = D, z._debugInfo = at, z);
      }
      function b(D, z, x, k) {
        var ie = x.type;
        return ie === Je ? (z = q(
          D,
          z,
          x.props.children,
          k,
          x.key
        ), Sf(x, z, D), z) : z !== null && (z.elementType === ie || I0(z, x) || typeof ie == "object" && ie !== null && ie.$$typeof === An && ls(ie) === z.type) ? (z = o(z, x.props), Kn(z, x), z.return = D, z._debugOwner = x._owner, z._debugInfo = at, z) : (z = Ms(x, D.mode, k), Kn(z, x), z.return = D, z._debugInfo = at, z);
      }
      function T(D, z, x, k) {
        return z === null || z.tag !== 4 || z.stateNode.containerInfo !== x.containerInfo || z.stateNode.implementation !== x.implementation ? (z = Ky(x, D.mode, k), z.return = D, z._debugInfo = at, z) : (z = o(z, x.children || []), z.return = D, z._debugInfo = at, z);
      }
      function q(D, z, x, k, ie) {
        return z === null || z.tag !== 7 ? (z = uc(
          x,
          D.mode,
          k,
          ie
        ), z.return = D, z._debugOwner = D, z._debugTask = D._debugTask, z._debugInfo = at, z) : (z = o(z, x), z.return = D, z._debugInfo = at, z);
      }
      function Z(D, z, x) {
        if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
          return z = ic(
            "" + z,
            D.mode,
            x
          ), z.return = D, z._debugOwner = D, z._debugTask = D._debugTask, z._debugInfo = at, z;
        if (typeof z == "object" && z !== null) {
          switch (z.$$typeof) {
            case _c:
              return x = Ms(
                z,
                D.mode,
                x
              ), Kn(x, z), x.return = D, D = Fl(z._debugInfo), x._debugInfo = at, at = D, x;
            case Ho:
              return z = Ky(
                z,
                D.mode,
                x
              ), z.return = D, z._debugInfo = at, z;
            case An:
              var k = Fl(z._debugInfo);
              return z = ls(z), D = Z(D, z, x), at = k, D;
          }
          if (Le(z) || Ge(z))
            return x = uc(
              z,
              D.mode,
              x,
              null
            ), x.return = D, x._debugOwner = D, x._debugTask = D._debugTask, D = Fl(z._debugInfo), x._debugInfo = at, at = D, x;
          if (typeof z.then == "function")
            return k = Fl(z._debugInfo), D = Z(
              D,
              Tf(z),
              x
            ), at = k, D;
          if (z.$$typeof === In)
            return Z(
              D,
              xs(D, z),
              x
            );
          Ze(D, z);
        }
        return typeof z == "function" && Ht(D, z), typeof z == "symbol" && rl(D, z), null;
      }
      function B(D, z, x, k) {
        var ie = z !== null ? z.key : null;
        if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
          return ie !== null ? null : h(D, z, "" + x, k);
        if (typeof x == "object" && x !== null) {
          switch (x.$$typeof) {
            case _c:
              return x.key === ie ? (ie = Fl(x._debugInfo), D = b(
                D,
                z,
                x,
                k
              ), at = ie, D) : null;
            case Ho:
              return x.key === ie ? T(D, z, x, k) : null;
            case An:
              return ie = Fl(x._debugInfo), x = ls(x), D = B(
                D,
                z,
                x,
                k
              ), at = ie, D;
          }
          if (Le(x) || Ge(x))
            return ie !== null ? null : (ie = Fl(x._debugInfo), D = q(
              D,
              z,
              x,
              k,
              null
            ), at = ie, D);
          if (typeof x.then == "function")
            return ie = Fl(x._debugInfo), D = B(
              D,
              z,
              Tf(x),
              k
            ), at = ie, D;
          if (x.$$typeof === In)
            return B(
              D,
              z,
              xs(D, x),
              k
            );
          Ze(D, x);
        }
        return typeof x == "function" && Ht(D, x), typeof x == "symbol" && rl(D, x), null;
      }
      function K(D, z, x, k, ie) {
        if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
          return D = D.get(x) || null, h(z, D, "" + k, ie);
        if (typeof k == "object" && k !== null) {
          switch (k.$$typeof) {
            case _c:
              return x = D.get(
                k.key === null ? x : k.key
              ) || null, D = Fl(k._debugInfo), z = b(
                z,
                x,
                k,
                ie
              ), at = D, z;
            case Ho:
              return D = D.get(
                k.key === null ? x : k.key
              ) || null, T(z, D, k, ie);
            case An:
              var Ke = Fl(k._debugInfo);
              return k = ls(k), z = K(
                D,
                z,
                x,
                k,
                ie
              ), at = Ke, z;
          }
          if (Le(k) || Ge(k))
            return x = D.get(x) || null, D = Fl(k._debugInfo), z = q(
              z,
              x,
              k,
              ie,
              null
            ), at = D, z;
          if (typeof k.then == "function")
            return Ke = Fl(k._debugInfo), z = K(
              D,
              z,
              x,
              Tf(k),
              ie
            ), at = Ke, z;
          if (k.$$typeof === In)
            return K(
              D,
              z,
              x,
              xs(z, k),
              ie
            );
          Ze(z, k);
        }
        return typeof k == "function" && Ht(z, k), typeof k == "symbol" && rl(z, k), null;
      }
      function ge(D, z, x, k) {
        if (typeof x != "object" || x === null) return k;
        switch (x.$$typeof) {
          case _c:
          case Ho:
            C(D, z, x);
            var ie = x.key;
            if (typeof ie != "string") break;
            if (k === null) {
              k = /* @__PURE__ */ new Set(), k.add(ie);
              break;
            }
            if (!k.has(ie)) {
              k.add(ie);
              break;
            }
            ue(z, function() {
              console.error(
                "Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.",
                ie
              );
            });
            break;
          case An:
            x = ls(x), ge(D, z, x, k);
        }
        return k;
      }
      function we(D, z, x, k) {
        for (var ie = null, Ke = null, ve = null, ke = z, We = z = 0, cl = null; ke !== null && We < x.length; We++) {
          ke.index > We ? (cl = ke, ke = null) : cl = ke.sibling;
          var kl = B(
            D,
            ke,
            x[We],
            k
          );
          if (kl === null) {
            ke === null && (ke = cl);
            break;
          }
          ie = ge(
            D,
            kl,
            x[We],
            ie
          ), e && ke && kl.alternate === null && t(D, ke), z = f(kl, z, We), ve === null ? Ke = kl : ve.sibling = kl, ve = kl, ke = cl;
        }
        if (We === x.length)
          return a(D, ke), Ut && lo(D, We), Ke;
        if (ke === null) {
          for (; We < x.length; We++)
            ke = Z(D, x[We], k), ke !== null && (ie = ge(
              D,
              ke,
              x[We],
              ie
            ), z = f(
              ke,
              z,
              We
            ), ve === null ? Ke = ke : ve.sibling = ke, ve = ke);
          return Ut && lo(D, We), Ke;
        }
        for (ke = i(ke); We < x.length; We++)
          cl = K(
            ke,
            D,
            We,
            x[We],
            k
          ), cl !== null && (ie = ge(
            D,
            cl,
            x[We],
            ie
          ), e && cl.alternate !== null && ke.delete(
            cl.key === null ? We : cl.key
          ), z = f(
            cl,
            z,
            We
          ), ve === null ? Ke = cl : ve.sibling = cl, ve = cl);
        return e && ke.forEach(function($o) {
          return t(D, $o);
        }), Ut && lo(D, We), Ke;
      }
      function ll(D, z, x, k) {
        if (x == null)
          throw Error("An iterable object provided no iterator.");
        for (var ie = null, Ke = null, ve = z, ke = z = 0, We = null, cl = null, kl = x.next(); ve !== null && !kl.done; ke++, kl = x.next()) {
          ve.index > ke ? (We = ve, ve = null) : We = ve.sibling;
          var $o = B(D, ve, kl.value, k);
          if ($o === null) {
            ve === null && (ve = We);
            break;
          }
          cl = ge(
            D,
            $o,
            kl.value,
            cl
          ), e && ve && $o.alternate === null && t(D, ve), z = f($o, z, ke), Ke === null ? ie = $o : Ke.sibling = $o, Ke = $o, ve = We;
        }
        if (kl.done)
          return a(D, ve), Ut && lo(D, ke), ie;
        if (ve === null) {
          for (; !kl.done; ke++, kl = x.next())
            ve = Z(D, kl.value, k), ve !== null && (cl = ge(
              D,
              ve,
              kl.value,
              cl
            ), z = f(
              ve,
              z,
              ke
            ), Ke === null ? ie = ve : Ke.sibling = ve, Ke = ve);
          return Ut && lo(D, ke), ie;
        }
        for (ve = i(ve); !kl.done; ke++, kl = x.next())
          We = K(
            ve,
            D,
            ke,
            kl.value,
            k
          ), We !== null && (cl = ge(
            D,
            We,
            kl.value,
            cl
          ), e && We.alternate !== null && ve.delete(
            We.key === null ? ke : We.key
          ), z = f(
            We,
            z,
            ke
          ), Ke === null ? ie = We : Ke.sibling = We, Ke = We);
        return e && ve.forEach(function(KE) {
          return t(D, KE);
        }), Ut && lo(D, ke), ie;
      }
      function Tt(D, z, x, k) {
        if (typeof x == "object" && x !== null && x.type === Je && x.key === null && (Sf(x, null, D), x = x.props.children), typeof x == "object" && x !== null) {
          switch (x.$$typeof) {
            case _c:
              var ie = Fl(x._debugInfo);
              e: {
                for (var Ke = x.key; z !== null; ) {
                  if (z.key === Ke) {
                    if (Ke = x.type, Ke === Je) {
                      if (z.tag === 7) {
                        a(
                          D,
                          z.sibling
                        ), k = o(
                          z,
                          x.props.children
                        ), k.return = D, k._debugOwner = x._owner, k._debugInfo = at, Sf(x, k, D), D = k;
                        break e;
                      }
                    } else if (z.elementType === Ke || I0(
                      z,
                      x
                    ) || typeof Ke == "object" && Ke !== null && Ke.$$typeof === An && ls(Ke) === z.type) {
                      a(
                        D,
                        z.sibling
                      ), k = o(z, x.props), Kn(k, x), k.return = D, k._debugOwner = x._owner, k._debugInfo = at, D = k;
                      break e;
                    }
                    a(D, z);
                    break;
                  } else t(D, z);
                  z = z.sibling;
                }
                x.type === Je ? (k = uc(
                  x.props.children,
                  D.mode,
                  k,
                  x.key
                ), k.return = D, k._debugOwner = D, k._debugTask = D._debugTask, k._debugInfo = at, Sf(x, k, D), D = k) : (k = Ms(
                  x,
                  D.mode,
                  k
                ), Kn(k, x), k.return = D, k._debugInfo = at, D = k);
              }
              return D = d(D), at = ie, D;
            case Ho:
              e: {
                for (ie = x, x = ie.key; z !== null; ) {
                  if (z.key === x)
                    if (z.tag === 4 && z.stateNode.containerInfo === ie.containerInfo && z.stateNode.implementation === ie.implementation) {
                      a(
                        D,
                        z.sibling
                      ), k = o(
                        z,
                        ie.children || []
                      ), k.return = D, D = k;
                      break e;
                    } else {
                      a(D, z);
                      break;
                    }
                  else t(D, z);
                  z = z.sibling;
                }
                k = Ky(
                  ie,
                  D.mode,
                  k
                ), k.return = D, D = k;
              }
              return d(D);
            case An:
              return ie = Fl(x._debugInfo), x = ls(x), D = Tt(
                D,
                z,
                x,
                k
              ), at = ie, D;
          }
          if (Le(x))
            return ie = Fl(x._debugInfo), D = we(
              D,
              z,
              x,
              k
            ), at = ie, D;
          if (Ge(x)) {
            if (ie = Fl(x._debugInfo), Ke = Ge(x), typeof Ke != "function")
              throw Error(
                "An object is not an iterable. This error is likely caused by a bug in React. Please file an issue."
              );
            var ve = Ke.call(x);
            return ve === x ? (D.tag !== 0 || Object.prototype.toString.call(D.type) !== "[object GeneratorFunction]" || Object.prototype.toString.call(ve) !== "[object Generator]") && (qS || console.error(
              "Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."
            ), qS = !0) : x.entries !== Ke || L1 || (console.error(
              "Using Maps as children is not supported. Use an array of keyed ReactElements instead."
            ), L1 = !0), D = ll(
              D,
              z,
              ve,
              k
            ), at = ie, D;
          }
          if (typeof x.then == "function")
            return ie = Fl(x._debugInfo), D = Tt(
              D,
              z,
              Tf(x),
              k
            ), at = ie, D;
          if (x.$$typeof === In)
            return Tt(
              D,
              z,
              xs(D, x),
              k
            );
          Ze(D, x);
        }
        return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (ie = "" + x, z !== null && z.tag === 6 ? (a(
          D,
          z.sibling
        ), k = o(z, ie), k.return = D, D = k) : (a(D, z), k = ic(
          ie,
          D.mode,
          k
        ), k.return = D, k._debugOwner = D, k._debugTask = D._debugTask, k._debugInfo = at, D = k), d(D)) : (typeof x == "function" && Ht(D, x), typeof x == "symbol" && rl(D, x), a(D, z));
      }
      return function(D, z, x, k) {
        var ie = at;
        at = null;
        try {
          Pp = 0;
          var Ke = Tt(
            D,
            z,
            x,
            k
          );
          return oy = null, Ke;
        } catch (cl) {
          if (cl === $p || cl === Pg) throw cl;
          var ve = P(29, cl, null, D.mode);
          ve.lanes = k, ve.return = D;
          var ke = ve._debugInfo = at;
          if (ve._debugOwner = D._debugOwner, ve._debugTask = D._debugTask, ke != null) {
            for (var We = ke.length - 1; 0 <= We; We--)
              if (typeof ke[We].stack == "string") {
                ve._debugOwner = ke[We], ve._debugTask = ke[We].debugTask;
                break;
              }
          }
          return ve;
        } finally {
          at = ie;
        }
      };
    }
    function vn(e) {
      var t = e.alternate;
      le(
        pa,
        pa.current & sy,
        e
      ), le(pi, e, e), Vc === null && (t === null || uy.current !== null || t.memoizedState !== null) && (Vc = e);
    }
    function vc(e) {
      if (e.tag === 22) {
        if (le(pa, pa.current, e), le(pi, e, e), Vc === null) {
          var t = e.alternate;
          t !== null && t.memoizedState !== null && (Vc = e);
        }
      } else mu(e);
    }
    function mu(e) {
      le(pa, pa.current, e), le(
        pi,
        pi.current,
        e
      );
    }
    function bn(e) {
      Ce(pi, e), Vc === e && (Vc = null), Ce(pa, e);
    }
    function Bi(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var a = t.memoizedState;
          if (a !== null && (a = a.dehydrated, a === null || a.data === Jo || li(a)))
            return t;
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
    function pm(e) {
      if (e !== null && typeof e != "function") {
        var t = String(e);
        IS.has(t) || (IS.add(t), console.error(
          "Expected the last optional `callback` argument to be a function. Instead received: %s.",
          e
        ));
      }
    }
    function dl(e, t, a, i) {
      var o = e.memoizedState, f = a(i, o);
      if (e.mode & cn) {
        Oe(!0);
        try {
          f = a(i, o);
        } finally {
          Oe(!1);
        }
      }
      f === void 0 && (t = oe(t) || "Component", kS.has(t) || (kS.add(t), console.error(
        "%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.",
        t
      ))), o = f == null ? o : Ie({}, o, f), e.memoizedState = o, e.lanes === 0 && (e.updateQueue.baseState = o);
    }
    function Yd(e, t, a, i, o, f, d) {
      var h = e.stateNode;
      if (typeof h.shouldComponentUpdate == "function") {
        if (a = h.shouldComponentUpdate(
          i,
          f,
          d
        ), e.mode & cn) {
          Oe(!0);
          try {
            a = h.shouldComponentUpdate(
              i,
              f,
              d
            );
          } finally {
            Oe(!1);
          }
        }
        return a === void 0 && console.error(
          "%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.",
          oe(t) || "Component"
        ), a;
      }
      return t.prototype && t.prototype.isPureReactComponent ? !Rs(a, i) || !Rs(o, f) : !0;
    }
    function qd(e, t, a, i) {
      var o = t.state;
      typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, i), t.state !== o && (e = he(e) || "Component", jS.has(e) || (jS.add(e), console.error(
        "%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.",
        e
      )), j1.enqueueReplaceState(
        t,
        t.state,
        null
      ));
    }
    function bc(e, t) {
      var a = t;
      if ("ref" in t) {
        a = {};
        for (var i in t)
          i !== "ref" && (a[i] = t[i]);
      }
      if (e = e.defaultProps) {
        a === t && (a = Ie({}, a));
        for (var o in e)
          a[o] === void 0 && (a[o] = e[o]);
      }
      return a;
    }
    function gm(e) {
      Q1(e), console.warn(
        `%s

%s
`,
        ry ? "An error occurred in the <" + ry + "> component." : "An error occurred in one of your React components.",
        `Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://react.dev/link/error-boundaries to learn more about error boundaries.`
      );
    }
    function cg(e) {
      var t = ry ? "The above error occurred in the <" + ry + "> component." : "The above error occurred in one of your React components.", a = "React will try to recreate this component tree from scratch using the error boundary you provided, " + ((Z1 || "Anonymous") + ".");
      if (typeof e == "object" && e !== null && typeof e.environmentName == "string") {
        var i = e.environmentName;
        e = [
          `%o

%s

%s
`,
          e,
          t,
          a
        ].slice(0), typeof e[0] == "string" ? e.splice(
          0,
          1,
          _T + e[0],
          UT,
          Av + i + Av,
          CT
        ) : e.splice(
          0,
          0,
          _T,
          UT,
          Av + i + Av,
          CT
        ), e.unshift(console), i = ZE.apply(console.error, e), i();
      } else
        console.error(
          `%o

%s

%s
`,
          e,
          t,
          a
        );
    }
    function wd(e) {
      Q1(e);
    }
    function Ef(e, t) {
      try {
        ry = t.source ? he(t.source) : null, Z1 = null;
        var a = t.value;
        if (L.actQueue !== null)
          L.thrownErrors.push(a);
        else {
          var i = e.onUncaughtError;
          i(a, { componentStack: t.stack });
        }
      } catch (o) {
        setTimeout(function() {
          throw o;
        });
      }
    }
    function Gd(e, t, a) {
      try {
        ry = a.source ? he(a.source) : null, Z1 = he(t);
        var i = e.onCaughtError;
        i(a.value, {
          componentStack: a.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null
        });
      } catch (o) {
        setTimeout(function() {
          throw o;
        });
      }
    }
    function Ea(e, t, a) {
      return a = Yu(a), a.tag = N1, a.payload = { element: null }, a.callback = function() {
        ue(t.source, Ef, e, t);
      }, a;
    }
    function pl(e) {
      return e = Yu(e), e.tag = N1, e;
    }
    function Zs(e, t, a, i) {
      var o = a.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var f = i.value;
        e.payload = function() {
          return o(f);
        }, e.callback = function() {
          P0(a), ue(
            i.source,
            Gd,
            t,
            a,
            i
          );
        };
      }
      var d = a.stateNode;
      d !== null && typeof d.componentDidCatch == "function" && (e.callback = function() {
        P0(a), ue(
          i.source,
          Gd,
          t,
          a,
          i
        ), typeof o != "function" && (is === null ? is = /* @__PURE__ */ new Set([this]) : is.add(this)), EE(this, i), typeof o == "function" || (a.lanes & 2) === 0 && console.error(
          "%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.",
          he(a) || "Unknown"
        );
      });
    }
    function Js(e, t, a, i, o) {
      if (a.flags |= 32768, El && _f(e, o), i !== null && typeof i == "object" && typeof i.then == "function") {
        if (t = a.alternate, t !== null && ca(
          t,
          a,
          o,
          !0
        ), Ut && (Vo = !0), a = pi.current, a !== null) {
          switch (a.tag) {
            case 13:
              return Vc === null ? uh() : a.alternate === null && ql === Zo && (ql = $1), a.flags &= -257, a.flags |= 65536, a.lanes = o, i === H1 ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), Lm(e, i, o)), !1;
            case 22:
              return a.flags |= 65536, i === H1 ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([i])
              }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : a.add(i)), Lm(e, i, o)), !1;
          }
          throw Error(
            "Unexpected Suspense handler tag (" + a.tag + "). This is a bug in React."
          );
        }
        return Lm(e, i, o), uh(), !1;
      }
      if (Ut)
        return Vo = !0, t = pi.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = o, i !== x1 && uf(
          pn(
            Error(
              "There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.",
              { cause: i }
            ),
            a
          )
        )) : (i !== x1 && uf(
          pn(
            Error(
              "There was an error while hydrating but React was able to recover by instead client rendering the entire root.",
              { cause: i }
            ),
            a
          )
        ), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, i = pn(i, a), o = Ea(
          e.stateNode,
          i,
          o
        ), of(e, o), ql !== Xr && (ql = my)), !1;
      var f = pn(
        Error(
          "There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.",
          { cause: i }
        ),
        a
      );
      if (c0 === null ? c0 = [f] : c0.push(f), ql !== Xr && (ql = my), t === null) return !0;
      i = pn(i, a), a = t;
      do {
        switch (a.tag) {
          case 3:
            return a.flags |= 65536, e = o & -o, a.lanes |= e, e = Ea(
              a.stateNode,
              i,
              e
            ), of(a, e), !1;
          case 1:
            if (t = a.type, f = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (is === null || !is.has(f))))
              return a.flags |= 65536, o &= -o, a.lanes |= o, o = pl(o), Zs(
                o,
                e,
                a,
                i
              ), of(a, o), !1;
        }
        a = a.return;
      } while (a !== null);
      return !1;
    }
    function Bl(e, t, a, i) {
      t.child = e === null ? VS(t, null, a, i) : fy(
        t,
        e.child,
        a,
        i
      );
    }
    function Xd(e, t, a, i, o) {
      a = a.render;
      var f = t.ref;
      if ("ref" in i) {
        var d = {};
        for (var h in i)
          h !== "ref" && (d[h] = i[h]);
      } else d = i;
      return fc(t), At(t), i = yc(
        e,
        t,
        a,
        d,
        f,
        o
      ), h = $a(), Al(), e !== null && !Oa ? (_i(e, t, o), Zu(e, t, o)) : (Ut && h && vd(t), t.flags |= 1, Bl(e, t, i, o), t.child);
    }
    function Qu(e, t, a, i, o) {
      if (e === null) {
        var f = a.type;
        return typeof f == "function" && !Zy(f) && f.defaultProps === void 0 && a.compare === null ? (a = to(f), t.tag = 15, t.type = a, Qd(t, f), Ks(
          e,
          t,
          a,
          i,
          o
        )) : (e = gd(
          a.type,
          null,
          i,
          t,
          t.mode,
          o
        ), e.ref = t.ref, e.return = t, t.child = e);
      }
      if (f = e.child, !Wd(e, o)) {
        var d = f.memoizedProps;
        if (a = a.compare, a = a !== null ? a : Rs, a(d, i) && e.ref === t.ref)
          return Zu(
            e,
            t,
            o
          );
      }
      return t.flags |= 1, e = Cu(f, i), e.ref = t.ref, e.return = t, t.child = e;
    }
    function Ks(e, t, a, i, o) {
      if (e !== null) {
        var f = e.memoizedProps;
        if (Rs(f, i) && e.ref === t.ref && t.type === e.type)
          if (Oa = !1, t.pendingProps = i = f, Wd(e, o))
            (e.flags & 131072) !== 0 && (Oa = !0);
          else
            return t.lanes = e.lanes, Zu(e, t, o);
      }
      return jd(
        e,
        t,
        a,
        i,
        o
      );
    }
    function Vd(e, t, a) {
      var i = t.pendingProps, o = i.children, f = e !== null ? e.memoizedState : null;
      if (i.mode === "hidden") {
        if ((t.flags & 128) !== 0) {
          if (i = f !== null ? f.baseLanes | a : a, e !== null) {
            for (o = t.child = e.child, f = 0; o !== null; )
              f = f | o.lanes | o.childLanes, o = o.sibling;
            t.childLanes = f & ~i;
          } else t.childLanes = 0, t.child = null;
          return Ld(
            e,
            t,
            i,
            a
          );
        }
        if ((a & 536870912) !== 0)
          t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ed(
            t,
            f !== null ? f.cachePool : null
          ), f !== null ? ka(t, f) : Cs(t), vc(t);
        else
          return t.lanes = t.childLanes = 536870912, Ld(
            e,
            t,
            f !== null ? f.baseLanes | a : a,
            a
          );
      } else
        f !== null ? (Ed(t, f.cachePool), ka(t, f), mu(t), t.memoizedState = null) : (e !== null && Ed(t, null), Cs(t), mu(t));
      return Bl(e, t, o, a), t.child;
    }
    function Ld(e, t, a, i) {
      var o = am();
      return o = o === null ? null : {
        parent: ya._currentValue,
        pool: o
      }, t.memoizedState = {
        baseLanes: a,
        cachePool: o
      }, e !== null && Ed(t, null), Cs(t), vc(t), e !== null && ca(e, t, i, !0), null;
    }
    function ks(e, t) {
      var a = t.ref;
      if (a === null)
        e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof a != "function" && typeof a != "object")
          throw Error(
            "Expected ref to be a function, an object returned by React.createRef(), or undefined/null."
          );
        (e === null || e.ref !== a) && (t.flags |= 4194816);
      }
    }
    function jd(e, t, a, i, o) {
      if (a.prototype && typeof a.prototype.render == "function") {
        var f = oe(a) || "Unknown";
        eT[f] || (console.error(
          "The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.",
          f,
          f
        ), eT[f] = !0);
      }
      return t.mode & cn && Fi.recordLegacyContextWarning(
        t,
        null
      ), e === null && (Qd(t, t.type), a.contextTypes && (f = oe(a) || "Unknown", lT[f] || (lT[f] = !0, console.error(
        "%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)",
        f
      )))), fc(t), At(t), a = yc(
        e,
        t,
        a,
        i,
        void 0,
        o
      ), i = $a(), Al(), e !== null && !Oa ? (_i(e, t, o), Zu(e, t, o)) : (Ut && i && vd(t), t.flags |= 1, Bl(e, t, a, o), t.child);
    }
    function vm(e, t, a, i, o, f) {
      return fc(t), At(t), jo = -1, Ip = e !== null && e.type !== t.type, t.updateQueue = null, a = df(
        t,
        i,
        a,
        o
      ), Hs(e, t), i = $a(), Al(), e !== null && !Oa ? (_i(e, t, f), Zu(e, t, f)) : (Ut && i && vd(t), t.flags |= 1, Bl(e, t, a, f), t.child);
    }
    function bm(e, t, a, i, o) {
      switch (X(t)) {
        case !1:
          var f = t.stateNode, d = new t.type(
            t.memoizedProps,
            f.context
          ).state;
          f.updater.enqueueSetState(f, d, null);
          break;
        case !0:
          t.flags |= 128, t.flags |= 65536, f = Error("Simulated error coming from DevTools");
          var h = o & -o;
          if (t.lanes |= h, d = tl, d === null)
            throw Error(
              "Expected a work-in-progress root. This is a bug in React. Please file an issue."
            );
          h = pl(h), Zs(
            h,
            d,
            t,
            pn(f, t)
          ), of(t, h);
      }
      if (fc(t), t.stateNode === null) {
        if (d = Pf, f = a.contextType, "contextType" in a && f !== null && (f === void 0 || f.$$typeof !== In) && !FS.has(a) && (FS.add(a), h = f === void 0 ? " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof f != "object" ? " However, it is set to a " + typeof f + "." : f.$$typeof === Ch ? " Did you accidentally pass the Context.Consumer instead?" : " However, it is set to an object with keys {" + Object.keys(f).join(", ") + "}.", console.error(
          "%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s",
          oe(a) || "Component",
          h
        )), typeof f == "object" && f !== null && (d = el(f)), f = new a(i, d), t.mode & cn) {
          Oe(!0);
          try {
            f = new a(i, d);
          } finally {
            Oe(!1);
          }
        }
        if (d = t.memoizedState = f.state !== null && f.state !== void 0 ? f.state : null, f.updater = j1, t.stateNode = f, f._reactInternals = t, f._reactInternalInstance = LS, typeof a.getDerivedStateFromProps == "function" && d === null && (d = oe(a) || "Component", QS.has(d) || (QS.add(d), console.error(
          "`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.",
          d,
          f.state === null ? "null" : "undefined",
          d
        ))), typeof a.getDerivedStateFromProps == "function" || typeof f.getSnapshotBeforeUpdate == "function") {
          var b = h = d = null;
          if (typeof f.componentWillMount == "function" && f.componentWillMount.__suppressDeprecationWarning !== !0 ? d = "componentWillMount" : typeof f.UNSAFE_componentWillMount == "function" && (d = "UNSAFE_componentWillMount"), typeof f.componentWillReceiveProps == "function" && f.componentWillReceiveProps.__suppressDeprecationWarning !== !0 ? h = "componentWillReceiveProps" : typeof f.UNSAFE_componentWillReceiveProps == "function" && (h = "UNSAFE_componentWillReceiveProps"), typeof f.componentWillUpdate == "function" && f.componentWillUpdate.__suppressDeprecationWarning !== !0 ? b = "componentWillUpdate" : typeof f.UNSAFE_componentWillUpdate == "function" && (b = "UNSAFE_componentWillUpdate"), d !== null || h !== null || b !== null) {
            f = oe(a) || "Component";
            var T = typeof a.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
            JS.has(f) || (JS.add(f), console.error(
              `Unsafe legacy lifecycles will not be called for components using new component APIs.

%s uses %s but also contains the following legacy lifecycles:%s%s%s

The above lifecycles should be removed. Learn more about this warning here:
https://react.dev/link/unsafe-component-lifecycles`,
              f,
              T,
              d !== null ? `
  ` + d : "",
              h !== null ? `
  ` + h : "",
              b !== null ? `
  ` + b : ""
            ));
          }
        }
        f = t.stateNode, d = oe(a) || "Component", f.render || (a.prototype && typeof a.prototype.render == "function" ? console.error(
          "No `render` method found on the %s instance: did you accidentally return an object from the constructor?",
          d
        ) : console.error(
          "No `render` method found on the %s instance: you may have forgotten to define `render`.",
          d
        )), !f.getInitialState || f.getInitialState.isReactClassApproved || f.state || console.error(
          "getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?",
          d
        ), f.getDefaultProps && !f.getDefaultProps.isReactClassApproved && console.error(
          "getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.",
          d
        ), f.contextType && console.error(
          "contextType was defined as an instance property on %s. Use a static property to define contextType instead.",
          d
        ), a.childContextTypes && !WS.has(a) && (WS.add(a), console.error(
          "%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)",
          d
        )), a.contextTypes && !$S.has(a) && ($S.add(a), console.error(
          "%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)",
          d
        )), typeof f.componentShouldUpdate == "function" && console.error(
          "%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.",
          d
        ), a.prototype && a.prototype.isPureReactComponent && typeof f.shouldComponentUpdate < "u" && console.error(
          "%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.",
          oe(a) || "A pure component"
        ), typeof f.componentDidUnmount == "function" && console.error(
          "%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?",
          d
        ), typeof f.componentDidReceiveProps == "function" && console.error(
          "%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().",
          d
        ), typeof f.componentWillRecieveProps == "function" && console.error(
          "%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?",
          d
        ), typeof f.UNSAFE_componentWillRecieveProps == "function" && console.error(
          "%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?",
          d
        ), h = f.props !== i, f.props !== void 0 && h && console.error(
          "When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.",
          d
        ), f.defaultProps && console.error(
          "Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.",
          d,
          d
        ), typeof f.getSnapshotBeforeUpdate != "function" || typeof f.componentDidUpdate == "function" || ZS.has(a) || (ZS.add(a), console.error(
          "%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.",
          oe(a)
        )), typeof f.getDerivedStateFromProps == "function" && console.error(
          "%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.",
          d
        ), typeof f.getDerivedStateFromError == "function" && console.error(
          "%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.",
          d
        ), typeof a.getSnapshotBeforeUpdate == "function" && console.error(
          "%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.",
          d
        ), (h = f.state) && (typeof h != "object" || Le(h)) && console.error("%s.state: must be set to an object or null", d), typeof f.getChildContext == "function" && typeof a.childContextTypes != "object" && console.error(
          "%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().",
          d
        ), f = t.stateNode, f.props = i, f.state = t.memoizedState, f.refs = {}, Ka(t), d = a.contextType, f.context = typeof d == "object" && d !== null ? el(d) : Pf, f.state === i && (d = oe(a) || "Component", KS.has(d) || (KS.add(d), console.error(
          "%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.",
          d
        ))), t.mode & cn && Fi.recordLegacyContextWarning(
          t,
          f
        ), Fi.recordUnsafeLifecycleWarnings(
          t,
          f
        ), f.state = t.memoizedState, d = a.getDerivedStateFromProps, typeof d == "function" && (dl(
          t,
          a,
          d,
          i
        ), f.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof f.getSnapshotBeforeUpdate == "function" || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (d = f.state, typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount(), d !== f.state && (console.error(
          "%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.",
          he(t) || "Component"
        ), j1.enqueueReplaceState(
          f,
          f.state,
          null
        )), ff(t, i, f, o), qu(), f.state = t.memoizedState), typeof f.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Wi) !== il && (t.flags |= 134217728), f = !0;
      } else if (e === null) {
        f = t.stateNode;
        var q = t.memoizedProps;
        h = bc(a, q), f.props = h;
        var Z = f.context;
        b = a.contextType, d = Pf, typeof b == "object" && b !== null && (d = el(b)), T = a.getDerivedStateFromProps, b = typeof T == "function" || typeof f.getSnapshotBeforeUpdate == "function", q = t.pendingProps !== q, b || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (q || Z !== d) && qd(
          t,
          f,
          i,
          d
        ), es = !1;
        var B = t.memoizedState;
        f.state = B, ff(t, i, f, o), qu(), Z = t.memoizedState, q || B !== Z || es ? (typeof T == "function" && (dl(
          t,
          a,
          T,
          i
        ), Z = t.memoizedState), (h = es || Yd(
          t,
          a,
          h,
          i,
          B,
          Z,
          d
        )) ? (b || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Wi) !== il && (t.flags |= 134217728)) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Wi) !== il && (t.flags |= 134217728), t.memoizedProps = i, t.memoizedState = Z), f.props = i, f.state = Z, f.context = d, f = h) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Wi) !== il && (t.flags |= 134217728), f = !1);
      } else {
        f = t.stateNode, rc(e, t), d = t.memoizedProps, b = bc(a, d), f.props = b, T = t.pendingProps, B = f.context, Z = a.contextType, h = Pf, typeof Z == "object" && Z !== null && (h = el(Z)), q = a.getDerivedStateFromProps, (Z = typeof q == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (d !== T || B !== h) && qd(
          t,
          f,
          i,
          h
        ), es = !1, B = t.memoizedState, f.state = B, ff(t, i, f, o), qu();
        var K = t.memoizedState;
        d !== T || B !== K || es || e !== null && e.dependencies !== null && oc(e.dependencies) ? (typeof q == "function" && (dl(
          t,
          a,
          q,
          i
        ), K = t.memoizedState), (b = es || Yd(
          t,
          a,
          b,
          i,
          B,
          K,
          h
        ) || e !== null && e.dependencies !== null && oc(e.dependencies)) ? (Z || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(i, K, h), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(
          i,
          K,
          h
        )), typeof f.componentDidUpdate == "function" && (t.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || d === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = K), f.props = i, f.state = K, f.context = h, f = b) : (typeof f.componentDidUpdate != "function" || d === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), f = !1);
      }
      if (h = f, ks(e, t), d = (t.flags & 128) !== 0, h || d) {
        if (h = t.stateNode, Vt(t), d && typeof a.getDerivedStateFromError != "function")
          a = null, tu = -1;
        else {
          if (At(t), a = OS(h), t.mode & cn) {
            Oe(!0);
            try {
              OS(h);
            } finally {
              Oe(!1);
            }
          }
          Al();
        }
        t.flags |= 1, e !== null && d ? (t.child = fy(
          t,
          e.child,
          null,
          o
        ), t.child = fy(
          t,
          null,
          a,
          o
        )) : Bl(e, t, a, o), t.memoizedState = h.state, e = t.child;
      } else
        e = Zu(
          e,
          t,
          o
        );
      return o = t.stateNode, f && o.props !== i && (dy || console.error(
        "It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.",
        he(t) || "a component"
      ), dy = !0), e;
    }
    function Sm(e, t, a, i) {
      return no(), t.flags |= 256, Bl(e, t, a, i), t.child;
    }
    function Qd(e, t) {
      t && t.childContextTypes && console.error(
        `childContextTypes cannot be defined on a function component.
  %s.childContextTypes = ...`,
        t.displayName || t.name || "Component"
      ), typeof t.getDerivedStateFromProps == "function" && (e = oe(t) || "Unknown", aT[e] || (console.error(
        "%s: Function components do not support getDerivedStateFromProps.",
        e
      ), aT[e] = !0)), typeof t.contextType == "object" && t.contextType !== null && (t = oe(t) || "Unknown", tT[t] || (console.error(
        "%s: Function components do not support contextType.",
        t
      ), tT[t] = !0));
    }
    function $s(e) {
      return { baseLanes: e, cachePool: ag() };
    }
    function Zd(e, t, a) {
      return e = e !== null ? e.childLanes & ~a : 0, t && (e |= Au), e;
    }
    function og(e, t, a) {
      var i, o = t.pendingProps;
      O(t) && (t.flags |= 128);
      var f = !1, d = (t.flags & 128) !== 0;
      if ((i = d) || (i = e !== null && e.memoizedState === null ? !1 : (pa.current & e0) !== 0), i && (f = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
        if (Ut) {
          if (f ? vn(t) : mu(t), Ut) {
            var h = Yl, b;
            if (!(b = !h)) {
              e: {
                var T = h;
                for (b = Gc; T.nodeType !== 8; ) {
                  if (!b) {
                    b = null;
                    break e;
                  }
                  if (T = ra(T.nextSibling), T === null) {
                    b = null;
                    break e;
                  }
                }
                b = T;
              }
              b !== null ? (cu(), t.memoizedState = {
                dehydrated: b,
                treeContext: Hr !== null ? { id: Go, overflow: Xo } : null,
                retryLane: 536870912,
                hydrationErrors: null
              }, T = P(18, null, null, il), T.stateNode = b, T.return = t, t.child = T, zn = t, Yl = null, b = !0) : b = !1, b = !b;
            }
            b && (ky(
              t,
              h
            ), Hu(t));
          }
          if (h = t.memoizedState, h !== null && (h = h.dehydrated, h !== null))
            return li(h) ? t.lanes = 32 : t.lanes = 536870912, null;
          bn(t);
        }
        return h = o.children, o = o.fallback, f ? (mu(t), f = t.mode, h = Ws(
          {
            mode: "hidden",
            children: h
          },
          f
        ), o = uc(
          o,
          f,
          a,
          null
        ), h.return = t, o.return = t, h.sibling = o, t.child = h, f = t.child, f.memoizedState = $s(a), f.childLanes = Zd(
          e,
          i,
          a
        ), t.memoizedState = K1, o) : (vn(t), Jd(
          t,
          h
        ));
      }
      var q = e.memoizedState;
      if (q !== null && (h = q.dehydrated, h !== null)) {
        if (d)
          t.flags & 256 ? (vn(t), t.flags &= -257, t = Kd(
            e,
            t,
            a
          )) : t.memoizedState !== null ? (mu(t), t.child = e.child, t.flags |= 128, t = null) : (mu(t), f = o.fallback, h = t.mode, o = Ws(
            {
              mode: "visible",
              children: o.children
            },
            h
          ), f = uc(
            f,
            h,
            a,
            null
          ), f.flags |= 2, o.return = t, f.return = t, o.sibling = f, t.child = o, fy(
            t,
            e.child,
            null,
            a
          ), o = t.child, o.memoizedState = $s(a), o.childLanes = Zd(
            e,
            i,
            a
          ), t.memoizedState = K1, t = f);
        else if (vn(t), Ut && console.error(
          "We should not be hydrating here. This is a bug in React. Please file a bug."
        ), li(h)) {
          if (i = h.nextSibling && h.nextSibling.dataset, i) {
            b = i.dgst;
            var Z = i.msg;
            T = i.stck;
            var B = i.cstck;
          }
          h = Z, i = b, o = T, b = f = B, f = Error(h || "The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering."), f.stack = o || "", f.digest = i, i = b === void 0 ? null : b, o = {
            value: f,
            source: null,
            stack: i
          }, typeof i == "string" && O1.set(
            f,
            o
          ), uf(o), t = Kd(
            e,
            t,
            a
          );
        } else if (Oa || ca(
          e,
          t,
          a,
          !1
        ), i = (a & e.childLanes) !== 0, Oa || i) {
          if (i = tl, i !== null && (o = a & -a, o = (o & 42) !== 0 ? 1 : it(
            o
          ), o = (o & (i.suspendedLanes | a)) !== 0 ? 0 : o, o !== 0 && o !== q.retryLane))
            throw q.retryLane = o, Ja(
              e,
              o
            ), gl(
              i,
              e,
              o
            ), PS;
          h.data === Jo || uh(), t = Kd(
            e,
            t,
            a
          );
        } else
          h.data === Jo ? (t.flags |= 192, t.child = e.child, t = null) : (e = q.treeContext, Yl = ra(
            h.nextSibling
          ), zn = t, Ut = !0, Nr = null, Vo = !1, di = null, Gc = !1, e !== null && (cu(), si[ri++] = Go, si[ri++] = Xo, si[ri++] = Hr, Go = e.id, Xo = e.overflow, Hr = t), t = Jd(
            t,
            o.children
          ), t.flags |= 4096);
        return t;
      }
      return f ? (mu(t), f = o.fallback, h = t.mode, b = e.child, T = b.sibling, o = Cu(
        b,
        {
          mode: "hidden",
          children: o.children
        }
      ), o.subtreeFlags = b.subtreeFlags & 65011712, T !== null ? f = Cu(
        T,
        f
      ) : (f = uc(
        f,
        h,
        a,
        null
      ), f.flags |= 2), f.return = t, o.return = t, o.sibling = f, t.child = o, o = f, f = t.child, h = e.child.memoizedState, h === null ? h = $s(a) : (b = h.cachePool, b !== null ? (T = ya._currentValue, b = b.parent !== T ? { parent: T, pool: T } : b) : b = ag(), h = {
        baseLanes: h.baseLanes | a,
        cachePool: b
      }), f.memoizedState = h, f.childLanes = Zd(
        e,
        i,
        a
      ), t.memoizedState = K1, o) : (vn(t), a = e.child, e = a.sibling, a = Cu(a, {
        mode: "visible",
        children: o.children
      }), a.return = t, a.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = a, t.memoizedState = null, a);
    }
    function Jd(e, t) {
      return t = Ws(
        { mode: "visible", children: t },
        e.mode
      ), t.return = e, e.child = t;
    }
    function Ws(e, t) {
      return e = P(22, e, null, t), e.lanes = 0, e.stateNode = {
        _visibility: Zg,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }, e;
    }
    function Kd(e, t, a) {
      return fy(t, e.child, null, a), e = Jd(
        t,
        t.pendingProps.children
      ), e.flags |= 2, t.memoizedState = null, e;
    }
    function kd(e, t, a) {
      e.lanes |= t;
      var i = e.alternate;
      i !== null && (i.lanes |= t), Py(
        e.return,
        t,
        a
      );
    }
    function Tm(e, t) {
      var a = Le(e);
      return e = !a && typeof Ge(e) == "function", a || e ? (a = a ? "array" : "iterable", console.error(
        "A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>",
        a,
        t,
        a
      ), !1) : !0;
    }
    function $d(e, t, a, i, o) {
      var f = e.memoizedState;
      f === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: i,
        tail: a,
        tailMode: o
      } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = i, f.tail = a, f.tailMode = o);
    }
    function Em(e, t, a) {
      var i = t.pendingProps, o = i.revealOrder, f = i.tail;
      if (i = i.children, o !== void 0 && o !== "forwards" && o !== "backwards" && o !== "together" && !nT[o])
        if (nT[o] = !0, typeof o == "string")
          switch (o.toLowerCase()) {
            case "together":
            case "forwards":
            case "backwards":
              console.error(
                '"%s" is not a valid value for revealOrder on <SuspenseList />. Use lowercase "%s" instead.',
                o,
                o.toLowerCase()
              );
              break;
            case "forward":
            case "backward":
              console.error(
                '"%s" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use "%ss" instead.',
                o,
                o.toLowerCase()
              );
              break;
            default:
              console.error(
                '"%s" is not a supported revealOrder on <SuspenseList />. Did you mean "together", "forwards" or "backwards"?',
                o
              );
          }
        else
          console.error(
            '%s is not a supported value for revealOrder on <SuspenseList />. Did you mean "together", "forwards" or "backwards"?',
            o
          );
      f === void 0 || J1[f] || (f !== "collapsed" && f !== "hidden" ? (J1[f] = !0, console.error(
        '"%s" is not a supported value for tail on <SuspenseList />. Did you mean "collapsed" or "hidden"?',
        f
      )) : o !== "forwards" && o !== "backwards" && (J1[f] = !0, console.error(
        '<SuspenseList tail="%s" /> is only valid if revealOrder is "forwards" or "backwards". Did you mean to specify revealOrder="forwards"?',
        f
      )));
      e: if ((o === "forwards" || o === "backwards") && i !== void 0 && i !== null && i !== !1)
        if (Le(i)) {
          for (var d = 0; d < i.length; d++)
            if (!Tm(i[d], d)) break e;
        } else if (d = Ge(i), typeof d == "function") {
          if (d = d.call(i))
            for (var h = d.next(), b = 0; !h.done; h = d.next()) {
              if (!Tm(h.value, b)) break e;
              b++;
            }
        } else
          console.error(
            'A single row was passed to a <SuspenseList revealOrder="%s" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?',
            o
          );
      if (Bl(e, t, i, a), i = pa.current, (i & e0) !== 0)
        i = i & sy | e0, t.flags |= 128;
      else {
        if (e !== null && (e.flags & 128) !== 0)
          e: for (e = t.child; e !== null; ) {
            if (e.tag === 13)
              e.memoizedState !== null && kd(
                e,
                a,
                t
              );
            else if (e.tag === 19)
              kd(e, a, t);
            else if (e.child !== null) {
              e.child.return = e, e = e.child;
              continue;
            }
            if (e === t) break e;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t)
                break e;
              e = e.return;
            }
            e.sibling.return = e.return, e = e.sibling;
          }
        i &= sy;
      }
      switch (le(pa, i, t), o) {
        case "forwards":
          for (a = t.child, o = null; a !== null; )
            e = a.alternate, e !== null && Bi(e) === null && (o = a), a = a.sibling;
          a = o, a === null ? (o = t.child, t.child = null) : (o = a.sibling, a.sibling = null), $d(
            t,
            !1,
            o,
            a,
            f
          );
          break;
        case "backwards":
          for (a = null, o = t.child, t.child = null; o !== null; ) {
            if (e = o.alternate, e !== null && Bi(e) === null) {
              t.child = o;
              break;
            }
            e = o.sibling, o.sibling = a, a = o, o = e;
          }
          $d(
            t,
            !0,
            a,
            null,
            f
          );
          break;
        case "together":
          $d(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function Zu(e, t, a) {
      if (e !== null && (t.dependencies = e.dependencies), tu = -1, ns |= t.lanes, (a & t.childLanes) === 0)
        if (e !== null) {
          if (ca(
            e,
            t,
            a,
            !1
          ), (a & t.childLanes) === 0)
            return null;
        } else return null;
      if (e !== null && t.child !== e.child)
        throw Error("Resuming work not yet implemented.");
      if (t.child !== null) {
        for (e = t.child, a = Cu(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
          e = e.sibling, a = a.sibling = Cu(e, e.pendingProps), a.return = t;
        a.sibling = null;
      }
      return t.child;
    }
    function Wd(e, t) {
      return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && oc(e)));
    }
    function o1(e, t, a) {
      switch (t.tag) {
        case 3:
          gt(
            t,
            t.stateNode.containerInfo
          ), cc(
            t,
            ya,
            e.memoizedState.cache
          ), no();
          break;
        case 27:
        case 5:
          j(t);
          break;
        case 4:
          gt(
            t,
            t.stateNode.containerInfo
          );
          break;
        case 10:
          cc(
            t,
            t.type,
            t.memoizedProps.value
          );
          break;
        case 12:
          (a & t.childLanes) !== 0 && (t.flags |= 4), t.flags |= 2048;
          var i = t.stateNode;
          i.effectDuration = -0, i.passiveEffectDuration = -0;
          break;
        case 13:
          if (i = t.memoizedState, i !== null)
            return i.dehydrated !== null ? (vn(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? og(
              e,
              t,
              a
            ) : (vn(t), e = Zu(
              e,
              t,
              a
            ), e !== null ? e.sibling : null);
          vn(t);
          break;
        case 19:
          var o = (e.flags & 128) !== 0;
          if (i = (a & t.childLanes) !== 0, i || (ca(
            e,
            t,
            a,
            !1
          ), i = (a & t.childLanes) !== 0), o) {
            if (i)
              return Em(
                e,
                t,
                a
              );
            t.flags |= 128;
          }
          if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), le(
            pa,
            pa.current,
            t
          ), i) break;
          return null;
        case 22:
        case 23:
          return t.lanes = 0, Vd(e, t, a);
        case 24:
          cc(
            t,
            ya,
            e.memoizedState.cache
          );
      }
      return Zu(e, t, a);
    }
    function Fd(e, t, a) {
      if (t._debugNeedsRemount && e !== null) {
        a = gd(
          t.type,
          t.key,
          t.pendingProps,
          t._debugOwner || null,
          t.mode,
          t.lanes
        ), a._debugStack = t._debugStack, a._debugTask = t._debugTask;
        var i = t.return;
        if (i === null) throw Error("Cannot swap the root fiber.");
        if (e.alternate = null, t.alternate = null, a.index = t.index, a.sibling = t.sibling, a.return = t.return, a.ref = t.ref, a._debugInfo = t._debugInfo, t === i.child)
          i.child = a;
        else {
          var o = i.child;
          if (o === null)
            throw Error("Expected parent to have a child.");
          for (; o.sibling !== t; )
            if (o = o.sibling, o === null)
              throw Error("Expected to find the previous sibling.");
          o.sibling = a;
        }
        return t = i.deletions, t === null ? (i.deletions = [e], i.flags |= 16) : t.push(e), a.flags |= 2, a;
      }
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps || t.type !== e.type)
          Oa = !0;
        else {
          if (!Wd(e, a) && (t.flags & 128) === 0)
            return Oa = !1, o1(
              e,
              t,
              a
            );
          Oa = (e.flags & 131072) !== 0;
        }
      else
        Oa = !1, (i = Ut) && (cu(), i = (t.flags & 1048576) !== 0), i && (i = t.index, cu(), eg(t, Kg, i));
      switch (t.lanes = 0, t.tag) {
        case 16:
          e: if (i = t.pendingProps, e = ls(t.elementType), t.type = e, typeof e == "function")
            Zy(e) ? (i = bc(
              e,
              i
            ), t.tag = 1, t.type = e = to(e), t = bm(
              null,
              t,
              e,
              i,
              a
            )) : (t.tag = 0, Qd(t, e), t.type = e = to(e), t = jd(
              null,
              t,
              e,
              i,
              a
            ));
          else {
            if (e != null) {
              if (o = e.$$typeof, o === ji) {
                t.tag = 11, t.type = e = Qy(e), t = Xd(
                  null,
                  t,
                  e,
                  i,
                  a
                );
                break e;
              } else if (o === Sr) {
                t.tag = 14, t = Qu(
                  null,
                  t,
                  e,
                  i,
                  a
                );
                break e;
              }
            }
            throw t = "", e !== null && typeof e == "object" && e.$$typeof === An && (t = " Did you wrap a component in React.lazy() more than once?"), e = oe(e) || e, Error(
              "Element type is invalid. Received a promise that resolves to: " + e + ". Lazy element type must resolve to a class or function." + t
            );
          }
          return t;
        case 0:
          return jd(
            e,
            t,
            t.type,
            t.pendingProps,
            a
          );
        case 1:
          return i = t.type, o = bc(
            i,
            t.pendingProps
          ), bm(
            e,
            t,
            i,
            o,
            a
          );
        case 3:
          e: {
            if (gt(
              t,
              t.stateNode.containerInfo
            ), e === null)
              throw Error(
                "Should have a current fiber. This is a bug in React."
              );
            i = t.pendingProps;
            var f = t.memoizedState;
            o = f.element, rc(e, t), ff(t, i, null, a);
            var d = t.memoizedState;
            if (i = d.cache, cc(t, ya, i), i !== f.cache && em(
              t,
              [ya],
              a,
              !0
            ), qu(), i = d.element, f.isDehydrated)
              if (f = {
                element: i,
                isDehydrated: !1,
                cache: d.cache
              }, t.updateQueue.baseState = f, t.memoizedState = f, t.flags & 256) {
                t = Sm(
                  e,
                  t,
                  i,
                  a
                );
                break e;
              } else if (i !== o) {
                o = pn(
                  Error(
                    "This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."
                  ),
                  t
                ), uf(o), t = Sm(
                  e,
                  t,
                  i,
                  a
                );
                break e;
              } else {
                switch (e = t.stateNode.containerInfo, e.nodeType) {
                  case 9:
                    e = e.body;
                    break;
                  default:
                    e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
                }
                for (Yl = ra(e.firstChild), zn = t, Ut = !0, Nr = null, Vo = !1, di = null, Gc = !0, e = VS(
                  t,
                  null,
                  i,
                  a
                ), t.child = e; e; )
                  e.flags = e.flags & -3 | 4096, e = e.sibling;
              }
            else {
              if (no(), i === o) {
                t = Zu(
                  e,
                  t,
                  a
                );
                break e;
              }
              Bl(
                e,
                t,
                i,
                a
              );
            }
            t = t.child;
          }
          return t;
        case 26:
          return ks(e, t), e === null ? (e = Li(
            t.type,
            null,
            t.pendingProps,
            null
          )) ? t.memoizedState = e : Ut || (e = t.type, a = t.pendingProps, i = Gt(
            ni.current
          ), i = ot(
            i
          ).createElement(e), i[za] = t, i[nn] = a, bl(i, e, a), $t(i), t.stateNode = i) : t.memoizedState = Li(
            t.type,
            e.memoizedProps,
            t.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return j(t), e === null && Ut && (i = Gt(ni.current), o = M(), i = t.stateNode = cp(
            t.type,
            t.pendingProps,
            i,
            o,
            !1
          ), Vo || (o = kt(
            i,
            t.type,
            t.pendingProps,
            o
          ), o !== null && (ou(t, 0).serverProps = o)), zn = t, Gc = !0, o = Yl, ti(t.type) ? (pb = o, Yl = ra(
            i.firstChild
          )) : Yl = o), Bl(
            e,
            t,
            t.pendingProps.children,
            a
          ), ks(e, t), e === null && (t.flags |= 4194304), t.child;
        case 5:
          return e === null && Ut && (f = M(), i = od(
            t.type,
            f.ancestorInfo
          ), o = Yl, (d = !o) || (d = zc(
            o,
            t.type,
            t.pendingProps,
            Gc
          ), d !== null ? (t.stateNode = d, Vo || (f = kt(
            d,
            t.type,
            t.pendingProps,
            f
          ), f !== null && (ou(t, 0).serverProps = f)), zn = t, Yl = ra(
            d.firstChild
          ), Gc = !1, f = !0) : f = !1, d = !f), d && (i && ky(t, o), Hu(t))), j(t), o = t.type, f = t.pendingProps, d = e !== null ? e.memoizedProps : null, i = f.children, ei(o, f) ? i = null : d !== null && ei(o, d) && (t.flags |= 32), t.memoizedState !== null && (o = yc(
            e,
            t,
            jn,
            null,
            null,
            a
          ), m0._currentValue = o), ks(e, t), Bl(
            e,
            t,
            i,
            a
          ), t.child;
        case 6:
          return e === null && Ut && (e = t.pendingProps, a = M(), i = a.ancestorInfo.current, e = i != null ? Ss(
            e,
            i.tag,
            a.ancestorInfo.implicitRootScope
          ) : !0, a = Yl, (i = !a) || (i = sa(
            a,
            t.pendingProps,
            Gc
          ), i !== null ? (t.stateNode = i, zn = t, Yl = null, i = !0) : i = !1, i = !i), i && (e && ky(t, a), Hu(t))), null;
        case 13:
          return og(e, t, a);
        case 4:
          return gt(
            t,
            t.stateNode.containerInfo
          ), i = t.pendingProps, e === null ? t.child = fy(
            t,
            null,
            i,
            a
          ) : Bl(
            e,
            t,
            i,
            a
          ), t.child;
        case 11:
          return Xd(
            e,
            t,
            t.type,
            t.pendingProps,
            a
          );
        case 7:
          return Bl(
            e,
            t,
            t.pendingProps,
            a
          ), t.child;
        case 8:
          return Bl(
            e,
            t,
            t.pendingProps.children,
            a
          ), t.child;
        case 12:
          return t.flags |= 4, t.flags |= 2048, i = t.stateNode, i.effectDuration = -0, i.passiveEffectDuration = -0, Bl(
            e,
            t,
            t.pendingProps.children,
            a
          ), t.child;
        case 10:
          return i = t.type, o = t.pendingProps, f = o.value, "value" in o || uT || (uT = !0, console.error(
            "The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?"
          )), cc(t, i, f), Bl(
            e,
            t,
            o.children,
            a
          ), t.child;
        case 9:
          return o = t.type._context, i = t.pendingProps.children, typeof i != "function" && console.error(
            "A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."
          ), fc(t), o = el(o), At(t), i = X1(
            i,
            o,
            void 0
          ), Al(), t.flags |= 1, Bl(
            e,
            t,
            i,
            a
          ), t.child;
        case 14:
          return Qu(
            e,
            t,
            t.type,
            t.pendingProps,
            a
          );
        case 15:
          return Ks(
            e,
            t,
            t.type,
            t.pendingProps,
            a
          );
        case 19:
          return Em(
            e,
            t,
            a
          );
        case 31:
          return i = t.pendingProps, a = t.mode, i = {
            mode: i.mode,
            children: i.children
          }, e === null ? (e = Ws(
            i,
            a
          ), e.ref = t.ref, t.child = e, e.return = t, t = e) : (e = Cu(e.child, i), e.ref = t.ref, t.child = e, e.return = t, t = e), t;
        case 22:
          return Vd(e, t, a);
        case 24:
          return fc(t), i = el(ya), e === null ? (o = am(), o === null && (o = tl, f = _s(), o.pooledCache = f, uo(f), f !== null && (o.pooledCacheLanes |= a), o = f), t.memoizedState = {
            parent: i,
            cache: o
          }, Ka(t), cc(t, ya, o)) : ((e.lanes & a) !== 0 && (rc(e, t), ff(t, null, null, a), qu()), o = e.memoizedState, f = t.memoizedState, o.parent !== i ? (o = {
            parent: i,
            cache: i
          }, t.memoizedState = o, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = o), cc(t, ya, i)) : (i = f.cache, cc(t, ya, i), i !== o.cache && em(
            t,
            [ya],
            a,
            !0
          ))), Bl(
            e,
            t,
            t.pendingProps.children,
            a
          ), t.child;
        case 29:
          throw t.pendingProps;
      }
      throw Error(
        "Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue."
      );
    }
    function Fa(e) {
      e.flags |= 4;
    }
    function Fs(e, t) {
      if (t.type !== "stylesheet" || (t.state.loading & gi) !== $r)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !rr(t)) {
        if (t = pi.current, t !== null && ((ht & 4194048) === ht ? Vc !== null : (ht & 62914560) !== ht && (ht & 536870912) === 0 || t !== Vc))
          throw Wp = H1, mS;
        e.flags |= 8192;
      }
    }
    function Is(e, t) {
      t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Xt() : 536870912, e.lanes |= t, jr |= t);
    }
    function Sc(e, t) {
      if (!Ut)
        switch (e.tailMode) {
          case "hidden":
            t = e.tail;
            for (var a = null; t !== null; )
              t.alternate !== null && (a = t), t = t.sibling;
            a === null ? e.tail = null : a.sibling = null;
            break;
          case "collapsed":
            a = e.tail;
            for (var i = null; a !== null; )
              a.alternate !== null && (i = a), a = a.sibling;
            i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
        }
    }
    function Lt(e) {
      var t = e.alternate !== null && e.alternate.child === e.child, a = 0, i = 0;
      if (t)
        if ((e.mode & Xa) !== il) {
          for (var o = e.selfBaseDuration, f = e.child; f !== null; )
            a |= f.lanes | f.childLanes, i |= f.subtreeFlags & 65011712, i |= f.flags & 65011712, o += f.treeBaseDuration, f = f.sibling;
          e.treeBaseDuration = o;
        } else
          for (o = e.child; o !== null; )
            a |= o.lanes | o.childLanes, i |= o.subtreeFlags & 65011712, i |= o.flags & 65011712, o.return = e, o = o.sibling;
      else if ((e.mode & Xa) !== il) {
        o = e.actualDuration, f = e.selfBaseDuration;
        for (var d = e.child; d !== null; )
          a |= d.lanes | d.childLanes, i |= d.subtreeFlags, i |= d.flags, o += d.actualDuration, f += d.treeBaseDuration, d = d.sibling;
        e.actualDuration = o, e.treeBaseDuration = f;
      } else
        for (o = e.child; o !== null; )
          a |= o.lanes | o.childLanes, i |= o.subtreeFlags, i |= o.flags, o.return = e, o = o.sibling;
      return e.subtreeFlags |= i, e.childLanes = a, t;
    }
    function fg(e, t, a) {
      var i = t.pendingProps;
      switch (bd(t), t.tag) {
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
          return Lt(t), null;
        case 1:
          return Lt(t), null;
        case 3:
          return a = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), Mi(ya, t), vt(t), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (ao(t) ? (Iy(), Fa(t)) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Fy())), Lt(t), null;
        case 26:
          return a = t.memoizedState, e === null ? (Fa(t), a !== null ? (Lt(t), Fs(
            t,
            a
          )) : (Lt(t), t.flags &= -16777217)) : a ? a !== e.memoizedState ? (Fa(t), Lt(t), Fs(
            t,
            a
          )) : (Lt(t), t.flags &= -16777217) : (e.memoizedProps !== i && Fa(t), Lt(t), t.flags &= -16777217), null;
        case 27:
          I(t), a = Gt(ni.current);
          var o = t.type;
          if (e !== null && t.stateNode != null)
            e.memoizedProps !== i && Fa(t);
          else {
            if (!i) {
              if (t.stateNode === null)
                throw Error(
                  "We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue."
                );
              return Lt(t), null;
            }
            e = M(), ao(t) ? $y(t) : (e = cp(
              o,
              i,
              a,
              e,
              !0
            ), t.stateNode = e, Fa(t));
          }
          return Lt(t), null;
        case 5:
          if (I(t), a = t.type, e !== null && t.stateNode != null)
            e.memoizedProps !== i && Fa(t);
          else {
            if (!i) {
              if (t.stateNode === null)
                throw Error(
                  "We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue."
                );
              return Lt(t), null;
            }
            if (o = M(), ao(t))
              $y(t);
            else {
              switch (e = Gt(ni.current), od(a, o.ancestorInfo), o = o.context, e = ot(e), o) {
                case Ty:
                  e = e.createElementNS(If, a);
                  break;
                case Sv:
                  e = e.createElementNS(
                    Ur,
                    a
                  );
                  break;
                default:
                  switch (a) {
                    case "svg":
                      e = e.createElementNS(
                        If,
                        a
                      );
                      break;
                    case "math":
                      e = e.createElementNS(
                        Ur,
                        a
                      );
                      break;
                    case "script":
                      e = e.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild);
                      break;
                    case "select":
                      e = typeof i.is == "string" ? e.createElement("select", { is: i.is }) : e.createElement("select"), i.multiple ? e.multiple = !0 : i.size && (e.size = i.size);
                      break;
                    default:
                      e = typeof i.is == "string" ? e.createElement(a, {
                        is: i.is
                      }) : e.createElement(a), a.indexOf("-") === -1 && (a !== a.toLowerCase() && console.error(
                        "<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.",
                        a
                      ), Object.prototype.toString.call(e) !== "[object HTMLUnknownElement]" || Zi.call(
                        RT,
                        a
                      ) || (RT[a] = !0, console.error(
                        "The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.",
                        a
                      )));
                  }
              }
              e[za] = t, e[nn] = i;
              e: for (o = t.child; o !== null; ) {
                if (o.tag === 5 || o.tag === 6)
                  e.appendChild(o.stateNode);
                else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                  o.child.return = o, o = o.child;
                  continue;
                }
                if (o === t) break e;
                for (; o.sibling === null; ) {
                  if (o.return === null || o.return === t)
                    break e;
                  o = o.return;
                }
                o.sibling.return = o.return, o = o.sibling;
              }
              t.stateNode = e;
              e: switch (bl(e, a, i), a) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  e = !!i.autoFocus;
                  break e;
                case "img":
                  e = !0;
                  break e;
                default:
                  e = !1;
              }
              e && Fa(t);
            }
          }
          return Lt(t), t.flags &= -16777217, null;
        case 6:
          if (e && t.stateNode != null)
            e.memoizedProps !== i && Fa(t);
          else {
            if (typeof i != "string" && t.stateNode === null)
              throw Error(
                "We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue."
              );
            if (e = Gt(ni.current), a = M(), ao(t)) {
              e = t.stateNode, a = t.memoizedProps, o = !Vo, i = null;
              var f = zn;
              if (f !== null)
                switch (f.tag) {
                  case 3:
                    o && (o = Ah(
                      e,
                      a,
                      i
                    ), o !== null && (ou(t, 0).serverProps = o));
                    break;
                  case 27:
                  case 5:
                    i = f.memoizedProps, o && (o = Ah(
                      e,
                      a,
                      i
                    ), o !== null && (ou(
                      t,
                      0
                    ).serverProps = o));
                }
              e[za] = t, e = !!(e.nodeValue === a || i !== null && i.suppressHydrationWarning === !0 || Fm(e.nodeValue, a)), e || Hu(t);
            } else
              o = a.ancestorInfo.current, o != null && Ss(
                i,
                o.tag,
                a.ancestorInfo.implicitRootScope
              ), e = ot(e).createTextNode(
                i
              ), e[za] = t, t.stateNode = e;
          }
          return Lt(t), null;
        case 13:
          if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = ao(t), i !== null && i.dehydrated !== null) {
              if (e === null) {
                if (!o)
                  throw Error(
                    "A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React."
                  );
                if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o)
                  throw Error(
                    "Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue."
                  );
                o[za] = t, Lt(t), (t.mode & Xa) !== il && i !== null && (o = t.child, o !== null && (t.treeBaseDuration -= o.treeBaseDuration));
              } else
                Iy(), no(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4, Lt(t), (t.mode & Xa) !== il && i !== null && (o = t.child, o !== null && (t.treeBaseDuration -= o.treeBaseDuration));
              o = !1;
            } else
              o = Fy(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return t.flags & 256 ? (bn(t), t) : (bn(t), null);
          }
          return bn(t), (t.flags & 128) !== 0 ? (t.lanes = a, (t.mode & Xa) !== il && Bu(t), t) : (a = i !== null, e = e !== null && e.memoizedState !== null, a && (i = t.child, o = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (o = i.alternate.memoizedState.cachePool.pool), f = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (f = i.memoizedState.cachePool.pool), f !== o && (i.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), Is(t, t.updateQueue), Lt(t), (t.mode & Xa) !== il && a && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration)), null);
        case 4:
          return vt(t), e === null && $m(
            t.stateNode.containerInfo
          ), Lt(t), null;
        case 10:
          return Mi(t.type, t), Lt(t), null;
        case 19:
          if (Ce(pa, t), o = t.memoizedState, o === null) return Lt(t), null;
          if (i = (t.flags & 128) !== 0, f = o.rendering, f === null)
            if (i) Sc(o, !1);
            else {
              if (ql !== Zo || e !== null && (e.flags & 128) !== 0)
                for (e = t.child; e !== null; ) {
                  if (f = Bi(e), f !== null) {
                    for (t.flags |= 128, Sc(o, !1), e = f.updateQueue, t.updateQueue = e, Is(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                      Jy(a, e), a = a.sibling;
                    return le(
                      pa,
                      pa.current & sy | e0,
                      t
                    ), t.child;
                  }
                  e = e.sibling;
                }
              o.tail !== null && ui() > ov && (t.flags |= 128, i = !0, Sc(o, !1), t.lanes = 4194304);
            }
          else {
            if (!i)
              if (e = Bi(f), e !== null) {
                if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Is(t, e), Sc(o, !0), o.tail === null && o.tailMode === "hidden" && !f.alternate && !Ut)
                  return Lt(t), null;
              } else
                2 * ui() - o.renderingStartTime > ov && a !== 536870912 && (t.flags |= 128, i = !0, Sc(o, !1), t.lanes = 4194304);
            o.isBackwards ? (f.sibling = t.child, t.child = f) : (e = o.last, e !== null ? e.sibling = f : t.child = f, o.last = f);
          }
          return o.tail !== null ? (e = o.tail, o.rendering = e, o.tail = e.sibling, o.renderingStartTime = ui(), e.sibling = null, a = pa.current, a = i ? a & sy | e0 : a & sy, le(pa, a, t), e) : (Lt(t), null);
        case 22:
        case 23:
          return bn(t), du(t), i = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== i && (t.flags |= 8192) : i && (t.flags |= 8192), i ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Lt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Lt(t), a = t.updateQueue, a !== null && Is(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== a && (t.flags |= 2048), e !== null && Ce(qr, t), null;
        case 24:
          return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Mi(ya, t), Lt(t), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(
        "Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue."
      );
    }
    function sg(e, t) {
      switch (bd(t), t.tag) {
        case 1:
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & Xa) !== il && Bu(t), t) : null;
        case 3:
          return Mi(ya, t), vt(t), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
        case 26:
        case 27:
        case 5:
          return I(t), null;
        case 13:
          if (bn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
              throw Error(
                "Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue."
              );
            no();
          }
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & Xa) !== il && Bu(t), t) : null;
        case 19:
          return Ce(pa, t), null;
        case 4:
          return vt(t), null;
        case 10:
          return Mi(t.type, t), null;
        case 22:
        case 23:
          return bn(t), du(t), e !== null && Ce(qr, t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & Xa) !== il && Bu(t), t) : null;
        case 24:
          return Mi(ya, t), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Am(e, t) {
      switch (bd(t), t.tag) {
        case 3:
          Mi(ya, t), vt(t);
          break;
        case 26:
        case 27:
        case 5:
          I(t);
          break;
        case 4:
          vt(t);
          break;
        case 13:
          bn(t);
          break;
        case 19:
          Ce(pa, t);
          break;
        case 10:
          Mi(t.type, t);
          break;
        case 22:
        case 23:
          bn(t), du(t), e !== null && Ce(qr, t);
          break;
        case 24:
          Mi(ya, t);
      }
    }
    function pu(e) {
      return (e.mode & Xa) !== il;
    }
    function Rm(e, t) {
      pu(e) ? (su(), mo(t, e), Xn()) : mo(t, e);
    }
    function Id(e, t, a) {
      pu(e) ? (su(), po(
        a,
        e,
        t
      ), Xn()) : po(
        a,
        e,
        t
      );
    }
    function mo(e, t) {
      try {
        var a = t.updateQueue, i = a !== null ? a.lastEffect : null;
        if (i !== null) {
          var o = i.next;
          a = o;
          do {
            if ((a.tag & e) === e && ((e & ma) !== hi ? re !== null && typeof re.markComponentPassiveEffectMountStarted == "function" && re.markComponentPassiveEffectMountStarted(
              t
            ) : (e & Va) !== hi && re !== null && typeof re.markComponentLayoutEffectMountStarted == "function" && re.markComponentLayoutEffectMountStarted(
              t
            ), i = void 0, (e & On) !== hi && (by = !0), i = ue(
              t,
              AE,
              a
            ), (e & On) !== hi && (by = !1), (e & ma) !== hi ? re !== null && typeof re.markComponentPassiveEffectMountStopped == "function" && re.markComponentPassiveEffectMountStopped() : (e & Va) !== hi && re !== null && typeof re.markComponentLayoutEffectMountStopped == "function" && re.markComponentLayoutEffectMountStopped(), i !== void 0 && typeof i != "function")) {
              var f = void 0;
              f = (a.tag & Va) !== 0 ? "useLayoutEffect" : (a.tag & On) !== 0 ? "useInsertionEffect" : "useEffect";
              var d = void 0;
              d = i === null ? " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof i.then == "function" ? `

It looks like you wrote ` + f + `(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:

` + f + `(() => {
  async function fetchData() {
    // You can await here
    const response = await MyAPI.getData(someId);
    // ...
  }
  fetchData();
}, [someId]); // Or [] if effect doesn't need props or state

Learn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching` : " You returned: " + i, ue(
                t,
                function(h, b) {
                  console.error(
                    "%s must not return anything besides a function, which is used for clean-up.%s",
                    h,
                    b
                  );
                },
                f,
                d
              );
            }
            a = a.next;
          } while (a !== o);
        }
      } catch (h) {
        He(t, t.return, h);
      }
    }
    function po(e, t, a) {
      try {
        var i = t.updateQueue, o = i !== null ? i.lastEffect : null;
        if (o !== null) {
          var f = o.next;
          i = f;
          do {
            if ((i.tag & e) === e) {
              var d = i.inst, h = d.destroy;
              h !== void 0 && (d.destroy = void 0, (e & ma) !== hi ? re !== null && typeof re.markComponentPassiveEffectUnmountStarted == "function" && re.markComponentPassiveEffectUnmountStarted(
                t
              ) : (e & Va) !== hi && re !== null && typeof re.markComponentLayoutEffectUnmountStarted == "function" && re.markComponentLayoutEffectUnmountStarted(
                t
              ), (e & On) !== hi && (by = !0), o = t, ue(
                o,
                RE,
                o,
                a,
                h
              ), (e & On) !== hi && (by = !1), (e & ma) !== hi ? re !== null && typeof re.markComponentPassiveEffectUnmountStopped == "function" && re.markComponentPassiveEffectUnmountStopped() : (e & Va) !== hi && re !== null && typeof re.markComponentLayoutEffectUnmountStopped == "function" && re.markComponentLayoutEffectUnmountStopped());
            }
            i = i.next;
          } while (i !== f);
        }
      } catch (b) {
        He(t, t.return, b);
      }
    }
    function Dm(e, t) {
      pu(e) ? (su(), mo(t, e), Xn()) : mo(t, e);
    }
    function Ps(e, t, a) {
      pu(e) ? (su(), po(
        a,
        e,
        t
      ), Xn()) : po(
        a,
        e,
        t
      );
    }
    function zm(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var a = e.stateNode;
        e.type.defaultProps || "ref" in e.memoizedProps || dy || (a.props !== e.memoizedProps && console.error(
          "Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",
          he(e) || "instance"
        ), a.state !== e.memoizedState && console.error(
          "Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",
          he(e) || "instance"
        ));
        try {
          ue(
            e,
            ng,
            t,
            a
          );
        } catch (i) {
          He(e, e.return, i);
        }
      }
    }
    function rg(e, t, a) {
      return e.getSnapshotBeforeUpdate(t, a);
    }
    function f1(e, t) {
      var a = t.memoizedProps, i = t.memoizedState;
      t = e.stateNode, e.type.defaultProps || "ref" in e.memoizedProps || dy || (t.props !== e.memoizedProps && console.error(
        "Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",
        he(e) || "instance"
      ), t.state !== e.memoizedState && console.error(
        "Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",
        he(e) || "instance"
      ));
      try {
        var o = bc(
          e.type,
          a,
          e.elementType === e.type
        ), f = ue(
          e,
          rg,
          t,
          o,
          i
        );
        a = iT, f !== void 0 || a.has(e.type) || (a.add(e.type), ue(e, function() {
          console.error(
            "%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.",
            he(e)
          );
        })), t.__reactInternalSnapshotBeforeUpdate = f;
      } catch (d) {
        He(e, e.return, d);
      }
    }
    function Pd(e, t, a) {
      a.props = bc(
        e.type,
        e.memoizedProps
      ), a.state = e.memoizedState, pu(e) ? (su(), ue(
        e,
        HS,
        e,
        t,
        a
      ), Xn()) : ue(
        e,
        HS,
        e,
        t,
        a
      );
    }
    function dg(e) {
      var t = e.ref;
      if (t !== null) {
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
        if (typeof t == "function")
          if (pu(e))
            try {
              su(), e.refCleanup = t(a);
            } finally {
              Xn();
            }
          else e.refCleanup = t(a);
        else
          typeof t == "string" ? console.error("String refs are no longer supported.") : t.hasOwnProperty("current") || console.error(
            "Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().",
            he(e)
          ), t.current = a;
      }
    }
    function Af(e, t) {
      try {
        ue(e, dg, e);
      } catch (a) {
        He(e, t, a);
      }
    }
    function kn(e, t) {
      var a = e.ref, i = e.refCleanup;
      if (a !== null)
        if (typeof i == "function")
          try {
            if (pu(e))
              try {
                su(), ue(e, i);
              } finally {
                Xn(e);
              }
            else ue(e, i);
          } catch (o) {
            He(e, t, o);
          } finally {
            e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
          }
        else if (typeof a == "function")
          try {
            if (pu(e))
              try {
                su(), ue(e, a, null);
              } finally {
                Xn(e);
              }
            else ue(e, a, null);
          } catch (o) {
            He(e, t, o);
          }
        else a.current = null;
    }
    function Om(e, t, a, i) {
      var o = e.memoizedProps, f = o.id, d = o.onCommit;
      o = o.onRender, t = t === null ? "mount" : "update", Wg && (t = "nested-update"), typeof o == "function" && o(
        f,
        t,
        e.actualDuration,
        e.treeBaseDuration,
        e.actualStartTime,
        a
      ), typeof d == "function" && d(
        e.memoizedProps.id,
        t,
        i,
        a
      );
    }
    function hg(e, t, a, i) {
      var o = e.memoizedProps;
      e = o.id, o = o.onPostCommit, t = t === null ? "mount" : "update", Wg && (t = "nested-update"), typeof o == "function" && o(
        e,
        t,
        i,
        a
      );
    }
    function yg(e) {
      var t = e.type, a = e.memoizedProps, i = e.stateNode;
      try {
        ue(
          e,
          Xi,
          i,
          t,
          a,
          e
        );
      } catch (o) {
        He(e, e.return, o);
      }
    }
    function Mm(e, t, a) {
      try {
        ue(
          e,
          Sl,
          e.stateNode,
          e.type,
          a,
          t,
          e
        );
      } catch (i) {
        He(e, e.return, i);
      }
    }
    function xm(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ti(e.type) || e.tag === 4;
    }
    function go(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || xm(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && ti(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function er(e, t, a) {
      var i = e.tag;
      if (i === 5 || i === 6)
        e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Gi));
      else if (i !== 4 && (i === 27 && ti(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
        for (er(e, t, a), e = e.sibling; e !== null; )
          er(e, t, a), e = e.sibling;
    }
    function vo(e, t, a) {
      var i = e.tag;
      if (i === 5 || i === 6)
        e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
      else if (i !== 4 && (i === 27 && ti(e.type) && (a = e.stateNode), e = e.child, e !== null))
        for (vo(e, t, a), e = e.sibling; e !== null; )
          vo(e, t, a), e = e.sibling;
    }
    function mg(e) {
      for (var t, a = e.return; a !== null; ) {
        if (xm(a)) {
          t = a;
          break;
        }
        a = a.return;
      }
      if (t == null)
        throw Error(
          "Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue."
        );
      switch (t.tag) {
        case 27:
          t = t.stateNode, a = go(e), vo(
            e,
            a,
            t
          );
          break;
        case 5:
          a = t.stateNode, t.flags & 32 && (Vi(a), t.flags &= -33), t = go(e), vo(
            e,
            t,
            a
          );
          break;
        case 3:
        case 4:
          t = t.stateNode.containerInfo, a = go(e), er(
            e,
            a,
            t
          );
          break;
        default:
          throw Error(
            "Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue."
          );
      }
    }
    function _m(e) {
      var t = e.stateNode, a = e.memoizedProps;
      try {
        ue(
          e,
          En,
          e.type,
          a,
          t,
          e
        );
      } catch (i) {
        He(e, e.return, i);
      }
    }
    function eh(e, t) {
      if (e = e.containerInfo, hb = Rv, e = $0(e), Ly(e)) {
        if ("selectionStart" in e)
          var a = {
            start: e.selectionStart,
            end: e.selectionEnd
          };
        else
          e: {
            a = (a = e.ownerDocument) && a.defaultView || window;
            var i = a.getSelection && a.getSelection();
            if (i && i.rangeCount !== 0) {
              a = i.anchorNode;
              var o = i.anchorOffset, f = i.focusNode;
              i = i.focusOffset;
              try {
                a.nodeType, f.nodeType;
              } catch {
                a = null;
                break e;
              }
              var d = 0, h = -1, b = -1, T = 0, q = 0, Z = e, B = null;
              t: for (; ; ) {
                for (var K; Z !== a || o !== 0 && Z.nodeType !== 3 || (h = d + o), Z !== f || i !== 0 && Z.nodeType !== 3 || (b = d + i), Z.nodeType === 3 && (d += Z.nodeValue.length), (K = Z.firstChild) !== null; )
                  B = Z, Z = K;
                for (; ; ) {
                  if (Z === e) break t;
                  if (B === a && ++T === o && (h = d), B === f && ++q === i && (b = d), (K = Z.nextSibling) !== null) break;
                  Z = B, B = Z.parentNode;
                }
                Z = K;
              }
              a = h === -1 || b === -1 ? null : { start: h, end: b };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (yb = {
        focusedElem: e,
        selectionRange: a
      }, Rv = !1, Ma = t; Ma !== null; )
        if (t = Ma, e = t.child, (t.subtreeFlags & 1024) !== 0 && e !== null)
          e.return = t, Ma = e;
        else
          for (; Ma !== null; ) {
            switch (e = t = Ma, a = e.alternate, o = e.flags, e.tag) {
              case 0:
                break;
              case 11:
              case 15:
                break;
              case 1:
                (o & 1024) !== 0 && a !== null && f1(e, a);
                break;
              case 3:
                if ((o & 1024) !== 0) {
                  if (e = e.stateNode.containerInfo, a = e.nodeType, a === 9)
                    Nf(e);
                  else if (a === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Nf(e);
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
                if ((o & 1024) !== 0)
                  throw Error(
                    "This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue."
                  );
            }
            if (e = t.sibling, e !== null) {
              e.return = t.return, Ma = e;
              break;
            }
            Ma = t.return;
          }
    }
    function Um(e, t, a) {
      var i = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ju(e, a), i & 4 && Rm(a, Va | yi);
          break;
        case 1:
          if (Ju(e, a), i & 4)
            if (e = a.stateNode, t === null)
              a.type.defaultProps || "ref" in a.memoizedProps || dy || (e.props !== a.memoizedProps && console.error(
                "Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",
                he(a) || "instance"
              ), e.state !== a.memoizedState && console.error(
                "Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",
                he(a) || "instance"
              )), pu(a) ? (su(), ue(
                a,
                V1,
                a,
                e
              ), Xn()) : ue(
                a,
                V1,
                a,
                e
              );
            else {
              var o = bc(
                a.type,
                t.memoizedProps
              );
              t = t.memoizedState, a.type.defaultProps || "ref" in a.memoizedProps || dy || (e.props !== a.memoizedProps && console.error(
                "Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",
                he(a) || "instance"
              ), e.state !== a.memoizedState && console.error(
                "Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",
                he(a) || "instance"
              )), pu(a) ? (su(), ue(
                a,
                _S,
                a,
                e,
                o,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              ), Xn()) : ue(
                a,
                _S,
                a,
                e,
                o,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            }
          i & 64 && zm(a), i & 512 && Af(a, a.return);
          break;
        case 3:
          if (t = fu(), Ju(e, a), i & 64 && (i = a.updateQueue, i !== null)) {
            if (o = null, a.child !== null)
              switch (a.child.tag) {
                case 27:
                case 5:
                  o = a.child.stateNode;
                  break;
                case 1:
                  o = a.child.stateNode;
              }
            try {
              ue(
                a,
                ng,
                i,
                o
              );
            } catch (d) {
              He(a, a.return, d);
            }
          }
          e.effectDuration += sc(t);
          break;
        case 27:
          t === null && i & 4 && _m(a);
        case 26:
        case 5:
          Ju(e, a), t === null && i & 4 && yg(a), i & 512 && Af(a, a.return);
          break;
        case 12:
          if (i & 4) {
            i = fu(), Ju(e, a), e = a.stateNode, e.effectDuration += io(i);
            try {
              ue(
                a,
                Om,
                a,
                t,
                $g,
                e.effectDuration
              );
            } catch (d) {
              He(a, a.return, d);
            }
          } else Ju(e, a);
          break;
        case 13:
          Ju(e, a), i & 4 && Rf(e, a), i & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = or.bind(
            null,
            a
          ), Bf(e, a))));
          break;
        case 22:
          if (i = a.memoizedState !== null || Qo, !i) {
            t = t !== null && t.memoizedState !== null || Kl, o = Qo;
            var f = Kl;
            Qo = i, (Kl = t) && !f ? Ku(
              e,
              a,
              (a.subtreeFlags & 8772) !== 0
            ) : Ju(e, a), Qo = o, Kl = f;
          }
          break;
        case 30:
          break;
        default:
          Ju(e, a);
      }
    }
    function Cm(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, Cm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && uu(t)), e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    function Yi(e, t, a) {
      for (a = a.child; a !== null; )
        bo(
          e,
          t,
          a
        ), a = a.sibling;
    }
    function bo(e, t, a) {
      if (da && typeof da.onCommitFiberUnmount == "function")
        try {
          da.onCommitFiberUnmount(Hc, a);
        } catch (f) {
          an || (an = !0, console.error(
            "React instrumentation encountered an error: %s",
            f
          ));
        }
      switch (a.tag) {
        case 26:
          Kl || kn(a, t), Yi(
            e,
            t,
            a
          ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
          break;
        case 27:
          Kl || kn(a, t);
          var i = la, o = lu;
          ti(a.type) && (la = a.stateNode, lu = !1), Yi(
            e,
            t,
            a
          ), ue(
            a,
            qf,
            a.stateNode
          ), la = i, lu = o;
          break;
        case 5:
          Kl || kn(a, t);
        case 6:
          if (i = la, o = lu, la = null, Yi(
            e,
            t,
            a
          ), la = i, lu = o, la !== null)
            if (lu)
              try {
                ue(
                  a,
                  Cf,
                  la,
                  a.stateNode
                );
              } catch (f) {
                He(
                  a,
                  t,
                  f
                );
              }
            else
              try {
                ue(
                  a,
                  Fn,
                  la,
                  a.stateNode
                );
              } catch (f) {
                He(
                  a,
                  t,
                  f
                );
              }
          break;
        case 18:
          la !== null && (lu ? (e = la, Hf(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            a.stateNode
          ), Co(e)) : Hf(la, a.stateNode));
          break;
        case 4:
          i = la, o = lu, la = a.stateNode.containerInfo, lu = !0, Yi(
            e,
            t,
            a
          ), la = i, lu = o;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Kl || po(
            On,
            a,
            t
          ), Kl || Id(
            a,
            t,
            Va
          ), Yi(
            e,
            t,
            a
          );
          break;
        case 1:
          Kl || (kn(a, t), i = a.stateNode, typeof i.componentWillUnmount == "function" && Pd(
            a,
            t,
            i
          )), Yi(
            e,
            t,
            a
          );
          break;
        case 21:
          Yi(
            e,
            t,
            a
          );
          break;
        case 22:
          Kl = (i = Kl) || a.memoizedState !== null, Yi(
            e,
            t,
            a
          ), Kl = i;
          break;
        default:
          Yi(
            e,
            t,
            a
          );
      }
    }
    function Rf(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          ue(
            t,
            Tn,
            e
          );
        } catch (a) {
          He(t, t.return, a);
        }
    }
    function th(e) {
      switch (e.tag) {
        case 13:
        case 19:
          var t = e.stateNode;
          return t === null && (t = e.stateNode = new cT()), t;
        case 22:
          return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new cT()), t;
        default:
          throw Error(
            "Unexpected Suspense handler tag (" + e.tag + "). This is a bug in React."
          );
      }
    }
    function So(e, t) {
      var a = th(e);
      t.forEach(function(i) {
        var o = Rc.bind(null, e, i);
        if (!a.has(i)) {
          if (a.add(i), El)
            if (hy !== null && yy !== null)
              _f(yy, hy);
            else
              throw Error(
                "Expected finished root and lanes to be set. This is a bug in React."
              );
          i.then(o, o);
        }
      });
    }
    function Aa(e, t) {
      var a = t.deletions;
      if (a !== null)
        for (var i = 0; i < a.length; i++) {
          var o = e, f = t, d = a[i], h = f;
          e: for (; h !== null; ) {
            switch (h.tag) {
              case 27:
                if (ti(h.type)) {
                  la = h.stateNode, lu = !1;
                  break e;
                }
                break;
              case 5:
                la = h.stateNode, lu = !1;
                break e;
              case 3:
              case 4:
                la = h.stateNode.containerInfo, lu = !0;
                break e;
            }
            h = h.return;
          }
          if (la === null)
            throw Error(
              "Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue."
            );
          bo(o, f, d), la = null, lu = !1, o = d, f = o.alternate, f !== null && (f.return = null), o.return = null;
        }
      if (t.subtreeFlags & 13878)
        for (t = t.child; t !== null; )
          Hm(t, e), t = t.sibling;
    }
    function Hm(e, t) {
      var a = e.alternate, i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Aa(t, e), Ia(e), i & 4 && (po(
            On | yi,
            e,
            e.return
          ), mo(On | yi, e), Id(
            e,
            e.return,
            Va | yi
          ));
          break;
        case 1:
          Aa(t, e), Ia(e), i & 512 && (Kl || a === null || kn(a, a.return)), i & 64 && Qo && (e = e.updateQueue, e !== null && (i = e.callbacks, i !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? i : a.concat(i))));
          break;
        case 26:
          var o = Pi;
          if (Aa(t, e), Ia(e), i & 512 && (Kl || a === null || kn(a, a.return)), i & 4)
            if (t = a !== null ? a.memoizedState : null, i = e.memoizedState, a === null)
              if (i === null)
                if (e.stateNode === null) {
                  e: {
                    i = e.type, a = e.memoizedProps, t = o.ownerDocument || o;
                    t: switch (i) {
                      case "title":
                        o = t.getElementsByTagName("title")[0], (!o || o[kf] || o[za] || o.namespaceURI === If || o.hasAttribute("itemprop")) && (o = t.createElement(i), t.head.insertBefore(
                          o,
                          t.querySelector("head > title")
                        )), bl(o, i, a), o[za] = e, $t(o), i = o;
                        break e;
                      case "link":
                        var f = rp(
                          "link",
                          "href",
                          t
                        ).get(i + (a.href || ""));
                        if (f) {
                          for (var d = 0; d < f.length; d++)
                            if (o = f[d], o.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && o.getAttribute("rel") === (a.rel == null ? null : a.rel) && o.getAttribute("title") === (a.title == null ? null : a.title) && o.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              f.splice(d, 1);
                              break t;
                            }
                        }
                        o = t.createElement(i), bl(o, i, a), t.head.appendChild(o);
                        break;
                      case "meta":
                        if (f = rp(
                          "meta",
                          "content",
                          t
                        ).get(i + (a.content || ""))) {
                          for (d = 0; d < f.length; d++)
                            if (o = f[d], ae(
                              a.content,
                              "content"
                            ), o.getAttribute("content") === (a.content == null ? null : "" + a.content) && o.getAttribute("name") === (a.name == null ? null : a.name) && o.getAttribute("property") === (a.property == null ? null : a.property) && o.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && o.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              f.splice(d, 1);
                              break t;
                            }
                        }
                        o = t.createElement(i), bl(o, i, a), t.head.appendChild(o);
                        break;
                      default:
                        throw Error(
                          'getNodesForType encountered a type it did not expect: "' + i + '". This is a bug in React.'
                        );
                    }
                    o[za] = e, $t(o), i = o;
                  }
                  e.stateNode = i;
                } else
                  dp(
                    o,
                    e.type,
                    e.stateNode
                  );
              else
                e.stateNode = Rh(
                  o,
                  i,
                  e.memoizedProps
                );
            else
              t !== i ? (t === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : t.count--, i === null ? dp(
                o,
                e.type,
                e.stateNode
              ) : Rh(
                o,
                i,
                e.memoizedProps
              )) : i === null && e.stateNode !== null && Mm(
                e,
                e.memoizedProps,
                a.memoizedProps
              );
          break;
        case 27:
          Aa(t, e), Ia(e), i & 512 && (Kl || a === null || kn(a, a.return)), a !== null && i & 4 && Mm(
            e,
            e.memoizedProps,
            a.memoizedProps
          );
          break;
        case 5:
          if (Aa(t, e), Ia(e), i & 512 && (Kl || a === null || kn(a, a.return)), e.flags & 32) {
            t = e.stateNode;
            try {
              ue(e, Vi, t);
            } catch (q) {
              He(e, e.return, q);
            }
          }
          i & 4 && e.stateNode != null && (t = e.memoizedProps, Mm(
            e,
            t,
            a !== null ? a.memoizedProps : t
          )), i & 1024 && (k1 = !0, e.type !== "form" && console.error(
            "Unexpected host component type. Expected a form. This is a bug in React."
          ));
          break;
        case 6:
          if (Aa(t, e), Ia(e), i & 4) {
            if (e.stateNode === null)
              throw Error(
                "This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue."
              );
            i = e.memoizedProps, a = a !== null ? a.memoizedProps : i, t = e.stateNode;
            try {
              ue(
                e,
                Mo,
                t,
                a,
                i
              );
            } catch (q) {
              He(e, e.return, q);
            }
          }
          break;
        case 3:
          if (o = fu(), Tv = null, f = Pi, Pi = sr(t.containerInfo), Aa(t, e), Pi = f, Ia(e), i & 4 && a !== null && a.memoizedState.isDehydrated)
            try {
              ue(
                e,
                ip,
                t.containerInfo
              );
            } catch (q) {
              He(e, e.return, q);
            }
          k1 && (k1 = !1, To(e)), t.effectDuration += sc(o);
          break;
        case 4:
          i = Pi, Pi = sr(
            e.stateNode.containerInfo
          ), Aa(t, e), Ia(e), Pi = i;
          break;
        case 12:
          i = fu(), Aa(t, e), Ia(e), e.stateNode.effectDuration += io(i);
          break;
        case 13:
          Aa(t, e), Ia(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (eb = ui()), i & 4 && (i = e.updateQueue, i !== null && (e.updateQueue = null, So(e, i)));
          break;
        case 22:
          o = e.memoizedState !== null;
          var h = a !== null && a.memoizedState !== null, b = Qo, T = Kl;
          if (Qo = b || o, Kl = T || h, Aa(t, e), Kl = T, Qo = b, Ia(e), i & 8192)
            e: for (t = e.stateNode, t._visibility = o ? t._visibility & ~Zg : t._visibility | Zg, o && (a === null || h || Qo || Kl || Ra(e)), a = null, t = e; ; ) {
              if (t.tag === 5 || t.tag === 26) {
                if (a === null) {
                  h = a = t;
                  try {
                    f = h.stateNode, o ? ue(h, tn, f) : ue(
                      h,
                      np,
                      h.stateNode,
                      h.memoizedProps
                    );
                  } catch (q) {
                    He(h, h.return, q);
                  }
                }
              } else if (t.tag === 6) {
                if (a === null) {
                  h = t;
                  try {
                    d = h.stateNode, o ? ue(h, ap, d) : ue(
                      h,
                      Th,
                      d,
                      h.memoizedProps
                    );
                  } catch (q) {
                    He(h, h.return, q);
                  }
                }
              } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                t.child.return = t, t = t.child;
                continue;
              }
              if (t === e) break e;
              for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                  break e;
                a === t && (a = null), t = t.return;
              }
              a === t && (a = null), t.sibling.return = t.return, t = t.sibling;
            }
          i & 4 && (i = e.updateQueue, i !== null && (a = i.retryQueue, a !== null && (i.retryQueue = null, So(e, a))));
          break;
        case 19:
          Aa(t, e), Ia(e), i & 4 && (i = e.updateQueue, i !== null && (e.updateQueue = null, So(e, i)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          Aa(t, e), Ia(e);
      }
    }
    function Ia(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          ue(e, mg, e);
        } catch (a) {
          He(e, e.return, a);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function To(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          To(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
        }
    }
    function Ju(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; )
          Um(e, t.alternate, t), t = t.sibling;
    }
    function Sn(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Id(
            e,
            e.return,
            Va
          ), Ra(e);
          break;
        case 1:
          kn(e, e.return);
          var t = e.stateNode;
          typeof t.componentWillUnmount == "function" && Pd(
            e,
            e.return,
            t
          ), Ra(e);
          break;
        case 27:
          ue(
            e,
            qf,
            e.stateNode
          );
        case 26:
        case 5:
          kn(e, e.return), Ra(e);
          break;
        case 22:
          e.memoizedState === null && Ra(e);
          break;
        case 30:
          Ra(e);
          break;
        default:
          Ra(e);
      }
    }
    function Ra(e) {
      for (e = e.child; e !== null; )
        Sn(e), e = e.sibling;
    }
    function qi(e, t, a, i) {
      var o = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ku(
            e,
            a,
            i
          ), Rm(a, Va);
          break;
        case 1:
          if (Ku(
            e,
            a,
            i
          ), t = a.stateNode, typeof t.componentDidMount == "function" && ue(
            a,
            V1,
            a,
            t
          ), t = a.updateQueue, t !== null) {
            e = a.stateNode;
            try {
              ue(
                a,
                sf,
                t,
                e
              );
            } catch (f) {
              He(a, a.return, f);
            }
          }
          i && o & 64 && zm(a), Af(a, a.return);
          break;
        case 27:
          _m(a);
        case 26:
        case 5:
          Ku(
            e,
            a,
            i
          ), i && t === null && o & 4 && yg(a), Af(a, a.return);
          break;
        case 12:
          if (i && o & 4) {
            o = fu(), Ku(
              e,
              a,
              i
            ), i = a.stateNode, i.effectDuration += io(o);
            try {
              ue(
                a,
                Om,
                a,
                t,
                $g,
                i.effectDuration
              );
            } catch (f) {
              He(a, a.return, f);
            }
          } else
            Ku(
              e,
              a,
              i
            );
          break;
        case 13:
          Ku(
            e,
            a,
            i
          ), i && o & 4 && Rf(e, a);
          break;
        case 22:
          a.memoizedState === null && Ku(
            e,
            a,
            i
          ), Af(a, a.return);
          break;
        case 30:
          break;
        default:
          Ku(
            e,
            a,
            i
          );
      }
    }
    function Ku(e, t, a) {
      for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; )
        qi(
          e,
          t.alternate,
          t,
          a
        ), t = t.sibling;
    }
    function ku(e, t) {
      var a = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && uo(e), a != null && Nu(a));
    }
    function gu(e, t) {
      e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (uo(t), e != null && Nu(e));
    }
    function jt(e, t, a, i) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; )
          tr(
            e,
            t,
            a,
            i
          ), t = t.sibling;
    }
    function tr(e, t, a, i) {
      var o = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          jt(
            e,
            t,
            a,
            i
          ), o & 2048 && Dm(t, ma | yi);
          break;
        case 1:
          jt(
            e,
            t,
            a,
            i
          );
          break;
        case 3:
          var f = fu();
          jt(
            e,
            t,
            a,
            i
          ), o & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (uo(t), a != null && Nu(a))), e.passiveEffectDuration += sc(f);
          break;
        case 12:
          if (o & 2048) {
            o = fu(), jt(
              e,
              t,
              a,
              i
            ), e = t.stateNode, e.passiveEffectDuration += io(o);
            try {
              ue(
                t,
                hg,
                t,
                t.alternate,
                $g,
                e.passiveEffectDuration
              );
            } catch (h) {
              He(t, t.return, h);
            }
          } else
            jt(
              e,
              t,
              a,
              i
            );
          break;
        case 13:
          jt(
            e,
            t,
            a,
            i
          );
          break;
        case 23:
          break;
        case 22:
          f = t.stateNode;
          var d = t.alternate;
          t.memoizedState !== null ? f._visibility & wo ? jt(
            e,
            t,
            a,
            i
          ) : Df(
            e,
            t
          ) : f._visibility & wo ? jt(
            e,
            t,
            a,
            i
          ) : (f._visibility |= wo, Tc(
            e,
            t,
            a,
            i,
            (t.subtreeFlags & 10256) !== 0
          )), o & 2048 && ku(d, t);
          break;
        case 24:
          jt(
            e,
            t,
            a,
            i
          ), o & 2048 && gu(t.alternate, t);
          break;
        default:
          jt(
            e,
            t,
            a,
            i
          );
      }
    }
    function Tc(e, t, a, i, o) {
      for (o = o && (t.subtreeFlags & 10256) !== 0, t = t.child; t !== null; )
        lh(
          e,
          t,
          a,
          i,
          o
        ), t = t.sibling;
    }
    function lh(e, t, a, i, o) {
      var f = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Tc(
            e,
            t,
            a,
            i,
            o
          ), Dm(t, ma);
          break;
        case 23:
          break;
        case 22:
          var d = t.stateNode;
          t.memoizedState !== null ? d._visibility & wo ? Tc(
            e,
            t,
            a,
            i,
            o
          ) : Df(
            e,
            t
          ) : (d._visibility |= wo, Tc(
            e,
            t,
            a,
            i,
            o
          )), o && f & 2048 && ku(
            t.alternate,
            t
          );
          break;
        case 24:
          Tc(
            e,
            t,
            a,
            i,
            o
          ), o && f & 2048 && gu(t.alternate, t);
          break;
        default:
          Tc(
            e,
            t,
            a,
            i,
            o
          );
      }
    }
    function Df(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) {
          var a = e, i = t, o = i.flags;
          switch (i.tag) {
            case 22:
              Df(
                a,
                i
              ), o & 2048 && ku(
                i.alternate,
                i
              );
              break;
            case 24:
              Df(
                a,
                i
              ), o & 2048 && gu(
                i.alternate,
                i
              );
              break;
            default:
              Df(
                a,
                i
              );
          }
          t = t.sibling;
        }
    }
    function Eo(e) {
      if (e.subtreeFlags & t0)
        for (e = e.child; e !== null; )
          Ec(e), e = e.sibling;
    }
    function Ec(e) {
      switch (e.tag) {
        case 26:
          Eo(e), e.flags & t0 && e.memoizedState !== null && zg(
            Pi,
            e.memoizedState,
            e.memoizedProps
          );
          break;
        case 5:
          Eo(e);
          break;
        case 3:
        case 4:
          var t = Pi;
          Pi = sr(
            e.stateNode.containerInfo
          ), Eo(e), Pi = t;
          break;
        case 22:
          e.memoizedState === null && (t = e.alternate, t !== null && t.memoizedState !== null ? (t = t0, t0 = 16777216, Eo(e), t0 = t) : Eo(e));
          break;
        default:
          Eo(e);
      }
    }
    function lr(e) {
      var t = e.alternate;
      if (t !== null && (e = t.child, e !== null)) {
        t.child = null;
        do
          t = e.sibling, e.sibling = null, e = t;
        while (e !== null);
      }
    }
    function zf(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var i = t[a];
            Ma = i, Bm(
              i,
              e
            );
          }
        lr(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; )
          Nm(e), e = e.sibling;
    }
    function Nm(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          zf(e), e.flags & 2048 && Ps(
            e,
            e.return,
            ma | yi
          );
          break;
        case 3:
          var t = fu();
          zf(e), e.stateNode.passiveEffectDuration += sc(t);
          break;
        case 12:
          t = fu(), zf(e), e.stateNode.passiveEffectDuration += io(t);
          break;
        case 22:
          t = e.stateNode, e.memoizedState !== null && t._visibility & wo && (e.return === null || e.return.tag !== 13) ? (t._visibility &= ~wo, ar(e)) : zf(e);
          break;
        default:
          zf(e);
      }
    }
    function ar(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var i = t[a];
            Ma = i, Bm(
              i,
              e
            );
          }
        lr(e);
      }
      for (e = e.child; e !== null; )
        nr(e), e = e.sibling;
    }
    function nr(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Ps(
            e,
            e.return,
            ma
          ), ar(e);
          break;
        case 22:
          var t = e.stateNode;
          t._visibility & wo && (t._visibility &= ~wo, ar(e));
          break;
        default:
          ar(e);
      }
    }
    function Bm(e, t) {
      for (; Ma !== null; ) {
        var a = Ma, i = a;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            Ps(
              i,
              t,
              ma
            );
            break;
          case 23:
          case 22:
            i.memoizedState !== null && i.memoizedState.cachePool !== null && (i = i.memoizedState.cachePool.pool, i != null && uo(i));
            break;
          case 24:
            Nu(i.memoizedState.cache);
        }
        if (i = a.child, i !== null) i.return = a, Ma = i;
        else
          e: for (a = e; Ma !== null; ) {
            i = Ma;
            var o = i.sibling, f = i.return;
            if (Cm(i), i === a) {
              Ma = null;
              break e;
            }
            if (o !== null) {
              o.return = f, Ma = o;
              break e;
            }
            Ma = f;
          }
      }
    }
    function Ym() {
      zE.forEach(function(e) {
        return e();
      });
    }
    function qm() {
      var e = typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0;
      return e || L.actQueue === null || console.error(
        "The current testing environment is not configured to support act(...)"
      ), e;
    }
    function Pa(e) {
      if ((wt & Mn) !== Tu && ht !== 0)
        return ht & -ht;
      var t = L.T;
      return t !== null ? (t._updatedFibers || (t._updatedFibers = /* @__PURE__ */ new Set()), t._updatedFibers.add(e), e = Yr, e !== 0 ? e : Jm()) : lc();
    }
    function pg() {
      Au === 0 && (Au = (ht & 536870912) === 0 || Ut ? qn() : 536870912);
      var e = pi.current;
      return e !== null && (e.flags |= 32), Au;
    }
    function gl(e, t, a) {
      if (by && console.error("useInsertionEffect must not schedule updates."), ub && (fv = !0), (e === tl && (Qt === Vr || Qt === Lr) || e.cancelPendingCommit !== null) && (Ro(e, 0), wi(
        e,
        ht,
        Au,
        !1
      )), Ua(e, a), (wt & Mn) !== 0 && e === tl) {
        if (un)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              e = ft && he(ft) || "Unknown", gT.has(e) || (gT.add(e), t = he(t) || "Unknown", console.error(
                "Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render",
                t,
                e,
                e
              ));
              break;
            case 1:
              pT || (console.error(
                "Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."
              ), pT = !0);
          }
      } else
        El && zl(e, t, a), Sg(t), e === tl && ((wt & Mn) === Tu && (us |= a), ql === Xr && wi(
          e,
          ht,
          Au,
          !1
        )), $n(e);
    }
    function Zl(e, t, a) {
      if ((wt & (Mn | ec)) !== Tu)
        throw Error("Should not already be working.");
      var i = !a && (t & 124) === 0 && (t & e.expiredLanes) === 0 || Gl(e, t), o = i ? Gm(e, t) : ih(e, t, !0), f = i;
      do {
        if (o === Zo) {
          gy && !i && wi(e, t, 0, !1);
          break;
        } else {
          if (a = e.current.alternate, f && !gg(a)) {
            o = ih(e, t, !1), f = !1;
            continue;
          }
          if (o === my) {
            if (f = t, e.errorRecoveryDisabledLanes & f)
              var d = 0;
            else
              d = e.pendingLanes & -536870913, d = d !== 0 ? d : d & 536870912 ? 536870912 : 0;
            if (d !== 0) {
              t = d;
              e: {
                o = e;
                var h = d;
                d = c0;
                var b = o.current.memoizedState.isDehydrated;
                if (b && (Ro(
                  o,
                  h
                ).flags |= 256), h = ih(
                  o,
                  h,
                  !1
                ), h !== my) {
                  if (I1 && !b) {
                    o.errorRecoveryDisabledLanes |= f, us |= f, o = Xr;
                    break e;
                  }
                  o = xn, xn = d, o !== null && (xn === null ? xn = o : xn.push.apply(
                    xn,
                    o
                  ));
                }
                o = h;
              }
              if (f = !1, o !== my) continue;
            }
          }
          if (o === a0) {
            Ro(e, 0), wi(e, t, 0, !0);
            break;
          }
          e: {
            switch (i = e, o) {
              case Zo:
              case a0:
                throw Error("Root did not complete. This is a bug in React.");
              case Xr:
                if ((t & 4194048) !== t) break;
              case iv:
                wi(
                  i,
                  t,
                  Au,
                  !as
                );
                break e;
              case my:
                xn = null;
                break;
              case $1:
              case oT:
                break;
              default:
                throw Error("Unknown root exit status.");
            }
            if (L.actQueue !== null)
              rh(
                i,
                a,
                t,
                xn,
                o0,
                cv,
                Au,
                us,
                jr
              );
            else {
              if ((t & 62914560) === t && (f = eb + sT - ui(), 10 < f)) {
                if (wi(
                  i,
                  t,
                  Au,
                  !as
                ), V(i, 0, !0) !== 0) break e;
                i.timeoutHandle = DT(
                  Il.bind(
                    null,
                    i,
                    a,
                    xn,
                    o0,
                    cv,
                    t,
                    Au,
                    us,
                    jr,
                    as,
                    o,
                    _E,
                    dS,
                    0
                  ),
                  f
                );
                break e;
              }
              Il(
                i,
                a,
                xn,
                o0,
                cv,
                t,
                Au,
                us,
                jr,
                as,
                o,
                ME,
                dS,
                0
              );
            }
          }
        }
        break;
      } while (!0);
      $n(e);
    }
    function Il(e, t, a, i, o, f, d, h, b, T, q, Z, B, K) {
      if (e.timeoutHandle = kr, Z = t.subtreeFlags, (Z & 8192 || (Z & 16785408) === 16785408) && (y0 = { stylesheets: null, count: 0, unsuspend: Dg }, Ec(t), Z = Og(), Z !== null)) {
        e.cancelPendingCommit = Z(
          rh.bind(
            null,
            e,
            t,
            f,
            a,
            i,
            o,
            d,
            h,
            b,
            q,
            xE,
            B,
            K
          )
        ), wi(
          e,
          f,
          d,
          !T
        );
        return;
      }
      rh(
        e,
        t,
        f,
        a,
        i,
        o,
        d,
        h,
        b
      );
    }
    function gg(e) {
      for (var t = e; ; ) {
        var a = t.tag;
        if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
          for (var i = 0; i < a.length; i++) {
            var o = a[i], f = o.getSnapshot;
            o = o.value;
            try {
              if (!Dn(f(), o)) return !1;
            } catch {
              return !1;
            }
          }
        if (a = t.child, t.subtreeFlags & 16384 && a !== null)
          a.return = t, t = a;
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          t.sibling.return = t.return, t = t.sibling;
        }
      }
      return !0;
    }
    function wi(e, t, a, i) {
      t &= ~P1, t &= ~us, e.suspendedLanes |= t, e.pingedLanes &= ~t, i && (e.warmLanes |= t), i = e.expirationTimes;
      for (var o = t; 0 < o; ) {
        var f = 31 - Da(o), d = 1 << f;
        i[f] = -1, o &= ~d;
      }
      a !== 0 && Dl(e, a, t);
    }
    function Ao() {
      return (wt & (Mn | ec)) === Tu ? (Do(0), !1) : !0;
    }
    function ah() {
      if (ft !== null) {
        if (Qt === au)
          var e = ft.return;
        else
          e = ft, Sd(), hu(e), oy = null, Pp = 0, e = ft;
        for (; e !== null; )
          Am(e.alternate, e), e = e.return;
        ft = null;
      }
    }
    function Ro(e, t) {
      var a = e.timeoutHandle;
      a !== kr && (e.timeoutHandle = kr, jE(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), ah(), tl = e, ft = a = Cu(e.current, null), ht = t, Qt = au, Eu = null, as = !1, gy = Gl(e, t), I1 = !1, ql = Zo, jr = Au = P1 = us = ns = 0, xn = c0 = null, cv = !1, (t & 8) !== 0 && (t |= t & 32);
      var i = e.entangledLanes;
      if (i !== 0)
        for (e = e.entanglements, i &= t; 0 < i; ) {
          var o = 31 - Da(i), f = 1 << o;
          t |= e[o], i &= ~f;
        }
      return Lc = t, Ds(), t = sS(), 1e3 < t - fS && (L.recentlyCreatedOwnerStacks = 0, fS = t), Fi.discardPendingWarnings(), a;
    }
    function ur(e, t) {
      je = null, L.H = nv, L.getCurrentStack = null, un = !1, Rn = null, t === $p || t === Pg ? (t = im(), Qt = u0) : t === mS ? (t = im(), Qt = fT) : Qt = t === PS ? F1 : t !== null && typeof t == "object" && typeof t.then == "function" ? py : n0, Eu = t;
      var a = ft;
      if (a === null)
        ql = a0, Ef(
          e,
          pn(t, e.current)
        );
      else
        switch (a.mode & Xa && xi(a), Al(), Qt) {
          case n0:
            re !== null && typeof re.markComponentErrored == "function" && re.markComponentErrored(
              a,
              t,
              ht
            );
            break;
          case Vr:
          case Lr:
          case u0:
          case py:
          case i0:
            re !== null && typeof re.markComponentSuspended == "function" && re.markComponentSuspended(
              a,
              t,
              ht
            );
        }
    }
    function nh() {
      var e = L.H;
      return L.H = nv, e === null ? nv : e;
    }
    function wm() {
      var e = L.A;
      return L.A = DE, e;
    }
    function uh() {
      ql = Xr, as || (ht & 4194048) !== ht && pi.current !== null || (gy = !0), (ns & 134217727) === 0 && (us & 134217727) === 0 || tl === null || wi(
        tl,
        ht,
        Au,
        !1
      );
    }
    function ih(e, t, a) {
      var i = wt;
      wt |= Mn;
      var o = nh(), f = wm();
      if (tl !== e || ht !== t) {
        if (El) {
          var d = e.memoizedUpdaters;
          0 < d.size && (_f(e, ht), d.clear()), Kt(e, t);
        }
        o0 = null, Ro(e, t);
      }
      fl(t), t = !1, d = ql;
      e: do
        try {
          if (Qt !== au && ft !== null) {
            var h = ft, b = Eu;
            switch (Qt) {
              case F1:
                ah(), d = iv;
                break e;
              case u0:
              case Vr:
              case Lr:
              case py:
                pi.current === null && (t = !0);
                var T = Qt;
                if (Qt = au, Eu = null, Ac(e, h, b, T), a && gy) {
                  d = Zo;
                  break e;
                }
                break;
              default:
                T = Qt, Qt = au, Eu = null, Ac(e, h, b, T);
            }
          }
          ch(), d = ql;
          break;
        } catch (q) {
          ur(e, q);
        }
      while (!0);
      return t && e.shellSuspendCounter++, Sd(), wt = i, L.H = o, L.A = f, wl(), ft === null && (tl = null, ht = 0, Ds()), d;
    }
    function ch() {
      for (; ft !== null; ) Vm(ft);
    }
    function Gm(e, t) {
      var a = wt;
      wt |= Mn;
      var i = nh(), o = wm();
      if (tl !== e || ht !== t) {
        if (El) {
          var f = e.memoizedUpdaters;
          0 < f.size && (_f(e, ht), f.clear()), Kt(e, t);
        }
        o0 = null, ov = ui() + rT, Ro(e, t);
      } else
        gy = Gl(
          e,
          t
        );
      fl(t);
      e: do
        try {
          if (Qt !== au && ft !== null)
            t: switch (t = ft, f = Eu, Qt) {
              case n0:
                Qt = au, Eu = null, Ac(
                  e,
                  t,
                  f,
                  n0
                );
                break;
              case Vr:
              case Lr:
                if (um(f)) {
                  Qt = au, Eu = null, oh(t);
                  break;
                }
                t = function() {
                  Qt !== Vr && Qt !== Lr || tl !== e || (Qt = i0), $n(e);
                }, f.then(t, t);
                break e;
              case u0:
                Qt = i0;
                break e;
              case fT:
                Qt = W1;
                break e;
              case i0:
                um(f) ? (Qt = au, Eu = null, oh(t)) : (Qt = au, Eu = null, Ac(
                  e,
                  t,
                  f,
                  i0
                ));
                break;
              case W1:
                var d = null;
                switch (ft.tag) {
                  case 26:
                    d = ft.memoizedState;
                  case 5:
                  case 27:
                    var h = ft;
                    if (!d || rr(d)) {
                      Qt = au, Eu = null;
                      var b = h.sibling;
                      if (b !== null) ft = b;
                      else {
                        var T = h.return;
                        T !== null ? (ft = T, ir(T)) : ft = null;
                      }
                      break t;
                    }
                    break;
                  default:
                    console.error(
                      "Unexpected type of fiber triggered a suspensey commit. This is a bug in React."
                    );
                }
                Qt = au, Eu = null, Ac(
                  e,
                  t,
                  f,
                  W1
                );
                break;
              case py:
                Qt = au, Eu = null, Ac(
                  e,
                  t,
                  f,
                  py
                );
                break;
              case F1:
                ah(), ql = iv;
                break e;
              default:
                throw Error(
                  "Unexpected SuspendedReason. This is a bug in React."
                );
            }
          L.actQueue !== null ? ch() : Xm();
          break;
        } catch (q) {
          ur(e, q);
        }
      while (!0);
      return Sd(), L.H = i, L.A = o, wt = a, ft !== null ? (re !== null && typeof re.markRenderYielded == "function" && re.markRenderYielded(), Zo) : (wl(), tl = null, ht = 0, Ds(), ql);
    }
    function Xm() {
      for (; ft !== null && !Ng(); )
        Vm(ft);
    }
    function Vm(e) {
      var t = e.alternate;
      (e.mode & Xa) !== il ? (Td(e), t = ue(
        e,
        Fd,
        t,
        e,
        Lc
      ), xi(e)) : t = ue(
        e,
        Fd,
        t,
        e,
        Lc
      ), e.memoizedProps = e.pendingProps, t === null ? ir(e) : ft = t;
    }
    function oh(e) {
      var t = ue(e, fh, e);
      e.memoizedProps = e.pendingProps, t === null ? ir(e) : ft = t;
    }
    function fh(e) {
      var t = e.alternate, a = (e.mode & Xa) !== il;
      switch (a && Td(e), e.tag) {
        case 15:
        case 0:
          t = vm(
            t,
            e,
            e.pendingProps,
            e.type,
            void 0,
            ht
          );
          break;
        case 11:
          t = vm(
            t,
            e,
            e.pendingProps,
            e.type.render,
            e.ref,
            ht
          );
          break;
        case 5:
          hu(e);
        default:
          Am(t, e), e = ft = Jy(e, Lc), t = Fd(t, e, Lc);
      }
      return a && xi(e), t;
    }
    function Ac(e, t, a, i) {
      Sd(), hu(t), oy = null, Pp = 0;
      var o = t.return;
      try {
        if (Js(
          e,
          o,
          t,
          a,
          ht
        )) {
          ql = a0, Ef(
            e,
            pn(a, e.current)
          ), ft = null;
          return;
        }
      } catch (f) {
        if (o !== null) throw ft = o, f;
        ql = a0, Ef(
          e,
          pn(a, e.current)
        ), ft = null;
        return;
      }
      t.flags & 32768 ? (Ut || i === n0 ? e = !0 : gy || (ht & 536870912) !== 0 ? e = !1 : (as = e = !0, (i === Vr || i === Lr || i === u0 || i === py) && (i = pi.current, i !== null && i.tag === 13 && (i.flags |= 16384))), sh(t, e)) : ir(t);
    }
    function ir(e) {
      var t = e;
      do {
        if ((t.flags & 32768) !== 0) {
          sh(
            t,
            as
          );
          return;
        }
        var a = t.alternate;
        if (e = t.return, Td(t), a = ue(
          t,
          fg,
          a,
          t,
          Lc
        ), (t.mode & Xa) !== il && co(t), a !== null) {
          ft = a;
          return;
        }
        if (t = t.sibling, t !== null) {
          ft = t;
          return;
        }
        ft = t = e;
      } while (t !== null);
      ql === Zo && (ql = oT);
    }
    function sh(e, t) {
      do {
        var a = sg(e.alternate, e);
        if (a !== null) {
          a.flags &= 32767, ft = a;
          return;
        }
        if ((e.mode & Xa) !== il) {
          co(e), a = e.actualDuration;
          for (var i = e.child; i !== null; )
            a += i.actualDuration, i = i.sibling;
          e.actualDuration = a;
        }
        if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
          ft = e;
          return;
        }
        ft = e = a;
      } while (e !== null);
      ql = iv, ft = null;
    }
    function rh(e, t, a, i, o, f, d, h, b) {
      e.cancelPendingCommit = null;
      do
        Of();
      while (La !== Qr);
      if (Fi.flushLegacyContextWarning(), Fi.flushPendingUnsafeLifecycleWarnings(), (wt & (Mn | ec)) !== Tu)
        throw Error("Should not already be working.");
      if (re !== null && typeof re.markCommitStarted == "function" && re.markCommitStarted(a), t === null) nt();
      else {
        if (a === 0 && console.error(
          "finishedLanes should not be empty during a commit. This is a bug in React."
        ), t === e.current)
          throw Error(
            "Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue."
          );
        if (f = t.lanes | t.childLanes, f |= M1, Ei(
          e,
          a,
          f,
          d,
          h,
          b
        ), e === tl && (ft = tl = null, ht = 0), vy = t, cs = e, os = a, lb = f, ab = o, mT = i, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Zm(Zf, function() {
          return cr(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), $g = ay(), i = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || i) {
          i = L.T, L.T = null, o = qe.p, qe.p = ha, d = wt, wt |= ec;
          try {
            eh(e, t, a);
          } finally {
            wt = d, qe.p = o, L.T = i;
          }
        }
        La = dT, $u(), dh(), vg();
      }
    }
    function $u() {
      if (La === dT) {
        La = Qr;
        var e = cs, t = vy, a = os, i = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || i) {
          i = L.T, L.T = null;
          var o = qe.p;
          qe.p = ha;
          var f = wt;
          wt |= ec;
          try {
            hy = a, yy = e, Hm(t, e), yy = hy = null, a = yb;
            var d = $0(e.containerInfo), h = a.focusedElem, b = a.selectionRange;
            if (d !== h && h && h.ownerDocument && k0(
              h.ownerDocument.documentElement,
              h
            )) {
              if (b !== null && Ly(h)) {
                var T = b.start, q = b.end;
                if (q === void 0 && (q = T), "selectionStart" in h)
                  h.selectionStart = T, h.selectionEnd = Math.min(
                    q,
                    h.value.length
                  );
                else {
                  var Z = h.ownerDocument || document, B = Z && Z.defaultView || window;
                  if (B.getSelection) {
                    var K = B.getSelection(), ge = h.textContent.length, we = Math.min(
                      b.start,
                      ge
                    ), ll = b.end === void 0 ? we : Math.min(b.end, ge);
                    !K.extend && we > ll && (d = ll, ll = we, we = d);
                    var Tt = Vy(
                      h,
                      we
                    ), D = Vy(
                      h,
                      ll
                    );
                    if (Tt && D && (K.rangeCount !== 1 || K.anchorNode !== Tt.node || K.anchorOffset !== Tt.offset || K.focusNode !== D.node || K.focusOffset !== D.offset)) {
                      var z = Z.createRange();
                      z.setStart(Tt.node, Tt.offset), K.removeAllRanges(), we > ll ? (K.addRange(z), K.extend(D.node, D.offset)) : (z.setEnd(D.node, D.offset), K.addRange(z));
                    }
                  }
                }
              }
              for (Z = [], K = h; K = K.parentNode; )
                K.nodeType === 1 && Z.push({
                  element: K,
                  left: K.scrollLeft,
                  top: K.scrollTop
                });
              for (typeof h.focus == "function" && h.focus(), h = 0; h < Z.length; h++) {
                var x = Z[h];
                x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
              }
            }
            Rv = !!hb, yb = hb = null;
          } finally {
            wt = f, qe.p = o, L.T = i;
          }
        }
        e.current = t, La = hT;
      }
    }
    function dh() {
      if (La === hT) {
        La = Qr;
        var e = cs, t = vy, a = os, i = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || i) {
          i = L.T, L.T = null;
          var o = qe.p;
          qe.p = ha;
          var f = wt;
          wt |= ec;
          try {
            re !== null && typeof re.markLayoutEffectsStarted == "function" && re.markLayoutEffectsStarted(a), hy = a, yy = e, Um(
              e,
              t.alternate,
              t
            ), yy = hy = null, re !== null && typeof re.markLayoutEffectsStopped == "function" && re.markLayoutEffectsStopped();
          } finally {
            wt = f, qe.p = o, L.T = i;
          }
        }
        La = yT;
      }
    }
    function vg() {
      if (La === UE || La === yT) {
        La = Qr, g1();
        var e = cs, t = vy, a = os, i = mT, o = (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0;
        o ? La = tb : (La = Qr, vy = cs = null, Wu(e, e.pendingLanes), Zr = 0, s0 = null);
        var f = e.pendingLanes;
        if (f === 0 && (is = null), o || xf(e), o = dn(a), t = t.stateNode, da && typeof da.onCommitFiberRoot == "function")
          try {
            var d = (t.current.flags & 128) === 128;
            switch (o) {
              case ha:
                var h = Bh;
                break;
              case Su:
                h = Ar;
                break;
              case Ki:
                h = Zf;
                break;
              case Gh:
                h = Rr;
                break;
              default:
                h = Zf;
            }
            da.onCommitFiberRoot(
              Hc,
              t,
              h,
              d
            );
          } catch (Z) {
            an || (an = !0, console.error(
              "React instrumentation encountered an error: %s",
              Z
            ));
          }
        if (El && e.memoizedUpdaters.clear(), Ym(), i !== null) {
          d = L.T, h = qe.p, qe.p = ha, L.T = null;
          try {
            var b = e.onRecoverableError;
            for (t = 0; t < i.length; t++) {
              var T = i[t], q = bg(T.stack);
              ue(
                T.source,
                b,
                T.value,
                q
              );
            }
          } finally {
            L.T = d, qe.p = h;
          }
        }
        (os & 3) !== 0 && Of(), $n(e), f = e.pendingLanes, (a & 4194090) !== 0 && (f & 42) !== 0 ? (Fg = !0, e === nb ? f0++ : (f0 = 0, nb = e)) : f0 = 0, Do(0), nt();
      }
    }
    function bg(e) {
      return e = { componentStack: e }, Object.defineProperty(e, "digest", {
        get: function() {
          console.error(
            'You are accessing "digest" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.'
          );
        }
      }), e;
    }
    function Wu(e, t) {
      (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Nu(t)));
    }
    function Of(e) {
      return $u(), dh(), vg(), cr();
    }
    function cr() {
      if (La !== tb) return !1;
      var e = cs, t = lb;
      lb = 0;
      var a = dn(os), i = Ki > a ? Ki : a;
      a = L.T;
      var o = qe.p;
      try {
        qe.p = i, L.T = null, i = ab, ab = null;
        var f = cs, d = os;
        if (La = Qr, vy = cs = null, os = 0, (wt & (Mn | ec)) !== Tu)
          throw Error("Cannot flush passive effects while already rendering.");
        ub = !0, fv = !1, re !== null && typeof re.markPassiveEffectsStarted == "function" && re.markPassiveEffectsStarted(d);
        var h = wt;
        if (wt |= ec, Nm(f.current), tr(
          f,
          f.current,
          d,
          i
        ), re !== null && typeof re.markPassiveEffectsStopped == "function" && re.markPassiveEffectsStopped(), xf(f), wt = h, Do(0, !1), fv ? f === s0 ? Zr++ : (Zr = 0, s0 = f) : Zr = 0, fv = ub = !1, da && typeof da.onPostCommitFiberRoot == "function")
          try {
            da.onPostCommitFiberRoot(Hc, f);
          } catch (T) {
            an || (an = !0, console.error(
              "React instrumentation encountered an error: %s",
              T
            ));
          }
        var b = f.current.stateNode;
        return b.effectDuration = 0, b.passiveEffectDuration = 0, !0;
      } finally {
        qe.p = o, L.T = a, Wu(e, t);
      }
    }
    function Mf(e, t, a) {
      t = pn(a, t), t = Ea(e.stateNode, t, 2), e = ru(e, t, 2), e !== null && (Ua(e, 2), $n(e));
    }
    function He(e, t, a) {
      if (by = !1, e.tag === 3)
        Mf(e, e, a);
      else {
        for (; t !== null; ) {
          if (t.tag === 3) {
            Mf(
              t,
              e,
              a
            );
            return;
          }
          if (t.tag === 1) {
            var i = t.stateNode;
            if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (is === null || !is.has(i))) {
              e = pn(a, e), a = pl(2), i = ru(t, a, 2), i !== null && (Zs(
                a,
                i,
                t,
                e
              ), Ua(i, 2), $n(i));
              return;
            }
          }
          t = t.return;
        }
        console.error(
          `Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.

Error message:

%s`,
          a
        );
      }
    }
    function Lm(e, t, a) {
      var i = e.pingCache;
      if (i === null) {
        i = e.pingCache = new OE();
        var o = /* @__PURE__ */ new Set();
        i.set(t, o);
      } else
        o = i.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), i.set(t, o));
      o.has(a) || (I1 = !0, o.add(a), i = s1.bind(null, e, t, a), El && _f(e, a), t.then(i, i));
    }
    function s1(e, t, a) {
      var i = e.pingCache;
      i !== null && i.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, qm() && L.actQueue === null && console.error(
        `A suspended resource finished loading inside a test, but the event was not wrapped in act(...).

When testing, code that resolves suspended data should be wrapped into act(...):

act(() => {
  /* finish loading suspended data */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`
      ), tl === e && (ht & a) === a && (ql === Xr || ql === $1 && (ht & 62914560) === ht && ui() - eb < sT ? (wt & Mn) === Tu && Ro(e, 0) : P1 |= a, jr === ht && (jr = 0)), $n(e);
    }
    function jm(e, t) {
      t === 0 && (t = Xt()), e = Ja(e, t), e !== null && (Ua(e, t), $n(e));
    }
    function or(e) {
      var t = e.memoizedState, a = 0;
      t !== null && (a = t.retryLane), jm(e, a);
    }
    function Rc(e, t) {
      var a = 0;
      switch (e.tag) {
        case 13:
          var i = e.stateNode, o = e.memoizedState;
          o !== null && (a = o.retryLane);
          break;
        case 19:
          i = e.stateNode;
          break;
        case 22:
          i = e.stateNode._retryCache;
          break;
        default:
          throw Error(
            "Pinged unknown suspense boundary type. This is probably a bug in React."
          );
      }
      i !== null && i.delete(t), jm(e, a);
    }
    function hh(e, t, a) {
      if ((t.subtreeFlags & 67117056) !== 0)
        for (t = t.child; t !== null; ) {
          var i = e, o = t, f = o.type === Xf;
          f = a || f, o.tag !== 22 ? o.flags & 67108864 ? f && ue(
            o,
            Qm,
            i,
            o,
            (o.mode & iS) === il
          ) : hh(
            i,
            o,
            f
          ) : o.memoizedState === null && (f && o.flags & 8192 ? ue(
            o,
            Qm,
            i,
            o
          ) : o.subtreeFlags & 67108864 && ue(
            o,
            hh,
            i,
            o,
            f
          )), t = t.sibling;
        }
    }
    function Qm(e, t) {
      var a = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : !0;
      Oe(!0);
      try {
        Sn(t), a && nr(t), qi(e, t.alternate, t, !1), a && lh(e, t, 0, null, !1, 0);
      } finally {
        Oe(!1);
      }
    }
    function xf(e) {
      var t = !0;
      e.current.mode & (cn | Wi) || (t = !1), hh(
        e,
        e.current,
        t
      );
    }
    function vu(e) {
      if ((wt & Mn) === Tu) {
        var t = e.tag;
        if (t === 3 || t === 1 || t === 0 || t === 11 || t === 14 || t === 15) {
          if (t = he(e) || "ReactComponent", sv !== null) {
            if (sv.has(t)) return;
            sv.add(t);
          } else sv = /* @__PURE__ */ new Set([t]);
          ue(e, function() {
            console.error(
              "Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously later calls tries to update the component. Move this work to useEffect instead."
            );
          });
        }
      }
    }
    function _f(e, t) {
      El && e.memoizedUpdaters.forEach(function(a) {
        zl(e, a, t);
      });
    }
    function Zm(e, t) {
      var a = L.actQueue;
      return a !== null ? (a.push(t), NE) : Nh(e, t);
    }
    function Sg(e) {
      qm() && L.actQueue === null && ue(e, function() {
        console.error(
          `An update to %s inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`,
          he(e)
        );
      });
    }
    function $n(e) {
      e !== Sy && e.next === null && (Sy === null ? rv = Sy = e : Sy = Sy.next = e), dv = !0, L.actQueue !== null ? cb || (cb = !0, Jl()) : ib || (ib = !0, Jl());
    }
    function Do(e, t) {
      if (!ob && dv) {
        ob = !0;
        do
          for (var a = !1, i = rv; i !== null; ) {
            if (e !== 0) {
              var o = i.pendingLanes;
              if (o === 0) var f = 0;
              else {
                var d = i.suspendedLanes, h = i.pingedLanes;
                f = (1 << 31 - Da(42 | e) + 1) - 1, f &= o & ~(d & ~h), f = f & 201326741 ? f & 201326741 | 1 : f ? f | 2 : 0;
              }
              f !== 0 && (a = !0, ph(i, f));
            } else
              f = ht, f = V(
                i,
                i === tl ? f : 0,
                i.cancelPendingCommit !== null || i.timeoutHandle !== kr
              ), (f & 3) === 0 || Gl(i, f) || (a = !0, ph(i, f));
            i = i.next;
          }
        while (a);
        ob = !1;
      }
    }
    function yh() {
      mh();
    }
    function mh() {
      dv = cb = ib = !1;
      var e = 0;
      Jr !== 0 && (Uf() && (e = Jr), Jr = 0);
      for (var t = ui(), a = null, i = rv; i !== null; ) {
        var o = i.next, f = Fu(i, t);
        f === 0 ? (i.next = null, a === null ? rv = o : a.next = o, o === null && (Sy = a)) : (a = i, (e !== 0 || (f & 3) !== 0) && (dv = !0)), i = o;
      }
      Do(e);
    }
    function Fu(e, t) {
      for (var a = e.suspendedLanes, i = e.pingedLanes, o = e.expirationTimes, f = e.pendingLanes & -62914561; 0 < f; ) {
        var d = 31 - Da(f), h = 1 << d, b = o[d];
        b === -1 ? ((h & a) === 0 || (h & i) !== 0) && (o[d] = Yn(h, t)) : b <= t && (e.expiredLanes |= h), f &= ~h;
      }
      if (t = tl, a = ht, a = V(
        e,
        e === t ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== kr
      ), i = e.callbackNode, a === 0 || e === t && (Qt === Vr || Qt === Lr) || e.cancelPendingCommit !== null)
        return i !== null && gh(i), e.callbackNode = null, e.callbackPriority = 0;
      if ((a & 3) === 0 || Gl(e, a)) {
        if (t = a & -a, t !== e.callbackPriority || L.actQueue !== null && i !== fb)
          gh(i);
        else return t;
        switch (dn(a)) {
          case ha:
          case Su:
            a = Ar;
            break;
          case Ki:
            a = Zf;
            break;
          case Gh:
            a = Rr;
            break;
          default:
            a = Zf;
        }
        return i = vl.bind(null, e), L.actQueue !== null ? (L.actQueue.push(i), a = fb) : a = Nh(a, i), e.callbackPriority = t, e.callbackNode = a, t;
      }
      return i !== null && gh(i), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function vl(e, t) {
      if (Fg = Wg = !1, La !== Qr && La !== tb)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var a = e.callbackNode;
      if (Of() && e.callbackNode !== a)
        return null;
      var i = ht;
      return i = V(
        e,
        e === tl ? i : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== kr
      ), i === 0 ? null : (Zl(
        e,
        i,
        t
      ), Fu(e, ui()), e.callbackNode != null && e.callbackNode === a ? vl.bind(null, e) : null);
    }
    function ph(e, t) {
      if (Of()) return null;
      Wg = Fg, Fg = !1, Zl(e, t, !0);
    }
    function gh(e) {
      e !== fb && e !== null && p1(e);
    }
    function Jl() {
      L.actQueue !== null && L.actQueue.push(function() {
        return mh(), null;
      }), QE(function() {
        (wt & (Mn | ec)) !== Tu ? Nh(
          Bh,
          yh
        ) : mh();
      });
    }
    function Jm() {
      return Jr === 0 && (Jr = qn()), Jr;
    }
    function Km(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : (ae(e, "action"), af("" + e));
    }
    function km(e, t) {
      var a = t.ownerDocument.createElement("input");
      return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
    }
    function nl(e, t, a, i, o) {
      if (t === "submit" && a && a.stateNode === o) {
        var f = Km(
          (o[nn] || null).action
        ), d = i.submitter;
        d && (t = (t = d[nn] || null) ? Km(t.formAction) : d.getAttribute("formAction"), t !== null && (f = t, d = null));
        var h = new ze(
          "action",
          "action",
          null,
          i,
          o
        );
        e.push({
          event: h,
          listeners: [
            {
              instance: null,
              listener: function() {
                if (i.defaultPrevented) {
                  if (Jr !== 0) {
                    var b = d ? km(
                      o,
                      d
                    ) : new FormData(o), T = {
                      pending: !0,
                      data: b,
                      method: o.method,
                      action: f
                    };
                    Object.freeze(T), ro(
                      a,
                      T,
                      null,
                      b
                    );
                  }
                } else
                  typeof f == "function" && (h.preventDefault(), b = d ? km(
                    o,
                    d
                  ) : new FormData(o), T = {
                    pending: !0,
                    data: b,
                    method: o.method,
                    action: f
                  }, Object.freeze(T), ro(
                    a,
                    T,
                    f,
                    b
                  ));
              },
              currentTarget: o
            }
          ]
        });
      }
    }
    function oa(e, t, a) {
      e.currentTarget = a;
      try {
        t(e);
      } catch (i) {
        Q1(i);
      }
      e.currentTarget = null;
    }
    function Iu(e, t) {
      t = (t & 4) !== 0;
      for (var a = 0; a < e.length; a++) {
        var i = e[a];
        e: {
          var o = void 0, f = i.event;
          if (i = i.listeners, t)
            for (var d = i.length - 1; 0 <= d; d--) {
              var h = i[d], b = h.instance, T = h.currentTarget;
              if (h = h.listener, b !== o && f.isPropagationStopped())
                break e;
              b !== null ? ue(
                b,
                oa,
                f,
                h,
                T
              ) : oa(f, h, T), o = b;
            }
          else
            for (d = 0; d < i.length; d++) {
              if (h = i[d], b = h.instance, T = h.currentTarget, h = h.listener, b !== o && f.isPropagationStopped())
                break e;
              b !== null ? ue(
                b,
                oa,
                f,
                h,
                T
              ) : oa(f, h, T), o = b;
            }
        }
      }
    }
    function ut(e, t) {
      sb.has(e) || console.error(
        'Did not expect a listenToNonDelegatedEvent() call for "%s". This is a bug in React. Please file an issue.',
        e
      );
      var a = t[Tp];
      a === void 0 && (a = t[Tp] = /* @__PURE__ */ new Set());
      var i = e + "__bubble";
      a.has(i) || (bh(t, e, 2, !1), a.add(i));
    }
    function vh(e, t, a) {
      sb.has(e) && !t && console.error(
        'Did not expect a listenToNativeEvent() call for "%s" in the bubble phase. This is a bug in React. Please file an issue.',
        e
      );
      var i = 0;
      t && (i |= 4), bh(
        a,
        e,
        i,
        t
      );
    }
    function $m(e) {
      if (!e[hv]) {
        e[hv] = !0, Yg.forEach(function(a) {
          a !== "selectionchange" && (sb.has(a) || vh(a, !1, e), vh(a, !0, e));
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[hv] || (t[hv] = !0, vh("selectionchange", !1, t));
      }
    }
    function bh(e, t, a, i) {
      switch (_h(t)) {
        case ha:
          var o = h1;
          break;
        case Su:
          o = xh;
          break;
        default:
          o = Mc;
      }
      a = o.bind(
        null,
        t,
        a,
        e
      ), o = void 0, !N || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), i ? o !== void 0 ? e.addEventListener(t, a, {
        capture: !0,
        passive: o
      }) : e.addEventListener(t, a, !0) : o !== void 0 ? e.addEventListener(t, a, {
        passive: o
      }) : e.addEventListener(
        t,
        a,
        !1
      );
    }
    function Ya(e, t, a, i, o) {
      var f = i;
      if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
        e: for (; ; ) {
          if (i === null) return;
          var d = i.tag;
          if (d === 3 || d === 4) {
            var h = i.stateNode.containerInfo;
            if (h === o) break;
            if (d === 4)
              for (d = i.return; d !== null; ) {
                var b = d.tag;
                if ((b === 3 || b === 4) && d.stateNode.containerInfo === o)
                  return;
                d = d.return;
              }
            for (; h !== null; ) {
              if (d = Xl(h), d === null) return;
              if (b = d.tag, b === 5 || b === 6 || b === 26 || b === 27) {
                i = f = d;
                continue e;
              }
              h = h.parentNode;
            }
          }
          i = i.return;
        }
      sd(function() {
        var T = f, q = Fc(a), Z = [];
        e: {
          var B = uS.get(e);
          if (B !== void 0) {
            var K = ze, ge = e;
            switch (e) {
              case "keypress":
                if (nf(a) === 0) break e;
              case "keydown":
              case "keyup":
                K = F2;
                break;
              case "focusin":
                ge = "focus", K = Rt;
                break;
              case "focusout":
                ge = "blur", K = Rt;
                break;
              case "beforeblur":
              case "afterblur":
                K = Rt;
                break;
              case "click":
                if (a.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                K = lt;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                K = Ne;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                K = eE;
                break;
              case tS:
              case lS:
              case aS:
                K = T1;
                break;
              case nS:
                K = lE;
                break;
              case "scroll":
              case "scrollend":
                K = U;
                break;
              case "wheel":
                K = nE;
                break;
              case "copy":
              case "cut":
              case "paste":
                K = Q2;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                K = Kb;
                break;
              case "toggle":
              case "beforetoggle":
                K = iE;
            }
            var we = (t & 4) !== 0, ll = !we && (e === "scroll" || e === "scrollend"), Tt = we ? B !== null ? B + "Capture" : null : B;
            we = [];
            for (var D = T, z; D !== null; ) {
              var x = D;
              if (z = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || z === null || Tt === null || (x = Di(D, Tt), x != null && we.push(
                qa(
                  D,
                  x,
                  z
                )
              )), ll) break;
              D = D.return;
            }
            0 < we.length && (B = new K(
              B,
              ge,
              null,
              a,
              q
            ), Z.push({
              event: B,
              listeners: we
            }));
          }
        }
        if ((t & 7) === 0) {
          e: {
            if (B = e === "mouseover" || e === "pointerover", K = e === "mouseout" || e === "pointerout", B && a !== s && (ge = a.relatedTarget || a.fromElement) && (Xl(ge) || ge[Bc]))
              break e;
            if ((K || B) && (B = q.window === q ? q : (B = q.ownerDocument) ? B.defaultView || B.parentWindow : window, K ? (ge = a.relatedTarget || a.toElement, K = T, ge = ge ? Xl(ge) : null, ge !== null && (ll = Ye(ge), we = ge.tag, ge !== ll || we !== 5 && we !== 27 && we !== 6) && (ge = null)) : (K = null, ge = T), K !== ge)) {
              if (we = lt, x = "onMouseLeave", Tt = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (we = Kb, x = "onPointerLeave", Tt = "onPointerEnter", D = "pointer"), ll = K == null ? B : Ha(K), z = ge == null ? B : Ha(ge), B = new we(
                x,
                D + "leave",
                K,
                a,
                q
              ), B.target = ll, B.relatedTarget = z, x = null, Xl(q) === T && (we = new we(
                Tt,
                D + "enter",
                ge,
                a,
                q
              ), we.target = z, we.relatedTarget = ll, x = we), ll = x, K && ge)
                t: {
                  for (we = K, Tt = ge, D = 0, z = we; z; z = Pl(z))
                    D++;
                  for (z = 0, x = Tt; x; x = Pl(x))
                    z++;
                  for (; 0 < D - z; )
                    we = Pl(we), D--;
                  for (; 0 < z - D; )
                    Tt = Pl(Tt), z--;
                  for (; D--; ) {
                    if (we === Tt || Tt !== null && we === Tt.alternate)
                      break t;
                    we = Pl(we), Tt = Pl(Tt);
                  }
                  we = null;
                }
              else we = null;
              K !== null && Wm(
                Z,
                B,
                K,
                we,
                !1
              ), ge !== null && ll !== null && Wm(
                Z,
                ll,
                ge,
                we,
                !0
              );
            }
          }
          e: {
            if (B = T ? Ha(T) : window, K = B.nodeName && B.nodeName.toLowerCase(), K === "select" || K === "input" && B.type === "file")
              var k = Gy;
            else if (Q0(B))
              if (Pb)
                k = i1;
              else {
                k = Xy;
                var ie = n1;
              }
            else
              K = B.nodeName, !K || K.toLowerCase() !== "input" || B.type !== "checkbox" && B.type !== "radio" ? T && Wc(T.elementType) && (k = Gy) : k = u1;
            if (k && (k = k(e, T))) {
              yd(
                Z,
                k,
                a,
                q
              );
              break e;
            }
            ie && ie(e, B, T), e === "focusout" && T && B.type === "number" && T.memoizedProps.value != null && Ai(B, "number", B.value);
          }
          switch (ie = T ? Ha(T) : window, e) {
            case "focusin":
              (Q0(ie) || ie.contentEditable === "true") && ($h = ie, A1 = T, Vp = null);
              break;
            case "focusout":
              Vp = A1 = $h = null;
              break;
            case "mousedown":
              R1 = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              R1 = !1, W0(
                Z,
                a,
                q
              );
              break;
            case "selectionchange":
              if (sE) break;
            case "keydown":
            case "keyup":
              W0(
                Z,
                a,
                q
              );
          }
          var Ke;
          if (E1)
            e: {
              switch (e) {
                case "compositionstart":
                  var ve = "onCompositionStart";
                  break e;
                case "compositionend":
                  ve = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  ve = "onCompositionUpdate";
                  break e;
              }
              ve = void 0;
            }
          else
            kh ? Ba(e, a) && (ve = "onCompositionEnd") : e === "keydown" && a.keyCode === kb && (ve = "onCompositionStart");
          ve && ($b && a.locale !== "ko" && (kh || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && kh && (Ke = zi()) : (F = q, Y = "value" in F ? F.value : F.textContent, kh = !0)), ie = fr(
            T,
            ve
          ), 0 < ie.length && (ve = new Jb(
            ve,
            e,
            null,
            a,
            q
          ), Z.push({
            event: ve,
            listeners: ie
          }), Ke ? ve.data = Ke : (Ke = nc(a), Ke !== null && (ve.data = Ke)))), (Ke = oE ? hd(e, a) : Es(e, a)) && (ve = fr(
            T,
            "onBeforeInput"
          ), 0 < ve.length && (ie = new J2(
            "onBeforeInput",
            "beforeinput",
            null,
            a,
            q
          ), Z.push({
            event: ie,
            listeners: ve
          }), ie.data = Ke)), nl(
            Z,
            e,
            T,
            a,
            q
          );
        }
        Iu(Z, t);
      });
    }
    function qa(e, t, a) {
      return {
        instance: e,
        listener: t,
        currentTarget: a
      };
    }
    function fr(e, t) {
      for (var a = t + "Capture", i = []; e !== null; ) {
        var o = e, f = o.stateNode;
        if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || f === null || (o = Di(e, a), o != null && i.unshift(
          qa(e, o, f)
        ), o = Di(e, t), o != null && i.push(
          qa(e, o, f)
        )), e.tag === 3) return i;
        e = e.return;
      }
      return [];
    }
    function Pl(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Wm(e, t, a, i, o) {
      for (var f = t._reactName, d = []; a !== null && a !== i; ) {
        var h = a, b = h.alternate, T = h.stateNode;
        if (h = h.tag, b !== null && b === i) break;
        h !== 5 && h !== 26 && h !== 27 || T === null || (b = T, o ? (T = Di(a, f), T != null && d.unshift(
          qa(a, T, b)
        )) : o || (T = Di(a, f), T != null && d.push(
          qa(a, T, b)
        ))), a = a.return;
      }
      d.length !== 0 && e.push({ event: t, listeners: d });
    }
    function Pu(e, t) {
      lf(e, t), e !== "input" && e !== "textarea" && e !== "select" || t == null || t.value !== null || qp || (qp = !0, e === "select" && t.multiple ? console.error(
        "`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.",
        e
      ) : console.error(
        "`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.",
        e
      ));
      var a = {
        registrationNameDependencies: eu,
        possibleRegistrationNames: No
      };
      Wc(e) || typeof t.is == "string" || Yy(e, t, a), t.contentEditable && !t.suppressContentEditableWarning && t.children != null && console.error(
        "A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional."
      );
    }
    function ul(e, t, a, i) {
      t !== a && (a = fa(a), fa(t) !== a && (i[e] = t));
    }
    function Dc(e, t, a) {
      t.forEach(function(i) {
        a[Im(i)] = i === "style" ? Oo(e) : e.getAttribute(i);
      });
    }
    function Wn(e, t) {
      t === !1 ? console.error(
        "Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.",
        e,
        e,
        e
      ) : console.error(
        "Expected `%s` listener to be a function, instead got a value of `%s` type.",
        e,
        typeof t
      );
    }
    function Sh(e, t) {
      return e = e.namespaceURI === Ur || e.namespaceURI === If ? e.ownerDocument.createElementNS(
        e.namespaceURI,
        e.tagName
      ) : e.ownerDocument.createElement(e.tagName), e.innerHTML = t, e.innerHTML;
    }
    function fa(e) {
      return S(e) && (console.error(
        "The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.",
        se(e)
      ), ne(e)), (typeof e == "string" ? e : "" + e).replace(BE, `
`).replace(YE, "");
    }
    function Fm(e, t) {
      return t = fa(t), fa(e) === t;
    }
    function Gi() {
    }
    function xt(e, t, a, i, o, f) {
      switch (a) {
        case "children":
          typeof i == "string" ? (Ss(i, t, !1), t === "body" || t === "textarea" && i === "" || $c(e, i)) : (typeof i == "number" || typeof i == "bigint") && (Ss("" + i, t, !1), t !== "body" && $c(e, "" + i));
          break;
        case "className":
          wn(e, "class", i);
          break;
        case "tabIndex":
          wn(e, "tabindex", i);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          wn(e, a, i);
          break;
        case "style":
          Ts(e, i, f);
          break;
        case "data":
          if (t !== "object") {
            wn(e, "data", i);
            break;
          }
        case "src":
        case "href":
          if (i === "" && (t !== "a" || a !== "href")) {
            console.error(
              a === "src" ? 'An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.' : 'An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.',
              a,
              a
            ), e.removeAttribute(a);
            break;
          }
          if (i == null || typeof i == "function" || typeof i == "symbol" || typeof i == "boolean") {
            e.removeAttribute(a);
            break;
          }
          ae(i, a), i = af("" + i), e.setAttribute(a, i);
          break;
        case "action":
        case "formAction":
          if (i != null && (t === "form" ? a === "formAction" ? console.error(
            "You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>."
          ) : typeof i == "function" && (o.encType == null && o.method == null || pv || (pv = !0, console.error(
            "Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden."
          )), o.target == null || mv || (mv = !0, console.error(
            "Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window."
          ))) : t === "input" || t === "button" ? a === "action" ? console.error(
            "You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>."
          ) : t !== "input" || o.type === "submit" || o.type === "image" || yv ? t !== "button" || o.type == null || o.type === "submit" || yv ? typeof i == "function" && (o.name == null || ST || (ST = !0, console.error(
            'Cannot specify a "name" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.'
          )), o.formEncType == null && o.formMethod == null || pv || (pv = !0, console.error(
            "Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden."
          )), o.formTarget == null || mv || (mv = !0, console.error(
            "Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window."
          ))) : (yv = !0, console.error(
            'A button can only specify a formAction along with type="submit" or no type.'
          )) : (yv = !0, console.error(
            'An input can only specify a formAction along with type="submit" or type="image".'
          )) : console.error(
            a === "action" ? "You can only pass the action prop to <form>." : "You can only pass the formAction prop to <input> or <button>."
          )), typeof i == "function") {
            e.setAttribute(
              a,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
            );
            break;
          } else
            typeof f == "function" && (a === "formAction" ? (t !== "input" && xt(e, t, "name", o.name, o, null), xt(
              e,
              t,
              "formEncType",
              o.formEncType,
              o,
              null
            ), xt(
              e,
              t,
              "formMethod",
              o.formMethod,
              o,
              null
            ), xt(
              e,
              t,
              "formTarget",
              o.formTarget,
              o,
              null
            )) : (xt(
              e,
              t,
              "encType",
              o.encType,
              o,
              null
            ), xt(e, t, "method", o.method, o, null), xt(
              e,
              t,
              "target",
              o.target,
              o,
              null
            )));
          if (i == null || typeof i == "symbol" || typeof i == "boolean") {
            e.removeAttribute(a);
            break;
          }
          ae(i, a), i = af("" + i), e.setAttribute(a, i);
          break;
        case "onClick":
          i != null && (typeof i != "function" && Wn(a, i), e.onclick = Gi);
          break;
        case "onScroll":
          i != null && (typeof i != "function" && Wn(a, i), ut("scroll", e));
          break;
        case "onScrollEnd":
          i != null && (typeof i != "function" && Wn(a, i), ut("scrollend", e));
          break;
        case "dangerouslySetInnerHTML":
          if (i != null) {
            if (typeof i != "object" || !("__html" in i))
              throw Error(
                "`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information."
              );
            if (a = i.__html, a != null) {
              if (o.children != null)
                throw Error(
                  "Can only set one of `children` or `props.dangerouslySetInnerHTML`."
                );
              e.innerHTML = a;
            }
          }
          break;
        case "multiple":
          e.multiple = i && typeof i != "function" && typeof i != "symbol";
          break;
        case "muted":
          e.muted = i && typeof i != "function" && typeof i != "symbol";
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
          if (i == null || typeof i == "function" || typeof i == "boolean" || typeof i == "symbol") {
            e.removeAttribute("xlink:href");
            break;
          }
          ae(i, a), a = af("" + i), e.setAttributeNS(Kr, "xlink:href", a);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          i != null && typeof i != "function" && typeof i != "symbol" ? (ae(i, a), e.setAttribute(a, "" + i)) : e.removeAttribute(a);
          break;
        case "inert":
          i !== "" || gv[a] || (gv[a] = !0, console.error(
            "Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.",
            a
          ));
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
          i && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
          break;
        case "capture":
        case "download":
          i === !0 ? e.setAttribute(a, "") : i !== !1 && i != null && typeof i != "function" && typeof i != "symbol" ? (ae(i, a), e.setAttribute(a, i)) : e.removeAttribute(a);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          i != null && typeof i != "function" && typeof i != "symbol" && !isNaN(i) && 1 <= i ? (ae(i, a), e.setAttribute(a, i)) : e.removeAttribute(a);
          break;
        case "rowSpan":
        case "start":
          i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i) ? e.removeAttribute(a) : (ae(i, a), e.setAttribute(a, i));
          break;
        case "popover":
          ut("beforetoggle", e), ut("toggle", e), hn(e, "popover", i);
          break;
        case "xlinkActuate":
          Ol(
            e,
            Kr,
            "xlink:actuate",
            i
          );
          break;
        case "xlinkArcrole":
          Ol(
            e,
            Kr,
            "xlink:arcrole",
            i
          );
          break;
        case "xlinkRole":
          Ol(
            e,
            Kr,
            "xlink:role",
            i
          );
          break;
        case "xlinkShow":
          Ol(
            e,
            Kr,
            "xlink:show",
            i
          );
          break;
        case "xlinkTitle":
          Ol(
            e,
            Kr,
            "xlink:title",
            i
          );
          break;
        case "xlinkType":
          Ol(
            e,
            Kr,
            "xlink:type",
            i
          );
          break;
        case "xmlBase":
          Ol(
            e,
            rb,
            "xml:base",
            i
          );
          break;
        case "xmlLang":
          Ol(
            e,
            rb,
            "xml:lang",
            i
          );
          break;
        case "xmlSpace":
          Ol(
            e,
            rb,
            "xml:space",
            i
          );
          break;
        case "is":
          f != null && console.error(
            'Cannot update the "is" prop after it has been initialized.'
          ), hn(e, "is", i);
          break;
        case "innerText":
        case "textContent":
          break;
        case "popoverTarget":
          TT || i == null || typeof i != "object" || (TT = !0, console.error(
            "The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.",
            i
          ));
        default:
          !(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N" ? (a = fd(a), hn(e, a, i)) : eu.hasOwnProperty(a) && i != null && typeof i != "function" && Wn(a, i);
      }
    }
    function zo(e, t, a, i, o, f) {
      switch (a) {
        case "style":
          Ts(e, i, f);
          break;
        case "dangerouslySetInnerHTML":
          if (i != null) {
            if (typeof i != "object" || !("__html" in i))
              throw Error(
                "`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information."
              );
            if (a = i.__html, a != null) {
              if (o.children != null)
                throw Error(
                  "Can only set one of `children` or `props.dangerouslySetInnerHTML`."
                );
              e.innerHTML = a;
            }
          }
          break;
        case "children":
          typeof i == "string" ? $c(e, i) : (typeof i == "number" || typeof i == "bigint") && $c(e, "" + i);
          break;
        case "onScroll":
          i != null && (typeof i != "function" && Wn(a, i), ut("scroll", e));
          break;
        case "onScrollEnd":
          i != null && (typeof i != "function" && Wn(a, i), ut("scrollend", e));
          break;
        case "onClick":
          i != null && (typeof i != "function" && Wn(a, i), e.onclick = Gi);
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
          if (eu.hasOwnProperty(a))
            i != null && typeof i != "function" && Wn(a, i);
          else
            e: {
              if (a[0] === "o" && a[1] === "n" && (o = a.endsWith("Capture"), t = a.slice(2, o ? a.length - 7 : void 0), f = e[nn] || null, f = f != null ? f[a] : null, typeof f == "function" && e.removeEventListener(t, f, o), typeof i == "function")) {
                typeof f != "function" && f !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, i, o);
                break e;
              }
              a in e ? e[a] = i : i === !0 ? e.setAttribute(a, "") : hn(e, a, i);
            }
      }
    }
    function bl(e, t, a) {
      switch (Pu(t, a), t) {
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
          ut("error", e), ut("load", e);
          var i = !1, o = !1, f;
          for (f in a)
            if (a.hasOwnProperty(f)) {
              var d = a[f];
              if (d != null)
                switch (f) {
                  case "src":
                    i = !0;
                    break;
                  case "srcSet":
                    o = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(
                      t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`."
                    );
                  default:
                    xt(e, t, f, d, a, null);
                }
            }
          o && xt(e, t, "srcSet", a.srcSet, a, null), i && xt(e, t, "src", a.src, a, null);
          return;
        case "input":
          Ul("input", a), ut("invalid", e);
          var h = f = d = o = null, b = null, T = null;
          for (i in a)
            if (a.hasOwnProperty(i)) {
              var q = a[i];
              if (q != null)
                switch (i) {
                  case "name":
                    o = q;
                    break;
                  case "type":
                    d = q;
                    break;
                  case "checked":
                    b = q;
                    break;
                  case "defaultChecked":
                    T = q;
                    break;
                  case "value":
                    f = q;
                    break;
                  case "defaultValue":
                    h = q;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (q != null)
                      throw Error(
                        t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`."
                      );
                    break;
                  default:
                    xt(e, t, i, q, a, null);
                }
            }
          Wt(e, a), xu(
            e,
            f,
            h,
            b,
            T,
            d,
            o,
            !1
          ), Dt(e);
          return;
        case "select":
          Ul("select", a), ut("invalid", e), i = d = f = null;
          for (o in a)
            if (a.hasOwnProperty(o) && (h = a[o], h != null))
              switch (o) {
                case "value":
                  f = h;
                  break;
                case "defaultValue":
                  d = h;
                  break;
                case "multiple":
                  i = h;
                default:
                  xt(
                    e,
                    t,
                    o,
                    h,
                    a,
                    null
                  );
              }
          Ri(e, a), t = f, a = d, e.multiple = !!i, t != null ? Hl(e, !!i, t, !1) : a != null && Hl(e, !!i, a, !0);
          return;
        case "textarea":
          Ul("textarea", a), ut("invalid", e), f = o = i = null;
          for (d in a)
            if (a.hasOwnProperty(d) && (h = a[d], h != null))
              switch (d) {
                case "value":
                  i = h;
                  break;
                case "defaultValue":
                  o = h;
                  break;
                case "children":
                  f = h;
                  break;
                case "dangerouslySetInnerHTML":
                  if (h != null)
                    throw Error(
                      "`dangerouslySetInnerHTML` does not make sense on <textarea>."
                    );
                  break;
                default:
                  xt(
                    e,
                    t,
                    d,
                    h,
                    a,
                    null
                  );
              }
          yn(e, a), Za(e, i, o, f), Dt(e);
          return;
        case "option":
          Cl(e, a);
          for (b in a)
            if (a.hasOwnProperty(b) && (i = a[b], i != null))
              switch (b) {
                case "selected":
                  e.selected = i && typeof i != "function" && typeof i != "symbol";
                  break;
                default:
                  xt(e, t, b, i, a, null);
              }
          return;
        case "dialog":
          ut("beforetoggle", e), ut("toggle", e), ut("cancel", e), ut("close", e);
          break;
        case "iframe":
        case "object":
          ut("load", e);
          break;
        case "video":
        case "audio":
          for (i = 0; i < r0.length; i++)
            ut(r0[i], e);
          break;
        case "image":
          ut("error", e), ut("load", e);
          break;
        case "details":
          ut("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          ut("error", e), ut("load", e);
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
          for (T in a)
            if (a.hasOwnProperty(T) && (i = a[T], i != null))
              switch (T) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(
                    t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`."
                  );
                default:
                  xt(e, t, T, i, a, null);
              }
          return;
        default:
          if (Wc(t)) {
            for (q in a)
              a.hasOwnProperty(q) && (i = a[q], i !== void 0 && zo(
                e,
                t,
                q,
                i,
                a,
                void 0
              ));
            return;
          }
      }
      for (h in a)
        a.hasOwnProperty(h) && (i = a[h], i != null && xt(e, t, h, i, a, null));
    }
    function Tg(e, t, a, i) {
      switch (Pu(t, i), t) {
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
          var o = null, f = null, d = null, h = null, b = null, T = null, q = null;
          for (K in a) {
            var Z = a[K];
            if (a.hasOwnProperty(K) && Z != null)
              switch (K) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  b = Z;
                default:
                  i.hasOwnProperty(K) || xt(
                    e,
                    t,
                    K,
                    null,
                    i,
                    Z
                  );
              }
          }
          for (var B in i) {
            var K = i[B];
            if (Z = a[B], i.hasOwnProperty(B) && (K != null || Z != null))
              switch (B) {
                case "type":
                  f = K;
                  break;
                case "name":
                  o = K;
                  break;
                case "checked":
                  T = K;
                  break;
                case "defaultChecked":
                  q = K;
                  break;
                case "value":
                  d = K;
                  break;
                case "defaultValue":
                  h = K;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (K != null)
                    throw Error(
                      t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`."
                    );
                  break;
                default:
                  K !== Z && xt(
                    e,
                    t,
                    B,
                    K,
                    i,
                    Z
                  );
              }
          }
          t = a.type === "checkbox" || a.type === "radio" ? a.checked != null : a.value != null, i = i.type === "checkbox" || i.type === "radio" ? i.checked != null : i.value != null, t || !i || bT || (console.error(
            "A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"
          ), bT = !0), !t || i || vT || (console.error(
            "A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"
          ), vT = !0), Pt(
            e,
            d,
            h,
            b,
            T,
            q,
            f,
            o
          );
          return;
        case "select":
          K = d = h = B = null;
          for (f in a)
            if (b = a[f], a.hasOwnProperty(f) && b != null)
              switch (f) {
                case "value":
                  break;
                case "multiple":
                  K = b;
                default:
                  i.hasOwnProperty(f) || xt(
                    e,
                    t,
                    f,
                    null,
                    i,
                    b
                  );
              }
          for (o in i)
            if (f = i[o], b = a[o], i.hasOwnProperty(o) && (f != null || b != null))
              switch (o) {
                case "value":
                  B = f;
                  break;
                case "defaultValue":
                  h = f;
                  break;
                case "multiple":
                  d = f;
                default:
                  f !== b && xt(
                    e,
                    t,
                    o,
                    f,
                    i,
                    b
                  );
              }
          i = h, t = d, a = K, B != null ? Hl(e, !!t, B, !1) : !!a != !!t && (i != null ? Hl(e, !!t, i, !0) : Hl(e, !!t, t ? [] : "", !1));
          return;
        case "textarea":
          K = B = null;
          for (h in a)
            if (o = a[h], a.hasOwnProperty(h) && o != null && !i.hasOwnProperty(h))
              switch (h) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  xt(e, t, h, null, i, o);
              }
          for (d in i)
            if (o = i[d], f = a[d], i.hasOwnProperty(d) && (o != null || f != null))
              switch (d) {
                case "value":
                  B = o;
                  break;
                case "defaultValue":
                  K = o;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (o != null)
                    throw Error(
                      "`dangerouslySetInnerHTML` does not make sense on <textarea>."
                    );
                  break;
                default:
                  o !== f && xt(e, t, d, o, i, f);
              }
          _u(e, B, K);
          return;
        case "option":
          for (var ge in a)
            if (B = a[ge], a.hasOwnProperty(ge) && B != null && !i.hasOwnProperty(ge))
              switch (ge) {
                case "selected":
                  e.selected = !1;
                  break;
                default:
                  xt(
                    e,
                    t,
                    ge,
                    null,
                    i,
                    B
                  );
              }
          for (b in i)
            if (B = i[b], K = a[b], i.hasOwnProperty(b) && B !== K && (B != null || K != null))
              switch (b) {
                case "selected":
                  e.selected = B && typeof B != "function" && typeof B != "symbol";
                  break;
                default:
                  xt(
                    e,
                    t,
                    b,
                    B,
                    i,
                    K
                  );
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
          for (var we in a)
            B = a[we], a.hasOwnProperty(we) && B != null && !i.hasOwnProperty(we) && xt(
              e,
              t,
              we,
              null,
              i,
              B
            );
          for (T in i)
            if (B = i[T], K = a[T], i.hasOwnProperty(T) && B !== K && (B != null || K != null))
              switch (T) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (B != null)
                    throw Error(
                      t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`."
                    );
                  break;
                default:
                  xt(
                    e,
                    t,
                    T,
                    B,
                    i,
                    K
                  );
              }
          return;
        default:
          if (Wc(t)) {
            for (var ll in a)
              B = a[ll], a.hasOwnProperty(ll) && B !== void 0 && !i.hasOwnProperty(ll) && zo(
                e,
                t,
                ll,
                void 0,
                i,
                B
              );
            for (q in i)
              B = i[q], K = a[q], !i.hasOwnProperty(q) || B === K || B === void 0 && K === void 0 || zo(
                e,
                t,
                q,
                B,
                i,
                K
              );
            return;
          }
      }
      for (var Tt in a)
        B = a[Tt], a.hasOwnProperty(Tt) && B != null && !i.hasOwnProperty(Tt) && xt(e, t, Tt, null, i, B);
      for (Z in i)
        B = i[Z], K = a[Z], !i.hasOwnProperty(Z) || B === K || B == null && K == null || xt(e, t, Z, B, i, K);
    }
    function Im(e) {
      switch (e) {
        case "class":
          return "className";
        case "for":
          return "htmlFor";
        default:
          return e;
      }
    }
    function Oo(e) {
      var t = {};
      e = e.style;
      for (var a = 0; a < e.length; a++) {
        var i = e[a];
        t[i] = e.getPropertyValue(i);
      }
      return t;
    }
    function Pm(e, t, a) {
      if (t != null && typeof t != "object")
        console.error(
          "The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX."
        );
      else {
        var i, o = i = "", f;
        for (f in t)
          if (t.hasOwnProperty(f)) {
            var d = t[f];
            d != null && typeof d != "boolean" && d !== "" && (f.indexOf("--") === 0 ? (Se(d, f), i += o + f + ":" + ("" + d).trim()) : typeof d != "number" || d === 0 || _r.has(f) ? (Se(d, f), i += o + f.replace(ki, "-$1").toLowerCase().replace($i, "-ms-") + ":" + ("" + d).trim()) : i += o + f.replace(ki, "-$1").toLowerCase().replace($i, "-ms-") + ":" + d + "px", o = ";");
          }
        i = i || null, t = e.getAttribute("style"), t !== i && (i = fa(i), fa(t) !== i && (a.style = Oo(e)));
      }
    }
    function wa(e, t, a, i, o, f) {
      if (o.delete(a), e = e.getAttribute(a), e === null)
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            return;
        }
      else if (i != null)
        switch (typeof i) {
          case "function":
          case "symbol":
          case "boolean":
            break;
          default:
            if (ae(i, t), e === "" + i)
              return;
        }
      ul(t, e, i, f);
    }
    function ep(e, t, a, i, o, f) {
      if (o.delete(a), e = e.getAttribute(a), e === null) {
        switch (typeof i) {
          case "function":
          case "symbol":
            return;
        }
        if (!i) return;
      } else
        switch (typeof i) {
          case "function":
          case "symbol":
            break;
          default:
            if (i) return;
        }
      ul(t, e, i, f);
    }
    function tp(e, t, a, i, o, f) {
      if (o.delete(a), e = e.getAttribute(a), e === null)
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
            return;
        }
      else if (i != null)
        switch (typeof i) {
          case "function":
          case "symbol":
            break;
          default:
            if (ae(i, a), e === "" + i)
              return;
        }
      ul(t, e, i, f);
    }
    function Eg(e, t, a, i, o, f) {
      if (o.delete(a), e = e.getAttribute(a), e === null)
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            return;
          default:
            if (isNaN(i)) return;
        }
      else if (i != null)
        switch (typeof i) {
          case "function":
          case "symbol":
          case "boolean":
            break;
          default:
            if (!isNaN(i) && (ae(i, t), e === "" + i))
              return;
        }
      ul(t, e, i, f);
    }
    function Nt(e, t, a, i, o, f) {
      if (o.delete(a), e = e.getAttribute(a), e === null)
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            return;
        }
      else if (i != null)
        switch (typeof i) {
          case "function":
          case "symbol":
          case "boolean":
            break;
          default:
            if (ae(i, t), a = af("" + i), e === a)
              return;
        }
      ul(t, e, i, f);
    }
    function kt(e, t, a, i) {
      for (var o = {}, f = /* @__PURE__ */ new Set(), d = e.attributes, h = 0; h < d.length; h++)
        switch (d[h].name.toLowerCase()) {
          case "value":
            break;
          case "checked":
            break;
          case "selected":
            break;
          default:
            f.add(d[h].name);
        }
      if (Wc(t)) {
        for (var b in a)
          if (a.hasOwnProperty(b)) {
            var T = a[b];
            if (T != null) {
              if (eu.hasOwnProperty(b))
                typeof T != "function" && Wn(b, T);
              else if (a.suppressHydrationWarning !== !0)
                switch (b) {
                  case "children":
                    typeof T != "string" && typeof T != "number" || ul(
                      "children",
                      e.textContent,
                      T,
                      o
                    );
                    continue;
                  case "suppressContentEditableWarning":
                  case "suppressHydrationWarning":
                  case "defaultValue":
                  case "defaultChecked":
                  case "innerHTML":
                  case "ref":
                    continue;
                  case "dangerouslySetInnerHTML":
                    d = e.innerHTML, T = T ? T.__html : void 0, T != null && (T = Sh(e, T), ul(
                      b,
                      d,
                      T,
                      o
                    ));
                    continue;
                  case "style":
                    f.delete(b), Pm(e, T, o);
                    continue;
                  case "offsetParent":
                  case "offsetTop":
                  case "offsetLeft":
                  case "offsetWidth":
                  case "offsetHeight":
                  case "isContentEditable":
                  case "outerText":
                  case "outerHTML":
                    f.delete(b.toLowerCase()), console.error(
                      "Assignment to read-only property will result in a no-op: `%s`",
                      b
                    );
                    continue;
                  case "className":
                    f.delete("class"), d = Qa(
                      e,
                      "class",
                      T
                    ), ul(
                      "className",
                      d,
                      T,
                      o
                    );
                    continue;
                  default:
                    i.context === Ko && t !== "svg" && t !== "math" ? f.delete(b.toLowerCase()) : f.delete(b), d = Qa(
                      e,
                      b,
                      T
                    ), ul(
                      b,
                      d,
                      T,
                      o
                    );
                }
            }
          }
      } else
        for (T in a)
          if (a.hasOwnProperty(T) && (b = a[T], b != null)) {
            if (eu.hasOwnProperty(T))
              typeof b != "function" && Wn(T, b);
            else if (a.suppressHydrationWarning !== !0)
              switch (T) {
                case "children":
                  typeof b != "string" && typeof b != "number" || ul(
                    "children",
                    e.textContent,
                    b,
                    o
                  );
                  continue;
                case "suppressContentEditableWarning":
                case "suppressHydrationWarning":
                case "value":
                case "checked":
                case "selected":
                case "defaultValue":
                case "defaultChecked":
                case "innerHTML":
                case "ref":
                  continue;
                case "dangerouslySetInnerHTML":
                  d = e.innerHTML, b = b ? b.__html : void 0, b != null && (b = Sh(e, b), d !== b && (o[T] = { __html: d }));
                  continue;
                case "className":
                  wa(
                    e,
                    T,
                    "class",
                    b,
                    f,
                    o
                  );
                  continue;
                case "tabIndex":
                  wa(
                    e,
                    T,
                    "tabindex",
                    b,
                    f,
                    o
                  );
                  continue;
                case "style":
                  f.delete(T), Pm(e, b, o);
                  continue;
                case "multiple":
                  f.delete(T), ul(
                    T,
                    e.multiple,
                    b,
                    o
                  );
                  continue;
                case "muted":
                  f.delete(T), ul(
                    T,
                    e.muted,
                    b,
                    o
                  );
                  continue;
                case "autoFocus":
                  f.delete("autofocus"), ul(
                    T,
                    e.autofocus,
                    b,
                    o
                  );
                  continue;
                case "data":
                  if (t !== "object") {
                    f.delete(T), d = e.getAttribute("data"), ul(
                      T,
                      d,
                      b,
                      o
                    );
                    continue;
                  }
                case "src":
                case "href":
                  if (!(b !== "" || t === "a" && T === "href" || t === "object" && T === "data")) {
                    console.error(
                      T === "src" ? 'An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.' : 'An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.',
                      T,
                      T
                    );
                    continue;
                  }
                  Nt(
                    e,
                    T,
                    T,
                    b,
                    f,
                    o
                  );
                  continue;
                case "action":
                case "formAction":
                  if (d = e.getAttribute(T), typeof b == "function") {
                    f.delete(T.toLowerCase()), T === "formAction" ? (f.delete("name"), f.delete("formenctype"), f.delete("formmethod"), f.delete("formtarget")) : (f.delete("enctype"), f.delete("method"), f.delete("target"));
                    continue;
                  } else if (d === qE) {
                    f.delete(T.toLowerCase()), ul(
                      T,
                      "function",
                      b,
                      o
                    );
                    continue;
                  }
                  Nt(
                    e,
                    T,
                    T.toLowerCase(),
                    b,
                    f,
                    o
                  );
                  continue;
                case "xlinkHref":
                  Nt(
                    e,
                    T,
                    "xlink:href",
                    b,
                    f,
                    o
                  );
                  continue;
                case "contentEditable":
                  tp(
                    e,
                    T,
                    "contenteditable",
                    b,
                    f,
                    o
                  );
                  continue;
                case "spellCheck":
                  tp(
                    e,
                    T,
                    "spellcheck",
                    b,
                    f,
                    o
                  );
                  continue;
                case "draggable":
                case "autoReverse":
                case "externalResourcesRequired":
                case "focusable":
                case "preserveAlpha":
                  tp(
                    e,
                    T,
                    T,
                    b,
                    f,
                    o
                  );
                  continue;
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
                  ep(
                    e,
                    T,
                    T.toLowerCase(),
                    b,
                    f,
                    o
                  );
                  continue;
                case "capture":
                case "download":
                  e: {
                    h = e;
                    var q = d = T, Z = o;
                    if (f.delete(q), h = h.getAttribute(q), h === null)
                      switch (typeof b) {
                        case "undefined":
                        case "function":
                        case "symbol":
                          break e;
                        default:
                          if (b === !1) break e;
                      }
                    else if (b != null)
                      switch (typeof b) {
                        case "function":
                        case "symbol":
                          break;
                        case "boolean":
                          if (b === !0 && h === "") break e;
                          break;
                        default:
                          if (ae(b, d), h === "" + b)
                            break e;
                      }
                    ul(
                      d,
                      h,
                      b,
                      Z
                    );
                  }
                  continue;
                case "cols":
                case "rows":
                case "size":
                case "span":
                  e: {
                    if (h = e, q = d = T, Z = o, f.delete(q), h = h.getAttribute(q), h === null)
                      switch (typeof b) {
                        case "undefined":
                        case "function":
                        case "symbol":
                        case "boolean":
                          break e;
                        default:
                          if (isNaN(b) || 1 > b) break e;
                      }
                    else if (b != null)
                      switch (typeof b) {
                        case "function":
                        case "symbol":
                        case "boolean":
                          break;
                        default:
                          if (!(isNaN(b) || 1 > b) && (ae(b, d), h === "" + b))
                            break e;
                      }
                    ul(
                      d,
                      h,
                      b,
                      Z
                    );
                  }
                  continue;
                case "rowSpan":
                  Eg(
                    e,
                    T,
                    "rowspan",
                    b,
                    f,
                    o
                  );
                  continue;
                case "start":
                  Eg(
                    e,
                    T,
                    T,
                    b,
                    f,
                    o
                  );
                  continue;
                case "xHeight":
                  wa(
                    e,
                    T,
                    "x-height",
                    b,
                    f,
                    o
                  );
                  continue;
                case "xlinkActuate":
                  wa(
                    e,
                    T,
                    "xlink:actuate",
                    b,
                    f,
                    o
                  );
                  continue;
                case "xlinkArcrole":
                  wa(
                    e,
                    T,
                    "xlink:arcrole",
                    b,
                    f,
                    o
                  );
                  continue;
                case "xlinkRole":
                  wa(
                    e,
                    T,
                    "xlink:role",
                    b,
                    f,
                    o
                  );
                  continue;
                case "xlinkShow":
                  wa(
                    e,
                    T,
                    "xlink:show",
                    b,
                    f,
                    o
                  );
                  continue;
                case "xlinkTitle":
                  wa(
                    e,
                    T,
                    "xlink:title",
                    b,
                    f,
                    o
                  );
                  continue;
                case "xlinkType":
                  wa(
                    e,
                    T,
                    "xlink:type",
                    b,
                    f,
                    o
                  );
                  continue;
                case "xmlBase":
                  wa(
                    e,
                    T,
                    "xml:base",
                    b,
                    f,
                    o
                  );
                  continue;
                case "xmlLang":
                  wa(
                    e,
                    T,
                    "xml:lang",
                    b,
                    f,
                    o
                  );
                  continue;
                case "xmlSpace":
                  wa(
                    e,
                    T,
                    "xml:space",
                    b,
                    f,
                    o
                  );
                  continue;
                case "inert":
                  b !== "" || gv[T] || (gv[T] = !0, console.error(
                    "Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.",
                    T
                  )), ep(
                    e,
                    T,
                    T,
                    b,
                    f,
                    o
                  );
                  continue;
                default:
                  if (!(2 < T.length) || T[0] !== "o" && T[0] !== "O" || T[1] !== "n" && T[1] !== "N") {
                    h = fd(T), d = !1, i.context === Ko && t !== "svg" && t !== "math" ? f.delete(h.toLowerCase()) : (q = T.toLowerCase(), q = qo.hasOwnProperty(
                      q
                    ) && qo[q] || null, q !== null && q !== T && (d = !0, f.delete(q)), f.delete(h));
                    e: if (q = e, Z = h, h = b, Ll(Z))
                      if (q.hasAttribute(Z))
                        q = q.getAttribute(
                          Z
                        ), ae(
                          h,
                          Z
                        ), h = q === "" + h ? h : q;
                      else {
                        switch (typeof h) {
                          case "function":
                          case "symbol":
                            break e;
                          case "boolean":
                            if (q = Z.toLowerCase().slice(0, 5), q !== "data-" && q !== "aria-")
                              break e;
                        }
                        h = h === void 0 ? void 0 : null;
                      }
                    else h = void 0;
                    d || ul(
                      T,
                      h,
                      b,
                      o
                    );
                  }
              }
          }
      return 0 < f.size && a.suppressHydrationWarning !== !0 && Dc(e, f, o), Object.keys(o).length === 0 ? null : o;
    }
    function ct(e, t) {
      switch (e.length) {
        case 0:
          return "";
        case 1:
          return e[0];
        case 2:
          return e[0] + " " + t + " " + e[1];
        default:
          return e.slice(0, -1).join(", ") + ", " + t + " " + e[e.length - 1];
      }
    }
    function ot(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Bt(e) {
      switch (e) {
        case If:
          return Ty;
        case Ur:
          return Sv;
        default:
          return Ko;
      }
    }
    function en(e, t) {
      if (e === Ko)
        switch (t) {
          case "svg":
            return Ty;
          case "math":
            return Sv;
          default:
            return Ko;
        }
      return e === Ty && t === "foreignObject" ? Ko : e;
    }
    function ei(e, t) {
      return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    function Uf() {
      var e = window.event;
      return e && e.type === "popstate" ? e === mb ? !1 : (mb = e, !0) : (mb = null, !1);
    }
    function lp(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function Xi(e, t, a) {
      switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && e.focus();
          break;
        case "img":
          a.src ? e.src = a.src : a.srcSet && (e.srcset = a.srcSet);
      }
    }
    function Sl(e, t, a, i) {
      Tg(e, t, a, i), e[nn] = i;
    }
    function Vi(e) {
      $c(e, "");
    }
    function Mo(e, t, a) {
      e.nodeValue = a;
    }
    function ti(e) {
      return e === "head";
    }
    function Fn(e, t) {
      e.removeChild(t);
    }
    function Cf(e, t) {
      (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).removeChild(t);
    }
    function Hf(e, t) {
      var a = t, i = 0, o = 0;
      do {
        var f = a.nextSibling;
        if (e.removeChild(a), f && f.nodeType === 8)
          if (a = f.data, a === bv) {
            if (0 < i && 8 > i) {
              a = i;
              var d = e.ownerDocument;
              if (a & GE && qf(d.documentElement), a & XE && qf(d.body), a & VE)
                for (a = d.head, qf(a), d = a.firstChild; d; ) {
                  var h = d.nextSibling, b = d.nodeName;
                  d[kf] || b === "SCRIPT" || b === "STYLE" || b === "LINK" && d.rel.toLowerCase() === "stylesheet" || a.removeChild(d), d = h;
                }
            }
            if (o === 0) {
              e.removeChild(f), Co(t);
              return;
            }
            o--;
          } else
            a === vv || a === Jo || a === d0 ? o++ : i = a.charCodeAt(0) - 48;
        else i = 0;
        a = f;
      } while (a);
      Co(t);
    }
    function tn(e) {
      e = e.style, typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
    }
    function ap(e) {
      e.nodeValue = "";
    }
    function np(e, t) {
      t = t[LE], t = t != null && t.hasOwnProperty("display") ? t.display : null, e.style.display = t == null || typeof t == "boolean" ? "" : ("" + t).trim();
    }
    function Th(e, t) {
      e.nodeValue = t;
    }
    function Nf(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var a = t;
        switch (t = t.nextSibling, a.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Nf(a), uu(a);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (a.rel.toLowerCase() === "stylesheet") continue;
        }
        e.removeChild(a);
      }
    }
    function zc(e, t, a, i) {
      for (; e.nodeType === 1; ) {
        var o = a;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden"))
            break;
        } else if (i) {
          if (!e[kf])
            switch (t) {
              case "meta":
                if (!e.hasAttribute("itemprop")) break;
                return e;
              case "link":
                if (f = e.getAttribute("rel"), f === "stylesheet" && e.hasAttribute("data-precedence"))
                  break;
                if (f !== o.rel || e.getAttribute("href") !== (o.href == null || o.href === "" ? null : o.href) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin) || e.getAttribute("title") !== (o.title == null ? null : o.title))
                  break;
                return e;
              case "style":
                if (e.hasAttribute("data-precedence")) break;
                return e;
              case "script":
                if (f = e.getAttribute("src"), (f !== (o.src == null ? null : o.src) || e.getAttribute("type") !== (o.type == null ? null : o.type) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin)) && f && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                  break;
                return e;
              default:
                return e;
            }
        } else if (t === "input" && e.type === "hidden") {
          ae(o.name, "name");
          var f = o.name == null ? null : "" + o.name;
          if (o.type === "hidden" && e.getAttribute("name") === f)
            return e;
        } else return e;
        if (e = ra(e.nextSibling), e === null) break;
      }
      return null;
    }
    function sa(e, t, a) {
      if (t === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ra(e.nextSibling), e === null)) return null;
      return e;
    }
    function li(e) {
      return e.data === d0 || e.data === Jo && e.ownerDocument.readyState === AT;
    }
    function Bf(e, t) {
      var a = e.ownerDocument;
      if (e.data !== Jo || a.readyState === AT)
        t();
      else {
        var i = function() {
          t(), a.removeEventListener("DOMContentLoaded", i);
        };
        a.addEventListener("DOMContentLoaded", i), e._reactRetry = i;
      }
    }
    function ra(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (t = e.data, t === vv || t === d0 || t === Jo || t === db || t === ET)
            break;
          if (t === bv) return null;
        }
      }
      return e;
    }
    function Eh(e) {
      if (e.nodeType === 1) {
        for (var t = e.nodeName.toLowerCase(), a = {}, i = e.attributes, o = 0; o < i.length; o++) {
          var f = i[o];
          a[Im(f.name)] = f.name.toLowerCase() === "style" ? Oo(e) : f.value;
        }
        return { type: t, props: a };
      }
      return e.nodeType === 8 ? { type: "Suspense", props: {} } : e.nodeValue;
    }
    function Ah(e, t, a) {
      return a === null || a[wE] !== !0 ? (e.nodeValue === t ? e = null : (t = fa(t), e = fa(e.nodeValue) === t ? null : e.nodeValue), e) : null;
    }
    function up(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (a === bv) {
            if (t === 0)
              return ra(e.nextSibling);
            t--;
          } else
            a !== vv && a !== d0 && a !== Jo || t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function Yf(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (a === vv || a === d0 || a === Jo) {
            if (t === 0) return e;
            t--;
          } else a === bv && t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function ip(e) {
      Co(e);
    }
    function Tn(e) {
      Co(e);
    }
    function cp(e, t, a, i, o) {
      switch (o && od(e, i.ancestorInfo), t = ot(a), e) {
        case "html":
          if (e = t.documentElement, !e)
            throw Error(
              "React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page."
            );
          return e;
        case "head":
          if (e = t.head, !e)
            throw Error(
              "React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page."
            );
          return e;
        case "body":
          if (e = t.body, !e)
            throw Error(
              "React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page."
            );
          return e;
        default:
          throw Error(
            "resolveSingletonInstance was called with an element type that is not supported. This is a bug in React."
          );
      }
    }
    function En(e, t, a, i) {
      if (!a[Bc] && _l(a)) {
        var o = a.tagName.toLowerCase();
        console.error(
          "You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.",
          o,
          o,
          o
        );
      }
      switch (e) {
        case "html":
        case "head":
        case "body":
          break;
        default:
          console.error(
            "acquireSingletonInstance was called with an element type that is not supported. This is a bug in React."
          );
      }
      for (o = a.attributes; o.length; )
        a.removeAttributeNode(o[0]);
      bl(a, e, t), a[za] = i, a[nn] = t;
    }
    function qf(e) {
      for (var t = e.attributes; t.length; )
        e.removeAttributeNode(t[0]);
      uu(e);
    }
    function sr(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Ag(e, t, a) {
      var i = Ey;
      if (i && typeof t == "string" && t) {
        var o = Ct(t);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof a == "string" && (o += '[crossorigin="' + a + '"]'), xT.has(o) || (xT.add(o), e = { rel: e, crossOrigin: a, href: t }, i.querySelector(o) === null && (t = i.createElement("link"), bl(t, "link", e), $t(t), i.head.appendChild(t)));
      }
    }
    function Li(e, t, a, i) {
      var o = (o = ni.current) ? sr(o) : null;
      if (!o)
        throw Error(
          '"resourceRoot" was expected to exist. This is a bug in React.'
        );
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof a.precedence == "string" && typeof a.href == "string" ? (a = Oc(a.href), t = Vl(o).hoistableStyles, i = t.get(a), i || (i = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, i)), i) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
            e = Oc(a.href);
            var f = Vl(o).hoistableStyles, d = f.get(e);
            if (!d && (o = o.ownerDocument || o, d = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: { loading: $r, preload: null }
            }, f.set(e, d), (f = o.querySelector(
              ai(e)
            )) && !f._p && (d.instance = f, d.state.loading = h0 | gi), !vi.has(e))) {
              var h = {
                rel: "preload",
                as: "style",
                href: a.href,
                crossOrigin: a.crossOrigin,
                integrity: a.integrity,
                media: a.media,
                hrefLang: a.hrefLang,
                referrerPolicy: a.referrerPolicy
              };
              vi.set(e, h), f || Rg(
                o,
                e,
                h,
                d.state
              );
            }
            if (t && i === null)
              throw a = `

  - ` + xo(t) + `
  + ` + xo(a), Error(
                "Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + a
              );
            return d;
          }
          if (t && i !== null)
            throw a = `

  - ` + xo(t) + `
  + ` + xo(a), Error(
              "Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + a
            );
          return null;
        case "script":
          return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = _o(a), t = Vl(o).hoistableScripts, i = t.get(a), i || (i = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, i)), i) : { type: "void", instance: null, count: 0, state: null };
        default:
          throw Error(
            'getResource encountered a type it did not expect: "' + e + '". this is a bug in React.'
          );
      }
    }
    function xo(e) {
      var t = 0, a = "<link";
      return typeof e.rel == "string" ? (t++, a += ' rel="' + e.rel + '"') : Zi.call(e, "rel") && (t++, a += ' rel="' + (e.rel === null ? "null" : "invalid type " + typeof e.rel) + '"'), typeof e.href == "string" ? (t++, a += ' href="' + e.href + '"') : Zi.call(e, "href") && (t++, a += ' href="' + (e.href === null ? "null" : "invalid type " + typeof e.href) + '"'), typeof e.precedence == "string" ? (t++, a += ' precedence="' + e.precedence + '"') : Zi.call(e, "precedence") && (t++, a += " precedence={" + (e.precedence === null ? "null" : "invalid type " + typeof e.precedence) + "}"), Object.getOwnPropertyNames(e).length > t && (a += " ..."), a + " />";
    }
    function Oc(e) {
      return 'href="' + Ct(e) + '"';
    }
    function ai(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function op(e) {
      return Ie({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function Rg(e, t, a, i) {
      e.querySelector(
        'link[rel="preload"][as="style"][' + t + "]"
      ) ? i.loading = h0 : (t = e.createElement("link"), i.preload = t, t.addEventListener("load", function() {
        return i.loading |= h0;
      }), t.addEventListener("error", function() {
        return i.loading |= OT;
      }), bl(t, "link", a), $t(t), e.head.appendChild(t));
    }
    function _o(e) {
      return '[src="' + Ct(e) + '"]';
    }
    function Uo(e) {
      return "script[async]" + e;
    }
    function Rh(e, t, a) {
      if (t.count++, t.instance === null)
        switch (t.type) {
          case "style":
            var i = e.querySelector(
              'style[data-href~="' + Ct(a.href) + '"]'
            );
            if (i)
              return t.instance = i, $t(i), i;
            var o = Ie({}, a, {
              "data-href": a.href,
              "data-precedence": a.precedence,
              href: null,
              precedence: null
            });
            return i = (e.ownerDocument || e).createElement("style"), $t(i), bl(i, "style", o), Dh(i, a.precedence, e), t.instance = i;
          case "stylesheet":
            o = Oc(a.href);
            var f = e.querySelector(
              ai(o)
            );
            if (f)
              return t.state.loading |= gi, t.instance = f, $t(f), f;
            i = op(a), (o = vi.get(o)) && fp(i, o), f = (e.ownerDocument || e).createElement("link"), $t(f);
            var d = f;
            return d._p = new Promise(function(h, b) {
              d.onload = h, d.onerror = b;
            }), bl(f, "link", i), t.state.loading |= gi, Dh(f, a.precedence, e), t.instance = f;
          case "script":
            return f = _o(a.src), (o = e.querySelector(
              Uo(f)
            )) ? (t.instance = o, $t(o), o) : (i = a, (o = vi.get(f)) && (i = Ie({}, a), sp(i, o)), e = e.ownerDocument || e, o = e.createElement("script"), $t(o), bl(o, "link", i), e.head.appendChild(o), t.instance = o);
          case "void":
            return null;
          default:
            throw Error(
              'acquireResource encountered a resource type it did not expect: "' + t.type + '". this is a bug in React.'
            );
        }
      else
        t.type === "stylesheet" && (t.state.loading & gi) === $r && (i = t.instance, t.state.loading |= gi, Dh(i, a.precedence, e));
      return t.instance;
    }
    function Dh(e, t, a) {
      for (var i = a.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ), o = i.length ? i[i.length - 1] : null, f = o, d = 0; d < i.length; d++) {
        var h = i[d];
        if (h.dataset.precedence === t) f = h;
        else if (f !== o) break;
      }
      f ? f.parentNode.insertBefore(e, f.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
    }
    function fp(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
    }
    function sp(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
    }
    function rp(e, t, a) {
      if (Tv === null) {
        var i = /* @__PURE__ */ new Map(), o = Tv = /* @__PURE__ */ new Map();
        o.set(a, i);
      } else
        o = Tv, i = o.get(a), i || (i = /* @__PURE__ */ new Map(), o.set(a, i));
      if (i.has(e)) return i;
      for (i.set(e, null), a = a.getElementsByTagName(e), o = 0; o < a.length; o++) {
        var f = a[o];
        if (!(f[kf] || f[za] || e === "link" && f.getAttribute("rel") === "stylesheet") && f.namespaceURI !== If) {
          var d = f.getAttribute(t) || "";
          d = e + d;
          var h = i.get(d);
          h ? h.push(f) : i.set(d, [f]);
        }
      }
      return i;
    }
    function dp(e, t, a) {
      e = e.ownerDocument || e, e.head.insertBefore(
        a,
        t === "title" ? e.querySelector("head > title") : null
      );
    }
    function wf(e, t, a) {
      var i = !a.ancestorInfo.containerTagInScope;
      if (a.context === Ty || t.itemProp != null)
        return !i || t.itemProp == null || e !== "meta" && e !== "title" && e !== "style" && e !== "link" && e !== "script" || console.error(
          "Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.",
          e,
          e
        ), !1;
      switch (e) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") {
            i && console.error(
              'Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel="stylesheet" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence="default"` and `href="some unique resource identifier"`.'
            );
            break;
          }
          return !0;
        case "link":
          if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) {
            if (t.rel === "stylesheet" && typeof t.precedence == "string") {
              e = t.href;
              var o = t.onError, f = t.disabled;
              a = [], t.onLoad && a.push("`onLoad`"), o && a.push("`onError`"), f != null && a.push("`disabled`"), o = ct(a, "and"), o += a.length === 1 ? " prop" : " props", f = a.length === 1 ? "an " + o : "the " + o, a.length && console.error(
                'React encountered a <link rel="stylesheet" href="%s" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.',
                e,
                f,
                o
              );
            }
            i && (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" ? console.error(
              "Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag"
            ) : (t.onError || t.onLoad) && console.error(
              "Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."
            ));
            break;
          }
          switch (t.rel) {
            case "stylesheet":
              return e = t.precedence, t = t.disabled, typeof e != "string" && i && console.error(
                'Cannot render a <link rel="stylesheet" /> outside the main document without knowing its precedence. Consider adding precedence="default" or moving it into the root <head> tag.'
              ), typeof e == "string" && t == null;
            default:
              return !0;
          }
        case "script":
          if (e = t.async && typeof t.async != "function" && typeof t.async != "symbol", !e || t.onLoad || t.onError || !t.src || typeof t.src != "string") {
            i && (e ? t.onLoad || t.onError ? console.error(
              "Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."
            ) : console.error(
              "Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>."
            ) : console.error(
              'Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async="" or moving it into the root <head> tag.'
            ));
            break;
          }
          return !0;
        case "noscript":
        case "template":
          i && console.error(
            "Cannot render <%s> outside the main document. Try moving it into the root <head> tag.",
            e
          );
      }
      return !1;
    }
    function rr(e) {
      return !(e.type === "stylesheet" && (e.state.loading & MT) === $r);
    }
    function Dg() {
    }
    function zg(e, t, a) {
      if (y0 === null)
        throw Error(
          "Internal React Error: suspendedState null when it was expected to exists. Please report this as a React bug."
        );
      var i = y0;
      if (t.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (t.state.loading & gi) === $r) {
        if (t.instance === null) {
          var o = Oc(a.href), f = e.querySelector(
            ai(o)
          );
          if (f) {
            e = f._p, e !== null && typeof e == "object" && typeof e.then == "function" && (i.count++, i = dr.bind(i), e.then(i, i)), t.state.loading |= gi, t.instance = f, $t(f);
            return;
          }
          f = e.ownerDocument || e, a = op(a), (o = vi.get(o)) && fp(a, o), f = f.createElement("link"), $t(f);
          var d = f;
          d._p = new Promise(function(h, b) {
            d.onload = h, d.onerror = b;
          }), bl(f, "link", a), t.instance = f;
        }
        i.stylesheets === null && (i.stylesheets = /* @__PURE__ */ new Map()), i.stylesheets.set(t, e), (e = t.state.preload) && (t.state.loading & MT) === $r && (i.count++, t = dr.bind(i), e.addEventListener("load", t), e.addEventListener("error", t));
      }
    }
    function Og() {
      if (y0 === null)
        throw Error(
          "Internal React Error: suspendedState null when it was expected to exists. Please report this as a React bug."
        );
      var e = y0;
      return e.stylesheets && e.count === 0 && zh(e, e.stylesheets), 0 < e.count ? function(t) {
        var a = setTimeout(function() {
          if (e.stylesheets && zh(e, e.stylesheets), e.unsuspend) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        }, 6e4);
        return e.unsuspend = t, function() {
          e.unsuspend = null, clearTimeout(a);
        };
      } : null;
    }
    function dr() {
      if (this.count--, this.count === 0) {
        if (this.stylesheets)
          zh(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    function zh(e, t) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, Ev = /* @__PURE__ */ new Map(), t.forEach(Mg, e), Ev = null, dr.call(e));
    }
    function Mg(e, t) {
      if (!(t.state.loading & gi)) {
        var a = Ev.get(e);
        if (a) var i = a.get(gb);
        else {
          a = /* @__PURE__ */ new Map(), Ev.set(e, a);
          for (var o = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ), f = 0; f < o.length; f++) {
            var d = o[f];
            (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (a.set(d.dataset.precedence, d), i = d);
          }
          i && a.set(gb, i);
        }
        o = t.instance, d = o.getAttribute("data-precedence"), f = a.get(d) || i, f === i && a.set(gb, o), a.set(d, o), this.count++, i = dr.bind(this), o.addEventListener("load", i), o.addEventListener("error", i), f ? f.parentNode.insertBefore(o, f.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), t.state.loading |= gi;
      }
    }
    function Oh(e, t, a, i, o, f, d, h) {
      for (this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = kr, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = rn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = rn(0), this.hiddenUpdates = rn(null), this.identifierPrefix = i, this.onUncaughtError = o, this.onCaughtError = f, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = h, this.incompleteTransitions = /* @__PURE__ */ new Map(), this.passiveEffectDuration = this.effectDuration = -0, this.memoizedUpdaters = /* @__PURE__ */ new Set(), e = this.pendingUpdatersLaneMap = [], t = 0; 31 > t; t++) e.push(/* @__PURE__ */ new Set());
      this._debugRootType = a ? "hydrateRoot()" : "createRoot()";
    }
    function hp(e, t, a, i, o, f, d, h, b, T, q, Z) {
      return e = new Oh(
        e,
        t,
        a,
        d,
        h,
        b,
        T,
        Z
      ), t = yE, f === !0 && (t |= cn | Wi), El && (t |= Xa), f = P(3, null, null, t), e.current = f, f.stateNode = e, t = _s(), uo(t), e.pooledCache = t, uo(t), f.memoizedState = {
        element: i,
        isDehydrated: a,
        cache: t
      }, Ka(f), e;
    }
    function yp(e) {
      return e ? (e = Pf, e) : Pf;
    }
    function qt(e, t, a, i, o, f) {
      if (da && typeof da.onScheduleFiberRoot == "function")
        try {
          da.onScheduleFiberRoot(Hc, i, a);
        } catch (d) {
          an || (an = !0, console.error(
            "React instrumentation encountered an error: %s",
            d
          ));
        }
      re !== null && typeof re.markRenderScheduled == "function" && re.markRenderScheduled(t), o = yp(o), i.context === null ? i.context = o : i.pendingContext = o, un && Rn !== null && !HT && (HT = !0, console.error(
        `Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.

Check the render method of %s.`,
        he(Rn) || "Unknown"
      )), i = Yu(t), i.payload = { element: a }, f = f === void 0 ? null : f, f !== null && (typeof f != "function" && console.error(
        "Expected the last optional `callback` argument to be a function. Instead received: %s.",
        f
      ), i.callback = f), a = ru(e, i, t), a !== null && (gl(a, e, t), dc(a, e, t));
    }
    function Mh(e, t) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var a = e.retryLane;
        e.retryLane = a !== 0 && a < t ? a : t;
      }
    }
    function mp(e, t) {
      Mh(e, t), (e = e.alternate) && Mh(e, t);
    }
    function pp(e) {
      if (e.tag === 13) {
        var t = Ja(e, 67108864);
        t !== null && gl(t, e, 67108864), mp(e, 67108864);
      }
    }
    function r1() {
      return Rn;
    }
    function d1() {
      for (var e = /* @__PURE__ */ new Map(), t = 1, a = 0; 31 > a; a++) {
        var i = ba(t);
        e.set(t, i), t *= 2;
      }
      return e;
    }
    function h1(e, t, a, i) {
      var o = L.T;
      L.T = null;
      var f = qe.p;
      try {
        qe.p = ha, Mc(e, t, a, i);
      } finally {
        qe.p = f, L.T = o;
      }
    }
    function xh(e, t, a, i) {
      var o = L.T;
      L.T = null;
      var f = qe.p;
      try {
        qe.p = Su, Mc(e, t, a, i);
      } finally {
        qe.p = f, L.T = o;
      }
    }
    function Mc(e, t, a, i) {
      if (Rv) {
        var o = hr(i);
        if (o === null)
          Ya(
            e,
            t,
            i,
            Dv,
            a
          ), xc(e, i);
        else if (yr(
          o,
          e,
          t,
          a,
          i
        ))
          i.stopPropagation();
        else if (xc(e, i), t & 4 && -1 < JE.indexOf(e)) {
          for (; o !== null; ) {
            var f = _l(o);
            if (f !== null)
              switch (f.tag) {
                case 3:
                  if (f = f.stateNode, f.current.memoizedState.isDehydrated) {
                    var d = Rl(f.pendingLanes);
                    if (d !== 0) {
                      var h = f;
                      for (h.pendingLanes |= 2, h.entangledLanes |= 2; d; ) {
                        var b = 1 << 31 - Da(d);
                        h.entanglements[1] |= b, d &= ~b;
                      }
                      $n(f), (wt & (Mn | ec)) === Tu && (ov = ui() + rT, Do(0));
                    }
                  }
                  break;
                case 13:
                  h = Ja(f, 2), h !== null && gl(h, f, 2), Ao(), mp(f, 2);
              }
            if (f = hr(i), f === null && Ya(
              e,
              t,
              i,
              Dv,
              a
            ), f === o) break;
            o = f;
          }
          o !== null && i.stopPropagation();
        } else
          Ya(
            e,
            t,
            i,
            null,
            a
          );
      }
    }
    function hr(e) {
      return e = Fc(e), Gf(e);
    }
    function Gf(e) {
      if (Dv = null, e = Xl(e), e !== null) {
        var t = Ye(e);
        if (t === null) e = null;
        else {
          var a = t.tag;
          if (a === 13) {
            if (e = rt(t), e !== null) return e;
            e = null;
          } else if (a === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return Dv = e, null;
    }
    function _h(e) {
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
          return ha;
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
          return Su;
        case "message":
          switch (Cc()) {
            case Bh:
              return ha;
            case Ar:
              return Su;
            case Zf:
            case v1:
              return Ki;
            case Rr:
              return Gh;
            default:
              return Ki;
          }
        default:
          return Ki;
      }
    }
    function xc(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          fs = null;
          break;
        case "dragenter":
        case "dragleave":
          ss = null;
          break;
        case "mouseover":
        case "mouseout":
          rs = null;
          break;
        case "pointerover":
        case "pointerout":
          p0.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          g0.delete(t.pointerId);
      }
    }
    function ln(e, t, a, i, o, f) {
      return e === null || e.nativeEvent !== f ? (e = {
        blockedOn: t,
        domEventName: a,
        eventSystemFlags: i,
        nativeEvent: f,
        targetContainers: [o]
      }, t !== null && (t = _l(t), t !== null && pp(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
    }
    function yr(e, t, a, i, o) {
      switch (t) {
        case "focusin":
          return fs = ln(
            fs,
            e,
            t,
            a,
            i,
            o
          ), !0;
        case "dragenter":
          return ss = ln(
            ss,
            e,
            t,
            a,
            i,
            o
          ), !0;
        case "mouseover":
          return rs = ln(
            rs,
            e,
            t,
            a,
            i,
            o
          ), !0;
        case "pointerover":
          var f = o.pointerId;
          return p0.set(
            f,
            ln(
              p0.get(f) || null,
              e,
              t,
              a,
              i,
              o
            )
          ), !0;
        case "gotpointercapture":
          return f = o.pointerId, g0.set(
            f,
            ln(
              g0.get(f) || null,
              e,
              t,
              a,
              i,
              o
            )
          ), !0;
      }
      return !1;
    }
    function xg(e) {
      var t = Xl(e.target);
      if (t !== null) {
        var a = Ye(t);
        if (a !== null) {
          if (t = a.tag, t === 13) {
            if (t = rt(a), t !== null) {
              e.blockedOn = t, hl(e.priority, function() {
                if (a.tag === 13) {
                  var i = Pa(a);
                  i = it(i);
                  var o = Ja(
                    a,
                    i
                  );
                  o !== null && gl(o, a, i), mp(a, i);
                }
              });
              return;
            }
          } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
            e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function mr(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var a = hr(e.nativeEvent);
        if (a === null) {
          a = e.nativeEvent;
          var i = new a.constructor(
            a.type,
            a
          ), o = i;
          s !== null && console.error(
            "Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."
          ), s = o, a.target.dispatchEvent(i), s === null && console.error(
            "Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."
          ), s = null;
        } else
          return t = _l(a), t !== null && pp(t), e.blockedOn = a, !1;
        t.shift();
      }
      return !0;
    }
    function gp(e, t, a) {
      mr(e) && a.delete(t);
    }
    function _g() {
      vb = !1, fs !== null && mr(fs) && (fs = null), ss !== null && mr(ss) && (ss = null), rs !== null && mr(rs) && (rs = null), p0.forEach(gp), g0.forEach(gp);
    }
    function pr(e, t) {
      e.blockedOn === t && (e.blockedOn = null, vb || (vb = !0, Tl.unstable_scheduleCallback(
        Tl.unstable_NormalPriority,
        _g
      )));
    }
    function Ug(e) {
      zv !== e && (zv = e, Tl.unstable_scheduleCallback(
        Tl.unstable_NormalPriority,
        function() {
          zv === e && (zv = null);
          for (var t = 0; t < e.length; t += 3) {
            var a = e[t], i = e[t + 1], o = e[t + 2];
            if (typeof i != "function") {
              if (Gf(i || a) === null)
                continue;
              break;
            }
            var f = _l(a);
            f !== null && (e.splice(t, 3), t -= 3, a = {
              pending: !0,
              data: o,
              method: a.method,
              action: i
            }, Object.freeze(a), ro(
              f,
              a,
              i,
              o
            ));
          }
        }
      ));
    }
    function Co(e) {
      function t(b) {
        return pr(b, e);
      }
      fs !== null && pr(fs, e), ss !== null && pr(ss, e), rs !== null && pr(rs, e), p0.forEach(t), g0.forEach(t);
      for (var a = 0; a < ds.length; a++) {
        var i = ds[a];
        i.blockedOn === e && (i.blockedOn = null);
      }
      for (; 0 < ds.length && (a = ds[0], a.blockedOn === null); )
        xg(a), a.blockedOn === null && ds.shift();
      if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
        for (i = 0; i < a.length; i += 3) {
          var o = a[i], f = a[i + 1], d = o[nn] || null;
          if (typeof f == "function")
            d || Ug(a);
          else if (d) {
            var h = null;
            if (f && f.hasAttribute("formAction")) {
              if (o = f, d = f[nn] || null)
                h = d.formAction;
              else if (Gf(o) !== null) continue;
            } else h = d.action;
            typeof h == "function" ? a[i + 1] = h : (a.splice(i, 3), i -= 3), Ug(a);
          }
        }
    }
    function Uh(e) {
      this._internalRoot = e;
    }
    function gr(e) {
      this._internalRoot = e;
    }
    function Cg(e) {
      e[Bc] && (e._reactRootContainer ? console.error(
        "You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported."
      ) : console.error(
        "You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."
      ));
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var Tl = v2(), vr = e1, y1 = g2, Ie = Object.assign, br = Symbol.for("react.element"), _c = Symbol.for("react.transitional.element"), Ho = Symbol.for("react.portal"), Je = Symbol.for("react.fragment"), Xf = Symbol.for("react.strict_mode"), Vf = Symbol.for("react.profiler"), vp = Symbol.for("react.provider"), Ch = Symbol.for("react.consumer"), In = Symbol.for("react.context"), ji = Symbol.for("react.forward_ref"), Lf = Symbol.for("react.suspense"), Uc = Symbol.for("react.suspense_list"), Sr = Symbol.for("react.memo"), An = Symbol.for("react.lazy"), bp = Symbol.for("react.activity"), Hg = Symbol.for("react.memo_cache_sentinel"), Sp = Symbol.iterator, Hh = Symbol.for("react.client.reference"), Le = Array.isArray, L = vr.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, qe = y1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, m1 = Object.freeze({
      pending: !1,
      data: null,
      method: null,
      action: null
    }), Tr = [], Er = [], Pn = -1, Qi = fe(null), jf = fe(null), ni = fe(null), Qf = fe(null), Zi = Object.prototype.hasOwnProperty, Nh = Tl.unstable_scheduleCallback, p1 = Tl.unstable_cancelCallback, Ng = Tl.unstable_shouldYield, g1 = Tl.unstable_requestPaint, ui = Tl.unstable_now, Cc = Tl.unstable_getCurrentPriorityLevel, Bh = Tl.unstable_ImmediatePriority, Ar = Tl.unstable_UserBlockingPriority, Zf = Tl.unstable_NormalPriority, v1 = Tl.unstable_LowPriority, Rr = Tl.unstable_IdlePriority, b1 = Tl.log, bu = Tl.unstable_setDisableYieldValue, Hc = null, da = null, re = null, an = !1, El = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u", Da = Math.clz32 ? Math.clz32 : It, Yh = Math.log, Ji = Math.LN2, qh = 256, wh = 4194304, ha = 2, Su = 8, Ki = 32, Gh = 268435456, Nc = Math.random().toString(36).slice(2), za = "__reactFiber$" + Nc, nn = "__reactProps$" + Nc, Bc = "__reactContainer$" + Nc, Tp = "__reactEvents$" + Nc, Bg = "__reactListeners$" + Nc, Jf = "__reactHandles$" + Nc, Kf = "__reactResources$" + Nc, kf = "__reactMarker$" + Nc, Yg = /* @__PURE__ */ new Set(), eu = {}, No = {}, qg = {
      button: !0,
      checkbox: !0,
      image: !0,
      hidden: !0,
      radio: !0,
      reset: !0,
      submit: !0
    }, Xh = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), Vh = {}, Lh = {}, Yc = 0, Ep, Ap, wg, Rp, $f, Gg, Xg;
    Mu.__reactDisabledLog = !0;
    var Dp, Dr, Wf = !1, zr = new (typeof WeakMap == "function" ? WeakMap : Map)(), Rn = null, un = !1, S1 = /[\n"\\]/g, zp = !1, Op = !1, Mp = !1, xp = !1, jh = !1, _p = !1, Or = ["value", "defaultValue"], Vg = !1, Lg = /["'&<>\n\t]|^\s|\s$/, Up = "address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp".split(
      " "
    ), Qh = "applet caption html table td th marquee object template foreignObject desc title".split(
      " "
    ), Zh = Qh.concat(["button"]), Cp = "dd dt li option optgroup p rp rt".split(" "), Hp = {
      current: null,
      formTag: null,
      aTagInScope: null,
      buttonTagInScope: null,
      nobrTagInScope: null,
      pTagInButtonScope: null,
      listItemTagAutoclosing: null,
      dlItemTagAutoclosing: null,
      containerTagInScope: null,
      implicitRootScope: !1
    }, Ff = {}, ii = {
      animation: "animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction".split(
        " "
      ),
      background: "backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize".split(
        " "
      ),
      backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
      border: "borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth".split(
        " "
      ),
      borderBlockEnd: [
        "borderBlockEndColor",
        "borderBlockEndStyle",
        "borderBlockEndWidth"
      ],
      borderBlockStart: [
        "borderBlockStartColor",
        "borderBlockStartStyle",
        "borderBlockStartWidth"
      ],
      borderBottom: [
        "borderBottomColor",
        "borderBottomStyle",
        "borderBottomWidth"
      ],
      borderColor: [
        "borderBottomColor",
        "borderLeftColor",
        "borderRightColor",
        "borderTopColor"
      ],
      borderImage: [
        "borderImageOutset",
        "borderImageRepeat",
        "borderImageSlice",
        "borderImageSource",
        "borderImageWidth"
      ],
      borderInlineEnd: [
        "borderInlineEndColor",
        "borderInlineEndStyle",
        "borderInlineEndWidth"
      ],
      borderInlineStart: [
        "borderInlineStartColor",
        "borderInlineStartStyle",
        "borderInlineStartWidth"
      ],
      borderLeft: ["borderLeftColor", "borderLeftStyle", "borderLeftWidth"],
      borderRadius: [
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
        "borderTopLeftRadius",
        "borderTopRightRadius"
      ],
      borderRight: [
        "borderRightColor",
        "borderRightStyle",
        "borderRightWidth"
      ],
      borderStyle: [
        "borderBottomStyle",
        "borderLeftStyle",
        "borderRightStyle",
        "borderTopStyle"
      ],
      borderTop: ["borderTopColor", "borderTopStyle", "borderTopWidth"],
      borderWidth: [
        "borderBottomWidth",
        "borderLeftWidth",
        "borderRightWidth",
        "borderTopWidth"
      ],
      columnRule: ["columnRuleColor", "columnRuleStyle", "columnRuleWidth"],
      columns: ["columnCount", "columnWidth"],
      flex: ["flexBasis", "flexGrow", "flexShrink"],
      flexFlow: ["flexDirection", "flexWrap"],
      font: "fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight".split(
        " "
      ),
      fontVariant: "fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition".split(
        " "
      ),
      gap: ["columnGap", "rowGap"],
      grid: "gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows".split(
        " "
      ),
      gridArea: [
        "gridColumnEnd",
        "gridColumnStart",
        "gridRowEnd",
        "gridRowStart"
      ],
      gridColumn: ["gridColumnEnd", "gridColumnStart"],
      gridColumnGap: ["columnGap"],
      gridGap: ["columnGap", "rowGap"],
      gridRow: ["gridRowEnd", "gridRowStart"],
      gridRowGap: ["rowGap"],
      gridTemplate: [
        "gridTemplateAreas",
        "gridTemplateColumns",
        "gridTemplateRows"
      ],
      listStyle: ["listStyleImage", "listStylePosition", "listStyleType"],
      margin: ["marginBottom", "marginLeft", "marginRight", "marginTop"],
      marker: ["markerEnd", "markerMid", "markerStart"],
      mask: "maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize".split(
        " "
      ),
      maskPosition: ["maskPositionX", "maskPositionY"],
      outline: ["outlineColor", "outlineStyle", "outlineWidth"],
      overflow: ["overflowX", "overflowY"],
      padding: ["paddingBottom", "paddingLeft", "paddingRight", "paddingTop"],
      placeContent: ["alignContent", "justifyContent"],
      placeItems: ["alignItems", "justifyItems"],
      placeSelf: ["alignSelf", "justifySelf"],
      textDecoration: [
        "textDecorationColor",
        "textDecorationLine",
        "textDecorationStyle"
      ],
      textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
      transition: [
        "transitionDelay",
        "transitionDuration",
        "transitionProperty",
        "transitionTimingFunction"
      ],
      wordWrap: ["overflowWrap"]
    }, ki = /([A-Z])/g, $i = /^ms-/, Mr = /^(?:webkit|moz|o)[A-Z]/, xr = /^-ms-/, qc = /-(.)/g, jg = /;\s*$/, Bo = {}, Yo = {}, Qg = !1, Np = !1, _r = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    ), Ur = "http://www.w3.org/1998/Math/MathML", If = "http://www.w3.org/2000/svg", Jh = /* @__PURE__ */ new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"]
    ]), qo = {
      accept: "accept",
      acceptcharset: "acceptCharset",
      "accept-charset": "acceptCharset",
      accesskey: "accessKey",
      action: "action",
      allowfullscreen: "allowFullScreen",
      alt: "alt",
      as: "as",
      async: "async",
      autocapitalize: "autoCapitalize",
      autocomplete: "autoComplete",
      autocorrect: "autoCorrect",
      autofocus: "autoFocus",
      autoplay: "autoPlay",
      autosave: "autoSave",
      capture: "capture",
      cellpadding: "cellPadding",
      cellspacing: "cellSpacing",
      challenge: "challenge",
      charset: "charSet",
      checked: "checked",
      children: "children",
      cite: "cite",
      class: "className",
      classid: "classID",
      classname: "className",
      cols: "cols",
      colspan: "colSpan",
      content: "content",
      contenteditable: "contentEditable",
      contextmenu: "contextMenu",
      controls: "controls",
      controlslist: "controlsList",
      coords: "coords",
      crossorigin: "crossOrigin",
      dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
      data: "data",
      datetime: "dateTime",
      default: "default",
      defaultchecked: "defaultChecked",
      defaultvalue: "defaultValue",
      defer: "defer",
      dir: "dir",
      disabled: "disabled",
      disablepictureinpicture: "disablePictureInPicture",
      disableremoteplayback: "disableRemotePlayback",
      download: "download",
      draggable: "draggable",
      enctype: "encType",
      enterkeyhint: "enterKeyHint",
      fetchpriority: "fetchPriority",
      for: "htmlFor",
      form: "form",
      formmethod: "formMethod",
      formaction: "formAction",
      formenctype: "formEncType",
      formnovalidate: "formNoValidate",
      formtarget: "formTarget",
      frameborder: "frameBorder",
      headers: "headers",
      height: "height",
      hidden: "hidden",
      high: "high",
      href: "href",
      hreflang: "hrefLang",
      htmlfor: "htmlFor",
      httpequiv: "httpEquiv",
      "http-equiv": "httpEquiv",
      icon: "icon",
      id: "id",
      imagesizes: "imageSizes",
      imagesrcset: "imageSrcSet",
      inert: "inert",
      innerhtml: "innerHTML",
      inputmode: "inputMode",
      integrity: "integrity",
      is: "is",
      itemid: "itemID",
      itemprop: "itemProp",
      itemref: "itemRef",
      itemscope: "itemScope",
      itemtype: "itemType",
      keyparams: "keyParams",
      keytype: "keyType",
      kind: "kind",
      label: "label",
      lang: "lang",
      list: "list",
      loop: "loop",
      low: "low",
      manifest: "manifest",
      marginwidth: "marginWidth",
      marginheight: "marginHeight",
      max: "max",
      maxlength: "maxLength",
      media: "media",
      mediagroup: "mediaGroup",
      method: "method",
      min: "min",
      minlength: "minLength",
      multiple: "multiple",
      muted: "muted",
      name: "name",
      nomodule: "noModule",
      nonce: "nonce",
      novalidate: "noValidate",
      open: "open",
      optimum: "optimum",
      pattern: "pattern",
      placeholder: "placeholder",
      playsinline: "playsInline",
      poster: "poster",
      preload: "preload",
      profile: "profile",
      radiogroup: "radioGroup",
      readonly: "readOnly",
      referrerpolicy: "referrerPolicy",
      rel: "rel",
      required: "required",
      reversed: "reversed",
      role: "role",
      rows: "rows",
      rowspan: "rowSpan",
      sandbox: "sandbox",
      scope: "scope",
      scoped: "scoped",
      scrolling: "scrolling",
      seamless: "seamless",
      selected: "selected",
      shape: "shape",
      size: "size",
      sizes: "sizes",
      span: "span",
      spellcheck: "spellCheck",
      src: "src",
      srcdoc: "srcDoc",
      srclang: "srcLang",
      srcset: "srcSet",
      start: "start",
      step: "step",
      style: "style",
      summary: "summary",
      tabindex: "tabIndex",
      target: "target",
      title: "title",
      type: "type",
      usemap: "useMap",
      value: "value",
      width: "width",
      wmode: "wmode",
      wrap: "wrap",
      about: "about",
      accentheight: "accentHeight",
      "accent-height": "accentHeight",
      accumulate: "accumulate",
      additive: "additive",
      alignmentbaseline: "alignmentBaseline",
      "alignment-baseline": "alignmentBaseline",
      allowreorder: "allowReorder",
      alphabetic: "alphabetic",
      amplitude: "amplitude",
      arabicform: "arabicForm",
      "arabic-form": "arabicForm",
      ascent: "ascent",
      attributename: "attributeName",
      attributetype: "attributeType",
      autoreverse: "autoReverse",
      azimuth: "azimuth",
      basefrequency: "baseFrequency",
      baselineshift: "baselineShift",
      "baseline-shift": "baselineShift",
      baseprofile: "baseProfile",
      bbox: "bbox",
      begin: "begin",
      bias: "bias",
      by: "by",
      calcmode: "calcMode",
      capheight: "capHeight",
      "cap-height": "capHeight",
      clip: "clip",
      clippath: "clipPath",
      "clip-path": "clipPath",
      clippathunits: "clipPathUnits",
      cliprule: "clipRule",
      "clip-rule": "clipRule",
      color: "color",
      colorinterpolation: "colorInterpolation",
      "color-interpolation": "colorInterpolation",
      colorinterpolationfilters: "colorInterpolationFilters",
      "color-interpolation-filters": "colorInterpolationFilters",
      colorprofile: "colorProfile",
      "color-profile": "colorProfile",
      colorrendering: "colorRendering",
      "color-rendering": "colorRendering",
      contentscripttype: "contentScriptType",
      contentstyletype: "contentStyleType",
      cursor: "cursor",
      cx: "cx",
      cy: "cy",
      d: "d",
      datatype: "datatype",
      decelerate: "decelerate",
      descent: "descent",
      diffuseconstant: "diffuseConstant",
      direction: "direction",
      display: "display",
      divisor: "divisor",
      dominantbaseline: "dominantBaseline",
      "dominant-baseline": "dominantBaseline",
      dur: "dur",
      dx: "dx",
      dy: "dy",
      edgemode: "edgeMode",
      elevation: "elevation",
      enablebackground: "enableBackground",
      "enable-background": "enableBackground",
      end: "end",
      exponent: "exponent",
      externalresourcesrequired: "externalResourcesRequired",
      fill: "fill",
      fillopacity: "fillOpacity",
      "fill-opacity": "fillOpacity",
      fillrule: "fillRule",
      "fill-rule": "fillRule",
      filter: "filter",
      filterres: "filterRes",
      filterunits: "filterUnits",
      floodopacity: "floodOpacity",
      "flood-opacity": "floodOpacity",
      floodcolor: "floodColor",
      "flood-color": "floodColor",
      focusable: "focusable",
      fontfamily: "fontFamily",
      "font-family": "fontFamily",
      fontsize: "fontSize",
      "font-size": "fontSize",
      fontsizeadjust: "fontSizeAdjust",
      "font-size-adjust": "fontSizeAdjust",
      fontstretch: "fontStretch",
      "font-stretch": "fontStretch",
      fontstyle: "fontStyle",
      "font-style": "fontStyle",
      fontvariant: "fontVariant",
      "font-variant": "fontVariant",
      fontweight: "fontWeight",
      "font-weight": "fontWeight",
      format: "format",
      from: "from",
      fx: "fx",
      fy: "fy",
      g1: "g1",
      g2: "g2",
      glyphname: "glyphName",
      "glyph-name": "glyphName",
      glyphorientationhorizontal: "glyphOrientationHorizontal",
      "glyph-orientation-horizontal": "glyphOrientationHorizontal",
      glyphorientationvertical: "glyphOrientationVertical",
      "glyph-orientation-vertical": "glyphOrientationVertical",
      glyphref: "glyphRef",
      gradienttransform: "gradientTransform",
      gradientunits: "gradientUnits",
      hanging: "hanging",
      horizadvx: "horizAdvX",
      "horiz-adv-x": "horizAdvX",
      horizoriginx: "horizOriginX",
      "horiz-origin-x": "horizOriginX",
      ideographic: "ideographic",
      imagerendering: "imageRendering",
      "image-rendering": "imageRendering",
      in2: "in2",
      in: "in",
      inlist: "inlist",
      intercept: "intercept",
      k1: "k1",
      k2: "k2",
      k3: "k3",
      k4: "k4",
      k: "k",
      kernelmatrix: "kernelMatrix",
      kernelunitlength: "kernelUnitLength",
      kerning: "kerning",
      keypoints: "keyPoints",
      keysplines: "keySplines",
      keytimes: "keyTimes",
      lengthadjust: "lengthAdjust",
      letterspacing: "letterSpacing",
      "letter-spacing": "letterSpacing",
      lightingcolor: "lightingColor",
      "lighting-color": "lightingColor",
      limitingconeangle: "limitingConeAngle",
      local: "local",
      markerend: "markerEnd",
      "marker-end": "markerEnd",
      markerheight: "markerHeight",
      markermid: "markerMid",
      "marker-mid": "markerMid",
      markerstart: "markerStart",
      "marker-start": "markerStart",
      markerunits: "markerUnits",
      markerwidth: "markerWidth",
      mask: "mask",
      maskcontentunits: "maskContentUnits",
      maskunits: "maskUnits",
      mathematical: "mathematical",
      mode: "mode",
      numoctaves: "numOctaves",
      offset: "offset",
      opacity: "opacity",
      operator: "operator",
      order: "order",
      orient: "orient",
      orientation: "orientation",
      origin: "origin",
      overflow: "overflow",
      overlineposition: "overlinePosition",
      "overline-position": "overlinePosition",
      overlinethickness: "overlineThickness",
      "overline-thickness": "overlineThickness",
      paintorder: "paintOrder",
      "paint-order": "paintOrder",
      panose1: "panose1",
      "panose-1": "panose1",
      pathlength: "pathLength",
      patterncontentunits: "patternContentUnits",
      patterntransform: "patternTransform",
      patternunits: "patternUnits",
      pointerevents: "pointerEvents",
      "pointer-events": "pointerEvents",
      points: "points",
      pointsatx: "pointsAtX",
      pointsaty: "pointsAtY",
      pointsatz: "pointsAtZ",
      popover: "popover",
      popovertarget: "popoverTarget",
      popovertargetaction: "popoverTargetAction",
      prefix: "prefix",
      preservealpha: "preserveAlpha",
      preserveaspectratio: "preserveAspectRatio",
      primitiveunits: "primitiveUnits",
      property: "property",
      r: "r",
      radius: "radius",
      refx: "refX",
      refy: "refY",
      renderingintent: "renderingIntent",
      "rendering-intent": "renderingIntent",
      repeatcount: "repeatCount",
      repeatdur: "repeatDur",
      requiredextensions: "requiredExtensions",
      requiredfeatures: "requiredFeatures",
      resource: "resource",
      restart: "restart",
      result: "result",
      results: "results",
      rotate: "rotate",
      rx: "rx",
      ry: "ry",
      scale: "scale",
      security: "security",
      seed: "seed",
      shaperendering: "shapeRendering",
      "shape-rendering": "shapeRendering",
      slope: "slope",
      spacing: "spacing",
      specularconstant: "specularConstant",
      specularexponent: "specularExponent",
      speed: "speed",
      spreadmethod: "spreadMethod",
      startoffset: "startOffset",
      stddeviation: "stdDeviation",
      stemh: "stemh",
      stemv: "stemv",
      stitchtiles: "stitchTiles",
      stopcolor: "stopColor",
      "stop-color": "stopColor",
      stopopacity: "stopOpacity",
      "stop-opacity": "stopOpacity",
      strikethroughposition: "strikethroughPosition",
      "strikethrough-position": "strikethroughPosition",
      strikethroughthickness: "strikethroughThickness",
      "strikethrough-thickness": "strikethroughThickness",
      string: "string",
      stroke: "stroke",
      strokedasharray: "strokeDasharray",
      "stroke-dasharray": "strokeDasharray",
      strokedashoffset: "strokeDashoffset",
      "stroke-dashoffset": "strokeDashoffset",
      strokelinecap: "strokeLinecap",
      "stroke-linecap": "strokeLinecap",
      strokelinejoin: "strokeLinejoin",
      "stroke-linejoin": "strokeLinejoin",
      strokemiterlimit: "strokeMiterlimit",
      "stroke-miterlimit": "strokeMiterlimit",
      strokewidth: "strokeWidth",
      "stroke-width": "strokeWidth",
      strokeopacity: "strokeOpacity",
      "stroke-opacity": "strokeOpacity",
      suppresscontenteditablewarning: "suppressContentEditableWarning",
      suppresshydrationwarning: "suppressHydrationWarning",
      surfacescale: "surfaceScale",
      systemlanguage: "systemLanguage",
      tablevalues: "tableValues",
      targetx: "targetX",
      targety: "targetY",
      textanchor: "textAnchor",
      "text-anchor": "textAnchor",
      textdecoration: "textDecoration",
      "text-decoration": "textDecoration",
      textlength: "textLength",
      textrendering: "textRendering",
      "text-rendering": "textRendering",
      to: "to",
      transform: "transform",
      transformorigin: "transformOrigin",
      "transform-origin": "transformOrigin",
      typeof: "typeof",
      u1: "u1",
      u2: "u2",
      underlineposition: "underlinePosition",
      "underline-position": "underlinePosition",
      underlinethickness: "underlineThickness",
      "underline-thickness": "underlineThickness",
      unicode: "unicode",
      unicodebidi: "unicodeBidi",
      "unicode-bidi": "unicodeBidi",
      unicoderange: "unicodeRange",
      "unicode-range": "unicodeRange",
      unitsperem: "unitsPerEm",
      "units-per-em": "unitsPerEm",
      unselectable: "unselectable",
      valphabetic: "vAlphabetic",
      "v-alphabetic": "vAlphabetic",
      values: "values",
      vectoreffect: "vectorEffect",
      "vector-effect": "vectorEffect",
      version: "version",
      vertadvy: "vertAdvY",
      "vert-adv-y": "vertAdvY",
      vertoriginx: "vertOriginX",
      "vert-origin-x": "vertOriginX",
      vertoriginy: "vertOriginY",
      "vert-origin-y": "vertOriginY",
      vhanging: "vHanging",
      "v-hanging": "vHanging",
      videographic: "vIdeographic",
      "v-ideographic": "vIdeographic",
      viewbox: "viewBox",
      viewtarget: "viewTarget",
      visibility: "visibility",
      vmathematical: "vMathematical",
      "v-mathematical": "vMathematical",
      vocab: "vocab",
      widths: "widths",
      wordspacing: "wordSpacing",
      "word-spacing": "wordSpacing",
      writingmode: "writingMode",
      "writing-mode": "writingMode",
      x1: "x1",
      x2: "x2",
      x: "x",
      xchannelselector: "xChannelSelector",
      xheight: "xHeight",
      "x-height": "xHeight",
      xlinkactuate: "xlinkActuate",
      "xlink:actuate": "xlinkActuate",
      xlinkarcrole: "xlinkArcrole",
      "xlink:arcrole": "xlinkArcrole",
      xlinkhref: "xlinkHref",
      "xlink:href": "xlinkHref",
      xlinkrole: "xlinkRole",
      "xlink:role": "xlinkRole",
      xlinkshow: "xlinkShow",
      "xlink:show": "xlinkShow",
      xlinktitle: "xlinkTitle",
      "xlink:title": "xlinkTitle",
      xlinktype: "xlinkType",
      "xlink:type": "xlinkType",
      xmlbase: "xmlBase",
      "xml:base": "xmlBase",
      xmllang: "xmlLang",
      "xml:lang": "xmlLang",
      xmlns: "xmlns",
      "xml:space": "xmlSpace",
      xmlnsxlink: "xmlnsXlink",
      "xmlns:xlink": "xmlnsXlink",
      xmlspace: "xmlSpace",
      y1: "y1",
      y2: "y2",
      y: "y",
      ychannelselector: "yChannelSelector",
      z: "z",
      zoomandpan: "zoomAndPan"
    }, Bp = {
      "aria-current": 0,
      "aria-description": 0,
      "aria-details": 0,
      "aria-disabled": 0,
      "aria-hidden": 0,
      "aria-invalid": 0,
      "aria-keyshortcuts": 0,
      "aria-label": 0,
      "aria-roledescription": 0,
      "aria-autocomplete": 0,
      "aria-checked": 0,
      "aria-expanded": 0,
      "aria-haspopup": 0,
      "aria-level": 0,
      "aria-modal": 0,
      "aria-multiline": 0,
      "aria-multiselectable": 0,
      "aria-orientation": 0,
      "aria-placeholder": 0,
      "aria-pressed": 0,
      "aria-readonly": 0,
      "aria-required": 0,
      "aria-selected": 0,
      "aria-sort": 0,
      "aria-valuemax": 0,
      "aria-valuemin": 0,
      "aria-valuenow": 0,
      "aria-valuetext": 0,
      "aria-atomic": 0,
      "aria-busy": 0,
      "aria-live": 0,
      "aria-relevant": 0,
      "aria-dropeffect": 0,
      "aria-grabbed": 0,
      "aria-activedescendant": 0,
      "aria-colcount": 0,
      "aria-colindex": 0,
      "aria-colspan": 0,
      "aria-controls": 0,
      "aria-describedby": 0,
      "aria-errormessage": 0,
      "aria-flowto": 0,
      "aria-labelledby": 0,
      "aria-owns": 0,
      "aria-posinset": 0,
      "aria-rowcount": 0,
      "aria-rowindex": 0,
      "aria-rowspan": 0,
      "aria-setsize": 0
    }, ci = {}, Yp = RegExp(
      "^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), Kh = RegExp(
      "^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), qp = !1, Ga = {}, Cr = /^on./, l = /^on[^A-Z]/, n = RegExp(
      "^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), u = RegExp(
      "^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), c = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i, s = null, r = null, y = null, g = !1, R = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), N = !1;
    if (R)
      try {
        var $ = {};
        Object.defineProperty($, "passive", {
          get: function() {
            N = !0;
          }
        }), window.addEventListener("test", $, $), window.removeEventListener("test", $, $);
      } catch {
        N = !1;
      }
    var F = null, Y = null, w = null, De = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, ze = ia(De), _t = Ie({}, De, { view: 0, detail: 0 }), U = ia(_t), _, H, W, me = Ie({}, _t, {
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
      getModifierState: dd,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== W && (W && e.type === "mousemove" ? (_ = e.screenX - W.screenX, H = e.screenY - W.screenY) : H = _ = 0, W = e), _);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : H;
      }
    }), lt = ia(me), Re = Ie({}, me, { dataTransfer: 0 }), Ne = ia(Re), ea = Ie({}, _t, { relatedTarget: 0 }), Rt = ia(ea), wc = Ie({}, De, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), T1 = ia(wc), j2 = Ie({}, De, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), Q2 = ia(j2), Z2 = Ie({}, De, { data: 0 }), Jb = ia(
      Z2
    ), J2 = Jb, K2 = {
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
    }, k2 = {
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
    }, $2 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    }, W2 = Ie({}, _t, {
      key: function(e) {
        if (e.key) {
          var t = K2[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress" ? (e = nf(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? k2[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: dd,
      charCode: function(e) {
        return e.type === "keypress" ? nf(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? nf(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), F2 = ia(W2), I2 = Ie({}, me, {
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
    }), Kb = ia(I2), P2 = Ie({}, _t, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: dd
    }), eE = ia(P2), tE = Ie({}, De, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), lE = ia(tE), aE = Ie({}, me, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), nE = ia(aE), uE = Ie({}, De, {
      newState: 0,
      oldState: 0
    }), iE = ia(uE), cE = [9, 13, 27, 32], kb = 229, E1 = R && "CompositionEvent" in window, wp = null;
    R && "documentMode" in document && (wp = document.documentMode);
    var oE = R && "TextEvent" in window && !wp, $b = R && (!E1 || wp && 8 < wp && 11 >= wp), Wb = 32, Fb = String.fromCharCode(Wb), Ib = !1, kh = !1, fE = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0
    }, Gp = null, Xp = null, Pb = !1;
    R && (Pb = wy("input") && (!document.documentMode || 9 < document.documentMode));
    var Dn = typeof Object.is == "function" ? Object.is : c1, sE = R && "documentMode" in document && 11 >= document.documentMode, $h = null, A1 = null, Vp = null, R1 = !1, Wh = {
      animationend: Oi("Animation", "AnimationEnd"),
      animationiteration: Oi("Animation", "AnimationIteration"),
      animationstart: Oi("Animation", "AnimationStart"),
      transitionrun: Oi("Transition", "TransitionRun"),
      transitionstart: Oi("Transition", "TransitionStart"),
      transitioncancel: Oi("Transition", "TransitionCancel"),
      transitionend: Oi("Transition", "TransitionEnd")
    }, D1 = {}, eS = {};
    R && (eS = document.createElement("div").style, "AnimationEvent" in window || (delete Wh.animationend.animation, delete Wh.animationiteration.animation, delete Wh.animationstart.animation), "TransitionEvent" in window || delete Wh.transitionend.transition);
    var tS = eo("animationend"), lS = eo("animationiteration"), aS = eo("animationstart"), rE = eo("transitionrun"), dE = eo("transitionstart"), hE = eo("transitioncancel"), nS = eo("transitionend"), uS = /* @__PURE__ */ new Map(), z1 = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    z1.push("scrollEnd");
    var O1 = /* @__PURE__ */ new WeakMap(), Zg = 1, wo = 2, oi = [], Fh = 0, M1 = 0, Pf = {};
    Object.freeze(Pf);
    var fi = null, Ih = null, il = 0, yE = 1, Xa = 2, cn = 8, Wi = 16, iS = 64, cS = !1;
    try {
      var oS = Object.preventExtensions({});
    } catch {
      cS = !0;
    }
    var Ph = [], ey = 0, Jg = null, Kg = 0, si = [], ri = 0, Hr = null, Go = 1, Xo = "", zn = null, Yl = null, Ut = !1, Vo = !1, di = null, Nr = null, Gc = !1, x1 = Error(
      "Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."
    ), fS = 0;
    if (typeof performance == "object" && typeof performance.now == "function")
      var mE = performance, sS = function() {
        return mE.now();
      };
    else {
      var pE = Date;
      sS = function() {
        return pE.now();
      };
    }
    var _1 = fe(null), U1 = fe(null), rS = {}, kg = null, ty = null, ly = !1, gE = typeof AbortController < "u" ? AbortController : function() {
      var e = [], t = this.signal = {
        aborted: !1,
        addEventListener: function(a, i) {
          e.push(i);
        }
      };
      this.abort = function() {
        t.aborted = !0, e.forEach(function(a) {
          return a();
        });
      };
    }, vE = Tl.unstable_scheduleCallback, bE = Tl.unstable_NormalPriority, ya = {
      $$typeof: In,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
      _currentRenderer: null,
      _currentRenderer2: null
    }, ay = Tl.unstable_now, dS = -0, $g = -0, tu = -1.1, Br = -0, Wg = !1, Fg = !1, Lp = null, C1 = 0, Yr = 0, ny = null, hS = L.S;
    L.S = function(e, t) {
      typeof t == "object" && t !== null && typeof t.then == "function" && tg(e, t), hS !== null && hS(e, t);
    };
    var qr = fe(null), Fi = {
      recordUnsafeLifecycleWarnings: function() {
      },
      flushPendingUnsafeLifecycleWarnings: function() {
      },
      recordLegacyContextWarning: function() {
      },
      flushLegacyContextWarning: function() {
      },
      discardPendingWarnings: function() {
      }
    }, jp = [], Qp = [], Zp = [], Jp = [], Kp = [], kp = [], wr = /* @__PURE__ */ new Set();
    Fi.recordUnsafeLifecycleWarnings = function(e, t) {
      wr.has(e.type) || (typeof t.componentWillMount == "function" && t.componentWillMount.__suppressDeprecationWarning !== !0 && jp.push(e), e.mode & cn && typeof t.UNSAFE_componentWillMount == "function" && Qp.push(e), typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps.__suppressDeprecationWarning !== !0 && Zp.push(e), e.mode & cn && typeof t.UNSAFE_componentWillReceiveProps == "function" && Jp.push(e), typeof t.componentWillUpdate == "function" && t.componentWillUpdate.__suppressDeprecationWarning !== !0 && Kp.push(e), e.mode & cn && typeof t.UNSAFE_componentWillUpdate == "function" && kp.push(e));
    }, Fi.flushPendingUnsafeLifecycleWarnings = function() {
      var e = /* @__PURE__ */ new Set();
      0 < jp.length && (jp.forEach(function(h) {
        e.add(
          he(h) || "Component"
        ), wr.add(h.type);
      }), jp = []);
      var t = /* @__PURE__ */ new Set();
      0 < Qp.length && (Qp.forEach(function(h) {
        t.add(
          he(h) || "Component"
        ), wr.add(h.type);
      }), Qp = []);
      var a = /* @__PURE__ */ new Set();
      0 < Zp.length && (Zp.forEach(function(h) {
        a.add(
          he(h) || "Component"
        ), wr.add(h.type);
      }), Zp = []);
      var i = /* @__PURE__ */ new Set();
      0 < Jp.length && (Jp.forEach(
        function(h) {
          i.add(
            he(h) || "Component"
          ), wr.add(h.type);
        }
      ), Jp = []);
      var o = /* @__PURE__ */ new Set();
      0 < Kp.length && (Kp.forEach(function(h) {
        o.add(
          he(h) || "Component"
        ), wr.add(h.type);
      }), Kp = []);
      var f = /* @__PURE__ */ new Set();
      if (0 < kp.length && (kp.forEach(function(h) {
        f.add(
          he(h) || "Component"
        ), wr.add(h.type);
      }), kp = []), 0 < t.size) {
        var d = pe(
          t
        );
        console.error(
          `Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.

Please update the following components: %s`,
          d
        );
      }
      0 < i.size && (d = pe(
        i
      ), console.error(
        `Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state

Please update the following components: %s`,
        d
      )), 0 < f.size && (d = pe(
        f
      ), console.error(
        `Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.

Please update the following components: %s`,
        d
      )), 0 < e.size && (d = pe(e), console.warn(
        `componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.
* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,
        d
      )), 0 < a.size && (d = pe(
        a
      ), console.warn(
        `componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state
* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,
        d
      )), 0 < o.size && (d = pe(o), console.warn(
        `componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,
        d
      ));
    };
    var Ig = /* @__PURE__ */ new Map(), yS = /* @__PURE__ */ new Set();
    Fi.recordLegacyContextWarning = function(e, t) {
      for (var a = null, i = e; i !== null; )
        i.mode & cn && (a = i), i = i.return;
      a === null ? console.error(
        "Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue."
      ) : !yS.has(e.type) && (i = Ig.get(a), e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (i === void 0 && (i = [], Ig.set(a, i)), i.push(e));
    }, Fi.flushLegacyContextWarning = function() {
      Ig.forEach(function(e) {
        if (e.length !== 0) {
          var t = e[0], a = /* @__PURE__ */ new Set();
          e.forEach(function(o) {
            a.add(he(o) || "Component"), yS.add(o.type);
          });
          var i = pe(a);
          ue(t, function() {
            console.error(
              `Legacy context API has been detected within a strict-mode tree.

The old API will be supported in all 16.x releases, but applications using it should migrate to the new version.

Please update the following components: %s

Learn more about this warning here: https://react.dev/link/legacy-context`,
              i
            );
          });
        }
      });
    }, Fi.discardPendingWarnings = function() {
      jp = [], Qp = [], Zp = [], Jp = [], Kp = [], kp = [], Ig = /* @__PURE__ */ new Map();
    };
    var $p = Error(
      "Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."
    ), mS = Error(
      "Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."
    ), Pg = Error(
      "Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."
    ), H1 = {
      then: function() {
        console.error(
          'Internal React error: A listener was unexpectedly attached to a "noop" thenable. This is a bug in React. Please file an issue.'
        );
      }
    }, Wp = null, ev = !1, hi = 0, yi = 1, On = 2, Va = 4, ma = 8, pS = 0, gS = 1, vS = 2, N1 = 3, es = !1, bS = !1, B1 = null, Y1 = !1, uy = fe(null), tv = fe(0), iy, SS = /* @__PURE__ */ new Set(), TS = /* @__PURE__ */ new Set(), q1 = /* @__PURE__ */ new Set(), ES = /* @__PURE__ */ new Set(), ts = 0, je = null, Ft = null, ta = null, lv = !1, cy = !1, Gr = !1, av = 0, Fp = 0, Lo = null, SE = 0, TE = 25, Q = null, mi = null, jo = -1, Ip = !1, nv = {
      readContext: el,
      use: wu,
      useCallback: sl,
      useContext: sl,
      useEffect: sl,
      useImperativeHandle: sl,
      useLayoutEffect: sl,
      useInsertionEffect: sl,
      useMemo: sl,
      useReducer: sl,
      useRef: sl,
      useState: sl,
      useDebugValue: sl,
      useDeferredValue: sl,
      useTransition: sl,
      useSyncExternalStore: sl,
      useId: sl,
      useHostTransitionStatus: sl,
      useFormState: sl,
      useActionState: sl,
      useOptimistic: sl,
      useMemoCache: sl,
      useCacheRefresh: sl
    }, w1 = null, AS = null, G1 = null, RS = null, Xc = null, Ii = null, uv = null;
    w1 = {
      readContext: function(e) {
        return el(e);
      },
      use: wu,
      useCallback: function(e, t) {
        return Q = "useCallback", tt(), Ln(t), Gs(e, t);
      },
      useContext: function(e) {
        return Q = "useContext", tt(), el(e);
      },
      useEffect: function(e, t) {
        return Q = "useEffect", tt(), Ln(t), zd(e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return Q = "useImperativeHandle", tt(), Ln(a), Md(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        Q = "useInsertionEffect", tt(), Ln(t), Jn(4, On, e, t);
      },
      useLayoutEffect: function(e, t) {
        return Q = "useLayoutEffect", tt(), Ln(t), Od(e, t);
      },
      useMemo: function(e, t) {
        Q = "useMemo", tt(), Ln(t);
        var a = L.H;
        L.H = Xc;
        try {
          return xd(e, t);
        } finally {
          L.H = a;
        }
      },
      useReducer: function(e, t, a) {
        Q = "useReducer", tt();
        var i = L.H;
        L.H = Xc;
        try {
          return Ot(e, t, a);
        } finally {
          L.H = i;
        }
      },
      useRef: function(e) {
        return Q = "useRef", tt(), ws(e);
      },
      useState: function(e) {
        Q = "useState", tt();
        var t = L.H;
        L.H = Xc;
        try {
          return Ci(e);
        } finally {
          L.H = t;
        }
      },
      useDebugValue: function() {
        Q = "useDebugValue", tt();
      },
      useDeferredValue: function(e, t) {
        return Q = "useDeferredValue", tt(), _d(e, t);
      },
      useTransition: function() {
        return Q = "useTransition", tt(), Lu();
      },
      useSyncExternalStore: function(e, t, a) {
        return Q = "useSyncExternalStore", tt(), Ui(
          e,
          t,
          a
        );
      },
      useId: function() {
        return Q = "useId", tt(), ju();
      },
      useFormState: function(e, t) {
        return Q = "useFormState", tt(), rf(), gf(e, t);
      },
      useActionState: function(e, t) {
        return Q = "useActionState", tt(), gf(e, t);
      },
      useOptimistic: function(e) {
        return Q = "useOptimistic", tt(), yu(e);
      },
      useHostTransitionStatus: Wa,
      useMemoCache: xl,
      useCacheRefresh: function() {
        return Q = "useCacheRefresh", tt(), ho();
      }
    }, AS = {
      readContext: function(e) {
        return el(e);
      },
      use: wu,
      useCallback: function(e, t) {
        return Q = "useCallback", ee(), Gs(e, t);
      },
      useContext: function(e) {
        return Q = "useContext", ee(), el(e);
      },
      useEffect: function(e, t) {
        return Q = "useEffect", ee(), zd(e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return Q = "useImperativeHandle", ee(), Md(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        Q = "useInsertionEffect", ee(), Jn(4, On, e, t);
      },
      useLayoutEffect: function(e, t) {
        return Q = "useLayoutEffect", ee(), Od(e, t);
      },
      useMemo: function(e, t) {
        Q = "useMemo", ee();
        var a = L.H;
        L.H = Xc;
        try {
          return xd(e, t);
        } finally {
          L.H = a;
        }
      },
      useReducer: function(e, t, a) {
        Q = "useReducer", ee();
        var i = L.H;
        L.H = Xc;
        try {
          return Ot(e, t, a);
        } finally {
          L.H = i;
        }
      },
      useRef: function(e) {
        return Q = "useRef", ee(), ws(e);
      },
      useState: function(e) {
        Q = "useState", ee();
        var t = L.H;
        L.H = Xc;
        try {
          return Ci(e);
        } finally {
          L.H = t;
        }
      },
      useDebugValue: function() {
        Q = "useDebugValue", ee();
      },
      useDeferredValue: function(e, t) {
        return Q = "useDeferredValue", ee(), _d(e, t);
      },
      useTransition: function() {
        return Q = "useTransition", ee(), Lu();
      },
      useSyncExternalStore: function(e, t, a) {
        return Q = "useSyncExternalStore", ee(), Ui(
          e,
          t,
          a
        );
      },
      useId: function() {
        return Q = "useId", ee(), ju();
      },
      useActionState: function(e, t) {
        return Q = "useActionState", ee(), gf(e, t);
      },
      useFormState: function(e, t) {
        return Q = "useFormState", ee(), rf(), gf(e, t);
      },
      useOptimistic: function(e) {
        return Q = "useOptimistic", ee(), yu(e);
      },
      useHostTransitionStatus: Wa,
      useMemoCache: xl,
      useCacheRefresh: function() {
        return Q = "useCacheRefresh", ee(), ho();
      }
    }, G1 = {
      readContext: function(e) {
        return el(e);
      },
      use: wu,
      useCallback: function(e, t) {
        return Q = "useCallback", ee(), so(e, t);
      },
      useContext: function(e) {
        return Q = "useContext", ee(), el(e);
      },
      useEffect: function(e, t) {
        Q = "useEffect", ee(), Ql(2048, ma, e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return Q = "useImperativeHandle", ee(), Vu(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        return Q = "useInsertionEffect", ee(), Ql(4, On, e, t);
      },
      useLayoutEffect: function(e, t) {
        return Q = "useLayoutEffect", ee(), Ql(4, Va, e, t);
      },
      useMemo: function(e, t) {
        Q = "useMemo", ee();
        var a = L.H;
        L.H = Ii;
        try {
          return gc(e, t);
        } finally {
          L.H = a;
        }
      },
      useReducer: function(e, t, a) {
        Q = "useReducer", ee();
        var i = L.H;
        L.H = Ii;
        try {
          return Qn(e, t, a);
        } finally {
          L.H = i;
        }
      },
      useRef: function() {
        return Q = "useRef", ee(), St().memoizedState;
      },
      useState: function() {
        Q = "useState", ee();
        var e = L.H;
        L.H = Ii;
        try {
          return Qn(Mt);
        } finally {
          L.H = e;
        }
      },
      useDebugValue: function() {
        Q = "useDebugValue", ee();
      },
      useDeferredValue: function(e, t) {
        return Q = "useDeferredValue", ee(), Xs(e, t);
      },
      useTransition: function() {
        return Q = "useTransition", ee(), Hd();
      },
      useSyncExternalStore: function(e, t, a) {
        return Q = "useSyncExternalStore", ee(), Ns(
          e,
          t,
          a
        );
      },
      useId: function() {
        return Q = "useId", ee(), St().memoizedState;
      },
      useFormState: function(e) {
        return Q = "useFormState", ee(), rf(), Dd(e);
      },
      useActionState: function(e) {
        return Q = "useActionState", ee(), Dd(e);
      },
      useOptimistic: function(e, t) {
        return Q = "useOptimistic", ee(), Hi(e, t);
      },
      useHostTransitionStatus: Wa,
      useMemoCache: xl,
      useCacheRefresh: function() {
        return Q = "useCacheRefresh", ee(), St().memoizedState;
      }
    }, RS = {
      readContext: function(e) {
        return el(e);
      },
      use: wu,
      useCallback: function(e, t) {
        return Q = "useCallback", ee(), so(e, t);
      },
      useContext: function(e) {
        return Q = "useContext", ee(), el(e);
      },
      useEffect: function(e, t) {
        Q = "useEffect", ee(), Ql(2048, ma, e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return Q = "useImperativeHandle", ee(), Vu(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        return Q = "useInsertionEffect", ee(), Ql(4, On, e, t);
      },
      useLayoutEffect: function(e, t) {
        return Q = "useLayoutEffect", ee(), Ql(4, Va, e, t);
      },
      useMemo: function(e, t) {
        Q = "useMemo", ee();
        var a = L.H;
        L.H = uv;
        try {
          return gc(e, t);
        } finally {
          L.H = a;
        }
      },
      useReducer: function(e, t, a) {
        Q = "useReducer", ee();
        var i = L.H;
        L.H = uv;
        try {
          return fo(e, t, a);
        } finally {
          L.H = i;
        }
      },
      useRef: function() {
        return Q = "useRef", ee(), St().memoizedState;
      },
      useState: function() {
        Q = "useState", ee();
        var e = L.H;
        L.H = uv;
        try {
          return fo(Mt);
        } finally {
          L.H = e;
        }
      },
      useDebugValue: function() {
        Q = "useDebugValue", ee();
      },
      useDeferredValue: function(e, t) {
        return Q = "useDeferredValue", ee(), Ud(e, t);
      },
      useTransition: function() {
        return Q = "useTransition", ee(), Nd();
      },
      useSyncExternalStore: function(e, t, a) {
        return Q = "useSyncExternalStore", ee(), Ns(
          e,
          t,
          a
        );
      },
      useId: function() {
        return Q = "useId", ee(), St().memoizedState;
      },
      useFormState: function(e) {
        return Q = "useFormState", ee(), rf(), vf(e);
      },
      useActionState: function(e) {
        return Q = "useActionState", ee(), vf(e);
      },
      useOptimistic: function(e, t) {
        return Q = "useOptimistic", ee(), Rd(e, t);
      },
      useHostTransitionStatus: Wa,
      useMemoCache: xl,
      useCacheRefresh: function() {
        return Q = "useCacheRefresh", ee(), St().memoizedState;
      }
    }, Xc = {
      readContext: function(e) {
        return de(), el(e);
      },
      use: function(e) {
        return G(), wu(e);
      },
      useCallback: function(e, t) {
        return Q = "useCallback", G(), tt(), Gs(e, t);
      },
      useContext: function(e) {
        return Q = "useContext", G(), tt(), el(e);
      },
      useEffect: function(e, t) {
        return Q = "useEffect", G(), tt(), zd(e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return Q = "useImperativeHandle", G(), tt(), Md(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        Q = "useInsertionEffect", G(), tt(), Jn(4, On, e, t);
      },
      useLayoutEffect: function(e, t) {
        return Q = "useLayoutEffect", G(), tt(), Od(e, t);
      },
      useMemo: function(e, t) {
        Q = "useMemo", G(), tt();
        var a = L.H;
        L.H = Xc;
        try {
          return xd(e, t);
        } finally {
          L.H = a;
        }
      },
      useReducer: function(e, t, a) {
        Q = "useReducer", G(), tt();
        var i = L.H;
        L.H = Xc;
        try {
          return Ot(e, t, a);
        } finally {
          L.H = i;
        }
      },
      useRef: function(e) {
        return Q = "useRef", G(), tt(), ws(e);
      },
      useState: function(e) {
        Q = "useState", G(), tt();
        var t = L.H;
        L.H = Xc;
        try {
          return Ci(e);
        } finally {
          L.H = t;
        }
      },
      useDebugValue: function() {
        Q = "useDebugValue", G(), tt();
      },
      useDeferredValue: function(e, t) {
        return Q = "useDeferredValue", G(), tt(), _d(e, t);
      },
      useTransition: function() {
        return Q = "useTransition", G(), tt(), Lu();
      },
      useSyncExternalStore: function(e, t, a) {
        return Q = "useSyncExternalStore", G(), tt(), Ui(
          e,
          t,
          a
        );
      },
      useId: function() {
        return Q = "useId", G(), tt(), ju();
      },
      useFormState: function(e, t) {
        return Q = "useFormState", G(), tt(), gf(e, t);
      },
      useActionState: function(e, t) {
        return Q = "useActionState", G(), tt(), gf(e, t);
      },
      useOptimistic: function(e) {
        return Q = "useOptimistic", G(), tt(), yu(e);
      },
      useMemoCache: function(e) {
        return G(), xl(e);
      },
      useHostTransitionStatus: Wa,
      useCacheRefresh: function() {
        return Q = "useCacheRefresh", tt(), ho();
      }
    }, Ii = {
      readContext: function(e) {
        return de(), el(e);
      },
      use: function(e) {
        return G(), wu(e);
      },
      useCallback: function(e, t) {
        return Q = "useCallback", G(), ee(), so(e, t);
      },
      useContext: function(e) {
        return Q = "useContext", G(), ee(), el(e);
      },
      useEffect: function(e, t) {
        Q = "useEffect", G(), ee(), Ql(2048, ma, e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return Q = "useImperativeHandle", G(), ee(), Vu(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        return Q = "useInsertionEffect", G(), ee(), Ql(4, On, e, t);
      },
      useLayoutEffect: function(e, t) {
        return Q = "useLayoutEffect", G(), ee(), Ql(4, Va, e, t);
      },
      useMemo: function(e, t) {
        Q = "useMemo", G(), ee();
        var a = L.H;
        L.H = Ii;
        try {
          return gc(e, t);
        } finally {
          L.H = a;
        }
      },
      useReducer: function(e, t, a) {
        Q = "useReducer", G(), ee();
        var i = L.H;
        L.H = Ii;
        try {
          return Qn(e, t, a);
        } finally {
          L.H = i;
        }
      },
      useRef: function() {
        return Q = "useRef", G(), ee(), St().memoizedState;
      },
      useState: function() {
        Q = "useState", G(), ee();
        var e = L.H;
        L.H = Ii;
        try {
          return Qn(Mt);
        } finally {
          L.H = e;
        }
      },
      useDebugValue: function() {
        Q = "useDebugValue", G(), ee();
      },
      useDeferredValue: function(e, t) {
        return Q = "useDeferredValue", G(), ee(), Xs(e, t);
      },
      useTransition: function() {
        return Q = "useTransition", G(), ee(), Hd();
      },
      useSyncExternalStore: function(e, t, a) {
        return Q = "useSyncExternalStore", G(), ee(), Ns(
          e,
          t,
          a
        );
      },
      useId: function() {
        return Q = "useId", G(), ee(), St().memoizedState;
      },
      useFormState: function(e) {
        return Q = "useFormState", G(), ee(), Dd(e);
      },
      useActionState: function(e) {
        return Q = "useActionState", G(), ee(), Dd(e);
      },
      useOptimistic: function(e, t) {
        return Q = "useOptimistic", G(), ee(), Hi(e, t);
      },
      useMemoCache: function(e) {
        return G(), xl(e);
      },
      useHostTransitionStatus: Wa,
      useCacheRefresh: function() {
        return Q = "useCacheRefresh", ee(), St().memoizedState;
      }
    }, uv = {
      readContext: function(e) {
        return de(), el(e);
      },
      use: function(e) {
        return G(), wu(e);
      },
      useCallback: function(e, t) {
        return Q = "useCallback", G(), ee(), so(e, t);
      },
      useContext: function(e) {
        return Q = "useContext", G(), ee(), el(e);
      },
      useEffect: function(e, t) {
        Q = "useEffect", G(), ee(), Ql(2048, ma, e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return Q = "useImperativeHandle", G(), ee(), Vu(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        return Q = "useInsertionEffect", G(), ee(), Ql(4, On, e, t);
      },
      useLayoutEffect: function(e, t) {
        return Q = "useLayoutEffect", G(), ee(), Ql(4, Va, e, t);
      },
      useMemo: function(e, t) {
        Q = "useMemo", G(), ee();
        var a = L.H;
        L.H = Ii;
        try {
          return gc(e, t);
        } finally {
          L.H = a;
        }
      },
      useReducer: function(e, t, a) {
        Q = "useReducer", G(), ee();
        var i = L.H;
        L.H = Ii;
        try {
          return fo(e, t, a);
        } finally {
          L.H = i;
        }
      },
      useRef: function() {
        return Q = "useRef", G(), ee(), St().memoizedState;
      },
      useState: function() {
        Q = "useState", G(), ee();
        var e = L.H;
        L.H = Ii;
        try {
          return fo(Mt);
        } finally {
          L.H = e;
        }
      },
      useDebugValue: function() {
        Q = "useDebugValue", G(), ee();
      },
      useDeferredValue: function(e, t) {
        return Q = "useDeferredValue", G(), ee(), Ud(e, t);
      },
      useTransition: function() {
        return Q = "useTransition", G(), ee(), Nd();
      },
      useSyncExternalStore: function(e, t, a) {
        return Q = "useSyncExternalStore", G(), ee(), Ns(
          e,
          t,
          a
        );
      },
      useId: function() {
        return Q = "useId", G(), ee(), St().memoizedState;
      },
      useFormState: function(e) {
        return Q = "useFormState", G(), ee(), vf(e);
      },
      useActionState: function(e) {
        return Q = "useActionState", G(), ee(), vf(e);
      },
      useOptimistic: function(e, t) {
        return Q = "useOptimistic", G(), ee(), Rd(e, t);
      },
      useMemoCache: function(e) {
        return G(), xl(e);
      },
      useHostTransitionStatus: Wa,
      useCacheRefresh: function() {
        return Q = "useCacheRefresh", ee(), St().memoizedState;
      }
    };
    var DS = {
      react_stack_bottom_frame: function(e, t, a) {
        var i = un;
        un = !0;
        try {
          return e(t, a);
        } finally {
          un = i;
        }
      }
    }, X1 = DS.react_stack_bottom_frame.bind(DS), zS = {
      react_stack_bottom_frame: function(e) {
        var t = un;
        un = !0;
        try {
          return e.render();
        } finally {
          un = t;
        }
      }
    }, OS = zS.react_stack_bottom_frame.bind(zS), MS = {
      react_stack_bottom_frame: function(e, t) {
        try {
          t.componentDidMount();
        } catch (a) {
          He(e, e.return, a);
        }
      }
    }, V1 = MS.react_stack_bottom_frame.bind(
      MS
    ), xS = {
      react_stack_bottom_frame: function(e, t, a, i, o) {
        try {
          t.componentDidUpdate(a, i, o);
        } catch (f) {
          He(e, e.return, f);
        }
      }
    }, _S = xS.react_stack_bottom_frame.bind(
      xS
    ), US = {
      react_stack_bottom_frame: function(e, t) {
        var a = t.stack;
        e.componentDidCatch(t.value, {
          componentStack: a !== null ? a : ""
        });
      }
    }, EE = US.react_stack_bottom_frame.bind(
      US
    ), CS = {
      react_stack_bottom_frame: function(e, t, a) {
        try {
          a.componentWillUnmount();
        } catch (i) {
          He(e, t, i);
        }
      }
    }, HS = CS.react_stack_bottom_frame.bind(
      CS
    ), NS = {
      react_stack_bottom_frame: function(e) {
        e.resourceKind != null && console.error(
          "Expected only SimpleEffects when enableUseEffectCRUDOverload is disabled, got %s",
          e.resourceKind
        );
        var t = e.create;
        return e = e.inst, t = t(), e.destroy = t;
      }
    }, AE = NS.react_stack_bottom_frame.bind(NS), BS = {
      react_stack_bottom_frame: function(e, t, a) {
        try {
          a();
        } catch (i) {
          He(e, t, i);
        }
      }
    }, RE = BS.react_stack_bottom_frame.bind(BS), YS = {
      react_stack_bottom_frame: function(e) {
        var t = e._init;
        return t(e._payload);
      }
    }, ls = YS.react_stack_bottom_frame.bind(YS), oy = null, Pp = 0, at = null, L1, qS = L1 = !1, wS = {}, GS = {}, XS = {};
    C = function(e, t, a) {
      if (a !== null && typeof a == "object" && a._store && (!a._store.validated && a.key == null || a._store.validated === 2)) {
        if (typeof a._store != "object")
          throw Error(
            "React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue."
          );
        a._store.validated = 1;
        var i = he(e), o = i || "null";
        if (!wS[o]) {
          wS[o] = !0, a = a._owner, e = e._debugOwner;
          var f = "";
          e && typeof e.tag == "number" && (o = he(e)) && (f = `

Check the render method of \`` + o + "`."), f || i && (f = `

Check the top-level render call using <` + i + ">.");
          var d = "";
          a != null && e !== a && (i = null, typeof a.tag == "number" ? i = he(a) : typeof a.name == "string" && (i = a.name), i && (d = " It was passed a child from " + i + ".")), ue(t, function() {
            console.error(
              'Each child in a list should have a unique "key" prop.%s%s See https://react.dev/link/warning-keys for more information.',
              f,
              d
            );
          });
        }
      }
    };
    var fy = Qs(!0), VS = Qs(!1), pi = fe(null), Vc = null, sy = 1, e0 = 2, pa = fe(0), LS = {}, jS = /* @__PURE__ */ new Set(), QS = /* @__PURE__ */ new Set(), ZS = /* @__PURE__ */ new Set(), JS = /* @__PURE__ */ new Set(), KS = /* @__PURE__ */ new Set(), kS = /* @__PURE__ */ new Set(), $S = /* @__PURE__ */ new Set(), WS = /* @__PURE__ */ new Set(), FS = /* @__PURE__ */ new Set(), IS = /* @__PURE__ */ new Set();
    Object.freeze(LS);
    var j1 = {
      enqueueSetState: function(e, t, a) {
        e = e._reactInternals;
        var i = Pa(e), o = Yu(i);
        o.payload = t, a != null && (pm(a), o.callback = a), t = ru(e, o, i), t !== null && (gl(t, e, i), dc(t, e, i)), $e(e, i);
      },
      enqueueReplaceState: function(e, t, a) {
        e = e._reactInternals;
        var i = Pa(e), o = Yu(i);
        o.tag = gS, o.payload = t, a != null && (pm(a), o.callback = a), t = ru(e, o, i), t !== null && (gl(t, e, i), dc(t, e, i)), $e(e, i);
      },
      enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var a = Pa(e), i = Yu(a);
        i.tag = vS, t != null && (pm(t), i.callback = t), t = ru(e, i, a), t !== null && (gl(t, e, a), dc(t, e, a)), re !== null && typeof re.markForceUpdateScheduled == "function" && re.markForceUpdateScheduled(e, a);
      }
    }, Q1 = typeof reportError == "function" ? reportError : function(e) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var t = new window.ErrorEvent("error", {
          bubbles: !0,
          cancelable: !0,
          message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
          error: e
        });
        if (!window.dispatchEvent(t)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", e);
        return;
      }
      console.error(e);
    }, ry = null, Z1 = null, PS = Error(
      "This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue."
    ), Oa = !1, eT = {}, tT = {}, lT = {}, aT = {}, dy = !1, nT = {}, J1 = {}, K1 = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    }, uT = !1, iT = null;
    iT = /* @__PURE__ */ new Set();
    var Qo = !1, Kl = !1, k1 = !1, cT = typeof WeakSet == "function" ? WeakSet : Set, Ma = null, hy = null, yy = null, la = null, lu = !1, Pi = null, t0 = 8192, DE = {
      getCacheForType: function(e) {
        var t = el(ya), a = t.data.get(e);
        return a === void 0 && (a = e(), t.data.set(e, a)), a;
      },
      getOwner: function() {
        return Rn;
      }
    };
    if (typeof Symbol == "function" && Symbol.for) {
      var l0 = Symbol.for;
      l0("selector.component"), l0("selector.has_pseudo_class"), l0("selector.role"), l0("selector.test_id"), l0("selector.text");
    }
    var zE = [], OE = typeof WeakMap == "function" ? WeakMap : Map, Tu = 0, Mn = 2, ec = 4, Zo = 0, a0 = 1, my = 2, $1 = 3, Xr = 4, iv = 6, oT = 5, wt = Tu, tl = null, ft = null, ht = 0, au = 0, n0 = 1, Vr = 2, u0 = 3, fT = 4, W1 = 5, py = 6, i0 = 7, F1 = 8, Lr = 9, Qt = au, Eu = null, as = !1, gy = !1, I1 = !1, Lc = 0, ql = Zo, ns = 0, us = 0, P1 = 0, Au = 0, jr = 0, c0 = null, xn = null, cv = !1, eb = 0, sT = 300, ov = 1 / 0, rT = 500, o0 = null, is = null, ME = 0, xE = 1, _E = 2, Qr = 0, dT = 1, hT = 2, yT = 3, UE = 4, tb = 5, La = 0, cs = null, vy = null, os = 0, lb = 0, ab = null, mT = null, CE = 50, f0 = 0, nb = null, ub = !1, fv = !1, HE = 50, Zr = 0, s0 = null, by = !1, sv = null, pT = !1, gT = /* @__PURE__ */ new Set(), NE = {}, rv = null, Sy = null, ib = !1, cb = !1, dv = !1, ob = !1, Jr = 0, fb = {};
    (function() {
      for (var e = 0; e < z1.length; e++) {
        var t = z1[e], a = t.toLowerCase();
        t = t[0].toUpperCase() + t.slice(1), iu(a, "on" + t);
      }
      iu(tS, "onAnimationEnd"), iu(lS, "onAnimationIteration"), iu(aS, "onAnimationStart"), iu("dblclick", "onDoubleClick"), iu("focusin", "onFocus"), iu("focusout", "onBlur"), iu(rE, "onTransitionRun"), iu(dE, "onTransitionStart"), iu(hE, "onTransitionCancel"), iu(nS, "onTransitionEnd");
    })(), Na("onMouseEnter", ["mouseout", "mouseover"]), Na("onMouseLeave", ["mouseout", "mouseover"]), Na("onPointerEnter", ["pointerout", "pointerover"]), Na("onPointerLeave", ["pointerout", "pointerover"]), Xe(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ), Xe(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ), Xe("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]), Xe(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ), Xe(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ), Xe(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var r0 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), sb = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(r0)
    ), hv = "_reactListening" + Math.random().toString(36).slice(2), vT = !1, bT = !1, yv = !1, ST = !1, mv = !1, pv = !1, TT = !1, gv = {}, BE = /\r\n?/g, YE = /\u0000|\uFFFD/g, Kr = "http://www.w3.org/1999/xlink", rb = "http://www.w3.org/XML/1998/namespace", qE = "javascript:throw new Error('React form unexpectedly submitted.')", wE = "suppressHydrationWarning", vv = "$", bv = "/$", Jo = "$?", d0 = "$!", GE = 1, XE = 2, VE = 4, db = "F!", ET = "F", AT = "complete", LE = "style", Ko = 0, Ty = 1, Sv = 2, hb = null, yb = null, RT = { dialog: !0, webview: !0 }, mb = null, DT = typeof setTimeout == "function" ? setTimeout : void 0, jE = typeof clearTimeout == "function" ? clearTimeout : void 0, kr = -1, zT = typeof Promise == "function" ? Promise : void 0, QE = typeof queueMicrotask == "function" ? queueMicrotask : typeof zT < "u" ? function(e) {
      return zT.resolve(null).then(e).catch(lp);
    } : DT, pb = null, $r = 0, h0 = 1, OT = 2, MT = 3, gi = 4, vi = /* @__PURE__ */ new Map(), xT = /* @__PURE__ */ new Set(), ko = qe.d;
    qe.d = {
      f: function() {
        var e = ko.f(), t = Ao();
        return e || t;
      },
      r: function(e) {
        var t = _l(e);
        t !== null && t.tag === 5 && t.type === "form" ? hm(t) : ko.r(e);
      },
      D: function(e) {
        ko.D(e), Ag("dns-prefetch", e, null);
      },
      C: function(e, t) {
        ko.C(e, t), Ag("preconnect", e, t);
      },
      L: function(e, t, a) {
        ko.L(e, t, a);
        var i = Ey;
        if (i && e && t) {
          var o = 'link[rel="preload"][as="' + Ct(t) + '"]';
          t === "image" && a && a.imageSrcSet ? (o += '[imagesrcset="' + Ct(
            a.imageSrcSet
          ) + '"]', typeof a.imageSizes == "string" && (o += '[imagesizes="' + Ct(
            a.imageSizes
          ) + '"]')) : o += '[href="' + Ct(e) + '"]';
          var f = o;
          switch (t) {
            case "style":
              f = Oc(e);
              break;
            case "script":
              f = _o(e);
          }
          vi.has(f) || (e = Ie(
            {
              rel: "preload",
              href: t === "image" && a && a.imageSrcSet ? void 0 : e,
              as: t
            },
            a
          ), vi.set(f, e), i.querySelector(o) !== null || t === "style" && i.querySelector(
            ai(f)
          ) || t === "script" && i.querySelector(Uo(f)) || (t = i.createElement("link"), bl(t, "link", e), $t(t), i.head.appendChild(t)));
        }
      },
      m: function(e, t) {
        ko.m(e, t);
        var a = Ey;
        if (a && e) {
          var i = t && typeof t.as == "string" ? t.as : "script", o = 'link[rel="modulepreload"][as="' + Ct(i) + '"][href="' + Ct(e) + '"]', f = o;
          switch (i) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              f = _o(e);
          }
          if (!vi.has(f) && (e = Ie({ rel: "modulepreload", href: e }, t), vi.set(f, e), a.querySelector(o) === null)) {
            switch (i) {
              case "audioworklet":
              case "paintworklet":
              case "serviceworker":
              case "sharedworker":
              case "worker":
              case "script":
                if (a.querySelector(Uo(f)))
                  return;
            }
            i = a.createElement("link"), bl(i, "link", e), $t(i), a.head.appendChild(i);
          }
        }
      },
      X: function(e, t) {
        ko.X(e, t);
        var a = Ey;
        if (a && e) {
          var i = Vl(a).hoistableScripts, o = _o(e), f = i.get(o);
          f || (f = a.querySelector(
            Uo(o)
          ), f || (e = Ie({ src: e, async: !0 }, t), (t = vi.get(o)) && sp(e, t), f = a.createElement("script"), $t(f), bl(f, "link", e), a.head.appendChild(f)), f = {
            type: "script",
            instance: f,
            count: 1,
            state: null
          }, i.set(o, f));
        }
      },
      S: function(e, t, a) {
        ko.S(e, t, a);
        var i = Ey;
        if (i && e) {
          var o = Vl(i).hoistableStyles, f = Oc(e);
          t = t || "default";
          var d = o.get(f);
          if (!d) {
            var h = { loading: $r, preload: null };
            if (d = i.querySelector(
              ai(f)
            ))
              h.loading = h0 | gi;
            else {
              e = Ie(
                {
                  rel: "stylesheet",
                  href: e,
                  "data-precedence": t
                },
                a
              ), (a = vi.get(f)) && fp(e, a);
              var b = d = i.createElement("link");
              $t(b), bl(b, "link", e), b._p = new Promise(function(T, q) {
                b.onload = T, b.onerror = q;
              }), b.addEventListener("load", function() {
                h.loading |= h0;
              }), b.addEventListener("error", function() {
                h.loading |= OT;
              }), h.loading |= gi, Dh(d, t, i);
            }
            d = {
              type: "stylesheet",
              instance: d,
              count: 1,
              state: h
            }, o.set(f, d);
          }
        }
      },
      M: function(e, t) {
        ko.M(e, t);
        var a = Ey;
        if (a && e) {
          var i = Vl(a).hoistableScripts, o = _o(e), f = i.get(o);
          f || (f = a.querySelector(
            Uo(o)
          ), f || (e = Ie({ src: e, async: !0, type: "module" }, t), (t = vi.get(o)) && sp(e, t), f = a.createElement("script"), $t(f), bl(f, "link", e), a.head.appendChild(f)), f = {
            type: "script",
            instance: f,
            count: 1,
            state: null
          }, i.set(o, f));
        }
      }
    };
    var Ey = typeof document > "u" ? null : document, Tv = null, y0 = null, gb = null, Ev = null, Wr = m1, m0 = {
      $$typeof: In,
      Provider: null,
      Consumer: null,
      _currentValue: Wr,
      _currentValue2: Wr,
      _threadCount: 0
    }, _T = "%c%s%c ", UT = "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", CT = "", Av = " ", ZE = Function.prototype.bind, HT = !1, NT = null, BT = null, YT = null, qT = null, wT = null, GT = null, XT = null, VT = null, LT = null;
    NT = function(e, t, a, i) {
      t = E(e, t), t !== null && (a = p(t.memoizedState, a, 0, i), t.memoizedState = a, t.baseState = a, e.memoizedProps = Ie({}, e.memoizedProps), a = Ja(e, 2), a !== null && gl(a, e, 2));
    }, BT = function(e, t, a) {
      t = E(e, t), t !== null && (a = v(t.memoizedState, a, 0), t.memoizedState = a, t.baseState = a, e.memoizedProps = Ie({}, e.memoizedProps), a = Ja(e, 2), a !== null && gl(a, e, 2));
    }, YT = function(e, t, a, i) {
      t = E(e, t), t !== null && (a = A(t.memoizedState, a, i), t.memoizedState = a, t.baseState = a, e.memoizedProps = Ie({}, e.memoizedProps), a = Ja(e, 2), a !== null && gl(a, e, 2));
    }, qT = function(e, t, a) {
      e.pendingProps = p(e.memoizedProps, t, 0, a), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Ja(e, 2), t !== null && gl(t, e, 2);
    }, wT = function(e, t) {
      e.pendingProps = v(e.memoizedProps, t, 0), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Ja(e, 2), t !== null && gl(t, e, 2);
    }, GT = function(e, t, a) {
      e.pendingProps = A(
        e.memoizedProps,
        t,
        a
      ), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Ja(e, 2), t !== null && gl(t, e, 2);
    }, XT = function(e) {
      var t = Ja(e, 2);
      t !== null && gl(t, e, 2);
    }, VT = function(e) {
      X = e;
    }, LT = function(e) {
      O = e;
    };
    var Rv = !0, Dv = null, vb = !1, fs = null, ss = null, rs = null, p0 = /* @__PURE__ */ new Map(), g0 = /* @__PURE__ */ new Map(), ds = [], JE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    ), zv = null;
    if (gr.prototype.render = Uh.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null) throw Error("Cannot update an unmounted root.");
      var a = arguments;
      typeof a[1] == "function" ? console.error(
        "does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."
      ) : Me(a[1]) ? console.error(
        "You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root."
      ) : typeof a[1] < "u" && console.error(
        "You passed a second argument to root.render(...) but it only accepts one argument."
      ), a = e;
      var i = t.current, o = Pa(i);
      qt(i, o, a, t, null, null);
    }, gr.prototype.unmount = Uh.prototype.unmount = function() {
      var e = arguments;
      if (typeof e[0] == "function" && console.error(
        "does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."
      ), e = this._internalRoot, e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        (wt & (Mn | ec)) !== Tu && console.error(
          "Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."
        ), qt(e.current, 2, null, e, null, null), Ao(), t[Bc] = null;
      }
    }, gr.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var t = lc();
        e = { blockedOn: null, target: e, priority: t };
        for (var a = 0; a < ds.length && t !== 0 && t < ds[a].priority; a++) ;
        ds.splice(a, 0, e), a === 0 && xg(e);
      }
    }, function() {
      var e = vr.version;
      if (e !== "19.1.1")
        throw Error(
          `Incompatible React versions: The "react" and "react-dom" packages must have the exact same version. Instead got:
  - react:      ` + (e + `
  - react-dom:  19.1.1
Learn more: https://react.dev/warnings/version-mismatch`)
        );
    }(), typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error(
      "React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills"
    ), qe.findDOMNode = function(e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function" ? Error("Unable to find node on an unmounted component.") : (e = Object.keys(e).join(","), Error(
          "Argument appears to not be a ReactComponent. Keys: " + e
        ));
      return e = Ae(t), e = e !== null ? Jt(e) : null, e = e === null ? null : e.stateNode, e;
    }, !function() {
      var e = {
        bundleType: 1,
        version: "19.1.1",
        rendererPackageName: "react-dom",
        currentDispatcherRef: L,
        reconcilerVersion: "19.1.1"
      };
      return e.overrideHookState = NT, e.overrideHookStateDeletePath = BT, e.overrideHookStateRenamePath = YT, e.overrideProps = qT, e.overridePropsDeletePath = wT, e.overridePropsRenamePath = GT, e.scheduleUpdate = XT, e.setErrorHandler = VT, e.setSuspenseHandler = LT, e.scheduleRefresh = ce, e.scheduleRoot = J, e.setRefreshHandler = Pe, e.getCurrentFiber = r1, e.getLaneLabelMap = d1, e.injectProfilingHooks = Yt, dt(e);
    }() && R && window.top === window.self && (-1 < navigator.userAgent.indexOf("Chrome") && navigator.userAgent.indexOf("Edge") === -1 || -1 < navigator.userAgent.indexOf("Firefox"))) {
      var jT = window.location.protocol;
      /^(https?|file):$/.test(jT) && console.info(
        "%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools" + (jT === "file:" ? `
You might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq` : ""),
        "font-weight:bold"
      );
    }
    T0.createRoot = function(e, t) {
      if (!Me(e))
        throw Error("Target container is not a DOM element.");
      Cg(e);
      var a = !1, i = "", o = gm, f = cg, d = wd, h = null;
      return t != null && (t.hydrate ? console.warn(
        "hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead."
      ) : typeof t == "object" && t !== null && t.$$typeof === _c && console.error(
        `You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:

  let root = createRoot(domContainer);
  root.render(<App />);`
      ), t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (f = t.onCaughtError), t.onRecoverableError !== void 0 && (d = t.onRecoverableError), t.unstable_transitionCallbacks !== void 0 && (h = t.unstable_transitionCallbacks)), t = hp(
        e,
        1,
        !1,
        null,
        null,
        a,
        i,
        o,
        f,
        d,
        h,
        null
      ), e[Bc] = t.current, $m(e), new Uh(t);
    }, T0.hydrateRoot = function(e, t, a) {
      if (!Me(e))
        throw Error("Target container is not a DOM element.");
      Cg(e), t === void 0 && console.error(
        "Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)"
      );
      var i = !1, o = "", f = gm, d = cg, h = wd, b = null, T = null;
      return a != null && (a.unstable_strictMode === !0 && (i = !0), a.identifierPrefix !== void 0 && (o = a.identifierPrefix), a.onUncaughtError !== void 0 && (f = a.onUncaughtError), a.onCaughtError !== void 0 && (d = a.onCaughtError), a.onRecoverableError !== void 0 && (h = a.onRecoverableError), a.unstable_transitionCallbacks !== void 0 && (b = a.unstable_transitionCallbacks), a.formState !== void 0 && (T = a.formState)), t = hp(
        e,
        1,
        !0,
        t,
        a ?? null,
        i,
        o,
        f,
        d,
        h,
        b,
        T
      ), t.context = yp(null), a = t.current, i = Pa(a), i = it(i), o = Yu(i), o.callback = null, ru(a, o, i), a = i, t.current.lanes = a, Ua(t, a), $n(t), e[Bc] = t.current, $m(e), new gr(t);
    }, T0.version = "19.1.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  }()), T0;
}
var IT;
function uA() {
  if (IT) return Mv.exports;
  IT = 1;
  function E() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) {
      if (process.env.NODE_ENV !== "production")
        throw new Error("^_^");
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(E);
      } catch (p) {
        console.error(p);
      }
    }
  }
  return process.env.NODE_ENV === "production" ? (E(), Mv.exports = aA()) : Mv.exports = nA(), Mv.exports;
}
var iA = uA();
const cA = /* @__PURE__ */ FE(iA);
function oA(E, p) {
  for (var A = 0; A < p.length; A++) {
    var m = p[A];
    m.enumerable = m.enumerable || !1, m.configurable = !0, "value" in m && (m.writable = !0), Object.defineProperty(E, m.key, m);
  }
}
function fA(E, p, A) {
  return p && oA(E.prototype, p), E;
}
/*!
 * Observer 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var ja, jv, Ou, ys, ms, My, b2, Fr, _0, S2, Fo, tc, T2, E2 = function() {
  return ja || typeof window < "u" && (ja = window.gsap) && ja.registerPlugin && ja;
}, A2 = 1, Oy = [], mt = [], Zc = [], U0 = Date.now, Mb = function(p, A) {
  return A;
}, sA = function() {
  var p = _0.core, A = p.bridge || {}, m = p._scrollers, v = p._proxies;
  m.push.apply(m, mt), v.push.apply(v, Zc), mt = m, Zc = v, Mb = function(X, C) {
    return A[X](C);
  };
}, ps = function(p, A) {
  return ~Zc.indexOf(p) && Zc[Zc.indexOf(p) + 1][A];
}, C0 = function(p) {
  return !!~S2.indexOf(p);
}, Un = function(p, A, m, v, O) {
  return p.addEventListener(A, m, {
    passive: v !== !1,
    capture: !!O
  });
}, _n = function(p, A, m, v) {
  return p.removeEventListener(A, m, !!v);
}, _v = "scrollLeft", Uv = "scrollTop", xb = function() {
  return Fo && Fo.isPressed || mt.cache++;
}, $v = function(p, A) {
  var m = function v(O) {
    if (O || O === 0) {
      A2 && (Ou.history.scrollRestoration = "manual");
      var X = Fo && Fo.isPressed;
      O = v.v = Math.round(O) || (Fo && Fo.iOS ? 1 : 0), p(O), v.cacheID = mt.cache, X && Mb("ss", O);
    } else (A || mt.cache !== v.cacheID || Mb("ref")) && (v.cacheID = mt.cache, v.v = p());
    return v.v + v.offset;
  };
  return m.offset = 0, p && m;
}, Bn = {
  s: _v,
  p: "left",
  p2: "Left",
  os: "right",
  os2: "Right",
  d: "width",
  d2: "Width",
  a: "x",
  sc: $v(function(E) {
    return arguments.length ? Ou.scrollTo(E, va.sc()) : Ou.pageXOffset || ys[_v] || ms[_v] || My[_v] || 0;
  })
}, va = {
  s: Uv,
  p: "top",
  p2: "Top",
  os: "bottom",
  os2: "Bottom",
  d: "height",
  d2: "Height",
  a: "y",
  op: Bn,
  sc: $v(function(E) {
    return arguments.length ? Ou.scrollTo(Bn.sc(), E) : Ou.pageYOffset || ys[Uv] || ms[Uv] || My[Uv] || 0;
  })
}, nu = function(p, A) {
  return (A && A._ctx && A._ctx.selector || ja.utils.toArray)(p)[0] || (typeof p == "string" && ja.config().nullTargetWarn !== !1 ? console.warn("Element not found:", p) : null);
}, rA = function(p, A) {
  for (var m = A.length; m--; )
    if (A[m] === p || A[m].contains(p))
      return !0;
  return !1;
}, gs = function(p, A) {
  var m = A.s, v = A.sc;
  C0(p) && (p = ys.scrollingElement || ms);
  var O = mt.indexOf(p), X = v === va.sc ? 1 : 2;
  !~O && (O = mt.push(p) - 1), mt[O + X] || Un(p, "scroll", xb);
  var C = mt[O + X], G = C || (mt[O + X] = $v(ps(p, m), !0) || (C0(p) ? v : $v(function(de) {
    return arguments.length ? p[m] = de : p[m];
  })));
  return G.target = p, C || (G.smooth = ja.getProperty(p, "scrollBehavior") === "smooth"), G;
}, _b = function(p, A, m) {
  var v = p, O = p, X = U0(), C = X, G = A || 50, de = Math.max(500, G * 3), ye = function(ce, Pe) {
    var Me = U0();
    Pe || Me - X > G ? (O = v, v = ce, C = X, X = Me) : m ? v += ce : v = O + (ce - O) / (Me - C) * (X - C);
  }, pe = function() {
    O = v = m ? 0 : v, C = X = 0;
  }, P = function(ce) {
    var Pe = C, Me = O, Ye = U0();
    return (ce || ce === 0) && ce !== v && ye(ce), X === C || Ye - C > de ? 0 : (v + (m ? Me : -Me)) / ((m ? Ye : X) - Pe) * 1e3;
  };
  return {
    update: ye,
    reset: pe,
    getVelocity: P
  };
}, E0 = function(p, A) {
  return A && !p._gsapAllow && p.preventDefault(), p.changedTouches ? p.changedTouches[0] : p;
}, PT = function(p) {
  var A = Math.max.apply(Math, p), m = Math.min.apply(Math, p);
  return Math.abs(A) >= Math.abs(m) ? A : m;
}, R2 = function() {
  _0 = ja.core.globals().ScrollTrigger, _0 && _0.core && sA();
}, D2 = function(p) {
  return ja = p || E2(), !jv && ja && typeof document < "u" && document.body && (Ou = window, ys = document, ms = ys.documentElement, My = ys.body, S2 = [Ou, ys, ms, My], ja.utils.clamp, T2 = ja.core.context || function() {
  }, Fr = "onpointerenter" in My ? "pointer" : "mouse", b2 = $l.isTouch = Ou.matchMedia && Ou.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in Ou || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, tc = $l.eventTypes = ("ontouchstart" in ms ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in ms ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
    return A2 = 0;
  }, 500), R2(), jv = 1), jv;
};
Bn.op = va;
mt.cache = 0;
var $l = /* @__PURE__ */ function() {
  function E(A) {
    this.init(A);
  }
  var p = E.prototype;
  return p.init = function(m) {
    jv || D2(ja) || console.warn("Please gsap.registerPlugin(Observer)"), _0 || R2();
    var v = m.tolerance, O = m.dragMinimum, X = m.type, C = m.target, G = m.lineHeight, de = m.debounce, ye = m.preventDefault, pe = m.onStop, P = m.onStopDelay, J = m.ignore, ce = m.wheelSpeed, Pe = m.event, Me = m.onDragStart, Ye = m.onDragEnd, rt = m.onDrag, et = m.onPress, Ae = m.onRelease, Jt = m.onRight, Ge = m.onLeft, oe = m.onUp, Et = m.onDown, he = m.onChangeX, fe = m.onChangeY, Ce = m.onChange, le = m.onToggleX, Gt = m.onToggleY, gt = m.onHover, vt = m.onHoverEnd, M = m.onMove, j = m.ignoreCheck, I = m.isNormalizer, se = m.onGestureStart, S = m.onGestureEnd, ne = m.onWheel, ae = m.onEnable, Se = m.onDisable, xe = m.onClick, dt = m.scrollSpeed, Oe = m.capture, Yt = m.allowClicks, nt = m.lockAxis, At = m.onLockAxis;
    this.target = C = nu(C) || ms, this.vars = m, J && (J = ja.utils.toArray(J)), v = v || 1e-9, O = O || 0, ce = ce || 1, dt = dt || 1, X = X || "wheel,touch,pointer", de = de !== !1, G || (G = parseFloat(Ou.getComputedStyle(My).lineHeight) || 22);
    var Al, fl, wl, $e, It, ba, Rl, V = this, Gl = 0, Yn = 0, qn = m.passive || !ye && m.passive !== !1, Xt = gs(C, Bn), rn = gs(C, va), Ua = Xt(), Ei = rn(), Dl = ~X.indexOf("touch") && !~X.indexOf("pointer") && tc[0] === "pointerdown", Ca = C0(C), it = C.ownerDocument || ys, zl = [0, 0, 0], Kt = [0, 0, 0], dn = 0, lc = function() {
      return dn = U0();
    }, hl = function(_e, Ue) {
      return (V.event = _e) && J && rA(_e.target, J) || Ue && Dl && _e.pointerType !== "touch" || j && j(_e, Ue);
    }, uu = function() {
      V._vx.reset(), V._vy.reset(), fl.pause(), pe && pe(V);
    }, Xl = function() {
      var _e = V.deltaX = PT(zl), Ue = V.deltaY = PT(Kt), te = Math.abs(_e) >= v, Te = Math.abs(Ue) >= v;
      Ce && (te || Te) && Ce(V, _e, Ue, zl, Kt), te && (Jt && V.deltaX > 0 && Jt(V), Ge && V.deltaX < 0 && Ge(V), he && he(V), le && V.deltaX < 0 != Gl < 0 && le(V), Gl = V.deltaX, zl[0] = zl[1] = zl[2] = 0), Te && (Et && V.deltaY > 0 && Et(V), oe && V.deltaY < 0 && oe(V), fe && fe(V), Gt && V.deltaY < 0 != Yn < 0 && Gt(V), Yn = V.deltaY, Kt[0] = Kt[1] = Kt[2] = 0), ($e || wl) && (M && M(V), wl && (Me && wl === 1 && Me(V), rt && rt(V), wl = 0), $e = !1), ba && !(ba = !1) && At && At(V), It && (ne(V), It = !1), Al = 0;
    }, _l = function(_e, Ue, te) {
      zl[te] += _e, Kt[te] += Ue, V._vx.update(_e), V._vy.update(Ue), de ? Al || (Al = requestAnimationFrame(Xl)) : Xl();
    }, Ha = function(_e, Ue) {
      nt && !Rl && (V.axis = Rl = Math.abs(_e) > Math.abs(Ue) ? "x" : "y", ba = !0), Rl !== "y" && (zl[2] += _e, V._vx.update(_e, !0)), Rl !== "x" && (Kt[2] += Ue, V._vy.update(Ue, !0)), de ? Al || (Al = requestAnimationFrame(Xl)) : Xl();
    }, Vl = function(_e) {
      if (!hl(_e, 1)) {
        _e = E0(_e, ye);
        var Ue = _e.clientX, te = _e.clientY, Te = Ue - V.x, Ee = te - V.y, Be = V.isDragging;
        V.x = Ue, V.y = te, (Be || (Te || Ee) && (Math.abs(V.startX - Ue) >= O || Math.abs(V.startY - te) >= O)) && (wl = Be ? 2 : 1, Be || (V.isDragging = !0), Ha(Te, Ee));
      }
    }, $t = V.onPress = function(Ve) {
      hl(Ve, 1) || Ve && Ve.button || (V.axis = Rl = null, fl.pause(), V.isPressed = !0, Ve = E0(Ve), Gl = Yn = 0, V.startX = V.x = Ve.clientX, V.startY = V.y = Ve.clientY, V._vx.reset(), V._vy.reset(), Un(I ? C : it, tc[1], Vl, qn, !0), V.deltaX = V.deltaY = 0, et && et(V));
    }, Xe = V.onRelease = function(Ve) {
      if (!hl(Ve, 1)) {
        _n(I ? C : it, tc[1], Vl, !0);
        var _e = !isNaN(V.y - V.startY), Ue = V.isDragging, te = Ue && (Math.abs(V.x - V.startX) > 3 || Math.abs(V.y - V.startY) > 3), Te = E0(Ve);
        !te && _e && (V._vx.reset(), V._vy.reset(), ye && Yt && ja.delayedCall(0.08, function() {
          if (U0() - dn > 300 && !Ve.defaultPrevented) {
            if (Ve.target.click)
              Ve.target.click();
            else if (it.createEvent) {
              var Ee = it.createEvent("MouseEvents");
              Ee.initMouseEvent("click", !0, !0, Ou, 1, Te.screenX, Te.screenY, Te.clientX, Te.clientY, !1, !1, !1, !1, 0, null), Ve.target.dispatchEvent(Ee);
            }
          }
        })), V.isDragging = V.isGesturing = V.isPressed = !1, pe && Ue && !I && fl.restart(!0), wl && Xl(), Ye && Ue && Ye(V), Ae && Ae(V, te);
      }
    }, Na = function(_e) {
      return _e.touches && _e.touches.length > 1 && (V.isGesturing = !0) && se(_e, V.isDragging);
    }, Ul = function() {
      return (V.isGesturing = !1) || S(V);
    }, Ll = function(_e) {
      if (!hl(_e)) {
        var Ue = Xt(), te = rn();
        _l((Ue - Ua) * dt, (te - Ei) * dt, 1), Ua = Ue, Ei = te, pe && fl.restart(!0);
      }
    }, Qa = function(_e) {
      if (!hl(_e)) {
        _e = E0(_e, ye), ne && (It = !0);
        var Ue = (_e.deltaMode === 1 ? G : _e.deltaMode === 2 ? Ou.innerHeight : 1) * ce;
        _l(_e.deltaX * Ue, _e.deltaY * Ue, 0), pe && !I && fl.restart(!0);
      }
    }, hn = function(_e) {
      if (!hl(_e)) {
        var Ue = _e.clientX, te = _e.clientY, Te = Ue - V.x, Ee = te - V.y;
        V.x = Ue, V.y = te, $e = !0, pe && fl.restart(!0), (Te || Ee) && Ha(Te, Ee);
      }
    }, wn = function(_e) {
      V.event = _e, gt(V);
    }, Ol = function(_e) {
      V.event = _e, vt(V);
    }, Mu = function(_e) {
      return hl(_e) || E0(_e, ye) && xe(V);
    };
    fl = V._dc = ja.delayedCall(P || 0.25, uu).pause(), V.deltaX = V.deltaY = 0, V._vx = _b(0, 50, !0), V._vy = _b(0, 50, !0), V.scrollX = Xt, V.scrollY = rn, V.isDragging = V.isGesturing = V.isPressed = !1, T2(this), V.enable = function(Ve) {
      return V.isEnabled || (Un(Ca ? it : C, "scroll", xb), X.indexOf("scroll") >= 0 && Un(Ca ? it : C, "scroll", Ll, qn, Oe), X.indexOf("wheel") >= 0 && Un(C, "wheel", Qa, qn, Oe), (X.indexOf("touch") >= 0 && b2 || X.indexOf("pointer") >= 0) && (Un(C, tc[0], $t, qn, Oe), Un(it, tc[2], Xe), Un(it, tc[3], Xe), Yt && Un(C, "click", lc, !0, !0), xe && Un(C, "click", Mu), se && Un(it, "gesturestart", Na), S && Un(it, "gestureend", Ul), gt && Un(C, Fr + "enter", wn), vt && Un(C, Fr + "leave", Ol), M && Un(C, Fr + "move", hn)), V.isEnabled = !0, V.isDragging = V.isGesturing = V.isPressed = $e = wl = !1, V._vx.reset(), V._vy.reset(), Ua = Xt(), Ei = rn(), Ve && Ve.type && $t(Ve), ae && ae(V)), V;
    }, V.disable = function() {
      V.isEnabled && (Oy.filter(function(Ve) {
        return Ve !== V && C0(Ve.target);
      }).length || _n(Ca ? it : C, "scroll", xb), V.isPressed && (V._vx.reset(), V._vy.reset(), _n(I ? C : it, tc[1], Vl, !0)), _n(Ca ? it : C, "scroll", Ll, Oe), _n(C, "wheel", Qa, Oe), _n(C, tc[0], $t, Oe), _n(it, tc[2], Xe), _n(it, tc[3], Xe), _n(C, "click", lc, !0), _n(C, "click", Mu), _n(it, "gesturestart", Na), _n(it, "gestureend", Ul), _n(C, Fr + "enter", wn), _n(C, Fr + "leave", Ol), _n(C, Fr + "move", hn), V.isEnabled = V.isPressed = V.isDragging = !1, Se && Se(V));
    }, V.kill = V.revert = function() {
      V.disable();
      var Ve = Oy.indexOf(V);
      Ve >= 0 && Oy.splice(Ve, 1), Fo === V && (Fo = 0);
    }, Oy.push(V), I && C0(C) && (Fo = V), V.enable(Pe);
  }, fA(E, [{
    key: "velocityX",
    get: function() {
      return this._vx.getVelocity();
    }
  }, {
    key: "velocityY",
    get: function() {
      return this._vy.getVelocity();
    }
  }]), E;
}();
$l.version = "3.13.0";
$l.create = function(E) {
  return new $l(E);
};
$l.register = D2;
$l.getAll = function() {
  return Oy.slice();
};
$l.getById = function(E) {
  return Oy.filter(function(p) {
    return p.vars.id === E;
  })[0];
};
E2() && ja.registerPlugin($l);
/*!
 * ScrollTrigger 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var be, Dy, yt, ol, zu, Zt, wb, Wv, G0, H0, R0, Cv, on, t1, Ub, Hn, e2, t2, zy, z2, Tb, O2, Cn, Cb, M2, x2, hs, Hb, Gb, xy, Xb, Fv, Nb, Eb, Hv = 1, fn = Date.now, Ab = fn(), Ti = 0, D0 = 0, l2 = function(p, A, m) {
  var v = Du(p) && (p.substr(0, 6) === "clamp(" || p.indexOf("max") > -1);
  return m["_" + A + "Clamp"] = v, v ? p.substr(6, p.length - 7) : p;
}, a2 = function(p, A) {
  return A && (!Du(p) || p.substr(0, 6) !== "clamp(") ? "clamp(" + p + ")" : p;
}, dA = function E() {
  return D0 && requestAnimationFrame(E);
}, n2 = function() {
  return t1 = 1;
}, u2 = function() {
  return t1 = 0;
}, jc = function(p) {
  return p;
}, z0 = function(p) {
  return Math.round(p * 1e5) / 1e5 || 0;
}, _2 = function() {
  return typeof window < "u";
}, U2 = function() {
  return be || _2() && (be = window.gsap) && be.registerPlugin && be;
}, ad = function(p) {
  return !!~wb.indexOf(p);
}, C2 = function(p) {
  return (p === "Height" ? Xb : yt["inner" + p]) || zu["client" + p] || Zt["client" + p];
}, H2 = function(p) {
  return ps(p, "getBoundingClientRect") || (ad(p) ? function() {
    return kv.width = yt.innerWidth, kv.height = Xb, kv;
  } : function() {
    return Wo(p);
  });
}, hA = function(p, A, m) {
  var v = m.d, O = m.d2, X = m.a;
  return (X = ps(p, "getBoundingClientRect")) ? function() {
    return X()[v];
  } : function() {
    return (A ? C2(O) : p["client" + O]) || 0;
  };
}, yA = function(p, A) {
  return !A || ~Zc.indexOf(p) ? H2(p) : function() {
    return kv;
  };
}, Qc = function(p, A) {
  var m = A.s, v = A.d2, O = A.d, X = A.a;
  return Math.max(0, (m = "scroll" + v) && (X = ps(p, m)) ? X() - H2(p)()[O] : ad(p) ? (zu[m] || Zt[m]) - C2(v) : p[m] - p["offset" + v]);
}, Nv = function(p, A) {
  for (var m = 0; m < zy.length; m += 3)
    (!A || ~A.indexOf(zy[m + 1])) && p(zy[m], zy[m + 1], zy[m + 2]);
}, Du = function(p) {
  return typeof p == "string";
}, sn = function(p) {
  return typeof p == "function";
}, O0 = function(p) {
  return typeof p == "number";
}, Ir = function(p) {
  return typeof p == "object";
}, A0 = function(p, A, m) {
  return p && p.progress(A ? 0 : 1) && m && p.pause();
}, Rb = function(p, A) {
  if (p.enabled) {
    var m = p._ctx ? p._ctx.add(function() {
      return A(p);
    }) : A(p);
    m && m.totalTime && (p.callbackAnimation = m);
  }
}, Ay = Math.abs, N2 = "left", B2 = "top", Vb = "right", Lb = "bottom", ed = "width", td = "height", N0 = "Right", B0 = "Left", Y0 = "Top", q0 = "Bottom", aa = "padding", bi = "margin", Uy = "Width", jb = "Height", ga = "px", Si = function(p) {
  return yt.getComputedStyle(p);
}, mA = function(p) {
  var A = Si(p).position;
  p.style.position = A === "absolute" || A === "fixed" ? A : "relative";
}, i2 = function(p, A) {
  for (var m in A)
    m in p || (p[m] = A[m]);
  return p;
}, Wo = function(p, A) {
  var m = A && Si(p)[Ub] !== "matrix(1, 0, 0, 1, 0, 0)" && be.to(p, {
    x: 0,
    y: 0,
    xPercent: 0,
    yPercent: 0,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0
  }).progress(1), v = p.getBoundingClientRect();
  return m && m.progress(0).kill(), v;
}, Iv = function(p, A) {
  var m = A.d2;
  return p["offset" + m] || p["client" + m] || 0;
}, Y2 = function(p) {
  var A = [], m = p.labels, v = p.duration(), O;
  for (O in m)
    A.push(m[O] / v);
  return A;
}, pA = function(p) {
  return function(A) {
    return be.utils.snap(Y2(p), A);
  };
}, Qb = function(p) {
  var A = be.utils.snap(p), m = Array.isArray(p) && p.slice(0).sort(function(v, O) {
    return v - O;
  });
  return m ? function(v, O, X) {
    X === void 0 && (X = 1e-3);
    var C;
    if (!O)
      return A(v);
    if (O > 0) {
      for (v -= X, C = 0; C < m.length; C++)
        if (m[C] >= v)
          return m[C];
      return m[C - 1];
    } else
      for (C = m.length, v += X; C--; )
        if (m[C] <= v)
          return m[C];
    return m[0];
  } : function(v, O, X) {
    X === void 0 && (X = 1e-3);
    var C = A(v);
    return !O || Math.abs(C - v) < X || C - v < 0 == O < 0 ? C : A(O < 0 ? v - p : v + p);
  };
}, gA = function(p) {
  return function(A, m) {
    return Qb(Y2(p))(A, m.direction);
  };
}, Bv = function(p, A, m, v) {
  return m.split(",").forEach(function(O) {
    return p(A, O, v);
  });
}, _a = function(p, A, m, v, O) {
  return p.addEventListener(A, m, {
    passive: !v,
    capture: !!O
  });
}, xa = function(p, A, m, v) {
  return p.removeEventListener(A, m, !!v);
}, Yv = function(p, A, m) {
  m = m && m.wheelHandler, m && (p(A, "wheel", m), p(A, "touchmove", m));
}, c2 = {
  startColor: "green",
  endColor: "red",
  indent: 0,
  fontSize: "16px",
  fontWeight: "normal"
}, qv = {
  toggleActions: "play",
  anticipatePin: 0
}, Pv = {
  top: 0,
  left: 0,
  center: 0.5,
  bottom: 1,
  right: 1
}, Qv = function(p, A) {
  if (Du(p)) {
    var m = p.indexOf("="), v = ~m ? +(p.charAt(m - 1) + 1) * parseFloat(p.substr(m + 1)) : 0;
    ~m && (p.indexOf("%") > m && (v *= A / 100), p = p.substr(0, m - 1)), p = v + (p in Pv ? Pv[p] * A : ~p.indexOf("%") ? parseFloat(p) * A / 100 : parseFloat(p) || 0);
  }
  return p;
}, wv = function(p, A, m, v, O, X, C, G) {
  var de = O.startColor, ye = O.endColor, pe = O.fontSize, P = O.indent, J = O.fontWeight, ce = ol.createElement("div"), Pe = ad(m) || ps(m, "pinType") === "fixed", Me = p.indexOf("scroller") !== -1, Ye = Pe ? Zt : m, rt = p.indexOf("start") !== -1, et = rt ? de : ye, Ae = "border-color:" + et + ";font-size:" + pe + ";color:" + et + ";font-weight:" + J + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
  return Ae += "position:" + ((Me || G) && Pe ? "fixed;" : "absolute;"), (Me || G || !Pe) && (Ae += (v === va ? Vb : Lb) + ":" + (X + parseFloat(P)) + "px;"), C && (Ae += "box-sizing:border-box;text-align:left;width:" + C.offsetWidth + "px;"), ce._isStart = rt, ce.setAttribute("class", "gsap-marker-" + p + (A ? " marker-" + A : "")), ce.style.cssText = Ae, ce.innerText = A || A === 0 ? p + "-" + A : p, Ye.children[0] ? Ye.insertBefore(ce, Ye.children[0]) : Ye.appendChild(ce), ce._offset = ce["offset" + v.op.d2], Zv(ce, 0, v, rt), ce;
}, Zv = function(p, A, m, v) {
  var O = {
    display: "block"
  }, X = m[v ? "os2" : "p2"], C = m[v ? "p2" : "os2"];
  p._isFlipped = v, O[m.a + "Percent"] = v ? -100 : 0, O[m.a] = v ? "1px" : 0, O["border" + X + Uy] = 1, O["border" + C + Uy] = 0, O[m.p] = A + "px", be.set(p, O);
}, st = [], Bb = {}, X0, o2 = function() {
  return fn() - Ti > 34 && (X0 || (X0 = requestAnimationFrame(Io)));
}, Ry = function() {
  (!Cn || !Cn.isPressed || Cn.startX > Zt.clientWidth) && (mt.cache++, Cn ? X0 || (X0 = requestAnimationFrame(Io)) : Io(), Ti || ud("scrollStart"), Ti = fn());
}, Db = function() {
  x2 = yt.innerWidth, M2 = yt.innerHeight;
}, M0 = function(p) {
  mt.cache++, (p === !0 || !on && !O2 && !ol.fullscreenElement && !ol.webkitFullscreenElement && (!Cb || x2 !== yt.innerWidth || Math.abs(yt.innerHeight - M2) > yt.innerHeight * 0.25)) && Wv.restart(!0);
}, nd = {}, vA = [], q2 = function E() {
  return xa(pt, "scrollEnd", E) || Pr(!0);
}, ud = function(p) {
  return nd[p] && nd[p].map(function(A) {
    return A();
  }) || vA;
}, Ru = [], w2 = function(p) {
  for (var A = 0; A < Ru.length; A += 5)
    (!p || Ru[A + 4] && Ru[A + 4].query === p) && (Ru[A].style.cssText = Ru[A + 1], Ru[A].getBBox && Ru[A].setAttribute("transform", Ru[A + 2] || ""), Ru[A + 3].uncache = 1);
}, Zb = function(p, A) {
  var m;
  for (Hn = 0; Hn < st.length; Hn++)
    m = st[Hn], m && (!A || m._ctx === A) && (p ? m.kill(1) : m.revert(!0, !0));
  Fv = !0, A && w2(A), A || ud("revert");
}, G2 = function(p, A) {
  mt.cache++, (A || !Nn) && mt.forEach(function(m) {
    return sn(m) && m.cacheID++ && (m.rec = 0);
  }), Du(p) && (yt.history.scrollRestoration = Gb = p);
}, Nn, ld = 0, f2, bA = function() {
  if (f2 !== ld) {
    var p = f2 = ld;
    requestAnimationFrame(function() {
      return p === ld && Pr(!0);
    });
  }
}, X2 = function() {
  Zt.appendChild(xy), Xb = !Cn && xy.offsetHeight || yt.innerHeight, Zt.removeChild(xy);
}, s2 = function(p) {
  return G0(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(A) {
    return A.style.display = p ? "none" : "block";
  });
}, Pr = function(p, A) {
  if (zu = ol.documentElement, Zt = ol.body, wb = [yt, ol, zu, Zt], Ti && !p && !Fv) {
    _a(pt, "scrollEnd", q2);
    return;
  }
  X2(), Nn = pt.isRefreshing = !0, mt.forEach(function(v) {
    return sn(v) && ++v.cacheID && (v.rec = v());
  });
  var m = ud("refreshInit");
  z2 && pt.sort(), A || Zb(), mt.forEach(function(v) {
    sn(v) && (v.smooth && (v.target.style.scrollBehavior = "auto"), v(0));
  }), st.slice(0).forEach(function(v) {
    return v.refresh();
  }), Fv = !1, st.forEach(function(v) {
    if (v._subPinOffset && v.pin) {
      var O = v.vars.horizontal ? "offsetWidth" : "offsetHeight", X = v.pin[O];
      v.revert(!0, 1), v.adjustPinSpacing(v.pin[O] - X), v.refresh();
    }
  }), Nb = 1, s2(!0), st.forEach(function(v) {
    var O = Qc(v.scroller, v._dir), X = v.vars.end === "max" || v._endClamp && v.end > O, C = v._startClamp && v.start >= O;
    (X || C) && v.setPositions(C ? O - 1 : v.start, X ? Math.max(C ? O : v.start + 1, O) : v.end, !0);
  }), s2(!1), Nb = 0, m.forEach(function(v) {
    return v && v.render && v.render(-1);
  }), mt.forEach(function(v) {
    sn(v) && (v.smooth && requestAnimationFrame(function() {
      return v.target.style.scrollBehavior = "smooth";
    }), v.rec && v(v.rec));
  }), G2(Gb, 1), Wv.pause(), ld++, Nn = 2, Io(2), st.forEach(function(v) {
    return sn(v.vars.onRefresh) && v.vars.onRefresh(v);
  }), Nn = pt.isRefreshing = !1, ud("refresh");
}, Yb = 0, Jv = 1, w0, Io = function(p) {
  if (p === 2 || !Nn && !Fv) {
    pt.isUpdating = !0, w0 && w0.update(0);
    var A = st.length, m = fn(), v = m - Ab >= 50, O = A && st[0].scroll();
    if (Jv = Yb > O ? -1 : 1, Nn || (Yb = O), v && (Ti && !t1 && m - Ti > 200 && (Ti = 0, ud("scrollEnd")), R0 = Ab, Ab = m), Jv < 0) {
      for (Hn = A; Hn-- > 0; )
        st[Hn] && st[Hn].update(0, v);
      Jv = 1;
    } else
      for (Hn = 0; Hn < A; Hn++)
        st[Hn] && st[Hn].update(0, v);
    pt.isUpdating = !1;
  }
  X0 = 0;
}, qb = [N2, B2, Lb, Vb, bi + q0, bi + N0, bi + Y0, bi + B0, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"], Kv = qb.concat([ed, td, "boxSizing", "max" + Uy, "max" + jb, "position", bi, aa, aa + Y0, aa + N0, aa + q0, aa + B0]), SA = function(p, A, m) {
  _y(m);
  var v = p._gsap;
  if (v.spacerIsNative)
    _y(v.spacerState);
  else if (p._gsap.swappedIn) {
    var O = A.parentNode;
    O && (O.insertBefore(p, A), O.removeChild(A));
  }
  p._gsap.swappedIn = !1;
}, zb = function(p, A, m, v) {
  if (!p._gsap.swappedIn) {
    for (var O = qb.length, X = A.style, C = p.style, G; O--; )
      G = qb[O], X[G] = m[G];
    X.position = m.position === "absolute" ? "absolute" : "relative", m.display === "inline" && (X.display = "inline-block"), C[Lb] = C[Vb] = "auto", X.flexBasis = m.flexBasis || "auto", X.overflow = "visible", X.boxSizing = "border-box", X[ed] = Iv(p, Bn) + ga, X[td] = Iv(p, va) + ga, X[aa] = C[bi] = C[B2] = C[N2] = "0", _y(v), C[ed] = C["max" + Uy] = m[ed], C[td] = C["max" + jb] = m[td], C[aa] = m[aa], p.parentNode !== A && (p.parentNode.insertBefore(A, p), A.appendChild(p)), p._gsap.swappedIn = !0;
  }
}, TA = /([A-Z])/g, _y = function(p) {
  if (p) {
    var A = p.t.style, m = p.length, v = 0, O, X;
    for ((p.t._gsap || be.core.getCache(p.t)).uncache = 1; v < m; v += 2)
      X = p[v + 1], O = p[v], X ? A[O] = X : A[O] && A.removeProperty(O.replace(TA, "-$1").toLowerCase());
  }
}, Gv = function(p) {
  for (var A = Kv.length, m = p.style, v = [], O = 0; O < A; O++)
    v.push(Kv[O], m[Kv[O]]);
  return v.t = p, v;
}, EA = function(p, A, m) {
  for (var v = [], O = p.length, X = m ? 8 : 0, C; X < O; X += 2)
    C = p[X], v.push(C, C in A ? A[C] : p[X + 1]);
  return v.t = p.t, v;
}, kv = {
  left: 0,
  top: 0
}, r2 = function(p, A, m, v, O, X, C, G, de, ye, pe, P, J, ce) {
  sn(p) && (p = p(G)), Du(p) && p.substr(0, 3) === "max" && (p = P + (p.charAt(4) === "=" ? Qv("0" + p.substr(3), m) : 0));
  var Pe = J ? J.time() : 0, Me, Ye, rt;
  if (J && J.seek(0), isNaN(p) || (p = +p), O0(p))
    J && (p = be.utils.mapRange(J.scrollTrigger.start, J.scrollTrigger.end, 0, P, p)), C && Zv(C, m, v, !0);
  else {
    sn(A) && (A = A(G));
    var et = (p || "0").split(" "), Ae, Jt, Ge, oe;
    rt = nu(A, G) || Zt, Ae = Wo(rt) || {}, (!Ae || !Ae.left && !Ae.top) && Si(rt).display === "none" && (oe = rt.style.display, rt.style.display = "block", Ae = Wo(rt), oe ? rt.style.display = oe : rt.style.removeProperty("display")), Jt = Qv(et[0], Ae[v.d]), Ge = Qv(et[1] || "0", m), p = Ae[v.p] - de[v.p] - ye + Jt + O - Ge, C && Zv(C, Ge, v, m - Ge < 20 || C._isStart && Ge > 20), m -= m - Ge;
  }
  if (ce && (G[ce] = p || -1e-3, p < 0 && (p = 0)), X) {
    var Et = p + m, he = X._isStart;
    Me = "scroll" + v.d2, Zv(X, Et, v, he && Et > 20 || !he && (pe ? Math.max(Zt[Me], zu[Me]) : X.parentNode[Me]) <= Et + 1), pe && (de = Wo(C), pe && (X.style[v.op.p] = de[v.op.p] - v.op.m - X._offset + ga));
  }
  return J && rt && (Me = Wo(rt), J.seek(P), Ye = Wo(rt), J._caScrollDist = Me[v.p] - Ye[v.p], p = p / J._caScrollDist * P), J && J.seek(Pe), J ? p : Math.round(p);
}, AA = /(webkit|moz|length|cssText|inset)/i, d2 = function(p, A, m, v) {
  if (p.parentNode !== A) {
    var O = p.style, X, C;
    if (A === Zt) {
      p._stOrig = O.cssText, C = Si(p);
      for (X in C)
        !+X && !AA.test(X) && C[X] && typeof O[X] == "string" && X !== "0" && (O[X] = C[X]);
      O.top = m, O.left = v;
    } else
      O.cssText = p._stOrig;
    be.core.getCache(p).uncache = 1, A.appendChild(p);
  }
}, V2 = function(p, A, m) {
  var v = A, O = v;
  return function(X) {
    var C = Math.round(p());
    return C !== v && C !== O && Math.abs(C - v) > 3 && Math.abs(C - O) > 3 && (X = C, m && m()), O = v, v = Math.round(X), v;
  };
}, Xv = function(p, A, m) {
  var v = {};
  v[A.p] = "+=" + m, be.set(p, v);
}, h2 = function(p, A) {
  var m = gs(p, A), v = "_scroll" + A.p2, O = function X(C, G, de, ye, pe) {
    var P = X.tween, J = G.onComplete, ce = {};
    de = de || m();
    var Pe = V2(m, de, function() {
      P.kill(), X.tween = 0;
    });
    return pe = ye && pe || 0, ye = ye || C - de, P && P.kill(), G[v] = C, G.inherit = !1, G.modifiers = ce, ce[v] = function() {
      return Pe(de + ye * P.ratio + pe * P.ratio * P.ratio);
    }, G.onUpdate = function() {
      mt.cache++, X.tween && Io();
    }, G.onComplete = function() {
      X.tween = 0, J && J.call(P);
    }, P = X.tween = be.to(p, G), P;
  };
  return p[v] = m, m.wheelHandler = function() {
    return O.tween && O.tween.kill() && (O.tween = 0);
  }, _a(p, "wheel", m.wheelHandler), pt.isTouch && _a(p, "touchmove", m.wheelHandler), O;
}, pt = /* @__PURE__ */ function() {
  function E(A, m) {
    Dy || E.register(be) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), Hb(this), this.init(A, m);
  }
  var p = E.prototype;
  return p.init = function(m, v) {
    if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !D0) {
      this.update = this.refresh = this.kill = jc;
      return;
    }
    m = i2(Du(m) || O0(m) || m.nodeType ? {
      trigger: m
    } : m, qv);
    var O = m, X = O.onUpdate, C = O.toggleClass, G = O.id, de = O.onToggle, ye = O.onRefresh, pe = O.scrub, P = O.trigger, J = O.pin, ce = O.pinSpacing, Pe = O.invalidateOnRefresh, Me = O.anticipatePin, Ye = O.onScrubComplete, rt = O.onSnapComplete, et = O.once, Ae = O.snap, Jt = O.pinReparent, Ge = O.pinSpacer, oe = O.containerAnimation, Et = O.fastScrollEnd, he = O.preventOverlaps, fe = m.horizontal || m.containerAnimation && m.horizontal !== !1 ? Bn : va, Ce = !pe && pe !== 0, le = nu(m.scroller || yt), Gt = be.core.getCache(le), gt = ad(le), vt = ("pinType" in m ? m.pinType : ps(le, "pinType") || gt && "fixed") === "fixed", M = [m.onEnter, m.onLeave, m.onEnterBack, m.onLeaveBack], j = Ce && m.toggleActions.split(" "), I = "markers" in m ? m.markers : qv.markers, se = gt ? 0 : parseFloat(Si(le)["border" + fe.p2 + Uy]) || 0, S = this, ne = m.onRefreshInit && function() {
      return m.onRefreshInit(S);
    }, ae = hA(le, gt, fe), Se = yA(le, gt), xe = 0, dt = 0, Oe = 0, Yt = gs(le, fe), nt, At, Al, fl, wl, $e, It, ba, Rl, V, Gl, Yn, qn, Xt, rn, Ua, Ei, Dl, Ca, it, zl, Kt, dn, lc, hl, uu, Xl, _l, Ha, Vl, $t, Xe, Na, Ul, Ll, Qa, hn, wn, Ol;
    if (S._startClamp = S._endClamp = !1, S._dir = fe, Me *= 45, S.scroller = le, S.scroll = oe ? oe.time.bind(oe) : Yt, fl = Yt(), S.vars = m, v = v || m.animation, "refreshPriority" in m && (z2 = 1, m.refreshPriority === -9999 && (w0 = S)), Gt.tweenScroll = Gt.tweenScroll || {
      top: h2(le, va),
      left: h2(le, Bn)
    }, S.tweenTo = nt = Gt.tweenScroll[fe.p], S.scrubDuration = function(te) {
      Na = O0(te) && te, Na ? Xe ? Xe.duration(te) : Xe = be.to(v, {
        ease: "expo",
        totalProgress: "+=0",
        inherit: !1,
        duration: Na,
        paused: !0,
        onComplete: function() {
          return Ye && Ye(S);
        }
      }) : (Xe && Xe.progress(1).kill(), Xe = 0);
    }, v && (v.vars.lazy = !1, v._initted && !S.isReverted || v.vars.immediateRender !== !1 && m.immediateRender !== !1 && v.duration() && v.render(0, !0, !0), S.animation = v.pause(), v.scrollTrigger = S, S.scrubDuration(pe), Vl = 0, G || (G = v.vars.id)), Ae && ((!Ir(Ae) || Ae.push) && (Ae = {
      snapTo: Ae
    }), "scrollBehavior" in Zt.style && be.set(gt ? [Zt, zu] : le, {
      scrollBehavior: "auto"
    }), mt.forEach(function(te) {
      return sn(te) && te.target === (gt ? ol.scrollingElement || zu : le) && (te.smooth = !1);
    }), Al = sn(Ae.snapTo) ? Ae.snapTo : Ae.snapTo === "labels" ? pA(v) : Ae.snapTo === "labelsDirectional" ? gA(v) : Ae.directional !== !1 ? function(te, Te) {
      return Qb(Ae.snapTo)(te, fn() - dt < 500 ? 0 : Te.direction);
    } : be.utils.snap(Ae.snapTo), Ul = Ae.duration || {
      min: 0.1,
      max: 2
    }, Ul = Ir(Ul) ? H0(Ul.min, Ul.max) : H0(Ul, Ul), Ll = be.delayedCall(Ae.delay || Na / 2 || 0.1, function() {
      var te = Yt(), Te = fn() - dt < 500, Ee = nt.tween;
      if ((Te || Math.abs(S.getVelocity()) < 10) && !Ee && !t1 && xe !== te) {
        var Be = (te - $e) / Xt, Ml = v && !Ce ? v.totalProgress() : Be, Fe = Te ? 0 : (Ml - $t) / (fn() - R0) * 1e3 || 0, al = be.utils.clamp(-Be, 1 - Be, Ay(Fe / 2) * Fe / 0.185), ue = Be + (Ae.inertia === !1 ? 0 : al), Vt, Qe, bt = Ae, na = bt.onStart, Dt = bt.onInterrupt, zt = bt.onComplete;
        if (Vt = Al(ue, S), O0(Vt) || (Vt = ue), Qe = Math.max(0, Math.round($e + Vt * Xt)), te <= It && te >= $e && Qe !== te) {
          if (Ee && !Ee._initted && Ee.data <= Ay(Qe - te))
            return;
          Ae.inertia === !1 && (al = Vt - Be), nt(Qe, {
            duration: Ul(Ay(Math.max(Ay(ue - Ml), Ay(Vt - Ml)) * 0.185 / Fe / 0.05 || 0)),
            ease: Ae.ease || "power3",
            data: Ay(Qe - te),
            // record the distance so that if another snap tween occurs (conflict) we can prioritize the closest snap.
            onInterrupt: function() {
              return Ll.restart(!0) && Dt && Dt(S);
            },
            onComplete: function() {
              S.update(), xe = Yt(), v && !Ce && (Xe ? Xe.resetTo("totalProgress", Vt, v._tTime / v._tDur) : v.progress(Vt)), Vl = $t = v && !Ce ? v.totalProgress() : S.progress, rt && rt(S), zt && zt(S);
            }
          }, te, al * Xt, Qe - te - al * Xt), na && na(S, nt.tween);
        }
      } else S.isActive && xe !== te && Ll.restart(!0);
    }).pause()), G && (Bb[G] = S), P = S.trigger = nu(P || J !== !0 && J), Ol = P && P._gsap && P._gsap.stRevert, Ol && (Ol = Ol(S)), J = J === !0 ? P : nu(J), Du(C) && (C = {
      targets: P,
      className: C
    }), J && (ce === !1 || ce === bi || (ce = !ce && J.parentNode && J.parentNode.style && Si(J.parentNode).display === "flex" ? !1 : aa), S.pin = J, At = be.core.getCache(J), At.spacer ? rn = At.pinState : (Ge && (Ge = nu(Ge), Ge && !Ge.nodeType && (Ge = Ge.current || Ge.nativeElement), At.spacerIsNative = !!Ge, Ge && (At.spacerState = Gv(Ge))), At.spacer = Dl = Ge || ol.createElement("div"), Dl.classList.add("pin-spacer"), G && Dl.classList.add("pin-spacer-" + G), At.pinState = rn = Gv(J)), m.force3D !== !1 && be.set(J, {
      force3D: !0
    }), S.spacer = Dl = At.spacer, Ha = Si(J), lc = Ha[ce + fe.os2], it = be.getProperty(J), zl = be.quickSetter(J, fe.a, ga), zb(J, Dl, Ha), Ei = Gv(J)), I) {
      Yn = Ir(I) ? i2(I, c2) : c2, V = wv("scroller-start", G, le, fe, Yn, 0), Gl = wv("scroller-end", G, le, fe, Yn, 0, V), Ca = V["offset" + fe.op.d2];
      var Mu = nu(ps(le, "content") || le);
      ba = this.markerStart = wv("start", G, Mu, fe, Yn, Ca, 0, oe), Rl = this.markerEnd = wv("end", G, Mu, fe, Yn, Ca, 0, oe), oe && (wn = be.quickSetter([ba, Rl], fe.a, ga)), !vt && !(Zc.length && ps(le, "fixedMarkers") === !0) && (mA(gt ? Zt : le), be.set([V, Gl], {
        force3D: !0
      }), uu = be.quickSetter(V, fe.a, ga), _l = be.quickSetter(Gl, fe.a, ga));
    }
    if (oe) {
      var Ve = oe.vars.onUpdate, _e = oe.vars.onUpdateParams;
      oe.eventCallback("onUpdate", function() {
        S.update(0, 0, 1), Ve && Ve.apply(oe, _e || []);
      });
    }
    if (S.previous = function() {
      return st[st.indexOf(S) - 1];
    }, S.next = function() {
      return st[st.indexOf(S) + 1];
    }, S.revert = function(te, Te) {
      if (!Te)
        return S.kill(!0);
      var Ee = te !== !1 || !S.enabled, Be = on;
      Ee !== S.isReverted && (Ee && (Qa = Math.max(Yt(), S.scroll.rec || 0), Oe = S.progress, hn = v && v.progress()), ba && [ba, Rl, V, Gl].forEach(function(Ml) {
        return Ml.style.display = Ee ? "none" : "block";
      }), Ee && (on = S, S.update(Ee)), J && (!Jt || !S.isActive) && (Ee ? SA(J, Dl, rn) : zb(J, Dl, Si(J), hl)), Ee || S.update(Ee), on = Be, S.isReverted = Ee);
    }, S.refresh = function(te, Te, Ee, Be) {
      if (!((on || !S.enabled) && !Te)) {
        if (J && te && Ti) {
          _a(E, "scrollEnd", q2);
          return;
        }
        !Nn && ne && ne(S), on = S, nt.tween && !Ee && (nt.tween.kill(), nt.tween = 0), Xe && Xe.pause(), Pe && v && (v.revert({
          kill: !1
        }).invalidate(), v.getChildren && v.getChildren(!0, !0, !1).forEach(function(ua) {
          return ua.vars.immediateRender && ua.render(0, !0, !0);
        })), S.isReverted || S.revert(!0, !0), S._subPinOffset = !1;
        var Ml = ae(), Fe = Se(), al = oe ? oe.duration() : Qc(le, fe), ue = Xt <= 0.01 || !Xt, Vt = 0, Qe = Be || 0, bt = Ir(Ee) ? Ee.end : m.end, na = m.endTrigger || P, Dt = Ir(Ee) ? Ee.start : m.start || (m.start === 0 || !P ? 0 : J ? "0 0" : "0 100%"), zt = S.pinnedContainer = m.pinnedContainer && nu(m.pinnedContainer, S), Sa = P && Math.max(0, st.indexOf(S)) || 0, Ct = Sa, Wt, Pt, xu, Ai, Cl, yl, Hl, Ri, yn, _u, Za, mn, Nl;
        for (I && Ir(Ee) && (mn = be.getProperty(V, fe.p), Nl = be.getProperty(Gl, fe.p)); Ct-- > 0; )
          yl = st[Ct], yl.end || yl.refresh(0, 1) || (on = S), Hl = yl.pin, Hl && (Hl === P || Hl === J || Hl === zt) && !yl.isReverted && (_u || (_u = []), _u.unshift(yl), yl.revert(!0, !0)), yl !== st[Ct] && (Sa--, Ct--);
        for (sn(Dt) && (Dt = Dt(S)), Dt = l2(Dt, "start", S), $e = r2(Dt, P, Ml, fe, Yt(), ba, V, S, Fe, se, vt, al, oe, S._startClamp && "_startClamp") || (J ? -1e-3 : 0), sn(bt) && (bt = bt(S)), Du(bt) && !bt.indexOf("+=") && (~bt.indexOf(" ") ? bt = (Du(Dt) ? Dt.split(" ")[0] : "") + bt : (Vt = Qv(bt.substr(2), Ml), bt = Du(Dt) ? Dt : (oe ? be.utils.mapRange(0, oe.duration(), oe.scrollTrigger.start, oe.scrollTrigger.end, $e) : $e) + Vt, na = P)), bt = l2(bt, "end", S), It = Math.max($e, r2(bt || (na ? "100% 0" : al), na, Ml, fe, Yt() + Vt, Rl, Gl, S, Fe, se, vt, al, oe, S._endClamp && "_endClamp")) || -1e-3, Vt = 0, Ct = Sa; Ct--; )
          yl = st[Ct], Hl = yl.pin, Hl && yl.start - yl._pinPush <= $e && !oe && yl.end > 0 && (Wt = yl.end - (S._startClamp ? Math.max(0, yl.start) : yl.start), (Hl === P && yl.start - yl._pinPush < $e || Hl === zt) && isNaN(Dt) && (Vt += Wt * (1 - yl.progress)), Hl === J && (Qe += Wt));
        if ($e += Vt, It += Vt, S._startClamp && (S._startClamp += Vt), S._endClamp && !Nn && (S._endClamp = It || -1e-3, It = Math.min(It, Qc(le, fe))), Xt = It - $e || ($e -= 0.01) && 1e-3, ue && (Oe = be.utils.clamp(0, 1, be.utils.normalize($e, It, Qa))), S._pinPush = Qe, ba && Vt && (Wt = {}, Wt[fe.a] = "+=" + Vt, zt && (Wt[fe.p] = "-=" + Yt()), be.set([ba, Rl], Wt)), J && !(Nb && S.end >= Qc(le, fe)))
          Wt = Si(J), Ai = fe === va, xu = Yt(), Kt = parseFloat(it(fe.a)) + Qe, !al && It > 1 && (Za = (gt ? ol.scrollingElement || zu : le).style, Za = {
            style: Za,
            value: Za["overflow" + fe.a.toUpperCase()]
          }, gt && Si(Zt)["overflow" + fe.a.toUpperCase()] !== "scroll" && (Za.style["overflow" + fe.a.toUpperCase()] = "scroll")), zb(J, Dl, Wt), Ei = Gv(J), Pt = Wo(J, !0), Ri = vt && gs(le, Ai ? Bn : va)(), ce ? (hl = [ce + fe.os2, Xt + Qe + ga], hl.t = Dl, Ct = ce === aa ? Iv(J, fe) + Xt + Qe : 0, Ct && (hl.push(fe.d, Ct + ga), Dl.style.flexBasis !== "auto" && (Dl.style.flexBasis = Ct + ga)), _y(hl), zt && st.forEach(function(ua) {
            ua.pin === zt && ua.vars.pinSpacing !== !1 && (ua._subPinOffset = !0);
          }), vt && Yt(Qa)) : (Ct = Iv(J, fe), Ct && Dl.style.flexBasis !== "auto" && (Dl.style.flexBasis = Ct + ga)), vt && (Cl = {
            top: Pt.top + (Ai ? xu - $e : Ri) + ga,
            left: Pt.left + (Ai ? Ri : xu - $e) + ga,
            boxSizing: "border-box",
            position: "fixed"
          }, Cl[ed] = Cl["max" + Uy] = Math.ceil(Pt.width) + ga, Cl[td] = Cl["max" + jb] = Math.ceil(Pt.height) + ga, Cl[bi] = Cl[bi + Y0] = Cl[bi + N0] = Cl[bi + q0] = Cl[bi + B0] = "0", Cl[aa] = Wt[aa], Cl[aa + Y0] = Wt[aa + Y0], Cl[aa + N0] = Wt[aa + N0], Cl[aa + q0] = Wt[aa + q0], Cl[aa + B0] = Wt[aa + B0], Ua = EA(rn, Cl, Jt), Nn && Yt(0)), v ? (yn = v._initted, Tb(1), v.render(v.duration(), !0, !0), dn = it(fe.a) - Kt + Xt + Qe, Xl = Math.abs(Xt - dn) > 1, vt && Xl && Ua.splice(Ua.length - 2, 2), v.render(0, !0, !0), yn || v.invalidate(!0), v.parent || v.totalTime(v.totalTime()), Tb(0)) : dn = Xt, Za && (Za.value ? Za.style["overflow" + fe.a.toUpperCase()] = Za.value : Za.style.removeProperty("overflow-" + fe.a));
        else if (P && Yt() && !oe)
          for (Pt = P.parentNode; Pt && Pt !== Zt; )
            Pt._pinOffset && ($e -= Pt._pinOffset, It -= Pt._pinOffset), Pt = Pt.parentNode;
        _u && _u.forEach(function(ua) {
          return ua.revert(!1, !0);
        }), S.start = $e, S.end = It, fl = wl = Nn ? Qa : Yt(), !oe && !Nn && (fl < Qa && Yt(Qa), S.scroll.rec = 0), S.revert(!1, !0), dt = fn(), Ll && (xe = -1, Ll.restart(!0)), on = 0, v && Ce && (v._initted || hn) && v.progress() !== hn && v.progress(hn || 0, !0).render(v.time(), !0, !0), (ue || Oe !== S.progress || oe || Pe || v && !v._initted) && (v && !Ce && (v._initted || Oe || v.vars.immediateRender !== !1) && v.totalProgress(oe && $e < -1e-3 && !Oe ? be.utils.normalize($e, It, 0) : Oe, !0), S.progress = ue || (fl - $e) / Xt === Oe ? 0 : Oe), J && ce && (Dl._pinOffset = Math.round(S.progress * dn)), Xe && Xe.invalidate(), isNaN(mn) || (mn -= be.getProperty(V, fe.p), Nl -= be.getProperty(Gl, fe.p), Xv(V, fe, mn), Xv(ba, fe, mn - (Be || 0)), Xv(Gl, fe, Nl), Xv(Rl, fe, Nl - (Be || 0))), ue && !Nn && S.update(), ye && !Nn && !qn && (qn = !0, ye(S), qn = !1);
      }
    }, S.getVelocity = function() {
      return (Yt() - wl) / (fn() - R0) * 1e3 || 0;
    }, S.endAnimation = function() {
      A0(S.callbackAnimation), v && (Xe ? Xe.progress(1) : v.paused() ? Ce || A0(v, S.direction < 0, 1) : A0(v, v.reversed()));
    }, S.labelToScroll = function(te) {
      return v && v.labels && ($e || S.refresh() || $e) + v.labels[te] / v.duration() * Xt || 0;
    }, S.getTrailing = function(te) {
      var Te = st.indexOf(S), Ee = S.direction > 0 ? st.slice(0, Te).reverse() : st.slice(Te + 1);
      return (Du(te) ? Ee.filter(function(Be) {
        return Be.vars.preventOverlaps === te;
      }) : Ee).filter(function(Be) {
        return S.direction > 0 ? Be.end <= $e : Be.start >= It;
      });
    }, S.update = function(te, Te, Ee) {
      if (!(oe && !Ee && !te)) {
        var Be = Nn === !0 ? Qa : S.scroll(), Ml = te ? 0 : (Be - $e) / Xt, Fe = Ml < 0 ? 0 : Ml > 1 ? 1 : Ml || 0, al = S.progress, ue, Vt, Qe, bt, na, Dt, zt, Sa;
        if (Te && (wl = fl, fl = oe ? Yt() : Be, Ae && ($t = Vl, Vl = v && !Ce ? v.totalProgress() : Fe)), Me && J && !on && !Hv && Ti && (!Fe && $e < Be + (Be - wl) / (fn() - R0) * Me ? Fe = 1e-4 : Fe === 1 && It > Be + (Be - wl) / (fn() - R0) * Me && (Fe = 0.9999)), Fe !== al && S.enabled) {
          if (ue = S.isActive = !!Fe && Fe < 1, Vt = !!al && al < 1, Dt = ue !== Vt, na = Dt || !!Fe != !!al, S.direction = Fe > al ? 1 : -1, S.progress = Fe, na && !on && (Qe = Fe && !al ? 0 : Fe === 1 ? 1 : al === 1 ? 2 : 3, Ce && (bt = !Dt && j[Qe + 1] !== "none" && j[Qe + 1] || j[Qe], Sa = v && (bt === "complete" || bt === "reset" || bt in v))), he && (Dt || Sa) && (Sa || pe || !v) && (sn(he) ? he(S) : S.getTrailing(he).forEach(function(xu) {
            return xu.endAnimation();
          })), Ce || (Xe && !on && !Hv ? (Xe._dp._time - Xe._start !== Xe._time && Xe.render(Xe._dp._time - Xe._start), Xe.resetTo ? Xe.resetTo("totalProgress", Fe, v._tTime / v._tDur) : (Xe.vars.totalProgress = Fe, Xe.invalidate().restart())) : v && v.totalProgress(Fe, !!(on && (dt || te)))), J) {
            if (te && ce && (Dl.style[ce + fe.os2] = lc), !vt)
              zl(z0(Kt + dn * Fe));
            else if (na) {
              if (zt = !te && Fe > al && It + 1 > Be && Be + 1 >= Qc(le, fe), Jt)
                if (!te && (ue || zt)) {
                  var Ct = Wo(J, !0), Wt = Be - $e;
                  d2(J, Zt, Ct.top + (fe === va ? Wt : 0) + ga, Ct.left + (fe === va ? 0 : Wt) + ga);
                } else
                  d2(J, Dl);
              _y(ue || zt ? Ua : Ei), Xl && Fe < 1 && ue || zl(Kt + (Fe === 1 && !zt ? dn : 0));
            }
          }
          Ae && !nt.tween && !on && !Hv && Ll.restart(!0), C && (Dt || et && Fe && (Fe < 1 || !Eb)) && G0(C.targets).forEach(function(xu) {
            return xu.classList[ue || et ? "add" : "remove"](C.className);
          }), X && !Ce && !te && X(S), na && !on ? (Ce && (Sa && (bt === "complete" ? v.pause().totalProgress(1) : bt === "reset" ? v.restart(!0).pause() : bt === "restart" ? v.restart(!0) : v[bt]()), X && X(S)), (Dt || !Eb) && (de && Dt && Rb(S, de), M[Qe] && Rb(S, M[Qe]), et && (Fe === 1 ? S.kill(!1, 1) : M[Qe] = 0), Dt || (Qe = Fe === 1 ? 1 : 3, M[Qe] && Rb(S, M[Qe]))), Et && !ue && Math.abs(S.getVelocity()) > (O0(Et) ? Et : 2500) && (A0(S.callbackAnimation), Xe ? Xe.progress(1) : A0(v, bt === "reverse" ? 1 : !Fe, 1))) : Ce && X && !on && X(S);
        }
        if (_l) {
          var Pt = oe ? Be / oe.duration() * (oe._caScrollDist || 0) : Be;
          uu(Pt + (V._isFlipped ? 1 : 0)), _l(Pt);
        }
        wn && wn(-Be / oe.duration() * (oe._caScrollDist || 0));
      }
    }, S.enable = function(te, Te) {
      S.enabled || (S.enabled = !0, _a(le, "resize", M0), gt || _a(le, "scroll", Ry), ne && _a(E, "refreshInit", ne), te !== !1 && (S.progress = Oe = 0, fl = wl = xe = Yt()), Te !== !1 && S.refresh());
    }, S.getTween = function(te) {
      return te && nt ? nt.tween : Xe;
    }, S.setPositions = function(te, Te, Ee, Be) {
      if (oe) {
        var Ml = oe.scrollTrigger, Fe = oe.duration(), al = Ml.end - Ml.start;
        te = Ml.start + al * te / Fe, Te = Ml.start + al * Te / Fe;
      }
      S.refresh(!1, !1, {
        start: a2(te, Ee && !!S._startClamp),
        end: a2(Te, Ee && !!S._endClamp)
      }, Be), S.update();
    }, S.adjustPinSpacing = function(te) {
      if (hl && te) {
        var Te = hl.indexOf(fe.d) + 1;
        hl[Te] = parseFloat(hl[Te]) + te + ga, hl[1] = parseFloat(hl[1]) + te + ga, _y(hl);
      }
    }, S.disable = function(te, Te) {
      if (S.enabled && (te !== !1 && S.revert(!0, !0), S.enabled = S.isActive = !1, Te || Xe && Xe.pause(), Qa = 0, At && (At.uncache = 1), ne && xa(E, "refreshInit", ne), Ll && (Ll.pause(), nt.tween && nt.tween.kill() && (nt.tween = 0)), !gt)) {
        for (var Ee = st.length; Ee--; )
          if (st[Ee].scroller === le && st[Ee] !== S)
            return;
        xa(le, "resize", M0), gt || xa(le, "scroll", Ry);
      }
    }, S.kill = function(te, Te) {
      S.disable(te, Te), Xe && !Te && Xe.kill(), G && delete Bb[G];
      var Ee = st.indexOf(S);
      Ee >= 0 && st.splice(Ee, 1), Ee === Hn && Jv > 0 && Hn--, Ee = 0, st.forEach(function(Be) {
        return Be.scroller === S.scroller && (Ee = 1);
      }), Ee || Nn || (S.scroll.rec = 0), v && (v.scrollTrigger = null, te && v.revert({
        kill: !1
      }), Te || v.kill()), ba && [ba, Rl, V, Gl].forEach(function(Be) {
        return Be.parentNode && Be.parentNode.removeChild(Be);
      }), w0 === S && (w0 = 0), J && (At && (At.uncache = 1), Ee = 0, st.forEach(function(Be) {
        return Be.pin === J && Ee++;
      }), Ee || (At.spacer = 0)), m.onKill && m.onKill(S);
    }, st.push(S), S.enable(!1, !1), Ol && Ol(S), v && v.add && !Xt) {
      var Ue = S.update;
      S.update = function() {
        S.update = Ue, mt.cache++, $e || It || S.refresh();
      }, be.delayedCall(0.01, S.update), Xt = 0.01, $e = It = 0;
    } else
      S.refresh();
    J && bA();
  }, E.register = function(m) {
    return Dy || (be = m || U2(), _2() && window.document && E.enable(), Dy = D0), Dy;
  }, E.defaults = function(m) {
    if (m)
      for (var v in m)
        qv[v] = m[v];
    return qv;
  }, E.disable = function(m, v) {
    D0 = 0, st.forEach(function(X) {
      return X[v ? "kill" : "disable"](m);
    }), xa(yt, "wheel", Ry), xa(ol, "scroll", Ry), clearInterval(Cv), xa(ol, "touchcancel", jc), xa(Zt, "touchstart", jc), Bv(xa, ol, "pointerdown,touchstart,mousedown", n2), Bv(xa, ol, "pointerup,touchend,mouseup", u2), Wv.kill(), Nv(xa);
    for (var O = 0; O < mt.length; O += 3)
      Yv(xa, mt[O], mt[O + 1]), Yv(xa, mt[O], mt[O + 2]);
  }, E.enable = function() {
    if (yt = window, ol = document, zu = ol.documentElement, Zt = ol.body, be && (G0 = be.utils.toArray, H0 = be.utils.clamp, Hb = be.core.context || jc, Tb = be.core.suppressOverwrites || jc, Gb = yt.history.scrollRestoration || "auto", Yb = yt.pageYOffset || 0, be.core.globals("ScrollTrigger", E), Zt)) {
      D0 = 1, xy = document.createElement("div"), xy.style.height = "100vh", xy.style.position = "absolute", X2(), dA(), $l.register(be), E.isTouch = $l.isTouch, hs = $l.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), Cb = $l.isTouch === 1, _a(yt, "wheel", Ry), wb = [yt, ol, zu, Zt], be.matchMedia ? (E.matchMedia = function(de) {
        var ye = be.matchMedia(), pe;
        for (pe in de)
          ye.add(pe, de[pe]);
        return ye;
      }, be.addEventListener("matchMediaInit", function() {
        return Zb();
      }), be.addEventListener("matchMediaRevert", function() {
        return w2();
      }), be.addEventListener("matchMedia", function() {
        Pr(0, 1), ud("matchMedia");
      }), be.matchMedia().add("(orientation: portrait)", function() {
        return Db(), Db;
      })) : console.warn("Requires GSAP 3.11.0 or later"), Db(), _a(ol, "scroll", Ry);
      var m = Zt.hasAttribute("style"), v = Zt.style, O = v.borderTopStyle, X = be.core.Animation.prototype, C, G;
      for (X.revert || Object.defineProperty(X, "revert", {
        value: function() {
          return this.time(-0.01, !0);
        }
      }), v.borderTopStyle = "solid", C = Wo(Zt), va.m = Math.round(C.top + va.sc()) || 0, Bn.m = Math.round(C.left + Bn.sc()) || 0, O ? v.borderTopStyle = O : v.removeProperty("border-top-style"), m || (Zt.setAttribute("style", ""), Zt.removeAttribute("style")), Cv = setInterval(o2, 250), be.delayedCall(0.5, function() {
        return Hv = 0;
      }), _a(ol, "touchcancel", jc), _a(Zt, "touchstart", jc), Bv(_a, ol, "pointerdown,touchstart,mousedown", n2), Bv(_a, ol, "pointerup,touchend,mouseup", u2), Ub = be.utils.checkPrefix("transform"), Kv.push(Ub), Dy = fn(), Wv = be.delayedCall(0.2, Pr).pause(), zy = [ol, "visibilitychange", function() {
        var de = yt.innerWidth, ye = yt.innerHeight;
        ol.hidden ? (e2 = de, t2 = ye) : (e2 !== de || t2 !== ye) && M0();
      }, ol, "DOMContentLoaded", Pr, yt, "load", Pr, yt, "resize", M0], Nv(_a), st.forEach(function(de) {
        return de.enable(0, 1);
      }), G = 0; G < mt.length; G += 3)
        Yv(xa, mt[G], mt[G + 1]), Yv(xa, mt[G], mt[G + 2]);
    }
  }, E.config = function(m) {
    "limitCallbacks" in m && (Eb = !!m.limitCallbacks);
    var v = m.syncInterval;
    v && clearInterval(Cv) || (Cv = v) && setInterval(o2, v), "ignoreMobileResize" in m && (Cb = E.isTouch === 1 && m.ignoreMobileResize), "autoRefreshEvents" in m && (Nv(xa) || Nv(_a, m.autoRefreshEvents || "none"), O2 = (m.autoRefreshEvents + "").indexOf("resize") === -1);
  }, E.scrollerProxy = function(m, v) {
    var O = nu(m), X = mt.indexOf(O), C = ad(O);
    ~X && mt.splice(X, C ? 6 : 2), v && (C ? Zc.unshift(yt, v, Zt, v, zu, v) : Zc.unshift(O, v));
  }, E.clearMatchMedia = function(m) {
    st.forEach(function(v) {
      return v._ctx && v._ctx.query === m && v._ctx.kill(!0, !0);
    });
  }, E.isInViewport = function(m, v, O) {
    var X = (Du(m) ? nu(m) : m).getBoundingClientRect(), C = X[O ? ed : td] * v || 0;
    return O ? X.right - C > 0 && X.left + C < yt.innerWidth : X.bottom - C > 0 && X.top + C < yt.innerHeight;
  }, E.positionInViewport = function(m, v, O) {
    Du(m) && (m = nu(m));
    var X = m.getBoundingClientRect(), C = X[O ? ed : td], G = v == null ? C / 2 : v in Pv ? Pv[v] * C : ~v.indexOf("%") ? parseFloat(v) * C / 100 : parseFloat(v) || 0;
    return O ? (X.left + G) / yt.innerWidth : (X.top + G) / yt.innerHeight;
  }, E.killAll = function(m) {
    if (st.slice(0).forEach(function(O) {
      return O.vars.id !== "ScrollSmoother" && O.kill();
    }), m !== !0) {
      var v = nd.killAll || [];
      nd = {}, v.forEach(function(O) {
        return O();
      });
    }
  }, E;
}();
pt.version = "3.13.0";
pt.saveStyles = function(E) {
  return E ? G0(E).forEach(function(p) {
    if (p && p.style) {
      var A = Ru.indexOf(p);
      A >= 0 && Ru.splice(A, 5), Ru.push(p, p.style.cssText, p.getBBox && p.getAttribute("transform"), be.core.getCache(p), Hb());
    }
  }) : Ru;
};
pt.revert = function(E, p) {
  return Zb(!E, p);
};
pt.create = function(E, p) {
  return new pt(E, p);
};
pt.refresh = function(E) {
  return E ? M0(!0) : (Dy || pt.register()) && Pr(!0);
};
pt.update = function(E) {
  return ++mt.cache && Io(E === !0 ? 2 : 0);
};
pt.clearScrollMemory = G2;
pt.maxScroll = function(E, p) {
  return Qc(E, p ? Bn : va);
};
pt.getScrollFunc = function(E, p) {
  return gs(nu(E), p ? Bn : va);
};
pt.getById = function(E) {
  return Bb[E];
};
pt.getAll = function() {
  return st.filter(function(E) {
    return E.vars.id !== "ScrollSmoother";
  });
};
pt.isScrolling = function() {
  return !!Ti;
};
pt.snapDirectional = Qb;
pt.addEventListener = function(E, p) {
  var A = nd[E] || (nd[E] = []);
  ~A.indexOf(p) || A.push(p);
};
pt.removeEventListener = function(E, p) {
  var A = nd[E], m = A && A.indexOf(p);
  m >= 0 && A.splice(m, 1);
};
pt.batch = function(E, p) {
  var A = [], m = {}, v = p.interval || 0.016, O = p.batchMax || 1e9, X = function(de, ye) {
    var pe = [], P = [], J = be.delayedCall(v, function() {
      ye(pe, P), pe = [], P = [];
    }).pause();
    return function(ce) {
      pe.length || J.restart(!0), pe.push(ce.trigger), P.push(ce), O <= pe.length && J.progress(1);
    };
  }, C;
  for (C in p)
    m[C] = C.substr(0, 2) === "on" && sn(p[C]) && C !== "onRefreshInit" ? X(C, p[C]) : p[C];
  return sn(O) && (O = O(), _a(pt, "refresh", function() {
    return O = p.batchMax();
  })), G0(E).forEach(function(G) {
    var de = {};
    for (C in m)
      de[C] = m[C];
    de.trigger = G, A.push(pt.create(de));
  }), A;
};
var y2 = function(p, A, m, v) {
  return A > v ? p(v) : A < 0 && p(0), m > v ? (v - A) / (m - A) : m < 0 ? A / (A - m) : 1;
}, Ob = function E(p, A) {
  A === !0 ? p.style.removeProperty("touch-action") : p.style.touchAction = A === !0 ? "auto" : A ? "pan-" + A + ($l.isTouch ? " pinch-zoom" : "") : "none", p === zu && E(Zt, A);
}, Vv = {
  auto: 1,
  scroll: 1
}, RA = function(p) {
  var A = p.event, m = p.target, v = p.axis, O = (A.changedTouches ? A.changedTouches[0] : A).target, X = O._gsap || be.core.getCache(O), C = fn(), G;
  if (!X._isScrollT || C - X._isScrollT > 2e3) {
    for (; O && O !== Zt && (O.scrollHeight <= O.clientHeight && O.scrollWidth <= O.clientWidth || !(Vv[(G = Si(O)).overflowY] || Vv[G.overflowX])); )
      O = O.parentNode;
    X._isScroll = O && O !== m && !ad(O) && (Vv[(G = Si(O)).overflowY] || Vv[G.overflowX]), X._isScrollT = C;
  }
  (X._isScroll || v === "x") && (A.stopPropagation(), A._gsapAllow = !0);
}, L2 = function(p, A, m, v) {
  return $l.create({
    target: p,
    capture: !0,
    debounce: !1,
    lockAxis: !0,
    type: A,
    onWheel: v = v && RA,
    onPress: v,
    onDrag: v,
    onScroll: v,
    onEnable: function() {
      return m && _a(ol, $l.eventTypes[0], p2, !1, !0);
    },
    onDisable: function() {
      return xa(ol, $l.eventTypes[0], p2, !0);
    }
  });
}, DA = /(input|label|select|textarea)/i, m2, p2 = function(p) {
  var A = DA.test(p.target.tagName);
  (A || m2) && (p._gsapAllow = !0, m2 = A);
}, zA = function(p) {
  Ir(p) || (p = {}), p.preventDefault = p.isNormalizer = p.allowClicks = !0, p.type || (p.type = "wheel,touch"), p.debounce = !!p.debounce, p.id = p.id || "normalizer";
  var A = p, m = A.normalizeScrollX, v = A.momentum, O = A.allowNestedScroll, X = A.onRelease, C, G, de = nu(p.target) || zu, ye = be.core.globals().ScrollSmoother, pe = ye && ye.get(), P = hs && (p.content && nu(p.content) || pe && p.content !== !1 && !pe.smooth() && pe.content()), J = gs(de, va), ce = gs(de, Bn), Pe = 1, Me = ($l.isTouch && yt.visualViewport ? yt.visualViewport.scale * yt.visualViewport.width : yt.outerWidth) / yt.innerWidth, Ye = 0, rt = sn(v) ? function() {
    return v(C);
  } : function() {
    return v || 2.8;
  }, et, Ae, Jt = L2(de, p.type, !0, O), Ge = function() {
    return Ae = !1;
  }, oe = jc, Et = jc, he = function() {
    G = Qc(de, va), Et = H0(hs ? 1 : 0, G), m && (oe = H0(0, Qc(de, Bn))), et = ld;
  }, fe = function() {
    P._gsap.y = z0(parseFloat(P._gsap.y) + J.offset) + "px", P.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(P._gsap.y) + ", 0, 1)", J.offset = J.cacheID = 0;
  }, Ce = function() {
    if (Ae) {
      requestAnimationFrame(Ge);
      var I = z0(C.deltaY / 2), se = Et(J.v - I);
      if (P && se !== J.v + J.offset) {
        J.offset = se - J.v;
        var S = z0((parseFloat(P && P._gsap.y) || 0) - J.offset);
        P.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + S + ", 0, 1)", P._gsap.y = S + "px", J.cacheID = mt.cache, Io();
      }
      return !0;
    }
    J.offset && fe(), Ae = !0;
  }, le, Gt, gt, vt, M = function() {
    he(), le.isActive() && le.vars.scrollY > G && (J() > G ? le.progress(1) && J(G) : le.resetTo("scrollY", G));
  };
  return P && be.set(P, {
    y: "+=0"
  }), p.ignoreCheck = function(j) {
    return hs && j.type === "touchmove" && Ce() || Pe > 1.05 && j.type !== "touchstart" || C.isGesturing || j.touches && j.touches.length > 1;
  }, p.onPress = function() {
    Ae = !1;
    var j = Pe;
    Pe = z0((yt.visualViewport && yt.visualViewport.scale || 1) / Me), le.pause(), j !== Pe && Ob(de, Pe > 1.01 ? !0 : m ? !1 : "x"), Gt = ce(), gt = J(), he(), et = ld;
  }, p.onRelease = p.onGestureStart = function(j, I) {
    if (J.offset && fe(), !I)
      vt.restart(!0);
    else {
      mt.cache++;
      var se = rt(), S, ne;
      m && (S = ce(), ne = S + se * 0.05 * -j.velocityX / 0.227, se *= y2(ce, S, ne, Qc(de, Bn)), le.vars.scrollX = oe(ne)), S = J(), ne = S + se * 0.05 * -j.velocityY / 0.227, se *= y2(J, S, ne, Qc(de, va)), le.vars.scrollY = Et(ne), le.invalidate().duration(se).play(0.01), (hs && le.vars.scrollY >= G || S >= G - 1) && be.to({}, {
        onUpdate: M,
        duration: se
      });
    }
    X && X(j);
  }, p.onWheel = function() {
    le._ts && le.pause(), fn() - Ye > 1e3 && (et = 0, Ye = fn());
  }, p.onChange = function(j, I, se, S, ne) {
    if (ld !== et && he(), I && m && ce(oe(S[2] === I ? Gt + (j.startX - j.x) : ce() + I - S[1])), se) {
      J.offset && fe();
      var ae = ne[2] === se, Se = ae ? gt + j.startY - j.y : J() + se - ne[1], xe = Et(Se);
      ae && Se !== xe && (gt += xe - Se), J(xe);
    }
    (se || I) && Io();
  }, p.onEnable = function() {
    Ob(de, m ? !1 : "x"), pt.addEventListener("refresh", M), _a(yt, "resize", M), J.smooth && (J.target.style.scrollBehavior = "auto", J.smooth = ce.smooth = !1), Jt.enable();
  }, p.onDisable = function() {
    Ob(de, !0), xa(yt, "resize", M), pt.removeEventListener("refresh", M), Jt.kill();
  }, p.lockAxis = p.lockAxis !== !1, C = new $l(p), C.iOS = hs, hs && !J() && J(1), hs && be.ticker.add(jc), vt = C._dc, le = be.to(C, {
    ease: "power4",
    paused: !0,
    inherit: !1,
    scrollX: m ? "+=0.1" : "+=0",
    scrollY: "+=0.1",
    modifiers: {
      scrollY: V2(J, J(), function() {
        return le.pause();
      })
    },
    onUpdate: Io,
    onComplete: vt.vars.onComplete
  }), C;
};
pt.sort = function(E) {
  if (sn(E))
    return st.sort(E);
  var p = yt.pageYOffset || 0;
  return pt.getAll().forEach(function(A) {
    return A._sortY = A.trigger ? p + A.trigger.getBoundingClientRect().top : A.start + yt.innerHeight;
  }), st.sort(E || function(A, m) {
    return (A.vars.refreshPriority || 0) * -1e6 + (A.vars.containerAnimation ? 1e6 : A._sortY) - ((m.vars.containerAnimation ? 1e6 : m._sortY) + (m.vars.refreshPriority || 0) * -1e6);
  });
};
pt.observe = function(E) {
  return new $l(E);
};
pt.normalizeScroll = function(E) {
  if (typeof E > "u")
    return Cn;
  if (E === !0 && Cn)
    return Cn.enable();
  if (E === !1) {
    Cn && Cn.kill(), Cn = E;
    return;
  }
  var p = E instanceof $l ? E : zA(E);
  return Cn && Cn.target === p.target && Cn.kill(), ad(p.target) && (Cn = p), p;
};
pt.core = {
  // smaller file size way to leverage in ScrollSmoother and Observer
  _getVelocityProp: _b,
  _inputObserver: L2,
  _scrollers: mt,
  _proxies: Zc,
  bridge: {
    // when normalizeScroll sets the scroll position (ss = setScroll)
    ss: function() {
      Ti || ud("scrollStart"), Ti = fn();
    },
    // a way to get the _refreshing value in Observer
    ref: function() {
      return on;
    }
  }
};
U2() && be.registerPlugin(pt);
Lv.registerPlugin(pt);
const OA = ({
  children: E,
  scrollContainerRef: p,
  enableBlur: A = !0,
  baseOpacity: m = 0.1,
  baseRotation: v = 3,
  blurStrength: O = 4,
  containerClassName: X = "",
  textClassName: C = "",
  rotationEnd: G = "bottom bottom",
  wordAnimationEnd: de = "bottom bottom"
}) => {
  const ye = kE(null), pe = $E(() => (typeof E == "string" ? E : "").split(/(\s+)/).map((J, ce) => J.match(/^\s+$/) ? J : /* @__PURE__ */ x0.jsx("span", { className: "word", children: J }, ce)), [E]);
  return WE(() => {
    const P = ye.current;
    if (!P) return;
    const J = p && p.current ? p.current : window;
    Lv.fromTo(
      P,
      { transformOrigin: "0% 50%", rotate: v },
      {
        ease: "none",
        rotate: 0,
        scrollTrigger: {
          trigger: P,
          scroller: J,
          start: "top bottom",
          end: G,
          scrub: !0
        }
      }
    );
    const ce = P.querySelectorAll(".word");
    return Lv.fromTo(
      ce,
      { opacity: m, willChange: "opacity" },
      {
        ease: "none",
        opacity: 1,
        stagger: 0.05,
        scrollTrigger: {
          trigger: P,
          scroller: J,
          start: "top bottom-=20%",
          end: de,
          scrub: !0
        }
      }
    ), A && Lv.fromTo(
      ce,
      { filter: `blur(${O}px)` },
      {
        ease: "none",
        filter: "blur(0px)",
        stagger: 0.05,
        scrollTrigger: {
          trigger: P,
          scroller: J,
          start: "top bottom-=20%",
          end: de,
          scrub: !0
        }
      }
    ), () => {
      pt.getAll().forEach((Pe) => Pe.kill());
    };
  }, [p, A, v, m, G, de, O]), /* @__PURE__ */ x0.jsx("h2", { ref: ye, className: `scroll-reveal ${X}`, children: /* @__PURE__ */ x0.jsx("p", { className: `scroll-reveal-text ${C}`, children: pe }) });
};
window.renderScrollReveal = (E, p) => {
  const A = document.getElementById(E);
  A && cA.createRoot(A).render(
    /* @__PURE__ */ x0.jsx(e1.StrictMode, { children: /* @__PURE__ */ x0.jsx(OA, { children: p }) })
  );
};
