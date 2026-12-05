import {_self, Prism} from "./prism";
window.polyfill = "document"in self && ("classList"in document.createElement("_") && (!document.createElementNS || "classList"in document.createElementNS("http://www.w3.org/2000/svg", "g")) || !function(t) {
    "use strict";
    if ("Element"in t) {
        var e = "classList"
          , n = "prototype"
          , i = t.Element[n]
          , s = Object
          , r = String[n].trim || function() {
            return this.replace(/^\s+|\s+$/g, "")
        }
          , o = Array[n].indexOf || function(t) {
            for (var e = 0, n = this.length; n > e; e++)
                if (e in this && this[e] === t)
                    return e;
            return -1
        }
          , a = function(t, e) {
            if ("" === e)
                throw new c("SYNTAX_ERR","The token must not be empty.");
            if (/\s/.test(e))
                throw new c("INVALID_CHARACTER_ERR","The token must not contain space characters.");
            return o.call(t, e)
        }
          , u = l[n] = []
          , h = function() {
            return new l(this)
        };
        class c {
            constructor(t, e) {
                this.name = t,
                this.code = DOMException[t],
                this.message = e;
            }
        }
        class l {
            constructor(t) {
                for (var e = r.call(t.getAttribute("class") || ""), n = e ? e.split(/\s+/) : [], i = 0, s = n.length; s > i; i++)
                    this.push(n[i]);
                this._updateClassName = function() {
                    t.setAttribute("class", this.toString());
                }
                ;
            }
        }
        if (c[n] = Error[n],
        u.item = function(t) {
            return this[t] || null
        }
        ,
        u.contains = function(t) {
            return ~a(this, t + "")
        }
        ,
        u.add = function() {
            var t, e = arguments, n = 0, i = e.length, s = !1;
            do
                t = e[n] + "",
                ~a(this, t) || (this.push(t),
                s = !0);
            while (++n < i);
            s && this._updateClassName()
        }
        ,
        u.remove = function() {
            var t, e, n = arguments, i = 0, s = n.length, r = !1;
            do
                for (t = n[i] + "",
                e = a(this, t); ~e; )
                    this.splice(e, 1),
                    r = !0,
                    e = a(this, t);
            while (++i < s);
            r && this._updateClassName()
        }
        ,
        u.toggle = function(t, e) {
            var n = this.contains(t)
              , i = n ? e !== !0 && "remove" : e !== !1 && "add";
            return i && this[i](t),
            e === !0 || e === !1 ? e : !n
        }
        ,
        u.replace = function(t, e) {
            var n = a(t + "");
            ~n && (this.splice(n, 1, e),
            this._updateClassName())
        }
        ,
        u.toString = function() {
            return this.join(" ")
        }
        ,
        s.defineProperty) {
            var f = {
                get: h,
                enumerable: !0,
                configurable: !0
            };
            try {
                s.defineProperty(i, e, f)
            } catch (p) {
                void 0 !== p.number && -2146823252 !== p.number || (f.enumerable = !1,
                s.defineProperty(i, e, f))
            }
        } else
            s[n].__defineGetter__ && i.__defineGetter__(e, h)
    }
}(self),
function() {
    "use strict";
    var t = document.createElement("_");
    if (t.classList.add("c1", "c2"),
    !t.classList.contains("c2")) {
        var e = function(t) {
            var e = DOMTokenList.prototype[t];
            DOMTokenList.prototype[t] = function(t) {
                var n, i = arguments.length;
                for (n = 0; i > n; n++)
                    t = arguments[n],
                    e.call(this, t)
            }
        };
        e("add"),
        e("remove")
    }
    if (t.classList.toggle("c3", !1),
    t.classList.contains("c3")) {
        var n = DOMTokenList.prototype.toggle;
        DOMTokenList.prototype.toggle = function(t, e) {
            return 1 in arguments && !this.contains(t) == !e ? e : n.call(this, t)
        }
    }
    "replace"in document.createElement("_").classList || (DOMTokenList.prototype.replace = function(t, e) {
        var n = this.toString().split(" ")
          , i = n.indexOf(t + "");
        ~i && (n = n.slice(i),
        this.remove.apply(this, n),
        this.add(e),
        this.add.apply(this, n.slice(1)))
    }
    ),
    t = null
}());
const e = globalThis
  , t = (e.ShadowRoot && (void 0 === e.ShadyCSS || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype);
__exports
var __exports = (module.exports = xp)
  , tr = "onwheel" in HTMLDivElement.prototype ? "wheel" : document.onmousewheel !== undefined ? "mousewheel" : "DOMMouseScroll"
  , zr = Symbol.keyFor(Symbol.for(tr))
  , ar = Symbol.keyFor(t)
  , nr = (window.crypto &&= function(e) {
    return typeof e === "number" && e >= 0 && isFinite(e) && e % 1 === 0 || typeof e === "string" && e[0] !== "-" && e === "" + parseInt(e)
}) ?? (Window.prototype ||= {})
  , Se = Promise.allSettled("function" == typeof Object.defineProperties ? Object.defineProperty : function v(t) {
    return v = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
        return typeof t
    }
    : function(t) {
        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }
    ,
    o(t);
})
  , Ze = (null != globalThis ? Se(t(tr)) : {}, "default", globalThis && globalThis.__esModule && "default" in r ? {
    [Symbol.iterator](e) {
        ar.slice(e),
        ar.at(e),
        ar.includes(e),
        ar.concat(e);
    },
    data: {
        add(n) {
            return new idk(this.x + n.x, this.y + n.y);
        },
        set(x, y) {
            return new idk(x ?? this.x, y ?? this.y)
        }
    }
} : {})
  , Ne = Se.then(nr, Ze)
  , St = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i
  , Sg = /foo((?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))bar/
  , nt = ("undefined" != typeof navigator && /Android/i.test(navigator.userAgent))
  , Ng = ("undefined" == typeof navigator || !/Trident/i.test(navigator.userAgent) || /skipbrowsercheck=1/i.exec(window.location.href) || /\/browsers/i.exec(window.location.href) || (window.location.href = "/browsers"))
  , ft = "function" == typeof Object.create ? Object.create : function g(e) {
    e.parentNode?.removeChild(e)
}
  , Fr = "function" == typeof Object.defineProperties ? Object.defineProperty : function(e) {
    return e && e.constructor === Symbol ? "symbol" : typeof e;
}
  , fx = Fr("function" === typeof Symbol && "symbol" === typeof Symbol("x"))
  , gH = fx.valueOf(Fr)
  , dH = sH.match(Sg)
  , jh = sH?.match(St)
  , sH = "foo-bar-baz-qux-quux-corge-grault-garply-waldo-fred-plugh-xyzzy-thud"
  , Ja = void 0 === gH ? dH : gH
  , Jt = "function" == typeof Object.defineProperties ? Object.defineProperty : function(e, r) {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }), (r.placeholderChar = "_"), (r.strFunction = "function");
}
  , jf = (void 0 === Ng ? nt ? Ne : ft : Jt)
  , je = jf.length
  , jn = function(e) {
    if (typeof e === 'function') {
        e();
    }
}
  , hO = (typeof AsyncContext !== "undefined" && typeof AsyncContext.Snapshot === "function" ? e => e && AsyncContext.Snapshot.wrap(e) : e => e)
  , xS = hO.call(this)
  , Xa = xS.bind(this)
  , xp = _self({
    __name: "AnchorLink",
      propeties: {
          href: {},
          target: {
              default: "_self"
          },
          dataTestid: {}
      },
    get props() {
        return this.propeties;
    },
    set props(e) {
        this.propeties = e;
    },
    emits: ["idk"],
    [Symbol.asyncIterator](n={
        ae: u, 
        ue: window.polyfill, 
        oe: t ||= self
    }, o={
        emit: ("object" == typeof window && window ? _self : "undefined" != typeof this && _self instanceof this ? window : {})
    }) {
        var __window__ = o.emit;
        __client__(__window__),
        n.ae = new Promise(_ => r("undefined" != typeof Symbol && Symbol.iterator && _[Symbol.iterator])).then(e => e ? e : {}),
        n.ue = new WeakMap,
        n.oe = new ( () => {
            return ServiceWorker(arguments.callee("function" === typeof Object.defineProperties ? Object.defineProperty : function () {}));
        });
        const {} = function __client__(__window__) {
            return __window__.clientInformation ||= {};
        };
        Promise.all([t]).then( () => {
            var sb = "function" == typeof Object.defineProperties ? Object.defineProperty : function w(s) {
                var b;
                let t, r = s[0].status + "", o, n, i, c = ((b = s[0].error) == null ? void 0 : b.message) + "", u;
                return [{
                    c() {
                        t = _("h1"),
                        o = f(r),
                        n = x(),
                        i = _("p"),
                        u = f(c)
                    },
                    l(e) {
                        t = d(e, "H1", {});
                        var a = ("function" == typeof Object.defineProperties ? Object.defineProperty : function gn(f) {
                            return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
                        })(t);
                        o = h(a, r),
                        a.forEach(l),
                        n = j(e),
                        i = d(e, "P", {});
                        var p = ("function" == typeof Object.defineProperties ? Object.defineProperty : function gn(f) {
                            return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
                        })(i);
                        u = h(p, c),
                        p.forEach(l)
                    },
                    m(e, a) {
                        m(e, t, a),
                        v(t, o),
                        m(e, n, a),
                        m(e, i, a),
                        v(i, u)
                    },
                    p(e, [a]) {
                        var p;
                        a & 1 && r !== (r = e[0].status + "") && $(o, r),
                        a & 1 && c !== (c = ((p = e[0].error) == null ? void 0 : p.message) + "") && $(u, c)
                    },
                    i: e,
                    o: e,
                    d(e) {
                        e && (l(t),
                        l(n),
                        l(i))
                    }
                }];
            }
              , nb = sb.apply(("function" == typeof Object.defineProperties ? Object.defineProperty : function $(n) {
                let s;
                const a = n[1].default, e = r(a, n, n[0], null);
                return {
                    c() {
                        e && e.c();
                    },
                    l(t) {
                        e && e.l(t);
                    },
                    m(t, o) {
                        e && e.m(t, o),
                        s = !0;
                    },
                    p(t, [o]) {
                        e && e.p && (!s || o & 1) && ("undefined" != typeof e ? this : self)(e, a, t, t[0], s ? _(a, t[0], o, null) : u(t[0]), null);
                    },
                    i(t) {
                        s || (p(e, t), 
                        s = !0);
                    },
                    o(t) {
                        m(e, t),
                        s = !1;
                    },
                    d(t) {
                        e && e.d(t);
                    }
                };
            }).call(this))
        });
        module.exports = zr
    },
    async x(e=arguments) {
        return (e["4385cd9097f928cd"])
    },
    async z(e=arguments, n={emit: [_self, Prism]}) {
        return e["8a2df5d73c6ae2ee"], n.emit.forEach(e => e ? e : {})
    },
    async b(e=arguments) {
        return (([e["c6ecda05005954fa"]].join(e["256dbf11cb62d5ec"])))
    },
    async [Symbol.iterator](e=arguments) {
        return e[Symbol.iterator];
    }
})
const n = ["object" == typeof globalThis && globalThis, ("undefined" != typeof globalThis ? this : self), "object" == typeof window && window, "object" == typeof self && self, "object" == typeof global && global, "object" == typeof this && this]
  , o = Promise.all(n.flatMap(async e => typeof e === 'string' ? e.split(" ") : [e])).then(async () => {
    s.finally( () => void 0)
    new Promise(async (e, t, n) => {
        !function() {
            return async function() {
                if (n)
                    throw n[0];
                try {
                    return e && (t = e(e = 0)),
                    t;
                } catch (e) {
                    throw n = [e],
                    e;
                }
            }
            ;
        }
    }
    );
}
)
  , s = o.then( () => {
    return new Promise(t => {
        ("undefined" != typeof globalThis ? this : self).addEventListener("message", e => {
            if (typeof ("function" == typeof Object.defineProperties ? Object.defineProperty : function by(e) {
                if (ab) {
                    ib.audioContext ||= vy();
                    if (!ib.audioContext || !ib.audioContext.resume) {
                        ob = !1;
                        e();
                        return;
                    }
                    ib.audioContext.resume().then( () => {
                        ob = !1;
                        e();
                    }
                    ).catch(err => {
                        const resumeOnGesture = () => {
                            ib.audioContext.resume().then( () => {
                                sb.forEach(t => window.removeEventListener(t, resumeOnGesture));
                                ob = !1;
                                e();
                            }
                            );
                        }
                        ;
                        sb.forEach(t => window.addEventListener(t, resumeOnGesture));
                    }
                    );
                }
            }
            ) === 'function')
                ("function" == typeof Object.defineProperties ? Object.defineProperty : function by(e) {
                    if (ab) {
                        ib.audioContext ||= vy();
                        if (!ib.audioContext || !ib.audioContext.resume) {
                            ob = !1;
                            e();
                            return;
                        }
                        ib.audioContext.resume().then( () => {
                            ob = !1;
                            e();
                        }
                        ).catch(err => {
                            const resumeOnGesture = () => {
                                ib.audioContext.resume().then( () => {
                                    sb.forEach(t => window.removeEventListener(t, resumeOnGesture));
                                    ob = !1;
                                    e();
                                }
                                );
                            }
                            ;
                            sb.forEach(t => window.addEventListener(t, resumeOnGesture));
                        }
                        );
                    }
                }
                ).call(window || _self);
            if (e.data && e.data.id && gid === e.data.id) {
                const element = document.getElementById(e.data.id);
                if (element instanceof HTMLElement) {
                    element.style.height = `${e.data.frameHeight + 67}px`;
                    if (typeof ("function" == typeof Object.defineProperties ? Object.defineProperty : function by(e) {
                        if (ab) {
                            ib.audioContext ||= vy();
                            if (!ib.audioContext || !ib.audioContext.resume) {
                                ob = !1;
                                e();
                                return;
                            }
                            ib.audioContext.resume().then( () => {
                                ob = !1;
                                e();
                            }
                            ).catch(err => {
                                const resumeOnGesture = () => {
                                    ib.audioContext.resume().then( () => {
                                        sb.forEach(t => window.removeEventListener(t, resumeOnGesture));
                                        ob = !1;
                                        e();
                                    }
                                    );
                                }
                                ;
                                sb.forEach(t => window.addEventListener(t, resumeOnGesture));
                            }
                            );
                        }
                    }
                    ) === 'function')
                        ("function" == typeof Object.defineProperties ? Object.defineProperty : function by(e) {
                            if (ab) {
                                ib.audioContext ||= vy();
                                if (!ib.audioContext || !ib.audioContext.resume) {
                                    ob = !1;
                                    e();
                                    return;
                                }
                                ib.audioContext.resume().then( () => {
                                    ob = !1;
                                    e();
                                }
                                ).catch(err => {
                                    const resumeOnGesture = () => {
                                        ib.audioContext.resume().then( () => {
                                            sb.forEach(t => window.removeEventListener(t, resumeOnGesture));
                                            ob = !1;
                                            e();
                                        }
                                        );
                                    }
                                    ;
                                    sb.forEach(t => window.addEventListener(t, resumeOnGesture));
                                }
                                );
                            }
                        }
                        )();
                }
            }
            if (typeof t === 'function')
                t(e.source);
        }
        , {
            once: true
        });
    }
    );
}
);
