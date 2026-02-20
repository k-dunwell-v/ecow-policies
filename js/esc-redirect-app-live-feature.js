(() => {
    var e = {
            8015: e => {
                var o = "https://easy-redirects.shopcircle.co";
                o = "https://easy-redirects.shopcircle.co", e.exports = {
                    api_base_url: o
                }
            }
        },
        o = {};

    function t(r) {
        var a = o[r];
        if (void 0 !== a) return a.exports;
        var i = o[r] = {
            exports: {}
        };
        return e[r](i, i.exports, t), i.exports
    }
    t.n = e => {
        var o = e && e.__esModule ? () => e.default : () => e;
        return t.d(o, {
            a: o
        }), o
    }, t.d = (e, o) => {
        for (var r in o) t.o(o, r) && !t.o(e, r) && Object.defineProperty(e, r, {
            enumerable: !0,
            get: o[r]
        })
    }, t.o = (e, o) => Object.prototype.hasOwnProperty.call(e, o), (() => {
        "use strict";
        var e = t(8015),
            o = window.location.hash;
        if (console.log(o), -1 !== o.indexOf("#erid")) {
            "pushState" in history ? history.pushState("", document.title, window.location.pathname + window.location.search) : window.location.hash = "";
            var r = new XMLHttpRequest;
            r.open("GET", e.api_base_url + "/api/redirect-hit?shop=" + Shopify.shop + "&id=" + o.replace("#erid", "")), r.send()
        } else {
            var a = function() {
                    var o = new XMLHttpRequest;
                    o.open("GET", e.api_base_url + "/api/redirect-hit?shop=" + Shopify.shop + "&path=" + window.location.pathname), o.onload = function() {
                        var e = JSON.parse(o.responseText);
                        e.target && window.location.replace(e.target)
                    }, o.send()
                },
                i = window.location.hostname;
            if (i) {
                var n = new XMLHttpRequest;
                n.open("GET", e.api_base_url + "/api/subdomain-redirect-hit?shop=" + Shopify.shop + "&subdomain=" + i), n.onload = function() {
                    var e = {};
                    try {
                        e = JSON.parse(n.responseText)
                    } catch (e) {}
                    e.target ? window.location.replace(e.target) : a()
                }, n.onerror = function() {
                    a()
                }, n.send()
            } else a()
        }
    })()
})();