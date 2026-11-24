module.exports = function(e) {
    function t(n) {
        if (r[n]) return r[n].exports;
        var a = r[n] = {
            i: n,
            l: !1,
            exports: {}
        };
        return e[n].call(a.exports, a, a.exports, t), a.l = !0, a.exports
    }
    var r = {};
    return t.m = e, t.c = r, t.d = function(e, r, n) {
        t.o(e, r) || Object.defineProperty(e, r, {
            enumerable: !0,
            get: n
        })
    }, t.r = function(e) {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
            value: "Module"
        }), Object.defineProperty(e, "__esModule", {
            value: !0
        })
    }, t.t = function(e, r) {
        if (1 & r && (e = t(e)), 8 & r) return e;
        if (4 & r && "object" == typeof e && e && e.__esModule) return e;
        var n = Object.create(null);
        if (t.r(n), Object.defineProperty(n, "default", {
                enumerable: !0,
                value: e
            }), 2 & r && "string" != typeof e)
            for (var a in e) t.d(n, a, function(t) {
                return e[t]
            }.bind(null, a));
        return n
    }, t.n = function(e) {
        var r = e && e.__esModule ? function() {
            return e.default
        } : function() {
            return e
        };
        return t.d(r, "a", r), r
    }, t.o = function(e, t) {
        return Object.prototype.hasOwnProperty.call(e, t)
    }, t.p = "", t(t.s = 48)
}([function(e, t, r) {
    e.exports = r(49)
}, function(e, t, r) {
    "use strict";
    t.__esModule = !0;
    var n = function(e) {
        return e && e.__esModule ? e : {
            default: e
        }
    }(r(3));
    t.default = function(e) {
        return function() {
            var t = e.apply(this, arguments);
            return new n.default((function(e, r) {
                return function a(u, s) {
                    try {
                        var c = t[u](s),
                            i = c.value
                    } catch (e) {
                        return void r(e)
                    }
                    return c.done ? void e(i) : n.default.resolve(i).then((function(e) {
                        a("next", e)
                    }), (function(e) {
                        a("throw", e)
                    }))
                }("next")
            }))
        }
    }
}, function(e) {
    e.exports = require("electron")
}, function(e, t, r) {
    e.exports = {
        default: r(51),
        __esModule: !0
    }
}, function(e, t) {
    "use strict";
    t.__esModule = !0, t.default = function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
    }
}, function(e, t, r) {
    "use strict";
    t.__esModule = !0;
    var n = function(e) {
        return e && e.__esModule ? e : {
            default: e
        }
    }(r(89));
    t.default = function() {
        function e(e, t) {
            for (var r, a = 0; a < t.length; a++)(r = t[a]).enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), (0, n.default)(e, r.key, r)
        }
        return function(t, r, n) {
            return r && e(t.prototype, r), n && e(t, n), t
        }
    }()
}, function(e) {
    var t = e.exports = "undefined" != typeof window && window.Math == Math ? window : "undefined" != typeof self && self.Math == Math ? self : Function("return this")();
    "number" == typeof __g && (__g = t)
}, function(e) {
    e.exports = require("fs")
}, function(e, t, r) {
    var n = r(37)("wks"),
        a = r(38),
        u = r(6).Symbol,
        s = "function" == typeof u;
    (e.exports = function(e) {
        return n[e] || (n[e] = s && u[e] || (s ? u : a)("Symbol." + e))
    }).store = n
}, function(e) {
    var t = e.exports = {
        version: "2.6.12"
    };
    "number" == typeof __e && (__e = t)
}, function(e, t, r) {
    var n = r(17);
    e.exports = function(e) {
        if (!n(e)) throw TypeError(e + " is not an object!");
        return e
    }
}, function(e, t) {
    var r = [0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64],
        n = [0, 192, 193, 1, 195, 3, 2, 194, 198, 6, 7, 199, 5, 197, 196, 4, 204, 12, 13, 205, 15, 207, 206, 14, 10, 202, 203, 11, 201, 9, 8, 200, 216, 24, 25, 217, 27, 219, 218, 26, 30, 222, 223, 31, 221, 29, 28, 220, 20, 212, 213, 21, 215, 23, 22, 214, 210, 18, 19, 211, 17, 209, 208, 16, 240, 48, 49, 241, 51, 243, 242, 50, 54, 246, 247, 55, 245, 53, 52, 244, 60, 252, 253, 61, 255, 63, 62, 254, 250, 58, 59, 251, 57, 249, 248, 56, 40, 232, 233, 41, 235, 43, 42, 234, 238, 46, 47, 239, 45, 237, 236, 44, 228, 36, 37, 229, 39, 231, 230, 38, 34, 226, 227, 35, 225, 33, 32, 224, 160, 96, 97, 161, 99, 163, 162, 98, 102, 166, 167, 103, 165, 101, 100, 164, 108, 172, 173, 109, 175, 111, 110, 174, 170, 106, 107, 171, 105, 169, 168, 104, 120, 184, 185, 121, 187, 123, 122, 186, 190, 126, 127, 191, 125, 189, 188, 124, 180, 116, 117, 181, 119, 183, 182, 118, 114, 178, 179, 115, 177, 113, 112, 176, 80, 144, 145, 81, 147, 83, 82, 146, 150, 86, 87, 151, 85, 149, 148, 84, 156, 92, 93, 157, 95, 159, 158, 94, 90, 154, 155, 91, 153, 89, 88, 152, 136, 72, 73, 137, 75, 139, 138, 74, 78, 142, 143, 79, 141, 77, 76, 140, 68, 132, 133, 69, 135, 71, 70, 134, 130, 66, 67, 131, 65, 129, 128, 64];
    t.crc_modbus = function(e) {
        for (var t = e.length, a = 255, u = 255, s = 0; 0 < t;) {
            var c = a ^ e[s];
            s += 1, a = u ^ r[c], u = n[c], t -= 1
        }
        var i = a << 8 | u;
        return [parseInt(i / 256) % 256, i % 256]
    }
}, function(e) {
    e.exports = require("buffer")
}, function(e, t, r) {
    var n = r(16),
        a = r(35);
    e.exports = r(14) ? function(e, t, r) {
        return n.f(e, t, a(1, r))
    } : function(e, t, r) {
        return e[t] = r, e
    }
}, function(e, t, r) {
    e.exports = !r(34)((function() {
        return 7 != Object.defineProperty({}, "a", {
            get: function() {
                return 7
            }
        }).a
    }))
}, function(e, t, r) {
    var n = r(6),
        a = r(9),
        u = r(20),
        s = r(13),
        c = r(22),
        i = "prototype",
        o = function(e, t, r) {
            var p, f, l, h = e & o.F,
                _ = e & o.G,
                d = e & o.S,
                v = e & o.P,
                m = e & o.B,
                x = e & o.W,
                w = _ ? a : a[t] || (a[t] = {}),
                y = w[i],
                g = _ ? n : d ? n[t] : (n[t] || {})[i];
            for (p in _ && (r = t), r)(f = !h && g && void 0 !== g[p]) && c(w, p) || (l = f ? g[p] : r[p], w[p] = _ && "function" != typeof g[p] ? r[p] : m && f ? u(l, n) : x && g[p] == l ? function(e) {
                var t = function(t, r, n) {
                    if (this instanceof e) {
                        switch (arguments.length) {
                            case 0:
                                return new e;
                            case 1:
                                return new e(t);
                            case 2:
                                return new e(t, r)
                        }
                        return new e(t, r, n)
                    }
                    return e.apply(this, arguments)
                };
                return t[i] = e[i], t
            }(l) : v && "function" == typeof l ? u(Function.call, l) : l, v && ((w.virtual || (w.virtual = {}))[p] = l, e & o.R && y && !y[p] && s(y, p, l)))
        };
    o.F = 1, o.G = 2, o.S = 4, o.P = 8, o.B = 16, o.W = 32, o.U = 64, o.R = 128, e.exports = o
}, function(e, t, r) {
    var n = r(10),
        a = r(55),
        u = r(56),
        s = Object.defineProperty;
    t.f = r(14) ? Object.defineProperty : function(e, t, r) {
        if (n(e), t = u(t, !0), n(r), a) try {
            return s(e, t, r)
        } catch (t) {}
        if ("get" in r || "set" in r) throw TypeError("Accessors not supported!");
        return "value" in r && (e[t] = r.value), e
    }
}, function(e) {
    e.exports = function(e) {
        return "object" == typeof e ? null !== e : "function" == typeof e
    }
}, function(e) {
    e.exports = {}
}, function(e, t, r) {
    e.exports = {
        default: r(86),
        __esModule: !0
    }
}, function(e, t, r) {
    var n = r(21);
    e.exports = function(e, t, r) {
        return n(e), void 0 === t ? e : 1 === r ? function(r) {
            return e.call(t, r)
        } : 2 === r ? function(r, n) {
            return e.call(t, r, n)
        } : 3 === r ? function(r, n, a) {
            return e.call(t, r, n, a)
        } : function() {
            return e.apply(t, arguments)
        }
    }
}, function(e) {
    e.exports = function(e) {
        if ("function" != typeof e) throw TypeError(e + " is not a function!");
        return e
    }
}, function(e) {
    var t = {}.hasOwnProperty;
    e.exports = function(e, r) {
        return t.call(e, r)
    }
}, function(e) {
    var t = {}.toString;
    e.exports = function(e) {
        return t.call(e).slice(8, -1)
    }
}, function(e) {
    e.exports = require("serialport")
}, function(e) {
    var t = Math.ceil,
        r = Math.floor;
    e.exports = function(e) {
        return isNaN(e = +e) ? 0 : (0 < e ? r : t)(e)
    }
}, function(e) {
    e.exports = function(e) {
        if (null == e) throw TypeError("Can't call method on  " + e);
        return e
    }
}, function(e) {
    e.exports = !0
}, function(e, t, r) {
    var n = r(17),
        a = r(6).document,
        u = n(a) && n(a.createElement);
    e.exports = function(e) {
        return u ? a.createElement(e) : {}
    }
}, function(e, t, r) {
    var n = r(63),
        a = r(26);
    e.exports = function(e) {
        return n(a(e))
    }
}, function(e, t, r) {
    var n = r(37)("keys"),
        a = r(38);
    e.exports = function(e) {
        return n[e] || (n[e] = a(e))
    }
}, function(e, t, r) {
    var n = r(16).f,
        a = r(22),
        u = r(8)("toStringTag");
    e.exports = function(e, t, r) {
        e && !a(e = r ? e : e.prototype, u) && n(e, u, {
            configurable: !0,
            value: t
        })
    }
}, function(e, t, r) {
    "use strict";

    function n(e) {
        var t, r;
        this.promise = new e((function(e, n) {
            if (void 0 !== t || void 0 !== r) throw TypeError("Bad Promise constructor");
            t = e, r = n
        })), this.resolve = a(t), this.reject = a(r)
    }
    var a = r(21);
    e.exports.f = function(e) {
        return new n(e)
    }
}, function(e, t, r) {
    "use strict";
    var n = r(27),
        a = r(15),
        u = r(57),
        s = r(13),
        c = r(18),
        i = r(58),
        o = r(31),
        p = r(66),
        f = r(8)("iterator"),
        l = !([].keys && "next" in [].keys()),
        h = "keys",
        _ = "values",
        d = function() {
            return this
        };
    e.exports = function(e, t, r, v, m, x, w) {
        i(r, t, v);
        var y, g, b, k = function(e) {
                return !l && e in E ? E[e] : function() {
                    return new r(this, e)
                }
            },
            V = t + " Iterator",
            M = m == _,
            q = !1,
            E = e.prototype,
            A = E[f] || E["@@iterator"] || m && E[m],
            S = A || k(m),
            B = m ? M ? k("entries") : S : void 0,
            O = "Array" == t && E.entries || A;
        if (O && ((b = p(O.call(new e))) !== Object.prototype && b.next && (o(b, V, !0), !n && "function" != typeof b[f] && s(b, f, d))), M && A && A.name !== _ && (q = !0, S = function() {
                return A.call(this)
            }), (!n || w) && (l || q || !E[f]) && s(E, f, S), c[t] = S, c[V] = d, m)
            if (y = {
                    values: M ? S : k(_),
                    keys: x ? S : k(h),
                    entries: B
                }, w)
                for (g in y) g in E || u(E, g, y[g]);
            else a(a.P + a.F * (l || q), t, y);
        return y
    }
}, function(e) {
    e.exports = function(e) {
        try {
            return !!e()
        } catch (e) {
            return !0
        }
    }
}, function(e) {
    e.exports = function(e, t) {
        return {
            enumerable: !(1 & e),
            configurable: !(2 & e),
            writable: !(4 & e),
            value: t
        }
    }
}, function(e, t, r) {
    var n = r(25),
        a = Math.min;
    e.exports = function(e) {
        return 0 < e ? a(n(e), 9007199254740991) : 0
    }
}, function(e, t, r) {
    var n = r(9),
        a = r(6),
        u = "__core-js_shared__",
        s = a[u] || (a[u] = {});
    (e.exports = function(e, t) {
        return s[e] || (s[e] = void 0 === t ? {} : t)
    })("versions", []).push({
        version: n.version,
        mode: r(27) ? "pure" : "global",
        copyright: "© 2020 Denis Pushkarev (zloirock.ru)"
    })
}, function(e) {
    var t = 0,
        r = Math.random();
    e.exports = function(e) {
        return "Symbol(".concat(void 0 === e ? "" : e, ")_", (++t + r).toString(36))
    }
}, function(e) {
    e.exports = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"]
}, function(e, t, r) {
    var n = r(6).document;
    e.exports = n && n.documentElement
}, function(e, t, r) {
    var n = r(23),
        a = r(8)("toStringTag"),
        u = "Arguments" == n(function() {
            return arguments
        }());
    e.exports = function(e) {
        var t, r, s;
        return void 0 === e ? "Undefined" : null === e ? "Null" : "string" == typeof(r = function(e, t) {
            try {
                return e[t]
            } catch (t) {}
        }(t = Object(e), a)) ? r : u ? n(t) : "Object" == (s = n(t)) && "function" == typeof t.callee ? "Arguments" : s
    }
}, function(e, t, r) {
    var n = r(10),
        a = r(21),
        u = r(8)("species");
    e.exports = function(e, t) {
        var r, s = n(e).constructor;
        return void 0 === s || null == (r = n(s)[u]) ? t : a(r)
    }
}, function(e, t, r) {
    var n, a, u, s = r(20),
        c = r(78),
        i = r(40),
        o = r(28),
        p = r(6),
        f = p.process,
        l = p.setImmediate,
        h = p.clearImmediate,
        _ = p.MessageChannel,
        d = p.Dispatch,
        v = 0,
        m = {},
        x = "onreadystatechange",
        w = function() {
            var e = +this;
            if (m.hasOwnProperty(e)) {
                var t = m[e];
                delete m[e], t()
            }
        },
        y = function(e) {
            w.call(e.data)
        };
    l && h || (l = function(e) {
        for (var t = [], r = 1; arguments.length > r;) t.push(arguments[r++]);
        return m[++v] = function() {
            c("function" == typeof e ? e : Function(e), t)
        }, n(v), v
    }, h = function(e) {
        delete m[e]
    }, "process" == r(23)(f) ? n = function(e) {
        f.nextTick(s(w, e, 1))
    } : d && d.now ? n = function(e) {
        d.now(s(w, e, 1))
    } : _ ? (u = (a = new _).port2, a.port1.onmessage = y, n = s(u.postMessage, u, 1)) : p.addEventListener && "function" == typeof postMessage && !p.importScripts ? (n = function(e) {
        p.postMessage(e + "", "*")
    }, p.addEventListener("message", y, !1)) : n = x in o("script") ? function(e) {
        i.appendChild(o("script"))[x] = function() {
            i.removeChild(this), w.call(e)
        }
    } : function(e) {
        setTimeout(s(w, e, 1), 0)
    }), e.exports = {
        set: l,
        clear: h
    }
}, function(e) {
    e.exports = function(e) {
        try {
            return {
                e: !1,
                v: e()
            }
        } catch (e) {
            return {
                e: !0,
                v: e
            }
        }
    }
}, function(e, t, r) {
    var n = r(10),
        a = r(17),
        u = r(32);
    e.exports = function(e, t) {
        if (n(e), a(t) && t.constructor === e) return t;
        var r = u.f(e);
        return (0, r.resolve)(t), r.promise
    }
}, function(e) {
    e.exports = require("os")
}, function(e) {
    e.exports = require("await-lock")
}, function(e, t, r) {
    "use strict";

    function n() {
        o = new i.BrowserWindow({
            height: 800,
            useContentSize: !0,
            width: 1500,
            minWidth: 1300,
            frame: !1,
            titleBarStyle: "hidden",
            webPreferences: {
                nodeIntegration: !0
            }
        }), global.mainWindow = o, o.loadURL(p), o.on("closed", (function() {
            o = null
        }))
    }
    r.r(t);
    var a = r(0),
        u = r.n(a),
        s = r(1),
        c = r.n(s),
        i = r(2);
    r.n(i);
    r(95), global.__static = r(94).join(__dirname, "/static").replace(/\\/g, "\\\\");
    var o = void 0,
        p = "file://" + __dirname + "/index.html";
    i.app.on("ready", c()(u.a.mark((function e() {
        var t;
        return u.a.wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
                case 0:
                    n(), t = r(2), t.Menu.setApplicationMenu(null), i.globalShortcut.register("CommandOrControl+Shift+L", (function() {
                        var e = i.BrowserWindow.getFocusedWindow();
                        e && e.toggleDevTools()
                    }));
                case 4:
                case "end":
                    return e.stop()
            }
        }), e, void 0)
    })))), i.app.on("window-all-closed", (function() {
        "darwin" !== process.platform && i.app.quit()
    })), i.app.on("activate", (function() {
        null === o && n()
    }))
}, function(e, t, r) {
    var n = function() {
            return this
        }() || Function("return this")(),
        a = n.regeneratorRuntime && 0 <= Object.getOwnPropertyNames(n).indexOf("regeneratorRuntime"),
        u = a && n.regeneratorRuntime;
    if (n.regeneratorRuntime = void 0, e.exports = r(50), a) n.regeneratorRuntime = u;
    else try {
        delete n.regeneratorRuntime
    } catch (t) {
        n.regeneratorRuntime = void 0
    }
}, function(e) {
    ! function(t) {
        "use strict";

        function r(e, t, r, n) {
            var u = t && t.prototype instanceof a ? t : a,
                s = Object.create(u.prototype),
                c = new h(n || []);
            return s._invoke = o(e, r, c), s
        }

        function n(e, t, r) {
            try {
                return {
                    type: "normal",
                    arg: e.call(t, r)
                }
            } catch (e) {
                return {
                    type: "throw",
                    arg: e
                }
            }
        }

        function a() {}

        function u() {}

        function s() {}

        function c(e) {
            ["next", "throw", "return"].forEach((function(t) {
                e[t] = function(e) {
                    return this._invoke(t, e)
                }
            }))
        }

        function i(e) {
            function t(r, a, u, s) {
                var c = n(e[r], e, a);
                if ("throw" !== c.type) {
                    var i = c.arg,
                        o = i.value;
                    return o && "object" == typeof o && m.call(o, "__await") ? Promise.resolve(o.__await).then((function(e) {
                        t("next", e, u, s)
                    }), (function(e) {
                        t("throw", e, u, s)
                    })) : Promise.resolve(o).then((function(e) {
                        i.value = e, u(i)
                    }), s)
                }
                s(c.arg)
            }
            var r;
            this._invoke = function(e, n) {
                function a() {
                    return new Promise((function(r, a) {
                        t(e, n, r, a)
                    }))
                }
                return r = r ? r.then(a, a) : a()
            }
        }

        function o(e, t, r) {
            var a = V;
            return function(u, s) {
                if (a === q) throw new Error("Generator is already running");
                if (a === E) {
                    if ("throw" === u) throw s;
                    return {
                        value: void 0,
                        done: !0
                    }
                }
                for (r.method = u, r.arg = s;;) {
                    var c = r.delegate;
                    if (c) {
                        var i = p(c, r);
                        if (i) {
                            if (i === A) continue;
                            return i
                        }
                    }
                    if ("next" === r.method) r.sent = r._sent = r.arg;
                    else if ("throw" === r.method) {
                        if (a === V) throw a = E, r.arg;
                        r.dispatchException(r.arg)
                    } else "return" === r.method && r.abrupt("return", r.arg);
                    a = q;
                    var o = n(e, t, r);
                    if ("normal" === o.type) {
                        if (a = r.done ? E : M, o.arg === A) continue;
                        return {
                            value: o.arg,
                            done: r.done
                        }
                    }
                    "throw" === o.type && (a = E, r.method = "throw", r.arg = o.arg)
                }
            }
        }

        function p(e, t) {
            var r = e.iterator[t.method];
            if (void 0 === r) {
                if (t.delegate = null, "throw" === t.method) {
                    if (e.iterator.return && (t.method = "return", t.arg = void 0, p(e, t), "throw" === t.method)) return A;
                    t.method = "throw", t.arg = new TypeError("The iterator does not provide a 'throw' method")
                }
                return A
            }
            var a = n(r, e.iterator, t.arg);
            if ("throw" === a.type) return t.method = "throw", t.arg = a.arg, t.delegate = null, A;
            var u = a.arg;
            return u ? u.done ? (t[e.resultName] = u.value, t.next = e.nextLoc, "return" !== t.method && (t.method = "next", t.arg = void 0), t.delegate = null, A) : u : (t.method = "throw", t.arg = new TypeError("iterator result is not an object"), t.delegate = null, A)
        }

        function f(e) {
            var t = {
                tryLoc: e[0]
            };
            1 in e && (t.catchLoc = e[1]), 2 in e && (t.finallyLoc = e[2], t.afterLoc = e[3]), this.tryEntries.push(t)
        }

        function l(e) {
            var t = e.completion || {};
            t.type = "normal", delete t.arg, e.completion = t
        }

        function h(e) {
            this.tryEntries = [{
                tryLoc: "root"
            }], e.forEach(f, this), this.reset(!0)
        }

        function _(e) {
            if (e) {
                var t = e[w];
                if (t) return t.call(e);
                if ("function" == typeof e.next) return e;
                if (!isNaN(e.length)) {
                    var r = -1,
                        n = function t() {
                            for (; ++r < e.length;)
                                if (m.call(e, r)) return t.value = e[r], t.done = !1, t;
                            return t.value = void 0, t.done = !0, t
                        };
                    return n.next = n
                }
            }
            return {
                next: d
            }
        }

        function d() {
            return {
                value: void 0,
                done: !0
            }
        }
        var v = Object.prototype,
            m = v.hasOwnProperty,
            x = "function" == typeof Symbol ? Symbol : {},
            w = x.iterator || "@@iterator",
            y = x.asyncIterator || "@@asyncIterator",
            g = x.toStringTag || "@@toStringTag",
            b = "object" == typeof e,
            k = t.regeneratorRuntime;
        if (k) b && (e.exports = k);
        else {
            (k = t.regeneratorRuntime = b ? e.exports : {}).wrap = r;
            var V = "suspendedStart",
                M = "suspendedYield",
                q = "executing",
                E = "completed",
                A = {},
                S = {};
            S[w] = function() {
                return this
            };
            var B = Object.getPrototypeOf,
                O = B && B(B(_([])));
            O && O !== v && m.call(O, w) && (S = O);
            var R = s.prototype = a.prototype = Object.create(S);
            u.prototype = R.constructor = s, s.constructor = u, s[g] = u.displayName = "GeneratorFunction", k.isGeneratorFunction = function(e) {
                var t = "function" == typeof e && e.constructor;
                return !!t && (t === u || "GeneratorFunction" === (t.displayName || t.name))
            }, k.mark = function(e) {
                return Object.setPrototypeOf ? Object.setPrototypeOf(e, s) : (e.__proto__ = s, !(g in e) && (e[g] = "GeneratorFunction")), e.prototype = Object.create(R), e
            }, k.awrap = function(e) {
                return {
                    __await: e
                }
            }, c(i.prototype), i.prototype[y] = function() {
                return this
            }, k.AsyncIterator = i, k.async = function(e, t, n, a) {
                var u = new i(r(e, t, n, a));
                return k.isGeneratorFunction(t) ? u : u.next().then((function(e) {
                    return e.done ? e.value : u.next()
                }))
            }, c(R), R[g] = "Generator", R[w] = function() {
                return this
            }, R.toString = function() {
                return "[object Generator]"
            }, k.keys = function(e) {
                var t = [];
                for (var r in e) t.push(r);
                return t.reverse(),
                    function r() {
                        for (; t.length;) {
                            var n = t.pop();
                            if (n in e) return r.value = n, r.done = !1, r
                        }
                        return r.done = !0, r
                    }
            }, k.values = _, h.prototype = {
                constructor: h,
                reset: function(e) {
                    if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = !1, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(l), !e)
                        for (var t in this) "t" === t.charAt(0) && m.call(this, t) && !isNaN(+t.slice(1)) && (this[t] = void 0)
                },
                stop: function() {
                    this.done = !0;
                    var e = this.tryEntries[0].completion;
                    if ("throw" === e.type) throw e.arg;
                    return this.rval
                },
                dispatchException: function(e) {
                    function t(t, n) {
                        return u.type = "throw", u.arg = e, r.next = t, n && (r.method = "next", r.arg = void 0), !!n
                    }
                    if (this.done) throw e;
                    for (var r = this, n = this.tryEntries.length - 1; 0 <= n; --n) {
                        var a = this.tryEntries[n],
                            u = a.completion;
                        if ("root" === a.tryLoc) return t("end");
                        if (a.tryLoc <= this.prev) {
                            var s = m.call(a, "catchLoc"),
                                c = m.call(a, "finallyLoc");
                            if (s && c) {
                                if (this.prev < a.catchLoc) return t(a.catchLoc, !0);
                                if (this.prev < a.finallyLoc) return t(a.finallyLoc)
                            } else if (s) {
                                if (this.prev < a.catchLoc) return t(a.catchLoc, !0)
                            } else {
                                if (!c) throw new Error("try statement without catch or finally");
                                if (this.prev < a.finallyLoc) return t(a.finallyLoc)
                            }
                        }
                    }
                },
                abrupt: function(e, t) {
                    for (var r, n = this.tryEntries.length - 1; 0 <= n; --n)
                        if ((r = this.tryEntries[n]).tryLoc <= this.prev && m.call(r, "finallyLoc") && this.prev < r.finallyLoc) {
                            var a = r;
                            break
                        } a && ("break" === e || "continue" === e) && a.tryLoc <= t && t <= a.finallyLoc && (a = null);
                    var u = a ? a.completion : {};
                    return u.type = e, u.arg = t, a ? (this.method = "next", this.next = a.finallyLoc, A) : this.complete(u)
                },
                complete: function(e, t) {
                    if ("throw" === e.type) throw e.arg;
                    return "break" === e.type || "continue" === e.type ? this.next = e.arg : "return" === e.type ? (this.rval = this.arg = e.arg, this.method = "return", this.next = "end") : "normal" === e.type && t && (this.next = t), A
                },
                finish: function(e) {
                    for (var t, r = this.tryEntries.length - 1; 0 <= r; --r)
                        if ((t = this.tryEntries[r]).finallyLoc === e) return this.complete(t.completion, t.afterLoc), l(t), A
                },
                catch: function(e) {
                    for (var t, r = this.tryEntries.length - 1; 0 <= r; --r)
                        if ((t = this.tryEntries[r]).tryLoc === e) {
                            var n = t.completion;
                            if ("throw" === n.type) {
                                var a = n.arg;
                                l(t)
                            }
                            return a
                        } throw new Error("illegal catch attempt")
                },
                delegateYield: function(e, t, r) {
                    return this.delegate = {
                        iterator: _(e),
                        resultName: t,
                        nextLoc: r
                    }, "next" === this.method && (this.arg = void 0), A
                }
            }
        }
    }(function() {
        return this
    }() || Function("return this")())
}, function(e, t, r) {
    r(52), r(53), r(68), r(72), r(84), r(85), e.exports = r(9).Promise
}, function() {}, function(e, t, r) {
    "use strict";
    var n = r(54)(!0);
    r(33)(String, "String", (function(e) {
        this._t = e + "", this._i = 0
    }), (function() {
        var e, t = this._t,
            r = this._i;
        return r >= t.length ? {
            value: void 0,
            done: !0
        } : (e = n(t, r), this._i += e.length, {
            value: e,
            done: !1
        })
    }))
}, function(e, t, r) {
    var n = r(25),
        a = r(26);
    e.exports = function(e) {
        return function(t, r) {
            var u, s, c = a(t) + "",
                i = n(r),
                o = c.length;
            return 0 > i || i >= o ? e ? "" : void 0 : 55296 > (u = c.charCodeAt(i)) || 56319 < u || i + 1 === o || 56320 > (s = c.charCodeAt(i + 1)) || 57343 < s ? e ? c.charAt(i) : u : e ? c.slice(i, i + 2) : s - 56320 + (u - 55296 << 10) + 65536
        }
    }
}, function(e, t, r) {
    e.exports = !r(14) && !r(34)((function() {
        return 7 != Object.defineProperty(r(28)("div"), "a", {
            get: function() {
                return 7
            }
        }).a
    }))
}, function(e, t, r) {
    var n = r(17);
    e.exports = function(e, t) {
        if (!n(e)) return e;
        var r, a;
        if (t && "function" == typeof(r = e.toString) && !n(a = r.call(e))) return a;
        if ("function" == typeof(r = e.valueOf) && !n(a = r.call(e))) return a;
        if (!t && "function" == typeof(r = e.toString) && !n(a = r.call(e))) return a;
        throw TypeError("Can't convert object to primitive value")
    }
}, function(e, t, r) {
    e.exports = r(13)
}, function(e, t, r) {
    "use strict";
    var n = r(59),
        a = r(35),
        u = r(31),
        s = {};
    r(13)(s, r(8)("iterator"), (function() {
        return this
    })), e.exports = function(e, t, r) {
        e.prototype = n(s, {
            next: a(1, r)
        }), u(e, t + " Iterator")
    }
}, function(e, t, r) {
    var n = r(10),
        a = r(60),
        u = r(39),
        s = r(30)("IE_PROTO"),
        c = function() {},
        i = "prototype",
        o = function() {
            var e, t = r(28)("iframe"),
                n = u.length;
            for (t.style.display = "none", r(40).appendChild(t), t.src = "javascript:", (e = t.contentWindow.document).open(), e.write("<script>document.F=Object<\/script>"), e.close(), o = e.F; n--;) delete o[i][u[n]];
            return o()
        };
    e.exports = Object.create || function(e, t) {
        var r;
        return null === e ? r = o() : (c[i] = n(e), r = new c, c[i] = null, r[s] = e), void 0 === t ? r : a(r, t)
    }
}, function(e, t, r) {
    var n = r(16),
        a = r(10),
        u = r(61);
    e.exports = r(14) ? Object.defineProperties : function(e, t) {
        a(e);
        for (var r, s = u(t), c = s.length, i = 0; c > i;) n.f(e, r = s[i++], t[r]);
        return e
    }
}, function(e, t, r) {
    var n = r(62),
        a = r(39);
    e.exports = Object.keys || function(e) {
        return n(e, a)
    }
}, function(e, t, r) {
    var n = r(22),
        a = r(29),
        u = r(64)(!1),
        s = r(30)("IE_PROTO");
    e.exports = function(e, t) {
        var r, c = a(e),
            i = 0,
            o = [];
        for (r in c) r != s && n(c, r) && o.push(r);
        for (; t.length > i;) n(c, r = t[i++]) && (~u(o, r) || o.push(r));
        return o
    }
}, function(e, t, r) {
    var n = r(23);
    e.exports = Object("z").propertyIsEnumerable(0) ? Object : function(e) {
        return "String" == n(e) ? e.split("") : Object(e)
    }
}, function(e, t, r) {
    var n = r(29),
        a = r(36),
        u = r(65);
    e.exports = function(e) {
        return function(t, r, s) {
            var c, i = n(t),
                o = a(i.length),
                p = u(s, o);
            if (e && r != r) {
                for (; o > p;)
                    if ((c = i[p++]) != c) return !0
            } else
                for (; o > p; p++)
                    if ((e || p in i) && i[p] === r) return e || p || 0;
            return !e && -1
        }
    }
}, function(e, t, r) {
    var n = r(25),
        a = Math.max,
        u = Math.min;
    e.exports = function(e, t) {
        return 0 > (e = n(e)) ? a(e + t, 0) : u(e, t)
    }
}, function(e, t, r) {
    var n = r(22),
        a = r(67),
        u = r(30)("IE_PROTO"),
        s = Object.prototype;
    e.exports = Object.getPrototypeOf || function(e) {
        return e = a(e), n(e, u) ? e[u] : "function" == typeof e.constructor && e instanceof e.constructor ? e.constructor.prototype : e instanceof Object ? s : null
    }
}, function(e, t, r) {
    var n = r(26);
    e.exports = function(e) {
        return Object(n(e))
    }
}, function(e, t, r) {
    r(69);
    for (var n = r(6), a = r(13), u = r(18), s = r(8)("toStringTag"), c = "CSSRuleList,CSSStyleDeclaration,CSSValueList,ClientRectList,DOMRectList,DOMStringList,DOMTokenList,DataTransferItemList,FileList,HTMLAllCollection,HTMLCollection,HTMLFormElement,HTMLSelectElement,MediaList,MimeTypeArray,NamedNodeMap,NodeList,PaintRequestList,Plugin,PluginArray,SVGLengthList,SVGNumberList,SVGPathSegList,SVGPointList,SVGStringList,SVGTransformList,SourceBufferList,StyleSheetList,TextTrackCueList,TextTrackList,TouchList".split(","), i = 0; i < c.length; i++) {
        var o = c[i],
            p = n[o],
            f = p && p.prototype;
        f && !f[s] && a(f, s, o), u[o] = u.Array
    }
}, function(e, t, r) {
    "use strict";
    var n = r(70),
        a = r(71),
        u = r(18),
        s = r(29);
    e.exports = r(33)(Array, "Array", (function(e, t) {
        this._t = s(e), this._i = 0, this._k = t
    }), (function() {
        var e = this._t,
            t = this._k,
            r = this._i++;
        return !e || r >= e.length ? (this._t = void 0, a(1)) : a(0, "keys" == t ? r : "values" == t ? e[r] : [r, e[r]])
    }), "values"), u.Arguments = u.Array, n("keys"), n("values"), n("entries")
}, function(e) {
    e.exports = function() {}
}, function(e) {
    e.exports = function(e, t) {
        return {
            value: t,
            done: !!e
        }
    }
}, function(e, t, r) {
    "use strict";
    var n, a, u, s, c = r(27),
        i = r(6),
        o = r(20),
        p = r(41),
        f = r(15),
        l = r(17),
        h = r(21),
        _ = r(73),
        d = r(74),
        v = r(42),
        m = r(43).set,
        x = r(79)(),
        w = r(32),
        y = r(44),
        g = r(80),
        b = r(45),
        k = "Promise",
        V = i.TypeError,
        M = i.process,
        q = M && M.versions,
        E = q && q.v8 || "",
        A = i[k],
        S = "process" == p(M),
        B = function() {},
        O = a = w.f,
        R = !! function() {
            try {
                var e = A.resolve(1),
                    t = (e.constructor = {})[r(8)("species")] = function(e) {
                        e(B, B)
                    };
                return (S || "function" == typeof PromiseRejectionEvent) && e.then(B) instanceof t && 0 !== E.indexOf("6.6") && -1 === g.indexOf("Chrome/66")
            } catch (t) {}
        }(),
        T = function(e) {
            var t;
            return !(!l(e) || "function" != typeof(t = e.then)) && t
        },
        P = function(e, t) {
            if (!e._n) {
                e._n = !0;
                var r = e._c;
                x((function() {
                    for (var n = e._v, a = 1 == e._s, u = 0, s = function(t) {
                            var r, u, s, c = a ? t.ok : t.fail,
                                i = t.resolve,
                                o = t.reject,
                                p = t.domain;
                            try {
                                c ? (!a && (2 == e._h && C(e), e._h = 1), !0 === c ? r = n : (p && p.enter(), r = c(n), p && (p.exit(), s = !0)), r === t.promise ? o(V("Promise-chain cycle")) : (u = T(r)) ? u.call(r, i, o) : i(r)) : o(n)
                            } catch (t) {
                                p && !s && p.exit(), o(t)
                            }
                        }; r.length > u;) s(r[u++]);
                    e._c = [], e._n = !1, t && !e._h && I(e)
                }))
            }
        },
        I = function(e) {
            m.call(i, (function() {
                var t, r, n, a = e._v,
                    u = U(e);
                if (u && (t = y((function() {
                        S ? M.emit("unhandledRejection", a, e) : (r = i.onunhandledrejection) ? r({
                            promise: e,
                            reason: a
                        }) : (n = i.console) && n.error && n.error("Unhandled promise rejection", a)
                    })), e._h = S || U(e) ? 2 : 1), e._a = void 0, u && t.e) throw t.v
            }))
        },
        U = function(e) {
            return 1 !== e._h && 0 === (e._a || e._c).length
        },
        C = function(e) {
            m.call(i, (function() {
                var t;
                S ? M.emit("rejectionHandled", e) : (t = i.onrejectionhandled) && t({
                    promise: e,
                    reason: e._v
                })
            }))
        },
        L = function(e) {
            var t = this;
            t._d || (t._d = !0, (t = t._w || t)._v = e, t._s = 2, !t._a && (t._a = t._c.slice()), P(t, !0))
        },
        j = function(e) {
            var t, r = this;
            if (!r._d) {
                r._d = !0, r = r._w || r;
                try {
                    if (r === e) throw V("Promise can't be resolved itself");
                    (t = T(e)) ? x((function() {
                        var n = {
                            _w: r,
                            _d: !1
                        };
                        try {
                            t.call(e, o(j, n, 1), o(L, n, 1))
                        } catch (e) {
                            L.call(n, e)
                        }
                    })): (r._v = e, r._s = 1, P(r, !1))
                } catch (t) {
                    L.call({
                        _w: r,
                        _d: !1
                    }, t)
                }
            }
        };
    R || (A = function(e) {
        _(this, A, k, "_h"), h(e), n.call(this);
        try {
            e(o(j, this, 1), o(L, this, 1))
        } catch (e) {
            L.call(this, e)
        }
    }, (n = function() {
        this._c = [], this._a = void 0, this._s = 0, this._d = !1, this._v = void 0, this._h = 0, this._n = !1
    }).prototype = r(81)(A.prototype, {
        then: function(e, t) {
            var r = O(v(this, A));
            return r.ok = "function" != typeof e || e, r.fail = "function" == typeof t && t, r.domain = S ? M.domain : void 0, this._c.push(r), this._a && this._a.push(r), this._s && P(this, !1), r.promise
        },
        catch: function(e) {
            return this.then(void 0, e)
        }
    }), u = function() {
        var e = new n;
        this.promise = e, this.resolve = o(j, e, 1), this.reject = o(L, e, 1)
    }, w.f = O = function(e) {
        return e === A || e === s ? new u(e) : a(e)
    }), f(f.G + f.W + f.F * !R, {
        Promise: A
    }), r(31)(A, k), r(82)(k), s = r(9)[k], f(f.S + f.F * !R, k, {
        reject: function(e) {
            var t = O(this);
            return (0, t.reject)(e), t.promise
        }
    }), f(f.S + f.F * (c || !R), k, {
        resolve: function(e) {
            return b(c && this === s ? A : this, e)
        }
    }), f(f.S + f.F * !(R && r(83)((function(e) {
        A.all(e).catch(B)
    }))), k, {
        all: function(e) {
            var t = this,
                r = O(t),
                n = r.resolve,
                a = r.reject,
                u = y((function() {
                    var r = [],
                        u = 0,
                        s = 1;
                    d(e, !1, (function(e) {
                        var c = u++,
                            i = !1;
                        r.push(void 0), s++, t.resolve(e).then((function(e) {
                            i || (i = !0, r[c] = e, --s || n(r))
                        }), a)
                    })), --s || n(r)
                }));
            return u.e && a(u.v), r.promise
        },
        race: function(e) {
            var t = this,
                r = O(t),
                n = r.reject,
                a = y((function() {
                    d(e, !1, (function(e) {
                        t.resolve(e).then(r.resolve, n)
                    }))
                }));
            return a.e && n(a.v), r.promise
        }
    })
}, function(e) {
    e.exports = function(e, t, r, n) {
        if (!(e instanceof t) || void 0 !== n && n in e) throw TypeError(r + ": incorrect invocation!");
        return e
    }
}, function(e, t, r) {
    var n = r(20),
        a = r(75),
        u = r(76),
        s = r(10),
        c = r(36),
        i = r(77),
        o = {},
        p = {};
    (t = e.exports = function(e, t, r, f, l) {
        var h, _, d, v, m = l ? function() {
                return e
            } : i(e),
            x = n(r, f, t ? 2 : 1),
            w = 0;
        if ("function" != typeof m) throw TypeError(e + " is not iterable!");
        if (u(m)) {
            for (h = c(e.length); h > w; w++)
                if ((v = t ? x(s(_ = e[w])[0], _[1]) : x(e[w])) === o || v === p) return v
        } else
            for (d = m.call(e); !(_ = d.next()).done;)
                if ((v = a(d, x, _.value, t)) === o || v === p) return v
    }).BREAK = o, t.RETURN = p
}, function(e, t, r) {
    var n = r(10);
    e.exports = function(e, t, r, a) {
        try {
            return a ? t(n(r)[0], r[1]) : t(r)
        } catch (r) {
            var u = e.return;
            throw void 0 !== u && n(u.call(e)), r
        }
    }
}, function(e, t, r) {
    var n = r(18),
        a = r(8)("iterator"),
        u = Array.prototype;
    e.exports = function(e) {
        return void 0 !== e && (n.Array === e || u[a] === e)
    }
}, function(e, t, r) {
    var n = r(41),
        a = r(8)("iterator"),
        u = r(18);
    e.exports = r(9).getIteratorMethod = function(e) {
        if (null != e) return e[a] || e["@@iterator"] || u[n(e)]
    }
}, function(e) {
    e.exports = function(e, t, r) {
        var n = void 0 === r;
        switch (t.length) {
            case 0:
                return n ? e() : e.call(r);
            case 1:
                return n ? e(t[0]) : e.call(r, t[0]);
            case 2:
                return n ? e(t[0], t[1]) : e.call(r, t[0], t[1]);
            case 3:
                return n ? e(t[0], t[1], t[2]) : e.call(r, t[0], t[1], t[2]);
            case 4:
                return n ? e(t[0], t[1], t[2], t[3]) : e.call(r, t[0], t[1], t[2], t[3])
        }
        return e.apply(r, t)
    }
}, function(e, t, r) {
    var n = r(6),
        a = r(43).set,
        u = n.MutationObserver || n.WebKitMutationObserver,
        s = n.process,
        c = n.Promise,
        i = "process" == r(23)(s);
    e.exports = function() {
        var e, t, r, o = function() {
            var n, a;
            for (i && (n = s.domain) && n.exit(); e;) {
                a = e.fn, e = e.next;
                try {
                    a()
                } catch (a) {
                    throw e ? r() : t = void 0, a
                }
            }
            t = void 0, n && n.enter()
        };
        if (i) r = function() {
            s.nextTick(o)
        };
        else if (!u || n.navigator && n.navigator.standalone)
            if (c && c.resolve) {
                var p = c.resolve(void 0);
                r = function() {
                    p.then(o)
                }
            } else r = function() {
                a.call(n, o)
            };
        else {
            var f = !0,
                l = document.createTextNode("");
            new u(o).observe(l, {
                characterData: !0
            }), r = function() {
                l.data = f = !f
            }
        }
        return function(n) {
            var a = {
                fn: n,
                next: void 0
            };
            t && (t.next = a), e || (e = a, r()), t = a
        }
    }
}, function(e, t, r) {
    var n = r(6).navigator;
    e.exports = n && n.userAgent || ""
}, function(e, t, r) {
    var n = r(13);
    e.exports = function(e, t, r) {
        for (var a in t) r && e[a] ? e[a] = t[a] : n(e, a, t[a]);
        return e
    }
}, function(e, t, r) {
    "use strict";
    var n = r(6),
        a = r(9),
        u = r(16),
        s = r(14),
        c = r(8)("species");
    e.exports = function(e) {
        var t = "function" == typeof a[e] ? a[e] : n[e];
        s && t && !t[c] && u.f(t, c, {
            configurable: !0,
            get: function() {
                return this
            }
        })
    }
}, function(e, t, r) {
    var n = r(8)("iterator"),
        a = !1;
    try {
        var u = [7][n]();
        u.return = function() {
            a = !0
        }, Array.from(u, (function() {
            throw 2
        }))
    } catch (t) {}
    e.exports = function(e, t) {
        if (!t && !a) return !1;
        var r = !1;
        try {
            var u = [7],
                s = u[n]();
            s.next = function() {
                return {
                    done: r = !0
                }
            }, u[n] = function() {
                return s
            }, e(u)
        } catch (t) {}
        return r
    }
}, function(e, t, r) {
    "use strict";
    var n = r(15),
        a = r(9),
        u = r(6),
        s = r(42),
        c = r(45);
    n(n.P + n.R, "Promise", {
        finally: function(e) {
            var t = s(this, a.Promise || u.Promise),
                r = "function" == typeof e;
            return this.then(r ? function(r) {
                return c(t, e()).then((function() {
                    return r
                }))
            } : e, r ? function(r) {
                return c(t, e()).then((function() {
                    throw r
                }))
            } : e)
        }
    })
}, function(e, t, r) {
    "use strict";
    var n = r(15),
        a = r(32),
        u = r(44);
    n(n.S, "Promise", {
        try: function(e) {
            var t = a.f(this),
                r = u(e);
            return (r.e ? t.reject : t.resolve)(r.v), t.promise
        }
    })
}, function(e, t, r) {
    var n = r(9),
        a = n.JSON || (n.JSON = {
            stringify: JSON.stringify
        });
    e.exports = function() {
        return a.stringify.apply(a, arguments)
    }
}, function(e) {
    e.exports = require("http")
}, function(e) {
    e.exports = require("crypto")
}, function(e, t, r) {
    e.exports = {
        default: r(90),
        __esModule: !0
    }
}, function(e, t, r) {
    r(91);
    var n = r(9).Object;
    e.exports = function(e, t, r) {
        return n.defineProperty(e, t, r)
    }
}, function(e, t, r) {
    var n = r(15);
    n(n.S + n.F * !r(14), "Object", {
        defineProperty: r(16).f
    })
}, function(e) {
    e.exports = require("dgram")
}, function(e) {
    e.exports = require("net")
}, function(e) {
    e.exports = require("path")
}, function(e, t, r) {
    "use strict";

    function n(e) {
        return new g.a((function(t) {
            return setTimeout((function() {
                return t()
            }), e)
        }))
    }

    function a(e) {
        return new g.a((function(t) {
            return setTimeout((function() {
                return t()
            }), e)
        }))
    }

    function u(e) {
        return new g.a((function(t) {
            return setTimeout((function() {
                return t()
            }), e)
        }))
    }

    function s(e) {
        return new g.a((function(t) {
            return setTimeout((function() {
                return t()
            }), e)
        }))
    }

    function c(e) {
        return e.date = (new Date).Format("yyyy-MM-dd HH:mm:ss"), global.mainWindow.webContents.send("ping", e), e
    }

    function i(e) {
        return new g.a((function(t) {
            return setTimeout((function() {
                return t()
            }), e)
        }))
    }

    function o(e, t) {
        e.length == fr && e.pop(), e.unshift(t);
        for (var r = 0, n = 0; n < e.length; n++) r = e[n] + r;
        return r / e.length
    }

    function p(e) {
        var t = this,
            r = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : 500;
        Ht && (clearInterval(Ht), Ht = null), Ht = setInterval(w()(d.a.mark((function r() {
            var n;
            return d.a.wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        if (!Gt) {
                            t.next = 23;
                            break
                        }
                        if (t.prev = 1, !ir) {
                            t.next = 5;
                            break
                        }
                        t.next = 16;
                        break;
                    case 5:
                        return ir = !0, t.next = 8, ar.acquireAsync();
                    case 8:
                        return t.next = 10, Gt.get_spvt_current(4, 4);
                    case 10:
                        (n = t.sent)[3] = o(pr, n[3]), n[4] = o(or, n[4]), e && e.webContents.send("monitor", {
                            success: !0,
                            data: n,
                            method: "get_spvt_current"
                        }), ar.release(), ir = !1;
                    case 16:
                        t.next = 23;
                        break;
                    case 18:
                        t.prev = 18, t.t0 = t.catch(1), console.log(t.t0), ar.release(), ir = !1;
                    case 23:
                    case "end":
                        return t.stop()
                }
            }), r, t, [
                [1, 18]
            ])
        }))), r)
    }

    function f() {
        Ht && (clearInterval(Ht), Ht = null)
    }

    function l(e, t, r) {
        var n = t.split("/"),
            a = ur + n[n.length - 1],
            u = Zt.a.createWriteStream(a);
        console.log(t), tr.get(t, (function(t) {
            t.pipe(u), t.on("close", (function() {
                console.log("close"), hr = "download finish";
                var t = Zt.a.readFileSync(a),
                    n = nr.createHash("md5");
                n.update(t);
                var u = n.digest("hex");
                console.log(u), console.log(r), u == r ? e.reply("firmwareDownload", {
                    firewareDownloadStatus: hr,
                    file_path: a
                }) : e.reply("firmwareDownload", {
                    firewareDownloadStatus: "download file false, pleae download again"
                })
            }))
        }))
    }

    function h(e, t, r) {
        var n = t.split("/"),
            a = ur + n[n.length - 1],
            u = Zt.a.createWriteStream(a);
        tr.get(t, (function(t) {
            t.pipe(u), t.on("end", (function() {
                console.log("end");
                var t = Zt.a.readFileSync(a),
                    n = nr.createHash("md5");
                n.update(t);
                var u = n.digest("hex");
                console.log(r), u == r ? e.reply("mutliDownload", {
                    mutliDownloadStatus: "download finish",
                    file_path: a
                }) : (e.reply("mutliDownload", {
                    mutliDownloadStatus: "download file false, pleae download again"
                }), Zt.a.unlinkSync(a))
            }))
        }))
    }
    r.r(t);
    var _ = r(0),
        d = r.n(_),
        v = r(19),
        m = r.n(v),
        x = r(1),
        w = r.n(x),
        y = r(3),
        g = r.n(y),
        b = r(2),
        k = r(47),
        V = r.n(k),
        M = r(4),
        q = r.n(M),
        E = r(5),
        A = r.n(E),
        S = function() {
            function e() {
                var t = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 10;
                q()(this, e), this.queue = [], this.rxque_max = t
            }
            return A()(e, [{
                key: "push",
                value: function(e) {
                    this.queue.length >= this.rxque_max && this.queue.shift(), this.queue.push(e)
                }
            }, {
                key: "get",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, a = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 0;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    t = a / 1, r = 0;
                                case 2:
                                    if (!(r < t)) {
                                        e.next = 10;
                                        break
                                    }
                                    return e.next = 5, n(.1);
                                case 5:
                                    if (!(0 < this.queue.length)) {
                                        e.next = 7;
                                        break
                                    }
                                    return e.abrupt("return", this.queue.shift());
                                case 7:
                                    r++, e.next = 2;
                                    break;
                                case 10:
                                    return e.abrupt("return", -1);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "first",
                value: function() {
                    return 0 < this.queue.length ? this.queue[0] : null
                }
            }, {
                key: "isEmpty",
                value: function() {
                    return 0 == this.queue.length
                }
            }, {
                key: "size",
                value: function() {
                    return this.queue.length
                }
            }, {
                key: "clear",
                value: function() {
                    this.queue = []
                }
            }, {
                key: "print",
                value: function() {
                    console.log(this.queue.toString())
                }
            }]), e
        }(),
        B = r(24),
        O = function() {
            function e(t, r, n) {
                var a = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : 10;
                q()(this, e), this.port = new B(t, {
                    baudRate: r,
                    autoOpen: !1
                }), this.rxque_max = a, this.rx_decoder = n, this.rx_que = new S(a), this.isEtherNet = !1, this.port_port = t, this.baud = r
            }
            return A()(e, [{
                key: "connect",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return t = this, e.abrupt("return", new g.a((function(e) {
                                        t.port.open((function(r) {
                                            console.log(r), r ? t.is_err = 1 : (t.is_err = 0, t.run()), e(r)
                                        }))
                                    })));
                                case 2:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "close",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (t = this, 0 != this.is_err) {
                                        e.next = 5;
                                        break
                                    }
                                    return e.abrupt("return", new g.a((function(e) {
                                        t.port.close((function(t) {
                                            e(t)
                                        })), t.is_err = 1
                                    })));
                                case 5:
                                    return e.abrupt("return", 0);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "reconnect",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return console.log("reconnect"), e.next = 3, this.close();
                                case 3:
                                    return e.next = 5, a(2e3);
                                case 5:
                                    return this.port = new B(this.port_port, {
                                        baudRate: this.baud,
                                        autoOpen: !1
                                    }), e.next = 8, this.connect();
                                case 8:
                                    return t = e.sent, console.log(t), e.abrupt("return", t);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_etherNet_flag",
                value: function() {
                    this.isEtherNet = !0
                }
            }, {
                key: "get_etherNet_flag",
                value: function() {
                    return this.isEtherNet
                }
            }, {
                key: "is_error",
                value: function() {
                    return this.is_err
                }
            }, {
                key: "get_baud",
                value: function() {
                    return this.port.baudRate
                }
            }, {
                key: "set_baud",
                value: function(e) {
                    var t = this;
                    return 0 == this.is_err ? new g.a((function(r) {
                        t.port.update({
                            baudRate: e
                        }, (function(e) {
                            r(e ? -1 : 0)
                        }))
                    })) : -1
                }
            }, {
                key: "run",
                value: function() {
                    var e = this;
                    console.log("run....."), this.port.on("readable", (function() {
                        var t = e.port.read();
                        e.rx_decoder.put(t, t.length, e.rx_que)
                    }))
                }
            }, {
                key: "flush",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : -1,
                            n = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : -1;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (t = this, this.rx_que.clear(), this.rx_decoder.flush(r, n), 0 != this.is_err) {
                                        e.next = 5;
                                        break
                                    }
                                    return e.abrupt("return", new g.a((function(e) {
                                        t.port.flush((function(t) {
                                            e(t ? -1 : 0)
                                        }))
                                    })));
                                case 5:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "write",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r = this;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (0 == this.is_err) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 4:
                                    if (0 != this.port.isOpen) {
                                        e.next = 8;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 8:
                                    return e.abrupt("return", new g.a((function(e) {
                                        r.port.write(t, "hex", (function(t) {
                                            e(t ? -1 : 0)
                                        }))
                                    })));
                                case 9:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "into_usb_pm",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t = this;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (0 == this.is_err) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 4:
                                    if (0 != this.port.isOpen) {
                                        e.next = 8;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 8:
                                    return e.abrupt("return", new g.a((function(e) {
                                        console.log("into_usb_pm : # INTO-USB-PM\n"), t.port.write("# INTO-USB-PM\n", (function(t) {
                                            e(t ? -1 : 0)
                                        }))
                                    })));
                                case 9:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "read",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 0;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (0 == this.is_err) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 4:
                                    return e.next = 6, this.rx_que.get(t);
                                case 6:
                                    return e.abrupt("return", e.sent);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }]), e
        }(),
        R = r(11),
        T = r(92),
        P = function() {
            function e(t) {
                var r = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : 5001,
                    n = arguments[2],
                    a = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : 10;
                q()(this, e), this.socket = T.createSocket("udp4"), this.ip = t, this.port = r, this.rxque_max = a, this.rx_decoder = n, this.rx_que = new S(a)
            }
            return A()(e, [{
                key: "connect",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (t = this).is_err = 0, t.run(), e.abrupt("return", 0);
                                case 4:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "close",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (t = this, 0 != this.is_err) {
                                        e.next = 7;
                                        break
                                    }
                                    return t.socket.close(), t.is_err = 1, e.abrupt("return", 0);
                                case 7:
                                    return e.abrupt("return", 0);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "is_error",
                value: function() {
                    return this.is_err
                }
            }, {
                key: "run",
                value: function() {
                    var e = this;
                    this.socket.on("message", (function(t, r) {
                        r.address == e.ip && r.port == e.port && e.rx_decoder.put(t, t.length, e.rx_que)
                    }))
                }
            }, {
                key: "get_baud",
                value: function() {
                    return "EtherNet"
                }
            }, {
                key: "set_baud",
                value: function() {
                    return 0
                }
            }, {
                key: "flush",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : -1,
                            r = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : -1;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (this.rx_que.clear(), this.rx_decoder.flush(t, r), 0 != this.is_err) {
                                        e.next = 6;
                                        break
                                    }
                                    return e.abrupt("return", 0);
                                case 6:
                                    return e.abrupt("return", -1);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "write",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r = this;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (0 == this.is_err) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 4:
                                    return e.abrupt("return", new g.a((function(e) {
                                        r.socket.send(t, 0, t.length, r.port, r.ip, (function(t) {
                                            e(t ? -1 : 0)
                                        }))
                                    })));
                                case 5:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "read",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 0;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (0 == this.is_err) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 4:
                                    return e.next = 6, this.rx_que.get(t);
                                case 6:
                                    return e.abrupt("return", e.sent);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }]), e
        }(),
        I = r(93),
        U = function() {
            function e(t) {
                var r = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : 6001,
                    n = arguments[2],
                    a = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : 10;
                q()(this, e), this.socket = new I.Socket, this.ip = t, this.port = r, this.rxque_max = a, this.rx_decoder = n, this.rx_que = new S(a)
            }
            return A()(e, [{
                key: "connect",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t = this;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return console.log("TCP connect"), e.abrupt("return", new g.a((function(e) {
                                        console.log(t.port, t.ip), t.socket.on("error", (function(r) {
                                            console.log("onError", r), t.is_err = 1, t.socket.destroy(), e(-1)
                                        })), t.socket.connect(t.port, t.ip, (function() {
                                            console.log("连接服务器成功"), t.is_err = 0, t.run(), e(0)
                                        }))
                                    })));
                                case 2:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "close",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (0 != this.is_err) {
                                        e.next = 6;
                                        break
                                    }
                                    return this.socket.destroy(), this.is_err = 1, e.abrupt("return", 0);
                                case 6:
                                    return e.abrupt("return", 0);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "is_error",
                value: function() {
                    return this.is_err
                }
            }, {
                key: "get_baud",
                value: function() {
                    return "EtherNet"
                }
            }, {
                key: "set_baud",
                value: function() {
                    return 0
                }
            }, {
                key: "run",
                value: function() {
                    var e = this;
                    this.socket.on("data", (function(t) {
                        e.rx_decoder.put(t, t.length, e.rx_que)
                    }))
                }
            }, {
                key: "flush",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : -1,
                            r = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : -1;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (this.rx_que.clear(), this.rx_decoder.flush(t, r), 0 != this.is_err) {
                                        e.next = 6;
                                        break
                                    }
                                    return e.abrupt("return", 0);
                                case 6:
                                    return e.abrupt("return", -1);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "write",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r = this;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (0 == this.is_err) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 4:
                                    return e.abrupt("return", new g.a((function(e) {
                                        r.socket.write(t, (function() {
                                            e(0)
                                        }))
                                    })));
                                case 5:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "read",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 0;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (0 == this.is_err) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 4:
                                    return e.next = 6, this.rx_que.get(t);
                                case 6:
                                    return e.abrupt("return", e.sent);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }]), e
        }(),
        C = r(12),
        L = -1,
        j = -2,
        F = -3,
        N = -4,
        D = -5,
        W = -6,
        G = -7,
        z = function() {
            function e() {
                var t = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 170,
                    r = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : 0,
                    n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : 0,
                    a = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : 0,
                    u = 4 < arguments.length && void 0 !== arguments[4] ? arguments[4] : 0,
                    s = 5 < arguments.length && void 0 !== arguments[5] ? arguments[5] : 0,
                    c = 6 < arguments.length && void 0 !== arguments[6] ? arguments[6] : [];
                q()(this, e), this.master_id = t, this.slave_id = r, this.state = n, this.len = a, this.rw = u, this.cmd = s, this.data = c
            }
            return A()(e, [{
                key: "pack",
                value: function() {
                    for (var e = [this.master_id, this.slave_id, ((1 & this.state) << 7) + (127 & this.len), ((1 & this.rw) << 7) + (127 & this.cmd)], t = 0; t < this.len - 1; t++) e.push(this.data[t]);
                    var r = Object(R.crc_modbus)(e);
                    return e.push(r[0]), e.push(r[1]), C.Buffer.from(e)
                }
            }, {
                key: "unpack",
                value: function(e) {
                    if (6 > e.length) return D;
                    if (this.len = 127 & e[2], this.len + 5 != e.length) return D;
                    this.master_id = e[0], this.slave_id = e[1], this.state = (128 & e[2]) >> 7, this.rw = (128 & e[3]) >> 7, this.cmd = 127 & e[3], this.data = [];
                    for (var t = 0; t < this.len - 1; t++) this.data.push(e[4 + t]);
                    return this.crc = [], this.crc.push(e[this.len + 3]), this.crc.push(e[this.len + 4]), 0
                }
            }]), e
        }(),
        H = function() {
            function e(t) {
                var r = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : 0,
                    n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : 0;
                switch (q()(this, e), this.master_id = r, this.slave_id = n, this.options = t, this.bus_type = 0, t.socket_type) {
                    case "USB":
                        this.rx_decoder = new ee(r, n), this.port = new O(t.port, parseInt(t.baud), this.rx_decoder), this.master_id = r, this.slave_id = n, t.isEtherNet && this.port.set_etherNet_flag();
                        break;
                    case "EtherNet":
                        "UDP" == t.protocol_type && (console.log("EtherNet UDP"), this.rx_decoder = new ee(r, n), this.port = new P(t.ip, 5001, this.rx_decoder), this.master_id = r, this.slave_id = n), "TCP" == t.protocol_type && (console.log("EtherNet TCP"), this.rx_decoder = new ee(r, n), this.port = new U(t.ip, 6001, this.rx_decoder), this.master_id = r, this.slave_id = n), t.protocol_type
                }
            }
            return A()(e, [{
                key: "change_id",
                value: function(e) {
                    this.slave_id = e, this.rx_decoder.change_id(e)
                }
            }, {
                key: "getPort",
                value: function() {
                    return this.port
                }
            }, {
                key: "connect",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.port.connect();
                                case 2:
                                    return t = e.sent, e.abrupt("return", t);
                                case 4:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "connect_device",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a, u, s = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 4294967295;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    for ((t = this.getRequestPack()).master_id = 170, t.slave_id = 85, t.state = 0, t.len = 8, t.rw = 0, t.cmd = 127, t.data = [127, 127, 127, 127, 127, 127, 127], (r = C.Buffer.allocUnsafe(4)).writeUInt32BE(s, 0), n = 0; 4 > n; n++) t.data[n] = r[n];
                                    return a = t.pack(), e.next = 14, this.port.flush(t.slave_id, t.master_id);
                                case 14:
                                    return e.next = 16, this.port.write(a);
                                case 16:
                                    return e.next = 18, this.pend(t, 1, 100);
                                case 18:
                                    return u = e.sent, e.abrupt("return", u);
                                case 20:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "close",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.port.close();
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "getRequestPack",
                value: function() {
                    return new z(this.master_id, this.slave_id)
                }
            }, {
                key: "send",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return r = t.pack(), e.next = 3, this.port.flush(this.slave_id, this.master_id);
                                case 3:
                                    return e.next = 5, this.port.write(r);
                                case 5:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "pend",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r, n) {
                        var a, u, s;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.port.read(n);
                                case 2:
                                    if (a = e.sent, u = new z, s = F, !(-1 == a || 6 > a.length)) {
                                        e.next = 7;
                                        break
                                    }
                                    return e.abrupt("return", [s, u]);
                                case 7:
                                    if (0 == (s = u.unpack(a))) {
                                        e.next = 12;
                                        break
                                    }
                                    return e.abrupt("return", [s, u]);
                                case 12:
                                    u.master_id == t.slave_id ? u.slave_id == t.master_id ? 0 == u.state ? u.len == r + 1 ? u.rw == t.rw ? u.cmd != t.cmd && (console.log("[UxbusCli] Error: UTRC_RX_ERROR.CMD: %d %d", u.cmd, t.cmd), s = G) : (console.log("[UxbusCli] Error: UTRC_RX_ERROR.RW: %d %d", u.rw, t.rw), s = W) : (console.log("[UxbusCli] Error: UTRC_RX_ERROR.LEN: %d %d", u.len, r), s = D) : s = N : (console.log("[UxbusCli] Error: UTRC_RX_ERROR.S_ID: %d %d", u.slave_id, t.master_id), s = j) : (console.log("[UxbusCli] Error: UTRC_RX_ERROR.M_ID: %d %d", u.master_id, t.slave_id), s = L);
                                case 13:
                                    return e.abrupt("return", [s, u]);
                                case 14:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }]), e
        }(),
        X = 0,
        J = 1,
        $ = 2,
        Y = 3,
        K = 4,
        Q = 5,
        Z = 64,
        ee = function() {
            function e(t, r) {
                q()(this, e), this.rxstate = X, this.data_idx = 0, this.len = 0, this.fromid = t, this.toid = r, this.rxbuf = []
            }
            return A()(e, [{
                key: "change_id",
                value: function(e) {
                    this.toid = e
                }
            }, {
                key: "flush",
                value: function() {
                    var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : -1,
                        t = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : -1;
                    this.rxstate = X, this.data_idx = 0, this.len = 0, -1 != e && (this.fromid = e), -1 != t && (this.toid = t)
                }
            }, {
                key: "put",
                value: function(e, t, r) {
                    0 == t && (t = e.length), e.length < t && console.log("error: len(rxstr) < length");
                    for (var n, a = 0; a < t; a++)
                        if (n = e[a], X == this.rxstate && this.fromid == n) this.rxbuf = [n], this.rxstate = J;
                        else if (J == this.rxstate) this.toid == n ? (this.rxbuf.push(n), this.rxstate = $) : this.rxstate = X;
                    else if ($ == this.rxstate)(127 & n) < Z ? (this.rxbuf.push(n), this.len = 127 & n, this.data_idx = 0, this.rxstate = Y) : this.rxstate = X;
                    else if (Y == this.rxstate) this.data_idx < this.len ? (this.rxbuf.push(n), this.data_idx += 1, this.data_idx == this.len && (this.rxstate = K)) : this.rxstate = X;
                    else if (K == this.rxstate) this.rxbuf.push(n), this.rxstate = Q;
                    else if (Q == this.rxstate) {
                        this.rxbuf.push(n), this.rxstate = X;
                        var u = Object(R.crc_modbus)(this.rxbuf.slice(0, this.len + 3));
                        u[0] == this.rxbuf[this.len + 3] && u[1] == this.rxbuf[this.len + 4] && r.push(this.rxbuf)
                    }
                }
            }]), e
        }(),
        te = -2,
        re = -3,
        ne = -4,
        ae = -5,
        ue = -6,
        se = -7,
        ce = -8,
        ie = function() {
            function e() {
                var t = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 170,
                    r = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : 0,
                    n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : 0,
                    a = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : 0,
                    u = 4 < arguments.length && void 0 !== arguments[4] ? arguments[4] : 0,
                    s = 5 < arguments.length && void 0 !== arguments[5] ? arguments[5] : 0,
                    c = 6 < arguments.length && void 0 !== arguments[6] ? arguments[6] : [];
                q()(this, e), this.head = t, this.id = r, this.state = n, this.len = a, this.rw = u, this.cmd = s, this.data = c
            }
            return A()(e, [{
                key: "pack",
                value: function() {
                    for (var e = [this.head, 0, ((1 & this.state) << 7) + (127 & this.id), this.len, ((1 & this.rw) << 7) + (127 & this.cmd)], t = 0; t < this.len - 1; t++) e.push(this.data[t]);
                    var r = Object(R.crc_modbus)(e);
                    return e.push(r[0]), e.push(r[1]), C.Buffer.from(e)
                }
            }, {
                key: "unpack",
                value: function(e) {
                    if (7 > e.length) return console.log("[UtccTyp] Error: UTCC_RX_ERROR.LEN: %d", e.length), ae;
                    if (this.len = 15 & e[3], this.head != e[0]) return console.log("[UtccTyp] Error: UTCC_RX_ERROR.HEAD: %d %d", this.head, e[0]), ae;
                    var t = C.Buffer.from(e.slice(1, 3)).readInt16BE();
                    this.state = (128 & t) >> 7, this.id = 127 & t, this.rw = (128 & e[4]) >> 7, this.cmd = 127 & e[4], this.data = [];
                    var r = this.len - 1;
                    7 < r && (r = 7);
                    for (var n = 0; n < r; n++) this.data.push(e[5 + n]);
                    this.crc = [], this.crc.push(e[this.len + 4]), this.crc.push(e[this.len + 5]);
                    var a = Object(R.crc_modbus)(e.slice(0, this.len + 4));
                    return a[0] != this.crc[0] || a[1] != this.crc[1] ? ce : 0
                }
            }]), e
        }(),
        oe = function() {
            function e(t) {
                var r = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : 0,
                    n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : 0;
                switch (q()(this, e), this.head = r, this.id = n, this.options = t, this.bus_type = 0, t.socket_type) {
                    case "USB":
                        this.rx_decoder = new xe(r, n), this.port = new O(t.port, parseInt(t.baud), this.rx_decoder), this.head = r, this.id = n;
                        break;
                    case "EtherNet":
                        "UDP" == t.protocol_type && (console.log("EtherNet UDP"), this.rx_decoder = new xe(r, n), this.port = new P(t.ip, 5001, this.rx_decoder), this.head = r, this.id = n), "TCP" == t.protocol_type && (console.log("EtherNet TCP"), this.rx_decoder = new xe(r, n), this.port = new U(t.ip, 6001, this.rx_decoder), this.head = r, this.id = n), t.protocol_type
                }
            }
            return A()(e, [{
                key: "change_id",
                value: function(e) {
                    this.id = e, this.rx_decoder.change_id(e)
                }
            }, {
                key: "getPort",
                value: function() {
                    return this.port
                }
            }, {
                key: "connect",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.port.connect();
                                case 2:
                                    return t = e.sent, e.abrupt("return", t);
                                case 4:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "connect_device",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a, u, s = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 4294967295;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    for ((t = this.getRequestPack()).head = 170, t.id = 85, t.state = 0, t.len = 8, t.rw = 0, t.cmd = 127, t.data = [127, 127, 127, 127, 127, 127, 127], (r = C.Buffer.allocUnsafe(4)).writeUInt32BE(s, 0), n = 0; 4 > n; n++) t.data[n] = r[n];
                                    return a = t.pack(), e.next = 14, this.port.flush(t.id, t.head);
                                case 14:
                                    return e.next = 16, this.port.write(a);
                                case 16:
                                    return e.sent, e.next = 19, this.pend(t, 1, 100);
                                case 19:
                                    return u = e.sent, e.abrupt("return", u);
                                case 21:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "close",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.port.close();
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "getRequestPack",
                value: function() {
                    return new ie(this.head, this.id)
                }
            }, {
                key: "send",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return r = t.pack(), e.next = 3, this.port.flush(this.head, this.id);
                                case 3:
                                    return e.next = 5, this.port.write(r);
                                case 5:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "_pend",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r) {
                        var n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.port.read(r);
                                case 2:
                                    if (n = e.sent, a = new ie, u = re, !(-1 == n || 7 > n.length)) {
                                        e.next = 7;
                                        break
                                    }
                                    return e.abrupt("return", [u, a]);
                                case 7:
                                    if (0 == (u = a.unpack(n))) {
                                        e.next = 12;
                                        break
                                    }
                                    return e.abrupt("return", [u, a]);
                                case 12:
                                    t.id == a.id ? 0 == a.state ? t.rw == a.rw ? t.cmd != a.cmd && (console.log("[UtccCil] Error: tx_utcc.cmd: 0x%x, rx_utcc.cmd: %x", t.cmd, a.cmd), u = se) : (console.log("[UtccCil] Error: tx_utcc.rw: 0x%x, rx_utcc.rw: %x", t.rw, a.rw), u = ue) : u = ne : (console.log("[UtccCil] Error: tx_utcc.id = 0x%x, rx_utcc.id= 0x%x", a.id, tx_uxbus.id), u = te);
                                case 13:
                                    return e.abrupt("return", [u, a]);
                                case 14:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "pend",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r, n) {
                        var a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    a = -1, u = [-1, 0];
                                case 2:
                                    return e.next = 5, this._pend(t, n);
                                case 5:
                                    if (0 == (u = e.sent)[0] || u[0] == ne) {
                                        e.next = 8;
                                        break
                                    }
                                    return e.abrupt("return", u);
                                case 8:
                                    if (-1 == a ? a = u[1] : (a.data = a.data.concat(u[1].data), a.len = a.len + u[1].len - 1), a.len != r + 1) {
                                        e.next = 11;
                                        break
                                    }
                                    return e.abrupt("return", [u[0], a]);
                                case 11:
                                    e.next = 2;
                                    break;
                                case 13:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }]), e
        }(),
        pe = 0,
        fe = 1,
        le = 2,
        he = 3,
        _e = 4,
        de = 5,
        ve = 6,
        me = 64,
        xe = function() {
            function e(t, r) {
                q()(this, e), this.flush(t, r), this.rxbuf = []
            }
            return A()(e, [{
                key: "change_id",
                value: function(e) {
                    this.toid = e
                }
            }, {
                key: "flush",
                value: function() {
                    var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : -1,
                        t = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : -1;
                    this.rxstate = pe, this.data_idx = 0, this.len = 0, -1 != e && (this.fromid = e), -1 != t && (this.toid = t)
                }
            }, {
                key: "put",
                value: function(e, t, r) {
                    0 == t && (t = e.length), e.length < t && console.log("error: len(rxstr) < length");
                    for (var n, a = 0; a < t; a++)
                        if (n = e[a], pe == this.rxstate)(this.fromid == n || 85 == this.fromid) && (this.rxbuf = [n], this.rxstate = fe);
                        else if (fe == this.rxstate) this.rxbuf.push(n), this.rxstate = le;
                    else if (le == this.rxstate) this.rxbuf.push(n), this.rxstate = he;
                    else if (he == this.rxstate)(127 & n) < me ? (this.rxbuf.push(n), this.len = 127 & n, this.data_idx = 0, this.rxstate = _e) : this.rxstate = pe;
                    else if (_e == this.rxstate) this.data_idx < this.len ? (this.rxbuf.push(n), this.data_idx += 1, this.data_idx == this.len && (this.rxstate = de)) : this.rxstate = pe;
                    else if (de == this.rxstate) this.rxbuf.push(n), this.rxstate = ve;
                    else if (ve == this.rxstate) {
                        this.rxbuf.push(n), this.rxstate = pe;
                        var u = Object(R.crc_modbus)(this.rxbuf.slice(0, this.len + 4));
                        u[0] == this.rxbuf[this.len + 4] && u[1] == this.rxbuf[this.len + 5] && r.push(this.rxbuf)
                    }
                }
            }]), e
        }(),
        we = [1, 0, 12, null, null],
        ye = [2, 0, 12, null, null],
        ge = [3, 0, 12, null, null],
        be = [4, 0, 12, null, null],
        ke = [5, 0, 4, 4, 0],
        Ve = [8, null, null, 1, 0],
        Me = [9, null, null, 4, 0],
        qe = [12, null, null, 1, 0],
        Ee = [13, null, null, 1, 0],
        Ae = [14, null, null, 1, 0],
        Se = [15, null, null, 1, 0],
        Be = [16, 0, 4, 4, 0],
        Oe = [17, 0, 1, 1, 0],
        Re = [18, 0, 4, 4, 0],
        Te = [24, 0, 2, 2, 0],
        Pe = [25, 0, 2, 2, 0],
        Ie = [26, 0, 4, 4, 0],
        Ue = [31, 0, 1, 1, 0],
        Ce = [32, 0, 1, 1, 0],
        Le = [33, 0, 1, 1, 0],
        je = [34, 0, 1, 1, 0],
        Fe = [40, 0, 4, null, null],
        Ne = [41, 0, 4, null, null],
        De = [42, 0, 4, null, null],
        We = [43, 0, 4, null, null],
        Ge = [44, 0, 4, null, null],
        ze = [47, 0, 1, null, null],
        He = [48, 0, 4, 4, 0],
        Xe = [49, 0, 4, null, null],
        Je = [50, 0, 4, 4, 0],
        $e = [51, 0, 4, 4, 0],
        Ye = [52, 0, 4, 4, 0],
        Ke = [53, 0, 4, 4, 0],
        Qe = [54, 0, 1, 1, 0],
        Ze = [57, 1, 4, 5, 0],
        et = [63, null, null, 1, 0],
        tt = [64, 0, 4, 4, 0],
        rt = [65, 0, 4, null, null],
        nt = [66, 0, 4, 4, 0],
        at = [67, 0, 4, 4, 0],
        ut = [68, 0, 4, 4, 0],
        st = [69, 0, 4, 4, 0],
        ct = [70, 0, 4, 4, 0],
        it = [71, 0, 1, 1, 0],
        ot = [73, 1, 4, 5, 0],
        pt = [80, 0, 4, 4, 0],
        ft = [81, 0, 4, null, null],
        lt = [82, 0, 4, 4, 0],
        ht = [83, 0, 4, 4, 0],
        _t = [84, 0, 4, 4, 0],
        dt = [85, 0, 4, 4, 0],
        vt = [86, 0, 4, 4, 0],
        mt = [87, 0, 1, 1, 0],
        xt = [89, 1, 4, 5, 0],
        wt = [106, 2, 13, null, null],
        yt = [112, 0, 61, null, null],
        gt = [113, null, null, 1, 0],
        bt = [114, null, null, 1, 0],
        kt = [115, null, null, 1, 0],
        Vt = [116, null, null, 1, 0],
        Mt = [117, null, null, 1, 0],
        qt = [121, 0, 1, 1, 0],
        Et = [122, null, null, 1, 0],
        At = [123, null, null, 1, 0],
        St = [124, null, null, 5, 1],
        Bt = [125, null, null, 7, 1],
        Ot = [125, null, null, 1, 1],
        Rt = [126, null, null, 5, 1],
        Tt = [127, null, null, 7, 1],
        Pt = [127, null, null, 1, 1],
        It = {
            0: "No error",
            1: "Flash storage error",
            2: "Pre-driver communication error",
            3: "Multi-turn encoder communication error",
            4: "Three-phase current sampling error",
            5: "Storage communication error",
            6: "Storage data error",
            7: "The battery voltage is too low",
            8: "The encoder position is abnormal",
            9: "Encoder error",
            11: "The calibration electrical angle data is abnormal",
            12: "The calibration linearity data is abnormal",
            13: "Data of the calibration multi-turn encoder is abnormal, please plug in the battery and calibrate Multi-Turn Position",
            15: "Calibration of magnetic encoder data is abnormal",
            21: "Pre-drive alarm",
            22: "Multi-turn encoder count is abnormal",
            23: "Abnormal temperature",
            24: "The bus voltage is abnormal",
            25: "The motor phase A is abnormal",
            26: "Motor phase B is abnormal",
            27: "Motor C-phase abnormal",
            31: "Position following error alarm",
            32: "The current speed exceeds the limit threshold",
            33: "The current power exceeds the limit threshold",
            34: "Set the position to exceed the limit threshold",
            35: "Set the speed to exceed the limit threshold",
            36: "Set the current to exceed the limit threshold",
            37: "The current position exceeds the limit Threshold",
            40: "ADDR",
            41: "VALUE_OVER"
        },
        Ut = r(46),
        Ct = r(7),
        Lt = 0,
        jt = 1,
        Ft = 0,
        Nt = 100,
        Dt = 1e3,
        Wt = Ut.platform();
    (Wt.includes("linux") || Wt.includes("darwin")) && (Nt = 500, Dt = 5e3);
    var Gt, zt, Ht, Xt = function() {
            function e(t) {
                q()(this, e), this.protocol = t, this._is_err = !1
            }
            return A()(e, [{
                key: "connect",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return Ft = 0, e.next = 3, this.protocol.connect();
                                case 3:
                                    return e.abrupt("return", e.sent);
                                case 4:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "close",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.protocol.close();
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "__send",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r, n) {
                        var a, u, s = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : 0;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (!this._is_err) {
                                        e.next = 2;
                                        break
                                    }
                                    return e.abrupt("return", 0);
                                case 2:
                                    for (a = 0, a = t == Lt ? r[1] : r[3], 0 != s && (a = s), this.tx_data = this.protocol.getRequestPack(), this.tx_data.rw = t, this.tx_data.cmd = r[0], this.tx_data.len = a + 1, u = 0; u < a; u++) this.tx_data.data.push(n[u]);
                                    return e.next = 12, this.protocol.send(this.tx_data);
                                case 12:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "__pend",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r) {
                        var n, a, u = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : Nt,
                            s = !(3 < arguments.length && void 0 !== arguments[3]) || arguments[3];
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (!this._is_err) {
                                        e.next = 2;
                                        break
                                    }
                                    return e.abrupt("return", [-3, this.tx_data]);
                                case 2:
                                    return n = 0, n = t == Lt ? r[2] : r[4], e.next = 6, this.protocol.pend(this.tx_data, n, u);
                                case 6:
                                    return -3 == (a = e.sent)[0] && s ? (console.log("this._is_err = true"), 2 < ++Ft && (this._is_err = !0)) : 0 > --Ft && (Ft = 0), e.abrupt("return", a);
                                case 9:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "is_err",
                value: function() {
                    return this.is_err
                }
            }, {
                key: "get_template_function",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n, a, u, s = !!(1 < arguments.length && void 0 !== arguments[1]) && arguments[1];
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, t);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, t);
                                case 4:
                                    return r = e.sent, n = r[0], a = r[1], u = -1, 4 <= a.data.length && (u = 0, u = s ? Buffer.from(a.data.slice(0, 4)).readFloatBE(0) : Buffer.from(a.data.slice(0, 4)).readInt32BE(0)), e.abrupt("return", [n, u]);
                                case 10:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_uuid",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, we);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, we);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], a = n.data.slice(0, 12), u = "", a.forEach((function(e) {
                                        u += 16 > e ? "0" + e.toString(16) : e.toString(16)
                                    })), e.abrupt("return", [r, u]);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_sw_version",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, ye);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, ye);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], a = n.data.slice(0, 12), u = "", a.forEach((function(e) {
                                        u += String.fromCharCode(e)
                                    })), e.abrupt("return", [r, u]);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_hw_version",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, ge);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, ge);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], a = n.data.slice(0, 12), u = "", a.forEach((function(e) {
                                        u += 16 > e ? "0" + e.toString(16) : e.toString(16)
                                    })), e.abrupt("return", [r, u]);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_multi_version",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, be);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, be);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], a = -1, 4 <= n.data.length && (a = Buffer.from(n.data.slice(0, 4)).readInt32BE(0)), u = "0000000000" + a.toString(), e.abrupt("return", [r, u.substring(u.length - 12)]);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_mech_ratio",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(ke, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_mech_ratio",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, ke, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, ke);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_com_id",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, Ve, [parseInt(t)]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, Ve);
                                case 4:
                                    return r = e.sent, e.abrupt("return", r);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_com_baud",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeInt32BE(parseInt(t), 0), e.next = 4, this.__send(jt, Me, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, Me);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "reset_err",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, qe, [qe[0]]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, qe);
                                case 4:
                                    return t = e.sent, e.abrupt("return", t);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "restart_driver",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, Ee, [Ee[0]]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, Ee);
                                case 4:
                                    return t = e.sent, e.abrupt("return", t);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "erase_parm",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, Ae, [Ae[0]]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, Ae);
                                case 4:
                                    return t = e.sent, e.abrupt("return", t);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "saved_parm",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, Se, [Se[0]]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, Se);
                                case 4:
                                    return t = e.sent, e.abrupt("return", t);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_elec_ratio",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(Be, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_elec_ratio",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, Be, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, Be);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_motion_dir",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, Oe);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, Oe);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], a = -1, 1 <= n.data.length && (a = Buffer.from(n.data.slice(0, 1)).readInt8(0)), e.abrupt("return", [r, a]);
                                case 10:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_motion_dir",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(1)).writeInt8(parseInt(t), 0), e.next = 4, this.__send(jt, Oe, [r[0]]);
                                case 4:
                                    return e.next = 6, this.__pend(jt, Oe);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_temp_limit",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, Te);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, Te);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], a = -1, u = -1, 2 <= n.data.length && (a = Buffer.from(n.data.slice(0, 1)).readInt8(0), u = Buffer.from(n.data.slice(1, 2)).readInt8(0)), e.abrupt("return", [r, a, u]);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_temp_limit",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r) {
                        var n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (n = Buffer.allocUnsafe(1)).writeInt8(parseInt(t), 0), (a = Buffer.allocUnsafe(1)).writeInt8(parseInt(r), 0), e.next = 6, this.__send(jt, Te, [n[0], a[0]]);
                                case 6:
                                    return e.next = 8, this.__pend(jt, Te);
                                case 8:
                                    return u = e.sent, e.abrupt("return", u);
                                case 10:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_volt_limit",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, Pe);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, Pe);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], a = -1, u = -1, 2 <= n.data.length && (a = Buffer.from(n.data.slice(0, 1)).readInt8(0), u = Buffer.from(n.data.slice(1, 2)).readInt8(0)), e.abrupt("return", [r, a, u]);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_volt_limit",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r) {
                        var n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (n = Buffer.allocUnsafe(1)).writeInt8(parseInt(t), 0), (a = Buffer.allocUnsafe(1)).writeInt8(parseInt(r), 0), e.next = 6, this.__send(jt, Pe, [n[0], a[0]]);
                                case 6:
                                    return e.next = 8, this.__pend(jt, Pe);
                                case 8:
                                    return u = e.sent, e.abrupt("return", u);
                                case 10:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_curr_limit",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(Ie, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_curr_limit",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, Ie, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, Ie);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_brake_pwm",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, Ue);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, Ue);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], e.abrupt("return", [r, Buffer.from(n.data.slice(0, 1)).readInt8(0)]);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_brake_pwm",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, Ue, [parseInt(t)]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, Ue);
                                case 4:
                                    return r = e.sent, e.abrupt("return", r);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_motion_mode",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 100;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, Ce);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, Ce, a, !1);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], e.abrupt("return", [r, n.data[0]]);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_motion_mode",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, Ce, [t]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, Ce);
                                case 4:
                                    return r = e.sent, e.abrupt("return", r);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_motion_enable",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, Le);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, Le);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], e.abrupt("return", [r, n.data[0]]);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_motion_enable",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, Le, [t]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, Le);
                                case 4:
                                    return r = e.sent, e.abrupt("return", r);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_brake_enable",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, je);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, je);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], e.abrupt("return", [r, n.data[0]]);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_brake_enable",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, je, [t]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, je);
                                case 4:
                                    return r = e.sent, e.abrupt("return", r);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_temp_driver",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(Fe, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_temp_motor",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(Ne, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_bus_volt",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(De, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_bus_curr",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(We, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_multi_volt",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(Ge, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_error_code",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, ze);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, ze);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], a = Buffer.from(n.data.slice(0, 1)).readInt8(0), e.abrupt("return", [r, a, It[a]]);
                                case 9:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_pos_target",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(He, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_pos_target",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, He, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, He);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_pos_current",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(Xe, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_pos_limit_min",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function($e, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_pos_limit_min",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, $e, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, $e);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_pos_limit_max",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(Je, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_pos_limit_max",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, Je, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, Je);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_pos_limit_diff",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(Ye, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_pos_limit_diff",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, Ye, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, Ye);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_pos_pidp",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(Ke, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_pos_pidp",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, Ke, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, Ke);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_pos_smooth_cyc",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, Qe);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, Qe);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], e.abrupt("return", [r, n.data[0]]);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_pos_smooth_cyc",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, Qe, [parseInt(t)]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, Qe);
                                case 4:
                                    return r = e.sent, e.abrupt("return", r);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "pos_cal_zero",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, et, [et[0]]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, et);
                                case 4:
                                    return t = e.sent, e.abrupt("return", t);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_pos_adrc_param",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, Ze, [t]);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, Ze);
                                case 4:
                                    return r = e.sent, n = r[0], a = r[1], u = -1, 4 <= a.data.length && (u = Buffer.from(a.data.slice(0, 4)).readFloatBE(0)), e.abrupt("return", [n, u]);
                                case 10:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_pos_adrc_param",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r) {
                        var n, a;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (n = Buffer.allocUnsafe(4)).writeFloatBE(r, 0), e.next = 4, this.__send(jt, Ze, [t, n[0], n[1], n[2], n[3]]);
                                case 4:
                                    return e.next = 6, this.__pend(jt, Ze);
                                case 6:
                                    return a = e.sent, e.abrupt("return", a);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_vel_target",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(tt, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_vel_target",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, tt, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, tt);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_vel_current",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(rt, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_vel_limit_min",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(at, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_vel_limit_min",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, at, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, at);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_vel_limit_max",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(nt, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_vel_limit_max",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, nt, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, nt);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_vel_limit_diff",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(ut, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_vel_limit_diff",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, ut, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, ut);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_vel_pidp",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(st, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_vel_pidp",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, st, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, st);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_vel_pidi",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(ct, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_vel_pidi",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, ct, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, ct);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_vel_smooth_cyc",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, it);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, it);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], e.abrupt("return", [r, n.data[0]]);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_vel_smooth_cyc",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, it, [parseInt(t)]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, it);
                                case 4:
                                    return r = e.sent, e.abrupt("return", r);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_vel_adrc_param",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, ot, [t]);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, ot);
                                case 4:
                                    return r = e.sent, n = r[0], a = r[1], u = -1, 4 <= a.data.length && (u = Buffer.from(a.data.slice(0, 4)).readFloatBE(0)), e.abrupt("return", [n, u]);
                                case 10:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_vel_adrc_param",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r) {
                        var n, a;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (n = Buffer.allocUnsafe(4)).writeFloatBE(r, 0), e.next = 4, this.__send(jt, ot, [t, n[0], n[1], n[2], n[3]]);
                                case 4:
                                    return e.next = 6, this.__pend(jt, ot);
                                case 6:
                                    return a = e.sent, e.abrupt("return", a);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_tau_target",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(pt, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_tau_target",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, pt, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, pt);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_tau_current",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(ft, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_tau_limit_min",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(ht, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_tau_limit_min",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, ht, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, ht);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_tau_limit_max",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(lt, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_tau_limit_max",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, lt, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, lt);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_tau_limit_diff",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(_t, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_tau_limit_diff",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, _t, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, _t);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_tau_pidp",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(dt, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_tau_pidp",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, dt, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, dt);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_tau_pidi",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.get_template_function(vt, !0);
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_tau_pidi",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeFloatBE(t, 0), e.next = 4, this.__send(jt, vt, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, vt);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_iwdg_cyc",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, Re);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, Re);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], a = -1, 4 <= n.data.length && (a = Buffer.from(n.data.slice(0, 4)).readInt32BE(0)), e.abrupt("return", [r, a]);
                                case 10:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_iwdg_cyc",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (r = Buffer.allocUnsafe(4)).writeInt32BE(parseInt(t), 0), e.next = 4, this.__send(jt, Re, r);
                                case 4:
                                    return e.next = 6, this.__pend(jt, Re);
                                case 6:
                                    return n = e.sent, e.abrupt("return", n);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_tau_smooth_cyc",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, mt);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, mt);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], e.abrupt("return", [r, n.data[0]]);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_tau_smooth_cyc",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, mt, [parseInt(t)]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, mt);
                                case 4:
                                    return r = e.sent, e.abrupt("return", r);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_tau_adrc_param",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r, n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, xt, [t]);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, xt);
                                case 4:
                                    return r = e.sent, n = r[0], a = r[1], u = -1, 4 <= a.data.length && (u = Buffer.from(a.data.slice(0, 4)).readFloatBE(0)), e.abrupt("return", [n, u]);
                                case 10:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_tau_adrc_param",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r) {
                        var n, a;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return (n = Buffer.allocUnsafe(4)).writeFloatBE(r, 0), e.next = 4, this.__send(jt, xt, [t, n[0], n[1], n[2], n[3]]);
                                case 4:
                                    return e.next = 6, this.__pend(jt, xt);
                                case 6:
                                    return a = e.sent, e.abrupt("return", a);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_spvt_current",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r) {
                        var n, a, u, s, c, i, o;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return n = Buffer.from([t, r]), e.next = 3, this.__send(Lt, wt, n);
                                case 3:
                                    return e.next = 5, this.__pend(Lt, wt);
                                case 5:
                                    if (0 != (a = e.sent)[0]) {
                                        e.next = 15;
                                        break
                                    }
                                    return u = a[1], s = Buffer.from(u.data.slice(0, 1)).readInt8(0), c = Buffer.from(u.data.slice(1, 5)).readFloatBE(0), i = Buffer.from(u.data.slice(5, 9)).readFloatBE(0), o = Buffer.from(u.data.slice(9, 13)).readFloatBE(0), e.abrupt("return", [a[0], s, c, i, o]);
                                case 15:
                                    return e.abrupt("return", [a[0], -1, -1, -1, -1]);
                                case 16:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_cal_status",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a, u;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, yt);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, yt);
                                case 4:
                                    for (t = e.sent, r = t[1], n = [], a = Buffer.from(r.data.slice(0, 1)).readInt8(0), n.push(a), u = 0; 15 > u; u++) a = Buffer.from(r.data.slice(1 + 4 * u, 5 + 4 * u)).readFloatBE(0);
                                    return e.abrupt("return", [t[0], n]);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "cal_phase_seq",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return t = 160 | 15 & gt[0], e.next = 3, this.__send(jt, gt, [t]);
                                case 3:
                                    return e.next = 5, this.__pend(jt, gt);
                                case 5:
                                    return r = e.sent, e.abrupt("return", r);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "cal_linear_svpwm",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return t = 160 | 15 & bt[0], e.next = 3, this.__send(jt, bt, [t]);
                                case 3:
                                    return e.next = 5, this.__pend(jt, bt);
                                case 5:
                                    return r = e.sent, e.abrupt("return", r);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "cal_mech_zero",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.pos_cal_zero();
                                case 2:
                                    return e.abrupt("return", e.sent);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "cal_electrical_angle",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return t = 160 | 15 & Vt[0], e.next = 3, this.__send(jt, Vt, [t]);
                                case 3:
                                    return e.next = 5, this.__pend(jt, Vt);
                                case 5:
                                    return r = e.sent, e.abrupt("return", r);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "cal_multi",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return t = 160 | 15 & Mt[0], e.next = 3, this.__send(jt, Mt, [t]);
                                case 3:
                                    return e.next = 5, this.__pend(jt, Mt);
                                case 5:
                                    return r = e.sent, e.abrupt("return", r);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "cal_fusion",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, kt, [kt[0]]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, kt);
                                case 4:
                                    return t = e.sent, e.abrupt("return", t);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "get_debug_mode",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r, n, a;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(Lt, qt);
                                case 2:
                                    return e.next = 4, this.__pend(Lt, qt);
                                case 4:
                                    return t = e.sent, r = t[0], n = t[1], a = -1, 0 <= n.data.length && (a = n.data[0]), e.abrupt("return", [r, a]);
                                case 10:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_debug_mode",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.__send(jt, qt, [parseInt(t)]);
                                case 2:
                                    return e.next = 4, this.__pend(jt, qt);
                                case 4:
                                    return r = e.sent, e.abrupt("return", r);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "set_time_out",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return console.log(t), this._is_err = t, e.abrupt("return", 0);
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "into_boot",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return t = 160 | 15 & Et[0], e.next = 3, this.__send(jt, Et, [t]);
                                case 3:
                                    return e.next = 5, this.__pend(jt, Et);
                                case 5:
                                    return r = e.sent, e.abrupt("return", r);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "change_id",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.protocol.change_id(t);
                                case 2:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "change_baud",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.protocol.getPort().set_baud(t);
                                case 2:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "mult_into_boot",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t, r;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return t = 160 | 15 & At[0], e.next = 3, this.__send(jt, At, [t]);
                                case 3:
                                    return e.next = 5, this.__pend(jt, At);
                                case 5:
                                    return r = e.sent, e.abrupt("return", r);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "__update_send_pend",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r, n, a) {
                        var u, s, c, i, o = 4 < arguments.length && void 0 !== arguments[4] ? arguments[4] : 0;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    u = 0;
                                case 1:
                                    if (!(u < t)) {
                                        e.next = 14;
                                        break
                                    }
                                    return e.next = 4, this.__send(r, n, a, o);
                                case 4:
                                    return e.next = 6, this.__pend(r, n, Dt, !1);
                                case 6:
                                    if (c = e.sent, s = c[0], i = c[1], !(0 == s && 1 >= i.data.length)) {
                                        e.next = 11;
                                        break
                                    }
                                    return e.abrupt("return", s);
                                case 11:
                                    u += 1, e.next = 1;
                                    break;
                                case 14:
                                    return e.abrupt("return", s);
                                case 15:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "update_firmware",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r, n, a, u) {
                        var s, c, i, o, p, f, l, h, _, v, m, x, w;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return console.log("[ServoApi] file name: ", t), e.prev = 1, e.next = 4, Ct.openSync(t, "r");
                                case 4:
                                    return s = e.sent, e.next = 7, Ct.statSync(t);
                                case 7:
                                    return c = e.sent, i = Buffer.alloc(c.size), e.next = 11, Ct.readSync(s, i, 0, c.size);
                                case 11:
                                    return e.sent, o = i, console.log(o), p = c.size, console.log("[ServoApi] file len: ", p), u && u(p, 0, 1), i = Buffer.from([0]), (f = Buffer.allocUnsafe(4)).writeInt32BE(p, 0), l = [i, f], f = Buffer.concat(l), console.log(r, f), e.next = 25, this.__update_send_pend(5, jt, r, f);
                                case 25:
                                    if (0 == (h = e.sent)) {
                                        e.next = 30;
                                        break
                                    }
                                    return console.log("[ServoApi] Error: can't contact the motor, ret = ", h), u && u(p, 0, h), e.abrupt("return", h);
                                case 30:
                                    console.log("[ServoApi] Good: get the motor, start download"), _ = 0, v = 1, m = 0;
                                case 34:
                                    if (!(_ < p)) {
                                        e.next = 55;
                                        break
                                    }
                                    return x = o.slice(_, _ + 6), w = x.length, _ += 6, f = Buffer.concat([Buffer.from([v]), x]), e.next = 41, this.__update_send_pend(5, jt, n, f, w + 1);
                                case 41:
                                    if (0 != (h = e.sent)) {
                                        e.next = 47;
                                        break
                                    }
                                    255 <= (v += 1) && (v = 1), e.next = 50;
                                    break;
                                case 47:
                                    return console.log("[ServoApi] Error: Lost the motor 1，ret = ", h), u && u(p, m, h), e.abrupt("return", h);
                                case 50:
                                    0 == (m += w) % 600 && u && u(p, m, 1), e.next = 34;
                                    break;
                                case 55:
                                    return console.log("[ServoApi] current down_cnt: ", m), f = Buffer.from([0]), e.next = 59, this.__update_send_pend(10, jt, a, f);
                                case 59:
                                    if (0 == (h = e.sent)) {
                                        e.next = 64;
                                        break
                                    }
                                    return console.log("[ServoApi] Error: Lost the motor 2，ret = ", h), u && u(p, m, h), e.abrupt("return", h);
                                case 64:
                                    return console.log("[ServoApi] Good: downfile done, down_cnt = ", m), u && u(p, m, h), e.abrupt("return", h);
                                case 69:
                                    return e.prev = 69, e.t0 = e.catch(1), console.log(e.t0), console.log("[ServoApi] Error: update_firmware_motor except IOError"), u && u(0, 0, -1), e.abrupt("return", -99);
                                case 75:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this, [
                            [1, 69]
                        ])
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "update_firmware_motor",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r) {
                        var n, a, s, c;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.into_boot();
                                case 2:
                                    return n = e.sent, console.log(n), e.next = 6, u(1e3);
                                case 6:
                                    if (a = this.protocol.getPort(), "EtherNet" != (s = a.get_baud())) {
                                        e.next = 18;
                                        break
                                    }
                                    return e.next = 11, this.protocol.connect_device(921600);
                                case 11:
                                    if (-3 != (n = e.sent)[0]) {
                                        e.next = 16;
                                        break
                                    }
                                    return e.next = 15, this.protocol.connect_device(921600);
                                case 15:
                                    n = e.sent;
                                case 16:
                                    e.next = 29;
                                    break;
                                case 18:
                                    if (!a.get_etherNet_flag()) {
                                        e.next = 24;
                                        break
                                    }
                                    return e.next = 22, a.reconnect();
                                case 22:
                                    e.next = 29;
                                    break;
                                case 24:
                                    return e.next = 26, a.set_baud(921600);
                                case 26:
                                    c = e.sent, s = a.get_baud(), console.log(s, c);
                                case 29:
                                    return console.log("\n=======================================>"), console.log("[ServoApi] Ready to download firmware of motor"), e.next = 33, this.update_firmware(t, Rt, Tt, Pt, r);
                                case 33:
                                    return c = e.sent, a.set_baud(s), e.abrupt("return", c);
                                case 36:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "update_firmware_mult",
                value: function() {
                    var e = w()(d.a.mark((function e(t, r) {
                        var n;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, this.mult_into_boot();
                                case 2:
                                    return n = e.sent, console.log(n), e.next = 6, u(1e3);
                                case 6:
                                    return console.log("\n=======================================>"), console.log("[ServoApi] Ready to download firmware of mult"), e.next = 10, this.update_firmware(t, St, Bt, Ot, r);
                                case 10:
                                    return n = e.sent, e.abrupt("return", n);
                                case 12:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }]), e
        }(),
        Jt = r(24),
        $t = r.n(Jt),
        Yt = r(24),
        Kt = function() {
            function e(t) {
                var r = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : 921600;
                q()(this, e), this.port = new Yt(t, {
                    baudRate: r,
                    autoOpen: !1
                }), this.readString = "", this.instance = null
            }
            return A()(e, [{
                key: "connect",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return t = this, e.abrupt("return", new g.a((function(e) {
                                        t.port.open((function(r) {
                                            r ? t.is_err = 1 : (t.is_err = 0, t.run()), e(r)
                                        }))
                                    })));
                                case 2:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "close",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (t = this, 0 != this.is_err) {
                                        e.next = 5;
                                        break
                                    }
                                    return e.abrupt("return", new g.a((function(e) {
                                        t.port.close((function(t) {
                                            e(t)
                                        })), t.is_err = 1
                                    })));
                                case 5:
                                    return e.abrupt("return", 0);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "is_error",
                value: function() {
                    return this.is_err
                }
            }, {
                key: "run",
                value: function() {
                    var e = this;
                    console.log("run....."), this.port.on("readable", (function() {
                        var t = e.port.read();
                        e.readString += t
                    }))
                }
            }, {
                key: "write",
                value: function() {
                    var e = w()(d.a.mark((function e(t) {
                        var r = this;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (0 == this.is_err) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 4:
                                    if (0 != this.port.isOpen) {
                                        e.next = 8;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 8:
                                    return e.abrupt("return", new g.a((function(e) {
                                        r.port.write(t, (function(t) {
                                            e(t ? -1 : 0)
                                        }))
                                    })));
                                case 9:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "read",
                value: function() {
                    var e = w()(d.a.mark((function e() {
                        var t = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 0;
                        return d.a.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (0 == this.is_err) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", -1);
                                case 4:
                                    return e.next = 6, s(t);
                                case 6:
                                    return e.abrupt("return", this.readString);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e, this)
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }()
            }]), e
        }(),
        Qt = r(7),
        Zt = r.n(Qt),
        er = void 0,
        tr = r(87),
        rr = r(46),
        nr = r(88),
        ar = new V.a,
        ur = (process.env.HOME || process.env.USERPROFILE) + "/.adra/",
        sr = ur + "/device_connect.json",
        cr = "upgrade.umbratek.com",
        ir = !1;
    Date.prototype.Format = function(e) {
        var t = {
            "M+": this.getMonth() + 1,
            "d+": this.getDate(),
            "H+": this.getHours(),
            "m+": this.getMinutes(),
            "s+": this.getSeconds(),
            "q+": Math.floor((this.getMonth() + 3) / 3),
            S: this.getMilliseconds()
        };
        for (var r in /(y+)/.test(e) && (e = e.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length))), t) new RegExp("(" + r + ")").test(e) && (e = e.replace(RegExp.$1, 1 == RegExp.$1.length ? t[r] : ("00" + t[r]).substr(("" + t[r]).length)));
        return e
    }, b.ipcMain.on("get_device_connect_conf", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        r = "", e.prev = 1, r = Zt.a.readFileSync(sr, "utf8"), r = JSON.parse(r), e.next = 18;
                        break;
                    case 6:
                        if (e.prev = 6, e.t0 = e.catch(1), console.error("出错：", e.t0.message), r = {
                                socket_type: "USB",
                                bus_type: "RS485",
                                id: "1",
                                port: "COM5",
                                baud: "921600",
                                ip: ""
                            }, Zt.a.existsSync(ur));
                        else try {
                            Zt.a.mkdirSync(ur)
                        } catch (e) {
                            console.error("出错：", e.message)
                        }
                        e.prev = 11, Zt.a.writeFileSync(sr, m()(r)), e.next = 18;
                        break;
                    case 15:
                        return e.prev = 15, e.t1 = e.catch(11), e.abrupt("return", t.returnValue = c({
                            success: !1,
                            error: e.t1.message,
                            method: "get_device_connect_conf"
                        }));
                    case 18:
                        t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_device_connect_conf"
                        });
                    case 19:
                    case "end":
                        return e.stop()
                }
            }), e, er, [
                [1, 6],
                [11, 15]
            ])
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_device_connect_conf", function() {
        var e = w()(d.a.mark((function e(t, r) {
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        try {
                            Zt.a.writeFileSync(sr, m()(r)), t.returnValue = {
                                success: !0,
                                method: "set_device_connect_conf"
                            }
                        } catch (e) {
                            t.returnValue = c({
                                success: !1,
                                error: e.message,
                                method: "set_device_connect_conf"
                            })
                        }
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_port_lists", function() {
        var e = w()(d.a.mark((function e(t) {
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        $t.a.list().then((function(e) {
                            var r = rr.platform();
                            if (r.includes("linux") || r.includes("darwin")) {
                                var n = [];
                                e.forEach((function(e) {
                                    (e.path.includes("USB") || e.path.includes("usb") || e.path.includes("ACM")) && n.push(e)
                                })), t.returnValue = c({
                                    success: !0,
                                    data: n,
                                    method: "get_port_lists"
                                })
                            } else t.returnValue = c({
                                success: !0,
                                data: e,
                                method: "get_port_lists"
                            })
                        }), (function(e) {
                            t.returnValue = c({
                                success: !1,
                                error: e,
                                method: "get_port_lists"
                            })
                        }));
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("connect", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n, a;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (n = 0, "EtherNet" != r.socket_type) {
                            e.next = 73;
                            break
                        }
                        if ("UDP" != r.protocol_type) {
                            e.next = 33;
                            break
                        }
                        return "RS485" == r.bus_type && (zt = new H(r, 170, parseInt(r.id))), "CAN" == r.bus_type && (zt = new oe(r, 170, parseInt(r.id))), Gt = new Xt(zt), e.next = 8, Gt.connect();
                    case 8:
                        return n = e.sent, e.next = 11, zt.connect_device(parseInt(r.baud));
                    case 11:
                        return a = e.sent, e.next = 14, Gt.get_uuid();
                    case 14:
                        if (-3 == (a = e.sent)[0]) {
                            e.next = 17;
                            break
                        }
                        return e.abrupt("return", t.returnValue = c({
                            success: !0,
                            method: "connect"
                        }));
                    case 17:
                        return e.next = 19, Gt.close();
                    case 19:
                        return e.next = 21, i(2e3);
                    case 21:
                        return "RS485" == r.bus_type && (zt = new H(r, 170, parseInt(r.id))), "CAN" == r.bus_type && (zt = new oe(r, 170, parseInt(r.id))), Gt = new Xt(zt), e.next = 26, Gt.connect();
                    case 26:
                        return n = e.sent, e.next = 29, zt.connect_device(parseInt(r.baud));
                    case 29:
                        if (0 == (a = e.sent)[0]) {
                            e.next = 33;
                            break
                        }
                        return Gt.close(), e.abrupt("return", t.returnValue = c({
                            success: !1,
                            error: "can not connect the device",
                            method: "connect"
                        }));
                    case 33:
                        if ("TCP" != r.protocol_type) {
                            e.next = 73;
                            break
                        }
                        return "RS485" == r.bus_type && (zt = new H(r, 170, parseInt(r.id))), "CAN" == r.bus_type && (zt = new oe(r, 170, parseInt(r.id))), Gt = new Xt(zt), e.next = 39, Gt.connect();
                    case 39:
                        if (0 != (n = e.sent)) {
                            e.next = 46;
                            break
                        }
                        return e.next = 43, zt.connect_device(parseInt(r.baud));
                    case 43:
                        return a = e.sent, e.next = 46, Gt.close();
                    case 46:
                        return e.next = 48, i(100);
                    case 48:
                        return r.protocol_type = "UDP", "RS485" == r.bus_type && (zt = new H(r, 170, parseInt(r.id))), "CAN" == r.bus_type && (zt = new oe(r, 170, parseInt(r.id))), Gt = new Xt(zt), e.next = 54, Gt.connect();
                    case 54:
                        return n = e.sent, e.next = 57, zt.connect_device(parseInt(r.baud));
                    case 57:
                        return a = e.sent, console.log("刷一次udp", a[0]), e.next = 61, Gt.close();
                    case 61:
                        return e.next = 63, i(1e3);
                    case 63:
                        return r.protocol_type = "TCP", "RS485" == r.bus_type && (zt = new H(r, 170, parseInt(r.id))), "CAN" == r.bus_type && (zt = new oe(r, 170, parseInt(r.id))), Gt = new Xt(zt), e.next = 69, Gt.connect();
                    case 69:
                        return n = e.sent, e.next = 72, zt.connect_device(parseInt(r.baud));
                    case 72:
                        a = e.sent;
                    case 73:
                        if ("USB" != r.socket_type) {
                            e.next = 80;
                            break
                        }
                        return "RS485" == r.bus_type && (zt = new H(r, 170, parseInt(r.id))), "CAN" == r.bus_type && (zt = new oe(r, 170, parseInt(r.id))), Gt = new Xt(zt), e.next = 79, Gt.connect();
                    case 79:
                        n = e.sent;
                    case 80:
                        t.returnValue = c(n ? {
                            success: !1,
                            error: n.message,
                            method: "connect"
                        } : {
                            success: !0,
                            method: "connect"
                        });
                    case 81:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("checkConnect", function() {
        var e = w()(d.a.mark((function e(t) {
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        t.returnValue = c(Gt ? {
                            success: !0,
                            method: "checkConnect"
                        } : {
                            success: !1,
                            method: "checkConnect"
                        });
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }());
    var or = [],
        pr = [],
        fr = 10;
    b.ipcMain.on("startMonitorInMW", function() {
        var e = w()(d.a.mark((function e(t, r) {
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        Gt ? (p(global.monitorWindow, r), t.returnValue = "ok") : t.returnValue = "no";
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("startMonitor", function() {
        var e = w()(d.a.mark((function e(t, r) {
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        Gt ? (p(global.mainWindow, r), t.returnValue = "ok") : t.returnValue = "no";
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("clearMonitor", function() {
        var e = w()(d.a.mark((function e(t) {
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        Gt ? (f(), t.returnValue = "ok") : t.returnValue = "no";
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("disconnect", function() {
        var e = w()(d.a.mark((function e(t) {
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 5;
                            break
                        }
                        return e.next = 3, Gt.close();
                    case 3:
                        t.returnValue = e.sent, Gt = null;
                    case 5:
                        t.returnValue = c({
                            success: !0,
                            method: "disconnect"
                        }), f(), console.log("disconnect"), global.monitorWindow && (console.log(" monitorWindow.close()"), global.monitorWindow.close());
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_sw_version", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_sw_version();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_sw_version"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_sw_version"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_mutli_sw_version", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_multi_version();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_mutli_sw_version"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_mutli_sw_version"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_hw_version", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_hw_version();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_hw_version"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_hw_version"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_uuid", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_uuid();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_uuid"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_uuid"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_mult_battvolt", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_mult_battvolt();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_mult_battvolt"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_mult_battvolt"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_com_id", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_com_id(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_com_id"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_com_id"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_com_baud", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_com_baud(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_com_baud"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_com_baud"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("cal_phase_seq", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.cal_phase_seq();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "cal_phase_seq"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "cal_phase_seq"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("cal_linear_svpwm", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.cal_linear_svpwm();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "cal_linear_svpwm"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "cal_linear_svpwm"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("cal_electrical_angle", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.cal_electrical_angle();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "cal_electrical_angle"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "cal_electrical_angle"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("cal_multi", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.cal_multi();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "cal_multi"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "cal_multi"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_cal_status", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_cal_status();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_cal_status"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_cal_status"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_motion_mode", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_motion_mode();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_motion_mode"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_motion_mode"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_motion_mode", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_motion_mode(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_motion_mode"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_motion_mode"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_motion_enable", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_motion_enable();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_motion_enable"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_motion_enable"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_motion_enable", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 9;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_motion_enable(r);
                    case 5:
                        return n = e.sent, console.log(n), ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_motion_enable"
                        }));
                    case 9:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_motion_enable"
                        });
                    case 10:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_brake_enable", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_brake_enable();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_brake_enable"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_brake_enable"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_brake_enable", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_brake_enable(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_brake_enable"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_brake_enable"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_pos_pidp", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_pos_pidp();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_pos_pidp"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_pos_pidp"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_pos_current", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_pos_current();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_pos_current"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_pos_current"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_pos_target", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_pos_target();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_pos_target"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_pos_target"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_zero", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.cal_mech_zero();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "cal_mech_zero"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "cal_mech_zero"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_pos_target", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_pos_target(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_pos_target"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_pos_target"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_pos_pidp", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_pos_pidp(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_pos_pidp"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_pos_pidp"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_vel_pidp", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_vel_pidp();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_vel_pidp"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_vel_pidp"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_vel_pidi", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_vel_pidi();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_vel_pidi"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_vel_pidi"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_vel_current", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_vel_current();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_vel_current"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_vel_current"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_vel_target", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_vel_target();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_vel_target"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_vel_target"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_vel_target", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_vel_target(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_vel_target"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_vel_target"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_vel_pidp", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_vel_pidp(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_vel_pidp"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_vel_pidp"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_vel_pidi", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_vel_pidi(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_vel_pidi"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_vel_pidi"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_tau_pidp", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_tau_pidp();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_tau_pidp"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_tau_pidp"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_tau_pidi", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_tau_pidi();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_tau_pidi"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_tau_pidi"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_tau_current", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_tau_current();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_tau_current"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_tau_current"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_tau_target", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_tau_target();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_tau_target"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_tau_target"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_tau_target", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_tau_target(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_tau_target"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_tau_target"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_tau_pidp", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_tau_pidp(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_tau_pidp"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_tau_pidp"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_tau_pidi", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_tau_pidi(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_tau_pidi"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_tau_pidi"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_spvt_current", function() {
        var e = w()(d.a.mark((function e(t, r, n) {
            var a;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_spvt_current(r, n);
                    case 5:
                        return a = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: a,
                            method: "get_spvt_current"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_spvt_current"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("save_flash", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.save_flash();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "save_flash"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "save_flash"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_brake_enable", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_brake_enable();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_brake_enable"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_brake_enable"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_brake_enable", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_brake_enable(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_brake_enable"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_brake_enable"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_brake_pwm", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_brake_pwm();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_brake_pwm"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_brake_pwm"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_brake_pwm", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_brake_pwm(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_brake_pwm"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_brake_pwm"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_pos_adrc_param", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_pos_adrc_param(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "get_pos_adrc_param"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_pos_adrc_param"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_pos_adrc_param", function() {
        var e = w()(d.a.mark((function e(t, r, n) {
            var a;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_pos_adrc_param(r, n);
                    case 5:
                        return a = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: a,
                            method: "set_pos_adrc_param"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_pos_adrc_param"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_vel_adrc_param", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_vel_adrc_param(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "get_vel_adrc_param"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_vel_adrc_param"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_vel_adrc_param", function() {
        var e = w()(d.a.mark((function e(t, r, n) {
            var a;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_vel_adrc_param(r, n);
                    case 5:
                        return a = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: a,
                            method: "set_vel_adrc_param"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_vel_adrc_param"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_tau_adrc_param", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_tau_adrc_param(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "get_tau_adrc_param"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_tau_adrc_param"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_tau_adrc_param", function() {
        var e = w()(d.a.mark((function e(t, r, n) {
            var a;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_tau_adrc_param(r, n);
                    case 5:
                        return a = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: a,
                            method: "set_tau_adrc_param"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_tau_adrc_param"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("update_firmware_motor", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 9;
                            break
                        }
                        if ("" != r) {
                            e.next = 5;
                            break
                        }
                        return e.abrupt("return", t.reply("firmwareUpload", {
                            success: !1,
                            error: "have not file",
                            method: "update_firmware_motor"
                        }));
                    case 5:
                        return n = function(e, r, n) {
                            console.log(e, r, n), t.reply("firmwareUpload", {
                                success: !0,
                                type: "motor",
                                file_len: e,
                                current_down_cnt: r,
                                ret: n
                            })
                        }, e.next = 8, Gt.update_firmware_motor(r, n);
                    case 8:
                        return e.abrupt("return", e.sent);
                    case 9:
                        t.reply("firmwareUpload", {
                            success: !1,
                            error: "have not connect device",
                            method: "update_firmware_motor"
                        });
                    case 10:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("update_firmware_mult", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 9;
                            break
                        }
                        if ("" != r) {
                            e.next = 5;
                            break
                        }
                        return e.abrupt("return", t.reply("firmwareUpload", {
                            success: !1,
                            error: "have not file",
                            method: "update_firmware_mult"
                        }));
                    case 5:
                        return n = function(e, r, n) {
                            console.log(e, r, n), t.reply("firmwareUpload", {
                                success: !0,
                                type: "mult",
                                file_len: e,
                                current_down_cnt: r,
                                ret: n
                            })
                        }, e.next = 8, Gt.update_firmware_mult(r, n);
                    case 8:
                        return e.abrupt("return", e.sent);
                    case 9:
                        t.reply("firmwareUpload", {
                            success: !1,
                            error: "have not connect device",
                            method: "update_firmware_mult"
                        });
                    case 10:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_error_code", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_error_code();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_error_code"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_error_code"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_state", function() {
        var e = w()(d.a.mark((function e(t) {
            var r, n, a, u, s;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 20;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_temp_driver();
                    case 5:
                        return r = e.sent, e.next = 8, Gt.get_temp_motor();
                    case 8:
                        return n = e.sent, e.next = 11, Gt.get_bus_volt();
                    case 11:
                        return a = e.sent, e.next = 14, Gt.get_bus_curr();
                    case 14:
                        return u = e.sent, e.next = 17, Gt.get_multi_volt();
                    case 17:
                        return s = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            chipTem: r,
                            motorTem: n,
                            volt: a,
                            current: u,
                            multiVolt: s,
                            method: "get_state"
                        }));
                    case 20:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_state"
                        });
                    case 21:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_state_flxiv", function() {
        var e = w()(d.a.mark((function e(t) {
            var r, n, a, u;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 17;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_temp_driver();
                    case 5:
                        return r = e.sent, e.next = 8, Gt.get_temp_motor();
                    case 8:
                        return n = e.sent, e.next = 11, Gt.get_bus_volt();
                    case 11:
                        return a = e.sent, e.next = 14, Gt.get_bus_curr();
                    case 14:
                        return u = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: [0],
                            chipTem: r,
                            motorTem: n,
                            volt: a,
                            current: u,
                            method: "get_state_flxiv"
                        }));
                    case 17:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_state_flxiv"
                        });
                    case 18:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_pos_limit_min", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_pos_limit_min();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_pos_limit_min"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_pos_limit_min"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_pos_limit_min", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_pos_limit_min(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_pos_limit_min"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_pos_limit_min"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_pos_limit_max", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_pos_limit_max();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_pos_limit_max"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_pos_limit_max"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_pos_limit_max", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_pos_limit_max(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_pos_limit_max"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_pos_limit_max"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_pos_limit_diff", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_pos_limit_diff();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_pos_limit_diff"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_pos_limit_diff"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_pos_limit_diff", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_pos_limit_diff(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_pos_diff_max"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_pos_diff_max"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_pos_smooth_cyc", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_pos_smooth_cyc();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_pos_smooth_cyc"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_pos_smooth_cyc"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_pos_smooth_cyc", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_pos_smooth_cyc(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_pos_smooth_cyc"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_pos_smooth_cyc"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_vel_smooth_cyc", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_vel_smooth_cyc();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_vel_smooth_cyc"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_vel_smooth_cyc"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_vel_smooth_cyc", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_vel_smooth_cyc(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_vel_smooth_cyc"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_vel_smooth_cyc"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_iwdg_cyc", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_iwdg_cyc();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_iwdg_cyc",
                            no_check_ret: !0
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_iwdg_cyc"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_iwdg_cyc", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_iwdg_cyc(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_iwdg_cyc"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_iwdg_cyc"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_tau_smooth_cyc", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_tau_smooth_cyc();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_tau_smooth_cyc"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_tau_smooth_cyc"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_tau_smooth_cyc", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_tau_smooth_cyc(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_tau_smooth_cyc"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_tau_smooth_cyc"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_vel_limit_min", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_vel_limit_min();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_vel_limit_min"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_vel_limit_min"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_vel_limit_min", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_vel_limit_min(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_vel_limit_min"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_vel_limit_min"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_vel_limit_max", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_vel_limit_max();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_vel_limit_max"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_vel_limit_max"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_vel_limit_max", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_vel_limit_max(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_vel_limit_max"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_vel_limit_max"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_vel_limit_diff", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_vel_limit_diff();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_vel_limit_diff"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_vel_limit_diff"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_vel_limit_diff", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_vel_limit_diff(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_vel_limit_diff"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_vel_limit_diff"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_tau_limit_min", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_tau_limit_min();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_tau_limit_min"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_tau_limit_min"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_tau_limit_min", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_tau_limit_min(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_tau_limit_min"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_tau_limit_min"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_tau_limit_max", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_tau_limit_max();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_tau_limit_max"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_tau_limit_max"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_tau_limit_max", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_tau_limit_max(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_tau_limit_max"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_tau_limit_max"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_tau_limit_diff", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_tau_limit_diff();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_tau_limit_diff"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_tau_limit_diff"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_tau_limit_diff", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_tau_limit_diff(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_tau_limit_diff"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_tau_limit_diff"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_temp_limit", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_temp_limit();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_temp_limit"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_temp_limit"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_temp_limit", function() {
        var e = w()(d.a.mark((function e(t, r, n) {
            var a;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_temp_limit(r, n);
                    case 5:
                        return a = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: a,
                            method: "set_temp_limit"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_temp_limit"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_volt_limit", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_volt_limit();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_volt_limit"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_volt_limit"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_volt_limit", function() {
        var e = w()(d.a.mark((function e(t, r, n) {
            var a;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_volt_limit(r, n);
                    case 5:
                        return a = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: a,
                            method: "set_volt_limit"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_volt_limit"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_curr_limit", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_curr_limit();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_curr_limit"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_curr_limit"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_curr_limit", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_curr_limit(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_curr_limit"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_curr_limit"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("testcode", function() {
        var e = w()(d.a.mark((function e() {
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!zt) {
                            e.next = 5;
                            break
                        }
                        return e.next = 3, zt.getPort().write(Buffer.from([170, 4, 6, 252, 0, 0, 0, 18, 92, 243, 1]));
                    case 3:
                        console.log("testcode1"), setTimeout((function() {
                            console.log("testcode2"), zt.getPort().write(Buffer.from([170, 4, 8, 253, 1, 0, 8, 0, 32, 253, 31, 60, 101]))
                        }), 1e3);
                    case 5:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_elec_ratio", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_elec_ratio();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_elec_ratio"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_elec_ratio"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_elec_ratio", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_elec_ratio(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_elec_ratio"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_elec_ratio"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("get_mech_ratio", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.get_mech_ratio();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "get_mech_ratio"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "get_mech_ratio"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_mech_ratio", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_mech_ratio(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_mech_ratio"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_mech_ratio"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("erase_parm", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.erase_parm();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "erase_parm"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "erase_parm"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("saved_parm", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.saved_parm();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "saved_parm"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "saved_parm"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("set_time_out", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.set_time_out(r);
                    case 5:
                        return n = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: n,
                            method: "set_time_out"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "set_time_out"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("reset_err", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.reset_err();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "reset_err"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "reset_err"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("restart_driver", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 8;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        return e.next = 5, Gt.restart_driver();
                    case 5:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "restart_driver"
                        }));
                    case 8:
                        t.returnValue = c({
                            success: !1,
                            error: "have not connect device",
                            method: "restart_driver"
                        });
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }());
    var lr = !1;
    b.ipcMain.on("scan_id_baud", function() {
        var e = w()(d.a.mark((function e(t, r, n) {
            var a;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!Gt) {
                            e.next = 18;
                            break
                        }
                        return e.next = 3, ar.acquireAsync();
                    case 3:
                        if (!lr) {
                            e.next = 15;
                            break
                        }
                        return e.next = 6, Gt.change_id(r);
                    case 6:
                        return e.next = 8, Gt.change_baud(n);
                    case 8:
                        return e.next = 10, Gt.get_motion_mode(5);
                    case 10:
                        return a = e.sent, e.next = 13, Gt.get_motion_mode(5);
                    case 13:
                        a = e.sent, t.reply("scan_id_baud", {
                            success: !0,
                            data: a,
                            id: r,
                            baud: n
                        });
                    case 15:
                        ar.release(), e.next = 19;
                        break;
                    case 18:
                        t.reply("scan_id_baud", {
                            success: !1,
                            data: a,
                            id: r,
                            baud: n
                        });
                    case 19:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("start_scan", function() {
        var e = w()(d.a.mark((function e() {
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        lr = !0;
                    case 1:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("stop_scan", function() {
        var e = w()(d.a.mark((function e() {
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        lr = !1, console.log("stop_scan");
                    case 2:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }());
    var hr = "";
    b.ipcMain.on("download_fireware", function() {
        var e = w()(d.a.mark((function e(t, r, n) {
            var a, u, s, c;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        a = {
                            hw_version: n,
                            sw_version: r
                        }, u = m()({
                            params: a
                        }), s = {
                            hostname: cr,
                            port: 8069,
                            path: "/v1/get_servo_upgrade",
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                "Content-Length": u.length
                            }
                        }, hr = "start get url", t.reply("firmwareDownload", {
                            firewareDownloadStatus: hr
                        }), (c = tr.request(s, (function(e) {
                            200 == e.statusCode ? console.log("statusCode: " + e.statusCode) : hr = e.statusCode;
                            var r = "";
                            e.on("data", (function(e) {
                                r += e
                            })), e.on("end", (function() {
                                var e = JSON.parse(r);
                                console.log(e), e.result.url ? (hr = "start download...", t.reply("firmwareDownload", {
                                    firewareDownloadStatus: hr
                                }), l(t, e.result.url, e.result.md5)) : (hr = "current version have not upgrade fireware", t.reply("firmwareDownload", {
                                    firewareDownloadStatus: hr
                                }))
                            }))
                        }))).on("error", (function(e) {
                            console.error(e), hr = e, t.reply("firmwareDownload", {
                                firewareDownloadStatus: hr
                            })
                        })), c.write(u), c.end();
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("download_mutli_fireware", function() {
        var e = w()(d.a.mark((function e(t, r) {
            var n, a, u, s;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        console.log("download_mutli_fireware"), n = {
                            sw_version: r
                        }, a = m()({
                            params: n
                        }), u = {
                            hostname: cr,
                            port: 8069,
                            path: "/v1/get_servo_mutli_upgrade",
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                "Content-Length": a.length
                            }
                        }, t.reply("mutliDownload", {
                            mutliDownloadStatus: "start download..."
                        }), (s = tr.request(u, (function(e) {
                            200 == e.statusCode && console.log("statusCode: " + e.statusCode);
                            var r = "";
                            e.on("data", (function(e) {
                                r += e
                            })), e.on("end", (function() {
                                var e = JSON.parse(r);
                                console.log(e), e.result.url ? (t.reply("mutliDownload", {
                                    mutliDownloadStatus: "start download..."
                                }), h(t, e.result.url, e.result.md5)) : t.reply("mutliDownload", {
                                    mutliDownloadStatus: "current version have not upgrade fireware"
                                })
                            }))
                        }))).on("error", (function(e) {
                            console.error(e), t.reply("mutliDownload", {
                                mutliDownloadStatus: e
                            })
                        })), s.write(a), s.end();
                    case 9:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }());
    var _r = void 0,
        dr = "file://" + __dirname + "/index.html#monitor";
    b.ipcMain.on("openMonitorWindow", function() {
        var e = w()(d.a.mark((function e(t) {
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        console.log("openMonitorWindow "), null == _r && (_r = new b.BrowserWindow({
                            height: 700,
                            useContentSize: !0,
                            width: 800,
                            parent: global.mainWindow,
                            frame: !1,
                            webPreferences: {
                                nodeIntegration: !0
                            }
                        }), global.monitorWindow = _r, console.log(dr), _r.loadURL(dr), p(_r, 200), _r.on("closed", (function() {
                            console.log("monitorWindow close !!!!"), p(global.mainWindow), _r = null
                        }))), t.returnValue = "ok";
                    case 3:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("sendEtherNetCom", function() {
        var e = w()(d.a.mark((function e(t, r, n) {
            var a, u, s;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        return console.log(r), a = new Kt(r), e.next = 4, a.connect();
                    case 4:
                        return u = e.sent, console.log(u), e.next = 8, a.write(n);
                    case 8:
                        if (u = e.sent, s = "", !n.includes("SAVE")) {
                            e.next = 16;
                            break
                        }
                        return e.next = 13, a.read(2e3);
                    case 13:
                        s = e.sent, e.next = 19;
                        break;
                    case 16:
                        return e.next = 18, a.read(500);
                    case 18:
                        s = e.sent;
                    case 19:
                        return a.close(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            ret: s,
                            method: "sendEtherNetCom"
                        }));
                    case 21:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }()), b.ipcMain.on("into_usb_pm", function() {
        var e = w()(d.a.mark((function e(t) {
            var r;
            return d.a.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (console.log("into_usb_pm "), !Gt) {
                            e.next = 9;
                            break
                        }
                        return e.next = 4, ar.acquireAsync();
                    case 4:
                        return e.next = 6, Gt.protocol.port.into_usb_pm();
                    case 6:
                        return r = e.sent, ar.release(), e.abrupt("return", t.returnValue = c({
                            success: !0,
                            data: r,
                            method: "set_curr_limit"
                        }));
                    case 9:
                        t.returnValue = "ok";
                    case 10:
                    case "end":
                        return e.stop()
                }
            }), e, er)
        })));
        return function() {
            return e.apply(this, arguments)
        }
    }())
}]);