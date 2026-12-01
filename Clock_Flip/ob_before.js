


    (function () {
      var Y = {
        gray: "#f9f8f7",
        brown: "#f5ede9",
        orange: "#fbebde",
        yellow: "#f9f3dc",
        green: "#e8f1ec",
        blue: "#e5f2fc",
        purple: "#f3ebf9",
        pink: "#fae9f1",
        red: "#fce9e7",
        white: "#ffffff"
      }
        , ee = {
          gray: "#383836",
          brown: "#45362d",
          orange: "#53361f",
          yellow: "#504425",
          green: "#263d30",
          blue: "#233850",
          purple: "#3c2d47",
          pink: "#4e2b3c",
          red: "#502c29",
          white: "#ffffff"
        }
        , W = .26
        , R = {
          gray: "#7d7a75",
          brown: "#9f765a",
          orange: "#d27b2d",
          yellow: "#cb9434",
          green: "#50946e",
          blue: "#387dc9",
          purple: "#9a6bb4",
          pink: "#c14c8a",
          red: "#cf5148"
        }
        , i = new URLSearchParams(location.search)
        , h = i.get("theme") || "light";
      h === "dark" && document.documentElement.setAttribute("data-theme", "dark");
      var g = h === "dark" ? ee : Y, b = i.get("color") || "blue", K = b.toLowerCase(), l;
      g[K] ? l = g[K] : /^#?[0-9a-fA-F]{6}$/.test(b) ? l = b.charAt(0) === "#" ? b : "#" + b : l = g.blue;
      var X = (i.get("seconds") || "true") !== "false"
        , H = i.get("format") === "12" ? 12 : 24
        , G = (i.get("date") || "false") !== "false"
        , te = i.get("datefmt") === "shortuk" ? "shortuk" : "short"
        , J = (i.get("dow") || "false") !== "false"
        , $ = i.get("corners") === "square"
        , w = i.get("style") === "panel"
        , u = (i.get("ink") || "auto").toLowerCase()
        , j = {
          rounded: "'Comfortaa', system-ui, sans-serif",
          sans: "'Inter', system-ui, sans-serif",
          serif: "'Source Serif 4', Georgia, serif",
          mono: "'IBM Plex Mono', ui-monospace, monospace",
          block: "'Archivo Black', system-ui, sans-serif"
        }
        , U = {
          rounded: ".216em",
          sans: ".216em",
          serif: ".216em",
          mono: ".207em",
          block: ".198em"
        };
      function re(e) {
        var t = e.replace("#", "");
        return (.299 * parseInt(t.slice(0, 2), 16) + .587 * parseInt(t.slice(2, 4), 16) + .114 * parseInt(t.slice(4, 6), 16)) / 255
      }
      function ae(e) {
        var t = e.replace("#", "")
          , r = parseInt(t.slice(0, 2), 16) / 255
          , a = parseInt(t.slice(2, 4), 16) / 255
          , o = parseInt(t.slice(4, 6), 16) / 255
          , n = Math.max(r, a, o)
          , s = Math.min(r, a, o)
          , I = (n + s) / 2
          , c = n - s
          , y = 0
          , L = 0;
        return c > 1e-4 && (y = I > .5 ? c / (2 - n - s) : c / (n + s),
          n === r ? L = (a - o) / c + (a < o ? 6 : 0) : n === a ? L = (o - r) / c + 2 : L = (r - a) / c + 4,
          L *= 60),
        {
          h: L,
          s: y,
          l: I
        }
      }
      function Z(e) {
        var t = ae(e)
          , r = t.l <= .5
          , a = r ? Math.max(.11, (t.l - .06) * .9) : Math.min(.97, (t.l - .12) * 1.1)
          , o = Math.min(.72, t.s * 1.1);
        return "hsl(" + t.h.toFixed(1) + "," + (o * 100).toFixed(1) + "%," + (Math.max(0, Math.min(1, a)) * 100).toFixed(1) + "%)"
      }
      var p = (i.get("outer") || "auto").trim(), A = p.toLowerCase(), m;
      !p || A === "auto" ? m = Z(l) : g[A] ? m = g[A] : /^#?[0-9a-fA-F]{6}$/.test(p) ? m = p.charAt(0) === "#" ? p : "#" + p : m = Z(l);
      var P = re(l) > .62, v;
      u === "dark" ? v = P ? "#3a3830" : "#000000" : u === "white" ? v = "#ffffff" : R[u] ? v = R[u] : /^#?[0-9a-f]{6}$/.test(u) ? v = u.charAt(0) === "#" ? u : "#" + u : v = P ? "#3a3830" : "#ffffff";
      var f = document.documentElement.style
        , Q = {
          rounded: ".65em",
          sans: ".673em",
          serif: ".566em",
          mono: ".597em",
          block: ".664em"
        }
        , M = i.get("font") || "rounded";
      f.setProperty("--font", j[M] || j.rounded),
        f.setProperty("--digit-w", Q[M] || Q.rounded);
      var V = {
        rounded: ".094em",
        sans: ".109em",
        serif: "0em",
        mono: "0em",
        block: "0em"
      };
      f.setProperty("--one-gap", V[M] || V.rounded),
        f.setProperty("--corner-size", U[M] || U.rounded),
        f.setProperty("--card", l),
        f.setProperty("--ink", v),
        f.setProperty("--cr", w ? "12px" : $ ? "0" : ".1em"),
        f.setProperty("--pr", $ ? "0" : "14px"),
        f.setProperty("--pad", W + "em"),
        f.setProperty("--outer", m),
        w && document.getElementById("panel").classList.add("on"),
        f.setProperty("--seam", P ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.14)");
      var ne = l.toLowerCase() === "#ffffff"
        , oe = m.toLowerCase() === "#ffffff"
        , se = l.toLowerCase() === m.toLowerCase()
        , ie = w ? se : ne && h !== "dark";
      f.setProperty("--card-border", ie ? P ? "rgba(0,0,0,.09)" : "rgba(255,255,255,.18)" : "transparent"),
        f.setProperty("--panel-border", w && h !== "dark" && oe ? "rgba(0,0,0,.09)" : "transparent"),
        h === "dark" && (document.documentElement.style.background = "#191919",
          document.body.style.background = "#191919");
      var _ = document.getElementById("clock")
        , fe = document.querySelector(".wrap")
        , le = .0275
        , de = .0553;
      function ce() {
        var e = document.getElementById("gear-menu");
        if (e) {
          var t = document.getElementById("panel");
          if (t) {
            var r = t.getBoundingClientRect()
              , a = r.width
              , o = r.height;
            !a || !o || (e.style.fontSize = Math.min(le * a, de * o) + "px")
          }
        }
      }
      function E() {
        var e = Math.max(30, window.innerWidth)
          , t = Math.max(30, window.innerHeight)
          , r = X ? 3 : 2
          , a = w ? W * 2 : 0
          , o = r * 1.69 + (r - 1) * .16 + a
          , n = 1.76 + a
          , s = Math.min(e / o, t / n) * .995;
        fe.style.fontSize = s + "px",
          ce()
      }
      function x() {
        var e = document.createElement("div");
        return e.className = "card",
          e.dataset.val = "",
          e.innerHTML = '<div class="half top"><span class="num">00</span></div><div class="half bottom"><span class="num">00</span></div><div class="half fold-top"><span class="num">00</span></div><div class="half fold-bottom"><span class="num">00</span></div>',
          e
      }
      var N = x()
        , B = x();
      _.appendChild(N),
        _.appendChild(B);
      var k = null;
      X && (k = x(),
        _.appendChild(k));
      var ue = k || B
        , T = null;
      H === 12 && (T = document.createElement("div"),
        T.className = "ampm",
        ue.appendChild(T));
      var C = null;
      (J || G) && (C = document.createElement("div"),
        C.className = "corner",
        N.appendChild(C)),
        (function () {
          var e = document.getElementById("btn-gear")
            , t = document.getElementById("gear-menu")
            , r = document.getElementById("panel");
          if (!(!e || !t || !r)) {
            if (i.get("gear") === "off") {
              t.remove();
              return
            }
            r.appendChild(t),
              location.search && (e.href = e.href.split("?")[0] + location.search);
            var a = null
              , o = function (n) {
                if (n.pointerType !== "mouse" && !(n.target && n.target.closest && n.target.closest(".gearbtn"))) {
                  if (a && clearTimeout(a),
                    r.classList.contains("peek")) {
                    r.classList.remove("peek");
                    return
                  }
                  r.classList.add("peek"),
                    a = setTimeout(function () {
                      r.classList.remove("peek")
                    }, 2820)
                }
              };
            window.PointerEvent ? r.addEventListener("pointerdown", o, {
              passive: !0
            }) : r.addEventListener("touchstart", o, {
              passive: !0
            })
          }
        }
        )();
      function d(e, t) {
        e.textContent = "";
        for (var r = 0; r < t.length; r++) {
          var a = document.createElement("span")
            , o = t.charAt(r);
          a.className = "d" + (r > 0 && t.charAt(r - 1) === "1" ? " after-one" : ""),
            a.textContent = o,
            e.appendChild(a)
        }
      }
      function q(e, t, r) {
        if (!(e.dataset.val === t && !r)) {
          e._flipT1 && (clearTimeout(e._flipT1),
            e._flipT1 = 0),
            e._flipT2 && (clearTimeout(e._flipT2),
              e._flipT2 = 0);
          var a = e.querySelector(".top .num")
            , o = e.querySelector(".bottom .num")
            , n = e.querySelector(".fold-top")
            , s = e.querySelector(".fold-bottom")
            , I = n.querySelector(".num")
            , c = s.querySelector(".num")
            , y = e.dataset.val;
          if (e.dataset.val = t,
            r || y === "") {
            d(a, t),
              d(o, t),
              d(I, t),
              d(c, t),
              n.style.transition = "none",
              n.style.transform = "rotateX(0deg)",
              n.style.opacity = "0",
              s.style.transition = "none",
              s.style.transform = "rotateX(90deg)",
              s.style.opacity = "0";
            return
          }
          d(a, t),
            d(o, y),
            d(I, y),
            d(c, t),
            n.style.transition = "none",
            n.style.transform = "rotateX(0deg)",
            n.style.opacity = "1",
            s.style.transition = "none",
            s.style.transform = "rotateX(90deg)",
            s.style.opacity = "1",
            requestAnimationFrame(function () {
              requestAnimationFrame(function () {
                n.style.transition = "transform .3s cubic-bezier(.4,0,.6,1)",
                  n.style.transform = "rotateX(-90deg)"
              })
            }),
            e._flipT1 = setTimeout(function () {
              e._flipT1 = 0,
                s.style.transition = "transform .3s cubic-bezier(.4,.4,.2,1)",
                s.style.transform = "rotateX(0deg)"
            }, 300),
            e._flipT2 = setTimeout(function () {
              e._flipT2 = 0,
                d(o, t),
                n.style.opacity = "0",
                s.style.opacity = "0"
            }, 610)
        }
      }
      var me = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        , pe = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      function ve(e) {
        var t = "";
        try {
          var r = e.getDate()
            , a = me[e.getMonth()];
          t = te === "shortuk" ? r + " " + a : a + " " + r
        } catch {
          t = ""
        }
        return t.toUpperCase()
      }
      var S = !0
        , D = 0;
      function F() {
        var e = Date.now()
          , t = e - D > 2e3;
        D = e;
        var r = new Date
          , a = r.getHours()
          , o = "";
        if (H === 12 && (o = a >= 12 ? "PM" : "AM",
          a = a % 12,
          a === 0 && (a = 12)),
          q(N, O(a), S || t),
          q(B, O(r.getMinutes()), S || t),
          k && q(k, O(r.getSeconds()), S || t),
          T && (T.textContent = o),
          C) {
          var n = [];
          J && n.push(pe[r.getDay()]),
            G && n.push(ve(r)),
            C.textContent = n.join(", ")
        }
        S = !1
      }
      function O(e) {
        return (e < 10 ? "0" : "") + e
      }
      E(),
        window.addEventListener("resize", E, {
          passive: !0
        }),
        setTimeout(E, 300),
        setTimeout(E, 1200),
        document.fonts && document.fonts.ready && document.fonts.ready.then(E),
        F(),
        setInterval(F, 250);
      function z() {
        document.hidden || (D = 0,
          F())
      }
      document.addEventListener("visibilitychange", z),
        window.addEventListener("pageshow", z),
        window.IntersectionObserver && new IntersectionObserver(function (e) {
          for (var t = 0; t < e.length; t++)
            if (e[t].isIntersecting) {
              z();
              return
            }
        }
        ).observe(document.body)
    }
    )();