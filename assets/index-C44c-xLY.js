(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) s(l);
  new MutationObserver((l) => {
    for (const c of l)
      if (c.type === "childList")
        for (const f of c.addedNodes)
          f.tagName === "LINK" && f.rel === "modulepreload" && s(f);
  }).observe(document, { childList: !0, subtree: !0 });
  function o(l) {
    const c = {};
    return (
      l.integrity && (c.integrity = l.integrity),
      l.referrerPolicy && (c.referrerPolicy = l.referrerPolicy),
      l.crossOrigin === "use-credentials"
        ? (c.credentials = "include")
        : l.crossOrigin === "anonymous"
        ? (c.credentials = "omit")
        : (c.credentials = "same-origin"),
      c
    );
  }
  function s(l) {
    if (l.ep) return;
    l.ep = !0;
    const c = o(l);
    fetch(l.href, c);
  }
})();
function br(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default")
    ? n.default
    : n;
}
var Ql = { exports: {} },
  no = {},
  ql = { exports: {} },
  pe = {};
var fh;
function Yv() {
  if (fh) return pe;
  fh = 1;
  var n = Symbol.for("react.element"),
    r = Symbol.for("react.portal"),
    o = Symbol.for("react.fragment"),
    s = Symbol.for("react.strict_mode"),
    l = Symbol.for("react.profiler"),
    c = Symbol.for("react.provider"),
    f = Symbol.for("react.context"),
    h = Symbol.for("react.forward_ref"),
    p = Symbol.for("react.suspense"),
    g = Symbol.for("react.memo"),
    y = Symbol.for("react.lazy"),
    m = Symbol.iterator;
  function x(k) {
    return k === null || typeof k != "object"
      ? null
      : ((k = (m && k[m]) || k["@@iterator"]),
        typeof k == "function" ? k : null);
  }
  var T = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    R = Object.assign,
    P = {};
  function C(k, O, K) {
    (this.props = k),
      (this.context = O),
      (this.refs = P),
      (this.updater = K || T);
  }
  (C.prototype.isReactComponent = {}),
    (C.prototype.setState = function (k, O) {
      if (typeof k != "object" && typeof k != "function" && k != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, k, O, "setState");
    }),
    (C.prototype.forceUpdate = function (k) {
      this.updater.enqueueForceUpdate(this, k, "forceUpdate");
    });
  function N() {}
  N.prototype = C.prototype;
  function D(k, O, K) {
    (this.props = k),
      (this.context = O),
      (this.refs = P),
      (this.updater = K || T);
  }
  var j = (D.prototype = new N());
  (j.constructor = D), R(j, C.prototype), (j.isPureReactComponent = !0);
  var W = Array.isArray,
    $ = Object.prototype.hasOwnProperty,
    Z = { current: null },
    le = { key: !0, ref: !0, __self: !0, __source: !0 };
  function X(k, O, K) {
    var te,
      re = {},
      ce = null,
      ge = null;
    if (O != null)
      for (te in (O.ref !== void 0 && (ge = O.ref),
      O.key !== void 0 && (ce = "" + O.key),
      O))
        $.call(O, te) && !le.hasOwnProperty(te) && (re[te] = O[te]);
    var ie = arguments.length - 2;
    if (ie === 1) re.children = K;
    else if (1 < ie) {
      for (var we = Array(ie), Xe = 0; Xe < ie; Xe++)
        we[Xe] = arguments[Xe + 2];
      re.children = we;
    }
    if (k && k.defaultProps)
      for (te in ((ie = k.defaultProps), ie))
        re[te] === void 0 && (re[te] = ie[te]);
    return {
      $$typeof: n,
      type: k,
      key: ce,
      ref: ge,
      props: re,
      _owner: Z.current,
    };
  }
  function me(k, O) {
    return {
      $$typeof: n,
      type: k.type,
      key: O,
      ref: k.ref,
      props: k.props,
      _owner: k._owner,
    };
  }
  function xe(k) {
    return typeof k == "object" && k !== null && k.$$typeof === n;
  }
  function $e(k) {
    var O = { "=": "=0", ":": "=2" };
    return (
      "$" +
      k.replace(/[=:]/g, function (K) {
        return O[K];
      })
    );
  }
  var Ve = /\/+/g;
  function Se(k, O) {
    return typeof k == "object" && k !== null && k.key != null
      ? $e("" + k.key)
      : O.toString(36);
  }
  function je(k, O, K, te, re) {
    var ce = typeof k;
    (ce === "undefined" || ce === "boolean") && (k = null);
    var ge = !1;
    if (k === null) ge = !0;
    else
      switch (ce) {
        case "string":
        case "number":
          ge = !0;
          break;
        case "object":
          switch (k.$$typeof) {
            case n:
            case r:
              ge = !0;
          }
      }
    if (ge)
      return (
        (ge = k),
        (re = re(ge)),
        (k = te === "" ? "." + Se(ge, 0) : te),
        W(re)
          ? ((K = ""),
            k != null && (K = k.replace(Ve, "$&/") + "/"),
            je(re, O, K, "", function (Xe) {
              return Xe;
            }))
          : re != null &&
            (xe(re) &&
              (re = me(
                re,
                K +
                  (!re.key || (ge && ge.key === re.key)
                    ? ""
                    : ("" + re.key).replace(Ve, "$&/") + "/") +
                  k
              )),
            O.push(re)),
        1
      );
    if (((ge = 0), (te = te === "" ? "." : te + ":"), W(k)))
      for (var ie = 0; ie < k.length; ie++) {
        ce = k[ie];
        var we = te + Se(ce, ie);
        ge += je(ce, O, K, we, re);
      }
    else if (((we = x(k)), typeof we == "function"))
      for (k = we.call(k), ie = 0; !(ce = k.next()).done; )
        (ce = ce.value), (we = te + Se(ce, ie++)), (ge += je(ce, O, K, we, re));
    else if (ce === "object")
      throw (
        ((O = String(k)),
        Error(
          "Objects are not valid as a React child (found: " +
            (O === "[object Object]"
              ? "object with keys {" + Object.keys(k).join(", ") + "}"
              : O) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    return ge;
  }
  function Ee(k, O, K) {
    if (k == null) return k;
    var te = [],
      re = 0;
    return (
      je(k, te, "", "", function (ce) {
        return O.call(K, ce, re++);
      }),
      te
    );
  }
  function he(k) {
    if (k._status === -1) {
      var O = k._result;
      (O = O()),
        O.then(
          function (K) {
            (k._status === 0 || k._status === -1) &&
              ((k._status = 1), (k._result = K));
          },
          function (K) {
            (k._status === 0 || k._status === -1) &&
              ((k._status = 2), (k._result = K));
          }
        ),
        k._status === -1 && ((k._status = 0), (k._result = O));
    }
    if (k._status === 1) return k._result.default;
    throw k._result;
  }
  var ne = { current: null },
    B = { transition: null },
    J = {
      ReactCurrentDispatcher: ne,
      ReactCurrentBatchConfig: B,
      ReactCurrentOwner: Z,
    };
  function H() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (pe.Children = {
      map: Ee,
      forEach: function (k, O, K) {
        Ee(
          k,
          function () {
            O.apply(this, arguments);
          },
          K
        );
      },
      count: function (k) {
        var O = 0;
        return (
          Ee(k, function () {
            O++;
          }),
          O
        );
      },
      toArray: function (k) {
        return (
          Ee(k, function (O) {
            return O;
          }) || []
        );
      },
      only: function (k) {
        if (!xe(k))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return k;
      },
    }),
    (pe.Component = C),
    (pe.Fragment = o),
    (pe.Profiler = l),
    (pe.PureComponent = D),
    (pe.StrictMode = s),
    (pe.Suspense = p),
    (pe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = J),
    (pe.act = H),
    (pe.cloneElement = function (k, O, K) {
      if (k == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            k +
            "."
        );
      var te = R({}, k.props),
        re = k.key,
        ce = k.ref,
        ge = k._owner;
      if (O != null) {
        if (
          (O.ref !== void 0 && ((ce = O.ref), (ge = Z.current)),
          O.key !== void 0 && (re = "" + O.key),
          k.type && k.type.defaultProps)
        )
          var ie = k.type.defaultProps;
        for (we in O)
          $.call(O, we) &&
            !le.hasOwnProperty(we) &&
            (te[we] = O[we] === void 0 && ie !== void 0 ? ie[we] : O[we]);
      }
      var we = arguments.length - 2;
      if (we === 1) te.children = K;
      else if (1 < we) {
        ie = Array(we);
        for (var Xe = 0; Xe < we; Xe++) ie[Xe] = arguments[Xe + 2];
        te.children = ie;
      }
      return {
        $$typeof: n,
        type: k.type,
        key: re,
        ref: ce,
        props: te,
        _owner: ge,
      };
    }),
    (pe.createContext = function (k) {
      return (
        (k = {
          $$typeof: f,
          _currentValue: k,
          _currentValue2: k,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (k.Provider = { $$typeof: c, _context: k }),
        (k.Consumer = k)
      );
    }),
    (pe.createElement = X),
    (pe.createFactory = function (k) {
      var O = X.bind(null, k);
      return (O.type = k), O;
    }),
    (pe.createRef = function () {
      return { current: null };
    }),
    (pe.forwardRef = function (k) {
      return { $$typeof: h, render: k };
    }),
    (pe.isValidElement = xe),
    (pe.lazy = function (k) {
      return { $$typeof: y, _payload: { _status: -1, _result: k }, _init: he };
    }),
    (pe.memo = function (k, O) {
      return { $$typeof: g, type: k, compare: O === void 0 ? null : O };
    }),
    (pe.startTransition = function (k) {
      var O = B.transition;
      B.transition = {};
      try {
        k();
      } finally {
        B.transition = O;
      }
    }),
    (pe.unstable_act = H),
    (pe.useCallback = function (k, O) {
      return ne.current.useCallback(k, O);
    }),
    (pe.useContext = function (k) {
      return ne.current.useContext(k);
    }),
    (pe.useDebugValue = function () {}),
    (pe.useDeferredValue = function (k) {
      return ne.current.useDeferredValue(k);
    }),
    (pe.useEffect = function (k, O) {
      return ne.current.useEffect(k, O);
    }),
    (pe.useId = function () {
      return ne.current.useId();
    }),
    (pe.useImperativeHandle = function (k, O, K) {
      return ne.current.useImperativeHandle(k, O, K);
    }),
    (pe.useInsertionEffect = function (k, O) {
      return ne.current.useInsertionEffect(k, O);
    }),
    (pe.useLayoutEffect = function (k, O) {
      return ne.current.useLayoutEffect(k, O);
    }),
    (pe.useMemo = function (k, O) {
      return ne.current.useMemo(k, O);
    }),
    (pe.useReducer = function (k, O, K) {
      return ne.current.useReducer(k, O, K);
    }),
    (pe.useRef = function (k) {
      return ne.current.useRef(k);
    }),
    (pe.useState = function (k) {
      return ne.current.useState(k);
    }),
    (pe.useSyncExternalStore = function (k, O, K) {
      return ne.current.useSyncExternalStore(k, O, K);
    }),
    (pe.useTransition = function () {
      return ne.current.useTransition();
    }),
    (pe.version = "18.3.1"),
    pe
  );
}
var dh;
function sa() {
  return dh || ((dh = 1), (ql.exports = Yv())), ql.exports;
}
var hh;
function Xv() {
  if (hh) return no;
  hh = 1;
  var n = sa(),
    r = Symbol.for("react.element"),
    o = Symbol.for("react.fragment"),
    s = Object.prototype.hasOwnProperty,
    l = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    c = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(h, p, g) {
    var y,
      m = {},
      x = null,
      T = null;
    g !== void 0 && (x = "" + g),
      p.key !== void 0 && (x = "" + p.key),
      p.ref !== void 0 && (T = p.ref);
    for (y in p) s.call(p, y) && !c.hasOwnProperty(y) && (m[y] = p[y]);
    if (h && h.defaultProps)
      for (y in ((p = h.defaultProps), p)) m[y] === void 0 && (m[y] = p[y]);
    return {
      $$typeof: r,
      type: h,
      key: x,
      ref: T,
      props: m,
      _owner: l.current,
    };
  }
  return (no.Fragment = o), (no.jsx = f), (no.jsxs = f), no;
}
var ph;
function Qv() {
  return ph || ((ph = 1), (Ql.exports = Xv())), Ql.exports;
}
var _ = Qv(),
  b = sa();
const U = br(b);
var Bs = {},
  Zl = { exports: {} },
  xt = {},
  Jl = { exports: {} },
  eu = {};
var mh;
function qv() {
  return (
    mh ||
      ((mh = 1),
      (function (n) {
        function r(B, J) {
          var H = B.length;
          B.push(J);
          e: for (; 0 < H; ) {
            var k = (H - 1) >>> 1,
              O = B[k];
            if (0 < l(O, J)) (B[k] = J), (B[H] = O), (H = k);
            else break e;
          }
        }
        function o(B) {
          return B.length === 0 ? null : B[0];
        }
        function s(B) {
          if (B.length === 0) return null;
          var J = B[0],
            H = B.pop();
          if (H !== J) {
            B[0] = H;
            e: for (var k = 0, O = B.length, K = O >>> 1; k < K; ) {
              var te = 2 * (k + 1) - 1,
                re = B[te],
                ce = te + 1,
                ge = B[ce];
              if (0 > l(re, H))
                ce < O && 0 > l(ge, re)
                  ? ((B[k] = ge), (B[ce] = H), (k = ce))
                  : ((B[k] = re), (B[te] = H), (k = te));
              else if (ce < O && 0 > l(ge, H))
                (B[k] = ge), (B[ce] = H), (k = ce);
              else break e;
            }
          }
          return J;
        }
        function l(B, J) {
          var H = B.sortIndex - J.sortIndex;
          return H !== 0 ? H : B.id - J.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var c = performance;
          n.unstable_now = function () {
            return c.now();
          };
        } else {
          var f = Date,
            h = f.now();
          n.unstable_now = function () {
            return f.now() - h;
          };
        }
        var p = [],
          g = [],
          y = 1,
          m = null,
          x = 3,
          T = !1,
          R = !1,
          P = !1,
          C = typeof setTimeout == "function" ? setTimeout : null,
          N = typeof clearTimeout == "function" ? clearTimeout : null,
          D = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function j(B) {
          for (var J = o(g); J !== null; ) {
            if (J.callback === null) s(g);
            else if (J.startTime <= B)
              s(g), (J.sortIndex = J.expirationTime), r(p, J);
            else break;
            J = o(g);
          }
        }
        function W(B) {
          if (((P = !1), j(B), !R))
            if (o(p) !== null) (R = !0), he($);
            else {
              var J = o(g);
              J !== null && ne(W, J.startTime - B);
            }
        }
        function $(B, J) {
          (R = !1), P && ((P = !1), N(X), (X = -1)), (T = !0);
          var H = x;
          try {
            for (
              j(J), m = o(p);
              m !== null && (!(m.expirationTime > J) || (B && !$e()));

            ) {
              var k = m.callback;
              if (typeof k == "function") {
                (m.callback = null), (x = m.priorityLevel);
                var O = k(m.expirationTime <= J);
                (J = n.unstable_now()),
                  typeof O == "function"
                    ? (m.callback = O)
                    : m === o(p) && s(p),
                  j(J);
              } else s(p);
              m = o(p);
            }
            if (m !== null) var K = !0;
            else {
              var te = o(g);
              te !== null && ne(W, te.startTime - J), (K = !1);
            }
            return K;
          } finally {
            (m = null), (x = H), (T = !1);
          }
        }
        var Z = !1,
          le = null,
          X = -1,
          me = 5,
          xe = -1;
        function $e() {
          return !(n.unstable_now() - xe < me);
        }
        function Ve() {
          if (le !== null) {
            var B = n.unstable_now();
            xe = B;
            var J = !0;
            try {
              J = le(!0, B);
            } finally {
              J ? Se() : ((Z = !1), (le = null));
            }
          } else Z = !1;
        }
        var Se;
        if (typeof D == "function")
          Se = function () {
            D(Ve);
          };
        else if (typeof MessageChannel < "u") {
          var je = new MessageChannel(),
            Ee = je.port2;
          (je.port1.onmessage = Ve),
            (Se = function () {
              Ee.postMessage(null);
            });
        } else
          Se = function () {
            C(Ve, 0);
          };
        function he(B) {
          (le = B), Z || ((Z = !0), Se());
        }
        function ne(B, J) {
          X = C(function () {
            B(n.unstable_now());
          }, J);
        }
        (n.unstable_IdlePriority = 5),
          (n.unstable_ImmediatePriority = 1),
          (n.unstable_LowPriority = 4),
          (n.unstable_NormalPriority = 3),
          (n.unstable_Profiling = null),
          (n.unstable_UserBlockingPriority = 2),
          (n.unstable_cancelCallback = function (B) {
            B.callback = null;
          }),
          (n.unstable_continueExecution = function () {
            R || T || ((R = !0), he($));
          }),
          (n.unstable_forceFrameRate = function (B) {
            0 > B || 125 < B
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (me = 0 < B ? Math.floor(1e3 / B) : 5);
          }),
          (n.unstable_getCurrentPriorityLevel = function () {
            return x;
          }),
          (n.unstable_getFirstCallbackNode = function () {
            return o(p);
          }),
          (n.unstable_next = function (B) {
            switch (x) {
              case 1:
              case 2:
              case 3:
                var J = 3;
                break;
              default:
                J = x;
            }
            var H = x;
            x = J;
            try {
              return B();
            } finally {
              x = H;
            }
          }),
          (n.unstable_pauseExecution = function () {}),
          (n.unstable_requestPaint = function () {}),
          (n.unstable_runWithPriority = function (B, J) {
            switch (B) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                B = 3;
            }
            var H = x;
            x = B;
            try {
              return J();
            } finally {
              x = H;
            }
          }),
          (n.unstable_scheduleCallback = function (B, J, H) {
            var k = n.unstable_now();
            switch (
              (typeof H == "object" && H !== null
                ? ((H = H.delay),
                  (H = typeof H == "number" && 0 < H ? k + H : k))
                : (H = k),
              B)
            ) {
              case 1:
                var O = -1;
                break;
              case 2:
                O = 250;
                break;
              case 5:
                O = 1073741823;
                break;
              case 4:
                O = 1e4;
                break;
              default:
                O = 5e3;
            }
            return (
              (O = H + O),
              (B = {
                id: y++,
                callback: J,
                priorityLevel: B,
                startTime: H,
                expirationTime: O,
                sortIndex: -1,
              }),
              H > k
                ? ((B.sortIndex = H),
                  r(g, B),
                  o(p) === null &&
                    B === o(g) &&
                    (P ? (N(X), (X = -1)) : (P = !0), ne(W, H - k)))
                : ((B.sortIndex = O), r(p, B), R || T || ((R = !0), he($))),
              B
            );
          }),
          (n.unstable_shouldYield = $e),
          (n.unstable_wrapCallback = function (B) {
            var J = x;
            return function () {
              var H = x;
              x = J;
              try {
                return B.apply(this, arguments);
              } finally {
                x = H;
              }
            };
          });
      })(eu)),
    eu
  );
}
var gh;
function Zv() {
  return gh || ((gh = 1), (Jl.exports = qv())), Jl.exports;
}
var yh;
function Jv() {
  if (yh) return xt;
  yh = 1;
  var n = sa(),
    r = Zv();
  function o(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        i = 1;
      i < arguments.length;
      i++
    )
      t += "&args[]=" + encodeURIComponent(arguments[i]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var s = new Set(),
    l = {};
  function c(e, t) {
    f(e, t), f(e + "Capture", t);
  }
  function f(e, t) {
    for (l[e] = t, e = 0; e < t.length; e++) s.add(t[e]);
  }
  var h = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    p = Object.prototype.hasOwnProperty,
    g =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    y = {},
    m = {};
  function x(e) {
    return p.call(m, e)
      ? !0
      : p.call(y, e)
      ? !1
      : g.test(e)
      ? (m[e] = !0)
      : ((y[e] = !0), !1);
  }
  function T(e, t, i, a) {
    if (i !== null && i.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return a
          ? !1
          : i !== null
          ? !i.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function R(e, t, i, a) {
    if (t === null || typeof t > "u" || T(e, t, i, a)) return !0;
    if (a) return !1;
    if (i !== null)
      switch (i.type) {
        case 3:
          return !t;
        case 4:
          return t === !1;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t;
      }
    return !1;
  }
  function P(e, t, i, a, u, d, v) {
    (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = a),
      (this.attributeNamespace = u),
      (this.mustUseProperty = i),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = d),
      (this.removeEmptyString = v);
  }
  var C = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      C[e] = new P(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      C[t] = new P(t, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (
      e
    ) {
      C[e] = new P(e, 2, !1, e.toLowerCase(), null, !1, !1);
    }),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      C[e] = new P(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        C[e] = new P(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      C[e] = new P(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      C[e] = new P(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      C[e] = new P(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      C[e] = new P(e, 5, !1, e.toLowerCase(), null, !1, !1);
    });
  var N = /[\-:]([a-z])/g;
  function D(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(N, D);
      C[t] = new P(t, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(N, D);
        C[t] = new P(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(N, D);
      C[t] = new P(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      C[e] = new P(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (C.xlinkHref = new P(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      C[e] = new P(e, 1, !1, e.toLowerCase(), null, !0, !0);
    });
  function j(e, t, i, a) {
    var u = C.hasOwnProperty(t) ? C[t] : null;
    (u !== null
      ? u.type !== 0
      : a ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (R(t, i, u, a) && (i = null),
      a || u === null
        ? x(t) &&
          (i === null ? e.removeAttribute(t) : e.setAttribute(t, "" + i))
        : u.mustUseProperty
        ? (e[u.propertyName] = i === null ? (u.type === 3 ? !1 : "") : i)
        : ((t = u.attributeName),
          (a = u.attributeNamespace),
          i === null
            ? e.removeAttribute(t)
            : ((u = u.type),
              (i = u === 3 || (u === 4 && i === !0) ? "" : "" + i),
              a ? e.setAttributeNS(a, t, i) : e.setAttribute(t, i))));
  }
  var W = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    $ = Symbol.for("react.element"),
    Z = Symbol.for("react.portal"),
    le = Symbol.for("react.fragment"),
    X = Symbol.for("react.strict_mode"),
    me = Symbol.for("react.profiler"),
    xe = Symbol.for("react.provider"),
    $e = Symbol.for("react.context"),
    Ve = Symbol.for("react.forward_ref"),
    Se = Symbol.for("react.suspense"),
    je = Symbol.for("react.suspense_list"),
    Ee = Symbol.for("react.memo"),
    he = Symbol.for("react.lazy"),
    ne = Symbol.for("react.offscreen"),
    B = Symbol.iterator;
  function J(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (B && e[B]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var H = Object.assign,
    k;
  function O(e) {
    if (k === void 0)
      try {
        throw Error();
      } catch (i) {
        var t = i.stack.trim().match(/\n( *(at )?)/);
        k = (t && t[1]) || "";
      }
    return (
      `
` +
      k +
      e
    );
  }
  var K = !1;
  function te(e, t) {
    if (!e || K) return "";
    K = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t)
        if (
          ((t = function () {
            throw Error();
          }),
          Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(t, []);
          } catch (M) {
            var a = M;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (M) {
            a = M;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (M) {
          a = M;
        }
        e();
      }
    } catch (M) {
      if (M && a && typeof M.stack == "string") {
        for (
          var u = M.stack.split(`
`),
            d = a.stack.split(`
`),
            v = u.length - 1,
            w = d.length - 1;
          1 <= v && 0 <= w && u[v] !== d[w];

        )
          w--;
        for (; 1 <= v && 0 <= w; v--, w--)
          if (u[v] !== d[w]) {
            if (v !== 1 || w !== 1)
              do
                if ((v--, w--, 0 > w || u[v] !== d[w])) {
                  var S =
                    `
` + u[v].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      S.includes("<anonymous>") &&
                      (S = S.replace("<anonymous>", e.displayName)),
                    S
                  );
                }
              while (1 <= v && 0 <= w);
            break;
          }
      }
    } finally {
      (K = !1), (Error.prepareStackTrace = i);
    }
    return (e = e ? e.displayName || e.name : "") ? O(e) : "";
  }
  function re(e) {
    switch (e.tag) {
      case 5:
        return O(e.type);
      case 16:
        return O("Lazy");
      case 13:
        return O("Suspense");
      case 19:
        return O("SuspenseList");
      case 0:
      case 2:
      case 15:
        return (e = te(e.type, !1)), e;
      case 11:
        return (e = te(e.type.render, !1)), e;
      case 1:
        return (e = te(e.type, !0)), e;
      default:
        return "";
    }
  }
  function ce(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case le:
        return "Fragment";
      case Z:
        return "Portal";
      case me:
        return "Profiler";
      case X:
        return "StrictMode";
      case Se:
        return "Suspense";
      case je:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case $e:
          return (e.displayName || "Context") + ".Consumer";
        case xe:
          return (e._context.displayName || "Context") + ".Provider";
        case Ve:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case Ee:
          return (
            (t = e.displayName || null), t !== null ? t : ce(e.type) || "Memo"
          );
        case he:
          (t = e._payload), (e = e._init);
          try {
            return ce(e(t));
          } catch {}
      }
    return null;
  }
  function ge(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = t.render),
          (e = e.displayName || e.name || ""),
          t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return ce(t);
      case 8:
        return t === X ? "StrictMode" : "Mode";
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
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function ie(e) {
    switch (typeof e) {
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
  function we(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Xe(e) {
    var t = we(e) ? "checked" : "value",
      i = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      a = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof i < "u" &&
      typeof i.get == "function" &&
      typeof i.set == "function"
    ) {
      var u = i.get,
        d = i.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return u.call(this);
          },
          set: function (v) {
            (a = "" + v), d.call(this, v);
          },
        }),
        Object.defineProperty(e, t, { enumerable: i.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (v) {
            a = "" + v;
          },
          stopTracking: function () {
            (e._valueTracker = null), delete e[t];
          },
        }
      );
    }
  }
  function ln(e) {
    e._valueTracker || (e._valueTracker = Xe(e));
  }
  function un(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var i = t.getValue(),
      a = "";
    return (
      e && (a = we(e) ? (e.checked ? "true" : "false") : e.value),
      (e = a),
      e !== i ? (t.setValue(e), !0) : !1
    );
  }
  function Lr(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function or(e, t) {
    var i = t.checked;
    return H({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: i ?? e._wrapperState.initialChecked,
    });
  }
  function bo(e, t) {
    var i = t.defaultValue == null ? "" : t.defaultValue,
      a = t.checked != null ? t.checked : t.defaultChecked;
    (i = ie(t.value != null ? t.value : i)),
      (e._wrapperState = {
        initialChecked: a,
        initialValue: i,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      });
  }
  function gi(e, t) {
    (t = t.checked), t != null && j(e, "checked", t, !1);
  }
  function cn(e, t) {
    gi(e, t);
    var i = ie(t.value),
      a = t.type;
    if (i != null)
      a === "number"
        ? ((i === 0 && e.value === "") || e.value != i) && (e.value = "" + i)
        : e.value !== "" + i && (e.value = "" + i);
    else if (a === "submit" || a === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value")
      ? Tt(e, t.type, i)
      : t.hasOwnProperty("defaultValue") && Tt(e, t.type, ie(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked);
  }
  function yi(e, t, i) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var a = t.type;
      if (
        !(
          (a !== "submit" && a !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        )
      )
        return;
      (t = "" + e._wrapperState.initialValue),
        i || t === e.value || (e.value = t),
        (e.defaultValue = t);
    }
    (i = e.name),
      i !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      i !== "" && (e.name = i);
  }
  function Tt(e, t, i) {
    (t !== "number" || Lr(e.ownerDocument) !== e) &&
      (i == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + i && (e.defaultValue = "" + i));
  }
  var sr = Array.isArray;
  function bn(e, t, i, a) {
    if (((e = e.options), t)) {
      t = {};
      for (var u = 0; u < i.length; u++) t["$" + i[u]] = !0;
      for (i = 0; i < e.length; i++)
        (u = t.hasOwnProperty("$" + e[i].value)),
          e[i].selected !== u && (e[i].selected = u),
          u && a && (e[i].defaultSelected = !0);
    } else {
      for (i = "" + ie(i), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === i) {
          (e[u].selected = !0), a && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function et(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return H({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function fn(e, t) {
    var i = t.value;
    if (i == null) {
      if (((i = t.children), (t = t.defaultValue), i != null)) {
        if (t != null) throw Error(o(92));
        if (sr(i)) {
          if (1 < i.length) throw Error(o(93));
          i = i[0];
        }
        t = i;
      }
      t == null && (t = ""), (i = t);
    }
    e._wrapperState = { initialValue: ie(i) };
  }
  function No(e, t) {
    var i = ie(t.value),
      a = ie(t.defaultValue);
    i != null &&
      ((i = "" + i),
      i !== e.value && (e.value = i),
      t.defaultValue == null && e.defaultValue !== i && (e.defaultValue = i)),
      a != null && (e.defaultValue = "" + a);
  }
  function Lo(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function ar(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function vi(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? ar(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
  }
  var lr,
    Mr = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, i, a, u) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, i, a, u);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          lr = lr || document.createElement("div"),
            lr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = lr.firstChild;
          e.firstChild;

        )
          e.removeChild(e.firstChild);
        for (; t.firstChild; ) e.appendChild(t.firstChild);
      }
    });
  function Nt(e, t) {
    if (t) {
      var i = e.firstChild;
      if (i && i === e.lastChild && i.nodeType === 3) {
        i.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Nn = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0,
    },
    Ln = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Nn).forEach(function (e) {
    Ln.forEach(function (t) {
      (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Nn[t] = Nn[e]);
    });
  });
  function Mo(e, t, i) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : i || typeof t != "number" || t === 0 || (Nn.hasOwnProperty(e) && Nn[e])
      ? ("" + t).trim()
      : t + "px";
  }
  function _o(e, t) {
    e = e.style;
    for (var i in t)
      if (t.hasOwnProperty(i)) {
        var a = i.indexOf("--") === 0,
          u = Mo(i, t[i], a);
        i === "float" && (i = "cssFloat"), a ? e.setProperty(i, u) : (e[i] = u);
      }
  }
  var Do = H(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    }
  );
  function _r(e, t) {
    if (t) {
      if (Do[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function xi(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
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
  var ur = null;
  function Lt(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var wi = null,
    Mn = null,
    dn = null;
  function Si(e) {
    if ((e = zi(e))) {
      if (typeof wi != "function") throw Error(o(280));
      var t = e.stateNode;
      t && ((t = ts(t)), wi(e.stateNode, e.type, t));
    }
  }
  function fe(e) {
    Mn ? (dn ? dn.push(e) : (dn = [e])) : (Mn = e);
  }
  function Fe() {
    if (Mn) {
      var e = Mn,
        t = dn;
      if (((dn = Mn = null), Si(e), t)) for (e = 0; e < t.length; e++) Si(t[e]);
    }
  }
  function Ke(e, t) {
    return e(t);
  }
  function ot() {}
  var _n = !1;
  function He(e, t, i) {
    if (_n) return e(t, i);
    _n = !0;
    try {
      return Ke(e, t, i);
    } finally {
      (_n = !1), (Mn !== null || dn !== null) && (ot(), Fe());
    }
  }
  function Qe(e, t) {
    var i = e.stateNode;
    if (i === null) return null;
    var a = ts(i);
    if (a === null) return null;
    i = a[t];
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
        (a = !a.disabled) ||
          ((e = e.type),
          (a = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !a);
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (i && typeof i != "function") throw Error(o(231, t, typeof i));
    return i;
  }
  var Dn = !1;
  if (h)
    try {
      var tt = {};
      Object.defineProperty(tt, "passive", {
        get: function () {
          Dn = !0;
        },
      }),
        window.addEventListener("test", tt, tt),
        window.removeEventListener("test", tt, tt);
    } catch {
      Dn = !1;
    }
  function Et(e, t, i, a, u, d, v, w, S) {
    var M = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(i, M);
    } catch (V) {
      this.onError(V);
    }
  }
  var jn = !1,
    Mt = null,
    Ti = !1,
    ma = null,
    ty = {
      onError: function (e) {
        (jn = !0), (Mt = e);
      },
    };
  function ny(e, t, i, a, u, d, v, w, S) {
    (jn = !1), (Mt = null), Et.apply(ty, arguments);
  }
  function ry(e, t, i, a, u, d, v, w, S) {
    if ((ny.apply(this, arguments), jn)) {
      if (jn) {
        var M = Mt;
        (jn = !1), (Mt = null);
      } else throw Error(o(198));
      Ti || ((Ti = !0), (ma = M));
    }
  }
  function cr(e) {
    var t = e,
      i = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do (t = e), (t.flags & 4098) !== 0 && (i = t.return), (e = t.return);
      while (e);
    }
    return t.tag === 3 ? i : null;
  }
  function _c(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function Dc(e) {
    if (cr(e) !== e) throw Error(o(188));
  }
  function iy(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = cr(e)), t === null)) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var i = e, a = t; ; ) {
      var u = i.return;
      if (u === null) break;
      var d = u.alternate;
      if (d === null) {
        if (((a = u.return), a !== null)) {
          i = a;
          continue;
        }
        break;
      }
      if (u.child === d.child) {
        for (d = u.child; d; ) {
          if (d === i) return Dc(u), e;
          if (d === a) return Dc(u), t;
          d = d.sibling;
        }
        throw Error(o(188));
      }
      if (i.return !== a.return) (i = u), (a = d);
      else {
        for (var v = !1, w = u.child; w; ) {
          if (w === i) {
            (v = !0), (i = u), (a = d);
            break;
          }
          if (w === a) {
            (v = !0), (a = u), (i = d);
            break;
          }
          w = w.sibling;
        }
        if (!v) {
          for (w = d.child; w; ) {
            if (w === i) {
              (v = !0), (i = d), (a = u);
              break;
            }
            if (w === a) {
              (v = !0), (a = d), (i = u);
              break;
            }
            w = w.sibling;
          }
          if (!v) throw Error(o(189));
        }
      }
      if (i.alternate !== a) throw Error(o(190));
    }
    if (i.tag !== 3) throw Error(o(188));
    return i.stateNode.current === i ? e : t;
  }
  function jc(e) {
    return (e = iy(e)), e !== null ? Oc(e) : null;
  }
  function Oc(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Oc(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Ic = r.unstable_scheduleCallback,
    Vc = r.unstable_cancelCallback,
    oy = r.unstable_shouldYield,
    sy = r.unstable_requestPaint,
    Be = r.unstable_now,
    ay = r.unstable_getCurrentPriorityLevel,
    ga = r.unstable_ImmediatePriority,
    Fc = r.unstable_UserBlockingPriority,
    jo = r.unstable_NormalPriority,
    ly = r.unstable_LowPriority,
    Bc = r.unstable_IdlePriority,
    Oo = null,
    qt = null;
  function uy(e) {
    if (qt && typeof qt.onCommitFiberRoot == "function")
      try {
        qt.onCommitFiberRoot(Oo, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var Ut = Math.clz32 ? Math.clz32 : dy,
    cy = Math.log,
    fy = Math.LN2;
  function dy(e) {
    return (e >>>= 0), e === 0 ? 32 : (31 - ((cy(e) / fy) | 0)) | 0;
  }
  var Io = 64,
    Vo = 4194304;
  function Ei(e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Fo(e, t) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var a = 0,
      u = e.suspendedLanes,
      d = e.pingedLanes,
      v = i & 268435455;
    if (v !== 0) {
      var w = v & ~u;
      w !== 0 ? (a = Ei(w)) : ((d &= v), d !== 0 && (a = Ei(d)));
    } else (v = i & ~u), v !== 0 ? (a = Ei(v)) : d !== 0 && (a = Ei(d));
    if (a === 0) return 0;
    if (
      t !== 0 &&
      t !== a &&
      (t & u) === 0 &&
      ((u = a & -a), (d = t & -t), u >= d || (u === 16 && (d & 4194240) !== 0))
    )
      return t;
    if (((a & 4) !== 0 && (a |= i & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= a; 0 < t; )
        (i = 31 - Ut(t)), (u = 1 << i), (a |= e[i]), (t &= ~u);
    return a;
  }
  function hy(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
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
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function py(e, t) {
    for (
      var i = e.suspendedLanes,
        a = e.pingedLanes,
        u = e.expirationTimes,
        d = e.pendingLanes;
      0 < d;

    ) {
      var v = 31 - Ut(d),
        w = 1 << v,
        S = u[v];
      S === -1
        ? ((w & i) === 0 || (w & a) !== 0) && (u[v] = hy(w, t))
        : S <= t && (e.expiredLanes |= w),
        (d &= ~w);
    }
  }
  function ya(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function zc() {
    var e = Io;
    return (Io <<= 1), (Io & 4194240) === 0 && (Io = 64), e;
  }
  function va(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function Ci(e, t, i) {
    (e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - Ut(t)),
      (e[t] = i);
  }
  function my(e, t) {
    var i = e.pendingLanes & ~t;
    (e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements);
    var a = e.eventTimes;
    for (e = e.expirationTimes; 0 < i; ) {
      var u = 31 - Ut(i),
        d = 1 << u;
      (t[u] = 0), (a[u] = -1), (e[u] = -1), (i &= ~d);
    }
  }
  function xa(e, t) {
    var i = (e.entangledLanes |= t);
    for (e = e.entanglements; i; ) {
      var a = 31 - Ut(i),
        u = 1 << a;
      (u & t) | (e[a] & t) && (e[a] |= t), (i &= ~u);
    }
  }
  var Te = 0;
  function Uc(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var $c,
    wa,
    Hc,
    Wc,
    Kc,
    Sa = !1,
    Bo = [],
    On = null,
    In = null,
    Vn = null,
    ki = new Map(),
    Pi = new Map(),
    Fn = [],
    gy =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " "
      );
  function Gc(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        On = null;
        break;
      case "dragenter":
      case "dragleave":
        In = null;
        break;
      case "mouseover":
      case "mouseout":
        Vn = null;
        break;
      case "pointerover":
      case "pointerout":
        ki.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Pi.delete(t.pointerId);
    }
  }
  function Ri(e, t, i, a, u, d) {
    return e === null || e.nativeEvent !== d
      ? ((e = {
          blockedOn: t,
          domEventName: i,
          eventSystemFlags: a,
          nativeEvent: d,
          targetContainers: [u],
        }),
        t !== null && ((t = zi(t)), t !== null && wa(t)),
        e)
      : ((e.eventSystemFlags |= a),
        (t = e.targetContainers),
        u !== null && t.indexOf(u) === -1 && t.push(u),
        e);
  }
  function yy(e, t, i, a, u) {
    switch (t) {
      case "focusin":
        return (On = Ri(On, e, t, i, a, u)), !0;
      case "dragenter":
        return (In = Ri(In, e, t, i, a, u)), !0;
      case "mouseover":
        return (Vn = Ri(Vn, e, t, i, a, u)), !0;
      case "pointerover":
        var d = u.pointerId;
        return ki.set(d, Ri(ki.get(d) || null, e, t, i, a, u)), !0;
      case "gotpointercapture":
        return (
          (d = u.pointerId), Pi.set(d, Ri(Pi.get(d) || null, e, t, i, a, u)), !0
        );
    }
    return !1;
  }
  function Yc(e) {
    var t = fr(e.target);
    if (t !== null) {
      var i = cr(t);
      if (i !== null) {
        if (((t = i.tag), t === 13)) {
          if (((t = _c(i)), t !== null)) {
            (e.blockedOn = t),
              Kc(e.priority, function () {
                Hc(i);
              });
            return;
          }
        } else if (t === 3 && i.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = i.tag === 3 ? i.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function zo(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = Ea(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var a = new i.constructor(i.type, i);
        (ur = a), i.target.dispatchEvent(a), (ur = null);
      } else return (t = zi(i)), t !== null && wa(t), (e.blockedOn = i), !1;
      t.shift();
    }
    return !0;
  }
  function Xc(e, t, i) {
    zo(e) && i.delete(t);
  }
  function vy() {
    (Sa = !1),
      On !== null && zo(On) && (On = null),
      In !== null && zo(In) && (In = null),
      Vn !== null && zo(Vn) && (Vn = null),
      ki.forEach(Xc),
      Pi.forEach(Xc);
  }
  function Ai(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      Sa ||
        ((Sa = !0),
        r.unstable_scheduleCallback(r.unstable_NormalPriority, vy)));
  }
  function bi(e) {
    function t(u) {
      return Ai(u, e);
    }
    if (0 < Bo.length) {
      Ai(Bo[0], e);
      for (var i = 1; i < Bo.length; i++) {
        var a = Bo[i];
        a.blockedOn === e && (a.blockedOn = null);
      }
    }
    for (
      On !== null && Ai(On, e),
        In !== null && Ai(In, e),
        Vn !== null && Ai(Vn, e),
        ki.forEach(t),
        Pi.forEach(t),
        i = 0;
      i < Fn.length;
      i++
    )
      (a = Fn[i]), a.blockedOn === e && (a.blockedOn = null);
    for (; 0 < Fn.length && ((i = Fn[0]), i.blockedOn === null); )
      Yc(i), i.blockedOn === null && Fn.shift();
  }
  var Dr = W.ReactCurrentBatchConfig,
    Uo = !0;
  function xy(e, t, i, a) {
    var u = Te,
      d = Dr.transition;
    Dr.transition = null;
    try {
      (Te = 1), Ta(e, t, i, a);
    } finally {
      (Te = u), (Dr.transition = d);
    }
  }
  function wy(e, t, i, a) {
    var u = Te,
      d = Dr.transition;
    Dr.transition = null;
    try {
      (Te = 4), Ta(e, t, i, a);
    } finally {
      (Te = u), (Dr.transition = d);
    }
  }
  function Ta(e, t, i, a) {
    if (Uo) {
      var u = Ea(e, t, i, a);
      if (u === null) Ba(e, t, a, $o, i), Gc(e, a);
      else if (yy(u, e, t, i, a)) a.stopPropagation();
      else if ((Gc(e, a), t & 4 && -1 < gy.indexOf(e))) {
        for (; u !== null; ) {
          var d = zi(u);
          if (
            (d !== null && $c(d),
            (d = Ea(e, t, i, a)),
            d === null && Ba(e, t, a, $o, i),
            d === u)
          )
            break;
          u = d;
        }
        u !== null && a.stopPropagation();
      } else Ba(e, t, a, null, i);
    }
  }
  var $o = null;
  function Ea(e, t, i, a) {
    if ((($o = null), (e = Lt(a)), (e = fr(e)), e !== null))
      if (((t = cr(e)), t === null)) e = null;
      else if (((i = t.tag), i === 13)) {
        if (((e = _c(t)), e !== null)) return e;
        e = null;
      } else if (i === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return ($o = e), null;
  }
  function Qc(e) {
    switch (e) {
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
        return 1;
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
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (ay()) {
          case ga:
            return 1;
          case Fc:
            return 4;
          case jo:
          case ly:
            return 16;
          case Bc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Bn = null,
    Ca = null,
    Ho = null;
  function qc() {
    if (Ho) return Ho;
    var e,
      t = Ca,
      i = t.length,
      a,
      u = "value" in Bn ? Bn.value : Bn.textContent,
      d = u.length;
    for (e = 0; e < i && t[e] === u[e]; e++);
    var v = i - e;
    for (a = 1; a <= v && t[i - a] === u[d - a]; a++);
    return (Ho = u.slice(e, 1 < a ? 1 - a : void 0));
  }
  function Wo(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Ko() {
    return !0;
  }
  function Zc() {
    return !1;
  }
  function Ct(e) {
    function t(i, a, u, d, v) {
      (this._reactName = i),
        (this._targetInst = u),
        (this.type = a),
        (this.nativeEvent = d),
        (this.target = v),
        (this.currentTarget = null);
      for (var w in e)
        e.hasOwnProperty(w) && ((i = e[w]), (this[w] = i ? i(d) : d[w]));
      return (
        (this.isDefaultPrevented = (
          d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1
        )
          ? Ko
          : Zc),
        (this.isPropagationStopped = Zc),
        this
      );
    }
    return (
      H(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var i = this.nativeEvent;
          i &&
            (i.preventDefault
              ? i.preventDefault()
              : typeof i.returnValue != "unknown" && (i.returnValue = !1),
            (this.isDefaultPrevented = Ko));
        },
        stopPropagation: function () {
          var i = this.nativeEvent;
          i &&
            (i.stopPropagation
              ? i.stopPropagation()
              : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0),
            (this.isPropagationStopped = Ko));
        },
        persist: function () {},
        isPersistent: Ko,
      }),
      t
    );
  }
  var jr = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    ka = Ct(jr),
    Ni = H({}, jr, { view: 0, detail: 0 }),
    Sy = Ct(Ni),
    Pa,
    Ra,
    Li,
    Go = H({}, Ni, {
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
      getModifierState: ba,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Li &&
              (Li && e.type === "mousemove"
                ? ((Pa = e.screenX - Li.screenX), (Ra = e.screenY - Li.screenY))
                : (Ra = Pa = 0),
              (Li = e)),
            Pa);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Ra;
      },
    }),
    Jc = Ct(Go),
    Ty = H({}, Go, { dataTransfer: 0 }),
    Ey = Ct(Ty),
    Cy = H({}, Ni, { relatedTarget: 0 }),
    Aa = Ct(Cy),
    ky = H({}, jr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Py = Ct(ky),
    Ry = H({}, jr, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Ay = Ct(Ry),
    by = H({}, jr, { data: 0 }),
    ef = Ct(by),
    Ny = {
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
      MozPrintableKey: "Unidentified",
    },
    Ly = {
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
      224: "Meta",
    },
    My = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function _y(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = My[e])
      ? !!t[e]
      : !1;
  }
  function ba() {
    return _y;
  }
  var Dy = H({}, Ni, {
      key: function (e) {
        if (e.key) {
          var t = Ny[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = Wo(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
          ? Ly[e.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: ba,
      charCode: function (e) {
        return e.type === "keypress" ? Wo(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? Wo(e)
          : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
      },
    }),
    jy = Ct(Dy),
    Oy = H({}, Go, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    tf = Ct(Oy),
    Iy = H({}, Ni, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: ba,
    }),
    Vy = Ct(Iy),
    Fy = H({}, jr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    By = Ct(Fy),
    zy = H({}, Go, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
          ? -e.wheelDeltaX
          : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
          ? -e.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Uy = Ct(zy),
    $y = [9, 13, 27, 32],
    Na = h && "CompositionEvent" in window,
    Mi = null;
  h && "documentMode" in document && (Mi = document.documentMode);
  var Hy = h && "TextEvent" in window && !Mi,
    nf = h && (!Na || (Mi && 8 < Mi && 11 >= Mi)),
    rf = " ",
    of = !1;
  function sf(e, t) {
    switch (e) {
      case "keyup":
        return $y.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function af(e) {
    return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
  }
  var Or = !1;
  function Wy(e, t) {
    switch (e) {
      case "compositionend":
        return af(t);
      case "keypress":
        return t.which !== 32 ? null : ((of = !0), rf);
      case "textInput":
        return (e = t.data), e === rf && of ? null : e;
      default:
        return null;
    }
  }
  function Ky(e, t) {
    if (Or)
      return e === "compositionend" || (!Na && sf(e, t))
        ? ((e = qc()), (Ho = Ca = Bn = null), (Or = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return nf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Gy = {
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
    week: !0,
  };
  function lf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Gy[e.type] : t === "textarea";
  }
  function uf(e, t, i, a) {
    fe(a),
      (t = Zo(t, "onChange")),
      0 < t.length &&
        ((i = new ka("onChange", "change", null, i, a)),
        e.push({ event: i, listeners: t }));
  }
  var _i = null,
    Di = null;
  function Yy(e) {
    Rf(e, 0);
  }
  function Yo(e) {
    var t = zr(e);
    if (un(t)) return e;
  }
  function Xy(e, t) {
    if (e === "change") return t;
  }
  var cf = !1;
  if (h) {
    var La;
    if (h) {
      var Ma = "oninput" in document;
      if (!Ma) {
        var ff = document.createElement("div");
        ff.setAttribute("oninput", "return;"),
          (Ma = typeof ff.oninput == "function");
      }
      La = Ma;
    } else La = !1;
    cf = La && (!document.documentMode || 9 < document.documentMode);
  }
  function df() {
    _i && (_i.detachEvent("onpropertychange", hf), (Di = _i = null));
  }
  function hf(e) {
    if (e.propertyName === "value" && Yo(Di)) {
      var t = [];
      uf(t, Di, e, Lt(e)), He(Yy, t);
    }
  }
  function Qy(e, t, i) {
    e === "focusin"
      ? (df(), (_i = t), (Di = i), _i.attachEvent("onpropertychange", hf))
      : e === "focusout" && df();
  }
  function qy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Yo(Di);
  }
  function Zy(e, t) {
    if (e === "click") return Yo(t);
  }
  function Jy(e, t) {
    if (e === "input" || e === "change") return Yo(t);
  }
  function ev(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var $t = typeof Object.is == "function" ? Object.is : ev;
  function ji(e, t) {
    if ($t(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var i = Object.keys(e),
      a = Object.keys(t);
    if (i.length !== a.length) return !1;
    for (a = 0; a < i.length; a++) {
      var u = i[a];
      if (!p.call(t, u) || !$t(e[u], t[u])) return !1;
    }
    return !0;
  }
  function pf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function mf(e, t) {
    var i = pf(e);
    e = 0;
    for (var a; i; ) {
      if (i.nodeType === 3) {
        if (((a = e + i.textContent.length), e <= t && a >= t))
          return { node: i, offset: t - e };
        e = a;
      }
      e: {
        for (; i; ) {
          if (i.nextSibling) {
            i = i.nextSibling;
            break e;
          }
          i = i.parentNode;
        }
        i = void 0;
      }
      i = pf(i);
    }
  }
  function gf(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
        ? gf(e, t.parentNode)
        : "contains" in e
        ? e.contains(t)
        : e.compareDocumentPosition
        ? !!(e.compareDocumentPosition(t) & 16)
        : !1
      : !1;
  }
  function yf() {
    for (var e = window, t = Lr(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof t.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = t.contentWindow;
      else break;
      t = Lr(e.document);
    }
    return t;
  }
  function _a(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function tv(e) {
    var t = yf(),
      i = e.focusedElem,
      a = e.selectionRange;
    if (
      t !== i &&
      i &&
      i.ownerDocument &&
      gf(i.ownerDocument.documentElement, i)
    ) {
      if (a !== null && _a(i)) {
        if (
          ((t = a.start),
          (e = a.end),
          e === void 0 && (e = t),
          "selectionStart" in i)
        )
          (i.selectionStart = t),
            (i.selectionEnd = Math.min(e, i.value.length));
        else if (
          ((e = ((t = i.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var u = i.textContent.length,
            d = Math.min(a.start, u);
          (a = a.end === void 0 ? d : Math.min(a.end, u)),
            !e.extend && d > a && ((u = a), (a = d), (d = u)),
            (u = mf(i, d));
          var v = mf(i, a);
          u &&
            v &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== u.node ||
              e.anchorOffset !== u.offset ||
              e.focusNode !== v.node ||
              e.focusOffset !== v.offset) &&
            ((t = t.createRange()),
            t.setStart(u.node, u.offset),
            e.removeAllRanges(),
            d > a
              ? (e.addRange(t), e.extend(v.node, v.offset))
              : (t.setEnd(v.node, v.offset), e.addRange(t)));
        }
      }
      for (t = [], e = i; (e = e.parentNode); )
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof i.focus == "function" && i.focus(), i = 0; i < t.length; i++)
        (e = t[i]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top);
    }
  }
  var nv = h && "documentMode" in document && 11 >= document.documentMode,
    Ir = null,
    Da = null,
    Oi = null,
    ja = !1;
  function vf(e, t, i) {
    var a =
      i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    ja ||
      Ir == null ||
      Ir !== Lr(a) ||
      ((a = Ir),
      "selectionStart" in a && _a(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (Oi && ji(Oi, a)) ||
        ((Oi = a),
        (a = Zo(Da, "onSelect")),
        0 < a.length &&
          ((t = new ka("onSelect", "select", null, t, i)),
          e.push({ event: t, listeners: a }),
          (t.target = Ir))));
  }
  function Xo(e, t) {
    var i = {};
    return (
      (i[e.toLowerCase()] = t.toLowerCase()),
      (i["Webkit" + e] = "webkit" + t),
      (i["Moz" + e] = "moz" + t),
      i
    );
  }
  var Vr = {
      animationend: Xo("Animation", "AnimationEnd"),
      animationiteration: Xo("Animation", "AnimationIteration"),
      animationstart: Xo("Animation", "AnimationStart"),
      transitionend: Xo("Transition", "TransitionEnd"),
    },
    Oa = {},
    xf = {};
  h &&
    ((xf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Vr.animationend.animation,
      delete Vr.animationiteration.animation,
      delete Vr.animationstart.animation),
    "TransitionEvent" in window || delete Vr.transitionend.transition);
  function Qo(e) {
    if (Oa[e]) return Oa[e];
    if (!Vr[e]) return e;
    var t = Vr[e],
      i;
    for (i in t) if (t.hasOwnProperty(i) && i in xf) return (Oa[e] = t[i]);
    return e;
  }
  var wf = Qo("animationend"),
    Sf = Qo("animationiteration"),
    Tf = Qo("animationstart"),
    Ef = Qo("transitionend"),
    Cf = new Map(),
    kf =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  function zn(e, t) {
    Cf.set(e, t), c(t, [e]);
  }
  for (var Ia = 0; Ia < kf.length; Ia++) {
    var Va = kf[Ia],
      rv = Va.toLowerCase(),
      iv = Va[0].toUpperCase() + Va.slice(1);
    zn(rv, "on" + iv);
  }
  zn(wf, "onAnimationEnd"),
    zn(Sf, "onAnimationIteration"),
    zn(Tf, "onAnimationStart"),
    zn("dblclick", "onDoubleClick"),
    zn("focusin", "onFocus"),
    zn("focusout", "onBlur"),
    zn(Ef, "onTransitionEnd"),
    f("onMouseEnter", ["mouseout", "mouseover"]),
    f("onMouseLeave", ["mouseout", "mouseover"]),
    f("onPointerEnter", ["pointerout", "pointerover"]),
    f("onPointerLeave", ["pointerout", "pointerover"]),
    c(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    c(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    c("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    c(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    c(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    c(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var Ii =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    ov = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Ii)
    );
  function Pf(e, t, i) {
    var a = e.type || "unknown-event";
    (e.currentTarget = i), ry(a, t, void 0, e), (e.currentTarget = null);
  }
  function Rf(e, t) {
    t = (t & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var a = e[i],
        u = a.event;
      a = a.listeners;
      e: {
        var d = void 0;
        if (t)
          for (var v = a.length - 1; 0 <= v; v--) {
            var w = a[v],
              S = w.instance,
              M = w.currentTarget;
            if (((w = w.listener), S !== d && u.isPropagationStopped()))
              break e;
            Pf(u, w, M), (d = S);
          }
        else
          for (v = 0; v < a.length; v++) {
            if (
              ((w = a[v]),
              (S = w.instance),
              (M = w.currentTarget),
              (w = w.listener),
              S !== d && u.isPropagationStopped())
            )
              break e;
            Pf(u, w, M), (d = S);
          }
      }
    }
    if (Ti) throw ((e = ma), (Ti = !1), (ma = null), e);
  }
  function ke(e, t) {
    var i = t[Ka];
    i === void 0 && (i = t[Ka] = new Set());
    var a = e + "__bubble";
    i.has(a) || (Af(t, e, 2, !1), i.add(a));
  }
  function Fa(e, t, i) {
    var a = 0;
    t && (a |= 4), Af(i, e, a, t);
  }
  var qo = "_reactListening" + Math.random().toString(36).slice(2);
  function Vi(e) {
    if (!e[qo]) {
      (e[qo] = !0),
        s.forEach(function (i) {
          i !== "selectionchange" && (ov.has(i) || Fa(i, !1, e), Fa(i, !0, e));
        });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[qo] || ((t[qo] = !0), Fa("selectionchange", !1, t));
    }
  }
  function Af(e, t, i, a) {
    switch (Qc(t)) {
      case 1:
        var u = xy;
        break;
      case 4:
        u = wy;
        break;
      default:
        u = Ta;
    }
    (i = u.bind(null, t, i, e)),
      (u = void 0),
      !Dn ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (u = !0),
      a
        ? u !== void 0
          ? e.addEventListener(t, i, { capture: !0, passive: u })
          : e.addEventListener(t, i, !0)
        : u !== void 0
        ? e.addEventListener(t, i, { passive: u })
        : e.addEventListener(t, i, !1);
  }
  function Ba(e, t, i, a, u) {
    var d = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (;;) {
        if (a === null) return;
        var v = a.tag;
        if (v === 3 || v === 4) {
          var w = a.stateNode.containerInfo;
          if (w === u || (w.nodeType === 8 && w.parentNode === u)) break;
          if (v === 4)
            for (v = a.return; v !== null; ) {
              var S = v.tag;
              if (
                (S === 3 || S === 4) &&
                ((S = v.stateNode.containerInfo),
                S === u || (S.nodeType === 8 && S.parentNode === u))
              )
                return;
              v = v.return;
            }
          for (; w !== null; ) {
            if (((v = fr(w)), v === null)) return;
            if (((S = v.tag), S === 5 || S === 6)) {
              a = d = v;
              continue e;
            }
            w = w.parentNode;
          }
        }
        a = a.return;
      }
    He(function () {
      var M = d,
        V = Lt(i),
        F = [];
      e: {
        var I = Cf.get(e);
        if (I !== void 0) {
          var G = ka,
            Q = e;
          switch (e) {
            case "keypress":
              if (Wo(i) === 0) break e;
            case "keydown":
            case "keyup":
              G = jy;
              break;
            case "focusin":
              (Q = "focus"), (G = Aa);
              break;
            case "focusout":
              (Q = "blur"), (G = Aa);
              break;
            case "beforeblur":
            case "afterblur":
              G = Aa;
              break;
            case "click":
              if (i.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              G = Jc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              G = Ey;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              G = Vy;
              break;
            case wf:
            case Sf:
            case Tf:
              G = Py;
              break;
            case Ef:
              G = By;
              break;
            case "scroll":
              G = Sy;
              break;
            case "wheel":
              G = Uy;
              break;
            case "copy":
            case "cut":
            case "paste":
              G = Ay;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              G = tf;
          }
          var q = (t & 4) !== 0,
            ze = !q && e === "scroll",
            A = q ? (I !== null ? I + "Capture" : null) : I;
          q = [];
          for (var E = M, L; E !== null; ) {
            L = E;
            var z = L.stateNode;
            if (
              (L.tag === 5 &&
                z !== null &&
                ((L = z),
                A !== null &&
                  ((z = Qe(E, A)), z != null && q.push(Fi(E, z, L)))),
              ze)
            )
              break;
            E = E.return;
          }
          0 < q.length &&
            ((I = new G(I, Q, null, i, V)), F.push({ event: I, listeners: q }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((I = e === "mouseover" || e === "pointerover"),
            (G = e === "mouseout" || e === "pointerout"),
            I &&
              i !== ur &&
              (Q = i.relatedTarget || i.fromElement) &&
              (fr(Q) || Q[hn]))
          )
            break e;
          if (
            (G || I) &&
            ((I =
              V.window === V
                ? V
                : (I = V.ownerDocument)
                ? I.defaultView || I.parentWindow
                : window),
            G
              ? ((Q = i.relatedTarget || i.toElement),
                (G = M),
                (Q = Q ? fr(Q) : null),
                Q !== null &&
                  ((ze = cr(Q)), Q !== ze || (Q.tag !== 5 && Q.tag !== 6)) &&
                  (Q = null))
              : ((G = null), (Q = M)),
            G !== Q)
          ) {
            if (
              ((q = Jc),
              (z = "onMouseLeave"),
              (A = "onMouseEnter"),
              (E = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((q = tf),
                (z = "onPointerLeave"),
                (A = "onPointerEnter"),
                (E = "pointer")),
              (ze = G == null ? I : zr(G)),
              (L = Q == null ? I : zr(Q)),
              (I = new q(z, E + "leave", G, i, V)),
              (I.target = ze),
              (I.relatedTarget = L),
              (z = null),
              fr(V) === M &&
                ((q = new q(A, E + "enter", Q, i, V)),
                (q.target = L),
                (q.relatedTarget = ze),
                (z = q)),
              (ze = z),
              G && Q)
            )
              t: {
                for (q = G, A = Q, E = 0, L = q; L; L = Fr(L)) E++;
                for (L = 0, z = A; z; z = Fr(z)) L++;
                for (; 0 < E - L; ) (q = Fr(q)), E--;
                for (; 0 < L - E; ) (A = Fr(A)), L--;
                for (; E--; ) {
                  if (q === A || (A !== null && q === A.alternate)) break t;
                  (q = Fr(q)), (A = Fr(A));
                }
                q = null;
              }
            else q = null;
            G !== null && bf(F, I, G, q, !1),
              Q !== null && ze !== null && bf(F, ze, Q, q, !0);
          }
        }
        e: {
          if (
            ((I = M ? zr(M) : window),
            (G = I.nodeName && I.nodeName.toLowerCase()),
            G === "select" || (G === "input" && I.type === "file"))
          )
            var ee = Xy;
          else if (lf(I))
            if (cf) ee = Jy;
            else {
              ee = qy;
              var oe = Qy;
            }
          else
            (G = I.nodeName) &&
              G.toLowerCase() === "input" &&
              (I.type === "checkbox" || I.type === "radio") &&
              (ee = Zy);
          if (ee && (ee = ee(e, M))) {
            uf(F, ee, i, V);
            break e;
          }
          oe && oe(e, I, M),
            e === "focusout" &&
              (oe = I._wrapperState) &&
              oe.controlled &&
              I.type === "number" &&
              Tt(I, "number", I.value);
        }
        switch (((oe = M ? zr(M) : window), e)) {
          case "focusin":
            (lf(oe) || oe.contentEditable === "true") &&
              ((Ir = oe), (Da = M), (Oi = null));
            break;
          case "focusout":
            Oi = Da = Ir = null;
            break;
          case "mousedown":
            ja = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (ja = !1), vf(F, i, V);
            break;
          case "selectionchange":
            if (nv) break;
          case "keydown":
          case "keyup":
            vf(F, i, V);
        }
        var se;
        if (Na)
          e: {
            switch (e) {
              case "compositionstart":
                var ue = "onCompositionStart";
                break e;
              case "compositionend":
                ue = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ue = "onCompositionUpdate";
                break e;
            }
            ue = void 0;
          }
        else
          Or
            ? sf(e, i) && (ue = "onCompositionEnd")
            : e === "keydown" &&
              i.keyCode === 229 &&
              (ue = "onCompositionStart");
        ue &&
          (nf &&
            i.locale !== "ko" &&
            (Or || ue !== "onCompositionStart"
              ? ue === "onCompositionEnd" && Or && (se = qc())
              : ((Bn = V),
                (Ca = "value" in Bn ? Bn.value : Bn.textContent),
                (Or = !0))),
          (oe = Zo(M, ue)),
          0 < oe.length &&
            ((ue = new ef(ue, e, null, i, V)),
            F.push({ event: ue, listeners: oe }),
            se
              ? (ue.data = se)
              : ((se = af(i)), se !== null && (ue.data = se)))),
          (se = Hy ? Wy(e, i) : Ky(e, i)) &&
            ((M = Zo(M, "onBeforeInput")),
            0 < M.length &&
              ((V = new ef("onBeforeInput", "beforeinput", null, i, V)),
              F.push({ event: V, listeners: M }),
              (V.data = se)));
      }
      Rf(F, t);
    });
  }
  function Fi(e, t, i) {
    return { instance: e, listener: t, currentTarget: i };
  }
  function Zo(e, t) {
    for (var i = t + "Capture", a = []; e !== null; ) {
      var u = e,
        d = u.stateNode;
      u.tag === 5 &&
        d !== null &&
        ((u = d),
        (d = Qe(e, i)),
        d != null && a.unshift(Fi(e, d, u)),
        (d = Qe(e, t)),
        d != null && a.push(Fi(e, d, u))),
        (e = e.return);
    }
    return a;
  }
  function Fr(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function bf(e, t, i, a, u) {
    for (var d = t._reactName, v = []; i !== null && i !== a; ) {
      var w = i,
        S = w.alternate,
        M = w.stateNode;
      if (S !== null && S === a) break;
      w.tag === 5 &&
        M !== null &&
        ((w = M),
        u
          ? ((S = Qe(i, d)), S != null && v.unshift(Fi(i, S, w)))
          : u || ((S = Qe(i, d)), S != null && v.push(Fi(i, S, w)))),
        (i = i.return);
    }
    v.length !== 0 && e.push({ event: t, listeners: v });
  }
  var sv = /\r\n?/g,
    av = /\u0000|\uFFFD/g;
  function Nf(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        sv,
        `
`
      )
      .replace(av, "");
  }
  function Jo(e, t, i) {
    if (((t = Nf(t)), Nf(e) !== t && i)) throw Error(o(425));
  }
  function es() {}
  var za = null,
    Ua = null;
  function $a(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ha = typeof setTimeout == "function" ? setTimeout : void 0,
    lv = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Lf = typeof Promise == "function" ? Promise : void 0,
    uv =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Lf < "u"
        ? function (e) {
            return Lf.resolve(null).then(e).catch(cv);
          }
        : Ha;
  function cv(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Wa(e, t) {
    var i = t,
      a = 0;
    do {
      var u = i.nextSibling;
      if ((e.removeChild(i), u && u.nodeType === 8))
        if (((i = u.data), i === "/$")) {
          if (a === 0) {
            e.removeChild(u), bi(t);
            return;
          }
          a--;
        } else (i !== "$" && i !== "$?" && i !== "$!") || a++;
      i = u;
    } while (i);
    bi(t);
  }
  function Un(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Mf(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "$" || i === "$!" || i === "$?") {
          if (t === 0) return e;
          t--;
        } else i === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Br = Math.random().toString(36).slice(2),
    Zt = "__reactFiber$" + Br,
    Bi = "__reactProps$" + Br,
    hn = "__reactContainer$" + Br,
    Ka = "__reactEvents$" + Br,
    fv = "__reactListeners$" + Br,
    dv = "__reactHandles$" + Br;
  function fr(e) {
    var t = e[Zt];
    if (t) return t;
    for (var i = e.parentNode; i; ) {
      if ((t = i[hn] || i[Zt])) {
        if (
          ((i = t.alternate),
          t.child !== null || (i !== null && i.child !== null))
        )
          for (e = Mf(e); e !== null; ) {
            if ((i = e[Zt])) return i;
            e = Mf(e);
          }
        return t;
      }
      (e = i), (i = e.parentNode);
    }
    return null;
  }
  function zi(e) {
    return (
      (e = e[Zt] || e[hn]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function zr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function ts(e) {
    return e[Bi] || null;
  }
  var Ga = [],
    Ur = -1;
  function $n(e) {
    return { current: e };
  }
  function Pe(e) {
    0 > Ur || ((e.current = Ga[Ur]), (Ga[Ur] = null), Ur--);
  }
  function Ce(e, t) {
    Ur++, (Ga[Ur] = e.current), (e.current = t);
  }
  var Hn = {},
    st = $n(Hn),
    pt = $n(!1),
    dr = Hn;
  function $r(e, t) {
    var i = e.type.contextTypes;
    if (!i) return Hn;
    var a = e.stateNode;
    if (a && a.__reactInternalMemoizedUnmaskedChildContext === t)
      return a.__reactInternalMemoizedMaskedChildContext;
    var u = {},
      d;
    for (d in i) u[d] = t[d];
    return (
      a &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = u)),
      u
    );
  }
  function mt(e) {
    return (e = e.childContextTypes), e != null;
  }
  function ns() {
    Pe(pt), Pe(st);
  }
  function _f(e, t, i) {
    if (st.current !== Hn) throw Error(o(168));
    Ce(st, t), Ce(pt, i);
  }
  function Df(e, t, i) {
    var a = e.stateNode;
    if (((t = t.childContextTypes), typeof a.getChildContext != "function"))
      return i;
    a = a.getChildContext();
    for (var u in a) if (!(u in t)) throw Error(o(108, ge(e) || "Unknown", u));
    return H({}, i, a);
  }
  function rs(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        Hn),
      (dr = st.current),
      Ce(st, e),
      Ce(pt, pt.current),
      !0
    );
  }
  function jf(e, t, i) {
    var a = e.stateNode;
    if (!a) throw Error(o(169));
    i
      ? ((e = Df(e, t, dr)),
        (a.__reactInternalMemoizedMergedChildContext = e),
        Pe(pt),
        Pe(st),
        Ce(st, e))
      : Pe(pt),
      Ce(pt, i);
  }
  var pn = null,
    is = !1,
    Ya = !1;
  function Of(e) {
    pn === null ? (pn = [e]) : pn.push(e);
  }
  function hv(e) {
    (is = !0), Of(e);
  }
  function Wn() {
    if (!Ya && pn !== null) {
      Ya = !0;
      var e = 0,
        t = Te;
      try {
        var i = pn;
        for (Te = 1; e < i.length; e++) {
          var a = i[e];
          do a = a(!0);
          while (a !== null);
        }
        (pn = null), (is = !1);
      } catch (u) {
        throw (pn !== null && (pn = pn.slice(e + 1)), Ic(ga, Wn), u);
      } finally {
        (Te = t), (Ya = !1);
      }
    }
    return null;
  }
  var Hr = [],
    Wr = 0,
    os = null,
    ss = 0,
    _t = [],
    Dt = 0,
    hr = null,
    mn = 1,
    gn = "";
  function pr(e, t) {
    (Hr[Wr++] = ss), (Hr[Wr++] = os), (os = e), (ss = t);
  }
  function If(e, t, i) {
    (_t[Dt++] = mn), (_t[Dt++] = gn), (_t[Dt++] = hr), (hr = e);
    var a = mn;
    e = gn;
    var u = 32 - Ut(a) - 1;
    (a &= ~(1 << u)), (i += 1);
    var d = 32 - Ut(t) + u;
    if (30 < d) {
      var v = u - (u % 5);
      (d = (a & ((1 << v) - 1)).toString(32)),
        (a >>= v),
        (u -= v),
        (mn = (1 << (32 - Ut(t) + u)) | (i << u) | a),
        (gn = d + e);
    } else (mn = (1 << d) | (i << u) | a), (gn = e);
  }
  function Xa(e) {
    e.return !== null && (pr(e, 1), If(e, 1, 0));
  }
  function Qa(e) {
    for (; e === os; )
      (os = Hr[--Wr]), (Hr[Wr] = null), (ss = Hr[--Wr]), (Hr[Wr] = null);
    for (; e === hr; )
      (hr = _t[--Dt]),
        (_t[Dt] = null),
        (gn = _t[--Dt]),
        (_t[Dt] = null),
        (mn = _t[--Dt]),
        (_t[Dt] = null);
  }
  var kt = null,
    Pt = null,
    Ae = !1,
    Ht = null;
  function Vf(e, t) {
    var i = Vt(5, null, null, 0);
    (i.elementType = "DELETED"),
      (i.stateNode = t),
      (i.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [i]), (e.flags |= 16)) : t.push(i);
  }
  function Ff(e, t) {
    switch (e.tag) {
      case 5:
        var i = e.type;
        return (
          (t =
            t.nodeType !== 1 || i.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (kt = e), (Pt = Un(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (kt = e), (Pt = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((i = hr !== null ? { id: mn, overflow: gn } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: i,
                retryLane: 1073741824,
              }),
              (i = Vt(18, null, null, 0)),
              (i.stateNode = t),
              (i.return = e),
              (e.child = i),
              (kt = e),
              (Pt = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function qa(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Za(e) {
    if (Ae) {
      var t = Pt;
      if (t) {
        var i = t;
        if (!Ff(e, t)) {
          if (qa(e)) throw Error(o(418));
          t = Un(i.nextSibling);
          var a = kt;
          t && Ff(e, t)
            ? Vf(a, i)
            : ((e.flags = (e.flags & -4097) | 2), (Ae = !1), (kt = e));
        }
      } else {
        if (qa(e)) throw Error(o(418));
        (e.flags = (e.flags & -4097) | 2), (Ae = !1), (kt = e);
      }
    }
  }
  function Bf(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;

    )
      e = e.return;
    kt = e;
  }
  function as(e) {
    if (e !== kt) return !1;
    if (!Ae) return Bf(e), (Ae = !0), !1;
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !$a(e.type, e.memoizedProps))),
      t && (t = Pt))
    ) {
      if (qa(e)) throw (zf(), Error(o(418)));
      for (; t; ) Vf(e, t), (t = Un(t.nextSibling));
    }
    if ((Bf(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var i = e.data;
            if (i === "/$") {
              if (t === 0) {
                Pt = Un(e.nextSibling);
                break e;
              }
              t--;
            } else (i !== "$" && i !== "$!" && i !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        Pt = null;
      }
    } else Pt = kt ? Un(e.stateNode.nextSibling) : null;
    return !0;
  }
  function zf() {
    for (var e = Pt; e; ) e = Un(e.nextSibling);
  }
  function Kr() {
    (Pt = kt = null), (Ae = !1);
  }
  function Ja(e) {
    Ht === null ? (Ht = [e]) : Ht.push(e);
  }
  var pv = W.ReactCurrentBatchConfig;
  function Ui(e, t, i) {
    if (
      ((e = i.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (i._owner) {
        if (((i = i._owner), i)) {
          if (i.tag !== 1) throw Error(o(309));
          var a = i.stateNode;
        }
        if (!a) throw Error(o(147, e));
        var u = a,
          d = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === d
          ? t.ref
          : ((t = function (v) {
              var w = u.refs;
              v === null ? delete w[d] : (w[d] = v);
            }),
            (t._stringRef = d),
            t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!i._owner) throw Error(o(290, e));
    }
    return e;
  }
  function ls(e, t) {
    throw (
      ((e = Object.prototype.toString.call(t)),
      Error(
        o(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e
        )
      ))
    );
  }
  function Uf(e) {
    var t = e._init;
    return t(e._payload);
  }
  function $f(e) {
    function t(A, E) {
      if (e) {
        var L = A.deletions;
        L === null ? ((A.deletions = [E]), (A.flags |= 16)) : L.push(E);
      }
    }
    function i(A, E) {
      if (!e) return null;
      for (; E !== null; ) t(A, E), (E = E.sibling);
      return null;
    }
    function a(A, E) {
      for (A = new Map(); E !== null; )
        E.key !== null ? A.set(E.key, E) : A.set(E.index, E), (E = E.sibling);
      return A;
    }
    function u(A, E) {
      return (A = Jn(A, E)), (A.index = 0), (A.sibling = null), A;
    }
    function d(A, E, L) {
      return (
        (A.index = L),
        e
          ? ((L = A.alternate),
            L !== null
              ? ((L = L.index), L < E ? ((A.flags |= 2), E) : L)
              : ((A.flags |= 2), E))
          : ((A.flags |= 1048576), E)
      );
    }
    function v(A) {
      return e && A.alternate === null && (A.flags |= 2), A;
    }
    function w(A, E, L, z) {
      return E === null || E.tag !== 6
        ? ((E = Hl(L, A.mode, z)), (E.return = A), E)
        : ((E = u(E, L)), (E.return = A), E);
    }
    function S(A, E, L, z) {
      var ee = L.type;
      return ee === le
        ? V(A, E, L.props.children, z, L.key)
        : E !== null &&
          (E.elementType === ee ||
            (typeof ee == "object" &&
              ee !== null &&
              ee.$$typeof === he &&
              Uf(ee) === E.type))
        ? ((z = u(E, L.props)), (z.ref = Ui(A, E, L)), (z.return = A), z)
        : ((z = Ms(L.type, L.key, L.props, null, A.mode, z)),
          (z.ref = Ui(A, E, L)),
          (z.return = A),
          z);
    }
    function M(A, E, L, z) {
      return E === null ||
        E.tag !== 4 ||
        E.stateNode.containerInfo !== L.containerInfo ||
        E.stateNode.implementation !== L.implementation
        ? ((E = Wl(L, A.mode, z)), (E.return = A), E)
        : ((E = u(E, L.children || [])), (E.return = A), E);
    }
    function V(A, E, L, z, ee) {
      return E === null || E.tag !== 7
        ? ((E = Tr(L, A.mode, z, ee)), (E.return = A), E)
        : ((E = u(E, L)), (E.return = A), E);
    }
    function F(A, E, L) {
      if ((typeof E == "string" && E !== "") || typeof E == "number")
        return (E = Hl("" + E, A.mode, L)), (E.return = A), E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case $:
            return (
              (L = Ms(E.type, E.key, E.props, null, A.mode, L)),
              (L.ref = Ui(A, null, E)),
              (L.return = A),
              L
            );
          case Z:
            return (E = Wl(E, A.mode, L)), (E.return = A), E;
          case he:
            var z = E._init;
            return F(A, z(E._payload), L);
        }
        if (sr(E) || J(E))
          return (E = Tr(E, A.mode, L, null)), (E.return = A), E;
        ls(A, E);
      }
      return null;
    }
    function I(A, E, L, z) {
      var ee = E !== null ? E.key : null;
      if ((typeof L == "string" && L !== "") || typeof L == "number")
        return ee !== null ? null : w(A, E, "" + L, z);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case $:
            return L.key === ee ? S(A, E, L, z) : null;
          case Z:
            return L.key === ee ? M(A, E, L, z) : null;
          case he:
            return (ee = L._init), I(A, E, ee(L._payload), z);
        }
        if (sr(L) || J(L)) return ee !== null ? null : V(A, E, L, z, null);
        ls(A, L);
      }
      return null;
    }
    function G(A, E, L, z, ee) {
      if ((typeof z == "string" && z !== "") || typeof z == "number")
        return (A = A.get(L) || null), w(E, A, "" + z, ee);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case $:
            return (
              (A = A.get(z.key === null ? L : z.key) || null), S(E, A, z, ee)
            );
          case Z:
            return (
              (A = A.get(z.key === null ? L : z.key) || null), M(E, A, z, ee)
            );
          case he:
            var oe = z._init;
            return G(A, E, L, oe(z._payload), ee);
        }
        if (sr(z) || J(z)) return (A = A.get(L) || null), V(E, A, z, ee, null);
        ls(E, z);
      }
      return null;
    }
    function Q(A, E, L, z) {
      for (
        var ee = null, oe = null, se = E, ue = (E = 0), Je = null;
        se !== null && ue < L.length;
        ue++
      ) {
        se.index > ue ? ((Je = se), (se = null)) : (Je = se.sibling);
        var ve = I(A, se, L[ue], z);
        if (ve === null) {
          se === null && (se = Je);
          break;
        }
        e && se && ve.alternate === null && t(A, se),
          (E = d(ve, E, ue)),
          oe === null ? (ee = ve) : (oe.sibling = ve),
          (oe = ve),
          (se = Je);
      }
      if (ue === L.length) return i(A, se), Ae && pr(A, ue), ee;
      if (se === null) {
        for (; ue < L.length; ue++)
          (se = F(A, L[ue], z)),
            se !== null &&
              ((E = d(se, E, ue)),
              oe === null ? (ee = se) : (oe.sibling = se),
              (oe = se));
        return Ae && pr(A, ue), ee;
      }
      for (se = a(A, se); ue < L.length; ue++)
        (Je = G(se, A, ue, L[ue], z)),
          Je !== null &&
            (e &&
              Je.alternate !== null &&
              se.delete(Je.key === null ? ue : Je.key),
            (E = d(Je, E, ue)),
            oe === null ? (ee = Je) : (oe.sibling = Je),
            (oe = Je));
      return (
        e &&
          se.forEach(function (er) {
            return t(A, er);
          }),
        Ae && pr(A, ue),
        ee
      );
    }
    function q(A, E, L, z) {
      var ee = J(L);
      if (typeof ee != "function") throw Error(o(150));
      if (((L = ee.call(L)), L == null)) throw Error(o(151));
      for (
        var oe = (ee = null), se = E, ue = (E = 0), Je = null, ve = L.next();
        se !== null && !ve.done;
        ue++, ve = L.next()
      ) {
        se.index > ue ? ((Je = se), (se = null)) : (Je = se.sibling);
        var er = I(A, se, ve.value, z);
        if (er === null) {
          se === null && (se = Je);
          break;
        }
        e && se && er.alternate === null && t(A, se),
          (E = d(er, E, ue)),
          oe === null ? (ee = er) : (oe.sibling = er),
          (oe = er),
          (se = Je);
      }
      if (ve.done) return i(A, se), Ae && pr(A, ue), ee;
      if (se === null) {
        for (; !ve.done; ue++, ve = L.next())
          (ve = F(A, ve.value, z)),
            ve !== null &&
              ((E = d(ve, E, ue)),
              oe === null ? (ee = ve) : (oe.sibling = ve),
              (oe = ve));
        return Ae && pr(A, ue), ee;
      }
      for (se = a(A, se); !ve.done; ue++, ve = L.next())
        (ve = G(se, A, ue, ve.value, z)),
          ve !== null &&
            (e &&
              ve.alternate !== null &&
              se.delete(ve.key === null ? ue : ve.key),
            (E = d(ve, E, ue)),
            oe === null ? (ee = ve) : (oe.sibling = ve),
            (oe = ve));
      return (
        e &&
          se.forEach(function (Gv) {
            return t(A, Gv);
          }),
        Ae && pr(A, ue),
        ee
      );
    }
    function ze(A, E, L, z) {
      if (
        (typeof L == "object" &&
          L !== null &&
          L.type === le &&
          L.key === null &&
          (L = L.props.children),
        typeof L == "object" && L !== null)
      ) {
        switch (L.$$typeof) {
          case $:
            e: {
              for (var ee = L.key, oe = E; oe !== null; ) {
                if (oe.key === ee) {
                  if (((ee = L.type), ee === le)) {
                    if (oe.tag === 7) {
                      i(A, oe.sibling),
                        (E = u(oe, L.props.children)),
                        (E.return = A),
                        (A = E);
                      break e;
                    }
                  } else if (
                    oe.elementType === ee ||
                    (typeof ee == "object" &&
                      ee !== null &&
                      ee.$$typeof === he &&
                      Uf(ee) === oe.type)
                  ) {
                    i(A, oe.sibling),
                      (E = u(oe, L.props)),
                      (E.ref = Ui(A, oe, L)),
                      (E.return = A),
                      (A = E);
                    break e;
                  }
                  i(A, oe);
                  break;
                } else t(A, oe);
                oe = oe.sibling;
              }
              L.type === le
                ? ((E = Tr(L.props.children, A.mode, z, L.key)),
                  (E.return = A),
                  (A = E))
                : ((z = Ms(L.type, L.key, L.props, null, A.mode, z)),
                  (z.ref = Ui(A, E, L)),
                  (z.return = A),
                  (A = z));
            }
            return v(A);
          case Z:
            e: {
              for (oe = L.key; E !== null; ) {
                if (E.key === oe)
                  if (
                    E.tag === 4 &&
                    E.stateNode.containerInfo === L.containerInfo &&
                    E.stateNode.implementation === L.implementation
                  ) {
                    i(A, E.sibling),
                      (E = u(E, L.children || [])),
                      (E.return = A),
                      (A = E);
                    break e;
                  } else {
                    i(A, E);
                    break;
                  }
                else t(A, E);
                E = E.sibling;
              }
              (E = Wl(L, A.mode, z)), (E.return = A), (A = E);
            }
            return v(A);
          case he:
            return (oe = L._init), ze(A, E, oe(L._payload), z);
        }
        if (sr(L)) return Q(A, E, L, z);
        if (J(L)) return q(A, E, L, z);
        ls(A, L);
      }
      return (typeof L == "string" && L !== "") || typeof L == "number"
        ? ((L = "" + L),
          E !== null && E.tag === 6
            ? (i(A, E.sibling), (E = u(E, L)), (E.return = A), (A = E))
            : (i(A, E), (E = Hl(L, A.mode, z)), (E.return = A), (A = E)),
          v(A))
        : i(A, E);
    }
    return ze;
  }
  var Gr = $f(!0),
    Hf = $f(!1),
    us = $n(null),
    cs = null,
    Yr = null,
    el = null;
  function tl() {
    el = Yr = cs = null;
  }
  function nl(e) {
    var t = us.current;
    Pe(us), (e._currentValue = t);
  }
  function rl(e, t, i) {
    for (; e !== null; ) {
      var a = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), a !== null && (a.childLanes |= t))
          : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
        e === i)
      )
        break;
      e = e.return;
    }
  }
  function Xr(e, t) {
    (cs = e),
      (el = Yr = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        ((e.lanes & t) !== 0 && (gt = !0), (e.firstContext = null));
  }
  function jt(e) {
    var t = e._currentValue;
    if (el !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), Yr === null)) {
        if (cs === null) throw Error(o(308));
        (Yr = e), (cs.dependencies = { lanes: 0, firstContext: e });
      } else Yr = Yr.next = e;
    return t;
  }
  var mr = null;
  function il(e) {
    mr === null ? (mr = [e]) : mr.push(e);
  }
  function Wf(e, t, i, a) {
    var u = t.interleaved;
    return (
      u === null ? ((i.next = i), il(t)) : ((i.next = u.next), (u.next = i)),
      (t.interleaved = i),
      yn(e, a)
    );
  }
  function yn(e, t) {
    e.lanes |= t;
    var i = e.alternate;
    for (i !== null && (i.lanes |= t), i = e, e = e.return; e !== null; )
      (e.childLanes |= t),
        (i = e.alternate),
        i !== null && (i.childLanes |= t),
        (i = e),
        (e = e.return);
    return i.tag === 3 ? i.stateNode : null;
  }
  var Kn = !1;
  function ol(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function Kf(e, t) {
    (e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        });
  }
  function vn(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Gn(e, t, i) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (ye & 2) !== 0)) {
      var u = a.pending;
      return (
        u === null ? (t.next = t) : ((t.next = u.next), (u.next = t)),
        (a.pending = t),
        yn(e, i)
      );
    }
    return (
      (u = a.interleaved),
      u === null ? ((t.next = t), il(a)) : ((t.next = u.next), (u.next = t)),
      (a.interleaved = t),
      yn(e, i)
    );
  }
  function fs(e, t, i) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (i & 4194240) !== 0))
    ) {
      var a = t.lanes;
      (a &= e.pendingLanes), (i |= a), (t.lanes = i), xa(e, i);
    }
  }
  function Gf(e, t) {
    var i = e.updateQueue,
      a = e.alternate;
    if (a !== null && ((a = a.updateQueue), i === a)) {
      var u = null,
        d = null;
      if (((i = i.firstBaseUpdate), i !== null)) {
        do {
          var v = {
            eventTime: i.eventTime,
            lane: i.lane,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null,
          };
          d === null ? (u = d = v) : (d = d.next = v), (i = i.next);
        } while (i !== null);
        d === null ? (u = d = t) : (d = d.next = t);
      } else u = d = t;
      (i = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: d,
        shared: a.shared,
        effects: a.effects,
      }),
        (e.updateQueue = i);
      return;
    }
    (e = i.lastBaseUpdate),
      e === null ? (i.firstBaseUpdate = t) : (e.next = t),
      (i.lastBaseUpdate = t);
  }
  function ds(e, t, i, a) {
    var u = e.updateQueue;
    Kn = !1;
    var d = u.firstBaseUpdate,
      v = u.lastBaseUpdate,
      w = u.shared.pending;
    if (w !== null) {
      u.shared.pending = null;
      var S = w,
        M = S.next;
      (S.next = null), v === null ? (d = M) : (v.next = M), (v = S);
      var V = e.alternate;
      V !== null &&
        ((V = V.updateQueue),
        (w = V.lastBaseUpdate),
        w !== v &&
          (w === null ? (V.firstBaseUpdate = M) : (w.next = M),
          (V.lastBaseUpdate = S)));
    }
    if (d !== null) {
      var F = u.baseState;
      (v = 0), (V = M = S = null), (w = d);
      do {
        var I = w.lane,
          G = w.eventTime;
        if ((a & I) === I) {
          V !== null &&
            (V = V.next =
              {
                eventTime: G,
                lane: 0,
                tag: w.tag,
                payload: w.payload,
                callback: w.callback,
                next: null,
              });
          e: {
            var Q = e,
              q = w;
            switch (((I = t), (G = i), q.tag)) {
              case 1:
                if (((Q = q.payload), typeof Q == "function")) {
                  F = Q.call(G, F, I);
                  break e;
                }
                F = Q;
                break e;
              case 3:
                Q.flags = (Q.flags & -65537) | 128;
              case 0:
                if (
                  ((Q = q.payload),
                  (I = typeof Q == "function" ? Q.call(G, F, I) : Q),
                  I == null)
                )
                  break e;
                F = H({}, F, I);
                break e;
              case 2:
                Kn = !0;
            }
          }
          w.callback !== null &&
            w.lane !== 0 &&
            ((e.flags |= 64),
            (I = u.effects),
            I === null ? (u.effects = [w]) : I.push(w));
        } else
          (G = {
            eventTime: G,
            lane: I,
            tag: w.tag,
            payload: w.payload,
            callback: w.callback,
            next: null,
          }),
            V === null ? ((M = V = G), (S = F)) : (V = V.next = G),
            (v |= I);
        if (((w = w.next), w === null)) {
          if (((w = u.shared.pending), w === null)) break;
          (I = w),
            (w = I.next),
            (I.next = null),
            (u.lastBaseUpdate = I),
            (u.shared.pending = null);
        }
      } while (!0);
      if (
        (V === null && (S = F),
        (u.baseState = S),
        (u.firstBaseUpdate = M),
        (u.lastBaseUpdate = V),
        (t = u.shared.interleaved),
        t !== null)
      ) {
        u = t;
        do (v |= u.lane), (u = u.next);
        while (u !== t);
      } else d === null && (u.shared.lanes = 0);
      (vr |= v), (e.lanes = v), (e.memoizedState = F);
    }
  }
  function Yf(e, t, i) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var a = e[t],
          u = a.callback;
        if (u !== null) {
          if (((a.callback = null), (a = i), typeof u != "function"))
            throw Error(o(191, u));
          u.call(a);
        }
      }
  }
  var $i = {},
    Jt = $n($i),
    Hi = $n($i),
    Wi = $n($i);
  function gr(e) {
    if (e === $i) throw Error(o(174));
    return e;
  }
  function sl(e, t) {
    switch ((Ce(Wi, t), Ce(Hi, e), Ce(Jt, $i), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : vi(null, "");
        break;
      default:
        (e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = vi(t, e));
    }
    Pe(Jt), Ce(Jt, t);
  }
  function Qr() {
    Pe(Jt), Pe(Hi), Pe(Wi);
  }
  function Xf(e) {
    gr(Wi.current);
    var t = gr(Jt.current),
      i = vi(t, e.type);
    t !== i && (Ce(Hi, e), Ce(Jt, i));
  }
  function al(e) {
    Hi.current === e && (Pe(Jt), Pe(Hi));
  }
  var Le = $n(0);
  function hs(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var i = t.memoizedState;
        if (
          i !== null &&
          ((i = i.dehydrated), i === null || i.data === "$?" || i.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        (t.child.return = t), (t = t.child);
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
    return null;
  }
  var ll = [];
  function ul() {
    for (var e = 0; e < ll.length; e++)
      ll[e]._workInProgressVersionPrimary = null;
    ll.length = 0;
  }
  var ps = W.ReactCurrentDispatcher,
    cl = W.ReactCurrentBatchConfig,
    yr = 0,
    Me = null,
    Ge = null,
    qe = null,
    ms = !1,
    Ki = !1,
    Gi = 0,
    mv = 0;
  function at() {
    throw Error(o(321));
  }
  function fl(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++)
      if (!$t(e[i], t[i])) return !1;
    return !0;
  }
  function dl(e, t, i, a, u, d) {
    if (
      ((yr = d),
      (Me = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (ps.current = e === null || e.memoizedState === null ? xv : wv),
      (e = i(a, u)),
      Ki)
    ) {
      d = 0;
      do {
        if (((Ki = !1), (Gi = 0), 25 <= d)) throw Error(o(301));
        (d += 1),
          (qe = Ge = null),
          (t.updateQueue = null),
          (ps.current = Sv),
          (e = i(a, u));
      } while (Ki);
    }
    if (
      ((ps.current = vs),
      (t = Ge !== null && Ge.next !== null),
      (yr = 0),
      (qe = Ge = Me = null),
      (ms = !1),
      t)
    )
      throw Error(o(300));
    return e;
  }
  function hl() {
    var e = Gi !== 0;
    return (Gi = 0), e;
  }
  function en() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return qe === null ? (Me.memoizedState = qe = e) : (qe = qe.next = e), qe;
  }
  function Ot() {
    if (Ge === null) {
      var e = Me.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ge.next;
    var t = qe === null ? Me.memoizedState : qe.next;
    if (t !== null) (qe = t), (Ge = e);
    else {
      if (e === null) throw Error(o(310));
      (Ge = e),
        (e = {
          memoizedState: Ge.memoizedState,
          baseState: Ge.baseState,
          baseQueue: Ge.baseQueue,
          queue: Ge.queue,
          next: null,
        }),
        qe === null ? (Me.memoizedState = qe = e) : (qe = qe.next = e);
    }
    return qe;
  }
  function Yi(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function pl(e) {
    var t = Ot(),
      i = t.queue;
    if (i === null) throw Error(o(311));
    i.lastRenderedReducer = e;
    var a = Ge,
      u = a.baseQueue,
      d = i.pending;
    if (d !== null) {
      if (u !== null) {
        var v = u.next;
        (u.next = d.next), (d.next = v);
      }
      (a.baseQueue = u = d), (i.pending = null);
    }
    if (u !== null) {
      (d = u.next), (a = a.baseState);
      var w = (v = null),
        S = null,
        M = d;
      do {
        var V = M.lane;
        if ((yr & V) === V)
          S !== null &&
            (S = S.next =
              {
                lane: 0,
                action: M.action,
                hasEagerState: M.hasEagerState,
                eagerState: M.eagerState,
                next: null,
              }),
            (a = M.hasEagerState ? M.eagerState : e(a, M.action));
        else {
          var F = {
            lane: V,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null,
          };
          S === null ? ((w = S = F), (v = a)) : (S = S.next = F),
            (Me.lanes |= V),
            (vr |= V);
        }
        M = M.next;
      } while (M !== null && M !== d);
      S === null ? (v = a) : (S.next = w),
        $t(a, t.memoizedState) || (gt = !0),
        (t.memoizedState = a),
        (t.baseState = v),
        (t.baseQueue = S),
        (i.lastRenderedState = a);
    }
    if (((e = i.interleaved), e !== null)) {
      u = e;
      do (d = u.lane), (Me.lanes |= d), (vr |= d), (u = u.next);
      while (u !== e);
    } else u === null && (i.lanes = 0);
    return [t.memoizedState, i.dispatch];
  }
  function ml(e) {
    var t = Ot(),
      i = t.queue;
    if (i === null) throw Error(o(311));
    i.lastRenderedReducer = e;
    var a = i.dispatch,
      u = i.pending,
      d = t.memoizedState;
    if (u !== null) {
      i.pending = null;
      var v = (u = u.next);
      do (d = e(d, v.action)), (v = v.next);
      while (v !== u);
      $t(d, t.memoizedState) || (gt = !0),
        (t.memoizedState = d),
        t.baseQueue === null && (t.baseState = d),
        (i.lastRenderedState = d);
    }
    return [d, a];
  }
  function Qf() {}
  function qf(e, t) {
    var i = Me,
      a = Ot(),
      u = t(),
      d = !$t(a.memoizedState, u);
    if (
      (d && ((a.memoizedState = u), (gt = !0)),
      (a = a.queue),
      gl(ed.bind(null, i, a, e), [e]),
      a.getSnapshot !== t || d || (qe !== null && qe.memoizedState.tag & 1))
    ) {
      if (
        ((i.flags |= 2048),
        Xi(9, Jf.bind(null, i, a, u, t), void 0, null),
        Ze === null)
      )
        throw Error(o(349));
      (yr & 30) !== 0 || Zf(i, t, u);
    }
    return u;
  }
  function Zf(e, t, i) {
    (e.flags |= 16384),
      (e = { getSnapshot: t, value: i }),
      (t = Me.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Me.updateQueue = t),
          (t.stores = [e]))
        : ((i = t.stores), i === null ? (t.stores = [e]) : i.push(e));
  }
  function Jf(e, t, i, a) {
    (t.value = i), (t.getSnapshot = a), td(t) && nd(e);
  }
  function ed(e, t, i) {
    return i(function () {
      td(t) && nd(e);
    });
  }
  function td(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var i = t();
      return !$t(e, i);
    } catch {
      return !0;
    }
  }
  function nd(e) {
    var t = yn(e, 1);
    t !== null && Yt(t, e, 1, -1);
  }
  function rd(e) {
    var t = en();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Yi,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = vv.bind(null, Me, e)),
      [t.memoizedState, e]
    );
  }
  function Xi(e, t, i, a) {
    return (
      (e = { tag: e, create: t, destroy: i, deps: a, next: null }),
      (t = Me.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Me.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((i = t.lastEffect),
          i === null
            ? (t.lastEffect = e.next = e)
            : ((a = i.next), (i.next = e), (e.next = a), (t.lastEffect = e))),
      e
    );
  }
  function id() {
    return Ot().memoizedState;
  }
  function gs(e, t, i, a) {
    var u = en();
    (Me.flags |= e),
      (u.memoizedState = Xi(1 | t, i, void 0, a === void 0 ? null : a));
  }
  function ys(e, t, i, a) {
    var u = Ot();
    a = a === void 0 ? null : a;
    var d = void 0;
    if (Ge !== null) {
      var v = Ge.memoizedState;
      if (((d = v.destroy), a !== null && fl(a, v.deps))) {
        u.memoizedState = Xi(t, i, d, a);
        return;
      }
    }
    (Me.flags |= e), (u.memoizedState = Xi(1 | t, i, d, a));
  }
  function od(e, t) {
    return gs(8390656, 8, e, t);
  }
  function gl(e, t) {
    return ys(2048, 8, e, t);
  }
  function sd(e, t) {
    return ys(4, 2, e, t);
  }
  function ad(e, t) {
    return ys(4, 4, e, t);
  }
  function ld(e, t) {
    if (typeof t == "function")
      return (
        (e = e()),
        t(e),
        function () {
          t(null);
        }
      );
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function ud(e, t, i) {
    return (
      (i = i != null ? i.concat([e]) : null), ys(4, 4, ld.bind(null, t, e), i)
    );
  }
  function yl() {}
  function cd(e, t) {
    var i = Ot();
    t = t === void 0 ? null : t;
    var a = i.memoizedState;
    return a !== null && t !== null && fl(t, a[1])
      ? a[0]
      : ((i.memoizedState = [e, t]), e);
  }
  function fd(e, t) {
    var i = Ot();
    t = t === void 0 ? null : t;
    var a = i.memoizedState;
    return a !== null && t !== null && fl(t, a[1])
      ? a[0]
      : ((e = e()), (i.memoizedState = [e, t]), e);
  }
  function dd(e, t, i) {
    return (yr & 21) === 0
      ? (e.baseState && ((e.baseState = !1), (gt = !0)), (e.memoizedState = i))
      : ($t(i, t) ||
          ((i = zc()), (Me.lanes |= i), (vr |= i), (e.baseState = !0)),
        t);
  }
  function gv(e, t) {
    var i = Te;
    (Te = i !== 0 && 4 > i ? i : 4), e(!0);
    var a = cl.transition;
    cl.transition = {};
    try {
      e(!1), t();
    } finally {
      (Te = i), (cl.transition = a);
    }
  }
  function hd() {
    return Ot().memoizedState;
  }
  function yv(e, t, i) {
    var a = qn(e);
    if (
      ((i = {
        lane: a,
        action: i,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      pd(e))
    )
      md(t, i);
    else if (((i = Wf(e, t, i, a)), i !== null)) {
      var u = ht();
      Yt(i, e, a, u), gd(i, t, a);
    }
  }
  function vv(e, t, i) {
    var a = qn(e),
      u = {
        lane: a,
        action: i,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (pd(e)) md(t, u);
    else {
      var d = e.alternate;
      if (
        e.lanes === 0 &&
        (d === null || d.lanes === 0) &&
        ((d = t.lastRenderedReducer), d !== null)
      )
        try {
          var v = t.lastRenderedState,
            w = d(v, i);
          if (((u.hasEagerState = !0), (u.eagerState = w), $t(w, v))) {
            var S = t.interleaved;
            S === null
              ? ((u.next = u), il(t))
              : ((u.next = S.next), (S.next = u)),
              (t.interleaved = u);
            return;
          }
        } catch {}
      (i = Wf(e, t, u, a)),
        i !== null && ((u = ht()), Yt(i, e, a, u), gd(i, t, a));
    }
  }
  function pd(e) {
    var t = e.alternate;
    return e === Me || (t !== null && t === Me);
  }
  function md(e, t) {
    Ki = ms = !0;
    var i = e.pending;
    i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
      (e.pending = t);
  }
  function gd(e, t, i) {
    if ((i & 4194240) !== 0) {
      var a = t.lanes;
      (a &= e.pendingLanes), (i |= a), (t.lanes = i), xa(e, i);
    }
  }
  var vs = {
      readContext: jt,
      useCallback: at,
      useContext: at,
      useEffect: at,
      useImperativeHandle: at,
      useInsertionEffect: at,
      useLayoutEffect: at,
      useMemo: at,
      useReducer: at,
      useRef: at,
      useState: at,
      useDebugValue: at,
      useDeferredValue: at,
      useTransition: at,
      useMutableSource: at,
      useSyncExternalStore: at,
      useId: at,
      unstable_isNewReconciler: !1,
    },
    xv = {
      readContext: jt,
      useCallback: function (e, t) {
        return (en().memoizedState = [e, t === void 0 ? null : t]), e;
      },
      useContext: jt,
      useEffect: od,
      useImperativeHandle: function (e, t, i) {
        return (
          (i = i != null ? i.concat([e]) : null),
          gs(4194308, 4, ld.bind(null, t, e), i)
        );
      },
      useLayoutEffect: function (e, t) {
        return gs(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return gs(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var i = en();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (i.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, i) {
        var a = en();
        return (
          (t = i !== void 0 ? i(t) : t),
          (a.memoizedState = a.baseState = t),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t,
          }),
          (a.queue = e),
          (e = e.dispatch = yv.bind(null, Me, e)),
          [a.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = en();
        return (e = { current: e }), (t.memoizedState = e);
      },
      useState: rd,
      useDebugValue: yl,
      useDeferredValue: function (e) {
        return (en().memoizedState = e);
      },
      useTransition: function () {
        var e = rd(!1),
          t = e[0];
        return (e = gv.bind(null, e[1])), (en().memoizedState = e), [t, e];
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, i) {
        var a = Me,
          u = en();
        if (Ae) {
          if (i === void 0) throw Error(o(407));
          i = i();
        } else {
          if (((i = t()), Ze === null)) throw Error(o(349));
          (yr & 30) !== 0 || Zf(a, t, i);
        }
        u.memoizedState = i;
        var d = { value: i, getSnapshot: t };
        return (
          (u.queue = d),
          od(ed.bind(null, a, d, e), [e]),
          (a.flags |= 2048),
          Xi(9, Jf.bind(null, a, d, i, t), void 0, null),
          i
        );
      },
      useId: function () {
        var e = en(),
          t = Ze.identifierPrefix;
        if (Ae) {
          var i = gn,
            a = mn;
          (i = (a & ~(1 << (32 - Ut(a) - 1))).toString(32) + i),
            (t = ":" + t + "R" + i),
            (i = Gi++),
            0 < i && (t += "H" + i.toString(32)),
            (t += ":");
        } else (i = mv++), (t = ":" + t + "r" + i.toString(32) + ":");
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    wv = {
      readContext: jt,
      useCallback: cd,
      useContext: jt,
      useEffect: gl,
      useImperativeHandle: ud,
      useInsertionEffect: sd,
      useLayoutEffect: ad,
      useMemo: fd,
      useReducer: pl,
      useRef: id,
      useState: function () {
        return pl(Yi);
      },
      useDebugValue: yl,
      useDeferredValue: function (e) {
        var t = Ot();
        return dd(t, Ge.memoizedState, e);
      },
      useTransition: function () {
        var e = pl(Yi)[0],
          t = Ot().memoizedState;
        return [e, t];
      },
      useMutableSource: Qf,
      useSyncExternalStore: qf,
      useId: hd,
      unstable_isNewReconciler: !1,
    },
    Sv = {
      readContext: jt,
      useCallback: cd,
      useContext: jt,
      useEffect: gl,
      useImperativeHandle: ud,
      useInsertionEffect: sd,
      useLayoutEffect: ad,
      useMemo: fd,
      useReducer: ml,
      useRef: id,
      useState: function () {
        return ml(Yi);
      },
      useDebugValue: yl,
      useDeferredValue: function (e) {
        var t = Ot();
        return Ge === null ? (t.memoizedState = e) : dd(t, Ge.memoizedState, e);
      },
      useTransition: function () {
        var e = ml(Yi)[0],
          t = Ot().memoizedState;
        return [e, t];
      },
      useMutableSource: Qf,
      useSyncExternalStore: qf,
      useId: hd,
      unstable_isNewReconciler: !1,
    };
  function Wt(e, t) {
    if (e && e.defaultProps) {
      (t = H({}, t)), (e = e.defaultProps);
      for (var i in e) t[i] === void 0 && (t[i] = e[i]);
      return t;
    }
    return t;
  }
  function vl(e, t, i, a) {
    (t = e.memoizedState),
      (i = i(a, t)),
      (i = i == null ? t : H({}, t, i)),
      (e.memoizedState = i),
      e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var xs = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? cr(e) === e : !1;
    },
    enqueueSetState: function (e, t, i) {
      e = e._reactInternals;
      var a = ht(),
        u = qn(e),
        d = vn(a, u);
      (d.payload = t),
        i != null && (d.callback = i),
        (t = Gn(e, d, u)),
        t !== null && (Yt(t, e, u, a), fs(t, e, u));
    },
    enqueueReplaceState: function (e, t, i) {
      e = e._reactInternals;
      var a = ht(),
        u = qn(e),
        d = vn(a, u);
      (d.tag = 1),
        (d.payload = t),
        i != null && (d.callback = i),
        (t = Gn(e, d, u)),
        t !== null && (Yt(t, e, u, a), fs(t, e, u));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var i = ht(),
        a = qn(e),
        u = vn(i, a);
      (u.tag = 2),
        t != null && (u.callback = t),
        (t = Gn(e, u, a)),
        t !== null && (Yt(t, e, a, i), fs(t, e, a));
    },
  };
  function yd(e, t, i, a, u, d, v) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(a, d, v)
        : t.prototype && t.prototype.isPureReactComponent
        ? !ji(i, a) || !ji(u, d)
        : !0
    );
  }
  function vd(e, t, i) {
    var a = !1,
      u = Hn,
      d = t.contextType;
    return (
      typeof d == "object" && d !== null
        ? (d = jt(d))
        : ((u = mt(t) ? dr : st.current),
          (a = t.contextTypes),
          (d = (a = a != null) ? $r(e, u) : Hn)),
      (t = new t(i, d)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = xs),
      (e.stateNode = t),
      (t._reactInternals = e),
      a &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = u),
        (e.__reactInternalMemoizedMaskedChildContext = d)),
      t
    );
  }
  function xd(e, t, i, a) {
    (e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(i, a),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(i, a),
      t.state !== e && xs.enqueueReplaceState(t, t.state, null);
  }
  function xl(e, t, i, a) {
    var u = e.stateNode;
    (u.props = i), (u.state = e.memoizedState), (u.refs = {}), ol(e);
    var d = t.contextType;
    typeof d == "object" && d !== null
      ? (u.context = jt(d))
      : ((d = mt(t) ? dr : st.current), (u.context = $r(e, d))),
      (u.state = e.memoizedState),
      (d = t.getDerivedStateFromProps),
      typeof d == "function" && (vl(e, t, d, i), (u.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function" ||
        (typeof u.UNSAFE_componentWillMount != "function" &&
          typeof u.componentWillMount != "function") ||
        ((t = u.state),
        typeof u.componentWillMount == "function" && u.componentWillMount(),
        typeof u.UNSAFE_componentWillMount == "function" &&
          u.UNSAFE_componentWillMount(),
        t !== u.state && xs.enqueueReplaceState(u, u.state, null),
        ds(e, i, u, a),
        (u.state = e.memoizedState)),
      typeof u.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function qr(e, t) {
    try {
      var i = "",
        a = t;
      do (i += re(a)), (a = a.return);
      while (a);
      var u = i;
    } catch (d) {
      u =
        `
Error generating stack: ` +
        d.message +
        `
` +
        d.stack;
    }
    return { value: e, source: t, stack: u, digest: null };
  }
  function wl(e, t, i) {
    return { value: e, source: null, stack: i ?? null, digest: t ?? null };
  }
  function Sl(e, t) {
    try {
      console.error(t.value);
    } catch (i) {
      setTimeout(function () {
        throw i;
      });
    }
  }
  var Tv = typeof WeakMap == "function" ? WeakMap : Map;
  function wd(e, t, i) {
    (i = vn(-1, i)), (i.tag = 3), (i.payload = { element: null });
    var a = t.value;
    return (
      (i.callback = function () {
        Ps || ((Ps = !0), (Ol = a)), Sl(e, t);
      }),
      i
    );
  }
  function Sd(e, t, i) {
    (i = vn(-1, i)), (i.tag = 3);
    var a = e.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var u = t.value;
      (i.payload = function () {
        return a(u);
      }),
        (i.callback = function () {
          Sl(e, t);
        });
    }
    var d = e.stateNode;
    return (
      d !== null &&
        typeof d.componentDidCatch == "function" &&
        (i.callback = function () {
          Sl(e, t),
            typeof a != "function" &&
              (Xn === null ? (Xn = new Set([this])) : Xn.add(this));
          var v = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: v !== null ? v : "",
          });
        }),
      i
    );
  }
  function Td(e, t, i) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Tv();
      var u = new Set();
      a.set(t, u);
    } else (u = a.get(t)), u === void 0 && ((u = new Set()), a.set(t, u));
    u.has(i) || (u.add(i), (e = Ov.bind(null, e, t, i)), t.then(e, e));
  }
  function Ed(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Cd(e, t, i, a, u) {
    return (e.mode & 1) === 0
      ? (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (i.flags |= 131072),
            (i.flags &= -52805),
            i.tag === 1 &&
              (i.alternate === null
                ? (i.tag = 17)
                : ((t = vn(-1, 1)), (t.tag = 2), Gn(i, t, 1))),
            (i.lanes |= 1)),
        e)
      : ((e.flags |= 65536), (e.lanes = u), e);
  }
  var Ev = W.ReactCurrentOwner,
    gt = !1;
  function dt(e, t, i, a) {
    t.child = e === null ? Hf(t, null, i, a) : Gr(t, e.child, i, a);
  }
  function kd(e, t, i, a, u) {
    i = i.render;
    var d = t.ref;
    return (
      Xr(t, u),
      (a = dl(e, t, i, a, d, u)),
      (i = hl()),
      e !== null && !gt
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~u),
          xn(e, t, u))
        : (Ae && i && Xa(t), (t.flags |= 1), dt(e, t, a, u), t.child)
    );
  }
  function Pd(e, t, i, a, u) {
    if (e === null) {
      var d = i.type;
      return typeof d == "function" &&
        !$l(d) &&
        d.defaultProps === void 0 &&
        i.compare === null &&
        i.defaultProps === void 0
        ? ((t.tag = 15), (t.type = d), Rd(e, t, d, a, u))
        : ((e = Ms(i.type, null, a, t, t.mode, u)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((d = e.child), (e.lanes & u) === 0)) {
      var v = d.memoizedProps;
      if (
        ((i = i.compare), (i = i !== null ? i : ji), i(v, a) && e.ref === t.ref)
      )
        return xn(e, t, u);
    }
    return (
      (t.flags |= 1),
      (e = Jn(d, a)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Rd(e, t, i, a, u) {
    if (e !== null) {
      var d = e.memoizedProps;
      if (ji(d, a) && e.ref === t.ref)
        if (((gt = !1), (t.pendingProps = a = d), (e.lanes & u) !== 0))
          (e.flags & 131072) !== 0 && (gt = !0);
        else return (t.lanes = e.lanes), xn(e, t, u);
    }
    return Tl(e, t, i, a, u);
  }
  function Ad(e, t, i) {
    var a = t.pendingProps,
      u = a.children,
      d = e !== null ? e.memoizedState : null;
    if (a.mode === "hidden")
      if ((t.mode & 1) === 0)
        (t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          Ce(Jr, Rt),
          (Rt |= i);
      else {
        if ((i & 1073741824) === 0)
          return (
            (e = d !== null ? d.baseLanes | i : i),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            Ce(Jr, Rt),
            (Rt |= e),
            null
          );
        (t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (a = d !== null ? d.baseLanes : i),
          Ce(Jr, Rt),
          (Rt |= a);
      }
    else
      d !== null ? ((a = d.baseLanes | i), (t.memoizedState = null)) : (a = i),
        Ce(Jr, Rt),
        (Rt |= a);
    return dt(e, t, u, i), t.child;
  }
  function bd(e, t) {
    var i = t.ref;
    ((e === null && i !== null) || (e !== null && e.ref !== i)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function Tl(e, t, i, a, u) {
    var d = mt(i) ? dr : st.current;
    return (
      (d = $r(t, d)),
      Xr(t, u),
      (i = dl(e, t, i, a, d, u)),
      (a = hl()),
      e !== null && !gt
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~u),
          xn(e, t, u))
        : (Ae && a && Xa(t), (t.flags |= 1), dt(e, t, i, u), t.child)
    );
  }
  function Nd(e, t, i, a, u) {
    if (mt(i)) {
      var d = !0;
      rs(t);
    } else d = !1;
    if ((Xr(t, u), t.stateNode === null))
      Ss(e, t), vd(t, i, a), xl(t, i, a, u), (a = !0);
    else if (e === null) {
      var v = t.stateNode,
        w = t.memoizedProps;
      v.props = w;
      var S = v.context,
        M = i.contextType;
      typeof M == "object" && M !== null
        ? (M = jt(M))
        : ((M = mt(i) ? dr : st.current), (M = $r(t, M)));
      var V = i.getDerivedStateFromProps,
        F =
          typeof V == "function" ||
          typeof v.getSnapshotBeforeUpdate == "function";
      F ||
        (typeof v.UNSAFE_componentWillReceiveProps != "function" &&
          typeof v.componentWillReceiveProps != "function") ||
        ((w !== a || S !== M) && xd(t, v, a, M)),
        (Kn = !1);
      var I = t.memoizedState;
      (v.state = I),
        ds(t, a, v, u),
        (S = t.memoizedState),
        w !== a || I !== S || pt.current || Kn
          ? (typeof V == "function" && (vl(t, i, V, a), (S = t.memoizedState)),
            (w = Kn || yd(t, i, w, a, I, S, M))
              ? (F ||
                  (typeof v.UNSAFE_componentWillMount != "function" &&
                    typeof v.componentWillMount != "function") ||
                  (typeof v.componentWillMount == "function" &&
                    v.componentWillMount(),
                  typeof v.UNSAFE_componentWillMount == "function" &&
                    v.UNSAFE_componentWillMount()),
                typeof v.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof v.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = a),
                (t.memoizedState = S)),
            (v.props = a),
            (v.state = S),
            (v.context = M),
            (a = w))
          : (typeof v.componentDidMount == "function" && (t.flags |= 4194308),
            (a = !1));
    } else {
      (v = t.stateNode),
        Kf(e, t),
        (w = t.memoizedProps),
        (M = t.type === t.elementType ? w : Wt(t.type, w)),
        (v.props = M),
        (F = t.pendingProps),
        (I = v.context),
        (S = i.contextType),
        typeof S == "object" && S !== null
          ? (S = jt(S))
          : ((S = mt(i) ? dr : st.current), (S = $r(t, S)));
      var G = i.getDerivedStateFromProps;
      (V =
        typeof G == "function" ||
        typeof v.getSnapshotBeforeUpdate == "function") ||
        (typeof v.UNSAFE_componentWillReceiveProps != "function" &&
          typeof v.componentWillReceiveProps != "function") ||
        ((w !== F || I !== S) && xd(t, v, a, S)),
        (Kn = !1),
        (I = t.memoizedState),
        (v.state = I),
        ds(t, a, v, u);
      var Q = t.memoizedState;
      w !== F || I !== Q || pt.current || Kn
        ? (typeof G == "function" && (vl(t, i, G, a), (Q = t.memoizedState)),
          (M = Kn || yd(t, i, M, a, I, Q, S) || !1)
            ? (V ||
                (typeof v.UNSAFE_componentWillUpdate != "function" &&
                  typeof v.componentWillUpdate != "function") ||
                (typeof v.componentWillUpdate == "function" &&
                  v.componentWillUpdate(a, Q, S),
                typeof v.UNSAFE_componentWillUpdate == "function" &&
                  v.UNSAFE_componentWillUpdate(a, Q, S)),
              typeof v.componentDidUpdate == "function" && (t.flags |= 4),
              typeof v.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof v.componentDidUpdate != "function" ||
                (w === e.memoizedProps && I === e.memoizedState) ||
                (t.flags |= 4),
              typeof v.getSnapshotBeforeUpdate != "function" ||
                (w === e.memoizedProps && I === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = a),
              (t.memoizedState = Q)),
          (v.props = a),
          (v.state = Q),
          (v.context = S),
          (a = M))
        : (typeof v.componentDidUpdate != "function" ||
            (w === e.memoizedProps && I === e.memoizedState) ||
            (t.flags |= 4),
          typeof v.getSnapshotBeforeUpdate != "function" ||
            (w === e.memoizedProps && I === e.memoizedState) ||
            (t.flags |= 1024),
          (a = !1));
    }
    return El(e, t, i, a, d, u);
  }
  function El(e, t, i, a, u, d) {
    bd(e, t);
    var v = (t.flags & 128) !== 0;
    if (!a && !v) return u && jf(t, i, !1), xn(e, t, d);
    (a = t.stateNode), (Ev.current = t);
    var w =
      v && typeof i.getDerivedStateFromError != "function" ? null : a.render();
    return (
      (t.flags |= 1),
      e !== null && v
        ? ((t.child = Gr(t, e.child, null, d)), (t.child = Gr(t, null, w, d)))
        : dt(e, t, w, d),
      (t.memoizedState = a.state),
      u && jf(t, i, !0),
      t.child
    );
  }
  function Ld(e) {
    var t = e.stateNode;
    t.pendingContext
      ? _f(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && _f(e, t.context, !1),
      sl(e, t.containerInfo);
  }
  function Md(e, t, i, a, u) {
    return Kr(), Ja(u), (t.flags |= 256), dt(e, t, i, a), t.child;
  }
  var Cl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function kl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function _d(e, t, i) {
    var a = t.pendingProps,
      u = Le.current,
      d = !1,
      v = (t.flags & 128) !== 0,
      w;
    if (
      ((w = v) ||
        (w = e !== null && e.memoizedState === null ? !1 : (u & 2) !== 0),
      w
        ? ((d = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (u |= 1),
      Ce(Le, u & 1),
      e === null)
    )
      return (
        Za(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? ((t.mode & 1) === 0
              ? (t.lanes = 1)
              : e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824),
            null)
          : ((v = a.children),
            (e = a.fallback),
            d
              ? ((a = t.mode),
                (d = t.child),
                (v = { mode: "hidden", children: v }),
                (a & 1) === 0 && d !== null
                  ? ((d.childLanes = 0), (d.pendingProps = v))
                  : (d = _s(v, a, 0, null)),
                (e = Tr(e, a, i, null)),
                (d.return = t),
                (e.return = t),
                (d.sibling = e),
                (t.child = d),
                (t.child.memoizedState = kl(i)),
                (t.memoizedState = Cl),
                e)
              : Pl(t, v))
      );
    if (((u = e.memoizedState), u !== null && ((w = u.dehydrated), w !== null)))
      return Cv(e, t, v, a, w, u, i);
    if (d) {
      (d = a.fallback), (v = t.mode), (u = e.child), (w = u.sibling);
      var S = { mode: "hidden", children: a.children };
      return (
        (v & 1) === 0 && t.child !== u
          ? ((a = t.child),
            (a.childLanes = 0),
            (a.pendingProps = S),
            (t.deletions = null))
          : ((a = Jn(u, S)), (a.subtreeFlags = u.subtreeFlags & 14680064)),
        w !== null ? (d = Jn(w, d)) : ((d = Tr(d, v, i, null)), (d.flags |= 2)),
        (d.return = t),
        (a.return = t),
        (a.sibling = d),
        (t.child = a),
        (a = d),
        (d = t.child),
        (v = e.child.memoizedState),
        (v =
          v === null
            ? kl(i)
            : {
                baseLanes: v.baseLanes | i,
                cachePool: null,
                transitions: v.transitions,
              }),
        (d.memoizedState = v),
        (d.childLanes = e.childLanes & ~i),
        (t.memoizedState = Cl),
        a
      );
    }
    return (
      (d = e.child),
      (e = d.sibling),
      (a = Jn(d, { mode: "visible", children: a.children })),
      (t.mode & 1) === 0 && (a.lanes = i),
      (a.return = t),
      (a.sibling = null),
      e !== null &&
        ((i = t.deletions),
        i === null ? ((t.deletions = [e]), (t.flags |= 16)) : i.push(e)),
      (t.child = a),
      (t.memoizedState = null),
      a
    );
  }
  function Pl(e, t) {
    return (
      (t = _s({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function ws(e, t, i, a) {
    return (
      a !== null && Ja(a),
      Gr(t, e.child, null, i),
      (e = Pl(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function Cv(e, t, i, a, u, d, v) {
    if (i)
      return t.flags & 256
        ? ((t.flags &= -257), (a = wl(Error(o(422)))), ws(e, t, v, a))
        : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((d = a.fallback),
          (u = t.mode),
          (a = _s({ mode: "visible", children: a.children }, u, 0, null)),
          (d = Tr(d, u, v, null)),
          (d.flags |= 2),
          (a.return = t),
          (d.return = t),
          (a.sibling = d),
          (t.child = a),
          (t.mode & 1) !== 0 && Gr(t, e.child, null, v),
          (t.child.memoizedState = kl(v)),
          (t.memoizedState = Cl),
          d);
    if ((t.mode & 1) === 0) return ws(e, t, v, null);
    if (u.data === "$!") {
      if (((a = u.nextSibling && u.nextSibling.dataset), a)) var w = a.dgst;
      return (
        (a = w), (d = Error(o(419))), (a = wl(d, a, void 0)), ws(e, t, v, a)
      );
    }
    if (((w = (v & e.childLanes) !== 0), gt || w)) {
      if (((a = Ze), a !== null)) {
        switch (v & -v) {
          case 4:
            u = 2;
            break;
          case 16:
            u = 8;
            break;
          case 64:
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
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            u = 32;
            break;
          case 536870912:
            u = 268435456;
            break;
          default:
            u = 0;
        }
        (u = (u & (a.suspendedLanes | v)) !== 0 ? 0 : u),
          u !== 0 &&
            u !== d.retryLane &&
            ((d.retryLane = u), yn(e, u), Yt(a, e, u, -1));
      }
      return Ul(), (a = wl(Error(o(421)))), ws(e, t, v, a);
    }
    return u.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = Iv.bind(null, e)),
        (u._reactRetry = t),
        null)
      : ((e = d.treeContext),
        (Pt = Un(u.nextSibling)),
        (kt = t),
        (Ae = !0),
        (Ht = null),
        e !== null &&
          ((_t[Dt++] = mn),
          (_t[Dt++] = gn),
          (_t[Dt++] = hr),
          (mn = e.id),
          (gn = e.overflow),
          (hr = t)),
        (t = Pl(t, a.children)),
        (t.flags |= 4096),
        t);
  }
  function Dd(e, t, i) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), rl(e.return, t, i);
  }
  function Rl(e, t, i, a, u) {
    var d = e.memoizedState;
    d === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: i,
          tailMode: u,
        })
      : ((d.isBackwards = t),
        (d.rendering = null),
        (d.renderingStartTime = 0),
        (d.last = a),
        (d.tail = i),
        (d.tailMode = u));
  }
  function jd(e, t, i) {
    var a = t.pendingProps,
      u = a.revealOrder,
      d = a.tail;
    if ((dt(e, t, a.children, i), (a = Le.current), (a & 2) !== 0))
      (a = (a & 1) | 2), (t.flags |= 128);
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && Dd(e, i, t);
          else if (e.tag === 19) Dd(e, i, t);
          else if (e.child !== null) {
            (e.child.return = e), (e = e.child);
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      a &= 1;
    }
    if ((Ce(Le, a), (t.mode & 1) === 0)) t.memoizedState = null;
    else
      switch (u) {
        case "forwards":
          for (i = t.child, u = null; i !== null; )
            (e = i.alternate),
              e !== null && hs(e) === null && (u = i),
              (i = i.sibling);
          (i = u),
            i === null
              ? ((u = t.child), (t.child = null))
              : ((u = i.sibling), (i.sibling = null)),
            Rl(t, !1, u, i, d);
          break;
        case "backwards":
          for (i = null, u = t.child, t.child = null; u !== null; ) {
            if (((e = u.alternate), e !== null && hs(e) === null)) {
              t.child = u;
              break;
            }
            (e = u.sibling), (u.sibling = i), (i = u), (u = e);
          }
          Rl(t, !0, i, null, d);
          break;
        case "together":
          Rl(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function Ss(e, t) {
    (t.mode & 1) === 0 &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function xn(e, t, i) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (vr |= t.lanes),
      (i & t.childLanes) === 0)
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (
        e = t.child, i = Jn(e, e.pendingProps), t.child = i, i.return = t;
        e.sibling !== null;

      )
        (e = e.sibling),
          (i = i.sibling = Jn(e, e.pendingProps)),
          (i.return = t);
      i.sibling = null;
    }
    return t.child;
  }
  function kv(e, t, i) {
    switch (t.tag) {
      case 3:
        Ld(t), Kr();
        break;
      case 5:
        Xf(t);
        break;
      case 1:
        mt(t.type) && rs(t);
        break;
      case 4:
        sl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var a = t.type._context,
          u = t.memoizedProps.value;
        Ce(us, a._currentValue), (a._currentValue = u);
        break;
      case 13:
        if (((a = t.memoizedState), a !== null))
          return a.dehydrated !== null
            ? (Ce(Le, Le.current & 1), (t.flags |= 128), null)
            : (i & t.child.childLanes) !== 0
            ? _d(e, t, i)
            : (Ce(Le, Le.current & 1),
              (e = xn(e, t, i)),
              e !== null ? e.sibling : null);
        Ce(Le, Le.current & 1);
        break;
      case 19:
        if (((a = (i & t.childLanes) !== 0), (e.flags & 128) !== 0)) {
          if (a) return jd(e, t, i);
          t.flags |= 128;
        }
        if (
          ((u = t.memoizedState),
          u !== null &&
            ((u.rendering = null), (u.tail = null), (u.lastEffect = null)),
          Ce(Le, Le.current),
          a)
        )
          break;
        return null;
      case 22:
      case 23:
        return (t.lanes = 0), Ad(e, t, i);
    }
    return xn(e, t, i);
  }
  var Od, Al, Id, Vd;
  (Od = function (e, t) {
    for (var i = t.child; i !== null; ) {
      if (i.tag === 5 || i.tag === 6) e.appendChild(i.stateNode);
      else if (i.tag !== 4 && i.child !== null) {
        (i.child.return = i), (i = i.child);
        continue;
      }
      if (i === t) break;
      for (; i.sibling === null; ) {
        if (i.return === null || i.return === t) return;
        i = i.return;
      }
      (i.sibling.return = i.return), (i = i.sibling);
    }
  }),
    (Al = function () {}),
    (Id = function (e, t, i, a) {
      var u = e.memoizedProps;
      if (u !== a) {
        (e = t.stateNode), gr(Jt.current);
        var d = null;
        switch (i) {
          case "input":
            (u = or(e, u)), (a = or(e, a)), (d = []);
            break;
          case "select":
            (u = H({}, u, { value: void 0 })),
              (a = H({}, a, { value: void 0 })),
              (d = []);
            break;
          case "textarea":
            (u = et(e, u)), (a = et(e, a)), (d = []);
            break;
          default:
            typeof u.onClick != "function" &&
              typeof a.onClick == "function" &&
              (e.onclick = es);
        }
        _r(i, a);
        var v;
        i = null;
        for (M in u)
          if (!a.hasOwnProperty(M) && u.hasOwnProperty(M) && u[M] != null)
            if (M === "style") {
              var w = u[M];
              for (v in w) w.hasOwnProperty(v) && (i || (i = {}), (i[v] = ""));
            } else
              M !== "dangerouslySetInnerHTML" &&
                M !== "children" &&
                M !== "suppressContentEditableWarning" &&
                M !== "suppressHydrationWarning" &&
                M !== "autoFocus" &&
                (l.hasOwnProperty(M)
                  ? d || (d = [])
                  : (d = d || []).push(M, null));
        for (M in a) {
          var S = a[M];
          if (
            ((w = u?.[M]),
            a.hasOwnProperty(M) && S !== w && (S != null || w != null))
          )
            if (M === "style")
              if (w) {
                for (v in w)
                  !w.hasOwnProperty(v) ||
                    (S && S.hasOwnProperty(v)) ||
                    (i || (i = {}), (i[v] = ""));
                for (v in S)
                  S.hasOwnProperty(v) &&
                    w[v] !== S[v] &&
                    (i || (i = {}), (i[v] = S[v]));
              } else i || (d || (d = []), d.push(M, i)), (i = S);
            else
              M === "dangerouslySetInnerHTML"
                ? ((S = S ? S.__html : void 0),
                  (w = w ? w.__html : void 0),
                  S != null && w !== S && (d = d || []).push(M, S))
                : M === "children"
                ? (typeof S != "string" && typeof S != "number") ||
                  (d = d || []).push(M, "" + S)
                : M !== "suppressContentEditableWarning" &&
                  M !== "suppressHydrationWarning" &&
                  (l.hasOwnProperty(M)
                    ? (S != null && M === "onScroll" && ke("scroll", e),
                      d || w === S || (d = []))
                    : (d = d || []).push(M, S));
        }
        i && (d = d || []).push("style", i);
        var M = d;
        (t.updateQueue = M) && (t.flags |= 4);
      }
    }),
    (Vd = function (e, t, i, a) {
      i !== a && (t.flags |= 4);
    });
  function Qi(e, t) {
    if (!Ae)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var i = null; t !== null; )
            t.alternate !== null && (i = t), (t = t.sibling);
          i === null ? (e.tail = null) : (i.sibling = null);
          break;
        case "collapsed":
          i = e.tail;
          for (var a = null; i !== null; )
            i.alternate !== null && (a = i), (i = i.sibling);
          a === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function lt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      i = 0,
      a = 0;
    if (t)
      for (var u = e.child; u !== null; )
        (i |= u.lanes | u.childLanes),
          (a |= u.subtreeFlags & 14680064),
          (a |= u.flags & 14680064),
          (u.return = e),
          (u = u.sibling);
    else
      for (u = e.child; u !== null; )
        (i |= u.lanes | u.childLanes),
          (a |= u.subtreeFlags),
          (a |= u.flags),
          (u.return = e),
          (u = u.sibling);
    return (e.subtreeFlags |= a), (e.childLanes = i), t;
  }
  function Pv(e, t, i) {
    var a = t.pendingProps;
    switch ((Qa(t), t.tag)) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return lt(t), null;
      case 1:
        return mt(t.type) && ns(), lt(t), null;
      case 3:
        return (
          (a = t.stateNode),
          Qr(),
          Pe(pt),
          Pe(st),
          ul(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (e === null || e.child === null) &&
            (as(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), Ht !== null && (Fl(Ht), (Ht = null)))),
          Al(e, t),
          lt(t),
          null
        );
      case 5:
        al(t);
        var u = gr(Wi.current);
        if (((i = t.type), e !== null && t.stateNode != null))
          Id(e, t, i, a, u),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(o(166));
            return lt(t), null;
          }
          if (((e = gr(Jt.current)), as(t))) {
            (a = t.stateNode), (i = t.type);
            var d = t.memoizedProps;
            switch (((a[Zt] = t), (a[Bi] = d), (e = (t.mode & 1) !== 0), i)) {
              case "dialog":
                ke("cancel", a), ke("close", a);
                break;
              case "iframe":
              case "object":
              case "embed":
                ke("load", a);
                break;
              case "video":
              case "audio":
                for (u = 0; u < Ii.length; u++) ke(Ii[u], a);
                break;
              case "source":
                ke("error", a);
                break;
              case "img":
              case "image":
              case "link":
                ke("error", a), ke("load", a);
                break;
              case "details":
                ke("toggle", a);
                break;
              case "input":
                bo(a, d), ke("invalid", a);
                break;
              case "select":
                (a._wrapperState = { wasMultiple: !!d.multiple }),
                  ke("invalid", a);
                break;
              case "textarea":
                fn(a, d), ke("invalid", a);
            }
            _r(i, d), (u = null);
            for (var v in d)
              if (d.hasOwnProperty(v)) {
                var w = d[v];
                v === "children"
                  ? typeof w == "string"
                    ? a.textContent !== w &&
                      (d.suppressHydrationWarning !== !0 &&
                        Jo(a.textContent, w, e),
                      (u = ["children", w]))
                    : typeof w == "number" &&
                      a.textContent !== "" + w &&
                      (d.suppressHydrationWarning !== !0 &&
                        Jo(a.textContent, w, e),
                      (u = ["children", "" + w]))
                  : l.hasOwnProperty(v) &&
                    w != null &&
                    v === "onScroll" &&
                    ke("scroll", a);
              }
            switch (i) {
              case "input":
                ln(a), yi(a, d, !0);
                break;
              case "textarea":
                ln(a), Lo(a);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof d.onClick == "function" && (a.onclick = es);
            }
            (a = u), (t.updateQueue = a), a !== null && (t.flags |= 4);
          } else {
            (v = u.nodeType === 9 ? u : u.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = ar(i)),
              e === "http://www.w3.org/1999/xhtml"
                ? i === "script"
                  ? ((e = v.createElement("div")),
                    (e.innerHTML = "<script></script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof a.is == "string"
                  ? (e = v.createElement(i, { is: a.is }))
                  : ((e = v.createElement(i)),
                    i === "select" &&
                      ((v = e),
                      a.multiple
                        ? (v.multiple = !0)
                        : a.size && (v.size = a.size)))
                : (e = v.createElementNS(e, i)),
              (e[Zt] = t),
              (e[Bi] = a),
              Od(e, t, !1, !1),
              (t.stateNode = e);
            e: {
              switch (((v = xi(i, a)), i)) {
                case "dialog":
                  ke("cancel", e), ke("close", e), (u = a);
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ke("load", e), (u = a);
                  break;
                case "video":
                case "audio":
                  for (u = 0; u < Ii.length; u++) ke(Ii[u], e);
                  u = a;
                  break;
                case "source":
                  ke("error", e), (u = a);
                  break;
                case "img":
                case "image":
                case "link":
                  ke("error", e), ke("load", e), (u = a);
                  break;
                case "details":
                  ke("toggle", e), (u = a);
                  break;
                case "input":
                  bo(e, a), (u = or(e, a)), ke("invalid", e);
                  break;
                case "option":
                  u = a;
                  break;
                case "select":
                  (e._wrapperState = { wasMultiple: !!a.multiple }),
                    (u = H({}, a, { value: void 0 })),
                    ke("invalid", e);
                  break;
                case "textarea":
                  fn(e, a), (u = et(e, a)), ke("invalid", e);
                  break;
                default:
                  u = a;
              }
              _r(i, u), (w = u);
              for (d in w)
                if (w.hasOwnProperty(d)) {
                  var S = w[d];
                  d === "style"
                    ? _o(e, S)
                    : d === "dangerouslySetInnerHTML"
                    ? ((S = S ? S.__html : void 0), S != null && Mr(e, S))
                    : d === "children"
                    ? typeof S == "string"
                      ? (i !== "textarea" || S !== "") && Nt(e, S)
                      : typeof S == "number" && Nt(e, "" + S)
                    : d !== "suppressContentEditableWarning" &&
                      d !== "suppressHydrationWarning" &&
                      d !== "autoFocus" &&
                      (l.hasOwnProperty(d)
                        ? S != null && d === "onScroll" && ke("scroll", e)
                        : S != null && j(e, d, S, v));
                }
              switch (i) {
                case "input":
                  ln(e), yi(e, a, !1);
                  break;
                case "textarea":
                  ln(e), Lo(e);
                  break;
                case "option":
                  a.value != null && e.setAttribute("value", "" + ie(a.value));
                  break;
                case "select":
                  (e.multiple = !!a.multiple),
                    (d = a.value),
                    d != null
                      ? bn(e, !!a.multiple, d, !1)
                      : a.defaultValue != null &&
                        bn(e, !!a.multiple, a.defaultValue, !0);
                  break;
                default:
                  typeof u.onClick == "function" && (e.onclick = es);
              }
              switch (i) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a = !!a.autoFocus;
                  break e;
                case "img":
                  a = !0;
                  break e;
                default:
                  a = !1;
              }
            }
            a && (t.flags |= 4);
          }
          t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
        }
        return lt(t), null;
      case 6:
        if (e && t.stateNode != null) Vd(e, t, e.memoizedProps, a);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(o(166));
          if (((i = gr(Wi.current)), gr(Jt.current), as(t))) {
            if (
              ((a = t.stateNode),
              (i = t.memoizedProps),
              (a[Zt] = t),
              (d = a.nodeValue !== i) && ((e = kt), e !== null))
            )
              switch (e.tag) {
                case 3:
                  Jo(a.nodeValue, i, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    Jo(a.nodeValue, i, (e.mode & 1) !== 0);
              }
            d && (t.flags |= 4);
          } else
            (a = (i.nodeType === 9 ? i : i.ownerDocument).createTextNode(a)),
              (a[Zt] = t),
              (t.stateNode = a);
        }
        return lt(t), null;
      case 13:
        if (
          (Pe(Le),
          (a = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (Ae && Pt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
            zf(), Kr(), (t.flags |= 98560), (d = !1);
          else if (((d = as(t)), a !== null && a.dehydrated !== null)) {
            if (e === null) {
              if (!d) throw Error(o(318));
              if (
                ((d = t.memoizedState),
                (d = d !== null ? d.dehydrated : null),
                !d)
              )
                throw Error(o(317));
              d[Zt] = t;
            } else
              Kr(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4);
            lt(t), (d = !1);
          } else Ht !== null && (Fl(Ht), (Ht = null)), (d = !0);
          if (!d) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0
          ? ((t.lanes = i), t)
          : ((a = a !== null),
            a !== (e !== null && e.memoizedState !== null) &&
              a &&
              ((t.child.flags |= 8192),
              (t.mode & 1) !== 0 &&
                (e === null || (Le.current & 1) !== 0
                  ? Ye === 0 && (Ye = 3)
                  : Ul())),
            t.updateQueue !== null && (t.flags |= 4),
            lt(t),
            null);
      case 4:
        return (
          Qr(),
          Al(e, t),
          e === null && Vi(t.stateNode.containerInfo),
          lt(t),
          null
        );
      case 10:
        return nl(t.type._context), lt(t), null;
      case 17:
        return mt(t.type) && ns(), lt(t), null;
      case 19:
        if ((Pe(Le), (d = t.memoizedState), d === null)) return lt(t), null;
        if (((a = (t.flags & 128) !== 0), (v = d.rendering), v === null))
          if (a) Qi(d, !1);
          else {
            if (Ye !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((v = hs(e)), v !== null)) {
                  for (
                    t.flags |= 128,
                      Qi(d, !1),
                      a = v.updateQueue,
                      a !== null && ((t.updateQueue = a), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      a = i,
                      i = t.child;
                    i !== null;

                  )
                    (d = i),
                      (e = a),
                      (d.flags &= 14680066),
                      (v = d.alternate),
                      v === null
                        ? ((d.childLanes = 0),
                          (d.lanes = e),
                          (d.child = null),
                          (d.subtreeFlags = 0),
                          (d.memoizedProps = null),
                          (d.memoizedState = null),
                          (d.updateQueue = null),
                          (d.dependencies = null),
                          (d.stateNode = null))
                        : ((d.childLanes = v.childLanes),
                          (d.lanes = v.lanes),
                          (d.child = v.child),
                          (d.subtreeFlags = 0),
                          (d.deletions = null),
                          (d.memoizedProps = v.memoizedProps),
                          (d.memoizedState = v.memoizedState),
                          (d.updateQueue = v.updateQueue),
                          (d.type = v.type),
                          (e = v.dependencies),
                          (d.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (i = i.sibling);
                  return Ce(Le, (Le.current & 1) | 2), t.child;
                }
                e = e.sibling;
              }
            d.tail !== null &&
              Be() > ei &&
              ((t.flags |= 128), (a = !0), Qi(d, !1), (t.lanes = 4194304));
          }
        else {
          if (!a)
            if (((e = hs(v)), e !== null)) {
              if (
                ((t.flags |= 128),
                (a = !0),
                (i = e.updateQueue),
                i !== null && ((t.updateQueue = i), (t.flags |= 4)),
                Qi(d, !0),
                d.tail === null &&
                  d.tailMode === "hidden" &&
                  !v.alternate &&
                  !Ae)
              )
                return lt(t), null;
            } else
              2 * Be() - d.renderingStartTime > ei &&
                i !== 1073741824 &&
                ((t.flags |= 128), (a = !0), Qi(d, !1), (t.lanes = 4194304));
          d.isBackwards
            ? ((v.sibling = t.child), (t.child = v))
            : ((i = d.last),
              i !== null ? (i.sibling = v) : (t.child = v),
              (d.last = v));
        }
        return d.tail !== null
          ? ((t = d.tail),
            (d.rendering = t),
            (d.tail = t.sibling),
            (d.renderingStartTime = Be()),
            (t.sibling = null),
            (i = Le.current),
            Ce(Le, a ? (i & 1) | 2 : i & 1),
            t)
          : (lt(t), null);
      case 22:
      case 23:
        return (
          zl(),
          (a = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== a && (t.flags |= 8192),
          a && (t.mode & 1) !== 0
            ? (Rt & 1073741824) !== 0 &&
              (lt(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : lt(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Rv(e, t) {
    switch ((Qa(t), t.tag)) {
      case 1:
        return (
          mt(t.type) && ns(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Qr(),
          Pe(pt),
          Pe(st),
          ul(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 5:
        return al(t), null;
      case 13:
        if (
          (Pe(Le), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(o(340));
          Kr();
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return Pe(Le), null;
      case 4:
        return Qr(), null;
      case 10:
        return nl(t.type._context), null;
      case 22:
      case 23:
        return zl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ts = !1,
    ut = !1,
    Av = typeof WeakSet == "function" ? WeakSet : Set,
    Y = null;
  function Zr(e, t) {
    var i = e.ref;
    if (i !== null)
      if (typeof i == "function")
        try {
          i(null);
        } catch (a) {
          Oe(e, t, a);
        }
      else i.current = null;
  }
  function bl(e, t, i) {
    try {
      i();
    } catch (a) {
      Oe(e, t, a);
    }
  }
  var Fd = !1;
  function bv(e, t) {
    if (((za = Uo), (e = yf()), _a(e))) {
      if ("selectionStart" in e)
        var i = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          i = ((i = e.ownerDocument) && i.defaultView) || window;
          var a = i.getSelection && i.getSelection();
          if (a && a.rangeCount !== 0) {
            i = a.anchorNode;
            var u = a.anchorOffset,
              d = a.focusNode;
            a = a.focusOffset;
            try {
              i.nodeType, d.nodeType;
            } catch {
              i = null;
              break e;
            }
            var v = 0,
              w = -1,
              S = -1,
              M = 0,
              V = 0,
              F = e,
              I = null;
            t: for (;;) {
              for (
                var G;
                F !== i || (u !== 0 && F.nodeType !== 3) || (w = v + u),
                  F !== d || (a !== 0 && F.nodeType !== 3) || (S = v + a),
                  F.nodeType === 3 && (v += F.nodeValue.length),
                  (G = F.firstChild) !== null;

              )
                (I = F), (F = G);
              for (;;) {
                if (F === e) break t;
                if (
                  (I === i && ++M === u && (w = v),
                  I === d && ++V === a && (S = v),
                  (G = F.nextSibling) !== null)
                )
                  break;
                (F = I), (I = F.parentNode);
              }
              F = G;
            }
            i = w === -1 || S === -1 ? null : { start: w, end: S };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (
      Ua = { focusedElem: e, selectionRange: i }, Uo = !1, Y = t;
      Y !== null;

    )
      if (((t = Y), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
        (e.return = t), (Y = e);
      else
        for (; Y !== null; ) {
          t = Y;
          try {
            var Q = t.alternate;
            if ((t.flags & 1024) !== 0)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (Q !== null) {
                    var q = Q.memoizedProps,
                      ze = Q.memoizedState,
                      A = t.stateNode,
                      E = A.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? q : Wt(t.type, q),
                        ze
                      );
                    A.__reactInternalSnapshotBeforeUpdate = E;
                  }
                  break;
                case 3:
                  var L = t.stateNode.containerInfo;
                  L.nodeType === 1
                    ? (L.textContent = "")
                    : L.nodeType === 9 &&
                      L.documentElement &&
                      L.removeChild(L.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(o(163));
              }
          } catch (z) {
            Oe(t, t.return, z);
          }
          if (((e = t.sibling), e !== null)) {
            (e.return = t.return), (Y = e);
            break;
          }
          Y = t.return;
        }
    return (Q = Fd), (Fd = !1), Q;
  }
  function qi(e, t, i) {
    var a = t.updateQueue;
    if (((a = a !== null ? a.lastEffect : null), a !== null)) {
      var u = (a = a.next);
      do {
        if ((u.tag & e) === e) {
          var d = u.destroy;
          (u.destroy = void 0), d !== void 0 && bl(t, i, d);
        }
        u = u.next;
      } while (u !== a);
    }
  }
  function Es(e, t) {
    if (
      ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
    ) {
      var i = (t = t.next);
      do {
        if ((i.tag & e) === e) {
          var a = i.create;
          i.destroy = a();
        }
        i = i.next;
      } while (i !== t);
    }
  }
  function Nl(e) {
    var t = e.ref;
    if (t !== null) {
      var i = e.stateNode;
      e.tag, (e = i), typeof t == "function" ? t(e) : (t.current = e);
    }
  }
  function Bd(e) {
    var t = e.alternate;
    t !== null && ((e.alternate = null), Bd(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[Zt],
          delete t[Bi],
          delete t[Ka],
          delete t[fv],
          delete t[dv])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null);
  }
  function zd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Ud(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || zd(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        (e.child.return = e), (e = e.child);
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ll(e, t, i) {
    var a = e.tag;
    if (a === 5 || a === 6)
      (e = e.stateNode),
        t
          ? i.nodeType === 8
            ? i.parentNode.insertBefore(e, t)
            : i.insertBefore(e, t)
          : (i.nodeType === 8
              ? ((t = i.parentNode), t.insertBefore(e, i))
              : ((t = i), t.appendChild(e)),
            (i = i._reactRootContainer),
            i != null || t.onclick !== null || (t.onclick = es));
    else if (a !== 4 && ((e = e.child), e !== null))
      for (Ll(e, t, i), e = e.sibling; e !== null; )
        Ll(e, t, i), (e = e.sibling);
  }
  function Ml(e, t, i) {
    var a = e.tag;
    if (a === 5 || a === 6)
      (e = e.stateNode), t ? i.insertBefore(e, t) : i.appendChild(e);
    else if (a !== 4 && ((e = e.child), e !== null))
      for (Ml(e, t, i), e = e.sibling; e !== null; )
        Ml(e, t, i), (e = e.sibling);
  }
  var nt = null,
    Kt = !1;
  function Yn(e, t, i) {
    for (i = i.child; i !== null; ) $d(e, t, i), (i = i.sibling);
  }
  function $d(e, t, i) {
    if (qt && typeof qt.onCommitFiberUnmount == "function")
      try {
        qt.onCommitFiberUnmount(Oo, i);
      } catch {}
    switch (i.tag) {
      case 5:
        ut || Zr(i, t);
      case 6:
        var a = nt,
          u = Kt;
        (nt = null),
          Yn(e, t, i),
          (nt = a),
          (Kt = u),
          nt !== null &&
            (Kt
              ? ((e = nt),
                (i = i.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(i)
                  : e.removeChild(i))
              : nt.removeChild(i.stateNode));
        break;
      case 18:
        nt !== null &&
          (Kt
            ? ((e = nt),
              (i = i.stateNode),
              e.nodeType === 8
                ? Wa(e.parentNode, i)
                : e.nodeType === 1 && Wa(e, i),
              bi(e))
            : Wa(nt, i.stateNode));
        break;
      case 4:
        (a = nt),
          (u = Kt),
          (nt = i.stateNode.containerInfo),
          (Kt = !0),
          Yn(e, t, i),
          (nt = a),
          (Kt = u);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !ut &&
          ((a = i.updateQueue), a !== null && ((a = a.lastEffect), a !== null))
        ) {
          u = a = a.next;
          do {
            var d = u,
              v = d.destroy;
            (d = d.tag),
              v !== void 0 && ((d & 2) !== 0 || (d & 4) !== 0) && bl(i, t, v),
              (u = u.next);
          } while (u !== a);
        }
        Yn(e, t, i);
        break;
      case 1:
        if (
          !ut &&
          (Zr(i, t),
          (a = i.stateNode),
          typeof a.componentWillUnmount == "function")
        )
          try {
            (a.props = i.memoizedProps),
              (a.state = i.memoizedState),
              a.componentWillUnmount();
          } catch (w) {
            Oe(i, t, w);
          }
        Yn(e, t, i);
        break;
      case 21:
        Yn(e, t, i);
        break;
      case 22:
        i.mode & 1
          ? ((ut = (a = ut) || i.memoizedState !== null), Yn(e, t, i), (ut = a))
          : Yn(e, t, i);
        break;
      default:
        Yn(e, t, i);
    }
  }
  function Hd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var i = e.stateNode;
      i === null && (i = e.stateNode = new Av()),
        t.forEach(function (a) {
          var u = Vv.bind(null, e, a);
          i.has(a) || (i.add(a), a.then(u, u));
        });
    }
  }
  function Gt(e, t) {
    var i = t.deletions;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var u = i[a];
        try {
          var d = e,
            v = t,
            w = v;
          e: for (; w !== null; ) {
            switch (w.tag) {
              case 5:
                (nt = w.stateNode), (Kt = !1);
                break e;
              case 3:
                (nt = w.stateNode.containerInfo), (Kt = !0);
                break e;
              case 4:
                (nt = w.stateNode.containerInfo), (Kt = !0);
                break e;
            }
            w = w.return;
          }
          if (nt === null) throw Error(o(160));
          $d(d, v, u), (nt = null), (Kt = !1);
          var S = u.alternate;
          S !== null && (S.return = null), (u.return = null);
        } catch (M) {
          Oe(u, t, M);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null; ) Wd(t, e), (t = t.sibling);
  }
  function Wd(e, t) {
    var i = e.alternate,
      a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((Gt(t, e), tn(e), a & 4)) {
          try {
            qi(3, e, e.return), Es(3, e);
          } catch (q) {
            Oe(e, e.return, q);
          }
          try {
            qi(5, e, e.return);
          } catch (q) {
            Oe(e, e.return, q);
          }
        }
        break;
      case 1:
        Gt(t, e), tn(e), a & 512 && i !== null && Zr(i, i.return);
        break;
      case 5:
        if (
          (Gt(t, e),
          tn(e),
          a & 512 && i !== null && Zr(i, i.return),
          e.flags & 32)
        ) {
          var u = e.stateNode;
          try {
            Nt(u, "");
          } catch (q) {
            Oe(e, e.return, q);
          }
        }
        if (a & 4 && ((u = e.stateNode), u != null)) {
          var d = e.memoizedProps,
            v = i !== null ? i.memoizedProps : d,
            w = e.type,
            S = e.updateQueue;
          if (((e.updateQueue = null), S !== null))
            try {
              w === "input" && d.type === "radio" && d.name != null && gi(u, d),
                xi(w, v);
              var M = xi(w, d);
              for (v = 0; v < S.length; v += 2) {
                var V = S[v],
                  F = S[v + 1];
                V === "style"
                  ? _o(u, F)
                  : V === "dangerouslySetInnerHTML"
                  ? Mr(u, F)
                  : V === "children"
                  ? Nt(u, F)
                  : j(u, V, F, M);
              }
              switch (w) {
                case "input":
                  cn(u, d);
                  break;
                case "textarea":
                  No(u, d);
                  break;
                case "select":
                  var I = u._wrapperState.wasMultiple;
                  u._wrapperState.wasMultiple = !!d.multiple;
                  var G = d.value;
                  G != null
                    ? bn(u, !!d.multiple, G, !1)
                    : I !== !!d.multiple &&
                      (d.defaultValue != null
                        ? bn(u, !!d.multiple, d.defaultValue, !0)
                        : bn(u, !!d.multiple, d.multiple ? [] : "", !1));
              }
              u[Bi] = d;
            } catch (q) {
              Oe(e, e.return, q);
            }
        }
        break;
      case 6:
        if ((Gt(t, e), tn(e), a & 4)) {
          if (e.stateNode === null) throw Error(o(162));
          (u = e.stateNode), (d = e.memoizedProps);
          try {
            u.nodeValue = d;
          } catch (q) {
            Oe(e, e.return, q);
          }
        }
        break;
      case 3:
        if (
          (Gt(t, e), tn(e), a & 4 && i !== null && i.memoizedState.isDehydrated)
        )
          try {
            bi(t.containerInfo);
          } catch (q) {
            Oe(e, e.return, q);
          }
        break;
      case 4:
        Gt(t, e), tn(e);
        break;
      case 13:
        Gt(t, e),
          tn(e),
          (u = e.child),
          u.flags & 8192 &&
            ((d = u.memoizedState !== null),
            (u.stateNode.isHidden = d),
            !d ||
              (u.alternate !== null && u.alternate.memoizedState !== null) ||
              (jl = Be())),
          a & 4 && Hd(e);
        break;
      case 22:
        if (
          ((V = i !== null && i.memoizedState !== null),
          e.mode & 1 ? ((ut = (M = ut) || V), Gt(t, e), (ut = M)) : Gt(t, e),
          tn(e),
          a & 8192)
        ) {
          if (
            ((M = e.memoizedState !== null),
            (e.stateNode.isHidden = M) && !V && (e.mode & 1) !== 0)
          )
            for (Y = e, V = e.child; V !== null; ) {
              for (F = Y = V; Y !== null; ) {
                switch (((I = Y), (G = I.child), I.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    qi(4, I, I.return);
                    break;
                  case 1:
                    Zr(I, I.return);
                    var Q = I.stateNode;
                    if (typeof Q.componentWillUnmount == "function") {
                      (a = I), (i = I.return);
                      try {
                        (t = a),
                          (Q.props = t.memoizedProps),
                          (Q.state = t.memoizedState),
                          Q.componentWillUnmount();
                      } catch (q) {
                        Oe(a, i, q);
                      }
                    }
                    break;
                  case 5:
                    Zr(I, I.return);
                    break;
                  case 22:
                    if (I.memoizedState !== null) {
                      Yd(F);
                      continue;
                    }
                }
                G !== null ? ((G.return = I), (Y = G)) : Yd(F);
              }
              V = V.sibling;
            }
          e: for (V = null, F = e; ; ) {
            if (F.tag === 5) {
              if (V === null) {
                V = F;
                try {
                  (u = F.stateNode),
                    M
                      ? ((d = u.style),
                        typeof d.setProperty == "function"
                          ? d.setProperty("display", "none", "important")
                          : (d.display = "none"))
                      : ((w = F.stateNode),
                        (S = F.memoizedProps.style),
                        (v =
                          S != null && S.hasOwnProperty("display")
                            ? S.display
                            : null),
                        (w.style.display = Mo("display", v)));
                } catch (q) {
                  Oe(e, e.return, q);
                }
              }
            } else if (F.tag === 6) {
              if (V === null)
                try {
                  F.stateNode.nodeValue = M ? "" : F.memoizedProps;
                } catch (q) {
                  Oe(e, e.return, q);
                }
            } else if (
              ((F.tag !== 22 && F.tag !== 23) ||
                F.memoizedState === null ||
                F === e) &&
              F.child !== null
            ) {
              (F.child.return = F), (F = F.child);
              continue;
            }
            if (F === e) break e;
            for (; F.sibling === null; ) {
              if (F.return === null || F.return === e) break e;
              V === F && (V = null), (F = F.return);
            }
            V === F && (V = null),
              (F.sibling.return = F.return),
              (F = F.sibling);
          }
        }
        break;
      case 19:
        Gt(t, e), tn(e), a & 4 && Hd(e);
        break;
      case 21:
        break;
      default:
        Gt(t, e), tn(e);
    }
  }
  function tn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var i = e.return; i !== null; ) {
            if (zd(i)) {
              var a = i;
              break e;
            }
            i = i.return;
          }
          throw Error(o(160));
        }
        switch (a.tag) {
          case 5:
            var u = a.stateNode;
            a.flags & 32 && (Nt(u, ""), (a.flags &= -33));
            var d = Ud(e);
            Ml(e, d, u);
            break;
          case 3:
          case 4:
            var v = a.stateNode.containerInfo,
              w = Ud(e);
            Ll(e, w, v);
            break;
          default:
            throw Error(o(161));
        }
      } catch (S) {
        Oe(e, e.return, S);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Nv(e, t, i) {
    (Y = e), Kd(e);
  }
  function Kd(e, t, i) {
    for (var a = (e.mode & 1) !== 0; Y !== null; ) {
      var u = Y,
        d = u.child;
      if (u.tag === 22 && a) {
        var v = u.memoizedState !== null || Ts;
        if (!v) {
          var w = u.alternate,
            S = (w !== null && w.memoizedState !== null) || ut;
          w = Ts;
          var M = ut;
          if (((Ts = v), (ut = S) && !M))
            for (Y = u; Y !== null; )
              (v = Y),
                (S = v.child),
                v.tag === 22 && v.memoizedState !== null
                  ? Xd(u)
                  : S !== null
                  ? ((S.return = v), (Y = S))
                  : Xd(u);
          for (; d !== null; ) (Y = d), Kd(d), (d = d.sibling);
          (Y = u), (Ts = w), (ut = M);
        }
        Gd(e);
      } else
        (u.subtreeFlags & 8772) !== 0 && d !== null
          ? ((d.return = u), (Y = d))
          : Gd(e);
    }
  }
  function Gd(e) {
    for (; Y !== null; ) {
      var t = Y;
      if ((t.flags & 8772) !== 0) {
        var i = t.alternate;
        try {
          if ((t.flags & 8772) !== 0)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                ut || Es(5, t);
                break;
              case 1:
                var a = t.stateNode;
                if (t.flags & 4 && !ut)
                  if (i === null) a.componentDidMount();
                  else {
                    var u =
                      t.elementType === t.type
                        ? i.memoizedProps
                        : Wt(t.type, i.memoizedProps);
                    a.componentDidUpdate(
                      u,
                      i.memoizedState,
                      a.__reactInternalSnapshotBeforeUpdate
                    );
                  }
                var d = t.updateQueue;
                d !== null && Yf(t, d, a);
                break;
              case 3:
                var v = t.updateQueue;
                if (v !== null) {
                  if (((i = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        i = t.child.stateNode;
                        break;
                      case 1:
                        i = t.child.stateNode;
                    }
                  Yf(t, v, i);
                }
                break;
              case 5:
                var w = t.stateNode;
                if (i === null && t.flags & 4) {
                  i = w;
                  var S = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      S.autoFocus && i.focus();
                      break;
                    case "img":
                      S.src && (i.src = S.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (t.memoizedState === null) {
                  var M = t.alternate;
                  if (M !== null) {
                    var V = M.memoizedState;
                    if (V !== null) {
                      var F = V.dehydrated;
                      F !== null && bi(F);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(o(163));
            }
          ut || (t.flags & 512 && Nl(t));
        } catch (I) {
          Oe(t, t.return, I);
        }
      }
      if (t === e) {
        Y = null;
        break;
      }
      if (((i = t.sibling), i !== null)) {
        (i.return = t.return), (Y = i);
        break;
      }
      Y = t.return;
    }
  }
  function Yd(e) {
    for (; Y !== null; ) {
      var t = Y;
      if (t === e) {
        Y = null;
        break;
      }
      var i = t.sibling;
      if (i !== null) {
        (i.return = t.return), (Y = i);
        break;
      }
      Y = t.return;
    }
  }
  function Xd(e) {
    for (; Y !== null; ) {
      var t = Y;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var i = t.return;
            try {
              Es(4, t);
            } catch (S) {
              Oe(t, i, S);
            }
            break;
          case 1:
            var a = t.stateNode;
            if (typeof a.componentDidMount == "function") {
              var u = t.return;
              try {
                a.componentDidMount();
              } catch (S) {
                Oe(t, u, S);
              }
            }
            var d = t.return;
            try {
              Nl(t);
            } catch (S) {
              Oe(t, d, S);
            }
            break;
          case 5:
            var v = t.return;
            try {
              Nl(t);
            } catch (S) {
              Oe(t, v, S);
            }
        }
      } catch (S) {
        Oe(t, t.return, S);
      }
      if (t === e) {
        Y = null;
        break;
      }
      var w = t.sibling;
      if (w !== null) {
        (w.return = t.return), (Y = w);
        break;
      }
      Y = t.return;
    }
  }
  var Lv = Math.ceil,
    Cs = W.ReactCurrentDispatcher,
    _l = W.ReactCurrentOwner,
    It = W.ReactCurrentBatchConfig,
    ye = 0,
    Ze = null,
    We = null,
    rt = 0,
    Rt = 0,
    Jr = $n(0),
    Ye = 0,
    Zi = null,
    vr = 0,
    ks = 0,
    Dl = 0,
    Ji = null,
    yt = null,
    jl = 0,
    ei = 1 / 0,
    wn = null,
    Ps = !1,
    Ol = null,
    Xn = null,
    Rs = !1,
    Qn = null,
    As = 0,
    eo = 0,
    Il = null,
    bs = -1,
    Ns = 0;
  function ht() {
    return (ye & 6) !== 0 ? Be() : bs !== -1 ? bs : (bs = Be());
  }
  function qn(e) {
    return (e.mode & 1) === 0
      ? 1
      : (ye & 2) !== 0 && rt !== 0
      ? rt & -rt
      : pv.transition !== null
      ? (Ns === 0 && (Ns = zc()), Ns)
      : ((e = Te),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : Qc(e.type))),
        e);
  }
  function Yt(e, t, i, a) {
    if (50 < eo) throw ((eo = 0), (Il = null), Error(o(185)));
    Ci(e, i, a),
      ((ye & 2) === 0 || e !== Ze) &&
        (e === Ze && ((ye & 2) === 0 && (ks |= i), Ye === 4 && Zn(e, rt)),
        vt(e, a),
        i === 1 &&
          ye === 0 &&
          (t.mode & 1) === 0 &&
          ((ei = Be() + 500), is && Wn()));
  }
  function vt(e, t) {
    var i = e.callbackNode;
    py(e, t);
    var a = Fo(e, e === Ze ? rt : 0);
    if (a === 0)
      i !== null && Vc(i), (e.callbackNode = null), (e.callbackPriority = 0);
    else if (((t = a & -a), e.callbackPriority !== t)) {
      if ((i != null && Vc(i), t === 1))
        e.tag === 0 ? hv(qd.bind(null, e)) : Of(qd.bind(null, e)),
          uv(function () {
            (ye & 6) === 0 && Wn();
          }),
          (i = null);
      else {
        switch (Uc(a)) {
          case 1:
            i = ga;
            break;
          case 4:
            i = Fc;
            break;
          case 16:
            i = jo;
            break;
          case 536870912:
            i = Bc;
            break;
          default:
            i = jo;
        }
        i = oh(i, Qd.bind(null, e));
      }
      (e.callbackPriority = t), (e.callbackNode = i);
    }
  }
  function Qd(e, t) {
    if (((bs = -1), (Ns = 0), (ye & 6) !== 0)) throw Error(o(327));
    var i = e.callbackNode;
    if (ti() && e.callbackNode !== i) return null;
    var a = Fo(e, e === Ze ? rt : 0);
    if (a === 0) return null;
    if ((a & 30) !== 0 || (a & e.expiredLanes) !== 0 || t) t = Ls(e, a);
    else {
      t = a;
      var u = ye;
      ye |= 2;
      var d = Jd();
      (Ze !== e || rt !== t) && ((wn = null), (ei = Be() + 500), wr(e, t));
      do
        try {
          Dv();
          break;
        } catch (w) {
          Zd(e, w);
        }
      while (!0);
      tl(),
        (Cs.current = d),
        (ye = u),
        We !== null ? (t = 0) : ((Ze = null), (rt = 0), (t = Ye));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((u = ya(e)), u !== 0 && ((a = u), (t = Vl(e, u)))),
        t === 1)
      )
        throw ((i = Zi), wr(e, 0), Zn(e, a), vt(e, Be()), i);
      if (t === 6) Zn(e, a);
      else {
        if (
          ((u = e.current.alternate),
          (a & 30) === 0 &&
            !Mv(u) &&
            ((t = Ls(e, a)),
            t === 2 && ((d = ya(e)), d !== 0 && ((a = d), (t = Vl(e, d)))),
            t === 1))
        )
          throw ((i = Zi), wr(e, 0), Zn(e, a), vt(e, Be()), i);
        switch (((e.finishedWork = u), (e.finishedLanes = a), t)) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Sr(e, yt, wn);
            break;
          case 3:
            if (
              (Zn(e, a),
              (a & 130023424) === a && ((t = jl + 500 - Be()), 10 < t))
            ) {
              if (Fo(e, 0) !== 0) break;
              if (((u = e.suspendedLanes), (u & a) !== a)) {
                ht(), (e.pingedLanes |= e.suspendedLanes & u);
                break;
              }
              e.timeoutHandle = Ha(Sr.bind(null, e, yt, wn), t);
              break;
            }
            Sr(e, yt, wn);
            break;
          case 4:
            if ((Zn(e, a), (a & 4194240) === a)) break;
            for (t = e.eventTimes, u = -1; 0 < a; ) {
              var v = 31 - Ut(a);
              (d = 1 << v), (v = t[v]), v > u && (u = v), (a &= ~d);
            }
            if (
              ((a = u),
              (a = Be() - a),
              (a =
                (120 > a
                  ? 120
                  : 480 > a
                  ? 480
                  : 1080 > a
                  ? 1080
                  : 1920 > a
                  ? 1920
                  : 3e3 > a
                  ? 3e3
                  : 4320 > a
                  ? 4320
                  : 1960 * Lv(a / 1960)) - a),
              10 < a)
            ) {
              e.timeoutHandle = Ha(Sr.bind(null, e, yt, wn), a);
              break;
            }
            Sr(e, yt, wn);
            break;
          case 5:
            Sr(e, yt, wn);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return vt(e, Be()), e.callbackNode === i ? Qd.bind(null, e) : null;
  }
  function Vl(e, t) {
    var i = Ji;
    return (
      e.current.memoizedState.isDehydrated && (wr(e, t).flags |= 256),
      (e = Ls(e, t)),
      e !== 2 && ((t = yt), (yt = i), t !== null && Fl(t)),
      e
    );
  }
  function Fl(e) {
    yt === null ? (yt = e) : yt.push.apply(yt, e);
  }
  function Mv(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var i = t.updateQueue;
        if (i !== null && ((i = i.stores), i !== null))
          for (var a = 0; a < i.length; a++) {
            var u = i[a],
              d = u.getSnapshot;
            u = u.value;
            try {
              if (!$t(d(), u)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((i = t.child), t.subtreeFlags & 16384 && i !== null))
        (i.return = t), (t = i);
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    }
    return !0;
  }
  function Zn(e, t) {
    for (
      t &= ~Dl,
        t &= ~ks,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;

    ) {
      var i = 31 - Ut(t),
        a = 1 << i;
      (e[i] = -1), (t &= ~a);
    }
  }
  function qd(e) {
    if ((ye & 6) !== 0) throw Error(o(327));
    ti();
    var t = Fo(e, 0);
    if ((t & 1) === 0) return vt(e, Be()), null;
    var i = Ls(e, t);
    if (e.tag !== 0 && i === 2) {
      var a = ya(e);
      a !== 0 && ((t = a), (i = Vl(e, a)));
    }
    if (i === 1) throw ((i = Zi), wr(e, 0), Zn(e, t), vt(e, Be()), i);
    if (i === 6) throw Error(o(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      Sr(e, yt, wn),
      vt(e, Be()),
      null
    );
  }
  function Bl(e, t) {
    var i = ye;
    ye |= 1;
    try {
      return e(t);
    } finally {
      (ye = i), ye === 0 && ((ei = Be() + 500), is && Wn());
    }
  }
  function xr(e) {
    Qn !== null && Qn.tag === 0 && (ye & 6) === 0 && ti();
    var t = ye;
    ye |= 1;
    var i = It.transition,
      a = Te;
    try {
      if (((It.transition = null), (Te = 1), e)) return e();
    } finally {
      (Te = a), (It.transition = i), (ye = t), (ye & 6) === 0 && Wn();
    }
  }
  function zl() {
    (Rt = Jr.current), Pe(Jr);
  }
  function wr(e, t) {
    (e.finishedWork = null), (e.finishedLanes = 0);
    var i = e.timeoutHandle;
    if ((i !== -1 && ((e.timeoutHandle = -1), lv(i)), We !== null))
      for (i = We.return; i !== null; ) {
        var a = i;
        switch ((Qa(a), a.tag)) {
          case 1:
            (a = a.type.childContextTypes), a != null && ns();
            break;
          case 3:
            Qr(), Pe(pt), Pe(st), ul();
            break;
          case 5:
            al(a);
            break;
          case 4:
            Qr();
            break;
          case 13:
            Pe(Le);
            break;
          case 19:
            Pe(Le);
            break;
          case 10:
            nl(a.type._context);
            break;
          case 22:
          case 23:
            zl();
        }
        i = i.return;
      }
    if (
      ((Ze = e),
      (We = e = Jn(e.current, null)),
      (rt = Rt = t),
      (Ye = 0),
      (Zi = null),
      (Dl = ks = vr = 0),
      (yt = Ji = null),
      mr !== null)
    ) {
      for (t = 0; t < mr.length; t++)
        if (((i = mr[t]), (a = i.interleaved), a !== null)) {
          i.interleaved = null;
          var u = a.next,
            d = i.pending;
          if (d !== null) {
            var v = d.next;
            (d.next = u), (a.next = v);
          }
          i.pending = a;
        }
      mr = null;
    }
    return e;
  }
  function Zd(e, t) {
    do {
      var i = We;
      try {
        if ((tl(), (ps.current = vs), ms)) {
          for (var a = Me.memoizedState; a !== null; ) {
            var u = a.queue;
            u !== null && (u.pending = null), (a = a.next);
          }
          ms = !1;
        }
        if (
          ((yr = 0),
          (qe = Ge = Me = null),
          (Ki = !1),
          (Gi = 0),
          (_l.current = null),
          i === null || i.return === null)
        ) {
          (Ye = 1), (Zi = t), (We = null);
          break;
        }
        e: {
          var d = e,
            v = i.return,
            w = i,
            S = t;
          if (
            ((t = rt),
            (w.flags |= 32768),
            S !== null && typeof S == "object" && typeof S.then == "function")
          ) {
            var M = S,
              V = w,
              F = V.tag;
            if ((V.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var I = V.alternate;
              I
                ? ((V.updateQueue = I.updateQueue),
                  (V.memoizedState = I.memoizedState),
                  (V.lanes = I.lanes))
                : ((V.updateQueue = null), (V.memoizedState = null));
            }
            var G = Ed(v);
            if (G !== null) {
              (G.flags &= -257),
                Cd(G, v, w, d, t),
                G.mode & 1 && Td(d, M, t),
                (t = G),
                (S = M);
              var Q = t.updateQueue;
              if (Q === null) {
                var q = new Set();
                q.add(S), (t.updateQueue = q);
              } else Q.add(S);
              break e;
            } else {
              if ((t & 1) === 0) {
                Td(d, M, t), Ul();
                break e;
              }
              S = Error(o(426));
            }
          } else if (Ae && w.mode & 1) {
            var ze = Ed(v);
            if (ze !== null) {
              (ze.flags & 65536) === 0 && (ze.flags |= 256),
                Cd(ze, v, w, d, t),
                Ja(qr(S, w));
              break e;
            }
          }
          (d = S = qr(S, w)),
            Ye !== 4 && (Ye = 2),
            Ji === null ? (Ji = [d]) : Ji.push(d),
            (d = v);
          do {
            switch (d.tag) {
              case 3:
                (d.flags |= 65536), (t &= -t), (d.lanes |= t);
                var A = wd(d, S, t);
                Gf(d, A);
                break e;
              case 1:
                w = S;
                var E = d.type,
                  L = d.stateNode;
                if (
                  (d.flags & 128) === 0 &&
                  (typeof E.getDerivedStateFromError == "function" ||
                    (L !== null &&
                      typeof L.componentDidCatch == "function" &&
                      (Xn === null || !Xn.has(L))))
                ) {
                  (d.flags |= 65536), (t &= -t), (d.lanes |= t);
                  var z = Sd(d, w, t);
                  Gf(d, z);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        th(i);
      } catch (ee) {
        (t = ee), We === i && i !== null && (We = i = i.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Jd() {
    var e = Cs.current;
    return (Cs.current = vs), e === null ? vs : e;
  }
  function Ul() {
    (Ye === 0 || Ye === 3 || Ye === 2) && (Ye = 4),
      Ze === null ||
        ((vr & 268435455) === 0 && (ks & 268435455) === 0) ||
        Zn(Ze, rt);
  }
  function Ls(e, t) {
    var i = ye;
    ye |= 2;
    var a = Jd();
    (Ze !== e || rt !== t) && ((wn = null), wr(e, t));
    do
      try {
        _v();
        break;
      } catch (u) {
        Zd(e, u);
      }
    while (!0);
    if ((tl(), (ye = i), (Cs.current = a), We !== null)) throw Error(o(261));
    return (Ze = null), (rt = 0), Ye;
  }
  function _v() {
    for (; We !== null; ) eh(We);
  }
  function Dv() {
    for (; We !== null && !oy(); ) eh(We);
  }
  function eh(e) {
    var t = ih(e.alternate, e, Rt);
    (e.memoizedProps = e.pendingProps),
      t === null ? th(e) : (We = t),
      (_l.current = null);
  }
  function th(e) {
    var t = e;
    do {
      var i = t.alternate;
      if (((e = t.return), (t.flags & 32768) === 0)) {
        if (((i = Pv(i, t, Rt)), i !== null)) {
          We = i;
          return;
        }
      } else {
        if (((i = Rv(i, t)), i !== null)) {
          (i.flags &= 32767), (We = i);
          return;
        }
        if (e !== null)
          (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
        else {
          (Ye = 6), (We = null);
          return;
        }
      }
      if (((t = t.sibling), t !== null)) {
        We = t;
        return;
      }
      We = t = e;
    } while (t !== null);
    Ye === 0 && (Ye = 5);
  }
  function Sr(e, t, i) {
    var a = Te,
      u = It.transition;
    try {
      (It.transition = null), (Te = 1), jv(e, t, i, a);
    } finally {
      (It.transition = u), (Te = a);
    }
    return null;
  }
  function jv(e, t, i, a) {
    do ti();
    while (Qn !== null);
    if ((ye & 6) !== 0) throw Error(o(327));
    i = e.finishedWork;
    var u = e.finishedLanes;
    if (i === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), i === e.current))
      throw Error(o(177));
    (e.callbackNode = null), (e.callbackPriority = 0);
    var d = i.lanes | i.childLanes;
    if (
      (my(e, d),
      e === Ze && ((We = Ze = null), (rt = 0)),
      ((i.subtreeFlags & 2064) === 0 && (i.flags & 2064) === 0) ||
        Rs ||
        ((Rs = !0),
        oh(jo, function () {
          return ti(), null;
        })),
      (d = (i.flags & 15990) !== 0),
      (i.subtreeFlags & 15990) !== 0 || d)
    ) {
      (d = It.transition), (It.transition = null);
      var v = Te;
      Te = 1;
      var w = ye;
      (ye |= 4),
        (_l.current = null),
        bv(e, i),
        Wd(i, e),
        tv(Ua),
        (Uo = !!za),
        (Ua = za = null),
        (e.current = i),
        Nv(i),
        sy(),
        (ye = w),
        (Te = v),
        (It.transition = d);
    } else e.current = i;
    if (
      (Rs && ((Rs = !1), (Qn = e), (As = u)),
      (d = e.pendingLanes),
      d === 0 && (Xn = null),
      uy(i.stateNode),
      vt(e, Be()),
      t !== null)
    )
      for (a = e.onRecoverableError, i = 0; i < t.length; i++)
        (u = t[i]), a(u.value, { componentStack: u.stack, digest: u.digest });
    if (Ps) throw ((Ps = !1), (e = Ol), (Ol = null), e);
    return (
      (As & 1) !== 0 && e.tag !== 0 && ti(),
      (d = e.pendingLanes),
      (d & 1) !== 0 ? (e === Il ? eo++ : ((eo = 0), (Il = e))) : (eo = 0),
      Wn(),
      null
    );
  }
  function ti() {
    if (Qn !== null) {
      var e = Uc(As),
        t = It.transition,
        i = Te;
      try {
        if (((It.transition = null), (Te = 16 > e ? 16 : e), Qn === null))
          var a = !1;
        else {
          if (((e = Qn), (Qn = null), (As = 0), (ye & 6) !== 0))
            throw Error(o(331));
          var u = ye;
          for (ye |= 4, Y = e.current; Y !== null; ) {
            var d = Y,
              v = d.child;
            if ((Y.flags & 16) !== 0) {
              var w = d.deletions;
              if (w !== null) {
                for (var S = 0; S < w.length; S++) {
                  var M = w[S];
                  for (Y = M; Y !== null; ) {
                    var V = Y;
                    switch (V.tag) {
                      case 0:
                      case 11:
                      case 15:
                        qi(8, V, d);
                    }
                    var F = V.child;
                    if (F !== null) (F.return = V), (Y = F);
                    else
                      for (; Y !== null; ) {
                        V = Y;
                        var I = V.sibling,
                          G = V.return;
                        if ((Bd(V), V === M)) {
                          Y = null;
                          break;
                        }
                        if (I !== null) {
                          (I.return = G), (Y = I);
                          break;
                        }
                        Y = G;
                      }
                  }
                }
                var Q = d.alternate;
                if (Q !== null) {
                  var q = Q.child;
                  if (q !== null) {
                    Q.child = null;
                    do {
                      var ze = q.sibling;
                      (q.sibling = null), (q = ze);
                    } while (q !== null);
                  }
                }
                Y = d;
              }
            }
            if ((d.subtreeFlags & 2064) !== 0 && v !== null)
              (v.return = d), (Y = v);
            else
              e: for (; Y !== null; ) {
                if (((d = Y), (d.flags & 2048) !== 0))
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      qi(9, d, d.return);
                  }
                var A = d.sibling;
                if (A !== null) {
                  (A.return = d.return), (Y = A);
                  break e;
                }
                Y = d.return;
              }
          }
          var E = e.current;
          for (Y = E; Y !== null; ) {
            v = Y;
            var L = v.child;
            if ((v.subtreeFlags & 2064) !== 0 && L !== null)
              (L.return = v), (Y = L);
            else
              e: for (v = E; Y !== null; ) {
                if (((w = Y), (w.flags & 2048) !== 0))
                  try {
                    switch (w.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Es(9, w);
                    }
                  } catch (ee) {
                    Oe(w, w.return, ee);
                  }
                if (w === v) {
                  Y = null;
                  break e;
                }
                var z = w.sibling;
                if (z !== null) {
                  (z.return = w.return), (Y = z);
                  break e;
                }
                Y = w.return;
              }
          }
          if (
            ((ye = u),
            Wn(),
            qt && typeof qt.onPostCommitFiberRoot == "function")
          )
            try {
              qt.onPostCommitFiberRoot(Oo, e);
            } catch {}
          a = !0;
        }
        return a;
      } finally {
        (Te = i), (It.transition = t);
      }
    }
    return !1;
  }
  function nh(e, t, i) {
    (t = qr(i, t)),
      (t = wd(e, t, 1)),
      (e = Gn(e, t, 1)),
      (t = ht()),
      e !== null && (Ci(e, 1, t), vt(e, t));
  }
  function Oe(e, t, i) {
    if (e.tag === 3) nh(e, e, i);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          nh(t, e, i);
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (Xn === null || !Xn.has(a)))
          ) {
            (e = qr(i, e)),
              (e = Sd(t, e, 1)),
              (t = Gn(t, e, 1)),
              (e = ht()),
              t !== null && (Ci(t, 1, e), vt(t, e));
            break;
          }
        }
        t = t.return;
      }
  }
  function Ov(e, t, i) {
    var a = e.pingCache;
    a !== null && a.delete(t),
      (t = ht()),
      (e.pingedLanes |= e.suspendedLanes & i),
      Ze === e &&
        (rt & i) === i &&
        (Ye === 4 || (Ye === 3 && (rt & 130023424) === rt && 500 > Be() - jl)
          ? wr(e, 0)
          : (Dl |= i)),
      vt(e, t);
  }
  function rh(e, t) {
    t === 0 &&
      ((e.mode & 1) === 0
        ? (t = 1)
        : ((t = Vo), (Vo <<= 1), (Vo & 130023424) === 0 && (Vo = 4194304)));
    var i = ht();
    (e = yn(e, t)), e !== null && (Ci(e, t, i), vt(e, i));
  }
  function Iv(e) {
    var t = e.memoizedState,
      i = 0;
    t !== null && (i = t.retryLane), rh(e, i);
  }
  function Vv(e, t) {
    var i = 0;
    switch (e.tag) {
      case 13:
        var a = e.stateNode,
          u = e.memoizedState;
        u !== null && (i = u.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), rh(e, i);
  }
  var ih;
  ih = function (e, t, i) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || pt.current) gt = !0;
      else {
        if ((e.lanes & i) === 0 && (t.flags & 128) === 0)
          return (gt = !1), kv(e, t, i);
        gt = (e.flags & 131072) !== 0;
      }
    else (gt = !1), Ae && (t.flags & 1048576) !== 0 && If(t, ss, t.index);
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var a = t.type;
        Ss(e, t), (e = t.pendingProps);
        var u = $r(t, st.current);
        Xr(t, i), (u = dl(null, t, a, e, u, i));
        var d = hl();
        return (
          (t.flags |= 1),
          typeof u == "object" &&
          u !== null &&
          typeof u.render == "function" &&
          u.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              mt(a) ? ((d = !0), rs(t)) : (d = !1),
              (t.memoizedState =
                u.state !== null && u.state !== void 0 ? u.state : null),
              ol(t),
              (u.updater = xs),
              (t.stateNode = u),
              (u._reactInternals = t),
              xl(t, a, e, i),
              (t = El(null, t, a, !0, d, i)))
            : ((t.tag = 0), Ae && d && Xa(t), dt(null, t, u, i), (t = t.child)),
          t
        );
      case 16:
        a = t.elementType;
        e: {
          switch (
            (Ss(e, t),
            (e = t.pendingProps),
            (u = a._init),
            (a = u(a._payload)),
            (t.type = a),
            (u = t.tag = Bv(a)),
            (e = Wt(a, e)),
            u)
          ) {
            case 0:
              t = Tl(null, t, a, e, i);
              break e;
            case 1:
              t = Nd(null, t, a, e, i);
              break e;
            case 11:
              t = kd(null, t, a, e, i);
              break e;
            case 14:
              t = Pd(null, t, a, Wt(a.type, e), i);
              break e;
          }
          throw Error(o(306, a, ""));
        }
        return t;
      case 0:
        return (
          (a = t.type),
          (u = t.pendingProps),
          (u = t.elementType === a ? u : Wt(a, u)),
          Tl(e, t, a, u, i)
        );
      case 1:
        return (
          (a = t.type),
          (u = t.pendingProps),
          (u = t.elementType === a ? u : Wt(a, u)),
          Nd(e, t, a, u, i)
        );
      case 3:
        e: {
          if ((Ld(t), e === null)) throw Error(o(387));
          (a = t.pendingProps),
            (d = t.memoizedState),
            (u = d.element),
            Kf(e, t),
            ds(t, a, null, i);
          var v = t.memoizedState;
          if (((a = v.element), d.isDehydrated))
            if (
              ((d = {
                element: a,
                isDehydrated: !1,
                cache: v.cache,
                pendingSuspenseBoundaries: v.pendingSuspenseBoundaries,
                transitions: v.transitions,
              }),
              (t.updateQueue.baseState = d),
              (t.memoizedState = d),
              t.flags & 256)
            ) {
              (u = qr(Error(o(423)), t)), (t = Md(e, t, a, i, u));
              break e;
            } else if (a !== u) {
              (u = qr(Error(o(424)), t)), (t = Md(e, t, a, i, u));
              break e;
            } else
              for (
                Pt = Un(t.stateNode.containerInfo.firstChild),
                  kt = t,
                  Ae = !0,
                  Ht = null,
                  i = Hf(t, null, a, i),
                  t.child = i;
                i;

              )
                (i.flags = (i.flags & -3) | 4096), (i = i.sibling);
          else {
            if ((Kr(), a === u)) {
              t = xn(e, t, i);
              break e;
            }
            dt(e, t, a, i);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          Xf(t),
          e === null && Za(t),
          (a = t.type),
          (u = t.pendingProps),
          (d = e !== null ? e.memoizedProps : null),
          (v = u.children),
          $a(a, u) ? (v = null) : d !== null && $a(a, d) && (t.flags |= 32),
          bd(e, t),
          dt(e, t, v, i),
          t.child
        );
      case 6:
        return e === null && Za(t), null;
      case 13:
        return _d(e, t, i);
      case 4:
        return (
          sl(t, t.stateNode.containerInfo),
          (a = t.pendingProps),
          e === null ? (t.child = Gr(t, null, a, i)) : dt(e, t, a, i),
          t.child
        );
      case 11:
        return (
          (a = t.type),
          (u = t.pendingProps),
          (u = t.elementType === a ? u : Wt(a, u)),
          kd(e, t, a, u, i)
        );
      case 7:
        return dt(e, t, t.pendingProps, i), t.child;
      case 8:
        return dt(e, t, t.pendingProps.children, i), t.child;
      case 12:
        return dt(e, t, t.pendingProps.children, i), t.child;
      case 10:
        e: {
          if (
            ((a = t.type._context),
            (u = t.pendingProps),
            (d = t.memoizedProps),
            (v = u.value),
            Ce(us, a._currentValue),
            (a._currentValue = v),
            d !== null)
          )
            if ($t(d.value, v)) {
              if (d.children === u.children && !pt.current) {
                t = xn(e, t, i);
                break e;
              }
            } else
              for (d = t.child, d !== null && (d.return = t); d !== null; ) {
                var w = d.dependencies;
                if (w !== null) {
                  v = d.child;
                  for (var S = w.firstContext; S !== null; ) {
                    if (S.context === a) {
                      if (d.tag === 1) {
                        (S = vn(-1, i & -i)), (S.tag = 2);
                        var M = d.updateQueue;
                        if (M !== null) {
                          M = M.shared;
                          var V = M.pending;
                          V === null
                            ? (S.next = S)
                            : ((S.next = V.next), (V.next = S)),
                            (M.pending = S);
                        }
                      }
                      (d.lanes |= i),
                        (S = d.alternate),
                        S !== null && (S.lanes |= i),
                        rl(d.return, i, t),
                        (w.lanes |= i);
                      break;
                    }
                    S = S.next;
                  }
                } else if (d.tag === 10) v = d.type === t.type ? null : d.child;
                else if (d.tag === 18) {
                  if (((v = d.return), v === null)) throw Error(o(341));
                  (v.lanes |= i),
                    (w = v.alternate),
                    w !== null && (w.lanes |= i),
                    rl(v, i, t),
                    (v = d.sibling);
                } else v = d.child;
                if (v !== null) v.return = d;
                else
                  for (v = d; v !== null; ) {
                    if (v === t) {
                      v = null;
                      break;
                    }
                    if (((d = v.sibling), d !== null)) {
                      (d.return = v.return), (v = d);
                      break;
                    }
                    v = v.return;
                  }
                d = v;
              }
          dt(e, t, u.children, i), (t = t.child);
        }
        return t;
      case 9:
        return (
          (u = t.type),
          (a = t.pendingProps.children),
          Xr(t, i),
          (u = jt(u)),
          (a = a(u)),
          (t.flags |= 1),
          dt(e, t, a, i),
          t.child
        );
      case 14:
        return (
          (a = t.type),
          (u = Wt(a, t.pendingProps)),
          (u = Wt(a.type, u)),
          Pd(e, t, a, u, i)
        );
      case 15:
        return Rd(e, t, t.type, t.pendingProps, i);
      case 17:
        return (
          (a = t.type),
          (u = t.pendingProps),
          (u = t.elementType === a ? u : Wt(a, u)),
          Ss(e, t),
          (t.tag = 1),
          mt(a) ? ((e = !0), rs(t)) : (e = !1),
          Xr(t, i),
          vd(t, a, u),
          xl(t, a, u, i),
          El(null, t, a, !0, e, i)
        );
      case 19:
        return jd(e, t, i);
      case 22:
        return Ad(e, t, i);
    }
    throw Error(o(156, t.tag));
  };
  function oh(e, t) {
    return Ic(e, t);
  }
  function Fv(e, t, i, a) {
    (this.tag = e),
      (this.key = i),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function Vt(e, t, i, a) {
    return new Fv(e, t, i, a);
  }
  function $l(e) {
    return (e = e.prototype), !(!e || !e.isReactComponent);
  }
  function Bv(e) {
    if (typeof e == "function") return $l(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === Ve)) return 11;
      if (e === Ee) return 14;
    }
    return 2;
  }
  function Jn(e, t) {
    var i = e.alternate;
    return (
      i === null
        ? ((i = Vt(e.tag, t, e.key, e.mode)),
          (i.elementType = e.elementType),
          (i.type = e.type),
          (i.stateNode = e.stateNode),
          (i.alternate = e),
          (e.alternate = i))
        : ((i.pendingProps = t),
          (i.type = e.type),
          (i.flags = 0),
          (i.subtreeFlags = 0),
          (i.deletions = null)),
      (i.flags = e.flags & 14680064),
      (i.childLanes = e.childLanes),
      (i.lanes = e.lanes),
      (i.child = e.child),
      (i.memoizedProps = e.memoizedProps),
      (i.memoizedState = e.memoizedState),
      (i.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (i.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (i.sibling = e.sibling),
      (i.index = e.index),
      (i.ref = e.ref),
      i
    );
  }
  function Ms(e, t, i, a, u, d) {
    var v = 2;
    if (((a = e), typeof e == "function")) $l(e) && (v = 1);
    else if (typeof e == "string") v = 5;
    else
      e: switch (e) {
        case le:
          return Tr(i.children, u, d, t);
        case X:
          (v = 8), (u |= 8);
          break;
        case me:
          return (
            (e = Vt(12, i, t, u | 2)), (e.elementType = me), (e.lanes = d), e
          );
        case Se:
          return (e = Vt(13, i, t, u)), (e.elementType = Se), (e.lanes = d), e;
        case je:
          return (e = Vt(19, i, t, u)), (e.elementType = je), (e.lanes = d), e;
        case ne:
          return _s(i, u, d, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case xe:
                v = 10;
                break e;
              case $e:
                v = 9;
                break e;
              case Ve:
                v = 11;
                break e;
              case Ee:
                v = 14;
                break e;
              case he:
                (v = 16), (a = null);
                break e;
            }
          throw Error(o(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = Vt(v, i, t, u)), (t.elementType = e), (t.type = a), (t.lanes = d), t
    );
  }
  function Tr(e, t, i, a) {
    return (e = Vt(7, e, a, t)), (e.lanes = i), e;
  }
  function _s(e, t, i, a) {
    return (
      (e = Vt(22, e, a, t)),
      (e.elementType = ne),
      (e.lanes = i),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function Hl(e, t, i) {
    return (e = Vt(6, e, null, t)), (e.lanes = i), e;
  }
  function Wl(e, t, i) {
    return (
      (t = Vt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = i),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function zv(e, t, i, a, u) {
    (this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = va(0)),
      (this.expirationTimes = va(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = va(0)),
      (this.identifierPrefix = a),
      (this.onRecoverableError = u),
      (this.mutableSourceEagerHydrationData = null);
  }
  function Kl(e, t, i, a, u, d, v, w, S) {
    return (
      (e = new zv(e, t, i, w, S)),
      t === 1 ? ((t = 1), d === !0 && (t |= 8)) : (t = 0),
      (d = Vt(3, null, null, t)),
      (e.current = d),
      (d.stateNode = e),
      (d.memoizedState = {
        element: a,
        isDehydrated: i,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      ol(d),
      e
    );
  }
  function Uv(e, t, i) {
    var a =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: Z,
      key: a == null ? null : "" + a,
      children: e,
      containerInfo: t,
      implementation: i,
    };
  }
  function sh(e) {
    if (!e) return Hn;
    e = e._reactInternals;
    e: {
      if (cr(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (mt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(o(171));
    }
    if (e.tag === 1) {
      var i = e.type;
      if (mt(i)) return Df(e, i, t);
    }
    return t;
  }
  function ah(e, t, i, a, u, d, v, w, S) {
    return (
      (e = Kl(i, a, !0, e, u, d, v, w, S)),
      (e.context = sh(null)),
      (i = e.current),
      (a = ht()),
      (u = qn(i)),
      (d = vn(a, u)),
      (d.callback = t ?? null),
      Gn(i, d, u),
      (e.current.lanes = u),
      Ci(e, u, a),
      vt(e, a),
      e
    );
  }
  function Ds(e, t, i, a) {
    var u = t.current,
      d = ht(),
      v = qn(u);
    return (
      (i = sh(i)),
      t.context === null ? (t.context = i) : (t.pendingContext = i),
      (t = vn(d, v)),
      (t.payload = { element: e }),
      (a = a === void 0 ? null : a),
      a !== null && (t.callback = a),
      (e = Gn(u, t, v)),
      e !== null && (Yt(e, u, v, d), fs(e, u, v)),
      v
    );
  }
  function js(e) {
    return (
      (e = e.current), e.child ? (e.child.tag === 5, e.child.stateNode) : null
    );
  }
  function lh(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < t ? i : t;
    }
  }
  function Gl(e, t) {
    lh(e, t), (e = e.alternate) && lh(e, t);
  }
  function $v() {
    return null;
  }
  var uh =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function Yl(e) {
    this._internalRoot = e;
  }
  (Os.prototype.render = Yl.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(o(409));
      Ds(e, t, null, null);
    }),
    (Os.prototype.unmount = Yl.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          xr(function () {
            Ds(null, e, null, null);
          }),
            (t[hn] = null);
        }
      });
  function Os(e) {
    this._internalRoot = e;
  }
  Os.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = Wc();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < Fn.length && t !== 0 && t < Fn[i].priority; i++);
      Fn.splice(i, 0, e), i === 0 && Yc(e);
    }
  };
  function Xl(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function Is(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function ch() {}
  function Hv(e, t, i, a, u) {
    if (u) {
      if (typeof a == "function") {
        var d = a;
        a = function () {
          var M = js(v);
          d.call(M);
        };
      }
      var v = ah(t, a, e, 0, null, !1, !1, "", ch);
      return (
        (e._reactRootContainer = v),
        (e[hn] = v.current),
        Vi(e.nodeType === 8 ? e.parentNode : e),
        xr(),
        v
      );
    }
    for (; (u = e.lastChild); ) e.removeChild(u);
    if (typeof a == "function") {
      var w = a;
      a = function () {
        var M = js(S);
        w.call(M);
      };
    }
    var S = Kl(e, 0, !1, null, null, !1, !1, "", ch);
    return (
      (e._reactRootContainer = S),
      (e[hn] = S.current),
      Vi(e.nodeType === 8 ? e.parentNode : e),
      xr(function () {
        Ds(t, S, i, a);
      }),
      S
    );
  }
  function Vs(e, t, i, a, u) {
    var d = i._reactRootContainer;
    if (d) {
      var v = d;
      if (typeof u == "function") {
        var w = u;
        u = function () {
          var S = js(v);
          w.call(S);
        };
      }
      Ds(t, v, e, u);
    } else v = Hv(i, t, e, u, a);
    return js(v);
  }
  ($c = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var i = Ei(t.pendingLanes);
          i !== 0 &&
            (xa(t, i | 1),
            vt(t, Be()),
            (ye & 6) === 0 && ((ei = Be() + 500), Wn()));
        }
        break;
      case 13:
        xr(function () {
          var a = yn(e, 1);
          if (a !== null) {
            var u = ht();
            Yt(a, e, 1, u);
          }
        }),
          Gl(e, 1);
    }
  }),
    (wa = function (e) {
      if (e.tag === 13) {
        var t = yn(e, 134217728);
        if (t !== null) {
          var i = ht();
          Yt(t, e, 134217728, i);
        }
        Gl(e, 134217728);
      }
    }),
    (Hc = function (e) {
      if (e.tag === 13) {
        var t = qn(e),
          i = yn(e, t);
        if (i !== null) {
          var a = ht();
          Yt(i, e, t, a);
        }
        Gl(e, t);
      }
    }),
    (Wc = function () {
      return Te;
    }),
    (Kc = function (e, t) {
      var i = Te;
      try {
        return (Te = e), t();
      } finally {
        Te = i;
      }
    }),
    (wi = function (e, t, i) {
      switch (t) {
        case "input":
          if ((cn(e, i), (t = i.name), i.type === "radio" && t != null)) {
            for (i = e; i.parentNode; ) i = i.parentNode;
            for (
              i = i.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
              ),
                t = 0;
              t < i.length;
              t++
            ) {
              var a = i[t];
              if (a !== e && a.form === e.form) {
                var u = ts(a);
                if (!u) throw Error(o(90));
                un(a), cn(a, u);
              }
            }
          }
          break;
        case "textarea":
          No(e, i);
          break;
        case "select":
          (t = i.value), t != null && bn(e, !!i.multiple, t, !1);
      }
    }),
    (Ke = Bl),
    (ot = xr);
  var Wv = { usingClientEntryPoint: !1, Events: [zi, zr, ts, fe, Fe, Bl] },
    to = {
      findFiberByHostInstance: fr,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    Kv = {
      bundleType: to.bundleType,
      version: to.version,
      rendererPackageName: to.rendererPackageName,
      rendererConfig: to.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: W.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return (e = jc(e)), e === null ? null : e.stateNode;
      },
      findFiberByHostInstance: to.findFiberByHostInstance || $v,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Fs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Fs.isDisabled && Fs.supportsFiber)
      try {
        (Oo = Fs.inject(Kv)), (qt = Fs);
      } catch {}
  }
  return (
    (xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Wv),
    (xt.createPortal = function (e, t) {
      var i =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Xl(t)) throw Error(o(200));
      return Uv(e, t, null, i);
    }),
    (xt.createRoot = function (e, t) {
      if (!Xl(e)) throw Error(o(299));
      var i = !1,
        a = "",
        u = uh;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (i = !0),
          t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (u = t.onRecoverableError)),
        (t = Kl(e, 1, !1, null, null, i, !1, a, u)),
        (e[hn] = t.current),
        Vi(e.nodeType === 8 ? e.parentNode : e),
        new Yl(t)
      );
    }),
    (xt.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(o(188))
          : ((e = Object.keys(e).join(",")), Error(o(268, e)));
      return (e = jc(t)), (e = e === null ? null : e.stateNode), e;
    }),
    (xt.flushSync = function (e) {
      return xr(e);
    }),
    (xt.hydrate = function (e, t, i) {
      if (!Is(t)) throw Error(o(200));
      return Vs(null, e, t, !0, i);
    }),
    (xt.hydrateRoot = function (e, t, i) {
      if (!Xl(e)) throw Error(o(405));
      var a = (i != null && i.hydratedSources) || null,
        u = !1,
        d = "",
        v = uh;
      if (
        (i != null &&
          (i.unstable_strictMode === !0 && (u = !0),
          i.identifierPrefix !== void 0 && (d = i.identifierPrefix),
          i.onRecoverableError !== void 0 && (v = i.onRecoverableError)),
        (t = ah(t, null, e, 1, i ?? null, u, !1, d, v)),
        (e[hn] = t.current),
        Vi(e),
        a)
      )
        for (e = 0; e < a.length; e++)
          (i = a[e]),
            (u = i._getVersion),
            (u = u(i._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [i, u])
              : t.mutableSourceEagerHydrationData.push(i, u);
      return new Os(t);
    }),
    (xt.render = function (e, t, i) {
      if (!Is(t)) throw Error(o(200));
      return Vs(null, e, t, !1, i);
    }),
    (xt.unmountComponentAtNode = function (e) {
      if (!Is(e)) throw Error(o(40));
      return e._reactRootContainer
        ? (xr(function () {
            Vs(null, null, e, !1, function () {
              (e._reactRootContainer = null), (e[hn] = null);
            });
          }),
          !0)
        : !1;
    }),
    (xt.unstable_batchedUpdates = Bl),
    (xt.unstable_renderSubtreeIntoContainer = function (e, t, i, a) {
      if (!Is(i)) throw Error(o(200));
      if (e == null || e._reactInternals === void 0) throw Error(o(38));
      return Vs(e, t, i, !1, a);
    }),
    (xt.version = "18.3.1-next-f1338f8080-20240426"),
    xt
  );
}
var vh;
function tm() {
  if (vh) return Zl.exports;
  vh = 1;
  function n() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return n(), (Zl.exports = Jv()), Zl.exports;
}
var xh;
function e0() {
  if (xh) return Bs;
  xh = 1;
  var n = tm();
  return (Bs.createRoot = n.createRoot), (Bs.hydrateRoot = n.hydrateRoot), Bs;
}
var t0 = e0();
const n0 = br(t0);
var wh = "popstate";
function Sh(n) {
  return (
    typeof n == "object" &&
    n != null &&
    "pathname" in n &&
    "search" in n &&
    "hash" in n &&
    "state" in n &&
    "key" in n
  );
}
function r0(n = {}) {
  function r(s, l) {
    let c = l.state?.masked,
      { pathname: f, search: h, hash: p } = c || s.location;
    return Cu(
      "",
      { pathname: f, search: h, hash: p },
      (l.state && l.state.usr) || null,
      (l.state && l.state.key) || "default",
      c
        ? {
            pathname: s.location.pathname,
            search: s.location.search,
            hash: s.location.hash,
          }
        : void 0
    );
  }
  function o(s, l) {
    return typeof l == "string" ? l : mo(l);
  }
  return o0(r, o, null, n);
}
function De(n, r) {
  if (n === !1 || n === null || typeof n > "u") throw new Error(r);
}
function an(n, r) {
  if (!n) {
    typeof console < "u" && console.warn(r);
    try {
      throw new Error(r);
    } catch {}
  }
}
function i0() {
  return Math.random().toString(36).substring(2, 10);
}
function Th(n, r) {
  return {
    usr: n.state,
    key: n.key,
    idx: r,
    masked: n.unstable_mask
      ? { pathname: n.pathname, search: n.search, hash: n.hash }
      : void 0,
  };
}
function Cu(n, r, o = null, s, l) {
  return {
    pathname: typeof n == "string" ? n : n.pathname,
    search: "",
    hash: "",
    ...(typeof r == "string" ? di(r) : r),
    state: o,
    key: (r && r.key) || s || i0(),
    unstable_mask: l,
  };
}
function mo({ pathname: n = "/", search: r = "", hash: o = "" }) {
  return (
    r && r !== "?" && (n += r.charAt(0) === "?" ? r : "?" + r),
    o && o !== "#" && (n += o.charAt(0) === "#" ? o : "#" + o),
    n
  );
}
function di(n) {
  let r = {};
  if (n) {
    let o = n.indexOf("#");
    o >= 0 && ((r.hash = n.substring(o)), (n = n.substring(0, o)));
    let s = n.indexOf("?");
    s >= 0 && ((r.search = n.substring(s)), (n = n.substring(0, s))),
      n && (r.pathname = n);
  }
  return r;
}
function o0(n, r, o, s = {}) {
  let { window: l = document.defaultView, v5Compat: c = !1 } = s,
    f = l.history,
    h = "POP",
    p = null,
    g = y();
  g == null && ((g = 0), f.replaceState({ ...f.state, idx: g }, ""));
  function y() {
    return (f.state || { idx: null }).idx;
  }
  function m() {
    h = "POP";
    let C = y(),
      N = C == null ? null : C - g;
    (g = C), p && p({ action: h, location: P.location, delta: N });
  }
  function x(C, N) {
    h = "PUSH";
    let D = Sh(C) ? C : Cu(P.location, C, N);
    g = y() + 1;
    let j = Th(D, g),
      W = P.createHref(D.unstable_mask || D);
    try {
      f.pushState(j, "", W);
    } catch ($) {
      if ($ instanceof DOMException && $.name === "DataCloneError") throw $;
      l.location.assign(W);
    }
    c && p && p({ action: h, location: P.location, delta: 1 });
  }
  function T(C, N) {
    h = "REPLACE";
    let D = Sh(C) ? C : Cu(P.location, C, N);
    g = y();
    let j = Th(D, g),
      W = P.createHref(D.unstable_mask || D);
    f.replaceState(j, "", W),
      c && p && p({ action: h, location: P.location, delta: 0 });
  }
  function R(C) {
    return s0(C);
  }
  let P = {
    get action() {
      return h;
    },
    get location() {
      return n(l, f);
    },
    listen(C) {
      if (p) throw new Error("A history only accepts one active listener");
      return (
        l.addEventListener(wh, m),
        (p = C),
        () => {
          l.removeEventListener(wh, m), (p = null);
        }
      );
    },
    createHref(C) {
      return r(l, C);
    },
    createURL: R,
    encodeLocation(C) {
      let N = R(C);
      return { pathname: N.pathname, search: N.search, hash: N.hash };
    },
    push: x,
    replace: T,
    go(C) {
      return f.go(C);
    },
  };
  return P;
}
function s0(n, r = !1) {
  let o = "http://localhost";
  typeof window < "u" &&
    (o =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    De(o, "No window.location.(origin|href) available to create URL");
  let s = typeof n == "string" ? n : mo(n);
  return (
    (s = s.replace(/ $/, "%20")),
    !r && s.startsWith("//") && (s = o + s),
    new URL(s, o)
  );
}
function nm(n, r, o = "/") {
  return a0(n, r, o, !1);
}
function a0(n, r, o, s) {
  let l = typeof r == "string" ? di(r) : r,
    c = kn(l.pathname || "/", o);
  if (c == null) return null;
  let f = rm(n);
  l0(f);
  let h = null;
  for (let p = 0; h == null && p < f.length; ++p) {
    let g = x0(c);
    h = y0(f[p], g, s);
  }
  return h;
}
function rm(n, r = [], o = [], s = "", l = !1) {
  let c = (f, h, p = l, g) => {
    let y = {
      relativePath: g === void 0 ? f.path || "" : g,
      caseSensitive: f.caseSensitive === !0,
      childrenIndex: h,
      route: f,
    };
    if (y.relativePath.startsWith("/")) {
      if (!y.relativePath.startsWith(s) && p) return;
      De(
        y.relativePath.startsWith(s),
        `Absolute route path "${y.relativePath}" nested under path "${s}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ),
        (y.relativePath = y.relativePath.slice(s.length));
    }
    let m = rn([s, y.relativePath]),
      x = o.concat(y);
    f.children &&
      f.children.length > 0 &&
      (De(
        f.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${m}".`
      ),
      rm(f.children, r, x, m, p)),
      !(f.path == null && !f.index) &&
        r.push({ path: m, score: m0(m, f.index), routesMeta: x });
  };
  return (
    n.forEach((f, h) => {
      if (f.path === "" || !f.path?.includes("?")) c(f, h);
      else for (let p of im(f.path)) c(f, h, !0, p);
    }),
    r
  );
}
function im(n) {
  let r = n.split("/");
  if (r.length === 0) return [];
  let [o, ...s] = r,
    l = o.endsWith("?"),
    c = o.replace(/\?$/, "");
  if (s.length === 0) return l ? [c, ""] : [c];
  let f = im(s.join("/")),
    h = [];
  return (
    h.push(...f.map((p) => (p === "" ? c : [c, p].join("/")))),
    l && h.push(...f),
    h.map((p) => (n.startsWith("/") && p === "" ? "/" : p))
  );
}
function l0(n) {
  n.sort((r, o) =>
    r.score !== o.score
      ? o.score - r.score
      : g0(
          r.routesMeta.map((s) => s.childrenIndex),
          o.routesMeta.map((s) => s.childrenIndex)
        )
  );
}
var u0 = /^:[\w-]+$/,
  c0 = 3,
  f0 = 2,
  d0 = 1,
  h0 = 10,
  p0 = -2,
  Eh = (n) => n === "*";
function m0(n, r) {
  let o = n.split("/"),
    s = o.length;
  return (
    o.some(Eh) && (s += p0),
    r && (s += f0),
    o
      .filter((l) => !Eh(l))
      .reduce((l, c) => l + (u0.test(c) ? c0 : c === "" ? d0 : h0), s)
  );
}
function g0(n, r) {
  return n.length === r.length && n.slice(0, -1).every((s, l) => s === r[l])
    ? n[n.length - 1] - r[r.length - 1]
    : 0;
}
function y0(n, r, o = !1) {
  let { routesMeta: s } = n,
    l = {},
    c = "/",
    f = [];
  for (let h = 0; h < s.length; ++h) {
    let p = s[h],
      g = h === s.length - 1,
      y = c === "/" ? r : r.slice(c.length) || "/",
      m = qs(
        { path: p.relativePath, caseSensitive: p.caseSensitive, end: g },
        y
      ),
      x = p.route;
    if (
      (!m &&
        g &&
        o &&
        !s[s.length - 1].route.index &&
        (m = qs(
          { path: p.relativePath, caseSensitive: p.caseSensitive, end: !1 },
          y
        )),
      !m)
    )
      return null;
    Object.assign(l, m.params),
      f.push({
        params: l,
        pathname: rn([c, m.pathname]),
        pathnameBase: E0(rn([c, m.pathnameBase])),
        route: x,
      }),
      m.pathnameBase !== "/" && (c = rn([c, m.pathnameBase]));
  }
  return f;
}
function qs(n, r) {
  typeof n == "string" && (n = { path: n, caseSensitive: !1, end: !0 });
  let [o, s] = v0(n.path, n.caseSensitive, n.end),
    l = r.match(o);
  if (!l) return null;
  let c = l[0],
    f = c.replace(/(.)\/+$/, "$1"),
    h = l.slice(1);
  return {
    params: s.reduce((g, { paramName: y, isOptional: m }, x) => {
      if (y === "*") {
        let R = h[x] || "";
        f = c.slice(0, c.length - R.length).replace(/(.)\/+$/, "$1");
      }
      const T = h[x];
      return (
        m && !T ? (g[y] = void 0) : (g[y] = (T || "").replace(/%2F/g, "/")), g
      );
    }, {}),
    pathname: c,
    pathnameBase: f,
    pattern: n,
  };
}
function v0(n, r = !1, o = !0) {
  an(
    n === "*" || !n.endsWith("*") || n.endsWith("/*"),
    `Route path "${n}" will be treated as if it were "${n.replace(
      /\*$/,
      "/*"
    )}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${n.replace(
      /\*$/,
      "/*"
    )}".`
  );
  let s = [],
    l =
      "^" +
      n
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(/\/:([\w-]+)(\?)?/g, (f, h, p, g, y) => {
          if ((s.push({ paramName: h, isOptional: p != null }), p)) {
            let m = y.charAt(g + f.length);
            return m && m !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
          }
          return "/([^\\/]+)";
        })
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    n.endsWith("*")
      ? (s.push({ paramName: "*" }),
        (l += n === "*" || n === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : o
      ? (l += "\\/*$")
      : n !== "" && n !== "/" && (l += "(?:(?=\\/|$))"),
    [new RegExp(l, r ? void 0 : "i"), s]
  );
}
function x0(n) {
  try {
    return n
      .split("/")
      .map((r) => decodeURIComponent(r).replace(/\//g, "%2F"))
      .join("/");
  } catch (r) {
    return (
      an(
        !1,
        `The URL path "${n}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`
      ),
      n
    );
  }
}
function kn(n, r) {
  if (r === "/") return n;
  if (!n.toLowerCase().startsWith(r.toLowerCase())) return null;
  let o = r.endsWith("/") ? r.length - 1 : r.length,
    s = n.charAt(o);
  return s && s !== "/" ? null : n.slice(o) || "/";
}
var w0 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function S0(n, r = "/") {
  let {
      pathname: o,
      search: s = "",
      hash: l = "",
    } = typeof n == "string" ? di(n) : n,
    c;
  return (
    o
      ? ((o = o.replace(/\/\/+/g, "/")),
        o.startsWith("/") ? (c = Ch(o.substring(1), "/")) : (c = Ch(o, r)))
      : (c = r),
    { pathname: c, search: C0(s), hash: k0(l) }
  );
}
function Ch(n, r) {
  let o = r.replace(/\/+$/, "").split("/");
  return (
    n.split("/").forEach((l) => {
      l === ".." ? o.length > 1 && o.pop() : l !== "." && o.push(l);
    }),
    o.length > 1 ? o.join("/") : "/"
  );
}
function tu(n, r, o, s) {
  return `Cannot include a '${n}' character in a manually specified \`to.${r}\` field [${JSON.stringify(
    s
  )}].  Please separate it out to the \`to.${o}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function T0(n) {
  return n.filter(
    (r, o) => o === 0 || (r.route.path && r.route.path.length > 0)
  );
}
function om(n) {
  let r = T0(n);
  return r.map((o, s) => (s === r.length - 1 ? o.pathname : o.pathnameBase));
}
function Xu(n, r, o, s = !1) {
  let l;
  typeof n == "string"
    ? (l = di(n))
    : ((l = { ...n }),
      De(
        !l.pathname || !l.pathname.includes("?"),
        tu("?", "pathname", "search", l)
      ),
      De(
        !l.pathname || !l.pathname.includes("#"),
        tu("#", "pathname", "hash", l)
      ),
      De(!l.search || !l.search.includes("#"), tu("#", "search", "hash", l)));
  let c = n === "" || l.pathname === "",
    f = c ? "/" : l.pathname,
    h;
  if (f == null) h = o;
  else {
    let m = r.length - 1;
    if (!s && f.startsWith("..")) {
      let x = f.split("/");
      for (; x[0] === ".."; ) x.shift(), (m -= 1);
      l.pathname = x.join("/");
    }
    h = m >= 0 ? r[m] : "/";
  }
  let p = S0(l, h),
    g = f && f !== "/" && f.endsWith("/"),
    y = (c || f === ".") && o.endsWith("/");
  return !p.pathname.endsWith("/") && (g || y) && (p.pathname += "/"), p;
}
var rn = (n) => n.join("/").replace(/\/\/+/g, "/"),
  E0 = (n) => n.replace(/\/+$/, "").replace(/^\/*/, "/"),
  C0 = (n) => (!n || n === "?" ? "" : n.startsWith("?") ? n : "?" + n),
  k0 = (n) => (!n || n === "#" ? "" : n.startsWith("#") ? n : "#" + n),
  P0 = class {
    constructor(n, r, o, s = !1) {
      (this.status = n),
        (this.statusText = r || ""),
        (this.internal = s),
        o instanceof Error
          ? ((this.data = o.toString()), (this.error = o))
          : (this.data = o);
    }
  };
function R0(n) {
  return (
    n != null &&
    typeof n.status == "number" &&
    typeof n.statusText == "string" &&
    typeof n.internal == "boolean" &&
    "data" in n
  );
}
function A0(n) {
  return (
    n
      .map((r) => r.route.path)
      .filter(Boolean)
      .join("/")
      .replace(/\/\/*/g, "/") || "/"
  );
}
var sm =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
function am(n, r) {
  let o = n;
  if (typeof o != "string" || !w0.test(o))
    return { absoluteURL: void 0, isExternal: !1, to: o };
  let s = o,
    l = !1;
  if (sm)
    try {
      let c = new URL(window.location.href),
        f = o.startsWith("//") ? new URL(c.protocol + o) : new URL(o),
        h = kn(f.pathname, r);
      f.origin === c.origin && h != null
        ? (o = h + f.search + f.hash)
        : (l = !0);
    } catch {
      an(
        !1,
        `<Link to="${o}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return { absoluteURL: s, isExternal: l, to: o };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var lm = ["POST", "PUT", "PATCH", "DELETE"];
new Set(lm);
var b0 = ["GET", ...lm];
new Set(b0);
var hi = b.createContext(null);
hi.displayName = "DataRouter";
var aa = b.createContext(null);
aa.displayName = "DataRouterState";
var N0 = b.createContext(!1),
  um = b.createContext({ isTransitioning: !1 });
um.displayName = "ViewTransition";
var L0 = b.createContext(new Map());
L0.displayName = "Fetchers";
var M0 = b.createContext(null);
M0.displayName = "Await";
var zt = b.createContext(null);
zt.displayName = "Navigation";
var To = b.createContext(null);
To.displayName = "Location";
var Rn = b.createContext({ outlet: null, matches: [], isDataRoute: !1 });
Rn.displayName = "Route";
var Qu = b.createContext(null);
Qu.displayName = "RouteError";
var cm = "REACT_ROUTER_ERROR",
  _0 = "REDIRECT",
  D0 = "ROUTE_ERROR_RESPONSE";
function j0(n) {
  if (n.startsWith(`${cm}:${_0}:{`))
    try {
      let r = JSON.parse(n.slice(28));
      if (
        typeof r == "object" &&
        r &&
        typeof r.status == "number" &&
        typeof r.statusText == "string" &&
        typeof r.location == "string" &&
        typeof r.reloadDocument == "boolean" &&
        typeof r.replace == "boolean"
      )
        return r;
    } catch {}
}
function O0(n) {
  if (n.startsWith(`${cm}:${D0}:{`))
    try {
      let r = JSON.parse(n.slice(40));
      if (
        typeof r == "object" &&
        r &&
        typeof r.status == "number" &&
        typeof r.statusText == "string"
      )
        return new P0(r.status, r.statusText, r.data);
    } catch {}
}
function I0(n, { relative: r } = {}) {
  De(
    Eo(),
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: o, navigator: s } = b.useContext(zt),
    { hash: l, pathname: c, search: f } = Co(n, { relative: r }),
    h = c;
  return (
    o !== "/" && (h = c === "/" ? o : rn([o, c])),
    s.createHref({ pathname: h, search: f, hash: l })
  );
}
function Eo() {
  return b.useContext(To) != null;
}
function An() {
  return (
    De(
      Eo(),
      "useLocation() may be used only in the context of a <Router> component."
    ),
    b.useContext(To).location
  );
}
var fm =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function dm(n) {
  b.useContext(zt).static || b.useLayoutEffect(n);
}
function V0() {
  let { isDataRoute: n } = b.useContext(Rn);
  return n ? q0() : F0();
}
function F0() {
  De(
    Eo(),
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let n = b.useContext(hi),
    { basename: r, navigator: o } = b.useContext(zt),
    { matches: s } = b.useContext(Rn),
    { pathname: l } = An(),
    c = JSON.stringify(om(s)),
    f = b.useRef(!1);
  return (
    dm(() => {
      f.current = !0;
    }),
    b.useCallback(
      (p, g = {}) => {
        if ((an(f.current, fm), !f.current)) return;
        if (typeof p == "number") {
          o.go(p);
          return;
        }
        let y = Xu(p, JSON.parse(c), l, g.relative === "path");
        n == null &&
          r !== "/" &&
          (y.pathname = y.pathname === "/" ? r : rn([r, y.pathname])),
          (g.replace ? o.replace : o.push)(y, g.state, g);
      },
      [r, o, c, l, n]
    )
  );
}
b.createContext(null);
function Co(n, { relative: r } = {}) {
  let { matches: o } = b.useContext(Rn),
    { pathname: s } = An(),
    l = JSON.stringify(om(o));
  return b.useMemo(() => Xu(n, JSON.parse(l), s, r === "path"), [n, l, s, r]);
}
function B0(n, r) {
  return hm(n, r);
}
function hm(n, r, o) {
  De(
    Eo(),
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: s } = b.useContext(zt),
    { matches: l } = b.useContext(Rn),
    c = l[l.length - 1],
    f = c ? c.params : {},
    h = c ? c.pathname : "/",
    p = c ? c.pathnameBase : "/",
    g = c && c.route;
  {
    let C = (g && g.path) || "";
    mm(
      h,
      !g || C.endsWith("*") || C.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${C}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${C}"> to <Route path="${
        C === "/" ? "*" : `${C}/*`
      }">.`
    );
  }
  let y = An(),
    m;
  if (r) {
    let C = typeof r == "string" ? di(r) : r;
    De(
      p === "/" || C.pathname?.startsWith(p),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${C.pathname}" was given in the \`location\` prop.`
    ),
      (m = C);
  } else m = y;
  let x = m.pathname || "/",
    T = x;
  if (p !== "/") {
    let C = p.replace(/^\//, "").split("/");
    T = "/" + x.replace(/^\//, "").split("/").slice(C.length).join("/");
  }
  let R = nm(n, { pathname: T });
  an(
    g || R != null,
    `No routes matched location "${m.pathname}${m.search}${m.hash}" `
  ),
    an(
      R == null ||
        R[R.length - 1].route.element !== void 0 ||
        R[R.length - 1].route.Component !== void 0 ||
        R[R.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${m.pathname}${m.search}${m.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
    );
  let P = W0(
    R &&
      R.map((C) =>
        Object.assign({}, C, {
          params: Object.assign({}, f, C.params),
          pathname: rn([
            p,
            s.encodeLocation
              ? s.encodeLocation(
                  C.pathname
                    .replace(/%/g, "%25")
                    .replace(/\?/g, "%3F")
                    .replace(/#/g, "%23")
                ).pathname
              : C.pathname,
          ]),
          pathnameBase:
            C.pathnameBase === "/"
              ? p
              : rn([
                  p,
                  s.encodeLocation
                    ? s.encodeLocation(
                        C.pathnameBase
                          .replace(/%/g, "%25")
                          .replace(/\?/g, "%3F")
                          .replace(/#/g, "%23")
                      ).pathname
                    : C.pathnameBase,
                ]),
        })
      ),
    l,
    o
  );
  return r && P
    ? b.createElement(
        To.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              unstable_mask: void 0,
              ...m,
            },
            navigationType: "POP",
          },
        },
        P
      )
    : P;
}
function z0() {
  let n = Q0(),
    r = R0(n)
      ? `${n.status} ${n.statusText}`
      : n instanceof Error
      ? n.message
      : JSON.stringify(n),
    o = n instanceof Error ? n.stack : null,
    s = "rgba(200,200,200, 0.5)",
    l = { padding: "0.5rem", backgroundColor: s },
    c = { padding: "2px 4px", backgroundColor: s },
    f = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", n),
    (f = b.createElement(
      b.Fragment,
      null,
      b.createElement("p", null, "💿 Hey developer 👋"),
      b.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        b.createElement("code", { style: c }, "ErrorBoundary"),
        " or",
        " ",
        b.createElement("code", { style: c }, "errorElement"),
        " prop on your route."
      )
    )),
    b.createElement(
      b.Fragment,
      null,
      b.createElement("h2", null, "Unexpected Application Error!"),
      b.createElement("h3", { style: { fontStyle: "italic" } }, r),
      o ? b.createElement("pre", { style: l }, o) : null,
      f
    )
  );
}
var U0 = b.createElement(z0, null),
  pm = class extends b.Component {
    constructor(n) {
      super(n),
        (this.state = {
          location: n.location,
          revalidation: n.revalidation,
          error: n.error,
        });
    }
    static getDerivedStateFromError(n) {
      return { error: n };
    }
    static getDerivedStateFromProps(n, r) {
      return r.location !== n.location ||
        (r.revalidation !== "idle" && n.revalidation === "idle")
        ? { error: n.error, location: n.location, revalidation: n.revalidation }
        : {
            error: n.error !== void 0 ? n.error : r.error,
            location: r.location,
            revalidation: n.revalidation || r.revalidation,
          };
    }
    componentDidCatch(n, r) {
      this.props.onError
        ? this.props.onError(n, r)
        : console.error(
            "React Router caught the following error during render",
            n
          );
    }
    render() {
      let n = this.state.error;
      if (
        this.context &&
        typeof n == "object" &&
        n &&
        "digest" in n &&
        typeof n.digest == "string"
      ) {
        const o = O0(n.digest);
        o && (n = o);
      }
      let r =
        n !== void 0
          ? b.createElement(
              Rn.Provider,
              { value: this.props.routeContext },
              b.createElement(Qu.Provider, {
                value: n,
                children: this.props.component,
              })
            )
          : this.props.children;
      return this.context ? b.createElement($0, { error: n }, r) : r;
    }
  };
pm.contextType = N0;
var nu = new WeakMap();
function $0({ children: n, error: r }) {
  let { basename: o } = b.useContext(zt);
  if (
    typeof r == "object" &&
    r &&
    "digest" in r &&
    typeof r.digest == "string"
  ) {
    let s = j0(r.digest);
    if (s) {
      let l = nu.get(r);
      if (l) throw l;
      let c = am(s.location, o);
      if (sm && !nu.get(r))
        if (c.isExternal || s.reloadDocument)
          window.location.href = c.absoluteURL || c.to;
        else {
          const f = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(c.to, {
              replace: s.replace,
            })
          );
          throw (nu.set(r, f), f);
        }
      return b.createElement("meta", {
        httpEquiv: "refresh",
        content: `0;url=${c.absoluteURL || c.to}`,
      });
    }
  }
  return n;
}
function H0({ routeContext: n, match: r, children: o }) {
  let s = b.useContext(hi);
  return (
    s &&
      s.static &&
      s.staticContext &&
      (r.route.errorElement || r.route.ErrorBoundary) &&
      (s.staticContext._deepestRenderedBoundaryId = r.route.id),
    b.createElement(Rn.Provider, { value: n }, o)
  );
}
function W0(n, r = [], o) {
  let s = o?.state;
  if (n == null) {
    if (!s) return null;
    if (s.errors) n = s.matches;
    else if (r.length === 0 && !s.initialized && s.matches.length > 0)
      n = s.matches;
    else return null;
  }
  let l = n,
    c = s?.errors;
  if (c != null) {
    let y = l.findIndex((m) => m.route.id && c?.[m.route.id] !== void 0);
    De(
      y >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        c
      ).join(",")}`
    ),
      (l = l.slice(0, Math.min(l.length, y + 1)));
  }
  let f = !1,
    h = -1;
  if (o && s) {
    f = s.renderFallback;
    for (let y = 0; y < l.length; y++) {
      let m = l[y];
      if (
        ((m.route.HydrateFallback || m.route.hydrateFallbackElement) && (h = y),
        m.route.id)
      ) {
        let { loaderData: x, errors: T } = s,
          R =
            m.route.loader &&
            !x.hasOwnProperty(m.route.id) &&
            (!T || T[m.route.id] === void 0);
        if (m.route.lazy || R) {
          o.isStatic && (f = !0),
            h >= 0 ? (l = l.slice(0, h + 1)) : (l = [l[0]]);
          break;
        }
      }
    }
  }
  let p = o?.onError,
    g =
      s && p
        ? (y, m) => {
            p(y, {
              location: s.location,
              params: s.matches?.[0]?.params ?? {},
              unstable_pattern: A0(s.matches),
              errorInfo: m,
            });
          }
        : void 0;
  return l.reduceRight((y, m, x) => {
    let T,
      R = !1,
      P = null,
      C = null;
    s &&
      ((T = c && m.route.id ? c[m.route.id] : void 0),
      (P = m.route.errorElement || U0),
      f &&
        (h < 0 && x === 0
          ? (mm(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration"
            ),
            (R = !0),
            (C = null))
          : h === x &&
            ((R = !0), (C = m.route.hydrateFallbackElement || null))));
    let N = r.concat(l.slice(0, x + 1)),
      D = () => {
        let j;
        return (
          T
            ? (j = P)
            : R
            ? (j = C)
            : m.route.Component
            ? (j = b.createElement(m.route.Component, null))
            : m.route.element
            ? (j = m.route.element)
            : (j = y),
          b.createElement(H0, {
            match: m,
            routeContext: { outlet: y, matches: N, isDataRoute: s != null },
            children: j,
          })
        );
      };
    return s && (m.route.ErrorBoundary || m.route.errorElement || x === 0)
      ? b.createElement(pm, {
          location: s.location,
          revalidation: s.revalidation,
          component: P,
          error: T,
          children: D(),
          routeContext: { outlet: null, matches: N, isDataRoute: !0 },
          onError: g,
        })
      : D();
  }, null);
}
function qu(n) {
  return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function K0(n) {
  let r = b.useContext(hi);
  return De(r, qu(n)), r;
}
function G0(n) {
  let r = b.useContext(aa);
  return De(r, qu(n)), r;
}
function Y0(n) {
  let r = b.useContext(Rn);
  return De(r, qu(n)), r;
}
function Zu(n) {
  let r = Y0(n),
    o = r.matches[r.matches.length - 1];
  return (
    De(
      o.route.id,
      `${n} can only be used on routes that contain a unique "id"`
    ),
    o.route.id
  );
}
function X0() {
  return Zu("useRouteId");
}
function Q0() {
  let n = b.useContext(Qu),
    r = G0("useRouteError"),
    o = Zu("useRouteError");
  return n !== void 0 ? n : r.errors?.[o];
}
function q0() {
  let { router: n } = K0("useNavigate"),
    r = Zu("useNavigate"),
    o = b.useRef(!1);
  return (
    dm(() => {
      o.current = !0;
    }),
    b.useCallback(
      async (l, c = {}) => {
        an(o.current, fm),
          o.current &&
            (typeof l == "number"
              ? await n.navigate(l)
              : await n.navigate(l, { fromRouteId: r, ...c }));
      },
      [n, r]
    )
  );
}
var kh = {};
function mm(n, r, o) {
  !r && !kh[n] && ((kh[n] = !0), an(!1, o));
}
b.memo(Z0);
function Z0({ routes: n, future: r, state: o, isStatic: s, onError: l }) {
  return hm(n, void 0, { state: o, isStatic: s, onError: l });
}
function ku(n) {
  De(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function J0({
  basename: n = "/",
  children: r = null,
  location: o,
  navigationType: s = "POP",
  navigator: l,
  static: c = !1,
  unstable_useTransitions: f,
}) {
  De(
    !Eo(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let h = n.replace(/^\/*/, "/"),
    p = b.useMemo(
      () => ({
        basename: h,
        navigator: l,
        static: c,
        unstable_useTransitions: f,
        future: {},
      }),
      [h, l, c, f]
    );
  typeof o == "string" && (o = di(o));
  let {
      pathname: g = "/",
      search: y = "",
      hash: m = "",
      state: x = null,
      key: T = "default",
      unstable_mask: R,
    } = o,
    P = b.useMemo(() => {
      let C = kn(g, h);
      return C == null
        ? null
        : {
            location: {
              pathname: C,
              search: y,
              hash: m,
              state: x,
              key: T,
              unstable_mask: R,
            },
            navigationType: s,
          };
    }, [h, g, y, m, x, T, s, R]);
  return (
    an(
      P != null,
      `<Router basename="${h}"> is not able to match the URL "${g}${y}${m}" because it does not start with the basename, so the <Router> won't render anything.`
    ),
    P == null
      ? null
      : b.createElement(
          zt.Provider,
          { value: p },
          b.createElement(To.Provider, { children: r, value: P })
        )
  );
}
function ex({ children: n, location: r }) {
  return B0(Pu(n), r);
}
function Pu(n, r = []) {
  let o = [];
  return (
    b.Children.forEach(n, (s, l) => {
      if (!b.isValidElement(s)) return;
      let c = [...r, l];
      if (s.type === b.Fragment) {
        o.push.apply(o, Pu(s.props.children, c));
        return;
      }
      De(
        s.type === ku,
        `[${
          typeof s.type == "string" ? s.type : s.type.name
        }] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
      ),
        De(
          !s.props.index || !s.props.children,
          "An index route cannot have child routes."
        );
      let f = {
        id: s.props.id || c.join("-"),
        caseSensitive: s.props.caseSensitive,
        element: s.props.element,
        Component: s.props.Component,
        index: s.props.index,
        path: s.props.path,
        middleware: s.props.middleware,
        loader: s.props.loader,
        action: s.props.action,
        hydrateFallbackElement: s.props.hydrateFallbackElement,
        HydrateFallback: s.props.HydrateFallback,
        errorElement: s.props.errorElement,
        ErrorBoundary: s.props.ErrorBoundary,
        hasErrorBoundary:
          s.props.hasErrorBoundary === !0 ||
          s.props.ErrorBoundary != null ||
          s.props.errorElement != null,
        shouldRevalidate: s.props.shouldRevalidate,
        handle: s.props.handle,
        lazy: s.props.lazy,
      };
      s.props.children && (f.children = Pu(s.props.children, c)), o.push(f);
    }),
    o
  );
}
var Ks = "get",
  Gs = "application/x-www-form-urlencoded";
function la(n) {
  return typeof HTMLElement < "u" && n instanceof HTMLElement;
}
function tx(n) {
  return la(n) && n.tagName.toLowerCase() === "button";
}
function nx(n) {
  return la(n) && n.tagName.toLowerCase() === "form";
}
function rx(n) {
  return la(n) && n.tagName.toLowerCase() === "input";
}
function ix(n) {
  return !!(n.metaKey || n.altKey || n.ctrlKey || n.shiftKey);
}
function ox(n, r) {
  return n.button === 0 && (!r || r === "_self") && !ix(n);
}
var zs = null;
function sx() {
  if (zs === null)
    try {
      new FormData(document.createElement("form"), 0), (zs = !1);
    } catch {
      zs = !0;
    }
  return zs;
}
var ax = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function ru(n) {
  return n != null && !ax.has(n)
    ? (an(
        !1,
        `"${n}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Gs}"`
      ),
      null)
    : n;
}
function lx(n, r) {
  let o, s, l, c, f;
  if (nx(n)) {
    let h = n.getAttribute("action");
    (s = h ? kn(h, r) : null),
      (o = n.getAttribute("method") || Ks),
      (l = ru(n.getAttribute("enctype")) || Gs),
      (c = new FormData(n));
  } else if (tx(n) || (rx(n) && (n.type === "submit" || n.type === "image"))) {
    let h = n.form;
    if (h == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let p = n.getAttribute("formaction") || h.getAttribute("action");
    if (
      ((s = p ? kn(p, r) : null),
      (o = n.getAttribute("formmethod") || h.getAttribute("method") || Ks),
      (l =
        ru(n.getAttribute("formenctype")) ||
        ru(h.getAttribute("enctype")) ||
        Gs),
      (c = new FormData(h, n)),
      !sx())
    ) {
      let { name: g, type: y, value: m } = n;
      if (y === "image") {
        let x = g ? `${g}.` : "";
        c.append(`${x}x`, "0"), c.append(`${x}y`, "0");
      } else g && c.append(g, m);
    }
  } else {
    if (la(n))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    (o = Ks), (s = null), (l = Gs), (f = n);
  }
  return (
    c && l === "text/plain" && ((f = c), (c = void 0)),
    { action: s, method: o.toLowerCase(), encType: l, formData: c, body: f }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Ju(n, r) {
  if (n === !1 || n === null || typeof n > "u") throw new Error(r);
}
function ux(n, r, o, s) {
  let l =
    typeof n == "string"
      ? new URL(
          n,
          typeof window > "u" ? "server://singlefetch/" : window.location.origin
        )
      : n;
  return (
    o
      ? l.pathname.endsWith("/")
        ? (l.pathname = `${l.pathname}_.${s}`)
        : (l.pathname = `${l.pathname}.${s}`)
      : l.pathname === "/"
      ? (l.pathname = `_root.${s}`)
      : r && kn(l.pathname, r) === "/"
      ? (l.pathname = `${r.replace(/\/$/, "")}/_root.${s}`)
      : (l.pathname = `${l.pathname.replace(/\/$/, "")}.${s}`),
    l
  );
}
async function cx(n, r) {
  if (n.id in r) return r[n.id];
  try {
    let o = await import(n.module);
    return (r[n.id] = o), o;
  } catch (o) {
    return (
      console.error(
        `Error loading route module \`${n.module}\`, reloading page...`
      ),
      console.error(o),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function fx(n) {
  return n == null
    ? !1
    : n.href == null
    ? n.rel === "preload" &&
      typeof n.imageSrcSet == "string" &&
      typeof n.imageSizes == "string"
    : typeof n.rel == "string" && typeof n.href == "string";
}
async function dx(n, r, o) {
  let s = await Promise.all(
    n.map(async (l) => {
      let c = r.routes[l.route.id];
      if (c) {
        let f = await cx(c, o);
        return f.links ? f.links() : [];
      }
      return [];
    })
  );
  return gx(
    s
      .flat(1)
      .filter(fx)
      .filter((l) => l.rel === "stylesheet" || l.rel === "preload")
      .map((l) =>
        l.rel === "stylesheet"
          ? { ...l, rel: "prefetch", as: "style" }
          : { ...l, rel: "prefetch" }
      )
  );
}
function Ph(n, r, o, s, l, c) {
  let f = (p, g) => (o[g] ? p.route.id !== o[g].route.id : !0),
    h = (p, g) =>
      o[g].pathname !== p.pathname ||
      (o[g].route.path?.endsWith("*") && o[g].params["*"] !== p.params["*"]);
  return c === "assets"
    ? r.filter((p, g) => f(p, g) || h(p, g))
    : c === "data"
    ? r.filter((p, g) => {
        let y = s.routes[p.route.id];
        if (!y || !y.hasLoader) return !1;
        if (f(p, g) || h(p, g)) return !0;
        if (p.route.shouldRevalidate) {
          let m = p.route.shouldRevalidate({
            currentUrl: new URL(l.pathname + l.search + l.hash, window.origin),
            currentParams: o[0]?.params || {},
            nextUrl: new URL(n, window.origin),
            nextParams: p.params,
            defaultShouldRevalidate: !0,
          });
          if (typeof m == "boolean") return m;
        }
        return !0;
      })
    : [];
}
function hx(n, r, { includeHydrateFallback: o } = {}) {
  return px(
    n
      .map((s) => {
        let l = r.routes[s.route.id];
        if (!l) return [];
        let c = [l.module];
        return (
          l.clientActionModule && (c = c.concat(l.clientActionModule)),
          l.clientLoaderModule && (c = c.concat(l.clientLoaderModule)),
          o &&
            l.hydrateFallbackModule &&
            (c = c.concat(l.hydrateFallbackModule)),
          l.imports && (c = c.concat(l.imports)),
          c
        );
      })
      .flat(1)
  );
}
function px(n) {
  return [...new Set(n)];
}
function mx(n) {
  let r = {},
    o = Object.keys(n).sort();
  for (let s of o) r[s] = n[s];
  return r;
}
function gx(n, r) {
  let o = new Set();
  return (
    new Set(r),
    n.reduce((s, l) => {
      let c = JSON.stringify(mx(l));
      return o.has(c) || (o.add(c), s.push({ key: c, link: l })), s;
    }, [])
  );
}
function gm() {
  let n = b.useContext(hi);
  return (
    Ju(
      n,
      "You must render this element inside a <DataRouterContext.Provider> element"
    ),
    n
  );
}
function yx() {
  let n = b.useContext(aa);
  return (
    Ju(
      n,
      "You must render this element inside a <DataRouterStateContext.Provider> element"
    ),
    n
  );
}
var ec = b.createContext(void 0);
ec.displayName = "FrameworkContext";
function ym() {
  let n = b.useContext(ec);
  return (
    Ju(n, "You must render this element inside a <HydratedRouter> element"), n
  );
}
function vx(n, r) {
  let o = b.useContext(ec),
    [s, l] = b.useState(!1),
    [c, f] = b.useState(!1),
    {
      onFocus: h,
      onBlur: p,
      onMouseEnter: g,
      onMouseLeave: y,
      onTouchStart: m,
    } = r,
    x = b.useRef(null);
  b.useEffect(() => {
    if ((n === "render" && f(!0), n === "viewport")) {
      let P = (N) => {
          N.forEach((D) => {
            f(D.isIntersecting);
          });
        },
        C = new IntersectionObserver(P, { threshold: 0.5 });
      return (
        x.current && C.observe(x.current),
        () => {
          C.disconnect();
        }
      );
    }
  }, [n]),
    b.useEffect(() => {
      if (s) {
        let P = setTimeout(() => {
          f(!0);
        }, 100);
        return () => {
          clearTimeout(P);
        };
      }
    }, [s]);
  let T = () => {
      l(!0);
    },
    R = () => {
      l(!1), f(!1);
    };
  return o
    ? n !== "intent"
      ? [c, x, {}]
      : [
          c,
          x,
          {
            onFocus: ro(h, T),
            onBlur: ro(p, R),
            onMouseEnter: ro(g, T),
            onMouseLeave: ro(y, R),
            onTouchStart: ro(m, T),
          },
        ]
    : [!1, x, {}];
}
function ro(n, r) {
  return (o) => {
    n && n(o), o.defaultPrevented || r(o);
  };
}
function xx({ page: n, ...r }) {
  let { router: o } = gm(),
    s = b.useMemo(() => nm(o.routes, n, o.basename), [o.routes, n, o.basename]);
  return s ? b.createElement(Sx, { page: n, matches: s, ...r }) : null;
}
function wx(n) {
  let { manifest: r, routeModules: o } = ym(),
    [s, l] = b.useState([]);
  return (
    b.useEffect(() => {
      let c = !1;
      return (
        dx(n, r, o).then((f) => {
          c || l(f);
        }),
        () => {
          c = !0;
        }
      );
    }, [n, r, o]),
    s
  );
}
function Sx({ page: n, matches: r, ...o }) {
  let s = An(),
    { future: l, manifest: c, routeModules: f } = ym(),
    { basename: h } = gm(),
    { loaderData: p, matches: g } = yx(),
    y = b.useMemo(() => Ph(n, r, g, c, s, "data"), [n, r, g, c, s]),
    m = b.useMemo(() => Ph(n, r, g, c, s, "assets"), [n, r, g, c, s]),
    x = b.useMemo(() => {
      if (n === s.pathname + s.search + s.hash) return [];
      let P = new Set(),
        C = !1;
      if (
        (r.forEach((D) => {
          let j = c.routes[D.route.id];
          !j ||
            !j.hasLoader ||
            ((!y.some((W) => W.route.id === D.route.id) &&
              D.route.id in p &&
              f[D.route.id]?.shouldRevalidate) ||
            j.hasClientLoader
              ? (C = !0)
              : P.add(D.route.id));
        }),
        P.size === 0)
      )
        return [];
      let N = ux(n, h, l.unstable_trailingSlashAwareDataRequests, "data");
      return (
        C &&
          P.size > 0 &&
          N.searchParams.set(
            "_routes",
            r
              .filter((D) => P.has(D.route.id))
              .map((D) => D.route.id)
              .join(",")
          ),
        [N.pathname + N.search]
      );
    }, [h, l.unstable_trailingSlashAwareDataRequests, p, s, c, y, r, n, f]),
    T = b.useMemo(() => hx(m, c), [m, c]),
    R = wx(m);
  return b.createElement(
    b.Fragment,
    null,
    x.map((P) =>
      b.createElement("link", {
        key: P,
        rel: "prefetch",
        as: "fetch",
        href: P,
        ...o,
      })
    ),
    T.map((P) =>
      b.createElement("link", { key: P, rel: "modulepreload", href: P, ...o })
    ),
    R.map(({ key: P, link: C }) =>
      b.createElement("link", {
        key: P,
        nonce: o.nonce,
        ...C,
        crossOrigin: C.crossOrigin ?? o.crossOrigin,
      })
    )
  );
}
function Tx(...n) {
  return (r) => {
    n.forEach((o) => {
      typeof o == "function" ? o(r) : o != null && (o.current = r);
    });
  };
}
var Ex =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  Ex && (window.__reactRouterVersion = "7.13.2");
} catch {}
function Cx({
  basename: n,
  children: r,
  unstable_useTransitions: o,
  window: s,
}) {
  let l = b.useRef();
  l.current == null && (l.current = r0({ window: s, v5Compat: !0 }));
  let c = l.current,
    [f, h] = b.useState({ action: c.action, location: c.location }),
    p = b.useCallback(
      (g) => {
        o === !1 ? h(g) : b.startTransition(() => h(g));
      },
      [o]
    );
  return (
    b.useLayoutEffect(() => c.listen(p), [c, p]),
    b.createElement(J0, {
      basename: n,
      children: r,
      location: f.location,
      navigationType: f.action,
      navigator: c,
      unstable_useTransitions: o,
    })
  );
}
var vm = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  xm = b.forwardRef(function (
    {
      onClick: r,
      discover: o = "render",
      prefetch: s = "none",
      relative: l,
      reloadDocument: c,
      replace: f,
      unstable_mask: h,
      state: p,
      target: g,
      to: y,
      preventScrollReset: m,
      viewTransition: x,
      unstable_defaultShouldRevalidate: T,
      ...R
    },
    P
  ) {
    let {
        basename: C,
        navigator: N,
        unstable_useTransitions: D,
      } = b.useContext(zt),
      j = typeof y == "string" && vm.test(y),
      W = am(y, C);
    y = W.to;
    let $ = I0(y, { relative: l }),
      Z = An(),
      le = null;
    if (h) {
      let Ee = Xu(h, [], Z.unstable_mask ? Z.unstable_mask.pathname : "/", !0);
      C !== "/" &&
        (Ee.pathname = Ee.pathname === "/" ? C : rn([C, Ee.pathname])),
        (le = N.createHref(Ee));
    }
    let [X, me, xe] = vx(s, R),
      $e = Ax(y, {
        replace: f,
        unstable_mask: h,
        state: p,
        target: g,
        preventScrollReset: m,
        relative: l,
        viewTransition: x,
        unstable_defaultShouldRevalidate: T,
        unstable_useTransitions: D,
      });
    function Ve(Ee) {
      r && r(Ee), Ee.defaultPrevented || $e(Ee);
    }
    let Se = !(W.isExternal || c),
      je = b.createElement("a", {
        ...R,
        ...xe,
        href: (Se ? le : void 0) || W.absoluteURL || $,
        onClick: Se ? Ve : r,
        ref: Tx(P, me),
        target: g,
        "data-discover": !j && o === "render" ? "true" : void 0,
      });
    return X && !j
      ? b.createElement(b.Fragment, null, je, b.createElement(xx, { page: $ }))
      : je;
  });
xm.displayName = "Link";
var kx = b.forwardRef(function (
  {
    "aria-current": r = "page",
    caseSensitive: o = !1,
    className: s = "",
    end: l = !1,
    style: c,
    to: f,
    viewTransition: h,
    children: p,
    ...g
  },
  y
) {
  let m = Co(f, { relative: g.relative }),
    x = An(),
    T = b.useContext(aa),
    { navigator: R, basename: P } = b.useContext(zt),
    C = T != null && _x(m) && h === !0,
    N = R.encodeLocation ? R.encodeLocation(m).pathname : m.pathname,
    D = x.pathname,
    j =
      T && T.navigation && T.navigation.location
        ? T.navigation.location.pathname
        : null;
  o ||
    ((D = D.toLowerCase()),
    (j = j ? j.toLowerCase() : null),
    (N = N.toLowerCase())),
    j && P && (j = kn(j, P) || j);
  const W = N !== "/" && N.endsWith("/") ? N.length - 1 : N.length;
  let $ = D === N || (!l && D.startsWith(N) && D.charAt(W) === "/"),
    Z =
      j != null &&
      (j === N || (!l && j.startsWith(N) && j.charAt(N.length) === "/")),
    le = { isActive: $, isPending: Z, isTransitioning: C },
    X = $ ? r : void 0,
    me;
  typeof s == "function"
    ? (me = s(le))
    : (me = [
        s,
        $ ? "active" : null,
        Z ? "pending" : null,
        C ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let xe = typeof c == "function" ? c(le) : c;
  return b.createElement(
    xm,
    {
      ...g,
      "aria-current": X,
      className: me,
      ref: y,
      style: xe,
      to: f,
      viewTransition: h,
    },
    typeof p == "function" ? p(le) : p
  );
});
kx.displayName = "NavLink";
var Px = b.forwardRef(
  (
    {
      discover: n = "render",
      fetcherKey: r,
      navigate: o,
      reloadDocument: s,
      replace: l,
      state: c,
      method: f = Ks,
      action: h,
      onSubmit: p,
      relative: g,
      preventScrollReset: y,
      viewTransition: m,
      unstable_defaultShouldRevalidate: x,
      ...T
    },
    R
  ) => {
    let { unstable_useTransitions: P } = b.useContext(zt),
      C = Lx(),
      N = Mx(h, { relative: g }),
      D = f.toLowerCase() === "get" ? "get" : "post",
      j = typeof h == "string" && vm.test(h),
      W = ($) => {
        if ((p && p($), $.defaultPrevented)) return;
        $.preventDefault();
        let Z = $.nativeEvent.submitter,
          le = Z?.getAttribute("formmethod") || f,
          X = () =>
            C(Z || $.currentTarget, {
              fetcherKey: r,
              method: le,
              navigate: o,
              replace: l,
              state: c,
              relative: g,
              preventScrollReset: y,
              viewTransition: m,
              unstable_defaultShouldRevalidate: x,
            });
        P && o !== !1 ? b.startTransition(() => X()) : X();
      };
    return b.createElement("form", {
      ref: R,
      method: D,
      action: N,
      onSubmit: s ? p : W,
      ...T,
      "data-discover": !j && n === "render" ? "true" : void 0,
    });
  }
);
Px.displayName = "Form";
function Rx(n) {
  return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function wm(n) {
  let r = b.useContext(hi);
  return De(r, Rx(n)), r;
}
function Ax(
  n,
  {
    target: r,
    replace: o,
    unstable_mask: s,
    state: l,
    preventScrollReset: c,
    relative: f,
    viewTransition: h,
    unstable_defaultShouldRevalidate: p,
    unstable_useTransitions: g,
  } = {}
) {
  let y = V0(),
    m = An(),
    x = Co(n, { relative: f });
  return b.useCallback(
    (T) => {
      if (ox(T, r)) {
        T.preventDefault();
        let R = o !== void 0 ? o : mo(m) === mo(x),
          P = () =>
            y(n, {
              replace: R,
              unstable_mask: s,
              state: l,
              preventScrollReset: c,
              relative: f,
              viewTransition: h,
              unstable_defaultShouldRevalidate: p,
            });
        g ? b.startTransition(() => P()) : P();
      }
    },
    [m, y, x, o, s, l, r, n, c, f, h, p, g]
  );
}
var bx = 0,
  Nx = () => `__${String(++bx)}__`;
function Lx() {
  let { router: n } = wm("useSubmit"),
    { basename: r } = b.useContext(zt),
    o = X0(),
    s = n.fetch,
    l = n.navigate;
  return b.useCallback(
    async (c, f = {}) => {
      let { action: h, method: p, encType: g, formData: y, body: m } = lx(c, r);
      if (f.navigate === !1) {
        let x = f.fetcherKey || Nx();
        await s(x, o, f.action || h, {
          unstable_defaultShouldRevalidate: f.unstable_defaultShouldRevalidate,
          preventScrollReset: f.preventScrollReset,
          formData: y,
          body: m,
          formMethod: f.method || p,
          formEncType: f.encType || g,
          flushSync: f.flushSync,
        });
      } else
        await l(f.action || h, {
          unstable_defaultShouldRevalidate: f.unstable_defaultShouldRevalidate,
          preventScrollReset: f.preventScrollReset,
          formData: y,
          body: m,
          formMethod: f.method || p,
          formEncType: f.encType || g,
          replace: f.replace,
          state: f.state,
          fromRouteId: o,
          flushSync: f.flushSync,
          viewTransition: f.viewTransition,
        });
    },
    [s, l, r, o]
  );
}
function Mx(n, { relative: r } = {}) {
  let { basename: o } = b.useContext(zt),
    s = b.useContext(Rn);
  De(s, "useFormAction must be used inside a RouteContext");
  let [l] = s.matches.slice(-1),
    c = { ...Co(n || ".", { relative: r }) },
    f = An();
  if (n == null) {
    c.search = f.search;
    let h = new URLSearchParams(c.search),
      p = h.getAll("index");
    if (p.some((y) => y === "")) {
      h.delete("index"),
        p.filter((m) => m).forEach((m) => h.append("index", m));
      let y = h.toString();
      c.search = y ? `?${y}` : "";
    }
  }
  return (
    (!n || n === ".") &&
      l.route.index &&
      (c.search = c.search ? c.search.replace(/^\?/, "?index&") : "?index"),
    o !== "/" && (c.pathname = c.pathname === "/" ? o : rn([o, c.pathname])),
    mo(c)
  );
}
function _x(n, { relative: r } = {}) {
  let o = b.useContext(um);
  De(
    o != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: s } = wm("useViewTransitionState"),
    l = Co(n, { relative: r });
  if (!o.isTransitioning) return !1;
  let c = kn(o.currentLocation.pathname, s) || o.currentLocation.pathname,
    f = kn(o.nextLocation.pathname, s) || o.nextLocation.pathname;
  return qs(l.pathname, f) != null || qs(l.pathname, c) != null;
}
var Dx = tm();
const jx = br(Dx);
function Ox(n) {
  if (typeof document > "u") return;
  let r = document.head || document.getElementsByTagName("head")[0],
    o = document.createElement("style");
  (o.type = "text/css"),
    r.appendChild(o),
    o.styleSheet
      ? (o.styleSheet.cssText = n)
      : o.appendChild(document.createTextNode(n));
}
const Ix = (n) => {
    switch (n) {
      case "success":
        return Bx;
      case "info":
        return Ux;
      case "warning":
        return zx;
      case "error":
        return $x;
      default:
        return null;
    }
  },
  Vx = Array(12).fill(0),
  Fx = ({ visible: n, className: r }) =>
    U.createElement(
      "div",
      {
        className: ["sonner-loading-wrapper", r].filter(Boolean).join(" "),
        "data-visible": n,
      },
      U.createElement(
        "div",
        { className: "sonner-spinner" },
        Vx.map((o, s) =>
          U.createElement("div", {
            className: "sonner-loading-bar",
            key: `spinner-bar-${s}`,
          })
        )
      )
    ),
  Bx = U.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    U.createElement("path", {
      fillRule: "evenodd",
      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
      clipRule: "evenodd",
    })
  ),
  zx = U.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    U.createElement("path", {
      fillRule: "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
      clipRule: "evenodd",
    })
  ),
  Ux = U.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    U.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
      clipRule: "evenodd",
    })
  ),
  $x = U.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    U.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
      clipRule: "evenodd",
    })
  ),
  Hx = U.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    U.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    U.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
  ),
  Wx = () => {
    const [n, r] = U.useState(document.hidden);
    return (
      U.useEffect(() => {
        const o = () => {
          r(document.hidden);
        };
        return (
          document.addEventListener("visibilitychange", o),
          () => window.removeEventListener("visibilitychange", o)
        );
      }, []),
      n
    );
  };
let Ru = 1;
class Kx {
  constructor() {
    (this.subscribe = (r) => (
      this.subscribers.push(r),
      () => {
        const o = this.subscribers.indexOf(r);
        this.subscribers.splice(o, 1);
      }
    )),
      (this.publish = (r) => {
        this.subscribers.forEach((o) => o(r));
      }),
      (this.addToast = (r) => {
        this.publish(r), (this.toasts = [...this.toasts, r]);
      }),
      (this.create = (r) => {
        var o;
        const { message: s, ...l } = r,
          c =
            typeof r?.id == "number" ||
            ((o = r.id) == null ? void 0 : o.length) > 0
              ? r.id
              : Ru++,
          f = this.toasts.find((p) => p.id === c),
          h = r.dismissible === void 0 ? !0 : r.dismissible;
        return (
          this.dismissedToasts.has(c) && this.dismissedToasts.delete(c),
          f
            ? (this.toasts = this.toasts.map((p) =>
                p.id === c
                  ? (this.publish({ ...p, ...r, id: c, title: s }),
                    { ...p, ...r, id: c, dismissible: h, title: s })
                  : p
              ))
            : this.addToast({ title: s, ...l, dismissible: h, id: c }),
          c
        );
      }),
      (this.dismiss = (r) => (
        r
          ? (this.dismissedToasts.add(r),
            requestAnimationFrame(() =>
              this.subscribers.forEach((o) => o({ id: r, dismiss: !0 }))
            ))
          : this.toasts.forEach((o) => {
              this.subscribers.forEach((s) => s({ id: o.id, dismiss: !0 }));
            }),
        r
      )),
      (this.message = (r, o) => this.create({ ...o, message: r })),
      (this.error = (r, o) => this.create({ ...o, message: r, type: "error" })),
      (this.success = (r, o) =>
        this.create({ ...o, type: "success", message: r })),
      (this.info = (r, o) => this.create({ ...o, type: "info", message: r })),
      (this.warning = (r, o) =>
        this.create({ ...o, type: "warning", message: r })),
      (this.loading = (r, o) =>
        this.create({ ...o, type: "loading", message: r })),
      (this.promise = (r, o) => {
        if (!o) return;
        let s;
        o.loading !== void 0 &&
          (s = this.create({
            ...o,
            promise: r,
            type: "loading",
            message: o.loading,
            description:
              typeof o.description != "function" ? o.description : void 0,
          }));
        const l = Promise.resolve(r instanceof Function ? r() : r);
        let c = s !== void 0,
          f;
        const h = l
            .then(async (g) => {
              if (((f = ["resolve", g]), U.isValidElement(g)))
                (c = !1), this.create({ id: s, type: "default", message: g });
              else if (Yx(g) && !g.ok) {
                c = !1;
                const m =
                    typeof o.error == "function"
                      ? await o.error(`HTTP error! status: ${g.status}`)
                      : o.error,
                  x =
                    typeof o.description == "function"
                      ? await o.description(`HTTP error! status: ${g.status}`)
                      : o.description,
                  R =
                    typeof m == "object" && !U.isValidElement(m)
                      ? m
                      : { message: m };
                this.create({ id: s, type: "error", description: x, ...R });
              } else if (g instanceof Error) {
                c = !1;
                const m =
                    typeof o.error == "function" ? await o.error(g) : o.error,
                  x =
                    typeof o.description == "function"
                      ? await o.description(g)
                      : o.description,
                  R =
                    typeof m == "object" && !U.isValidElement(m)
                      ? m
                      : { message: m };
                this.create({ id: s, type: "error", description: x, ...R });
              } else if (o.success !== void 0) {
                c = !1;
                const m =
                    typeof o.success == "function"
                      ? await o.success(g)
                      : o.success,
                  x =
                    typeof o.description == "function"
                      ? await o.description(g)
                      : o.description,
                  R =
                    typeof m == "object" && !U.isValidElement(m)
                      ? m
                      : { message: m };
                this.create({ id: s, type: "success", description: x, ...R });
              }
            })
            .catch(async (g) => {
              if (((f = ["reject", g]), o.error !== void 0)) {
                c = !1;
                const y =
                    typeof o.error == "function" ? await o.error(g) : o.error,
                  m =
                    typeof o.description == "function"
                      ? await o.description(g)
                      : o.description,
                  T =
                    typeof y == "object" && !U.isValidElement(y)
                      ? y
                      : { message: y };
                this.create({ id: s, type: "error", description: m, ...T });
              }
            })
            .finally(() => {
              c && (this.dismiss(s), (s = void 0)),
                o.finally == null || o.finally.call(o);
            }),
          p = () =>
            new Promise((g, y) =>
              h.then(() => (f[0] === "reject" ? y(f[1]) : g(f[1]))).catch(y)
            );
        return typeof s != "string" && typeof s != "number"
          ? { unwrap: p }
          : Object.assign(s, { unwrap: p });
      }),
      (this.custom = (r, o) => {
        const s = o?.id || Ru++;
        return this.create({ jsx: r(s), id: s, ...o }), s;
      }),
      (this.getActiveToasts = () =>
        this.toasts.filter((r) => !this.dismissedToasts.has(r.id))),
      (this.subscribers = []),
      (this.toasts = []),
      (this.dismissedToasts = new Set());
  }
}
const St = new Kx(),
  Gx = (n, r) => {
    const o = r?.id || Ru++;
    return St.addToast({ title: n, ...r, id: o }), o;
  },
  Yx = (n) =>
    n &&
    typeof n == "object" &&
    "ok" in n &&
    typeof n.ok == "boolean" &&
    "status" in n &&
    typeof n.status == "number",
  Xx = Gx,
  Qx = () => St.toasts,
  qx = () => St.getActiveToasts(),
  Zx = Object.assign(
    Xx,
    {
      success: St.success,
      info: St.info,
      warning: St.warning,
      error: St.error,
      custom: St.custom,
      message: St.message,
      promise: St.promise,
      dismiss: St.dismiss,
      loading: St.loading,
    },
    { getHistory: Qx, getToasts: qx }
  );
Ox(
  "[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}"
);
function Us(n) {
  return n.label !== void 0;
}
const Jx = 3,
  ew = "24px",
  tw = "16px",
  Rh = 4e3,
  nw = 356,
  rw = 14,
  iw = 45,
  ow = 200;
function nn(...n) {
  return n.filter(Boolean).join(" ");
}
function sw(n) {
  const [r, o] = n.split("-"),
    s = [];
  return r && s.push(r), o && s.push(o), s;
}
const aw = (n) => {
  var r, o, s, l, c, f, h, p, g;
  const {
      invert: y,
      toast: m,
      unstyled: x,
      interacting: T,
      setHeights: R,
      visibleToasts: P,
      heights: C,
      index: N,
      toasts: D,
      expanded: j,
      removeToast: W,
      defaultRichColors: $,
      closeButton: Z,
      style: le,
      cancelButtonStyle: X,
      actionButtonStyle: me,
      className: xe = "",
      descriptionClassName: $e = "",
      duration: Ve,
      position: Se,
      gap: je,
      expandByDefault: Ee,
      classNames: he,
      icons: ne,
      closeButtonAriaLabel: B = "Close toast",
    } = n,
    [J, H] = U.useState(null),
    [k, O] = U.useState(null),
    [K, te] = U.useState(!1),
    [re, ce] = U.useState(!1),
    [ge, ie] = U.useState(!1),
    [we, Xe] = U.useState(!1),
    [ln, un] = U.useState(!1),
    [Lr, or] = U.useState(0),
    [bo, gi] = U.useState(0),
    cn = U.useRef(m.duration || Ve || Rh),
    yi = U.useRef(null),
    Tt = U.useRef(null),
    sr = N === 0,
    bn = N + 1 <= P,
    et = m.type,
    fn = m.dismissible !== !1,
    No = m.className || "",
    Lo = m.descriptionClassName || "",
    ar = U.useMemo(
      () => C.findIndex((fe) => fe.toastId === m.id) || 0,
      [C, m.id]
    ),
    vi = U.useMemo(() => {
      var fe;
      return (fe = m.closeButton) != null ? fe : Z;
    }, [m.closeButton, Z]),
    lr = U.useMemo(() => m.duration || Ve || Rh, [m.duration, Ve]),
    Mr = U.useRef(0),
    Nt = U.useRef(0),
    Nn = U.useRef(0),
    Ln = U.useRef(null),
    [Mo, _o] = Se.split("-"),
    Do = U.useMemo(
      () => C.reduce((fe, Fe, Ke) => (Ke >= ar ? fe : fe + Fe.height), 0),
      [C, ar]
    ),
    _r = Wx(),
    xi = m.invert || y,
    ur = et === "loading";
  (Nt.current = U.useMemo(() => ar * je + Do, [ar, Do])),
    U.useEffect(() => {
      cn.current = lr;
    }, [lr]),
    U.useEffect(() => {
      te(!0);
    }, []),
    U.useEffect(() => {
      const fe = Tt.current;
      if (fe) {
        const Fe = fe.getBoundingClientRect().height;
        return (
          gi(Fe),
          R((Ke) => [
            { toastId: m.id, height: Fe, position: m.position },
            ...Ke,
          ]),
          () => R((Ke) => Ke.filter((ot) => ot.toastId !== m.id))
        );
      }
    }, [R, m.id]),
    U.useLayoutEffect(() => {
      if (!K) return;
      const fe = Tt.current,
        Fe = fe.style.height;
      fe.style.height = "auto";
      const Ke = fe.getBoundingClientRect().height;
      (fe.style.height = Fe),
        gi(Ke),
        R((ot) =>
          ot.find((He) => He.toastId === m.id)
            ? ot.map((He) => (He.toastId === m.id ? { ...He, height: Ke } : He))
            : [{ toastId: m.id, height: Ke, position: m.position }, ...ot]
        );
    }, [K, m.title, m.description, R, m.id, m.jsx, m.action, m.cancel]);
  const Lt = U.useCallback(() => {
    ce(!0),
      or(Nt.current),
      R((fe) => fe.filter((Fe) => Fe.toastId !== m.id)),
      setTimeout(() => {
        W(m);
      }, ow);
  }, [m, W, R, Nt]);
  U.useEffect(() => {
    if (
      (m.promise && et === "loading") ||
      m.duration === 1 / 0 ||
      m.type === "loading"
    )
      return;
    let fe;
    return (
      j || T || _r
        ? (() => {
            if (Nn.current < Mr.current) {
              const ot = new Date().getTime() - Mr.current;
              cn.current = cn.current - ot;
            }
            Nn.current = new Date().getTime();
          })()
        : cn.current !== 1 / 0 &&
          ((Mr.current = new Date().getTime()),
          (fe = setTimeout(() => {
            m.onAutoClose == null || m.onAutoClose.call(m, m), Lt();
          }, cn.current))),
      () => clearTimeout(fe)
    );
  }, [j, T, m, et, _r, Lt]),
    U.useEffect(() => {
      m.delete && (Lt(), m.onDismiss == null || m.onDismiss.call(m, m));
    }, [Lt, m.delete]);
  function wi() {
    var fe;
    if (ne?.loading) {
      var Fe;
      return U.createElement(
        "div",
        {
          className: nn(
            he?.loader,
            m == null || (Fe = m.classNames) == null ? void 0 : Fe.loader,
            "sonner-loader"
          ),
          "data-visible": et === "loading",
        },
        ne.loading
      );
    }
    return U.createElement(Fx, {
      className: nn(
        he?.loader,
        m == null || (fe = m.classNames) == null ? void 0 : fe.loader
      ),
      visible: et === "loading",
    });
  }
  const Mn = m.icon || ne?.[et] || Ix(et);
  var dn, Si;
  return U.createElement(
    "li",
    {
      tabIndex: 0,
      ref: Tt,
      className: nn(
        xe,
        No,
        he?.toast,
        m == null || (r = m.classNames) == null ? void 0 : r.toast,
        he?.default,
        he?.[et],
        m == null || (o = m.classNames) == null ? void 0 : o[et]
      ),
      "data-sonner-toast": "",
      "data-rich-colors": (dn = m.richColors) != null ? dn : $,
      "data-styled": !(m.jsx || m.unstyled || x),
      "data-mounted": K,
      "data-promise": !!m.promise,
      "data-swiped": ln,
      "data-removed": re,
      "data-visible": bn,
      "data-y-position": Mo,
      "data-x-position": _o,
      "data-index": N,
      "data-front": sr,
      "data-swiping": ge,
      "data-dismissible": fn,
      "data-type": et,
      "data-invert": xi,
      "data-swipe-out": we,
      "data-swipe-direction": k,
      "data-expanded": !!(j || (Ee && K)),
      "data-testid": m.testId,
      style: {
        "--index": N,
        "--toasts-before": N,
        "--z-index": D.length - N,
        "--offset": `${re ? Lr : Nt.current}px`,
        "--initial-height": Ee ? "auto" : `${bo}px`,
        ...le,
        ...m.style,
      },
      onDragEnd: () => {
        ie(!1), H(null), (Ln.current = null);
      },
      onPointerDown: (fe) => {
        fe.button !== 2 &&
          (ur ||
            !fn ||
            ((yi.current = new Date()),
            or(Nt.current),
            fe.target.setPointerCapture(fe.pointerId),
            fe.target.tagName !== "BUTTON" &&
              (ie(!0), (Ln.current = { x: fe.clientX, y: fe.clientY }))));
      },
      onPointerUp: () => {
        var fe, Fe, Ke;
        if (we || !fn) return;
        Ln.current = null;
        const ot = Number(
            ((fe = Tt.current) == null
              ? void 0
              : fe.style
                  .getPropertyValue("--swipe-amount-x")
                  .replace("px", "")) || 0
          ),
          _n = Number(
            ((Fe = Tt.current) == null
              ? void 0
              : Fe.style
                  .getPropertyValue("--swipe-amount-y")
                  .replace("px", "")) || 0
          ),
          He =
            new Date().getTime() -
            ((Ke = yi.current) == null ? void 0 : Ke.getTime()),
          Qe = J === "x" ? ot : _n,
          Dn = Math.abs(Qe) / He;
        if (Math.abs(Qe) >= iw || Dn > 0.11) {
          or(Nt.current),
            m.onDismiss == null || m.onDismiss.call(m, m),
            O(J === "x" ? (ot > 0 ? "right" : "left") : _n > 0 ? "down" : "up"),
            Lt(),
            Xe(!0);
          return;
        } else {
          var tt, Et;
          (tt = Tt.current) == null ||
            tt.style.setProperty("--swipe-amount-x", "0px"),
            (Et = Tt.current) == null ||
              Et.style.setProperty("--swipe-amount-y", "0px");
        }
        un(!1), ie(!1), H(null);
      },
      onPointerMove: (fe) => {
        var Fe, Ke, ot;
        if (
          !Ln.current ||
          !fn ||
          ((Fe = window.getSelection()) == null
            ? void 0
            : Fe.toString().length) > 0
        )
          return;
        const He = fe.clientY - Ln.current.y,
          Qe = fe.clientX - Ln.current.x;
        var Dn;
        const tt = (Dn = n.swipeDirections) != null ? Dn : sw(Se);
        !J &&
          (Math.abs(Qe) > 1 || Math.abs(He) > 1) &&
          H(Math.abs(Qe) > Math.abs(He) ? "x" : "y");
        let Et = { x: 0, y: 0 };
        const jn = (Mt) => 1 / (1.5 + Math.abs(Mt) / 20);
        if (J === "y") {
          if (tt.includes("top") || tt.includes("bottom"))
            if (
              (tt.includes("top") && He < 0) ||
              (tt.includes("bottom") && He > 0)
            )
              Et.y = He;
            else {
              const Mt = He * jn(He);
              Et.y = Math.abs(Mt) < Math.abs(He) ? Mt : He;
            }
        } else if (J === "x" && (tt.includes("left") || tt.includes("right")))
          if (
            (tt.includes("left") && Qe < 0) ||
            (tt.includes("right") && Qe > 0)
          )
            Et.x = Qe;
          else {
            const Mt = Qe * jn(Qe);
            Et.x = Math.abs(Mt) < Math.abs(Qe) ? Mt : Qe;
          }
        (Math.abs(Et.x) > 0 || Math.abs(Et.y) > 0) && un(!0),
          (Ke = Tt.current) == null ||
            Ke.style.setProperty("--swipe-amount-x", `${Et.x}px`),
          (ot = Tt.current) == null ||
            ot.style.setProperty("--swipe-amount-y", `${Et.y}px`);
      },
    },
    vi && !m.jsx && et !== "loading"
      ? U.createElement(
          "button",
          {
            "aria-label": B,
            "data-disabled": ur,
            "data-close-button": !0,
            onClick:
              ur || !fn
                ? () => {}
                : () => {
                    Lt(), m.onDismiss == null || m.onDismiss.call(m, m);
                  },
            className: nn(
              he?.closeButton,
              m == null || (s = m.classNames) == null ? void 0 : s.closeButton
            ),
          },
          (Si = ne?.close) != null ? Si : Hx
        )
      : null,
    (et || m.icon || m.promise) &&
      m.icon !== null &&
      (ne?.[et] !== null || m.icon)
      ? U.createElement(
          "div",
          {
            "data-icon": "",
            className: nn(
              he?.icon,
              m == null || (l = m.classNames) == null ? void 0 : l.icon
            ),
          },
          m.promise || (m.type === "loading" && !m.icon)
            ? m.icon || wi()
            : null,
          m.type !== "loading" ? Mn : null
        )
      : null,
    U.createElement(
      "div",
      {
        "data-content": "",
        className: nn(
          he?.content,
          m == null || (c = m.classNames) == null ? void 0 : c.content
        ),
      },
      U.createElement(
        "div",
        {
          "data-title": "",
          className: nn(
            he?.title,
            m == null || (f = m.classNames) == null ? void 0 : f.title
          ),
        },
        m.jsx ? m.jsx : typeof m.title == "function" ? m.title() : m.title
      ),
      m.description
        ? U.createElement(
            "div",
            {
              "data-description": "",
              className: nn(
                $e,
                Lo,
                he?.description,
                m == null || (h = m.classNames) == null ? void 0 : h.description
              ),
            },
            typeof m.description == "function" ? m.description() : m.description
          )
        : null
    ),
    U.isValidElement(m.cancel)
      ? m.cancel
      : m.cancel && Us(m.cancel)
      ? U.createElement(
          "button",
          {
            "data-button": !0,
            "data-cancel": !0,
            style: m.cancelButtonStyle || X,
            onClick: (fe) => {
              Us(m.cancel) &&
                fn &&
                (m.cancel.onClick == null ||
                  m.cancel.onClick.call(m.cancel, fe),
                Lt());
            },
            className: nn(
              he?.cancelButton,
              m == null || (p = m.classNames) == null ? void 0 : p.cancelButton
            ),
          },
          m.cancel.label
        )
      : null,
    U.isValidElement(m.action)
      ? m.action
      : m.action && Us(m.action)
      ? U.createElement(
          "button",
          {
            "data-button": !0,
            "data-action": !0,
            style: m.actionButtonStyle || me,
            onClick: (fe) => {
              Us(m.action) &&
                (m.action.onClick == null ||
                  m.action.onClick.call(m.action, fe),
                !fe.defaultPrevented && Lt());
            },
            className: nn(
              he?.actionButton,
              m == null || (g = m.classNames) == null ? void 0 : g.actionButton
            ),
          },
          m.action.label
        )
      : null
  );
};
function Ah() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  const n = document.documentElement.getAttribute("dir");
  return n === "auto" || !n
    ? window.getComputedStyle(document.documentElement).direction
    : n;
}
function lw(n, r) {
  const o = {};
  return (
    [n, r].forEach((s, l) => {
      const c = l === 1,
        f = c ? "--mobile-offset" : "--offset",
        h = c ? tw : ew;
      function p(g) {
        ["top", "right", "bottom", "left"].forEach((y) => {
          o[`${f}-${y}`] = typeof g == "number" ? `${g}px` : g;
        });
      }
      typeof s == "number" || typeof s == "string"
        ? p(s)
        : typeof s == "object"
        ? ["top", "right", "bottom", "left"].forEach((g) => {
            s[g] === void 0
              ? (o[`${f}-${g}`] = h)
              : (o[`${f}-${g}`] = typeof s[g] == "number" ? `${s[g]}px` : s[g]);
          })
        : p(h);
    }),
    o
  );
}
const uw = U.forwardRef(function (r, o) {
    const {
        id: s,
        invert: l,
        position: c = "bottom-right",
        hotkey: f = ["altKey", "KeyT"],
        expand: h,
        closeButton: p,
        className: g,
        offset: y,
        mobileOffset: m,
        theme: x = "light",
        richColors: T,
        duration: R,
        style: P,
        visibleToasts: C = Jx,
        toastOptions: N,
        dir: D = Ah(),
        gap: j = rw,
        icons: W,
        containerAriaLabel: $ = "Notifications",
      } = r,
      [Z, le] = U.useState([]),
      X = U.useMemo(
        () =>
          s
            ? Z.filter((K) => K.toasterId === s)
            : Z.filter((K) => !K.toasterId),
        [Z, s]
      ),
      me = U.useMemo(
        () =>
          Array.from(
            new Set(
              [c].concat(X.filter((K) => K.position).map((K) => K.position))
            )
          ),
        [X, c]
      ),
      [xe, $e] = U.useState([]),
      [Ve, Se] = U.useState(!1),
      [je, Ee] = U.useState(!1),
      [he, ne] = U.useState(
        x !== "system"
          ? x
          : typeof window < "u" &&
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
      ),
      B = U.useRef(null),
      J = f.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      H = U.useRef(null),
      k = U.useRef(!1),
      O = U.useCallback((K) => {
        le((te) => {
          var re;
          return (
            ((re = te.find((ce) => ce.id === K.id)) != null && re.delete) ||
              St.dismiss(K.id),
            te.filter(({ id: ce }) => ce !== K.id)
          );
        });
      }, []);
    return (
      U.useEffect(
        () =>
          St.subscribe((K) => {
            if (K.dismiss) {
              requestAnimationFrame(() => {
                le((te) =>
                  te.map((re) => (re.id === K.id ? { ...re, delete: !0 } : re))
                );
              });
              return;
            }
            setTimeout(() => {
              jx.flushSync(() => {
                le((te) => {
                  const re = te.findIndex((ce) => ce.id === K.id);
                  return re !== -1
                    ? [
                        ...te.slice(0, re),
                        { ...te[re], ...K },
                        ...te.slice(re + 1),
                      ]
                    : [K, ...te];
                });
              });
            });
          }),
        [Z]
      ),
      U.useEffect(() => {
        if (x !== "system") {
          ne(x);
          return;
        }
        if (
          (x === "system" &&
            (window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
              ? ne("dark")
              : ne("light")),
          typeof window > "u")
        )
          return;
        const K = window.matchMedia("(prefers-color-scheme: dark)");
        try {
          K.addEventListener("change", ({ matches: te }) => {
            ne(te ? "dark" : "light");
          });
        } catch {
          K.addListener(({ matches: re }) => {
            try {
              ne(re ? "dark" : "light");
            } catch (ce) {
              console.error(ce);
            }
          });
        }
      }, [x]),
      U.useEffect(() => {
        Z.length <= 1 && Se(!1);
      }, [Z]),
      U.useEffect(() => {
        const K = (te) => {
          var re;
          if (f.every((ie) => te[ie] || te.code === ie)) {
            var ge;
            Se(!0), (ge = B.current) == null || ge.focus();
          }
          te.code === "Escape" &&
            (document.activeElement === B.current ||
              ((re = B.current) != null &&
                re.contains(document.activeElement))) &&
            Se(!1);
        };
        return (
          document.addEventListener("keydown", K),
          () => document.removeEventListener("keydown", K)
        );
      }, [f]),
      U.useEffect(() => {
        if (B.current)
          return () => {
            H.current &&
              (H.current.focus({ preventScroll: !0 }),
              (H.current = null),
              (k.current = !1));
          };
      }, [B.current]),
      U.createElement(
        "section",
        {
          ref: o,
          "aria-label": `${$} ${J}`,
          tabIndex: -1,
          "aria-live": "polite",
          "aria-relevant": "additions text",
          "aria-atomic": "false",
          suppressHydrationWarning: !0,
        },
        me.map((K, te) => {
          var re;
          const [ce, ge] = K.split("-");
          return X.length
            ? U.createElement(
                "ol",
                {
                  key: K,
                  dir: D === "auto" ? Ah() : D,
                  tabIndex: -1,
                  ref: B,
                  className: g,
                  "data-sonner-toaster": !0,
                  "data-sonner-theme": he,
                  "data-y-position": ce,
                  "data-x-position": ge,
                  style: {
                    "--front-toast-height": `${
                      ((re = xe[0]) == null ? void 0 : re.height) || 0
                    }px`,
                    "--width": `${nw}px`,
                    "--gap": `${j}px`,
                    ...P,
                    ...lw(y, m),
                  },
                  onBlur: (ie) => {
                    k.current &&
                      !ie.currentTarget.contains(ie.relatedTarget) &&
                      ((k.current = !1),
                      H.current &&
                        (H.current.focus({ preventScroll: !0 }),
                        (H.current = null)));
                  },
                  onFocus: (ie) => {
                    (ie.target instanceof HTMLElement &&
                      ie.target.dataset.dismissible === "false") ||
                      k.current ||
                      ((k.current = !0), (H.current = ie.relatedTarget));
                  },
                  onMouseEnter: () => Se(!0),
                  onMouseMove: () => Se(!0),
                  onMouseLeave: () => {
                    je || Se(!1);
                  },
                  onDragEnd: () => Se(!1),
                  onPointerDown: (ie) => {
                    (ie.target instanceof HTMLElement &&
                      ie.target.dataset.dismissible === "false") ||
                      Ee(!0);
                  },
                  onPointerUp: () => Ee(!1),
                },
                X.filter(
                  (ie) => (!ie.position && te === 0) || ie.position === K
                ).map((ie, we) => {
                  var Xe, ln;
                  return U.createElement(aw, {
                    key: ie.id,
                    icons: W,
                    index: we,
                    toast: ie,
                    defaultRichColors: T,
                    duration: (Xe = N?.duration) != null ? Xe : R,
                    className: N?.className,
                    descriptionClassName: N?.descriptionClassName,
                    invert: l,
                    visibleToasts: C,
                    closeButton: (ln = N?.closeButton) != null ? ln : p,
                    interacting: je,
                    position: K,
                    style: N?.style,
                    unstyled: N?.unstyled,
                    classNames: N?.classNames,
                    cancelButtonStyle: N?.cancelButtonStyle,
                    actionButtonStyle: N?.actionButtonStyle,
                    closeButtonAriaLabel: N?.closeButtonAriaLabel,
                    removeToast: O,
                    toasts: X.filter((un) => un.position == ie.position),
                    heights: xe.filter((un) => un.position == ie.position),
                    setHeights: $e,
                    expandByDefault: h,
                    gap: j,
                    expanded: Ve,
                    swipeDirections: r.swipeDirections,
                  });
                })
              )
            : null;
        })
      )
    );
  }),
  cw = () => {
    const { pathname: n } = An();
    return (
      b.useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }, [n]),
      null
    );
  };
var iu = { exports: {} },
  ou,
  bh;
function fw() {
  if (bh) return ou;
  bh = 1;
  var n = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return (ou = n), ou;
}
var su, Nh;
function dw() {
  if (Nh) return su;
  Nh = 1;
  var n = fw();
  function r() {}
  function o() {}
  return (
    (o.resetWarningCache = r),
    (su = function () {
      function s(f, h, p, g, y, m) {
        if (m !== n) {
          var x = new Error(
            "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
          );
          throw ((x.name = "Invariant Violation"), x);
        }
      }
      s.isRequired = s;
      function l() {
        return s;
      }
      var c = {
        array: s,
        bigint: s,
        bool: s,
        func: s,
        number: s,
        object: s,
        string: s,
        symbol: s,
        any: s,
        arrayOf: l,
        element: s,
        elementType: s,
        instanceOf: l,
        node: s,
        objectOf: l,
        oneOf: l,
        oneOfType: l,
        shape: l,
        exact: l,
        checkPropTypes: o,
        resetWarningCache: r,
      };
      return (c.PropTypes = c), c;
    }),
    su
  );
}
var Lh;
function hw() {
  return Lh || ((Lh = 1), (iu.exports = dw()())), iu.exports;
}
var pw = hw();
const be = br(pw);
var au, Mh;
function mw() {
  if (Mh) return au;
  Mh = 1;
  function n(h) {
    return h && typeof h == "object" && "default" in h ? h.default : h;
  }
  var r = sa(),
    o = n(r);
  function s(h, p, g) {
    return (
      p in h
        ? Object.defineProperty(h, p, {
            value: g,
            enumerable: !0,
            configurable: !0,
            writable: !0,
          })
        : (h[p] = g),
      h
    );
  }
  function l(h, p) {
    (h.prototype = Object.create(p.prototype)),
      (h.prototype.constructor = h),
      (h.__proto__ = p);
  }
  var c = !!(
    typeof window < "u" &&
    window.document &&
    window.document.createElement
  );
  function f(h, p, g) {
    if (typeof h != "function")
      throw new Error("Expected reducePropsToState to be a function.");
    if (typeof p != "function")
      throw new Error("Expected handleStateChangeOnClient to be a function.");
    if (typeof g < "u" && typeof g != "function")
      throw new Error(
        "Expected mapStateOnServer to either be undefined or a function."
      );
    function y(m) {
      return m.displayName || m.name || "Component";
    }
    return function (x) {
      if (typeof x != "function")
        throw new Error("Expected WrappedComponent to be a React component.");
      var T = [],
        R;
      function P() {
        (R = h(
          T.map(function (N) {
            return N.props;
          })
        )),
          C.canUseDOM ? p(R) : g && (R = g(R));
      }
      var C = (function (N) {
        l(D, N);
        function D() {
          return N.apply(this, arguments) || this;
        }
        (D.peek = function () {
          return R;
        }),
          (D.rewind = function () {
            if (D.canUseDOM)
              throw new Error(
                "You may only call rewind() on the server. Call peek() to read the current state."
              );
            var $ = R;
            return (R = void 0), (T = []), $;
          });
        var j = D.prototype;
        return (
          (j.UNSAFE_componentWillMount = function () {
            T.push(this), P();
          }),
          (j.componentDidUpdate = function () {
            P();
          }),
          (j.componentWillUnmount = function () {
            var $ = T.indexOf(this);
            T.splice($, 1), P();
          }),
          (j.render = function () {
            return o.createElement(x, this.props);
          }),
          D
        );
      })(r.PureComponent);
      return (
        s(C, "displayName", "SideEffect(" + y(x) + ")"), s(C, "canUseDOM", c), C
      );
    };
  }
  return (au = f), au;
}
var gw = mw();
const yw = br(gw);
var lu, _h;
function vw() {
  if (_h) return lu;
  _h = 1;
  var n = typeof Element < "u",
    r = typeof Map == "function",
    o = typeof Set == "function",
    s = typeof ArrayBuffer == "function" && !!ArrayBuffer.isView;
  function l(c, f) {
    if (c === f) return !0;
    if (c && f && typeof c == "object" && typeof f == "object") {
      if (c.constructor !== f.constructor) return !1;
      var h, p, g;
      if (Array.isArray(c)) {
        if (((h = c.length), h != f.length)) return !1;
        for (p = h; p-- !== 0; ) if (!l(c[p], f[p])) return !1;
        return !0;
      }
      var y;
      if (r && c instanceof Map && f instanceof Map) {
        if (c.size !== f.size) return !1;
        for (y = c.entries(); !(p = y.next()).done; )
          if (!f.has(p.value[0])) return !1;
        for (y = c.entries(); !(p = y.next()).done; )
          if (!l(p.value[1], f.get(p.value[0]))) return !1;
        return !0;
      }
      if (o && c instanceof Set && f instanceof Set) {
        if (c.size !== f.size) return !1;
        for (y = c.entries(); !(p = y.next()).done; )
          if (!f.has(p.value[0])) return !1;
        return !0;
      }
      if (s && ArrayBuffer.isView(c) && ArrayBuffer.isView(f)) {
        if (((h = c.length), h != f.length)) return !1;
        for (p = h; p-- !== 0; ) if (c[p] !== f[p]) return !1;
        return !0;
      }
      if (c.constructor === RegExp)
        return c.source === f.source && c.flags === f.flags;
      if (
        c.valueOf !== Object.prototype.valueOf &&
        typeof c.valueOf == "function" &&
        typeof f.valueOf == "function"
      )
        return c.valueOf() === f.valueOf();
      if (
        c.toString !== Object.prototype.toString &&
        typeof c.toString == "function" &&
        typeof f.toString == "function"
      )
        return c.toString() === f.toString();
      if (((g = Object.keys(c)), (h = g.length), h !== Object.keys(f).length))
        return !1;
      for (p = h; p-- !== 0; )
        if (!Object.prototype.hasOwnProperty.call(f, g[p])) return !1;
      if (n && c instanceof Element) return !1;
      for (p = h; p-- !== 0; )
        if (
          !(
            (g[p] === "_owner" || g[p] === "__v" || g[p] === "__o") &&
            c.$$typeof
          ) &&
          !l(c[g[p]], f[g[p]])
        )
          return !1;
      return !0;
    }
    return c !== c && f !== f;
  }
  return (
    (lu = function (f, h) {
      try {
        return l(f, h);
      } catch (p) {
        if ((p.message || "").match(/stack|recursion/i))
          return (
            console.warn("react-fast-compare cannot handle circular refs"), !1
          );
        throw p;
      }
    }),
    lu
  );
}
var xw = vw();
const ww = br(xw);
var uu, Dh;
function Sw() {
  if (Dh) return uu;
  Dh = 1;
  var n = Object.getOwnPropertySymbols,
    r = Object.prototype.hasOwnProperty,
    o = Object.prototype.propertyIsEnumerable;
  function s(c) {
    if (c == null)
      throw new TypeError(
        "Object.assign cannot be called with null or undefined"
      );
    return Object(c);
  }
  function l() {
    try {
      if (!Object.assign) return !1;
      var c = new String("abc");
      if (((c[5] = "de"), Object.getOwnPropertyNames(c)[0] === "5")) return !1;
      for (var f = {}, h = 0; h < 10; h++) f["_" + String.fromCharCode(h)] = h;
      var p = Object.getOwnPropertyNames(f).map(function (y) {
        return f[y];
      });
      if (p.join("") !== "0123456789") return !1;
      var g = {};
      return (
        "abcdefghijklmnopqrst".split("").forEach(function (y) {
          g[y] = y;
        }),
        Object.keys(Object.assign({}, g)).join("") === "abcdefghijklmnopqrst"
      );
    } catch {
      return !1;
    }
  }
  return (
    (uu = l()
      ? Object.assign
      : function (c, f) {
          for (var h, p = s(c), g, y = 1; y < arguments.length; y++) {
            h = Object(arguments[y]);
            for (var m in h) r.call(h, m) && (p[m] = h[m]);
            if (n) {
              g = n(h);
              for (var x = 0; x < g.length; x++)
                o.call(h, g[x]) && (p[g[x]] = h[g[x]]);
            }
          }
          return p;
        }),
    uu
  );
}
var Tw = Sw();
const Ew = br(Tw);
var Rr = {
    BODY: "bodyAttributes",
    HTML: "htmlAttributes",
    TITLE: "titleAttributes",
  },
  de = {
    BASE: "base",
    BODY: "body",
    HEAD: "head",
    HTML: "html",
    LINK: "link",
    META: "meta",
    NOSCRIPT: "noscript",
    SCRIPT: "script",
    STYLE: "style",
    TITLE: "title",
  };
Object.keys(de).map(function (n) {
  return de[n];
});
var Ne = {
    CHARSET: "charset",
    CSS_TEXT: "cssText",
    HREF: "href",
    HTTPEQUIV: "http-equiv",
    INNER_HTML: "innerHTML",
    ITEM_PROP: "itemprop",
    NAME: "name",
    PROPERTY: "property",
    REL: "rel",
    SRC: "src",
    TARGET: "target",
  },
  Zs = {
    accesskey: "accessKey",
    charset: "charSet",
    class: "className",
    contenteditable: "contentEditable",
    contextmenu: "contextMenu",
    "http-equiv": "httpEquiv",
    itemprop: "itemProp",
    tabindex: "tabIndex",
  },
  go = {
    DEFAULT_TITLE: "defaultTitle",
    DEFER: "defer",
    ENCODE_SPECIAL_CHARACTERS: "encodeSpecialCharacters",
    ON_CHANGE_CLIENT_STATE: "onChangeClientState",
    TITLE_TEMPLATE: "titleTemplate",
  },
  Cw = Object.keys(Zs).reduce(function (n, r) {
    return (n[Zs[r]] = r), n;
  }, {}),
  kw = [de.NOSCRIPT, de.SCRIPT, de.STYLE],
  Qt = "data-react-helmet",
  Pw =
    typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
      ? function (n) {
          return typeof n;
        }
      : function (n) {
          return n &&
            typeof Symbol == "function" &&
            n.constructor === Symbol &&
            n !== Symbol.prototype
            ? "symbol"
            : typeof n;
        },
  Rw = function (n, r) {
    if (!(n instanceof r))
      throw new TypeError("Cannot call a class as a function");
  },
  Aw = (function () {
    function n(r, o) {
      for (var s = 0; s < o.length; s++) {
        var l = o[s];
        (l.enumerable = l.enumerable || !1),
          (l.configurable = !0),
          "value" in l && (l.writable = !0),
          Object.defineProperty(r, l.key, l);
      }
    }
    return function (r, o, s) {
      return o && n(r.prototype, o), s && n(r, s), r;
    };
  })(),
  wt =
    Object.assign ||
    function (n) {
      for (var r = 1; r < arguments.length; r++) {
        var o = arguments[r];
        for (var s in o)
          Object.prototype.hasOwnProperty.call(o, s) && (n[s] = o[s]);
      }
      return n;
    },
  bw = function (n, r) {
    if (typeof r != "function" && r !== null)
      throw new TypeError(
        "Super expression must either be null or a function, not " + typeof r
      );
    (n.prototype = Object.create(r && r.prototype, {
      constructor: { value: n, enumerable: !1, writable: !0, configurable: !0 },
    })),
      r &&
        (Object.setPrototypeOf
          ? Object.setPrototypeOf(n, r)
          : (n.__proto__ = r));
  },
  jh = function (n, r) {
    var o = {};
    for (var s in n)
      r.indexOf(s) >= 0 ||
        (Object.prototype.hasOwnProperty.call(n, s) && (o[s] = n[s]));
    return o;
  },
  Nw = function (n, r) {
    if (!n)
      throw new ReferenceError(
        "this hasn't been initialised - super() hasn't been called"
      );
    return r && (typeof r == "object" || typeof r == "function") ? r : n;
  },
  Au = function (r) {
    var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
    return o === !1
      ? String(r)
      : String(r)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#x27;");
  },
  Lw = function (r) {
    var o = li(r, de.TITLE),
      s = li(r, go.TITLE_TEMPLATE);
    if (s && o)
      return s.replace(/%s/g, function () {
        return Array.isArray(o) ? o.join("") : o;
      });
    var l = li(r, go.DEFAULT_TITLE);
    return o || l || void 0;
  },
  Mw = function (r) {
    return li(r, go.ON_CHANGE_CLIENT_STATE) || function () {};
  },
  cu = function (r, o) {
    return o
      .filter(function (s) {
        return typeof s[r] < "u";
      })
      .map(function (s) {
        return s[r];
      })
      .reduce(function (s, l) {
        return wt({}, s, l);
      }, {});
  },
  _w = function (r, o) {
    return o
      .filter(function (s) {
        return typeof s[de.BASE] < "u";
      })
      .map(function (s) {
        return s[de.BASE];
      })
      .reverse()
      .reduce(function (s, l) {
        if (!s.length)
          for (var c = Object.keys(l), f = 0; f < c.length; f++) {
            var h = c[f],
              p = h.toLowerCase();
            if (r.indexOf(p) !== -1 && l[p]) return s.concat(l);
          }
        return s;
      }, []);
  },
  io = function (r, o, s) {
    var l = {};
    return s
      .filter(function (c) {
        return Array.isArray(c[r])
          ? !0
          : (typeof c[r] < "u" &&
              Iw(
                "Helmet: " +
                  r +
                  ' should be of type "Array". Instead found type "' +
                  Pw(c[r]) +
                  '"'
              ),
            !1);
      })
      .map(function (c) {
        return c[r];
      })
      .reverse()
      .reduce(function (c, f) {
        var h = {};
        f.filter(function (x) {
          for (var T = void 0, R = Object.keys(x), P = 0; P < R.length; P++) {
            var C = R[P],
              N = C.toLowerCase();
            o.indexOf(N) !== -1 &&
              !(T === Ne.REL && x[T].toLowerCase() === "canonical") &&
              !(N === Ne.REL && x[N].toLowerCase() === "stylesheet") &&
              (T = N),
              o.indexOf(C) !== -1 &&
                (C === Ne.INNER_HTML ||
                  C === Ne.CSS_TEXT ||
                  C === Ne.ITEM_PROP) &&
                (T = C);
          }
          if (!T || !x[T]) return !1;
          var D = x[T].toLowerCase();
          return (
            l[T] || (l[T] = {}),
            h[T] || (h[T] = {}),
            l[T][D] ? !1 : ((h[T][D] = !0), !0)
          );
        })
          .reverse()
          .forEach(function (x) {
            return c.push(x);
          });
        for (var p = Object.keys(h), g = 0; g < p.length; g++) {
          var y = p[g],
            m = Ew({}, l[y], h[y]);
          l[y] = m;
        }
        return c;
      }, [])
      .reverse();
  },
  li = function (r, o) {
    for (var s = r.length - 1; s >= 0; s--) {
      var l = r[s];
      if (l.hasOwnProperty(o)) return l[o];
    }
    return null;
  },
  Dw = function (r) {
    return {
      baseTag: _w([Ne.HREF, Ne.TARGET], r),
      bodyAttributes: cu(Rr.BODY, r),
      defer: li(r, go.DEFER),
      encode: li(r, go.ENCODE_SPECIAL_CHARACTERS),
      htmlAttributes: cu(Rr.HTML, r),
      linkTags: io(de.LINK, [Ne.REL, Ne.HREF], r),
      metaTags: io(
        de.META,
        [Ne.NAME, Ne.CHARSET, Ne.HTTPEQUIV, Ne.PROPERTY, Ne.ITEM_PROP],
        r
      ),
      noscriptTags: io(de.NOSCRIPT, [Ne.INNER_HTML], r),
      onChangeClientState: Mw(r),
      scriptTags: io(de.SCRIPT, [Ne.SRC, Ne.INNER_HTML], r),
      styleTags: io(de.STYLE, [Ne.CSS_TEXT], r),
      title: Lw(r),
      titleAttributes: cu(Rr.TITLE, r),
    };
  },
  bu = (function () {
    var n = Date.now();
    return function (r) {
      var o = Date.now();
      o - n > 16
        ? ((n = o), r(o))
        : setTimeout(function () {
            bu(r);
          }, 0);
    };
  })(),
  Oh = function (r) {
    return clearTimeout(r);
  },
  jw =
    typeof window < "u"
      ? (window.requestAnimationFrame &&
          window.requestAnimationFrame.bind(window)) ||
        window.webkitRequestAnimationFrame ||
        window.mozRequestAnimationFrame ||
        bu
      : global.requestAnimationFrame || bu,
  Ow =
    typeof window < "u"
      ? window.cancelAnimationFrame ||
        window.webkitCancelAnimationFrame ||
        window.mozCancelAnimationFrame ||
        Oh
      : global.cancelAnimationFrame || Oh,
  Iw = function (r) {
    return console && typeof console.warn == "function" && console.warn(r);
  },
  oo = null,
  Vw = function (r) {
    oo && Ow(oo),
      r.defer
        ? (oo = jw(function () {
            Ih(r, function () {
              oo = null;
            });
          }))
        : (Ih(r), (oo = null));
  },
  Ih = function (r, o) {
    var s = r.baseTag,
      l = r.bodyAttributes,
      c = r.htmlAttributes,
      f = r.linkTags,
      h = r.metaTags,
      p = r.noscriptTags,
      g = r.onChangeClientState,
      y = r.scriptTags,
      m = r.styleTags,
      x = r.title,
      T = r.titleAttributes;
    Nu(de.BODY, l), Nu(de.HTML, c), Fw(x, T);
    var R = {
        baseTag: ni(de.BASE, s),
        linkTags: ni(de.LINK, f),
        metaTags: ni(de.META, h),
        noscriptTags: ni(de.NOSCRIPT, p),
        scriptTags: ni(de.SCRIPT, y),
        styleTags: ni(de.STYLE, m),
      },
      P = {},
      C = {};
    Object.keys(R).forEach(function (N) {
      var D = R[N],
        j = D.newTags,
        W = D.oldTags;
      j.length && (P[N] = j), W.length && (C[N] = R[N].oldTags);
    }),
      o && o(),
      g(r, P, C);
  },
  Sm = function (r) {
    return Array.isArray(r) ? r.join("") : r;
  },
  Fw = function (r, o) {
    typeof r < "u" && document.title !== r && (document.title = Sm(r)),
      Nu(de.TITLE, o);
  },
  Nu = function (r, o) {
    var s = document.getElementsByTagName(r)[0];
    if (s) {
      for (
        var l = s.getAttribute(Qt),
          c = l ? l.split(",") : [],
          f = [].concat(c),
          h = Object.keys(o),
          p = 0;
        p < h.length;
        p++
      ) {
        var g = h[p],
          y = o[g] || "";
        s.getAttribute(g) !== y && s.setAttribute(g, y),
          c.indexOf(g) === -1 && c.push(g);
        var m = f.indexOf(g);
        m !== -1 && f.splice(m, 1);
      }
      for (var x = f.length - 1; x >= 0; x--) s.removeAttribute(f[x]);
      c.length === f.length
        ? s.removeAttribute(Qt)
        : s.getAttribute(Qt) !== h.join(",") && s.setAttribute(Qt, h.join(","));
    }
  },
  ni = function (r, o) {
    var s = document.head || document.querySelector(de.HEAD),
      l = s.querySelectorAll(r + "[" + Qt + "]"),
      c = Array.prototype.slice.call(l),
      f = [],
      h = void 0;
    return (
      o &&
        o.length &&
        o.forEach(function (p) {
          var g = document.createElement(r);
          for (var y in p)
            if (p.hasOwnProperty(y))
              if (y === Ne.INNER_HTML) g.innerHTML = p.innerHTML;
              else if (y === Ne.CSS_TEXT)
                g.styleSheet
                  ? (g.styleSheet.cssText = p.cssText)
                  : g.appendChild(document.createTextNode(p.cssText));
              else {
                var m = typeof p[y] > "u" ? "" : p[y];
                g.setAttribute(y, m);
              }
          g.setAttribute(Qt, "true"),
            c.some(function (x, T) {
              return (h = T), g.isEqualNode(x);
            })
              ? c.splice(h, 1)
              : f.push(g);
        }),
      c.forEach(function (p) {
        return p.parentNode.removeChild(p);
      }),
      f.forEach(function (p) {
        return s.appendChild(p);
      }),
      { oldTags: c, newTags: f }
    );
  },
  Tm = function (r) {
    return Object.keys(r).reduce(function (o, s) {
      var l = typeof r[s] < "u" ? s + '="' + r[s] + '"' : "" + s;
      return o ? o + " " + l : l;
    }, "");
  },
  Bw = function (r, o, s, l) {
    var c = Tm(s),
      f = Sm(o);
    return c
      ? "<" + r + " " + Qt + '="true" ' + c + ">" + Au(f, l) + "</" + r + ">"
      : "<" + r + " " + Qt + '="true">' + Au(f, l) + "</" + r + ">";
  },
  zw = function (r, o, s) {
    return o.reduce(function (l, c) {
      var f = Object.keys(c)
          .filter(function (g) {
            return !(g === Ne.INNER_HTML || g === Ne.CSS_TEXT);
          })
          .reduce(function (g, y) {
            var m = typeof c[y] > "u" ? y : y + '="' + Au(c[y], s) + '"';
            return g ? g + " " + m : m;
          }, ""),
        h = c.innerHTML || c.cssText || "",
        p = kw.indexOf(r) === -1;
      return (
        l +
        "<" +
        r +
        " " +
        Qt +
        '="true" ' +
        f +
        (p ? "/>" : ">" + h + "</" + r + ">")
      );
    }, "");
  },
  Em = function (r) {
    var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    return Object.keys(r).reduce(function (s, l) {
      return (s[Zs[l] || l] = r[l]), s;
    }, o);
  },
  Uw = function (r) {
    var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    return Object.keys(r).reduce(function (s, l) {
      return (s[Cw[l] || l] = r[l]), s;
    }, o);
  },
  $w = function (r, o, s) {
    var l,
      c = ((l = { key: o }), (l[Qt] = !0), l),
      f = Em(s, c);
    return [U.createElement(de.TITLE, f, o)];
  },
  Hw = function (r, o) {
    return o.map(function (s, l) {
      var c,
        f = ((c = { key: l }), (c[Qt] = !0), c);
      return (
        Object.keys(s).forEach(function (h) {
          var p = Zs[h] || h;
          if (p === Ne.INNER_HTML || p === Ne.CSS_TEXT) {
            var g = s.innerHTML || s.cssText;
            f.dangerouslySetInnerHTML = { __html: g };
          } else f[p] = s[h];
        }),
        U.createElement(r, f)
      );
    });
  },
  Sn = function (r, o, s) {
    switch (r) {
      case de.TITLE:
        return {
          toComponent: function () {
            return $w(r, o.title, o.titleAttributes);
          },
          toString: function () {
            return Bw(r, o.title, o.titleAttributes, s);
          },
        };
      case Rr.BODY:
      case Rr.HTML:
        return {
          toComponent: function () {
            return Em(o);
          },
          toString: function () {
            return Tm(o);
          },
        };
      default:
        return {
          toComponent: function () {
            return Hw(r, o);
          },
          toString: function () {
            return zw(r, o, s);
          },
        };
    }
  },
  Cm = function (r) {
    var o = r.baseTag,
      s = r.bodyAttributes,
      l = r.encode,
      c = r.htmlAttributes,
      f = r.linkTags,
      h = r.metaTags,
      p = r.noscriptTags,
      g = r.scriptTags,
      y = r.styleTags,
      m = r.title,
      x = m === void 0 ? "" : m,
      T = r.titleAttributes;
    return {
      base: Sn(de.BASE, o, l),
      bodyAttributes: Sn(Rr.BODY, s, l),
      htmlAttributes: Sn(Rr.HTML, c, l),
      link: Sn(de.LINK, f, l),
      meta: Sn(de.META, h, l),
      noscript: Sn(de.NOSCRIPT, p, l),
      script: Sn(de.SCRIPT, g, l),
      style: Sn(de.STYLE, y, l),
      title: Sn(de.TITLE, { title: x, titleAttributes: T }, l),
    };
  },
  Ww = function (r) {
    var o, s;
    return (
      (s = o =
        (function (l) {
          bw(c, l);
          function c() {
            return Rw(this, c), Nw(this, l.apply(this, arguments));
          }
          return (
            (c.prototype.shouldComponentUpdate = function (h) {
              return !ww(this.props, h);
            }),
            (c.prototype.mapNestedChildrenToProps = function (h, p) {
              if (!p) return null;
              switch (h.type) {
                case de.SCRIPT:
                case de.NOSCRIPT:
                  return { innerHTML: p };
                case de.STYLE:
                  return { cssText: p };
              }
              throw new Error(
                "<" +
                  h.type +
                  " /> elements are self-closing and can not contain children. Refer to our API for more information."
              );
            }),
            (c.prototype.flattenArrayTypeChildren = function (h) {
              var p,
                g = h.child,
                y = h.arrayTypeChildren,
                m = h.newChildProps,
                x = h.nestedChildren;
              return wt(
                {},
                y,
                ((p = {}),
                (p[g.type] = [].concat(y[g.type] || [], [
                  wt({}, m, this.mapNestedChildrenToProps(g, x)),
                ])),
                p)
              );
            }),
            (c.prototype.mapObjectTypeChildren = function (h) {
              var p,
                g,
                y = h.child,
                m = h.newProps,
                x = h.newChildProps,
                T = h.nestedChildren;
              switch (y.type) {
                case de.TITLE:
                  return wt(
                    {},
                    m,
                    ((p = {}),
                    (p[y.type] = T),
                    (p.titleAttributes = wt({}, x)),
                    p)
                  );
                case de.BODY:
                  return wt({}, m, { bodyAttributes: wt({}, x) });
                case de.HTML:
                  return wt({}, m, { htmlAttributes: wt({}, x) });
              }
              return wt({}, m, ((g = {}), (g[y.type] = wt({}, x)), g));
            }),
            (c.prototype.mapArrayTypeChildrenToProps = function (h, p) {
              var g = wt({}, p);
              return (
                Object.keys(h).forEach(function (y) {
                  var m;
                  g = wt({}, g, ((m = {}), (m[y] = h[y]), m));
                }),
                g
              );
            }),
            (c.prototype.warnOnInvalidChildren = function (h, p) {
              return !0;
            }),
            (c.prototype.mapChildrenToProps = function (h, p) {
              var g = this,
                y = {};
              return (
                U.Children.forEach(h, function (m) {
                  if (!(!m || !m.props)) {
                    var x = m.props,
                      T = x.children,
                      R = jh(x, ["children"]),
                      P = Uw(R);
                    switch ((g.warnOnInvalidChildren(m, T), m.type)) {
                      case de.LINK:
                      case de.META:
                      case de.NOSCRIPT:
                      case de.SCRIPT:
                      case de.STYLE:
                        y = g.flattenArrayTypeChildren({
                          child: m,
                          arrayTypeChildren: y,
                          newChildProps: P,
                          nestedChildren: T,
                        });
                        break;
                      default:
                        p = g.mapObjectTypeChildren({
                          child: m,
                          newProps: p,
                          newChildProps: P,
                          nestedChildren: T,
                        });
                        break;
                    }
                  }
                }),
                (p = this.mapArrayTypeChildrenToProps(y, p)),
                p
              );
            }),
            (c.prototype.render = function () {
              var h = this.props,
                p = h.children,
                g = jh(h, ["children"]),
                y = wt({}, g);
              return (
                p && (y = this.mapChildrenToProps(p, y)), U.createElement(r, y)
              );
            }),
            Aw(c, null, [
              {
                key: "canUseDOM",
                set: function (h) {
                  r.canUseDOM = h;
                },
              },
            ]),
            c
          );
        })(U.Component)),
      (o.propTypes = {
        base: be.object,
        bodyAttributes: be.object,
        children: be.oneOfType([be.arrayOf(be.node), be.node]),
        defaultTitle: be.string,
        defer: be.bool,
        encodeSpecialCharacters: be.bool,
        htmlAttributes: be.object,
        link: be.arrayOf(be.object),
        meta: be.arrayOf(be.object),
        noscript: be.arrayOf(be.object),
        onChangeClientState: be.func,
        script: be.arrayOf(be.object),
        style: be.arrayOf(be.object),
        title: be.string,
        titleAttributes: be.object,
        titleTemplate: be.string,
      }),
      (o.defaultProps = { defer: !0, encodeSpecialCharacters: !0 }),
      (o.peek = r.peek),
      (o.rewind = function () {
        var l = r.rewind();
        return (
          l ||
            (l = Cm({
              baseTag: [],
              bodyAttributes: {},
              htmlAttributes: {},
              linkTags: [],
              metaTags: [],
              noscriptTags: [],
              scriptTags: [],
              styleTags: [],
              title: "",
              titleAttributes: {},
            })),
          l
        );
      }),
      s
    );
  },
  Kw = function () {
    return null;
  },
  Gw = yw(Dw, Vw, Cm)(Kw),
  Lu = Ww(Gw);
Lu.renderStatic = Lu.rewind;
const km = b.createContext({});
function Yw(n) {
  const r = b.useRef(null);
  return r.current === null && (r.current = n()), r.current;
}
const tc = b.createContext(null),
  Pm = b.createContext({
    transformPagePoint: (n) => n,
    isStatic: !1,
    reducedMotion: "never",
  });
function Xw(n = !0) {
  const r = b.useContext(tc);
  if (r === null) return [!0, null];
  const { isPresent: o, onExitComplete: s, register: l } = r,
    c = b.useId();
  b.useEffect(() => {
    n && l(c);
  }, [n]);
  const f = b.useCallback(() => n && s && s(c), [c, s, n]);
  return !o && s ? [!1, f] : [!0];
}
const nc = typeof window < "u",
  Qw = nc ? b.useLayoutEffect : b.useEffect,
  At = (n) => n;
let Rm = At;
function rc(n) {
  let r;
  return () => (r === void 0 && (r = n()), r);
}
const ui = (n, r, o) => {
    const s = r - n;
    return s === 0 ? 1 : (o - n) / s;
  },
  En = (n) => n * 1e3,
  Cn = (n) => n / 1e3,
  qw = { useManualTiming: !1 };
function Zw(n) {
  let r = new Set(),
    o = new Set(),
    s = !1,
    l = !1;
  const c = new WeakSet();
  let f = { delta: 0, timestamp: 0, isProcessing: !1 };
  function h(g) {
    c.has(g) && (p.schedule(g), n()), g(f);
  }
  const p = {
    schedule: (g, y = !1, m = !1) => {
      const T = m && s ? r : o;
      return y && c.add(g), T.has(g) || T.add(g), g;
    },
    cancel: (g) => {
      o.delete(g), c.delete(g);
    },
    process: (g) => {
      if (((f = g), s)) {
        l = !0;
        return;
      }
      (s = !0),
        ([r, o] = [o, r]),
        r.forEach(h),
        r.clear(),
        (s = !1),
        l && ((l = !1), p.process(g));
    },
  };
  return p;
}
const $s = [
    "read",
    "resolveKeyframes",
    "update",
    "preRender",
    "render",
    "postRender",
  ],
  Jw = 40;
function Am(n, r) {
  let o = !1,
    s = !0;
  const l = { delta: 0, timestamp: 0, isProcessing: !1 },
    c = () => (o = !0),
    f = $s.reduce((N, D) => ((N[D] = Zw(c)), N), {}),
    {
      read: h,
      resolveKeyframes: p,
      update: g,
      preRender: y,
      render: m,
      postRender: x,
    } = f,
    T = () => {
      const N = performance.now();
      (o = !1),
        (l.delta = s ? 1e3 / 60 : Math.max(Math.min(N - l.timestamp, Jw), 1)),
        (l.timestamp = N),
        (l.isProcessing = !0),
        h.process(l),
        p.process(l),
        g.process(l),
        y.process(l),
        m.process(l),
        x.process(l),
        (l.isProcessing = !1),
        o && r && ((s = !1), n(T));
    },
    R = () => {
      (o = !0), (s = !0), l.isProcessing || n(T);
    };
  return {
    schedule: $s.reduce((N, D) => {
      const j = f[D];
      return (N[D] = (W, $ = !1, Z = !1) => (o || R(), j.schedule(W, $, Z))), N;
    }, {}),
    cancel: (N) => {
      for (let D = 0; D < $s.length; D++) f[$s[D]].cancel(N);
    },
    state: l,
    steps: f,
  };
}
const {
    schedule: Re,
    cancel: nr,
    state: it,
    steps: fu,
  } = Am(typeof requestAnimationFrame < "u" ? requestAnimationFrame : At, !0),
  bm = b.createContext({ strict: !1 }),
  Vh = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  },
  ci = {};
for (const n in Vh) ci[n] = { isEnabled: (r) => Vh[n].some((o) => !!r[o]) };
function e1(n) {
  for (const r in n) ci[r] = { ...ci[r], ...n[r] };
}
const t1 = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport",
]);
function Js(n) {
  return (
    n.startsWith("while") ||
    (n.startsWith("drag") && n !== "draggable") ||
    n.startsWith("layout") ||
    n.startsWith("onTap") ||
    n.startsWith("onPan") ||
    n.startsWith("onLayout") ||
    t1.has(n)
  );
}
let Nm = (n) => !Js(n);
function n1(n) {
  n && (Nm = (r) => (r.startsWith("on") ? !Js(r) : n(r)));
}
try {
  n1(require("@emotion/is-prop-valid").default);
} catch {}
function r1(n, r, o) {
  const s = {};
  for (const l in n)
    (l === "values" && typeof n.values == "object") ||
      ((Nm(l) ||
        (o === !0 && Js(l)) ||
        (!r && !Js(l)) ||
        (n.draggable && l.startsWith("onDrag"))) &&
        (s[l] = n[l]));
  return s;
}
function i1(n) {
  if (typeof Proxy > "u") return n;
  const r = new Map(),
    o = (...s) => n(...s);
  return new Proxy(o, {
    get: (s, l) =>
      l === "create" ? n : (r.has(l) || r.set(l, n(l)), r.get(l)),
  });
}
const ua = b.createContext({});
function yo(n) {
  return typeof n == "string" || Array.isArray(n);
}
function ca(n) {
  return n !== null && typeof n == "object" && typeof n.start == "function";
}
const ic = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  oc = ["initial", ...ic];
function fa(n) {
  return ca(n.animate) || oc.some((r) => yo(n[r]));
}
function Lm(n) {
  return !!(fa(n) || n.variants);
}
function o1(n, r) {
  if (fa(n)) {
    const { initial: o, animate: s } = n;
    return {
      initial: o === !1 || yo(o) ? o : void 0,
      animate: yo(s) ? s : void 0,
    };
  }
  return n.inherit !== !1 ? r : {};
}
function s1(n) {
  const { initial: r, animate: o } = o1(n, b.useContext(ua));
  return b.useMemo(() => ({ initial: r, animate: o }), [Fh(r), Fh(o)]);
}
function Fh(n) {
  return Array.isArray(n) ? n.join(" ") : n;
}
const a1 = Symbol.for("motionComponentSymbol");
function ri(n) {
  return (
    n &&
    typeof n == "object" &&
    Object.prototype.hasOwnProperty.call(n, "current")
  );
}
function l1(n, r, o) {
  return b.useCallback(
    (s) => {
      s && n.onMount && n.onMount(s),
        r && (s ? r.mount(s) : r.unmount()),
        o && (typeof o == "function" ? o(s) : ri(o) && (o.current = s));
    },
    [r]
  );
}
const sc = (n) => n.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
  u1 = "framerAppearId",
  Mm = "data-" + sc(u1),
  { schedule: ac } = Am(queueMicrotask, !1),
  _m = b.createContext({});
function c1(n, r, o, s, l) {
  var c, f;
  const { visualElement: h } = b.useContext(ua),
    p = b.useContext(bm),
    g = b.useContext(tc),
    y = b.useContext(Pm).reducedMotion,
    m = b.useRef(null);
  (s = s || p.renderer),
    !m.current &&
      s &&
      (m.current = s(n, {
        visualState: r,
        parent: h,
        props: o,
        presenceContext: g,
        blockInitialAnimation: g ? g.initial === !1 : !1,
        reducedMotionConfig: y,
      }));
  const x = m.current,
    T = b.useContext(_m);
  x &&
    !x.projection &&
    l &&
    (x.type === "html" || x.type === "svg") &&
    f1(m.current, o, l, T);
  const R = b.useRef(!1);
  b.useInsertionEffect(() => {
    x && R.current && x.update(o, g);
  });
  const P = o[Mm],
    C = b.useRef(
      !!P &&
        !(
          !((c = window.MotionHandoffIsComplete) === null || c === void 0) &&
          c.call(window, P)
        ) &&
        ((f = window.MotionHasOptimisedAnimation) === null || f === void 0
          ? void 0
          : f.call(window, P))
    );
  return (
    Qw(() => {
      x &&
        ((R.current = !0),
        (window.MotionIsMounted = !0),
        x.updateFeatures(),
        ac.render(x.render),
        C.current && x.animationState && x.animationState.animateChanges());
    }),
    b.useEffect(() => {
      x &&
        (!C.current && x.animationState && x.animationState.animateChanges(),
        C.current &&
          (queueMicrotask(() => {
            var N;
            (N = window.MotionHandoffMarkAsComplete) === null ||
              N === void 0 ||
              N.call(window, P);
          }),
          (C.current = !1)));
    }),
    x
  );
}
function f1(n, r, o, s) {
  const {
    layoutId: l,
    layout: c,
    drag: f,
    dragConstraints: h,
    layoutScroll: p,
    layoutRoot: g,
  } = r;
  (n.projection = new o(
    n.latestValues,
    r["data-framer-portal-id"] ? void 0 : Dm(n.parent)
  )),
    n.projection.setOptions({
      layoutId: l,
      layout: c,
      alwaysMeasureLayout: !!f || (h && ri(h)),
      visualElement: n,
      animationType: typeof c == "string" ? c : "both",
      initialPromotionConfig: s,
      layoutScroll: p,
      layoutRoot: g,
    });
}
function Dm(n) {
  if (n) return n.options.allowProjection !== !1 ? n.projection : Dm(n.parent);
}
function d1({
  preloadedFeatures: n,
  createVisualElement: r,
  useRender: o,
  useVisualState: s,
  Component: l,
}) {
  var c, f;
  n && e1(n);
  function h(g, y) {
    let m;
    const x = { ...b.useContext(Pm), ...g, layoutId: h1(g) },
      { isStatic: T } = x,
      R = s1(g),
      P = s(g, T);
    if (!T && nc) {
      p1();
      const C = m1(x);
      (m = C.MeasureLayout),
        (R.visualElement = c1(l, P, x, r, C.ProjectionNode));
    }
    return _.jsxs(ua.Provider, {
      value: R,
      children: [
        m && R.visualElement
          ? _.jsx(m, { visualElement: R.visualElement, ...x })
          : null,
        o(l, g, l1(P, R.visualElement, y), P, T, R.visualElement),
      ],
    });
  }
  h.displayName = `motion.${
    typeof l == "string"
      ? l
      : `create(${
          (f = (c = l.displayName) !== null && c !== void 0 ? c : l.name) !==
            null && f !== void 0
            ? f
            : ""
        })`
  }`;
  const p = b.forwardRef(h);
  return (p[a1] = l), p;
}
function h1({ layoutId: n }) {
  const r = b.useContext(km).id;
  return r && n !== void 0 ? r + "-" + n : n;
}
function p1(n, r) {
  b.useContext(bm).strict;
}
function m1(n) {
  const { drag: r, layout: o } = ci;
  if (!r && !o) return {};
  const s = { ...r, ...o };
  return {
    MeasureLayout:
      r?.isEnabled(n) || o?.isEnabled(n) ? s.MeasureLayout : void 0,
    ProjectionNode: s.ProjectionNode,
  };
}
const g1 = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function lc(n) {
  return typeof n != "string" || n.includes("-")
    ? !1
    : !!(g1.indexOf(n) > -1 || /[A-Z]/u.test(n));
}
function Bh(n) {
  const r = [{}, {}];
  return (
    n?.values.forEach((o, s) => {
      (r[0][s] = o.get()), (r[1][s] = o.getVelocity());
    }),
    r
  );
}
function uc(n, r, o, s) {
  if (typeof r == "function") {
    const [l, c] = Bh(s);
    r = r(o !== void 0 ? o : n.custom, l, c);
  }
  if (
    (typeof r == "string" && (r = n.variants && n.variants[r]),
    typeof r == "function")
  ) {
    const [l, c] = Bh(s);
    r = r(o !== void 0 ? o : n.custom, l, c);
  }
  return r;
}
const Mu = (n) => Array.isArray(n),
  y1 = (n) => !!(n && typeof n == "object" && n.mix && n.toValue),
  v1 = (n) => (Mu(n) ? n[n.length - 1] || 0 : n),
  ft = (n) => !!(n && n.getVelocity);
function Ys(n) {
  const r = ft(n) ? n.get() : n;
  return y1(r) ? r.toValue() : r;
}
function x1(
  { scrapeMotionValuesFromProps: n, createRenderState: r, onUpdate: o },
  s,
  l,
  c
) {
  const f = { latestValues: w1(s, l, c, n), renderState: r() };
  return (
    o &&
      ((f.onMount = (h) => o({ props: s, current: h, ...f })),
      (f.onUpdate = (h) => o(h))),
    f
  );
}
const jm = (n) => (r, o) => {
  const s = b.useContext(ua),
    l = b.useContext(tc),
    c = () => x1(n, r, s, l);
  return o ? c() : Yw(c);
};
function w1(n, r, o, s) {
  const l = {},
    c = s(n, {});
  for (const x in c) l[x] = Ys(c[x]);
  let { initial: f, animate: h } = n;
  const p = fa(n),
    g = Lm(n);
  r &&
    g &&
    !p &&
    n.inherit !== !1 &&
    (f === void 0 && (f = r.initial), h === void 0 && (h = r.animate));
  let y = o ? o.initial === !1 : !1;
  y = y || f === !1;
  const m = y ? h : f;
  if (m && typeof m != "boolean" && !ca(m)) {
    const x = Array.isArray(m) ? m : [m];
    for (let T = 0; T < x.length; T++) {
      const R = uc(n, x[T]);
      if (R) {
        const { transitionEnd: P, transition: C, ...N } = R;
        for (const D in N) {
          let j = N[D];
          if (Array.isArray(j)) {
            const W = y ? j.length - 1 : 0;
            j = j[W];
          }
          j !== null && (l[D] = j);
        }
        for (const D in P) l[D] = P[D];
      }
    }
  }
  return l;
}
const pi = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  Nr = new Set(pi),
  Om = (n) => (r) => typeof r == "string" && r.startsWith(n),
  Im = Om("--"),
  S1 = Om("var(--"),
  cc = (n) => (S1(n) ? T1.test(n.split("/*")[0].trim()) : !1),
  T1 =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
  Vm = (n, r) => (r && typeof n == "number" ? r.transform(n) : n),
  Pn = (n, r, o) => (o > r ? r : o < n ? n : o),
  mi = {
    test: (n) => typeof n == "number",
    parse: parseFloat,
    transform: (n) => n,
  },
  vo = { ...mi, transform: (n) => Pn(0, 1, n) },
  Hs = { ...mi, default: 1 },
  ko = (n) => ({
    test: (r) =>
      typeof r == "string" && r.endsWith(n) && r.split(" ").length === 1,
    parse: parseFloat,
    transform: (r) => `${r}${n}`,
  }),
  tr = ko("deg"),
  on = ko("%"),
  ae = ko("px"),
  E1 = ko("vh"),
  C1 = ko("vw"),
  zh = {
    ...on,
    parse: (n) => on.parse(n) / 100,
    transform: (n) => on.transform(n * 100),
  },
  k1 = {
    borderWidth: ae,
    borderTopWidth: ae,
    borderRightWidth: ae,
    borderBottomWidth: ae,
    borderLeftWidth: ae,
    borderRadius: ae,
    radius: ae,
    borderTopLeftRadius: ae,
    borderTopRightRadius: ae,
    borderBottomRightRadius: ae,
    borderBottomLeftRadius: ae,
    width: ae,
    maxWidth: ae,
    height: ae,
    maxHeight: ae,
    top: ae,
    right: ae,
    bottom: ae,
    left: ae,
    padding: ae,
    paddingTop: ae,
    paddingRight: ae,
    paddingBottom: ae,
    paddingLeft: ae,
    margin: ae,
    marginTop: ae,
    marginRight: ae,
    marginBottom: ae,
    marginLeft: ae,
    backgroundPositionX: ae,
    backgroundPositionY: ae,
  },
  P1 = {
    rotate: tr,
    rotateX: tr,
    rotateY: tr,
    rotateZ: tr,
    scale: Hs,
    scaleX: Hs,
    scaleY: Hs,
    scaleZ: Hs,
    skew: tr,
    skewX: tr,
    skewY: tr,
    distance: ae,
    translateX: ae,
    translateY: ae,
    translateZ: ae,
    x: ae,
    y: ae,
    z: ae,
    perspective: ae,
    transformPerspective: ae,
    opacity: vo,
    originX: zh,
    originY: zh,
    originZ: ae,
  },
  Uh = { ...mi, transform: Math.round },
  fc = {
    ...k1,
    ...P1,
    zIndex: Uh,
    size: ae,
    fillOpacity: vo,
    strokeOpacity: vo,
    numOctaves: Uh,
  },
  R1 = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  A1 = pi.length;
function b1(n, r, o) {
  let s = "",
    l = !0;
  for (let c = 0; c < A1; c++) {
    const f = pi[c],
      h = n[f];
    if (h === void 0) continue;
    let p = !0;
    if (
      (typeof h == "number"
        ? (p = h === (f.startsWith("scale") ? 1 : 0))
        : (p = parseFloat(h) === 0),
      !p || o)
    ) {
      const g = Vm(h, fc[f]);
      if (!p) {
        l = !1;
        const y = R1[f] || f;
        s += `${y}(${g}) `;
      }
      o && (r[f] = g);
    }
  }
  return (s = s.trim()), o ? (s = o(r, l ? "" : s)) : l && (s = "none"), s;
}
function dc(n, r, o) {
  const { style: s, vars: l, transformOrigin: c } = n;
  let f = !1,
    h = !1;
  for (const p in r) {
    const g = r[p];
    if (Nr.has(p)) {
      f = !0;
      continue;
    } else if (Im(p)) {
      l[p] = g;
      continue;
    } else {
      const y = Vm(g, fc[p]);
      p.startsWith("origin") ? ((h = !0), (c[p] = y)) : (s[p] = y);
    }
  }
  if (
    (r.transform ||
      (f || o
        ? (s.transform = b1(r, n.transform, o))
        : s.transform && (s.transform = "none")),
    h)
  ) {
    const { originX: p = "50%", originY: g = "50%", originZ: y = 0 } = c;
    s.transformOrigin = `${p} ${g} ${y}`;
  }
}
const N1 = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  L1 = { offset: "strokeDashoffset", array: "strokeDasharray" };
function M1(n, r, o = 1, s = 0, l = !0) {
  n.pathLength = 1;
  const c = l ? N1 : L1;
  n[c.offset] = ae.transform(-s);
  const f = ae.transform(r),
    h = ae.transform(o);
  n[c.array] = `${f} ${h}`;
}
function $h(n, r, o) {
  return typeof n == "string" ? n : ae.transform(r + o * n);
}
function _1(n, r, o) {
  const s = $h(r, n.x, n.width),
    l = $h(o, n.y, n.height);
  return `${s} ${l}`;
}
function hc(
  n,
  {
    attrX: r,
    attrY: o,
    attrScale: s,
    originX: l,
    originY: c,
    pathLength: f,
    pathSpacing: h = 1,
    pathOffset: p = 0,
    ...g
  },
  y,
  m
) {
  if ((dc(n, g, m), y)) {
    n.style.viewBox && (n.attrs.viewBox = n.style.viewBox);
    return;
  }
  (n.attrs = n.style), (n.style = {});
  const { attrs: x, style: T, dimensions: R } = n;
  x.transform && (R && (T.transform = x.transform), delete x.transform),
    R &&
      (l !== void 0 || c !== void 0 || T.transform) &&
      (T.transformOrigin = _1(
        R,
        l !== void 0 ? l : 0.5,
        c !== void 0 ? c : 0.5
      )),
    r !== void 0 && (x.x = r),
    o !== void 0 && (x.y = o),
    s !== void 0 && (x.scale = s),
    f !== void 0 && M1(x, f, h, p, !1);
}
const pc = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} }),
  Fm = () => ({ ...pc(), attrs: {} }),
  mc = (n) => typeof n == "string" && n.toLowerCase() === "svg";
function Bm(n, { style: r, vars: o }, s, l) {
  Object.assign(n.style, r, l && l.getProjectionStyles(s));
  for (const c in o) n.style.setProperty(c, o[c]);
}
const zm = new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust",
]);
function Um(n, r, o, s) {
  Bm(n, r, void 0, s);
  for (const l in r.attrs) n.setAttribute(zm.has(l) ? l : sc(l), r.attrs[l]);
}
const ea = {};
function D1(n) {
  Object.assign(ea, n);
}
function $m(n, { layout: r, layoutId: o }) {
  return (
    Nr.has(n) ||
    n.startsWith("origin") ||
    ((r || o !== void 0) && (!!ea[n] || n === "opacity"))
  );
}
function gc(n, r, o) {
  var s;
  const { style: l } = n,
    c = {};
  for (const f in l)
    (ft(l[f]) ||
      (r.style && ft(r.style[f])) ||
      $m(f, n) ||
      ((s = o?.getValue(f)) === null || s === void 0 ? void 0 : s.liveStyle) !==
        void 0) &&
      (c[f] = l[f]);
  return c;
}
function Hm(n, r, o) {
  const s = gc(n, r, o);
  for (const l in n)
    if (ft(n[l]) || ft(r[l])) {
      const c =
        pi.indexOf(l) !== -1
          ? "attr" + l.charAt(0).toUpperCase() + l.substring(1)
          : l;
      s[c] = n[l];
    }
  return s;
}
function j1(n, r) {
  try {
    r.dimensions =
      typeof n.getBBox == "function" ? n.getBBox() : n.getBoundingClientRect();
  } catch {
    r.dimensions = { x: 0, y: 0, width: 0, height: 0 };
  }
}
const Hh = ["x", "y", "width", "height", "cx", "cy", "r"],
  O1 = {
    useVisualState: jm({
      scrapeMotionValuesFromProps: Hm,
      createRenderState: Fm,
      onUpdate: ({
        props: n,
        prevProps: r,
        current: o,
        renderState: s,
        latestValues: l,
      }) => {
        if (!o) return;
        let c = !!n.drag;
        if (!c) {
          for (const h in l)
            if (Nr.has(h)) {
              c = !0;
              break;
            }
        }
        if (!c) return;
        let f = !r;
        if (r)
          for (let h = 0; h < Hh.length; h++) {
            const p = Hh[h];
            n[p] !== r[p] && (f = !0);
          }
        f &&
          Re.read(() => {
            j1(o, s),
              Re.render(() => {
                hc(s, l, mc(o.tagName), n.transformTemplate), Um(o, s);
              });
          });
      },
    }),
  },
  I1 = {
    useVisualState: jm({
      scrapeMotionValuesFromProps: gc,
      createRenderState: pc,
    }),
  };
function Wm(n, r, o) {
  for (const s in r) !ft(r[s]) && !$m(s, o) && (n[s] = r[s]);
}
function V1({ transformTemplate: n }, r) {
  return b.useMemo(() => {
    const o = pc();
    return dc(o, r, n), Object.assign({}, o.vars, o.style);
  }, [r]);
}
function F1(n, r) {
  const o = n.style || {},
    s = {};
  return Wm(s, o, n), Object.assign(s, V1(n, r)), s;
}
function B1(n, r) {
  const o = {},
    s = F1(n, r);
  return (
    n.drag &&
      n.dragListener !== !1 &&
      ((o.draggable = !1),
      (s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none"),
      (s.touchAction =
        n.drag === !0 ? "none" : `pan-${n.drag === "x" ? "y" : "x"}`)),
    n.tabIndex === void 0 &&
      (n.onTap || n.onTapStart || n.whileTap) &&
      (o.tabIndex = 0),
    (o.style = s),
    o
  );
}
function z1(n, r, o, s) {
  const l = b.useMemo(() => {
    const c = Fm();
    return (
      hc(c, r, mc(s), n.transformTemplate),
      { ...c.attrs, style: { ...c.style } }
    );
  }, [r]);
  if (n.style) {
    const c = {};
    Wm(c, n.style, n), (l.style = { ...c, ...l.style });
  }
  return l;
}
function U1(n = !1) {
  return (o, s, l, { latestValues: c }, f) => {
    const p = (lc(o) ? z1 : B1)(s, c, f, o),
      g = r1(s, typeof o == "string", n),
      y = o !== b.Fragment ? { ...g, ...p, ref: l } : {},
      { children: m } = s,
      x = b.useMemo(() => (ft(m) ? m.get() : m), [m]);
    return b.createElement(o, { ...y, children: x });
  };
}
function $1(n, r) {
  return function (s, { forwardMotionProps: l } = { forwardMotionProps: !1 }) {
    const f = {
      ...(lc(s) ? O1 : I1),
      preloadedFeatures: n,
      useRender: U1(l),
      createVisualElement: r,
      Component: s,
    };
    return d1(f);
  };
}
function Km(n, r) {
  if (!Array.isArray(r)) return !1;
  const o = r.length;
  if (o !== n.length) return !1;
  for (let s = 0; s < o; s++) if (r[s] !== n[s]) return !1;
  return !0;
}
function da(n, r, o) {
  const s = n.getProps();
  return uc(s, r, o !== void 0 ? o : s.custom, n);
}
const H1 = rc(() => window.ScrollTimeline !== void 0);
class W1 {
  constructor(r) {
    (this.stop = () => this.runAll("stop")),
      (this.animations = r.filter(Boolean));
  }
  get finished() {
    return Promise.all(
      this.animations.map((r) => ("finished" in r ? r.finished : r))
    );
  }
  getAll(r) {
    return this.animations[0][r];
  }
  setAll(r, o) {
    for (let s = 0; s < this.animations.length; s++) this.animations[s][r] = o;
  }
  attachTimeline(r, o) {
    const s = this.animations.map((l) => {
      if (H1() && l.attachTimeline) return l.attachTimeline(r);
      if (typeof o == "function") return o(l);
    });
    return () => {
      s.forEach((l, c) => {
        l && l(), this.animations[c].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  set time(r) {
    this.setAll("time", r);
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(r) {
    this.setAll("speed", r);
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    let r = 0;
    for (let o = 0; o < this.animations.length; o++)
      r = Math.max(r, this.animations[o].duration);
    return r;
  }
  runAll(r) {
    this.animations.forEach((o) => o[r]());
  }
  flatten() {
    this.runAll("flatten");
  }
  play() {
    this.runAll("play");
  }
  pause() {
    this.runAll("pause");
  }
  cancel() {
    this.runAll("cancel");
  }
  complete() {
    this.runAll("complete");
  }
}
class K1 extends W1 {
  then(r, o) {
    return Promise.all(this.animations).then(r).catch(o);
  }
}
function yc(n, r) {
  return n ? n[r] || n.default || n : void 0;
}
const _u = 2e4;
function Gm(n) {
  let r = 0;
  const o = 50;
  let s = n.next(r);
  for (; !s.done && r < _u; ) (r += o), (s = n.next(r));
  return r >= _u ? 1 / 0 : r;
}
function vc(n) {
  return typeof n == "function";
}
function Wh(n, r) {
  (n.timeline = r), (n.onfinish = null);
}
const xc = (n) => Array.isArray(n) && typeof n[0] == "number",
  G1 = { linearEasing: void 0 };
function Y1(n, r) {
  const o = rc(n);
  return () => {
    var s;
    return (s = G1[r]) !== null && s !== void 0 ? s : o();
  };
}
const ta = Y1(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  Ym = (n, r, o = 10) => {
    let s = "";
    const l = Math.max(Math.round(r / o), 2);
    for (let c = 0; c < l; c++) s += n(ui(0, l - 1, c)) + ", ";
    return `linear(${s.substring(0, s.length - 2)})`;
  };
function Xm(n) {
  return !!(
    (typeof n == "function" && ta()) ||
    !n ||
    (typeof n == "string" && (n in Du || ta())) ||
    xc(n) ||
    (Array.isArray(n) && n.every(Xm))
  );
}
const ao = ([n, r, o, s]) => `cubic-bezier(${n}, ${r}, ${o}, ${s})`,
  Du = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: ao([0, 0.65, 0.55, 1]),
    circOut: ao([0.55, 0, 1, 0.45]),
    backIn: ao([0.31, 0.01, 0.66, -0.59]),
    backOut: ao([0.33, 1.53, 0.69, 0.99]),
  };
function Qm(n, r) {
  if (n)
    return typeof n == "function" && ta()
      ? Ym(n, r)
      : xc(n)
      ? ao(n)
      : Array.isArray(n)
      ? n.map((o) => Qm(o, r) || Du.easeOut)
      : Du[n];
}
const Xt = { x: !1, y: !1 };
function qm() {
  return Xt.x || Xt.y;
}
function X1(n, r, o) {
  var s;
  if (n instanceof Element) return [n];
  if (typeof n == "string") {
    let l = document;
    const c = (s = void 0) !== null && s !== void 0 ? s : l.querySelectorAll(n);
    return c ? Array.from(c) : [];
  }
  return Array.from(n);
}
function Zm(n, r) {
  const o = X1(n),
    s = new AbortController(),
    l = { passive: !0, ...r, signal: s.signal };
  return [o, l, () => s.abort()];
}
function Kh(n) {
  return (r) => {
    r.pointerType === "touch" || qm() || n(r);
  };
}
function Q1(n, r, o = {}) {
  const [s, l, c] = Zm(n, o),
    f = Kh((h) => {
      const { target: p } = h,
        g = r(h);
      if (typeof g != "function" || !p) return;
      const y = Kh((m) => {
        g(m), p.removeEventListener("pointerleave", y);
      });
      p.addEventListener("pointerleave", y, l);
    });
  return (
    s.forEach((h) => {
      h.addEventListener("pointerenter", f, l);
    }),
    c
  );
}
const Jm = (n, r) => (r ? (n === r ? !0 : Jm(n, r.parentElement)) : !1),
  wc = (n) =>
    n.pointerType === "mouse"
      ? typeof n.button != "number" || n.button <= 0
      : n.isPrimary !== !1,
  q1 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function Z1(n) {
  return q1.has(n.tagName) || n.tabIndex !== -1;
}
const lo = new WeakSet();
function Gh(n) {
  return (r) => {
    r.key === "Enter" && n(r);
  };
}
function du(n, r) {
  n.dispatchEvent(
    new PointerEvent("pointer" + r, { isPrimary: !0, bubbles: !0 })
  );
}
const J1 = (n, r) => {
  const o = n.currentTarget;
  if (!o) return;
  const s = Gh(() => {
    if (lo.has(o)) return;
    du(o, "down");
    const l = Gh(() => {
        du(o, "up");
      }),
      c = () => du(o, "cancel");
    o.addEventListener("keyup", l, r), o.addEventListener("blur", c, r);
  });
  o.addEventListener("keydown", s, r),
    o.addEventListener("blur", () => o.removeEventListener("keydown", s), r);
};
function Yh(n) {
  return wc(n) && !qm();
}
function eS(n, r, o = {}) {
  const [s, l, c] = Zm(n, o),
    f = (h) => {
      const p = h.currentTarget;
      if (!Yh(h) || lo.has(p)) return;
      lo.add(p);
      const g = r(h),
        y = (T, R) => {
          window.removeEventListener("pointerup", m),
            window.removeEventListener("pointercancel", x),
            !(!Yh(T) || !lo.has(p)) &&
              (lo.delete(p), typeof g == "function" && g(T, { success: R }));
        },
        m = (T) => {
          y(T, o.useGlobalTarget || Jm(p, T.target));
        },
        x = (T) => {
          y(T, !1);
        };
      window.addEventListener("pointerup", m, l),
        window.addEventListener("pointercancel", x, l);
    };
  return (
    s.forEach((h) => {
      !Z1(h) && h.getAttribute("tabindex") === null && (h.tabIndex = 0),
        (o.useGlobalTarget ? window : h).addEventListener("pointerdown", f, l),
        h.addEventListener("focus", (g) => J1(g, l), l);
    }),
    c
  );
}
function tS(n) {
  return n === "x" || n === "y"
    ? Xt[n]
      ? null
      : ((Xt[n] = !0),
        () => {
          Xt[n] = !1;
        })
    : Xt.x || Xt.y
    ? null
    : ((Xt.x = Xt.y = !0),
      () => {
        Xt.x = Xt.y = !1;
      });
}
const eg = new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...pi,
]);
let Xs;
function nS() {
  Xs = void 0;
}
const sn = {
  now: () => (
    Xs === void 0 &&
      sn.set(
        it.isProcessing || qw.useManualTiming ? it.timestamp : performance.now()
      ),
    Xs
  ),
  set: (n) => {
    (Xs = n), queueMicrotask(nS);
  },
};
function Sc(n, r) {
  n.indexOf(r) === -1 && n.push(r);
}
function Tc(n, r) {
  const o = n.indexOf(r);
  o > -1 && n.splice(o, 1);
}
class Ec {
  constructor() {
    this.subscriptions = [];
  }
  add(r) {
    return Sc(this.subscriptions, r), () => Tc(this.subscriptions, r);
  }
  notify(r, o, s) {
    const l = this.subscriptions.length;
    if (l)
      if (l === 1) this.subscriptions[0](r, o, s);
      else
        for (let c = 0; c < l; c++) {
          const f = this.subscriptions[c];
          f && f(r, o, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
function tg(n, r) {
  return r ? n * (1e3 / r) : 0;
}
const Xh = 30,
  rS = (n) => !isNaN(parseFloat(n));
class iS {
  constructor(r, o = {}) {
    (this.version = "11.18.2"),
      (this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (s, l = !0) => {
        const c = sn.now();
        this.updatedAt !== c && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(s),
          this.current !== this.prev &&
            this.events.change &&
            this.events.change.notify(this.current),
          l &&
            this.events.renderRequest &&
            this.events.renderRequest.notify(this.current);
      }),
      (this.hasAnimated = !1),
      this.setCurrent(r),
      (this.owner = o.owner);
  }
  setCurrent(r) {
    (this.current = r),
      (this.updatedAt = sn.now()),
      this.canTrackVelocity === null &&
        r !== void 0 &&
        (this.canTrackVelocity = rS(this.current));
  }
  setPrevFrameValue(r = this.current) {
    (this.prevFrameValue = r), (this.prevUpdatedAt = this.updatedAt);
  }
  onChange(r) {
    return this.on("change", r);
  }
  on(r, o) {
    this.events[r] || (this.events[r] = new Ec());
    const s = this.events[r].add(o);
    return r === "change"
      ? () => {
          s(),
            Re.read(() => {
              this.events.change.getSize() || this.stop();
            });
        }
      : s;
  }
  clearListeners() {
    for (const r in this.events) this.events[r].clear();
  }
  attach(r, o) {
    (this.passiveEffect = r), (this.stopPassiveEffect = o);
  }
  set(r, o = !0) {
    !o || !this.passiveEffect
      ? this.updateAndNotify(r, o)
      : this.passiveEffect(r, this.updateAndNotify);
  }
  setWithVelocity(r, o, s) {
    this.set(o),
      (this.prev = void 0),
      (this.prevFrameValue = r),
      (this.prevUpdatedAt = this.updatedAt - s);
  }
  jump(r, o = !0) {
    this.updateAndNotify(r),
      (this.prev = r),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      o && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const r = sn.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      r - this.updatedAt > Xh
    )
      return 0;
    const o = Math.min(this.updatedAt - this.prevUpdatedAt, Xh);
    return tg(parseFloat(this.current) - parseFloat(this.prevFrameValue), o);
  }
  start(r) {
    return (
      this.stop(),
      new Promise((o) => {
        (this.hasAnimated = !0),
          (this.animation = r(o)),
          this.events.animationStart && this.events.animationStart.notify();
      }).then(() => {
        this.events.animationComplete && this.events.animationComplete.notify(),
          this.clearAnimation();
      })
    );
  }
  stop() {
    this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation();
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function xo(n, r) {
  return new iS(n, r);
}
function oS(n, r, o) {
  n.hasValue(r) ? n.getValue(r).set(o) : n.addValue(r, xo(o));
}
function sS(n, r) {
  const o = da(n, r);
  let { transitionEnd: s = {}, transition: l = {}, ...c } = o || {};
  c = { ...c, ...s };
  for (const f in c) {
    const h = v1(c[f]);
    oS(n, f, h);
  }
}
function aS(n) {
  return !!(ft(n) && n.add);
}
function ju(n, r) {
  const o = n.getValue("willChange");
  if (aS(o)) return o.add(r);
}
function ng(n) {
  return n.props[Mm];
}
const rg = (n, r, o) =>
    (((1 - 3 * o + 3 * r) * n + (3 * o - 6 * r)) * n + 3 * r) * n,
  lS = 1e-7,
  uS = 12;
function cS(n, r, o, s, l) {
  let c,
    f,
    h = 0;
  do (f = r + (o - r) / 2), (c = rg(f, s, l) - n), c > 0 ? (o = f) : (r = f);
  while (Math.abs(c) > lS && ++h < uS);
  return f;
}
function Po(n, r, o, s) {
  if (n === r && o === s) return At;
  const l = (c) => cS(c, 0, 1, n, o);
  return (c) => (c === 0 || c === 1 ? c : rg(l(c), r, s));
}
const ig = (n) => (r) => r <= 0.5 ? n(2 * r) / 2 : (2 - n(2 * (1 - r))) / 2,
  og = (n) => (r) => 1 - n(1 - r),
  sg = Po(0.33, 1.53, 0.69, 0.99),
  Cc = og(sg),
  ag = ig(Cc),
  lg = (n) =>
    (n *= 2) < 1 ? 0.5 * Cc(n) : 0.5 * (2 - Math.pow(2, -10 * (n - 1))),
  kc = (n) => 1 - Math.sin(Math.acos(n)),
  ug = og(kc),
  cg = ig(kc),
  fg = (n) => /^0[^.\s]+$/u.test(n);
function fS(n) {
  return typeof n == "number"
    ? n === 0
    : n !== null
    ? n === "none" || n === "0" || fg(n)
    : !0;
}
const co = (n) => Math.round(n * 1e5) / 1e5,
  Pc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function dS(n) {
  return n == null;
}
const hS =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Rc = (n, r) => (o) =>
    !!(
      (typeof o == "string" && hS.test(o) && o.startsWith(n)) ||
      (r && !dS(o) && Object.prototype.hasOwnProperty.call(o, r))
    ),
  dg = (n, r, o) => (s) => {
    if (typeof s != "string") return s;
    const [l, c, f, h] = s.match(Pc);
    return {
      [n]: parseFloat(l),
      [r]: parseFloat(c),
      [o]: parseFloat(f),
      alpha: h !== void 0 ? parseFloat(h) : 1,
    };
  },
  pS = (n) => Pn(0, 255, n),
  hu = { ...mi, transform: (n) => Math.round(pS(n)) },
  Pr = {
    test: Rc("rgb", "red"),
    parse: dg("red", "green", "blue"),
    transform: ({ red: n, green: r, blue: o, alpha: s = 1 }) =>
      "rgba(" +
      hu.transform(n) +
      ", " +
      hu.transform(r) +
      ", " +
      hu.transform(o) +
      ", " +
      co(vo.transform(s)) +
      ")",
  };
function mS(n) {
  let r = "",
    o = "",
    s = "",
    l = "";
  return (
    n.length > 5
      ? ((r = n.substring(1, 3)),
        (o = n.substring(3, 5)),
        (s = n.substring(5, 7)),
        (l = n.substring(7, 9)))
      : ((r = n.substring(1, 2)),
        (o = n.substring(2, 3)),
        (s = n.substring(3, 4)),
        (l = n.substring(4, 5)),
        (r += r),
        (o += o),
        (s += s),
        (l += l)),
    {
      red: parseInt(r, 16),
      green: parseInt(o, 16),
      blue: parseInt(s, 16),
      alpha: l ? parseInt(l, 16) / 255 : 1,
    }
  );
}
const Ou = { test: Rc("#"), parse: mS, transform: Pr.transform },
  ii = {
    test: Rc("hsl", "hue"),
    parse: dg("hue", "saturation", "lightness"),
    transform: ({ hue: n, saturation: r, lightness: o, alpha: s = 1 }) =>
      "hsla(" +
      Math.round(n) +
      ", " +
      on.transform(co(r)) +
      ", " +
      on.transform(co(o)) +
      ", " +
      co(vo.transform(s)) +
      ")",
  },
  ct = {
    test: (n) => Pr.test(n) || Ou.test(n) || ii.test(n),
    parse: (n) =>
      Pr.test(n) ? Pr.parse(n) : ii.test(n) ? ii.parse(n) : Ou.parse(n),
    transform: (n) =>
      typeof n == "string"
        ? n
        : n.hasOwnProperty("red")
        ? Pr.transform(n)
        : ii.transform(n),
  },
  gS =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function yS(n) {
  var r, o;
  return (
    isNaN(n) &&
    typeof n == "string" &&
    (((r = n.match(Pc)) === null || r === void 0 ? void 0 : r.length) || 0) +
      (((o = n.match(gS)) === null || o === void 0 ? void 0 : o.length) || 0) >
      0
  );
}
const hg = "number",
  pg = "color",
  vS = "var",
  xS = "var(",
  Qh = "${}",
  wS =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function wo(n) {
  const r = n.toString(),
    o = [],
    s = { color: [], number: [], var: [] },
    l = [];
  let c = 0;
  const h = r
    .replace(
      wS,
      (p) => (
        ct.test(p)
          ? (s.color.push(c), l.push(pg), o.push(ct.parse(p)))
          : p.startsWith(xS)
          ? (s.var.push(c), l.push(vS), o.push(p))
          : (s.number.push(c), l.push(hg), o.push(parseFloat(p))),
        ++c,
        Qh
      )
    )
    .split(Qh);
  return { values: o, split: h, indexes: s, types: l };
}
function mg(n) {
  return wo(n).values;
}
function gg(n) {
  const { split: r, types: o } = wo(n),
    s = r.length;
  return (l) => {
    let c = "";
    for (let f = 0; f < s; f++)
      if (((c += r[f]), l[f] !== void 0)) {
        const h = o[f];
        h === hg
          ? (c += co(l[f]))
          : h === pg
          ? (c += ct.transform(l[f]))
          : (c += l[f]);
      }
    return c;
  };
}
const SS = (n) => (typeof n == "number" ? 0 : n);
function TS(n) {
  const r = mg(n);
  return gg(n)(r.map(SS));
}
const rr = {
    test: yS,
    parse: mg,
    createTransformer: gg,
    getAnimatableNone: TS,
  },
  ES = new Set(["brightness", "contrast", "saturate", "opacity"]);
function CS(n) {
  const [r, o] = n.slice(0, -1).split("(");
  if (r === "drop-shadow") return n;
  const [s] = o.match(Pc) || [];
  if (!s) return n;
  const l = o.replace(s, "");
  let c = ES.has(r) ? 1 : 0;
  return s !== o && (c *= 100), r + "(" + c + l + ")";
}
const kS = /\b([a-z-]*)\(.*?\)/gu,
  Iu = {
    ...rr,
    getAnimatableNone: (n) => {
      const r = n.match(kS);
      return r ? r.map(CS).join(" ") : n;
    },
  },
  PS = {
    ...fc,
    color: ct,
    backgroundColor: ct,
    outlineColor: ct,
    fill: ct,
    stroke: ct,
    borderColor: ct,
    borderTopColor: ct,
    borderRightColor: ct,
    borderBottomColor: ct,
    borderLeftColor: ct,
    filter: Iu,
    WebkitFilter: Iu,
  },
  Ac = (n) => PS[n];
function yg(n, r) {
  let o = Ac(n);
  return (
    o !== Iu && (o = rr), o.getAnimatableNone ? o.getAnimatableNone(r) : void 0
  );
}
const RS = new Set(["auto", "none", "0"]);
function AS(n, r, o) {
  let s = 0,
    l;
  for (; s < n.length && !l; ) {
    const c = n[s];
    typeof c == "string" && !RS.has(c) && wo(c).values.length && (l = n[s]),
      s++;
  }
  if (l && o) for (const c of r) n[c] = yg(o, l);
}
const qh = (n) => n === mi || n === ae,
  Zh = (n, r) => parseFloat(n.split(", ")[r]),
  Jh =
    (n, r) =>
    (o, { transform: s }) => {
      if (s === "none" || !s) return 0;
      const l = s.match(/^matrix3d\((.+)\)$/u);
      if (l) return Zh(l[1], r);
      {
        const c = s.match(/^matrix\((.+)\)$/u);
        return c ? Zh(c[1], n) : 0;
      }
    },
  bS = new Set(["x", "y", "z"]),
  NS = pi.filter((n) => !bS.has(n));
function LS(n) {
  const r = [];
  return (
    NS.forEach((o) => {
      const s = n.getValue(o);
      s !== void 0 &&
        (r.push([o, s.get()]), s.set(o.startsWith("scale") ? 1 : 0));
    }),
    r
  );
}
const fi = {
  width: ({ x: n }, { paddingLeft: r = "0", paddingRight: o = "0" }) =>
    n.max - n.min - parseFloat(r) - parseFloat(o),
  height: ({ y: n }, { paddingTop: r = "0", paddingBottom: o = "0" }) =>
    n.max - n.min - parseFloat(r) - parseFloat(o),
  top: (n, { top: r }) => parseFloat(r),
  left: (n, { left: r }) => parseFloat(r),
  bottom: ({ y: n }, { top: r }) => parseFloat(r) + (n.max - n.min),
  right: ({ x: n }, { left: r }) => parseFloat(r) + (n.max - n.min),
  x: Jh(4, 13),
  y: Jh(5, 14),
};
fi.translateX = fi.x;
fi.translateY = fi.y;
const Ar = new Set();
let Vu = !1,
  Fu = !1;
function vg() {
  if (Fu) {
    const n = Array.from(Ar).filter((s) => s.needsMeasurement),
      r = new Set(n.map((s) => s.element)),
      o = new Map();
    r.forEach((s) => {
      const l = LS(s);
      l.length && (o.set(s, l), s.render());
    }),
      n.forEach((s) => s.measureInitialState()),
      r.forEach((s) => {
        s.render();
        const l = o.get(s);
        l &&
          l.forEach(([c, f]) => {
            var h;
            (h = s.getValue(c)) === null || h === void 0 || h.set(f);
          });
      }),
      n.forEach((s) => s.measureEndState()),
      n.forEach((s) => {
        s.suspendedScrollY !== void 0 && window.scrollTo(0, s.suspendedScrollY);
      });
  }
  (Fu = !1), (Vu = !1), Ar.forEach((n) => n.complete()), Ar.clear();
}
function xg() {
  Ar.forEach((n) => {
    n.readKeyframes(), n.needsMeasurement && (Fu = !0);
  });
}
function MS() {
  xg(), vg();
}
class bc {
  constructor(r, o, s, l, c, f = !1) {
    (this.isComplete = !1),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.isScheduled = !1),
      (this.unresolvedKeyframes = [...r]),
      (this.onComplete = o),
      (this.name = s),
      (this.motionValue = l),
      (this.element = c),
      (this.isAsync = f);
  }
  scheduleResolve() {
    (this.isScheduled = !0),
      this.isAsync
        ? (Ar.add(this),
          Vu || ((Vu = !0), Re.read(xg), Re.resolveKeyframes(vg)))
        : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: r,
      name: o,
      element: s,
      motionValue: l,
    } = this;
    for (let c = 0; c < r.length; c++)
      if (r[c] === null)
        if (c === 0) {
          const f = l?.get(),
            h = r[r.length - 1];
          if (f !== void 0) r[0] = f;
          else if (s && o) {
            const p = s.readValue(o, h);
            p != null && (r[0] = p);
          }
          r[0] === void 0 && (r[0] = h), l && f === void 0 && l.set(r[0]);
        } else r[c] = r[c - 1];
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete() {
    (this.isComplete = !0),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe),
      Ar.delete(this);
  }
  cancel() {
    this.isComplete || ((this.isScheduled = !1), Ar.delete(this));
  }
  resume() {
    this.isComplete || this.scheduleResolve();
  }
}
const wg = (n) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),
  _S = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function DS(n) {
  const r = _S.exec(n);
  if (!r) return [,];
  const [, o, s, l] = r;
  return [`--${o ?? s}`, l];
}
function Sg(n, r, o = 1) {
  const [s, l] = DS(n);
  if (!s) return;
  const c = window.getComputedStyle(r).getPropertyValue(s);
  if (c) {
    const f = c.trim();
    return wg(f) ? parseFloat(f) : f;
  }
  return cc(l) ? Sg(l, r, o + 1) : l;
}
const Tg = (n) => (r) => r.test(n),
  jS = { test: (n) => n === "auto", parse: (n) => n },
  Eg = [mi, ae, on, tr, C1, E1, jS],
  ep = (n) => Eg.find(Tg(n));
class Cg extends bc {
  constructor(r, o, s, l, c) {
    super(r, o, s, l, c, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: r, element: o, name: s } = this;
    if (!o || !o.current) return;
    super.readKeyframes();
    for (let p = 0; p < r.length; p++) {
      let g = r[p];
      if (typeof g == "string" && ((g = g.trim()), cc(g))) {
        const y = Sg(g, o.current);
        y !== void 0 && (r[p] = y),
          p === r.length - 1 && (this.finalKeyframe = g);
      }
    }
    if ((this.resolveNoneKeyframes(), !eg.has(s) || r.length !== 2)) return;
    const [l, c] = r,
      f = ep(l),
      h = ep(c);
    if (f !== h)
      if (qh(f) && qh(h))
        for (let p = 0; p < r.length; p++) {
          const g = r[p];
          typeof g == "string" && (r[p] = parseFloat(g));
        }
      else this.needsMeasurement = !0;
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: r, name: o } = this,
      s = [];
    for (let l = 0; l < r.length; l++) fS(r[l]) && s.push(l);
    s.length && AS(r, s, o);
  }
  measureInitialState() {
    const { element: r, unresolvedKeyframes: o, name: s } = this;
    if (!r || !r.current) return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = fi[s](
        r.measureViewportBox(),
        window.getComputedStyle(r.current)
      )),
      (o[0] = this.measuredOrigin);
    const l = o[o.length - 1];
    l !== void 0 && r.getValue(s, l).jump(l, !1);
  }
  measureEndState() {
    var r;
    const { element: o, name: s, unresolvedKeyframes: l } = this;
    if (!o || !o.current) return;
    const c = o.getValue(s);
    c && c.jump(this.measuredOrigin, !1);
    const f = l.length - 1,
      h = l[f];
    (l[f] = fi[s](o.measureViewportBox(), window.getComputedStyle(o.current))),
      h !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = h),
      !((r = this.removedTransforms) === null || r === void 0) &&
        r.length &&
        this.removedTransforms.forEach(([p, g]) => {
          o.getValue(p).set(g);
        }),
      this.resolveNoneKeyframes();
  }
}
const tp = (n, r) =>
  r === "zIndex"
    ? !1
    : !!(
        typeof n == "number" ||
        Array.isArray(n) ||
        (typeof n == "string" &&
          (rr.test(n) || n === "0") &&
          !n.startsWith("url("))
      );
function OS(n) {
  const r = n[0];
  if (n.length === 1) return !0;
  for (let o = 0; o < n.length; o++) if (n[o] !== r) return !0;
}
function IS(n, r, o, s) {
  const l = n[0];
  if (l === null) return !1;
  if (r === "display" || r === "visibility") return !0;
  const c = n[n.length - 1],
    f = tp(l, r),
    h = tp(c, r);
  return !f || !h ? !1 : OS(n) || ((o === "spring" || vc(o)) && s);
}
const VS = (n) => n !== null;
function ha(n, { repeat: r, repeatType: o = "loop" }, s) {
  const l = n.filter(VS),
    c = r && o !== "loop" && r % 2 === 1 ? 0 : l.length - 1;
  return !c || s === void 0 ? l[c] : s;
}
const FS = 40;
class kg {
  constructor({
    autoplay: r = !0,
    delay: o = 0,
    type: s = "keyframes",
    repeat: l = 0,
    repeatDelay: c = 0,
    repeatType: f = "loop",
    ...h
  }) {
    (this.isStopped = !1),
      (this.hasAttemptedResolve = !1),
      (this.createdAt = sn.now()),
      (this.options = {
        autoplay: r,
        delay: o,
        type: s,
        repeat: l,
        repeatDelay: c,
        repeatType: f,
        ...h,
      }),
      this.updateFinishedPromise();
  }
  calcStartTime() {
    return this.resolvedAt
      ? this.resolvedAt - this.createdAt > FS
        ? this.resolvedAt
        : this.createdAt
      : this.createdAt;
  }
  get resolved() {
    return !this._resolved && !this.hasAttemptedResolve && MS(), this._resolved;
  }
  onKeyframesResolved(r, o) {
    (this.resolvedAt = sn.now()), (this.hasAttemptedResolve = !0);
    const {
      name: s,
      type: l,
      velocity: c,
      delay: f,
      onComplete: h,
      onUpdate: p,
      isGenerator: g,
    } = this.options;
    if (!g && !IS(r, s, l, c))
      if (f) this.options.duration = 0;
      else {
        p && p(ha(r, this.options, o)), h && h(), this.resolveFinishedPromise();
        return;
      }
    const y = this.initPlayback(r, o);
    y !== !1 &&
      ((this._resolved = { keyframes: r, finalKeyframe: o, ...y }),
      this.onPostResolved());
  }
  onPostResolved() {}
  then(r, o) {
    return this.currentFinishedPromise.then(r, o);
  }
  flatten() {
    (this.options.type = "keyframes"), (this.options.ease = "linear");
  }
  updateFinishedPromise() {
    this.currentFinishedPromise = new Promise((r) => {
      this.resolveFinishedPromise = r;
    });
  }
}
const _e = (n, r, o) => n + (r - n) * o;
function pu(n, r, o) {
  return (
    o < 0 && (o += 1),
    o > 1 && (o -= 1),
    o < 1 / 6
      ? n + (r - n) * 6 * o
      : o < 1 / 2
      ? r
      : o < 2 / 3
      ? n + (r - n) * (2 / 3 - o) * 6
      : n
  );
}
function BS({ hue: n, saturation: r, lightness: o, alpha: s }) {
  (n /= 360), (r /= 100), (o /= 100);
  let l = 0,
    c = 0,
    f = 0;
  if (!r) l = c = f = o;
  else {
    const h = o < 0.5 ? o * (1 + r) : o + r - o * r,
      p = 2 * o - h;
    (l = pu(p, h, n + 1 / 3)), (c = pu(p, h, n)), (f = pu(p, h, n - 1 / 3));
  }
  return {
    red: Math.round(l * 255),
    green: Math.round(c * 255),
    blue: Math.round(f * 255),
    alpha: s,
  };
}
function na(n, r) {
  return (o) => (o > 0 ? r : n);
}
const mu = (n, r, o) => {
    const s = n * n,
      l = o * (r * r - s) + s;
    return l < 0 ? 0 : Math.sqrt(l);
  },
  zS = [Ou, Pr, ii],
  US = (n) => zS.find((r) => r.test(n));
function np(n) {
  const r = US(n);
  if (!r) return !1;
  let o = r.parse(n);
  return r === ii && (o = BS(o)), o;
}
const rp = (n, r) => {
    const o = np(n),
      s = np(r);
    if (!o || !s) return na(n, r);
    const l = { ...o };
    return (c) => (
      (l.red = mu(o.red, s.red, c)),
      (l.green = mu(o.green, s.green, c)),
      (l.blue = mu(o.blue, s.blue, c)),
      (l.alpha = _e(o.alpha, s.alpha, c)),
      Pr.transform(l)
    );
  },
  $S = (n, r) => (o) => r(n(o)),
  Ro = (...n) => n.reduce($S),
  Bu = new Set(["none", "hidden"]);
function HS(n, r) {
  return Bu.has(n) ? (o) => (o <= 0 ? n : r) : (o) => (o >= 1 ? r : n);
}
function WS(n, r) {
  return (o) => _e(n, r, o);
}
function Nc(n) {
  return typeof n == "number"
    ? WS
    : typeof n == "string"
    ? cc(n)
      ? na
      : ct.test(n)
      ? rp
      : YS
    : Array.isArray(n)
    ? Pg
    : typeof n == "object"
    ? ct.test(n)
      ? rp
      : KS
    : na;
}
function Pg(n, r) {
  const o = [...n],
    s = o.length,
    l = n.map((c, f) => Nc(c)(c, r[f]));
  return (c) => {
    for (let f = 0; f < s; f++) o[f] = l[f](c);
    return o;
  };
}
function KS(n, r) {
  const o = { ...n, ...r },
    s = {};
  for (const l in o)
    n[l] !== void 0 && r[l] !== void 0 && (s[l] = Nc(n[l])(n[l], r[l]));
  return (l) => {
    for (const c in s) o[c] = s[c](l);
    return o;
  };
}
function GS(n, r) {
  var o;
  const s = [],
    l = { color: 0, var: 0, number: 0 };
  for (let c = 0; c < r.values.length; c++) {
    const f = r.types[c],
      h = n.indexes[f][l[f]],
      p = (o = n.values[h]) !== null && o !== void 0 ? o : 0;
    (s[c] = p), l[f]++;
  }
  return s;
}
const YS = (n, r) => {
  const o = rr.createTransformer(r),
    s = wo(n),
    l = wo(r);
  return s.indexes.var.length === l.indexes.var.length &&
    s.indexes.color.length === l.indexes.color.length &&
    s.indexes.number.length >= l.indexes.number.length
    ? (Bu.has(n) && !l.values.length) || (Bu.has(r) && !s.values.length)
      ? HS(n, r)
      : Ro(Pg(GS(s, l), l.values), o)
    : na(n, r);
};
function Rg(n, r, o) {
  return typeof n == "number" && typeof r == "number" && typeof o == "number"
    ? _e(n, r, o)
    : Nc(n)(n, r);
}
const XS = 5;
function Ag(n, r, o) {
  const s = Math.max(r - XS, 0);
  return tg(o - n(s), r - s);
}
const Ie = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  gu = 0.001;
function QS({
  duration: n = Ie.duration,
  bounce: r = Ie.bounce,
  velocity: o = Ie.velocity,
  mass: s = Ie.mass,
}) {
  let l,
    c,
    f = 1 - r;
  (f = Pn(Ie.minDamping, Ie.maxDamping, f)),
    (n = Pn(Ie.minDuration, Ie.maxDuration, Cn(n))),
    f < 1
      ? ((l = (g) => {
          const y = g * f,
            m = y * n,
            x = y - o,
            T = zu(g, f),
            R = Math.exp(-m);
          return gu - (x / T) * R;
        }),
        (c = (g) => {
          const m = g * f * n,
            x = m * o + o,
            T = Math.pow(f, 2) * Math.pow(g, 2) * n,
            R = Math.exp(-m),
            P = zu(Math.pow(g, 2), f);
          return ((-l(g) + gu > 0 ? -1 : 1) * ((x - T) * R)) / P;
        }))
      : ((l = (g) => {
          const y = Math.exp(-g * n),
            m = (g - o) * n + 1;
          return -gu + y * m;
        }),
        (c = (g) => {
          const y = Math.exp(-g * n),
            m = (o - g) * (n * n);
          return y * m;
        }));
  const h = 5 / n,
    p = ZS(l, c, h);
  if (((n = En(n)), isNaN(p)))
    return { stiffness: Ie.stiffness, damping: Ie.damping, duration: n };
  {
    const g = Math.pow(p, 2) * s;
    return { stiffness: g, damping: f * 2 * Math.sqrt(s * g), duration: n };
  }
}
const qS = 12;
function ZS(n, r, o) {
  let s = o;
  for (let l = 1; l < qS; l++) s = s - n(s) / r(s);
  return s;
}
function zu(n, r) {
  return n * Math.sqrt(1 - r * r);
}
const JS = ["duration", "bounce"],
  eT = ["stiffness", "damping", "mass"];
function ip(n, r) {
  return r.some((o) => n[o] !== void 0);
}
function tT(n) {
  let r = {
    velocity: Ie.velocity,
    stiffness: Ie.stiffness,
    damping: Ie.damping,
    mass: Ie.mass,
    isResolvedFromDuration: !1,
    ...n,
  };
  if (!ip(n, eT) && ip(n, JS))
    if (n.visualDuration) {
      const o = n.visualDuration,
        s = (2 * Math.PI) / (o * 1.2),
        l = s * s,
        c = 2 * Pn(0.05, 1, 1 - (n.bounce || 0)) * Math.sqrt(l);
      r = { ...r, mass: Ie.mass, stiffness: l, damping: c };
    } else {
      const o = QS(n);
      (r = { ...r, ...o, mass: Ie.mass }), (r.isResolvedFromDuration = !0);
    }
  return r;
}
function bg(n = Ie.visualDuration, r = Ie.bounce) {
  const o =
    typeof n != "object"
      ? { visualDuration: n, keyframes: [0, 1], bounce: r }
      : n;
  let { restSpeed: s, restDelta: l } = o;
  const c = o.keyframes[0],
    f = o.keyframes[o.keyframes.length - 1],
    h = { done: !1, value: c },
    {
      stiffness: p,
      damping: g,
      mass: y,
      duration: m,
      velocity: x,
      isResolvedFromDuration: T,
    } = tT({ ...o, velocity: -Cn(o.velocity || 0) }),
    R = x || 0,
    P = g / (2 * Math.sqrt(p * y)),
    C = f - c,
    N = Cn(Math.sqrt(p / y)),
    D = Math.abs(C) < 5;
  s || (s = D ? Ie.restSpeed.granular : Ie.restSpeed.default),
    l || (l = D ? Ie.restDelta.granular : Ie.restDelta.default);
  let j;
  if (P < 1) {
    const $ = zu(N, P);
    j = (Z) => {
      const le = Math.exp(-P * N * Z);
      return (
        f - le * (((R + P * N * C) / $) * Math.sin($ * Z) + C * Math.cos($ * Z))
      );
    };
  } else if (P === 1) j = ($) => f - Math.exp(-N * $) * (C + (R + N * C) * $);
  else {
    const $ = N * Math.sqrt(P * P - 1);
    j = (Z) => {
      const le = Math.exp(-P * N * Z),
        X = Math.min($ * Z, 300);
      return (
        f - (le * ((R + P * N * C) * Math.sinh(X) + $ * C * Math.cosh(X))) / $
      );
    };
  }
  const W = {
    calculatedDuration: (T && m) || null,
    next: ($) => {
      const Z = j($);
      if (T) h.done = $ >= m;
      else {
        let le = 0;
        P < 1 && (le = $ === 0 ? En(R) : Ag(j, $, Z));
        const X = Math.abs(le) <= s,
          me = Math.abs(f - Z) <= l;
        h.done = X && me;
      }
      return (h.value = h.done ? f : Z), h;
    },
    toString: () => {
      const $ = Math.min(Gm(W), _u),
        Z = Ym((le) => W.next($ * le).value, $, 30);
      return $ + "ms " + Z;
    },
  };
  return W;
}
function op({
  keyframes: n,
  velocity: r = 0,
  power: o = 0.8,
  timeConstant: s = 325,
  bounceDamping: l = 10,
  bounceStiffness: c = 500,
  modifyTarget: f,
  min: h,
  max: p,
  restDelta: g = 0.5,
  restSpeed: y,
}) {
  const m = n[0],
    x = { done: !1, value: m },
    T = (X) => (h !== void 0 && X < h) || (p !== void 0 && X > p),
    R = (X) =>
      h === void 0
        ? p
        : p === void 0 || Math.abs(h - X) < Math.abs(p - X)
        ? h
        : p;
  let P = o * r;
  const C = m + P,
    N = f === void 0 ? C : f(C);
  N !== C && (P = N - m);
  const D = (X) => -P * Math.exp(-X / s),
    j = (X) => N + D(X),
    W = (X) => {
      const me = D(X),
        xe = j(X);
      (x.done = Math.abs(me) <= g), (x.value = x.done ? N : xe);
    };
  let $, Z;
  const le = (X) => {
    T(x.value) &&
      (($ = X),
      (Z = bg({
        keyframes: [x.value, R(x.value)],
        velocity: Ag(j, X, x.value),
        damping: l,
        stiffness: c,
        restDelta: g,
        restSpeed: y,
      })));
  };
  return (
    le(0),
    {
      calculatedDuration: null,
      next: (X) => {
        let me = !1;
        return (
          !Z && $ === void 0 && ((me = !0), W(X), le(X)),
          $ !== void 0 && X >= $ ? Z.next(X - $) : (!me && W(X), x)
        );
      },
    }
  );
}
const nT = Po(0.42, 0, 1, 1),
  rT = Po(0, 0, 0.58, 1),
  Ng = Po(0.42, 0, 0.58, 1),
  iT = (n) => Array.isArray(n) && typeof n[0] != "number",
  oT = {
    linear: At,
    easeIn: nT,
    easeInOut: Ng,
    easeOut: rT,
    circIn: kc,
    circInOut: cg,
    circOut: ug,
    backIn: Cc,
    backInOut: ag,
    backOut: sg,
    anticipate: lg,
  },
  sp = (n) => {
    if (xc(n)) {
      Rm(n.length === 4);
      const [r, o, s, l] = n;
      return Po(r, o, s, l);
    } else if (typeof n == "string") return oT[n];
    return n;
  };
function sT(n, r, o) {
  const s = [],
    l = o || Rg,
    c = n.length - 1;
  for (let f = 0; f < c; f++) {
    let h = l(n[f], n[f + 1]);
    if (r) {
      const p = Array.isArray(r) ? r[f] || At : r;
      h = Ro(p, h);
    }
    s.push(h);
  }
  return s;
}
function aT(n, r, { clamp: o = !0, ease: s, mixer: l } = {}) {
  const c = n.length;
  if ((Rm(c === r.length), c === 1)) return () => r[0];
  if (c === 2 && r[0] === r[1]) return () => r[1];
  const f = n[0] === n[1];
  n[0] > n[c - 1] && ((n = [...n].reverse()), (r = [...r].reverse()));
  const h = sT(r, s, l),
    p = h.length,
    g = (y) => {
      if (f && y < n[0]) return r[0];
      let m = 0;
      if (p > 1) for (; m < n.length - 2 && !(y < n[m + 1]); m++);
      const x = ui(n[m], n[m + 1], y);
      return h[m](x);
    };
  return o ? (y) => g(Pn(n[0], n[c - 1], y)) : g;
}
function lT(n, r) {
  const o = n[n.length - 1];
  for (let s = 1; s <= r; s++) {
    const l = ui(0, r, s);
    n.push(_e(o, 1, l));
  }
}
function uT(n) {
  const r = [0];
  return lT(r, n.length - 1), r;
}
function cT(n, r) {
  return n.map((o) => o * r);
}
function fT(n, r) {
  return n.map(() => r || Ng).splice(0, n.length - 1);
}
function ra({
  duration: n = 300,
  keyframes: r,
  times: o,
  ease: s = "easeInOut",
}) {
  const l = iT(s) ? s.map(sp) : sp(s),
    c = { done: !1, value: r[0] },
    f = cT(o && o.length === r.length ? o : uT(r), n),
    h = aT(f, r, { ease: Array.isArray(l) ? l : fT(r, l) });
  return {
    calculatedDuration: n,
    next: (p) => ((c.value = h(p)), (c.done = p >= n), c),
  };
}
const dT = (n) => {
    const r = ({ timestamp: o }) => n(o);
    return {
      start: () => Re.update(r, !0),
      stop: () => nr(r),
      now: () => (it.isProcessing ? it.timestamp : sn.now()),
    };
  },
  hT = { decay: op, inertia: op, tween: ra, keyframes: ra, spring: bg },
  pT = (n) => n / 100;
class Lc extends kg {
  constructor(r) {
    super(r),
      (this.holdTime = null),
      (this.cancelTime = null),
      (this.currentTime = 0),
      (this.playbackSpeed = 1),
      (this.pendingPlayState = "running"),
      (this.startTime = null),
      (this.state = "idle"),
      (this.stop = () => {
        if (
          (this.resolver.cancel(), (this.isStopped = !0), this.state === "idle")
        )
          return;
        this.teardown();
        const { onStop: p } = this.options;
        p && p();
      });
    const { name: o, motionValue: s, element: l, keyframes: c } = this.options,
      f = l?.KeyframeResolver || bc,
      h = (p, g) => this.onKeyframesResolved(p, g);
    (this.resolver = new f(c, h, o, s, l)), this.resolver.scheduleResolve();
  }
  flatten() {
    super.flatten(),
      this._resolved &&
        Object.assign(
          this._resolved,
          this.initPlayback(this._resolved.keyframes)
        );
  }
  initPlayback(r) {
    const {
        type: o = "keyframes",
        repeat: s = 0,
        repeatDelay: l = 0,
        repeatType: c,
        velocity: f = 0,
      } = this.options,
      h = vc(o) ? o : hT[o] || ra;
    let p, g;
    h !== ra &&
      typeof r[0] != "number" &&
      ((p = Ro(pT, Rg(r[0], r[1]))), (r = [0, 100]));
    const y = h({ ...this.options, keyframes: r });
    c === "mirror" &&
      (g = h({ ...this.options, keyframes: [...r].reverse(), velocity: -f })),
      y.calculatedDuration === null && (y.calculatedDuration = Gm(y));
    const { calculatedDuration: m } = y,
      x = m + l,
      T = x * (s + 1) - l;
    return {
      generator: y,
      mirroredGenerator: g,
      mapPercentToKeyframes: p,
      calculatedDuration: m,
      resolvedDuration: x,
      totalDuration: T,
    };
  }
  onPostResolved() {
    const { autoplay: r = !0 } = this.options;
    this.play(),
      this.pendingPlayState === "paused" || !r
        ? this.pause()
        : (this.state = this.pendingPlayState);
  }
  tick(r, o = !1) {
    const { resolved: s } = this;
    if (!s) {
      const { keyframes: X } = this.options;
      return { done: !0, value: X[X.length - 1] };
    }
    const {
      finalKeyframe: l,
      generator: c,
      mirroredGenerator: f,
      mapPercentToKeyframes: h,
      keyframes: p,
      calculatedDuration: g,
      totalDuration: y,
      resolvedDuration: m,
    } = s;
    if (this.startTime === null) return c.next(0);
    const {
      delay: x,
      repeat: T,
      repeatType: R,
      repeatDelay: P,
      onUpdate: C,
    } = this.options;
    this.speed > 0
      ? (this.startTime = Math.min(this.startTime, r))
      : this.speed < 0 &&
        (this.startTime = Math.min(r - y / this.speed, this.startTime)),
      o
        ? (this.currentTime = r)
        : this.holdTime !== null
        ? (this.currentTime = this.holdTime)
        : (this.currentTime = Math.round(r - this.startTime) * this.speed);
    const N = this.currentTime - x * (this.speed >= 0 ? 1 : -1),
      D = this.speed >= 0 ? N < 0 : N > y;
    (this.currentTime = Math.max(N, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = y);
    let j = this.currentTime,
      W = c;
    if (T) {
      const X = Math.min(this.currentTime, y) / m;
      let me = Math.floor(X),
        xe = X % 1;
      !xe && X >= 1 && (xe = 1),
        xe === 1 && me--,
        (me = Math.min(me, T + 1)),
        me % 2 &&
          (R === "reverse"
            ? ((xe = 1 - xe), P && (xe -= P / m))
            : R === "mirror" && (W = f)),
        (j = Pn(0, 1, xe) * m);
    }
    const $ = D ? { done: !1, value: p[0] } : W.next(j);
    h && ($.value = h($.value));
    let { done: Z } = $;
    !D &&
      g !== null &&
      (Z = this.speed >= 0 ? this.currentTime >= y : this.currentTime <= 0);
    const le =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && Z));
    return (
      le && l !== void 0 && ($.value = ha(p, this.options, l)),
      C && C($.value),
      le && this.finish(),
      $
    );
  }
  get duration() {
    const { resolved: r } = this;
    return r ? Cn(r.calculatedDuration) : 0;
  }
  get time() {
    return Cn(this.currentTime);
  }
  set time(r) {
    (r = En(r)),
      (this.currentTime = r),
      this.holdTime !== null || this.speed === 0
        ? (this.holdTime = r)
        : this.driver && (this.startTime = this.driver.now() - r / this.speed);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(r) {
    const o = this.playbackSpeed !== r;
    (this.playbackSpeed = r), o && (this.time = Cn(this.currentTime));
  }
  play() {
    if (
      (this.resolver.isScheduled || this.resolver.resume(), !this._resolved)
    ) {
      this.pendingPlayState = "running";
      return;
    }
    if (this.isStopped) return;
    const { driver: r = dT, onPlay: o, startTime: s } = this.options;
    this.driver || (this.driver = r((c) => this.tick(c))), o && o();
    const l = this.driver.now();
    this.holdTime !== null
      ? (this.startTime = l - this.holdTime)
      : this.startTime
      ? this.state === "finished" && (this.startTime = l)
      : (this.startTime = s ?? this.calcStartTime()),
      this.state === "finished" && this.updateFinishedPromise(),
      (this.cancelTime = this.startTime),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start();
  }
  pause() {
    var r;
    if (!this._resolved) {
      this.pendingPlayState = "paused";
      return;
    }
    (this.state = "paused"),
      (this.holdTime = (r = this.currentTime) !== null && r !== void 0 ? r : 0);
  }
  complete() {
    this.state !== "running" && this.play(),
      (this.pendingPlayState = this.state = "finished"),
      (this.holdTime = null);
  }
  finish() {
    this.teardown(), (this.state = "finished");
    const { onComplete: r } = this.options;
    r && r();
  }
  cancel() {
    this.cancelTime !== null && this.tick(this.cancelTime),
      this.teardown(),
      this.updateFinishedPromise();
  }
  teardown() {
    (this.state = "idle"),
      this.stopDriver(),
      this.resolveFinishedPromise(),
      this.updateFinishedPromise(),
      (this.startTime = this.cancelTime = null),
      this.resolver.cancel();
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(r) {
    return (this.startTime = 0), this.tick(r, !0);
  }
}
const mT = new Set(["opacity", "clipPath", "filter", "transform"]);
function gT(
  n,
  r,
  o,
  {
    delay: s = 0,
    duration: l = 300,
    repeat: c = 0,
    repeatType: f = "loop",
    ease: h = "easeInOut",
    times: p,
  } = {}
) {
  const g = { [r]: o };
  p && (g.offset = p);
  const y = Qm(h, l);
  return (
    Array.isArray(y) && (g.easing = y),
    n.animate(g, {
      delay: s,
      duration: l,
      easing: Array.isArray(y) ? "linear" : y,
      fill: "both",
      iterations: c + 1,
      direction: f === "reverse" ? "alternate" : "normal",
    })
  );
}
const yT = rc(() => Object.hasOwnProperty.call(Element.prototype, "animate")),
  ia = 10,
  vT = 2e4;
function xT(n) {
  return vc(n.type) || n.type === "spring" || !Xm(n.ease);
}
function wT(n, r) {
  const o = new Lc({
    ...r,
    keyframes: n,
    repeat: 0,
    delay: 0,
    isGenerator: !0,
  });
  let s = { done: !1, value: n[0] };
  const l = [];
  let c = 0;
  for (; !s.done && c < vT; ) (s = o.sample(c)), l.push(s.value), (c += ia);
  return { times: void 0, keyframes: l, duration: c - ia, ease: "linear" };
}
const Lg = { anticipate: lg, backInOut: ag, circInOut: cg };
function ST(n) {
  return n in Lg;
}
class ap extends kg {
  constructor(r) {
    super(r);
    const { name: o, motionValue: s, element: l, keyframes: c } = this.options;
    (this.resolver = new Cg(
      c,
      (f, h) => this.onKeyframesResolved(f, h),
      o,
      s,
      l
    )),
      this.resolver.scheduleResolve();
  }
  initPlayback(r, o) {
    let {
      duration: s = 300,
      times: l,
      ease: c,
      type: f,
      motionValue: h,
      name: p,
      startTime: g,
    } = this.options;
    if (!h.owner || !h.owner.current) return !1;
    if (
      (typeof c == "string" && ta() && ST(c) && (c = Lg[c]), xT(this.options))
    ) {
      const {
          onComplete: m,
          onUpdate: x,
          motionValue: T,
          element: R,
          ...P
        } = this.options,
        C = wT(r, P);
      (r = C.keyframes),
        r.length === 1 && (r[1] = r[0]),
        (s = C.duration),
        (l = C.times),
        (c = C.ease),
        (f = "keyframes");
    }
    const y = gT(h.owner.current, p, r, {
      ...this.options,
      duration: s,
      times: l,
      ease: c,
    });
    return (
      (y.startTime = g ?? this.calcStartTime()),
      this.pendingTimeline
        ? (Wh(y, this.pendingTimeline), (this.pendingTimeline = void 0))
        : (y.onfinish = () => {
            const { onComplete: m } = this.options;
            h.set(ha(r, this.options, o)),
              m && m(),
              this.cancel(),
              this.resolveFinishedPromise();
          }),
      { animation: y, duration: s, times: l, type: f, ease: c, keyframes: r }
    );
  }
  get duration() {
    const { resolved: r } = this;
    if (!r) return 0;
    const { duration: o } = r;
    return Cn(o);
  }
  get time() {
    const { resolved: r } = this;
    if (!r) return 0;
    const { animation: o } = r;
    return Cn(o.currentTime || 0);
  }
  set time(r) {
    const { resolved: o } = this;
    if (!o) return;
    const { animation: s } = o;
    s.currentTime = En(r);
  }
  get speed() {
    const { resolved: r } = this;
    if (!r) return 1;
    const { animation: o } = r;
    return o.playbackRate;
  }
  set speed(r) {
    const { resolved: o } = this;
    if (!o) return;
    const { animation: s } = o;
    s.playbackRate = r;
  }
  get state() {
    const { resolved: r } = this;
    if (!r) return "idle";
    const { animation: o } = r;
    return o.playState;
  }
  get startTime() {
    const { resolved: r } = this;
    if (!r) return null;
    const { animation: o } = r;
    return o.startTime;
  }
  attachTimeline(r) {
    if (!this._resolved) this.pendingTimeline = r;
    else {
      const { resolved: o } = this;
      if (!o) return At;
      const { animation: s } = o;
      Wh(s, r);
    }
    return At;
  }
  play() {
    if (this.isStopped) return;
    const { resolved: r } = this;
    if (!r) return;
    const { animation: o } = r;
    o.playState === "finished" && this.updateFinishedPromise(), o.play();
  }
  pause() {
    const { resolved: r } = this;
    if (!r) return;
    const { animation: o } = r;
    o.pause();
  }
  stop() {
    if ((this.resolver.cancel(), (this.isStopped = !0), this.state === "idle"))
      return;
    this.resolveFinishedPromise(), this.updateFinishedPromise();
    const { resolved: r } = this;
    if (!r) return;
    const {
      animation: o,
      keyframes: s,
      duration: l,
      type: c,
      ease: f,
      times: h,
    } = r;
    if (o.playState === "idle" || o.playState === "finished") return;
    if (this.time) {
      const {
          motionValue: g,
          onUpdate: y,
          onComplete: m,
          element: x,
          ...T
        } = this.options,
        R = new Lc({
          ...T,
          keyframes: s,
          duration: l,
          type: c,
          ease: f,
          times: h,
          isGenerator: !0,
        }),
        P = En(this.time);
      g.setWithVelocity(R.sample(P - ia).value, R.sample(P).value, ia);
    }
    const { onStop: p } = this.options;
    p && p(), this.cancel();
  }
  complete() {
    const { resolved: r } = this;
    r && r.animation.finish();
  }
  cancel() {
    const { resolved: r } = this;
    r && r.animation.cancel();
  }
  static supports(r) {
    const {
      motionValue: o,
      name: s,
      repeatDelay: l,
      repeatType: c,
      damping: f,
      type: h,
    } = r;
    if (!o || !o.owner || !(o.owner.current instanceof HTMLElement)) return !1;
    const { onUpdate: p, transformTemplate: g } = o.owner.getProps();
    return (
      yT() &&
      s &&
      mT.has(s) &&
      !p &&
      !g &&
      !l &&
      c !== "mirror" &&
      f !== 0 &&
      h !== "inertia"
    );
  }
}
const TT = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  ET = (n) => ({
    type: "spring",
    stiffness: 550,
    damping: n === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  CT = { type: "keyframes", duration: 0.8 },
  kT = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  PT = (n, { keyframes: r }) =>
    r.length > 2
      ? CT
      : Nr.has(n)
      ? n.startsWith("scale")
        ? ET(r[1])
        : TT
      : kT;
function RT({
  when: n,
  delay: r,
  delayChildren: o,
  staggerChildren: s,
  staggerDirection: l,
  repeat: c,
  repeatType: f,
  repeatDelay: h,
  from: p,
  elapsed: g,
  ...y
}) {
  return !!Object.keys(y).length;
}
const Mc =
  (n, r, o, s = {}, l, c) =>
  (f) => {
    const h = yc(s, n) || {},
      p = h.delay || s.delay || 0;
    let { elapsed: g = 0 } = s;
    g = g - En(p);
    let y = {
      keyframes: Array.isArray(o) ? o : [null, o],
      ease: "easeOut",
      velocity: r.getVelocity(),
      ...h,
      delay: -g,
      onUpdate: (x) => {
        r.set(x), h.onUpdate && h.onUpdate(x);
      },
      onComplete: () => {
        f(), h.onComplete && h.onComplete();
      },
      name: n,
      motionValue: r,
      element: c ? void 0 : l,
    };
    RT(h) || (y = { ...y, ...PT(n, y) }),
      y.duration && (y.duration = En(y.duration)),
      y.repeatDelay && (y.repeatDelay = En(y.repeatDelay)),
      y.from !== void 0 && (y.keyframes[0] = y.from);
    let m = !1;
    if (
      ((y.type === !1 || (y.duration === 0 && !y.repeatDelay)) &&
        ((y.duration = 0), y.delay === 0 && (m = !0)),
      m && !c && r.get() !== void 0)
    ) {
      const x = ha(y.keyframes, h);
      if (x !== void 0)
        return (
          Re.update(() => {
            y.onUpdate(x), y.onComplete();
          }),
          new K1([])
        );
    }
    return !c && ap.supports(y) ? new ap(y) : new Lc(y);
  };
function AT({ protectedKeys: n, needsAnimating: r }, o) {
  const s = n.hasOwnProperty(o) && r[o] !== !0;
  return (r[o] = !1), s;
}
function Mg(n, r, { delay: o = 0, transitionOverride: s, type: l } = {}) {
  var c;
  let { transition: f = n.getDefaultTransition(), transitionEnd: h, ...p } = r;
  s && (f = s);
  const g = [],
    y = l && n.animationState && n.animationState.getState()[l];
  for (const m in p) {
    const x = n.getValue(
        m,
        (c = n.latestValues[m]) !== null && c !== void 0 ? c : null
      ),
      T = p[m];
    if (T === void 0 || (y && AT(y, m))) continue;
    const R = { delay: o, ...yc(f || {}, m) };
    let P = !1;
    if (window.MotionHandoffAnimation) {
      const N = ng(n);
      if (N) {
        const D = window.MotionHandoffAnimation(N, m, Re);
        D !== null && ((R.startTime = D), (P = !0));
      }
    }
    ju(n, m),
      x.start(
        Mc(m, x, T, n.shouldReduceMotion && eg.has(m) ? { type: !1 } : R, n, P)
      );
    const C = x.animation;
    C && g.push(C);
  }
  return (
    h &&
      Promise.all(g).then(() => {
        Re.update(() => {
          h && sS(n, h);
        });
      }),
    g
  );
}
function Uu(n, r, o = {}) {
  var s;
  const l = da(
    n,
    r,
    o.type === "exit"
      ? (s = n.presenceContext) === null || s === void 0
        ? void 0
        : s.custom
      : void 0
  );
  let { transition: c = n.getDefaultTransition() || {} } = l || {};
  o.transitionOverride && (c = o.transitionOverride);
  const f = l ? () => Promise.all(Mg(n, l, o)) : () => Promise.resolve(),
    h =
      n.variantChildren && n.variantChildren.size
        ? (g = 0) => {
            const {
              delayChildren: y = 0,
              staggerChildren: m,
              staggerDirection: x,
            } = c;
            return bT(n, r, y + g, m, x, o);
          }
        : () => Promise.resolve(),
    { when: p } = c;
  if (p) {
    const [g, y] = p === "beforeChildren" ? [f, h] : [h, f];
    return g().then(() => y());
  } else return Promise.all([f(), h(o.delay)]);
}
function bT(n, r, o = 0, s = 0, l = 1, c) {
  const f = [],
    h = (n.variantChildren.size - 1) * s,
    p = l === 1 ? (g = 0) => g * s : (g = 0) => h - g * s;
  return (
    Array.from(n.variantChildren)
      .sort(NT)
      .forEach((g, y) => {
        g.notify("AnimationStart", r),
          f.push(
            Uu(g, r, { ...c, delay: o + p(y) }).then(() =>
              g.notify("AnimationComplete", r)
            )
          );
      }),
    Promise.all(f)
  );
}
function NT(n, r) {
  return n.sortNodePosition(r);
}
function LT(n, r, o = {}) {
  n.notify("AnimationStart", r);
  let s;
  if (Array.isArray(r)) {
    const l = r.map((c) => Uu(n, c, o));
    s = Promise.all(l);
  } else if (typeof r == "string") s = Uu(n, r, o);
  else {
    const l = typeof r == "function" ? da(n, r, o.custom) : r;
    s = Promise.all(Mg(n, l, o));
  }
  return s.then(() => {
    n.notify("AnimationComplete", r);
  });
}
const MT = oc.length;
function _g(n) {
  if (!n) return;
  if (!n.isControllingVariants) {
    const o = n.parent ? _g(n.parent) || {} : {};
    return n.props.initial !== void 0 && (o.initial = n.props.initial), o;
  }
  const r = {};
  for (let o = 0; o < MT; o++) {
    const s = oc[o],
      l = n.props[s];
    (yo(l) || l === !1) && (r[s] = l);
  }
  return r;
}
const _T = [...ic].reverse(),
  DT = ic.length;
function jT(n) {
  return (r) =>
    Promise.all(r.map(({ animation: o, options: s }) => LT(n, o, s)));
}
function OT(n) {
  let r = jT(n),
    o = lp(),
    s = !0;
  const l = (p) => (g, y) => {
    var m;
    const x = da(
      n,
      y,
      p === "exit"
        ? (m = n.presenceContext) === null || m === void 0
          ? void 0
          : m.custom
        : void 0
    );
    if (x) {
      const { transition: T, transitionEnd: R, ...P } = x;
      g = { ...g, ...P, ...R };
    }
    return g;
  };
  function c(p) {
    r = p(n);
  }
  function f(p) {
    const { props: g } = n,
      y = _g(n.parent) || {},
      m = [],
      x = new Set();
    let T = {},
      R = 1 / 0;
    for (let C = 0; C < DT; C++) {
      const N = _T[C],
        D = o[N],
        j = g[N] !== void 0 ? g[N] : y[N],
        W = yo(j),
        $ = N === p ? D.isActive : null;
      $ === !1 && (R = C);
      let Z = j === y[N] && j !== g[N] && W;
      if (
        (Z && s && n.manuallyAnimateOnMount && (Z = !1),
        (D.protectedKeys = { ...T }),
        (!D.isActive && $ === null) ||
          (!j && !D.prevProp) ||
          ca(j) ||
          typeof j == "boolean")
      )
        continue;
      const le = IT(D.prevProp, j);
      let X = le || (N === p && D.isActive && !Z && W) || (C > R && W),
        me = !1;
      const xe = Array.isArray(j) ? j : [j];
      let $e = xe.reduce(l(N), {});
      $ === !1 && ($e = {});
      const { prevResolvedValues: Ve = {} } = D,
        Se = { ...Ve, ...$e },
        je = (ne) => {
          (X = !0),
            x.has(ne) && ((me = !0), x.delete(ne)),
            (D.needsAnimating[ne] = !0);
          const B = n.getValue(ne);
          B && (B.liveStyle = !1);
        };
      for (const ne in Se) {
        const B = $e[ne],
          J = Ve[ne];
        if (T.hasOwnProperty(ne)) continue;
        let H = !1;
        Mu(B) && Mu(J) ? (H = !Km(B, J)) : (H = B !== J),
          H
            ? B != null
              ? je(ne)
              : x.add(ne)
            : B !== void 0 && x.has(ne)
            ? je(ne)
            : (D.protectedKeys[ne] = !0);
      }
      (D.prevProp = j),
        (D.prevResolvedValues = $e),
        D.isActive && (T = { ...T, ...$e }),
        s && n.blockInitialAnimation && (X = !1),
        X &&
          (!(Z && le) || me) &&
          m.push(...xe.map((ne) => ({ animation: ne, options: { type: N } })));
    }
    if (x.size) {
      const C = {};
      x.forEach((N) => {
        const D = n.getBaseTarget(N),
          j = n.getValue(N);
        j && (j.liveStyle = !0), (C[N] = D ?? null);
      }),
        m.push({ animation: C });
    }
    let P = !!m.length;
    return (
      s &&
        (g.initial === !1 || g.initial === g.animate) &&
        !n.manuallyAnimateOnMount &&
        (P = !1),
      (s = !1),
      P ? r(m) : Promise.resolve()
    );
  }
  function h(p, g) {
    var y;
    if (o[p].isActive === g) return Promise.resolve();
    (y = n.variantChildren) === null ||
      y === void 0 ||
      y.forEach((x) => {
        var T;
        return (T = x.animationState) === null || T === void 0
          ? void 0
          : T.setActive(p, g);
      }),
      (o[p].isActive = g);
    const m = f(p);
    for (const x in o) o[x].protectedKeys = {};
    return m;
  }
  return {
    animateChanges: f,
    setActive: h,
    setAnimateFunction: c,
    getState: () => o,
    reset: () => {
      (o = lp()), (s = !0);
    },
  };
}
function IT(n, r) {
  return typeof r == "string" ? r !== n : Array.isArray(r) ? !Km(r, n) : !1;
}
function Er(n = !1) {
  return {
    isActive: n,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function lp() {
  return {
    animate: Er(!0),
    whileInView: Er(),
    whileHover: Er(),
    whileTap: Er(),
    whileDrag: Er(),
    whileFocus: Er(),
    exit: Er(),
  };
}
class ir {
  constructor(r) {
    (this.isMounted = !1), (this.node = r);
  }
  update() {}
}
class VT extends ir {
  constructor(r) {
    super(r), r.animationState || (r.animationState = OT(r));
  }
  updateAnimationControlsSubscription() {
    const { animate: r } = this.node.getProps();
    ca(r) && (this.unmountControls = r.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: r } = this.node.getProps(),
      { animate: o } = this.node.prevProps || {};
    r !== o && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var r;
    this.node.animationState.reset(),
      (r = this.unmountControls) === null || r === void 0 || r.call(this);
  }
}
let FT = 0;
class BT extends ir {
  constructor() {
    super(...arguments), (this.id = FT++);
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: r, onExitComplete: o } = this.node.presenceContext,
      { isPresent: s } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || r === s) return;
    const l = this.node.animationState.setActive("exit", !r);
    o && !r && l.then(() => o(this.id));
  }
  mount() {
    const { register: r } = this.node.presenceContext || {};
    r && (this.unmount = r(this.id));
  }
  unmount() {}
}
const zT = { animation: { Feature: VT }, exit: { Feature: BT } };
function So(n, r, o, s = { passive: !0 }) {
  return n.addEventListener(r, o, s), () => n.removeEventListener(r, o);
}
function Ao(n) {
  return { point: { x: n.pageX, y: n.pageY } };
}
const UT = (n) => (r) => wc(r) && n(r, Ao(r));
function fo(n, r, o, s) {
  return So(n, r, UT(o), s);
}
const up = (n, r) => Math.abs(n - r);
function $T(n, r) {
  const o = up(n.x, r.x),
    s = up(n.y, r.y);
  return Math.sqrt(o ** 2 + s ** 2);
}
class Dg {
  constructor(
    r,
    o,
    { transformPagePoint: s, contextWindow: l, dragSnapToOrigin: c = !1 } = {}
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const m = vu(this.lastMoveEventInfo, this.history),
          x = this.startEvent !== null,
          T = $T(m.offset, { x: 0, y: 0 }) >= 3;
        if (!x && !T) return;
        const { point: R } = m,
          { timestamp: P } = it;
        this.history.push({ ...R, timestamp: P });
        const { onStart: C, onMove: N } = this.handlers;
        x ||
          (C && C(this.lastMoveEvent, m),
          (this.startEvent = this.lastMoveEvent)),
          N && N(this.lastMoveEvent, m);
      }),
      (this.handlePointerMove = (m, x) => {
        (this.lastMoveEvent = m),
          (this.lastMoveEventInfo = yu(x, this.transformPagePoint)),
          Re.update(this.updatePoint, !0);
      }),
      (this.handlePointerUp = (m, x) => {
        this.end();
        const { onEnd: T, onSessionEnd: R, resumeAnimation: P } = this.handlers;
        if (
          (this.dragSnapToOrigin && P && P(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const C = vu(
          m.type === "pointercancel"
            ? this.lastMoveEventInfo
            : yu(x, this.transformPagePoint),
          this.history
        );
        this.startEvent && T && T(m, C), R && R(m, C);
      }),
      !wc(r))
    )
      return;
    (this.dragSnapToOrigin = c),
      (this.handlers = o),
      (this.transformPagePoint = s),
      (this.contextWindow = l || window);
    const f = Ao(r),
      h = yu(f, this.transformPagePoint),
      { point: p } = h,
      { timestamp: g } = it;
    this.history = [{ ...p, timestamp: g }];
    const { onSessionStart: y } = o;
    y && y(r, vu(h, this.history)),
      (this.removeListeners = Ro(
        fo(this.contextWindow, "pointermove", this.handlePointerMove),
        fo(this.contextWindow, "pointerup", this.handlePointerUp),
        fo(this.contextWindow, "pointercancel", this.handlePointerUp)
      ));
  }
  updateHandlers(r) {
    this.handlers = r;
  }
  end() {
    this.removeListeners && this.removeListeners(), nr(this.updatePoint);
  }
}
function yu(n, r) {
  return r ? { point: r(n.point) } : n;
}
function cp(n, r) {
  return { x: n.x - r.x, y: n.y - r.y };
}
function vu({ point: n }, r) {
  return {
    point: n,
    delta: cp(n, jg(r)),
    offset: cp(n, HT(r)),
    velocity: WT(r, 0.1),
  };
}
function HT(n) {
  return n[0];
}
function jg(n) {
  return n[n.length - 1];
}
function WT(n, r) {
  if (n.length < 2) return { x: 0, y: 0 };
  let o = n.length - 1,
    s = null;
  const l = jg(n);
  for (; o >= 0 && ((s = n[o]), !(l.timestamp - s.timestamp > En(r))); ) o--;
  if (!s) return { x: 0, y: 0 };
  const c = Cn(l.timestamp - s.timestamp);
  if (c === 0) return { x: 0, y: 0 };
  const f = { x: (l.x - s.x) / c, y: (l.y - s.y) / c };
  return f.x === 1 / 0 && (f.x = 0), f.y === 1 / 0 && (f.y = 0), f;
}
const Og = 1e-4,
  KT = 1 - Og,
  GT = 1 + Og,
  Ig = 0.01,
  YT = 0 - Ig,
  XT = 0 + Ig;
function bt(n) {
  return n.max - n.min;
}
function QT(n, r, o) {
  return Math.abs(n - r) <= o;
}
function fp(n, r, o, s = 0.5) {
  (n.origin = s),
    (n.originPoint = _e(r.min, r.max, n.origin)),
    (n.scale = bt(o) / bt(r)),
    (n.translate = _e(o.min, o.max, n.origin) - n.originPoint),
    ((n.scale >= KT && n.scale <= GT) || isNaN(n.scale)) && (n.scale = 1),
    ((n.translate >= YT && n.translate <= XT) || isNaN(n.translate)) &&
      (n.translate = 0);
}
function ho(n, r, o, s) {
  fp(n.x, r.x, o.x, s ? s.originX : void 0),
    fp(n.y, r.y, o.y, s ? s.originY : void 0);
}
function dp(n, r, o) {
  (n.min = o.min + r.min), (n.max = n.min + bt(r));
}
function qT(n, r, o) {
  dp(n.x, r.x, o.x), dp(n.y, r.y, o.y);
}
function hp(n, r, o) {
  (n.min = r.min - o.min), (n.max = n.min + bt(r));
}
function po(n, r, o) {
  hp(n.x, r.x, o.x), hp(n.y, r.y, o.y);
}
function ZT(n, { min: r, max: o }, s) {
  return (
    r !== void 0 && n < r
      ? (n = s ? _e(r, n, s.min) : Math.max(n, r))
      : o !== void 0 && n > o && (n = s ? _e(o, n, s.max) : Math.min(n, o)),
    n
  );
}
function pp(n, r, o) {
  return {
    min: r !== void 0 ? n.min + r : void 0,
    max: o !== void 0 ? n.max + o - (n.max - n.min) : void 0,
  };
}
function JT(n, { top: r, left: o, bottom: s, right: l }) {
  return { x: pp(n.x, o, l), y: pp(n.y, r, s) };
}
function mp(n, r) {
  let o = r.min - n.min,
    s = r.max - n.max;
  return r.max - r.min < n.max - n.min && ([o, s] = [s, o]), { min: o, max: s };
}
function eE(n, r) {
  return { x: mp(n.x, r.x), y: mp(n.y, r.y) };
}
function tE(n, r) {
  let o = 0.5;
  const s = bt(n),
    l = bt(r);
  return (
    l > s
      ? (o = ui(r.min, r.max - s, n.min))
      : s > l && (o = ui(n.min, n.max - l, r.min)),
    Pn(0, 1, o)
  );
}
function nE(n, r) {
  const o = {};
  return (
    r.min !== void 0 && (o.min = r.min - n.min),
    r.max !== void 0 && (o.max = r.max - n.min),
    o
  );
}
const $u = 0.35;
function rE(n = $u) {
  return (
    n === !1 ? (n = 0) : n === !0 && (n = $u),
    { x: gp(n, "left", "right"), y: gp(n, "top", "bottom") }
  );
}
function gp(n, r, o) {
  return { min: yp(n, r), max: yp(n, o) };
}
function yp(n, r) {
  return typeof n == "number" ? n : n[r] || 0;
}
const vp = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  oi = () => ({ x: vp(), y: vp() }),
  xp = () => ({ min: 0, max: 0 }),
  Ue = () => ({ x: xp(), y: xp() });
function Bt(n) {
  return [n("x"), n("y")];
}
function Vg({ top: n, left: r, right: o, bottom: s }) {
  return { x: { min: r, max: o }, y: { min: n, max: s } };
}
function iE({ x: n, y: r }) {
  return { top: r.min, right: n.max, bottom: r.max, left: n.min };
}
function oE(n, r) {
  if (!r) return n;
  const o = r({ x: n.left, y: n.top }),
    s = r({ x: n.right, y: n.bottom });
  return { top: o.y, left: o.x, bottom: s.y, right: s.x };
}
function xu(n) {
  return n === void 0 || n === 1;
}
function Hu({ scale: n, scaleX: r, scaleY: o }) {
  return !xu(n) || !xu(r) || !xu(o);
}
function Cr(n) {
  return (
    Hu(n) ||
    Fg(n) ||
    n.z ||
    n.rotate ||
    n.rotateX ||
    n.rotateY ||
    n.skewX ||
    n.skewY
  );
}
function Fg(n) {
  return wp(n.x) || wp(n.y);
}
function wp(n) {
  return n && n !== "0%";
}
function oa(n, r, o) {
  const s = n - o,
    l = r * s;
  return o + l;
}
function Sp(n, r, o, s, l) {
  return l !== void 0 && (n = oa(n, l, s)), oa(n, o, s) + r;
}
function Wu(n, r = 0, o = 1, s, l) {
  (n.min = Sp(n.min, r, o, s, l)), (n.max = Sp(n.max, r, o, s, l));
}
function Bg(n, { x: r, y: o }) {
  Wu(n.x, r.translate, r.scale, r.originPoint),
    Wu(n.y, o.translate, o.scale, o.originPoint);
}
const Tp = 0.999999999999,
  Ep = 1.0000000000001;
function sE(n, r, o, s = !1) {
  const l = o.length;
  if (!l) return;
  r.x = r.y = 1;
  let c, f;
  for (let h = 0; h < l; h++) {
    (c = o[h]), (f = c.projectionDelta);
    const { visualElement: p } = c.options;
    (p && p.props.style && p.props.style.display === "contents") ||
      (s &&
        c.options.layoutScroll &&
        c.scroll &&
        c !== c.root &&
        ai(n, { x: -c.scroll.offset.x, y: -c.scroll.offset.y }),
      f && ((r.x *= f.x.scale), (r.y *= f.y.scale), Bg(n, f)),
      s && Cr(c.latestValues) && ai(n, c.latestValues));
  }
  r.x < Ep && r.x > Tp && (r.x = 1), r.y < Ep && r.y > Tp && (r.y = 1);
}
function si(n, r) {
  (n.min = n.min + r), (n.max = n.max + r);
}
function Cp(n, r, o, s, l = 0.5) {
  const c = _e(n.min, n.max, l);
  Wu(n, r, o, c, s);
}
function ai(n, r) {
  Cp(n.x, r.x, r.scaleX, r.scale, r.originX),
    Cp(n.y, r.y, r.scaleY, r.scale, r.originY);
}
function zg(n, r) {
  return Vg(oE(n.getBoundingClientRect(), r));
}
function aE(n, r, o) {
  const s = zg(n, o),
    { scroll: l } = r;
  return l && (si(s.x, l.offset.x), si(s.y, l.offset.y)), s;
}
const Ug = ({ current: n }) => (n ? n.ownerDocument.defaultView : null),
  lE = new WeakMap();
class uE {
  constructor(r) {
    (this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = Ue()),
      (this.visualElement = r);
  }
  start(r, { snapToCursor: o = !1 } = {}) {
    const { presenceContext: s } = this.visualElement;
    if (s && s.isPresent === !1) return;
    const l = (y) => {
        const { dragSnapToOrigin: m } = this.getProps();
        m ? this.pauseAnimation() : this.stopAnimation(),
          o && this.snapToCursor(Ao(y).point);
      },
      c = (y, m) => {
        const { drag: x, dragPropagation: T, onDragStart: R } = this.getProps();
        if (
          x &&
          !T &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = tS(x)),
          !this.openDragLock)
        )
          return;
        (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          Bt((C) => {
            let N = this.getAxisMotionValue(C).get() || 0;
            if (on.test(N)) {
              const { projection: D } = this.visualElement;
              if (D && D.layout) {
                const j = D.layout.layoutBox[C];
                j && (N = bt(j) * (parseFloat(N) / 100));
              }
            }
            this.originPoint[C] = N;
          }),
          R && Re.postRender(() => R(y, m)),
          ju(this.visualElement, "transform");
        const { animationState: P } = this.visualElement;
        P && P.setActive("whileDrag", !0);
      },
      f = (y, m) => {
        const {
          dragPropagation: x,
          dragDirectionLock: T,
          onDirectionLock: R,
          onDrag: P,
        } = this.getProps();
        if (!x && !this.openDragLock) return;
        const { offset: C } = m;
        if (T && this.currentDirection === null) {
          (this.currentDirection = cE(C)),
            this.currentDirection !== null && R && R(this.currentDirection);
          return;
        }
        this.updateAxis("x", m.point, C),
          this.updateAxis("y", m.point, C),
          this.visualElement.render(),
          P && P(y, m);
      },
      h = (y, m) => this.stop(y, m),
      p = () =>
        Bt((y) => {
          var m;
          return (
            this.getAnimationState(y) === "paused" &&
            ((m = this.getAxisMotionValue(y).animation) === null || m === void 0
              ? void 0
              : m.play())
          );
        }),
      { dragSnapToOrigin: g } = this.getProps();
    this.panSession = new Dg(
      r,
      {
        onSessionStart: l,
        onStart: c,
        onMove: f,
        onSessionEnd: h,
        resumeAnimation: p,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: g,
        contextWindow: Ug(this.visualElement),
      }
    );
  }
  stop(r, o) {
    const s = this.isDragging;
    if ((this.cancel(), !s)) return;
    const { velocity: l } = o;
    this.startAnimation(l);
    const { onDragEnd: c } = this.getProps();
    c && Re.postRender(() => c(r, o));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: r, animationState: o } = this.visualElement;
    r && (r.isAnimationBlocked = !1),
      this.panSession && this.panSession.end(),
      (this.panSession = void 0);
    const { dragPropagation: s } = this.getProps();
    !s &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      o && o.setActive("whileDrag", !1);
  }
  updateAxis(r, o, s) {
    const { drag: l } = this.getProps();
    if (!s || !Ws(r, l, this.currentDirection)) return;
    const c = this.getAxisMotionValue(r);
    let f = this.originPoint[r] + s[r];
    this.constraints &&
      this.constraints[r] &&
      (f = ZT(f, this.constraints[r], this.elastic[r])),
      c.set(f);
  }
  resolveConstraints() {
    var r;
    const { dragConstraints: o, dragElastic: s } = this.getProps(),
      l =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : (r = this.visualElement.projection) === null || r === void 0
          ? void 0
          : r.layout,
      c = this.constraints;
    o && ri(o)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : o && l
      ? (this.constraints = JT(l.layoutBox, o))
      : (this.constraints = !1),
      (this.elastic = rE(s)),
      c !== this.constraints &&
        l &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        Bt((f) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(f) &&
            (this.constraints[f] = nE(l.layoutBox[f], this.constraints[f]));
        });
  }
  resolveRefConstraints() {
    const { dragConstraints: r, onMeasureDragConstraints: o } = this.getProps();
    if (!r || !ri(r)) return !1;
    const s = r.current,
      { projection: l } = this.visualElement;
    if (!l || !l.layout) return !1;
    const c = aE(s, l.root, this.visualElement.getTransformPagePoint());
    let f = eE(l.layout.layoutBox, c);
    if (o) {
      const h = o(iE(f));
      (this.hasMutatedConstraints = !!h), h && (f = Vg(h));
    }
    return f;
  }
  startAnimation(r) {
    const {
        drag: o,
        dragMomentum: s,
        dragElastic: l,
        dragTransition: c,
        dragSnapToOrigin: f,
        onDragTransitionEnd: h,
      } = this.getProps(),
      p = this.constraints || {},
      g = Bt((y) => {
        if (!Ws(y, o, this.currentDirection)) return;
        let m = (p && p[y]) || {};
        f && (m = { min: 0, max: 0 });
        const x = l ? 200 : 1e6,
          T = l ? 40 : 1e7,
          R = {
            type: "inertia",
            velocity: s ? r[y] : 0,
            bounceStiffness: x,
            bounceDamping: T,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...c,
            ...m,
          };
        return this.startAxisValueAnimation(y, R);
      });
    return Promise.all(g).then(h);
  }
  startAxisValueAnimation(r, o) {
    const s = this.getAxisMotionValue(r);
    return (
      ju(this.visualElement, r), s.start(Mc(r, s, 0, o, this.visualElement, !1))
    );
  }
  stopAnimation() {
    Bt((r) => this.getAxisMotionValue(r).stop());
  }
  pauseAnimation() {
    Bt((r) => {
      var o;
      return (o = this.getAxisMotionValue(r).animation) === null || o === void 0
        ? void 0
        : o.pause();
    });
  }
  getAnimationState(r) {
    var o;
    return (o = this.getAxisMotionValue(r).animation) === null || o === void 0
      ? void 0
      : o.state;
  }
  getAxisMotionValue(r) {
    const o = `_drag${r.toUpperCase()}`,
      s = this.visualElement.getProps(),
      l = s[o];
    return (
      l ||
      this.visualElement.getValue(r, (s.initial ? s.initial[r] : void 0) || 0)
    );
  }
  snapToCursor(r) {
    Bt((o) => {
      const { drag: s } = this.getProps();
      if (!Ws(o, s, this.currentDirection)) return;
      const { projection: l } = this.visualElement,
        c = this.getAxisMotionValue(o);
      if (l && l.layout) {
        const { min: f, max: h } = l.layout.layoutBox[o];
        c.set(r[o] - _e(f, h, 0.5));
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: r, dragConstraints: o } = this.getProps(),
      { projection: s } = this.visualElement;
    if (!ri(o) || !s || !this.constraints) return;
    this.stopAnimation();
    const l = { x: 0, y: 0 };
    Bt((f) => {
      const h = this.getAxisMotionValue(f);
      if (h && this.constraints !== !1) {
        const p = h.get();
        l[f] = tE({ min: p, max: p }, this.constraints[f]);
      }
    });
    const { transformTemplate: c } = this.visualElement.getProps();
    (this.visualElement.current.style.transform = c ? c({}, "") : "none"),
      s.root && s.root.updateScroll(),
      s.updateLayout(),
      this.resolveConstraints(),
      Bt((f) => {
        if (!Ws(f, r, null)) return;
        const h = this.getAxisMotionValue(f),
          { min: p, max: g } = this.constraints[f];
        h.set(_e(p, g, l[f]));
      });
  }
  addListeners() {
    if (!this.visualElement.current) return;
    lE.set(this.visualElement, this);
    const r = this.visualElement.current,
      o = fo(r, "pointerdown", (p) => {
        const { drag: g, dragListener: y = !0 } = this.getProps();
        g && y && this.start(p);
      }),
      s = () => {
        const { dragConstraints: p } = this.getProps();
        ri(p) && p.current && (this.constraints = this.resolveRefConstraints());
      },
      { projection: l } = this.visualElement,
      c = l.addEventListener("measure", s);
    l && !l.layout && (l.root && l.root.updateScroll(), l.updateLayout()),
      Re.read(s);
    const f = So(window, "resize", () => this.scalePositionWithinConstraints()),
      h = l.addEventListener(
        "didUpdate",
        ({ delta: p, hasLayoutChanged: g }) => {
          this.isDragging &&
            g &&
            (Bt((y) => {
              const m = this.getAxisMotionValue(y);
              m &&
                ((this.originPoint[y] += p[y].translate),
                m.set(m.get() + p[y].translate));
            }),
            this.visualElement.render());
        }
      );
    return () => {
      f(), o(), c(), h && h();
    };
  }
  getProps() {
    const r = this.visualElement.getProps(),
      {
        drag: o = !1,
        dragDirectionLock: s = !1,
        dragPropagation: l = !1,
        dragConstraints: c = !1,
        dragElastic: f = $u,
        dragMomentum: h = !0,
      } = r;
    return {
      ...r,
      drag: o,
      dragDirectionLock: s,
      dragPropagation: l,
      dragConstraints: c,
      dragElastic: f,
      dragMomentum: h,
    };
  }
}
function Ws(n, r, o) {
  return (r === !0 || r === n) && (o === null || o === n);
}
function cE(n, r = 10) {
  let o = null;
  return Math.abs(n.y) > r ? (o = "y") : Math.abs(n.x) > r && (o = "x"), o;
}
class fE extends ir {
  constructor(r) {
    super(r),
      (this.removeGroupControls = At),
      (this.removeListeners = At),
      (this.controls = new uE(r));
  }
  mount() {
    const { dragControls: r } = this.node.getProps();
    r && (this.removeGroupControls = r.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || At);
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners();
  }
}
const kp = (n) => (r, o) => {
  n && Re.postRender(() => n(r, o));
};
class dE extends ir {
  constructor() {
    super(...arguments), (this.removePointerDownListener = At);
  }
  onPointerDown(r) {
    this.session = new Dg(r, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Ug(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: r,
      onPanStart: o,
      onPan: s,
      onPanEnd: l,
    } = this.node.getProps();
    return {
      onSessionStart: kp(r),
      onStart: kp(o),
      onMove: s,
      onEnd: (c, f) => {
        delete this.session, l && Re.postRender(() => l(c, f));
      },
    };
  }
  mount() {
    this.removePointerDownListener = fo(this.node.current, "pointerdown", (r) =>
      this.onPointerDown(r)
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
const Qs = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
function Pp(n, r) {
  return r.max === r.min ? 0 : (n / (r.max - r.min)) * 100;
}
const so = {
    correct: (n, r) => {
      if (!r.target) return n;
      if (typeof n == "string")
        if (ae.test(n)) n = parseFloat(n);
        else return n;
      const o = Pp(n, r.target.x),
        s = Pp(n, r.target.y);
      return `${o}% ${s}%`;
    },
  },
  hE = {
    correct: (n, { treeScale: r, projectionDelta: o }) => {
      const s = n,
        l = rr.parse(n);
      if (l.length > 5) return s;
      const c = rr.createTransformer(n),
        f = typeof l[0] != "number" ? 1 : 0,
        h = o.x.scale * r.x,
        p = o.y.scale * r.y;
      (l[0 + f] /= h), (l[1 + f] /= p);
      const g = _e(h, p, 0.5);
      return (
        typeof l[2 + f] == "number" && (l[2 + f] /= g),
        typeof l[3 + f] == "number" && (l[3 + f] /= g),
        c(l)
      );
    },
  };
class pE extends b.Component {
  componentDidMount() {
    const {
        visualElement: r,
        layoutGroup: o,
        switchLayoutGroup: s,
        layoutId: l,
      } = this.props,
      { projection: c } = r;
    D1(mE),
      c &&
        (o.group && o.group.add(c),
        s && s.register && l && s.register(c),
        c.root.didUpdate(),
        c.addEventListener("animationComplete", () => {
          this.safeToRemove();
        }),
        c.setOptions({
          ...c.options,
          onExitComplete: () => this.safeToRemove(),
        })),
      (Qs.hasEverUpdated = !0);
  }
  getSnapshotBeforeUpdate(r) {
    const {
        layoutDependency: o,
        visualElement: s,
        drag: l,
        isPresent: c,
      } = this.props,
      f = s.projection;
    return (
      f &&
        ((f.isPresent = c),
        l || r.layoutDependency !== o || o === void 0
          ? f.willUpdate()
          : this.safeToRemove(),
        r.isPresent !== c &&
          (c
            ? f.promote()
            : f.relegate() ||
              Re.postRender(() => {
                const h = f.getStack();
                (!h || !h.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: r } = this.props.visualElement;
    r &&
      (r.root.didUpdate(),
      ac.postRender(() => {
        !r.currentAnimation && r.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: r,
        layoutGroup: o,
        switchLayoutGroup: s,
      } = this.props,
      { projection: l } = r;
    l &&
      (l.scheduleCheckAfterUnmount(),
      o && o.group && o.group.remove(l),
      s && s.deregister && s.deregister(l));
  }
  safeToRemove() {
    const { safeToRemove: r } = this.props;
    r && r();
  }
  render() {
    return null;
  }
}
function $g(n) {
  const [r, o] = Xw(),
    s = b.useContext(km);
  return _.jsx(pE, {
    ...n,
    layoutGroup: s,
    switchLayoutGroup: b.useContext(_m),
    isPresent: r,
    safeToRemove: o,
  });
}
const mE = {
  borderRadius: {
    ...so,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius",
    ],
  },
  borderTopLeftRadius: so,
  borderTopRightRadius: so,
  borderBottomLeftRadius: so,
  borderBottomRightRadius: so,
  boxShadow: hE,
};
function gE(n, r, o) {
  const s = ft(n) ? n : xo(n);
  return s.start(Mc("", s, r, o)), s.animation;
}
function yE(n) {
  return n instanceof SVGElement && n.tagName !== "svg";
}
const vE = (n, r) => n.depth - r.depth;
class xE {
  constructor() {
    (this.children = []), (this.isDirty = !1);
  }
  add(r) {
    Sc(this.children, r), (this.isDirty = !0);
  }
  remove(r) {
    Tc(this.children, r), (this.isDirty = !0);
  }
  forEach(r) {
    this.isDirty && this.children.sort(vE),
      (this.isDirty = !1),
      this.children.forEach(r);
  }
}
function wE(n, r) {
  const o = sn.now(),
    s = ({ timestamp: l }) => {
      const c = l - o;
      c >= r && (nr(s), n(c - r));
    };
  return Re.read(s, !0), () => nr(s);
}
const Hg = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
  SE = Hg.length,
  Rp = (n) => (typeof n == "string" ? parseFloat(n) : n),
  Ap = (n) => typeof n == "number" || ae.test(n);
function TE(n, r, o, s, l, c) {
  l
    ? ((n.opacity = _e(0, o.opacity !== void 0 ? o.opacity : 1, EE(s))),
      (n.opacityExit = _e(r.opacity !== void 0 ? r.opacity : 1, 0, CE(s))))
    : c &&
      (n.opacity = _e(
        r.opacity !== void 0 ? r.opacity : 1,
        o.opacity !== void 0 ? o.opacity : 1,
        s
      ));
  for (let f = 0; f < SE; f++) {
    const h = `border${Hg[f]}Radius`;
    let p = bp(r, h),
      g = bp(o, h);
    if (p === void 0 && g === void 0) continue;
    p || (p = 0),
      g || (g = 0),
      p === 0 || g === 0 || Ap(p) === Ap(g)
        ? ((n[h] = Math.max(_e(Rp(p), Rp(g), s), 0)),
          (on.test(g) || on.test(p)) && (n[h] += "%"))
        : (n[h] = g);
  }
  (r.rotate || o.rotate) && (n.rotate = _e(r.rotate || 0, o.rotate || 0, s));
}
function bp(n, r) {
  return n[r] !== void 0 ? n[r] : n.borderRadius;
}
const EE = Wg(0, 0.5, ug),
  CE = Wg(0.5, 0.95, At);
function Wg(n, r, o) {
  return (s) => (s < n ? 0 : s > r ? 1 : o(ui(n, r, s)));
}
function Np(n, r) {
  (n.min = r.min), (n.max = r.max);
}
function Ft(n, r) {
  Np(n.x, r.x), Np(n.y, r.y);
}
function Lp(n, r) {
  (n.translate = r.translate),
    (n.scale = r.scale),
    (n.originPoint = r.originPoint),
    (n.origin = r.origin);
}
function Mp(n, r, o, s, l) {
  return (
    (n -= r), (n = oa(n, 1 / o, s)), l !== void 0 && (n = oa(n, 1 / l, s)), n
  );
}
function kE(n, r = 0, o = 1, s = 0.5, l, c = n, f = n) {
  if (
    (on.test(r) &&
      ((r = parseFloat(r)), (r = _e(f.min, f.max, r / 100) - f.min)),
    typeof r != "number")
  )
    return;
  let h = _e(c.min, c.max, s);
  n === c && (h -= r),
    (n.min = Mp(n.min, r, o, h, l)),
    (n.max = Mp(n.max, r, o, h, l));
}
function _p(n, r, [o, s, l], c, f) {
  kE(n, r[o], r[s], r[l], r.scale, c, f);
}
const PE = ["x", "scaleX", "originX"],
  RE = ["y", "scaleY", "originY"];
function Dp(n, r, o, s) {
  _p(n.x, r, PE, o ? o.x : void 0, s ? s.x : void 0),
    _p(n.y, r, RE, o ? o.y : void 0, s ? s.y : void 0);
}
function jp(n) {
  return n.translate === 0 && n.scale === 1;
}
function Kg(n) {
  return jp(n.x) && jp(n.y);
}
function Op(n, r) {
  return n.min === r.min && n.max === r.max;
}
function AE(n, r) {
  return Op(n.x, r.x) && Op(n.y, r.y);
}
function Ip(n, r) {
  return (
    Math.round(n.min) === Math.round(r.min) &&
    Math.round(n.max) === Math.round(r.max)
  );
}
function Gg(n, r) {
  return Ip(n.x, r.x) && Ip(n.y, r.y);
}
function Vp(n) {
  return bt(n.x) / bt(n.y);
}
function Fp(n, r) {
  return (
    n.translate === r.translate &&
    n.scale === r.scale &&
    n.originPoint === r.originPoint
  );
}
class bE {
  constructor() {
    this.members = [];
  }
  add(r) {
    Sc(this.members, r), r.scheduleRender();
  }
  remove(r) {
    if (
      (Tc(this.members, r),
      r === this.prevLead && (this.prevLead = void 0),
      r === this.lead)
    ) {
      const o = this.members[this.members.length - 1];
      o && this.promote(o);
    }
  }
  relegate(r) {
    const o = this.members.findIndex((l) => r === l);
    if (o === 0) return !1;
    let s;
    for (let l = o; l >= 0; l--) {
      const c = this.members[l];
      if (c.isPresent !== !1) {
        s = c;
        break;
      }
    }
    return s ? (this.promote(s), !0) : !1;
  }
  promote(r, o) {
    const s = this.lead;
    if (r !== s && ((this.prevLead = s), (this.lead = r), r.show(), s)) {
      s.instance && s.scheduleRender(),
        r.scheduleRender(),
        (r.resumeFrom = s),
        o && (r.resumeFrom.preserveOpacity = !0),
        s.snapshot &&
          ((r.snapshot = s.snapshot),
          (r.snapshot.latestValues = s.animationValues || s.latestValues)),
        r.root && r.root.isUpdating && (r.isLayoutDirty = !0);
      const { crossfade: l } = r.options;
      l === !1 && s.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((r) => {
      const { options: o, resumingFrom: s } = r;
      o.onExitComplete && o.onExitComplete(),
        s && s.options.onExitComplete && s.options.onExitComplete();
    });
  }
  scheduleRender() {
    this.members.forEach((r) => {
      r.instance && r.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
function NE(n, r, o) {
  let s = "";
  const l = n.x.translate / r.x,
    c = n.y.translate / r.y,
    f = o?.z || 0;
  if (
    ((l || c || f) && (s = `translate3d(${l}px, ${c}px, ${f}px) `),
    (r.x !== 1 || r.y !== 1) && (s += `scale(${1 / r.x}, ${1 / r.y}) `),
    o)
  ) {
    const {
      transformPerspective: g,
      rotate: y,
      rotateX: m,
      rotateY: x,
      skewX: T,
      skewY: R,
    } = o;
    g && (s = `perspective(${g}px) ${s}`),
      y && (s += `rotate(${y}deg) `),
      m && (s += `rotateX(${m}deg) `),
      x && (s += `rotateY(${x}deg) `),
      T && (s += `skewX(${T}deg) `),
      R && (s += `skewY(${R}deg) `);
  }
  const h = n.x.scale * r.x,
    p = n.y.scale * r.y;
  return (h !== 1 || p !== 1) && (s += `scale(${h}, ${p})`), s || "none";
}
const kr = {
    type: "projectionFrame",
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0,
  },
  uo = typeof window < "u" && window.MotionDebug !== void 0,
  wu = ["", "X", "Y", "Z"],
  LE = { visibility: "hidden" },
  Bp = 1e3;
let ME = 0;
function Su(n, r, o, s) {
  const { latestValues: l } = r;
  l[n] && ((o[n] = l[n]), r.setStaticValue(n, 0), s && (s[n] = 0));
}
function Yg(n) {
  if (((n.hasCheckedOptimisedAppear = !0), n.root === n)) return;
  const { visualElement: r } = n.options;
  if (!r) return;
  const o = ng(r);
  if (window.MotionHasOptimisedAnimation(o, "transform")) {
    const { layout: l, layoutId: c } = n.options;
    window.MotionCancelOptimisedAnimation(o, "transform", Re, !(l || c));
  }
  const { parent: s } = n;
  s && !s.hasCheckedOptimisedAppear && Yg(s);
}
function Xg({
  attachResizeListener: n,
  defaultParent: r,
  measureScroll: o,
  checkIsScrollRoot: s,
  resetTransform: l,
}) {
  return class {
    constructor(f = {}, h = r?.()) {
      (this.id = ME++),
        (this.animationId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          (this.projectionUpdateScheduled = !1),
            uo &&
              (kr.totalNodes =
                kr.resolvedTargetDeltas =
                kr.recalculatedProjection =
                  0),
            this.nodes.forEach(jE),
            this.nodes.forEach(BE),
            this.nodes.forEach(zE),
            this.nodes.forEach(OE),
            uo && window.MotionDebug.record(kr);
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = f),
        (this.root = h ? h.root || h : this),
        (this.path = h ? [...h.path, h] : []),
        (this.parent = h),
        (this.depth = h ? h.depth + 1 : 0);
      for (let p = 0; p < this.path.length; p++)
        this.path[p].shouldResetTransform = !0;
      this.root === this && (this.nodes = new xE());
    }
    addEventListener(f, h) {
      return (
        this.eventHandlers.has(f) || this.eventHandlers.set(f, new Ec()),
        this.eventHandlers.get(f).add(h)
      );
    }
    notifyListeners(f, ...h) {
      const p = this.eventHandlers.get(f);
      p && p.notify(...h);
    }
    hasListeners(f) {
      return this.eventHandlers.has(f);
    }
    mount(f, h = this.root.hasTreeAnimated) {
      if (this.instance) return;
      (this.isSVG = yE(f)), (this.instance = f);
      const { layoutId: p, layout: g, visualElement: y } = this.options;
      if (
        (y && !y.current && y.mount(f),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        h && (g || p) && (this.isLayoutDirty = !0),
        n)
      ) {
        let m;
        const x = () => (this.root.updateBlockedByResize = !1);
        n(f, () => {
          (this.root.updateBlockedByResize = !0),
            m && m(),
            (m = wE(x, 250)),
            Qs.hasAnimatedSinceResize &&
              ((Qs.hasAnimatedSinceResize = !1), this.nodes.forEach(Up));
        });
      }
      p && this.root.registerSharedNode(p, this),
        this.options.animate !== !1 &&
          y &&
          (p || g) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: m,
              hasLayoutChanged: x,
              hasRelativeTargetChanged: T,
              layout: R,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                (this.target = void 0), (this.relativeTarget = void 0);
                return;
              }
              const P =
                  this.options.transition || y.getDefaultTransition() || KE,
                { onLayoutAnimationStart: C, onLayoutAnimationComplete: N } =
                  y.getProps(),
                D = !this.targetLayout || !Gg(this.targetLayout, R) || T,
                j = !x && T;
              if (
                this.options.layoutRoot ||
                (this.resumeFrom && this.resumeFrom.instance) ||
                j ||
                (x && (D || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0)),
                  this.setAnimationOrigin(m, j);
                const W = { ...yc(P, "layout"), onPlay: C, onComplete: N };
                (y.shouldReduceMotion || this.options.layoutRoot) &&
                  ((W.delay = 0), (W.type = !1)),
                  this.startAnimation(W);
              } else
                x || Up(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete();
              this.targetLayout = R;
            }
          );
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const f = this.getStack();
      f && f.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        nr(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(UE),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: f } = this.options;
      return f && f.getProps().transformTemplate;
    }
    willUpdate(f = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          Yg(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const m = this.path[y];
        (m.shouldResetTransform = !0),
          m.updateScroll("snapshot"),
          m.options.layoutRoot && m.willUpdate(!1);
      }
      const { layoutId: h, layout: p } = this.options;
      if (h === void 0 && !p) return;
      const g = this.getTransformTemplate();
      (this.prevTransformTemplateValue = g ? g(this.latestValues, "") : void 0),
        this.updateSnapshot(),
        f && this.notifyListeners("willUpdate");
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(zp);
        return;
      }
      this.isUpdating || this.nodes.forEach(VE),
        (this.isUpdating = !1),
        this.nodes.forEach(FE),
        this.nodes.forEach(_E),
        this.nodes.forEach(DE),
        this.clearAllSnapshots();
      const h = sn.now();
      (it.delta = Pn(0, 1e3 / 60, h - it.timestamp)),
        (it.timestamp = h),
        (it.isProcessing = !0),
        fu.update.process(it),
        fu.preRender.process(it),
        fu.render.process(it),
        (it.isProcessing = !1);
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), ac.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(IE), this.sharedNodes.forEach($E);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        Re.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Re.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure());
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let p = 0; p < this.path.length; p++) this.path[p].updateScroll();
      const f = this.layout;
      (this.layout = this.measure(!1)),
        (this.layoutCorrected = Ue()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: h } = this.options;
      h &&
        h.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          f ? f.layoutBox : void 0
        );
    }
    updateScroll(f = "measure") {
      let h = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === f &&
          (h = !1),
        h)
      ) {
        const p = s(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: f,
          isRoot: p,
          offset: o(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : p,
        };
      }
    }
    resetTransform() {
      if (!l) return;
      const f =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        h = this.projectionDelta && !Kg(this.projectionDelta),
        p = this.getTransformTemplate(),
        g = p ? p(this.latestValues, "") : void 0,
        y = g !== this.prevTransformTemplateValue;
      f &&
        (h || Cr(this.latestValues) || y) &&
        (l(this.instance, g),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(f = !0) {
      const h = this.measurePageBox();
      let p = this.removeElementScroll(h);
      return (
        f && (p = this.removeTransform(p)),
        GE(p),
        {
          animationId: this.root.animationId,
          measuredBox: h,
          layoutBox: p,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      var f;
      const { visualElement: h } = this.options;
      if (!h) return Ue();
      const p = h.measureViewportBox();
      if (
        !(
          ((f = this.scroll) === null || f === void 0 ? void 0 : f.wasRoot) ||
          this.path.some(YE)
        )
      ) {
        const { scroll: y } = this.root;
        y && (si(p.x, y.offset.x), si(p.y, y.offset.y));
      }
      return p;
    }
    removeElementScroll(f) {
      var h;
      const p = Ue();
      if (
        (Ft(p, f), !((h = this.scroll) === null || h === void 0) && h.wasRoot)
      )
        return p;
      for (let g = 0; g < this.path.length; g++) {
        const y = this.path[g],
          { scroll: m, options: x } = y;
        y !== this.root &&
          m &&
          x.layoutScroll &&
          (m.wasRoot && Ft(p, f), si(p.x, m.offset.x), si(p.y, m.offset.y));
      }
      return p;
    }
    applyTransform(f, h = !1) {
      const p = Ue();
      Ft(p, f);
      for (let g = 0; g < this.path.length; g++) {
        const y = this.path[g];
        !h &&
          y.options.layoutScroll &&
          y.scroll &&
          y !== y.root &&
          ai(p, { x: -y.scroll.offset.x, y: -y.scroll.offset.y }),
          Cr(y.latestValues) && ai(p, y.latestValues);
      }
      return Cr(this.latestValues) && ai(p, this.latestValues), p;
    }
    removeTransform(f) {
      const h = Ue();
      Ft(h, f);
      for (let p = 0; p < this.path.length; p++) {
        const g = this.path[p];
        if (!g.instance || !Cr(g.latestValues)) continue;
        Hu(g.latestValues) && g.updateSnapshot();
        const y = Ue(),
          m = g.measurePageBox();
        Ft(y, m),
          Dp(h, g.latestValues, g.snapshot ? g.snapshot.layoutBox : void 0, y);
      }
      return Cr(this.latestValues) && Dp(h, this.latestValues), h;
    }
    setTargetDelta(f) {
      (this.targetDelta = f),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0);
    }
    setOptions(f) {
      this.options = {
        ...this.options,
        ...f,
        crossfade: f.crossfade !== void 0 ? f.crossfade : !0,
      };
    }
    clearMeasurements() {
      (this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1);
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== it.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(f = !1) {
      var h;
      const p = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = p.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = p.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = p.isSharedProjectionDirty);
      const g = !!this.resumingFrom || this !== p;
      if (
        !(
          f ||
          (g && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          (!((h = this.parent) === null || h === void 0) &&
            h.isProjectionDirty) ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: m, layoutId: x } = this.options;
      if (!(!this.layout || !(m || x))) {
        if (
          ((this.resolvedRelativeTargetAt = it.timestamp),
          !this.targetDelta && !this.relativeTarget)
        ) {
          const T = this.getClosestProjectingParent();
          T && T.layout && this.animationProgress !== 1
            ? ((this.relativeParent = T),
              this.forceRelativeParentToResolveTarget(),
              (this.relativeTarget = Ue()),
              (this.relativeTargetOrigin = Ue()),
              po(
                this.relativeTargetOrigin,
                this.layout.layoutBox,
                T.layout.layoutBox
              ),
              Ft(this.relativeTarget, this.relativeTargetOrigin))
            : (this.relativeParent = this.relativeTarget = void 0);
        }
        if (!(!this.relativeTarget && !this.targetDelta)) {
          if (
            (this.target ||
              ((this.target = Ue()), (this.targetWithTransforms = Ue())),
            this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.relativeParent &&
            this.relativeParent.target
              ? (this.forceRelativeParentToResolveTarget(),
                qT(
                  this.target,
                  this.relativeTarget,
                  this.relativeParent.target
                ))
              : this.targetDelta
              ? (this.resumingFrom
                  ? (this.target = this.applyTransform(this.layout.layoutBox))
                  : Ft(this.target, this.layout.layoutBox),
                Bg(this.target, this.targetDelta))
              : Ft(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget)
          ) {
            this.attemptToResolveRelativeTarget = !1;
            const T = this.getClosestProjectingParent();
            T &&
            !!T.resumingFrom == !!this.resumingFrom &&
            !T.options.layoutScroll &&
            T.target &&
            this.animationProgress !== 1
              ? ((this.relativeParent = T),
                this.forceRelativeParentToResolveTarget(),
                (this.relativeTarget = Ue()),
                (this.relativeTargetOrigin = Ue()),
                po(this.relativeTargetOrigin, this.target, T.target),
                Ft(this.relativeTarget, this.relativeTargetOrigin))
              : (this.relativeParent = this.relativeTarget = void 0);
          }
          uo && kr.resolvedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          Hu(this.parent.latestValues) ||
          Fg(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    calcProjection() {
      var f;
      const h = this.getLead(),
        p = !!this.resumingFrom || this !== h;
      let g = !0;
      if (
        ((this.isProjectionDirty ||
          (!((f = this.parent) === null || f === void 0) &&
            f.isProjectionDirty)) &&
          (g = !1),
        p &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (g = !1),
        this.resolvedRelativeTargetAt === it.timestamp && (g = !1),
        g)
      )
        return;
      const { layout: y, layoutId: m } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(y || m))
      )
        return;
      Ft(this.layoutCorrected, this.layout.layoutBox);
      const x = this.treeScale.x,
        T = this.treeScale.y;
      sE(this.layoutCorrected, this.treeScale, this.path, p),
        h.layout &&
          !h.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((h.target = h.layout.layoutBox), (h.targetWithTransforms = Ue()));
      const { target: R } = h;
      if (!R) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (Lp(this.prevProjectionDelta.x, this.projectionDelta.x),
          Lp(this.prevProjectionDelta.y, this.projectionDelta.y)),
        ho(this.projectionDelta, this.layoutCorrected, R, this.latestValues),
        (this.treeScale.x !== x ||
          this.treeScale.y !== T ||
          !Fp(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !Fp(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", R)),
        uo && kr.recalculatedProjection++;
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(f = !0) {
      var h;
      if (
        ((h = this.options.visualElement) === null ||
          h === void 0 ||
          h.scheduleRender(),
        f)
      ) {
        const p = this.getStack();
        p && p.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      (this.prevProjectionDelta = oi()),
        (this.projectionDelta = oi()),
        (this.projectionDeltaWithTransform = oi());
    }
    setAnimationOrigin(f, h = !1) {
      const p = this.snapshot,
        g = p ? p.latestValues : {},
        y = { ...this.latestValues },
        m = oi();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !h);
      const x = Ue(),
        T = p ? p.source : void 0,
        R = this.layout ? this.layout.source : void 0,
        P = T !== R,
        C = this.getStack(),
        N = !C || C.members.length <= 1,
        D = !!(P && !N && this.options.crossfade === !0 && !this.path.some(WE));
      this.animationProgress = 0;
      let j;
      (this.mixTargetDelta = (W) => {
        const $ = W / 1e3;
        $p(m.x, f.x, $),
          $p(m.y, f.y, $),
          this.setTargetDelta(m),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (po(x, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            HE(this.relativeTarget, this.relativeTargetOrigin, x, $),
            j && AE(this.relativeTarget, j) && (this.isProjectionDirty = !1),
            j || (j = Ue()),
            Ft(j, this.relativeTarget)),
          P &&
            ((this.animationValues = y), TE(y, g, this.latestValues, $, D, N)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = $);
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(f) {
      this.notifyListeners("animationStart"),
        this.currentAnimation && this.currentAnimation.stop(),
        this.resumingFrom &&
          this.resumingFrom.currentAnimation &&
          this.resumingFrom.currentAnimation.stop(),
        this.pendingAnimation &&
          (nr(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = Re.update(() => {
          (Qs.hasAnimatedSinceResize = !0),
            (this.currentAnimation = gE(0, Bp, {
              ...f,
              onUpdate: (h) => {
                this.mixTargetDelta(h), f.onUpdate && f.onUpdate(h);
              },
              onComplete: () => {
                f.onComplete && f.onComplete(), this.completeAnimation();
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0);
        }));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const f = this.getStack();
      f && f.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(Bp),
        this.currentAnimation.stop()),
        this.completeAnimation();
    }
    applyTransformsToTarget() {
      const f = this.getLead();
      let {
        targetWithTransforms: h,
        target: p,
        layout: g,
        latestValues: y,
      } = f;
      if (!(!h || !p || !g)) {
        if (
          this !== f &&
          this.layout &&
          g &&
          Qg(this.options.animationType, this.layout.layoutBox, g.layoutBox)
        ) {
          p = this.target || Ue();
          const m = bt(this.layout.layoutBox.x);
          (p.x.min = f.target.x.min), (p.x.max = p.x.min + m);
          const x = bt(this.layout.layoutBox.y);
          (p.y.min = f.target.y.min), (p.y.max = p.y.min + x);
        }
        Ft(h, p),
          ai(h, y),
          ho(this.projectionDeltaWithTransform, this.layoutCorrected, h, y);
      }
    }
    registerSharedNode(f, h) {
      this.sharedNodes.has(f) || this.sharedNodes.set(f, new bE()),
        this.sharedNodes.get(f).add(h);
      const g = h.options.initialPromotionConfig;
      h.promote({
        transition: g ? g.transition : void 0,
        preserveFollowOpacity:
          g && g.shouldPreserveFollowOpacity
            ? g.shouldPreserveFollowOpacity(h)
            : void 0,
      });
    }
    isLead() {
      const f = this.getStack();
      return f ? f.lead === this : !0;
    }
    getLead() {
      var f;
      const { layoutId: h } = this.options;
      return h
        ? ((f = this.getStack()) === null || f === void 0 ? void 0 : f.lead) ||
            this
        : this;
    }
    getPrevLead() {
      var f;
      const { layoutId: h } = this.options;
      return h
        ? (f = this.getStack()) === null || f === void 0
          ? void 0
          : f.prevLead
        : void 0;
    }
    getStack() {
      const { layoutId: f } = this.options;
      if (f) return this.root.sharedNodes.get(f);
    }
    promote({ needsReset: f, transition: h, preserveFollowOpacity: p } = {}) {
      const g = this.getStack();
      g && g.promote(this, p),
        f && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        h && this.setOptions({ transition: h });
    }
    relegate() {
      const f = this.getStack();
      return f ? f.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: f } = this.options;
      if (!f) return;
      let h = !1;
      const { latestValues: p } = f;
      if (
        ((p.z ||
          p.rotate ||
          p.rotateX ||
          p.rotateY ||
          p.rotateZ ||
          p.skewX ||
          p.skewY) &&
          (h = !0),
        !h)
      )
        return;
      const g = {};
      p.z && Su("z", f, g, this.animationValues);
      for (let y = 0; y < wu.length; y++)
        Su(`rotate${wu[y]}`, f, g, this.animationValues),
          Su(`skew${wu[y]}`, f, g, this.animationValues);
      f.render();
      for (const y in g)
        f.setStaticValue(y, g[y]),
          this.animationValues && (this.animationValues[y] = g[y]);
      f.scheduleRender();
    }
    getProjectionStyles(f) {
      var h, p;
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) return LE;
      const g = { visibility: "" },
        y = this.getTransformTemplate();
      if (this.needsReset)
        return (
          (this.needsReset = !1),
          (g.opacity = ""),
          (g.pointerEvents = Ys(f?.pointerEvents) || ""),
          (g.transform = y ? y(this.latestValues, "") : "none"),
          g
        );
      const m = this.getLead();
      if (!this.projectionDelta || !this.layout || !m.target) {
        const P = {};
        return (
          this.options.layoutId &&
            ((P.opacity =
              this.latestValues.opacity !== void 0
                ? this.latestValues.opacity
                : 1),
            (P.pointerEvents = Ys(f?.pointerEvents) || "")),
          this.hasProjected &&
            !Cr(this.latestValues) &&
            ((P.transform = y ? y({}, "") : "none"), (this.hasProjected = !1)),
          P
        );
      }
      const x = m.animationValues || m.latestValues;
      this.applyTransformsToTarget(),
        (g.transform = NE(
          this.projectionDeltaWithTransform,
          this.treeScale,
          x
        )),
        y && (g.transform = y(x, g.transform));
      const { x: T, y: R } = this.projectionDelta;
      (g.transformOrigin = `${T.origin * 100}% ${R.origin * 100}% 0`),
        m.animationValues
          ? (g.opacity =
              m === this
                ? (p =
                    (h = x.opacity) !== null && h !== void 0
                      ? h
                      : this.latestValues.opacity) !== null && p !== void 0
                  ? p
                  : 1
                : this.preserveOpacity
                ? this.latestValues.opacity
                : x.opacityExit)
          : (g.opacity =
              m === this
                ? x.opacity !== void 0
                  ? x.opacity
                  : ""
                : x.opacityExit !== void 0
                ? x.opacityExit
                : 0);
      for (const P in ea) {
        if (x[P] === void 0) continue;
        const { correct: C, applyTo: N } = ea[P],
          D = g.transform === "none" ? x[P] : C(x[P], m);
        if (N) {
          const j = N.length;
          for (let W = 0; W < j; W++) g[N[W]] = D;
        } else g[P] = D;
      }
      return (
        this.options.layoutId &&
          (g.pointerEvents = m === this ? Ys(f?.pointerEvents) || "" : "none"),
        g
      );
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((f) => {
        var h;
        return (h = f.currentAnimation) === null || h === void 0
          ? void 0
          : h.stop();
      }),
        this.root.nodes.forEach(zp),
        this.root.sharedNodes.clear();
    }
  };
}
function _E(n) {
  n.updateLayout();
}
function DE(n) {
  var r;
  const o =
    ((r = n.resumeFrom) === null || r === void 0 ? void 0 : r.snapshot) ||
    n.snapshot;
  if (n.isLead() && n.layout && o && n.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: l } = n.layout,
      { animationType: c } = n.options,
      f = o.source !== n.layout.source;
    c === "size"
      ? Bt((m) => {
          const x = f ? o.measuredBox[m] : o.layoutBox[m],
            T = bt(x);
          (x.min = s[m].min), (x.max = x.min + T);
        })
      : Qg(c, o.layoutBox, s) &&
        Bt((m) => {
          const x = f ? o.measuredBox[m] : o.layoutBox[m],
            T = bt(s[m]);
          (x.max = x.min + T),
            n.relativeTarget &&
              !n.currentAnimation &&
              ((n.isProjectionDirty = !0),
              (n.relativeTarget[m].max = n.relativeTarget[m].min + T));
        });
    const h = oi();
    ho(h, s, o.layoutBox);
    const p = oi();
    f ? ho(p, n.applyTransform(l, !0), o.measuredBox) : ho(p, s, o.layoutBox);
    const g = !Kg(h);
    let y = !1;
    if (!n.resumeFrom) {
      const m = n.getClosestProjectingParent();
      if (m && !m.resumeFrom) {
        const { snapshot: x, layout: T } = m;
        if (x && T) {
          const R = Ue();
          po(R, o.layoutBox, x.layoutBox);
          const P = Ue();
          po(P, s, T.layoutBox),
            Gg(R, P) || (y = !0),
            m.options.layoutRoot &&
              ((n.relativeTarget = P),
              (n.relativeTargetOrigin = R),
              (n.relativeParent = m));
        }
      }
    }
    n.notifyListeners("didUpdate", {
      layout: s,
      snapshot: o,
      delta: p,
      layoutDelta: h,
      hasLayoutChanged: g,
      hasRelativeTargetChanged: y,
    });
  } else if (n.isLead()) {
    const { onExitComplete: s } = n.options;
    s && s();
  }
  n.options.transition = void 0;
}
function jE(n) {
  uo && kr.totalNodes++,
    n.parent &&
      (n.isProjecting() || (n.isProjectionDirty = n.parent.isProjectionDirty),
      n.isSharedProjectionDirty ||
        (n.isSharedProjectionDirty = !!(
          n.isProjectionDirty ||
          n.parent.isProjectionDirty ||
          n.parent.isSharedProjectionDirty
        )),
      n.isTransformDirty || (n.isTransformDirty = n.parent.isTransformDirty));
}
function OE(n) {
  n.isProjectionDirty = n.isSharedProjectionDirty = n.isTransformDirty = !1;
}
function IE(n) {
  n.clearSnapshot();
}
function zp(n) {
  n.clearMeasurements();
}
function VE(n) {
  n.isLayoutDirty = !1;
}
function FE(n) {
  const { visualElement: r } = n.options;
  r && r.getProps().onBeforeLayoutMeasure && r.notify("BeforeLayoutMeasure"),
    n.resetTransform();
}
function Up(n) {
  n.finishAnimation(),
    (n.targetDelta = n.relativeTarget = n.target = void 0),
    (n.isProjectionDirty = !0);
}
function BE(n) {
  n.resolveTargetDelta();
}
function zE(n) {
  n.calcProjection();
}
function UE(n) {
  n.resetSkewAndRotation();
}
function $E(n) {
  n.removeLeadSnapshot();
}
function $p(n, r, o) {
  (n.translate = _e(r.translate, 0, o)),
    (n.scale = _e(r.scale, 1, o)),
    (n.origin = r.origin),
    (n.originPoint = r.originPoint);
}
function Hp(n, r, o, s) {
  (n.min = _e(r.min, o.min, s)), (n.max = _e(r.max, o.max, s));
}
function HE(n, r, o, s) {
  Hp(n.x, r.x, o.x, s), Hp(n.y, r.y, o.y, s);
}
function WE(n) {
  return n.animationValues && n.animationValues.opacityExit !== void 0;
}
const KE = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  Wp = (n) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(n),
  Kp = Wp("applewebkit/") && !Wp("chrome/") ? Math.round : At;
function Gp(n) {
  (n.min = Kp(n.min)), (n.max = Kp(n.max));
}
function GE(n) {
  Gp(n.x), Gp(n.y);
}
function Qg(n, r, o) {
  return (
    n === "position" || (n === "preserve-aspect" && !QT(Vp(r), Vp(o), 0.2))
  );
}
function YE(n) {
  var r;
  return (
    n !== n.root &&
    ((r = n.scroll) === null || r === void 0 ? void 0 : r.wasRoot)
  );
}
const XE = Xg({
    attachResizeListener: (n, r) => So(n, "resize", r),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body.scrollLeft,
      y: document.documentElement.scrollTop || document.body.scrollTop,
    }),
    checkIsScrollRoot: () => !0,
  }),
  Tu = { current: void 0 },
  qg = Xg({
    measureScroll: (n) => ({ x: n.scrollLeft, y: n.scrollTop }),
    defaultParent: () => {
      if (!Tu.current) {
        const n = new XE({});
        n.mount(window), n.setOptions({ layoutScroll: !0 }), (Tu.current = n);
      }
      return Tu.current;
    },
    resetTransform: (n, r) => {
      n.style.transform = r !== void 0 ? r : "none";
    },
    checkIsScrollRoot: (n) => window.getComputedStyle(n).position === "fixed",
  }),
  QE = {
    pan: { Feature: dE },
    drag: { Feature: fE, ProjectionNode: qg, MeasureLayout: $g },
  };
function Yp(n, r, o) {
  const { props: s } = n;
  n.animationState &&
    s.whileHover &&
    n.animationState.setActive("whileHover", o === "Start");
  const l = "onHover" + o,
    c = s[l];
  c && Re.postRender(() => c(r, Ao(r)));
}
class qE extends ir {
  mount() {
    const { current: r } = this.node;
    r &&
      (this.unmount = Q1(
        r,
        (o) => (Yp(this.node, o, "Start"), (s) => Yp(this.node, s, "End"))
      ));
  }
  unmount() {}
}
class ZE extends ir {
  constructor() {
    super(...arguments), (this.isActive = !1);
  }
  onFocus() {
    let r = !1;
    try {
      r = this.node.current.matches(":focus-visible");
    } catch {
      r = !0;
    }
    !r ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = Ro(
      So(this.node.current, "focus", () => this.onFocus()),
      So(this.node.current, "blur", () => this.onBlur())
    );
  }
  unmount() {}
}
function Xp(n, r, o) {
  const { props: s } = n;
  n.animationState &&
    s.whileTap &&
    n.animationState.setActive("whileTap", o === "Start");
  const l = "onTap" + (o === "End" ? "" : o),
    c = s[l];
  c && Re.postRender(() => c(r, Ao(r)));
}
class JE extends ir {
  mount() {
    const { current: r } = this.node;
    r &&
      (this.unmount = eS(
        r,
        (o) => (
          Xp(this.node, o, "Start"),
          (s, { success: l }) => Xp(this.node, s, l ? "End" : "Cancel")
        ),
        { useGlobalTarget: this.node.props.globalTapTarget }
      ));
  }
  unmount() {}
}
const Ku = new WeakMap(),
  Eu = new WeakMap(),
  eC = (n) => {
    const r = Ku.get(n.target);
    r && r(n);
  },
  tC = (n) => {
    n.forEach(eC);
  };
function nC({ root: n, ...r }) {
  const o = n || document;
  Eu.has(o) || Eu.set(o, {});
  const s = Eu.get(o),
    l = JSON.stringify(r);
  return s[l] || (s[l] = new IntersectionObserver(tC, { root: n, ...r })), s[l];
}
function rC(n, r, o) {
  const s = nC(r);
  return (
    Ku.set(n, o),
    s.observe(n),
    () => {
      Ku.delete(n), s.unobserve(n);
    }
  );
}
const iC = { some: 0, all: 1 };
class oC extends ir {
  constructor() {
    super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
  }
  startObserver() {
    this.unmount();
    const { viewport: r = {} } = this.node.getProps(),
      { root: o, margin: s, amount: l = "some", once: c } = r,
      f = {
        root: o ? o.current : void 0,
        rootMargin: s,
        threshold: typeof l == "number" ? l : iC[l],
      },
      h = (p) => {
        const { isIntersecting: g } = p;
        if (
          this.isInView === g ||
          ((this.isInView = g), c && !g && this.hasEnteredView)
        )
          return;
        g && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", g);
        const { onViewportEnter: y, onViewportLeave: m } = this.node.getProps(),
          x = g ? y : m;
        x && x(p);
      };
    return rC(this.node.current, f, h);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: r, prevProps: o } = this.node;
    ["amount", "margin", "root"].some(sC(r, o)) && this.startObserver();
  }
  unmount() {}
}
function sC({ viewport: n = {} }, { viewport: r = {} } = {}) {
  return (o) => n[o] !== r[o];
}
const aC = {
    inView: { Feature: oC },
    tap: { Feature: JE },
    focus: { Feature: ZE },
    hover: { Feature: qE },
  },
  lC = { layout: { ProjectionNode: qg, MeasureLayout: $g } },
  Gu = { current: null },
  Zg = { current: !1 };
function uC() {
  if (((Zg.current = !0), !!nc))
    if (window.matchMedia) {
      const n = window.matchMedia("(prefers-reduced-motion)"),
        r = () => (Gu.current = n.matches);
      n.addListener(r), r();
    } else Gu.current = !1;
}
const cC = [...Eg, ct, rr],
  fC = (n) => cC.find(Tg(n)),
  Qp = new WeakMap();
function dC(n, r, o) {
  for (const s in r) {
    const l = r[s],
      c = o[s];
    if (ft(l)) n.addValue(s, l);
    else if (ft(c)) n.addValue(s, xo(l, { owner: n }));
    else if (c !== l)
      if (n.hasValue(s)) {
        const f = n.getValue(s);
        f.liveStyle === !0 ? f.jump(l) : f.hasAnimated || f.set(l);
      } else {
        const f = n.getStaticValue(s);
        n.addValue(s, xo(f !== void 0 ? f : l, { owner: n }));
      }
  }
  for (const s in o) r[s] === void 0 && n.removeValue(s);
  return r;
}
const qp = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
class hC {
  scrapeMotionValuesFromProps(r, o, s) {
    return {};
  }
  constructor(
    {
      parent: r,
      props: o,
      presenceContext: s,
      reducedMotionConfig: l,
      blockInitialAnimation: c,
      visualState: f,
    },
    h = {}
  ) {
    (this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.values = new Map()),
      (this.KeyframeResolver = bc),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const T = sn.now();
        this.renderScheduledAt < T &&
          ((this.renderScheduledAt = T), Re.render(this.render, !1, !0));
      });
    const { latestValues: p, renderState: g, onUpdate: y } = f;
    (this.onUpdate = y),
      (this.latestValues = p),
      (this.baseTarget = { ...p }),
      (this.initialValues = o.initial ? { ...p } : {}),
      (this.renderState = g),
      (this.parent = r),
      (this.props = o),
      (this.presenceContext = s),
      (this.depth = r ? r.depth + 1 : 0),
      (this.reducedMotionConfig = l),
      (this.options = h),
      (this.blockInitialAnimation = !!c),
      (this.isControllingVariants = fa(o)),
      (this.isVariantNode = Lm(o)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(r && r.current));
    const { willChange: m, ...x } = this.scrapeMotionValuesFromProps(
      o,
      {},
      this
    );
    for (const T in x) {
      const R = x[T];
      p[T] !== void 0 && ft(R) && R.set(p[T], !1);
    }
  }
  mount(r) {
    (this.current = r),
      Qp.set(r, this),
      this.projection && !this.projection.instance && this.projection.mount(r),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((o, s) => this.bindToMotionValue(s, o)),
      Zg.current || uC(),
      (this.shouldReduceMotion =
        this.reducedMotionConfig === "never"
          ? !1
          : this.reducedMotionConfig === "always"
          ? !0
          : Gu.current),
      this.parent && this.parent.children.add(this),
      this.update(this.props, this.presenceContext);
  }
  unmount() {
    Qp.delete(this.current),
      this.projection && this.projection.unmount(),
      nr(this.notifyUpdate),
      nr(this.render),
      this.valueSubscriptions.forEach((r) => r()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent && this.parent.children.delete(this);
    for (const r in this.events) this.events[r].clear();
    for (const r in this.features) {
      const o = this.features[r];
      o && (o.unmount(), (o.isMounted = !1));
    }
    this.current = null;
  }
  bindToMotionValue(r, o) {
    this.valueSubscriptions.has(r) && this.valueSubscriptions.get(r)();
    const s = Nr.has(r),
      l = o.on("change", (h) => {
        (this.latestValues[r] = h),
          this.props.onUpdate && Re.preRender(this.notifyUpdate),
          s && this.projection && (this.projection.isTransformDirty = !0);
      }),
      c = o.on("renderRequest", this.scheduleRender);
    let f;
    window.MotionCheckAppearSync &&
      (f = window.MotionCheckAppearSync(this, r, o)),
      this.valueSubscriptions.set(r, () => {
        l(), c(), f && f(), o.owner && o.stop();
      });
  }
  sortNodePosition(r) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== r.type
      ? 0
      : this.sortInstanceNodePosition(this.current, r.current);
  }
  updateFeatures() {
    let r = "animation";
    for (r in ci) {
      const o = ci[r];
      if (!o) continue;
      const { isEnabled: s, Feature: l } = o;
      if (
        (!this.features[r] &&
          l &&
          s(this.props) &&
          (this.features[r] = new l(this)),
        this.features[r])
      ) {
        const c = this.features[r];
        c.isMounted ? c.update() : (c.mount(), (c.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : Ue();
  }
  getStaticValue(r) {
    return this.latestValues[r];
  }
  setStaticValue(r, o) {
    this.latestValues[r] = o;
  }
  update(r, o) {
    (r.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = r),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = o);
    for (let s = 0; s < qp.length; s++) {
      const l = qp[s];
      this.propEventSubscriptions[l] &&
        (this.propEventSubscriptions[l](),
        delete this.propEventSubscriptions[l]);
      const c = "on" + l,
        f = r[c];
      f && (this.propEventSubscriptions[l] = this.on(l, f));
    }
    (this.prevMotionValues = dC(
      this,
      this.scrapeMotionValuesFromProps(r, this.prevProps, this),
      this.prevMotionValues
    )),
      this.handleChildMotionValue && this.handleChildMotionValue(),
      this.onUpdate && this.onUpdate(this);
  }
  getProps() {
    return this.props;
  }
  getVariant(r) {
    return this.props.variants ? this.props.variants[r] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
      ? this.parent.getClosestVariantNode()
      : void 0;
  }
  addVariantChild(r) {
    const o = this.getClosestVariantNode();
    if (o)
      return (
        o.variantChildren && o.variantChildren.add(r),
        () => o.variantChildren.delete(r)
      );
  }
  addValue(r, o) {
    const s = this.values.get(r);
    o !== s &&
      (s && this.removeValue(r),
      this.bindToMotionValue(r, o),
      this.values.set(r, o),
      (this.latestValues[r] = o.get()));
  }
  removeValue(r) {
    this.values.delete(r);
    const o = this.valueSubscriptions.get(r);
    o && (o(), this.valueSubscriptions.delete(r)),
      delete this.latestValues[r],
      this.removeValueFromRenderState(r, this.renderState);
  }
  hasValue(r) {
    return this.values.has(r);
  }
  getValue(r, o) {
    if (this.props.values && this.props.values[r]) return this.props.values[r];
    let s = this.values.get(r);
    return (
      s === void 0 &&
        o !== void 0 &&
        ((s = xo(o === null ? void 0 : o, { owner: this })),
        this.addValue(r, s)),
      s
    );
  }
  readValue(r, o) {
    var s;
    let l =
      this.latestValues[r] !== void 0 || !this.current
        ? this.latestValues[r]
        : (s = this.getBaseTargetFromProps(this.props, r)) !== null &&
          s !== void 0
        ? s
        : this.readValueFromInstance(this.current, r, this.options);
    return (
      l != null &&
        (typeof l == "string" && (wg(l) || fg(l))
          ? (l = parseFloat(l))
          : !fC(l) && rr.test(o) && (l = yg(r, o)),
        this.setBaseTarget(r, ft(l) ? l.get() : l)),
      ft(l) ? l.get() : l
    );
  }
  setBaseTarget(r, o) {
    this.baseTarget[r] = o;
  }
  getBaseTarget(r) {
    var o;
    const { initial: s } = this.props;
    let l;
    if (typeof s == "string" || typeof s == "object") {
      const f = uc(
        this.props,
        s,
        (o = this.presenceContext) === null || o === void 0 ? void 0 : o.custom
      );
      f && (l = f[r]);
    }
    if (s && l !== void 0) return l;
    const c = this.getBaseTargetFromProps(this.props, r);
    return c !== void 0 && !ft(c)
      ? c
      : this.initialValues[r] !== void 0 && l === void 0
      ? void 0
      : this.baseTarget[r];
  }
  on(r, o) {
    return this.events[r] || (this.events[r] = new Ec()), this.events[r].add(o);
  }
  notify(r, ...o) {
    this.events[r] && this.events[r].notify(...o);
  }
}
class Jg extends hC {
  constructor() {
    super(...arguments), (this.KeyframeResolver = Cg);
  }
  sortInstanceNodePosition(r, o) {
    return r.compareDocumentPosition(o) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(r, o) {
    return r.style ? r.style[o] : void 0;
  }
  removeValueFromRenderState(r, { vars: o, style: s }) {
    delete o[r], delete s[r];
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: r } = this.props;
    ft(r) &&
      (this.childSubscription = r.on("change", (o) => {
        this.current && (this.current.textContent = `${o}`);
      }));
  }
}
function pC(n) {
  return window.getComputedStyle(n);
}
class mC extends Jg {
  constructor() {
    super(...arguments), (this.type = "html"), (this.renderInstance = Bm);
  }
  readValueFromInstance(r, o) {
    if (Nr.has(o)) {
      const s = Ac(o);
      return (s && s.default) || 0;
    } else {
      const s = pC(r),
        l = (Im(o) ? s.getPropertyValue(o) : s[o]) || 0;
      return typeof l == "string" ? l.trim() : l;
    }
  }
  measureInstanceViewportBox(r, { transformPagePoint: o }) {
    return zg(r, o);
  }
  build(r, o, s) {
    dc(r, o, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(r, o, s) {
    return gc(r, o, s);
  }
}
class gC extends Jg {
  constructor() {
    super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = Ue);
  }
  getBaseTargetFromProps(r, o) {
    return r[o];
  }
  readValueFromInstance(r, o) {
    if (Nr.has(o)) {
      const s = Ac(o);
      return (s && s.default) || 0;
    }
    return (o = zm.has(o) ? o : sc(o)), r.getAttribute(o);
  }
  scrapeMotionValuesFromProps(r, o, s) {
    return Hm(r, o, s);
  }
  build(r, o, s) {
    hc(r, o, this.isSVGTag, s.transformTemplate);
  }
  renderInstance(r, o, s, l) {
    Um(r, o, s, l);
  }
  mount(r) {
    (this.isSVGTag = mc(r.tagName)), super.mount(r);
  }
}
const yC = (n, r) =>
    lc(n) ? new gC(r) : new mC(r, { allowProjection: n !== b.Fragment }),
  vC = $1({ ...zT, ...aC, ...QE, ...lC }, yC),
  Tn = i1(vC);
const xC = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  ey = (...n) =>
    n
      .filter((r, o, s) => !!r && r.trim() !== "" && s.indexOf(r) === o)
      .join(" ")
      .trim();
var wC = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const SC = b.forwardRef(
  (
    {
      color: n = "currentColor",
      size: r = 24,
      strokeWidth: o = 2,
      absoluteStrokeWidth: s,
      className: l = "",
      children: c,
      iconNode: f,
      ...h
    },
    p
  ) =>
    b.createElement(
      "svg",
      {
        ref: p,
        ...wC,
        width: r,
        height: r,
        stroke: n,
        strokeWidth: s ? (Number(o) * 24) / Number(r) : o,
        className: ey("lucide", l),
        ...h,
      },
      [
        ...f.map(([g, y]) => b.createElement(g, y)),
        ...(Array.isArray(c) ? c : [c]),
      ]
    )
);
const pa = (n, r) => {
  const o = b.forwardRef(({ className: s, ...l }, c) =>
    b.createElement(SC, {
      ref: c,
      iconNode: r,
      className: ey(`lucide-${xC(n)}`, s),
      ...l,
    })
  );
  return (o.displayName = `${n}`), o;
};
const TC = pa("Copy", [
  [
    "rect",
    {
      width: "14",
      height: "14",
      x: "8",
      y: "8",
      rx: "2",
      ry: "2",
      key: "17jyea",
    },
  ],
  [
    "path",
    {
      d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
      key: "zix9uf",
    },
  ],
]);
const EC = pa("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  [
    "path",
    {
      d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
      key: "a6xqqp",
    },
  ],
]);
const CC = pa("Rocket", [
  [
    "path",
    {
      d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
      key: "m3kijz",
    },
  ],
  [
    "path",
    {
      d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
      key: "1fmvmk",
    },
  ],
  ["path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0", key: "1f8sc4" }],
  ["path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5", key: "qeys4" }],
]);
const Zp = pa("TrendingUp", [
    ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
    ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }],
  ]),
  Yu = ({
    children: n,
    onClick: r,
    href: o,
    color: s = "magenta",
    className: l = "",
    icon: c,
    ...f
  }) => {
    const h = {
        cyan: {
          border: "neon-border-cyan",
          glow: "neon-glow-cyan",
          text: "text-neon-cyan",
          bg: "bg-neon-cyan",
        },
        magenta: {
          border: "neon-border-magenta",
          glow: "neon-glow-magenta",
          text: "text-neon-magenta",
          bg: "bg-neon-magenta",
        },
        lime: {
          border: "neon-border-lime",
          glow: "neon-glow-lime",
          text: "text-neon-lime",
          bg: "bg-neon-lime",
        },
        "electric-blue": {
          border: "neon-border-electric-blue",
          glow: "neon-glow-electric-blue",
          text: "text-neon-electric-blue",
          bg: "bg-neon-electric-blue",
        },
        purple: {
          border: "neon-border-purple",
          glow: "neon-glow-purple",
          text: "text-neon-purple",
          bg: "bg-neon-purple",
        },
      },
      p = h[s] || h.magenta,
      g = `
    inline-flex items-center justify-center gap-3 
    px-8 py-4 
    bg-[hsl(var(--dark-surface))] 
    ${p.border} 
    ${p.text}
    rounded-xl 
    font-bold text-lg 
    hover:scale-105 
    hover:${p.glow}
    active:scale-95 
    transition-all duration-200
    cursor-pointer
    ${l}
  `;
    return o
      ? _.jsxs("a", {
          href: o,
          className: g,
          ...f,
          children: [c && _.jsx(c, { className: "w-6 h-6" }), n],
        })
      : _.jsxs("button", {
          onClick: r,
          className: g,
          ...f,
          children: [c && _.jsx(c, { className: "w-6 h-6" }), n],
        });
  },
  kC = ({ leftContent: n, rightContent: r, children: o }) =>
    _.jsxs("div", {
      className: "split-container",
      children: [
        _.jsx(Tn.div, {
          className: "split-left",
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.6 },
          children: n,
        }),
        _.jsx(Tn.div, {
          className: "split-right bg-background",
          initial: { opacity: 0, x: 20 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.6, delay: 0.2 },
          children: r || o,
        }),
      ],
    }),
  PC = () =>
    _.jsx("header", {
      className:
        "sticky top-0 z-50 w-full bg-[#1a1a1a] text-white neo-border border-b-4 border-t-0 border-l-0 border-r-0 border-foreground",
      children: _.jsxs("div", {
        className:
          "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between",
        children: [
          _.jsx(Tn.div, {
            className: "flex items-center gap-3 cursor-pointer",
            whileHover: { scale: 1.05, rotate: -2 },
            whileTap: { scale: 0.95 },
            children: _.jsx("img", {
              src: "/horizons-cdn.hostinger.com/b004b484-b215-4bd3-b425-e66574c21b64/09f02890aac5fdebb7dddc8e7db1c505.png",
              alt: "$GENZ Logo",
              className: "h-14 object-contain",
            }),
          }),
          _.jsxs("nav", {
            className: "hidden md:flex items-center gap-8 font-bold text-lg",
            children: [
              _.jsx("a", {
                href: "#about",
                className:
                  "hover:text-primary transition-colors hover:skew-x-[-10deg] inline-block",
                children: "About",
              }),
              _.jsx("a", {
                href: "#tokenomics",
                className:
                  "hover:text-secondary transition-colors hover:skew-x-[10deg] inline-block",
                children: "Tokenomics",
              }),
              _.jsx("a", {
                href: "#socials",
                className:
                  "hover:text-accent transition-colors hover:-translate-y-1 inline-block",
                children: "Socials",
              }),
            ],
          }),
          _.jsx("div", {
            className: "flex items-center",
            children: _.jsx(Yu, {
              color: "lime",
              className: "!py-2 !px-6 text-sm uppercase",
              children: "Buy $GENZ",
            }),
          }),
        ],
      }),
    }),
  RC = ({
    children: n,
    className: r = "",
    glowColor: o = "magenta",
    intensity: s = "normal",
  }) => {
    const l = {
        cyan: "text-neon-cyan",
        magenta: "text-neon-magenta",
        lime: "text-neon-lime",
        "electric-blue": "text-neon-electric-blue",
        purple: "text-neon-purple",
      },
      c = s === "subtle" ? "animate-glitch-subtle" : "animate-glitch";
    return _.jsx("span", {
      className: `inline-block ${l[o] || l.magenta} ${c} ${r}`,
      style: {
        textShadow: `
          0 0 10px currentColor,
          0 0 20px currentColor,
          0 0 30px currentColor
        `,
      },
      children: n,
    });
  },
  AC = () =>
    _.jsxs("footer", {
      className:
        "bg-foreground text-background py-12 px-4 neo-border border-t-8 border-primary relative overflow-hidden",
      children: [
        _.jsxs("div", {
          className:
            "absolute inset-0 opacity-5 pointer-events-none overflow-hidden flex flex-col justify-center",
          children: [
            _.jsx("span", {
              className:
                "text-[10vw] font-black whitespace-nowrap leading-none",
              children: "$GENZ $GENZ $GENZ $GENZ",
            }),
            _.jsx("span", {
              className:
                "text-[10vw] font-black whitespace-nowrap leading-none translate-x-[-10%]",
              children: "$GENZ $GENZ $GENZ $GENZ",
            }),
          ],
        }),
        _.jsxs("div", {
          className:
            "max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center gap-6",
          children: [
            _.jsxs("div", {
              className: "flex items-center gap-4",
              children: [
                _.jsx("img", {
                  src: "/horizons-cdn.hostinger.com/b004b484-b215-4bd3-b425-e66574c21b64/2ffda55a9636b2ca52b18fa65221dd37.png",
                  alt: "$GENZ Logo",
                  className:
                    "w-16 h-16 object-contain rounded-full border-4 border-background",
                }),
                _.jsx("h2", {
                  className: "text-4xl font-black",
                  children: _.jsx(RC, {
                    glowColor: "magenta",
                    children: "$GENZ ETF",
                  }),
                }),
              ],
            }),
            _.jsx("p", {
              className: "text-lg max-w-md font-medium text-background/80",
              children: "Lets make Eth great again.",
            }),
            _.jsxs("div", {
              className:
                "mt-8 pt-8 border-t border-background/20 w-full text-sm font-medium text-background/50 flex flex-col gap-2",
              children: [
                _.jsx("p", {
                  children:
                    "Disclaimer: $GENZ is a meme coin. It has no intrinsic value or expectation of financial return. DYOR and don't invest your rent money.",
                }),
                _.jsxs("p", {
                  children: [
                    "© ",
                    new Date().getFullYear(),
                    " $GENZ. All vibes reserved.",
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  Jp = [
    "🚀",
    "💎",
    "💀",
    "🔥",
    "👽",
    "👾",
    "💯",
    "💸",
    "📈",
    "🦍",
    "🤡",
    "👀",
    "🧢",
    "FR FR",
    "NO CAP",
    "SHEESH",
    "W",
    "BASED",
    "STONKS",
    "MOON",
  ],
  bC = Array.from({ length: 40 }).map((n, r) => ({
    id: r,
    content: Jp[r % Jp.length],
    top: `${Math.floor(Math.random() * 100)}%`,
    left: `${Math.floor(Math.random() * 100)}%`,
    duration: 15 + Math.floor(Math.random() * 15),
    delay: Math.floor(Math.random() * 5),
    scale: 0.5 + Math.random() * 1.5,
  })),
  NC = ({ content: n, top: r, left: o, duration: s, delay: l, scale: c }) =>
    _.jsx(Tn.div, {
      className:
        "absolute text-2xl md:text-4xl font-bold opacity-20 pointer-events-none select-none text-white",
      style: { top: r, left: o, scale: c },
      animate: {
        y: [0, -40, 40, 0],
        x: [0, 30, -30, 0],
        rotate: [0, 20, -20, 0],
      },
      transition: { duration: s, repeat: 1 / 0, ease: "easeInOut", delay: l },
      children: n,
    }),
  em = () => {
    const n = (s) => {
        navigator.clipboard.writeText(s),
          Zx.success("Contract Address Copied! LFG 🚀", {
            style: {
              background: "hsl(var(--primary))",
              color: "black",
              border: "4px solid black",
              fontWeight: "bold",
            },
          });
      },
      r = _.jsx("div", {
        className: "w-full h-full bg-black overflow-hidden",
        children: _.jsx("img", {
          src: "/horizons-cdn.hostinger.com/b004b484-b215-4bd3-b425-e66574c21b64/9e30bc70c4f9f4b34e369a8732fa66da.gif",
          alt: "Bright Minecraft-style landscape with orange block path over green valley under blue sky",
          className: "w-full h-full object-cover",
        }),
      }),
      o = _.jsxs("div", {
        className:
          "flex flex-col min-h-screen bg-[#1a1a1a] text-white overflow-x-hidden relative",
        children: [
          _.jsx(PC, {}),
          _.jsxs("div", {
            className: "flex-1 relative",
            children: [
              _.jsx("div", {
                className:
                  "absolute inset-0 pointer-events-none z-0 overflow-hidden",
                children: bC.map((s) => _.jsx(NC, { ...s }, s.id)),
              }),
              _.jsx("section", {
                className:
                  "relative min-h-[80vh] flex items-center justify-center px-4 py-16 z-10",
                children: _.jsxs("div", {
                  className:
                    "max-w-3xl mx-auto flex flex-col items-center text-center gap-6",
                  children: [
                    _.jsxs(Tn.div, {
                      initial: { scale: 0, rotate: -180 },
                      animate: { scale: 1, rotate: 0 },
                      transition: {
                        type: "spring",
                        damping: 12,
                        stiffness: 100,
                      },
                      className: "relative",
                      children: [
                        _.jsx("div", {
                          className:
                            "absolute inset-0 bg-primary rounded-full blur-3xl opacity-50 animate-pulse",
                        }),
                        _.jsx("img", {
                          src: "/horizons-cdn.hostinger.com/b004b484-b215-4bd3-b425-e66574c21b64/2ffda55a9636b2ca52b18fa65221dd37.png",
                          alt: "$GENZ Logo",
                          className:
                            "w-40 h-40 md:w-56 md:h-56 object-contain relative z-10 neo-border rounded-full shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-background",
                        }),
                      ],
                    }),
                    _.jsxs("div", {
                      className: "space-y-0 relative z-10 my-2",
                      children: [
                        _.jsx(Tn.img, {
                          src: "/horizons-cdn.hostinger.com/b004b484-b215-4bd3-b425-e66574c21b64/6ffc7e185e5ab0487be4171bd59374bd.png",
                          alt: "$GENZ Neon Logo",
                          className:
                            "w-48 md:w-64 lg:w-80 max-w-full h-auto object-contain mx-auto",
                          initial: { opacity: 0, y: 20 },
                          animate: { opacity: 1, y: 0 },
                          transition: { delay: 0.2, duration: 0.6 },
                        }),
                        _.jsx("h2", {
                          className:
                            "text-5xl md:text-6xl lg:text-7xl tiktok-heading text-secondary -mt-2",
                          children: "ETF",
                        }),
                        _.jsx("p", {
                          className:
                            "text-xl md:text-2xl font-bold max-w-xl mx-auto bg-white text-black p-3 -rotate-2 neo-border mt-2",
                          children: "FLIP THE ETF.",
                        }),
                      ],
                    }),
                    _.jsxs(Tn.div, {
                      className: "flex flex-col sm:flex-row gap-4 mt-8",
                      initial: { opacity: 0, y: 30 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.3 },
                      children: [
                        _.jsx("a", {
                          href: "https://www.livo.trade/token/0x7a1943613dceb741676e2f34a5ae1160f9361110",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: _.jsx(Yu, {
                            color: "magenta",
                            className:
                              "text-lg px-8 py-4 uppercase tracking-wider",
                            icon: CC,
                            children: "Ape In Now",
                          }),
                        }),
                        _.jsx("a", {
                          href: "https://dexscreener.com/ethereum/0xb3bcc2788f0157e1be1f0e489732963092437690",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: _.jsx(Yu, {
                            color: "cyan",
                            className:
                              "text-lg px-8 py-4 uppercase tracking-wider",
                            icon: Zp,
                            children: "View Chart",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              _.jsx("div", {
                className:
                  "bg-primary text-black py-3 border-y-4 border-black overflow-hidden flex whitespace-nowrap relative z-10",
                children: _.jsxs("div", {
                  className:
                    "animate-marquee flex gap-6 items-center text-2xl font-black uppercase tracking-widest text-black",
                  children: [
                    _.jsx("span", { children: "* WE LIKE THE COIN *" }),
                    _.jsx("span", { children: "* ZERO TAXES *" }),
                    _.jsx("span", { children: "* GUD COMM *" }),
                    _.jsx("span", { children: "* BASED *" }),
                    _.jsx("span", { children: "* STONKS *" }),
                    _.jsx("span", { children: "* FUCK TAXES *" }),
                    _.jsx("span", { children: "* COMMUNITY DRIVEN *" }),
                    _.jsx("span", { children: "* NO CAP *" }),
                  ],
                }),
              }),
              _.jsx("section", {
                id: "about",
                className:
                  "py-16 px-4 relative z-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiM0NDQiLz48L3N2Zz4=')]",
                children: _.jsxs("div", {
                  className:
                    "max-w-2xl mx-auto neo-border bg-white text-black p-6 md:p-10 shadow-[12px_12px_0px_0px_rgba(255,0,255,1)] hover:-translate-y-2 transition-transform duration-300",
                  children: [
                    _.jsx("h2", {
                      className:
                        "text-4xl md:text-5xl font-black mb-6 uppercase text-center rotate-1 bg-secondary text-black inline-block px-4 py-2",
                      children: "WTF is $GENZ?",
                    }),
                    _.jsxs("div", {
                      className:
                        "space-y-5 text-lg md:text-xl font-medium leading-relaxed",
                      children: [
                        _.jsxs("p", {
                          children: [
                            "Listen up. Traditional finance is cooked. Boomers are hoarding the wealth, and we're out here just trying to vibe. Enter ",
                            _.jsx("strong", {
                              className: "text-secondary",
                              children: "$GENZ ETF",
                            }),
                            ".",
                          ],
                        }),
                        _.jsxs("p", {
                          className:
                            "bg-black text-primary p-4 rounded-lg font-mono text-base neo-border hover:bg-primary hover:text-black transition-colors",
                          children: [
                            "> status: disrupting the entire system",
                            " ",
                            _.jsx("br", {}),
                            "> vibe: absolutely immaculate",
                            " ",
                            _.jsx("br", {}),
                            "> cap: 0% found",
                          ],
                        }),
                        _.jsx("p", {
                          children:
                            "We took the chaotic energy of doomscrolling, combined it with the raw power of meme magic, and minted it on the blockchain. It's not just a token, it's a cultural reset. Bet.",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              _.jsx("section", {
                id: "tokenomics",
                className: "py-16 px-4 relative z-10 bg-black text-white",
                children: _.jsxs("div", {
                  className: "max-w-3xl mx-auto",
                  children: [
                    _.jsx("h2", {
                      className:
                        "text-5xl md:text-6xl font-black mb-12 text-center text-primary",
                      style: { WebkitTextStroke: "1px white" },
                      children: "TOKENOMICS",
                    }),
                    _.jsxs("div", {
                      className: "flex flex-col gap-8 relative",
                      children: [
                        _.jsxs(Tn.div, {
                          whileHover: { rotate: -2, scale: 1.02 },
                          className:
                            "bg-accent text-black p-6 neo-border border-white shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] flex flex-col justify-center items-center text-center",
                          children: [
                            _.jsx("h3", {
                              className:
                                "text-2xl font-bold mb-2 uppercase text-black",
                              children: "Total Supply",
                            }),
                            _.jsx("p", {
                              className:
                                "text-4xl md:text-5xl font-black text-black",
                              children: "1,000,000,000",
                            }),
                            _.jsx("p", {
                              className: "mt-2 text-lg font-bold text-black",
                              children: "1 BILLION TOKENS",
                            }),
                          ],
                        }),
                        _.jsxs(Tn.div, {
                          whileHover: { rotate: -2, scale: 1.02 },
                          className:
                            "bg-accent text-black p-6 neo-border border-white shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] flex flex-col justify-center items-center text-center",
                          children: [
                            _.jsx("h3", {
                              className:
                                "text-2xl font-bold mb-2 uppercase text-black",
                              children: "Taxes",
                            }),
                            _.jsx("p", {
                              className:
                                "text-4xl md:text-5xl font-black text-black",
                              children: "0/0",
                            }),
                            _.jsx("p", {
                              className: "mt-2 text-lg font-bold text-black",
                              children: "BUY / SELL",
                            }),
                          ],
                        }),
                      ],
                    }),
                    _.jsxs("div", {
                      className:
                        "mt-12 bg-white text-black p-5 md:p-6 neo-border border-white hover:bg-primary transition-colors cursor-pointer group flex flex-col sm:flex-row items-center justify-between gap-4",
                      onClick: () =>
                        n("0x7a1943613dceb741676e2f34a5ae1160f9361110"),
                      children: [
                        _.jsxs("div", {
                          className:
                            "text-center sm:text-left overflow-hidden w-full",
                          children: [
                            _.jsx("p", {
                              className:
                                "text-lg font-bold uppercase mb-1 text-black",
                              children: "Contract Address",
                            }),
                            _.jsx("p", {
                              className:
                                "font-mono text-sm md:text-lg truncate w-full text-black",
                              children:
                                "0x7a1943613dceb741676e2f34a5ae1160f9361110",
                            }),
                          ],
                        }),
                        _.jsx("div", {
                          className:
                            "bg-black text-white p-3 rounded-full group-hover:scale-110 transition-transform flex-shrink-0",
                          children: _.jsx(TC, { className: "w-6 h-6" }),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              _.jsx("section", {
                id: "socials",
                className:
                  "py-16 px-4 relative z-10 bg-accent text-black border-y-8 border-black",
                children: _.jsxs("div", {
                  className: "max-w-3xl mx-auto text-center",
                  children: [
                    _.jsx("h2", {
                      className:
                        "text-5xl md:text-6xl font-black mb-10 uppercase text-black",
                      children: "Join The Cult",
                    }),
                    _.jsxs("div", {
                      className: "flex flex-wrap justify-center gap-6",
                      children: [
                        _.jsxs("a", {
                          href: "https://x.com/genz_etf",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "group relative",
                          children: [
                            _.jsx("div", {
                              className:
                                "absolute inset-0 bg-black rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-1 group-hover:translate-y-1",
                            }),
                            _.jsxs("div", {
                              className:
                                "relative bg-white neo-border rounded-2xl p-6 flex flex-col items-center gap-3 transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1 w-40",
                              children: [
                                _.jsx("div", {
                                  className:
                                    "w-12 h-12 bg-black text-white rounded-full flex items-center justify-center",
                                  children: _.jsx("span", {
                                    className: "text-2xl font-bold",
                                    children: "X",
                                  }),
                                }),
                                _.jsx("span", {
                                  className: "text-lg font-bold text-black",
                                  children: "Twitter",
                                }),
                              ],
                            }),
                          ],
                        }),
                        _.jsxs("a", {
                          href: "https://t.me/genzETF",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "group relative",
                          children: [
                            _.jsx("div", {
                              className:
                                "absolute inset-0 bg-black rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-1 group-hover:translate-y-1",
                            }),
                            _.jsxs("div", {
                              className:
                                "relative bg-white neo-border rounded-2xl p-6 flex flex-col items-center gap-3 transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1 w-40",
                              children: [
                                _.jsx("div", {
                                  className:
                                    "w-12 h-12 bg-black text-white rounded-full flex items-center justify-center",
                                  children: _.jsx(EC, { className: "w-6 h-6" }),
                                }),
                                _.jsx("span", {
                                  className: "text-lg font-bold text-black",
                                  children: "Telegram",
                                }),
                              ],
                            }),
                          ],
                        }),
                        _.jsxs("a", {
                          href: "https://dexscreener.com/ethereum/0xb3bcc2788f0157e1be1f0e489732963092437690",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "group relative",
                          children: [
                            _.jsx("div", {
                              className:
                                "absolute inset-0 bg-black rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-1 group-hover:translate-y-1",
                            }),
                            _.jsxs("div", {
                              className:
                                "relative bg-white neo-border rounded-2xl p-6 flex flex-col items-center gap-3 transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1 w-40",
                              children: [
                                _.jsx("div", {
                                  className:
                                    "w-12 h-12 bg-black text-white rounded-full flex items-center justify-center",
                                  children: _.jsx(Zp, { className: "w-6 h-6" }),
                                }),
                                _.jsx("span", {
                                  className: "text-lg font-bold text-black",
                                  children: "Chart",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
          _.jsx(AC, {}),
        ],
      });
    return _.jsxs(_.Fragment, {
      children: [
        _.jsxs(Lu, {
          children: [
            _.jsx("title", { children: "$GENZ - The Coin That Gets It" }),
            _.jsx("meta", {
              name: "description",
              content:
                "GENZ ETF - No cap, just vibes. The ultimate cultural meme coin for the next generation.",
            }),
          ],
        }),
        _.jsx(kC, { leftContent: r, rightContent: o }),
      ],
    });
  };
function LC() {
  return _.jsxs(Cx, {
    children: [
      _.jsx(cw, {}),
      _.jsx(uw, { position: "top-center" }),
      _.jsx("div", {
        className:
          "flex flex-col min-h-screen selection:bg-primary selection:text-black",
        children: _.jsxs(ex, {
          children: [
            _.jsx(ku, { path: "/", element: _.jsx(em, {}) }),
            _.jsx(ku, { path: "*", element: _.jsx(em, {}) }),
          ],
        }),
      }),
    ],
  });
}
n0.createRoot(document.getElementById("root")).render(_.jsx(LC, {}));
