/* Merqa · interacciones del sitio. Sin dependencias. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ===================== CONFIGURACIÓN =====================
     Edita solo este bloque. Todo lo demás funciona solo.        */
  var CONFIG = {
    // Formulario de prueba: respuestas al Google Form de Merqa
    form: {
      url: "https://docs.google.com/forms/d/e/1FAIpQLSe54dasSIUsW1TncFMUqt_K_TMhZMb2wR7hNdrP_8Uq7qyb0A/formResponse",
      nombre: "entry.578275664", celular: "entry.887364492", boletas: "entry.1605190802"
    },
    // Redes: pega el enlace real de cada perfil. Las vacías no se muestran.
    redes: { instagram: "https://www.instagram.com/merqa.pe/", facebook: "https://www.facebook.com/profile.php?id=61597232501883", tiktok: "https://www.tiktok.com/@merqa.pe", linkedin: "https://www.linkedin.com/company/merqa-pe/", youtube: "", whatsapp: "" },
    // Medición: pega tu ID de Google Analytics 4 (ej. "G-XXXXXXX"). Vacío = no se mide nada.
    ga4: "",
    // Pruebas A/B: variantes de textos. La primera es la de control.
    ab: {
      "hero-title": ["Todo tu negocio. Más simple. Más conectado.", "Tú haces crecer tu negocio. Merqa lo organiza."],
      "cta-main": ["Empieza gratis", "Prueba Merqa gratis"]
    }
  };

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var money = function (v) { return "S/ " + Number(v).toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };

  /* ===================== MEDICIÓN ===================== */
  window.dataLayer = window.dataLayer || [];
  function track(name, params) {
    var p = params || {};
    p.page = location.pathname;
    window.dataLayer.push({ event: name, params: p });
    if (window.gtag && store.get("merqa-consent") === "yes") window.gtag("event", name, p);
  }
  function loadGA() {
    if (!CONFIG.ga4) return;
    var s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + CONFIG.ga4;
    document.head.appendChild(s);
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", CONFIG.ga4, { anonymize_ip: true });
  }
  if (CONFIG.ga4) {
    var c = store.get("merqa-consent");
    if (c === "yes") loadGA();
    else if (c !== "no") {
      var box = $(".consent");
      if (box) {
        box.classList.add("show");
        $("[data-consent=yes]", box).addEventListener("click", function () { store.set("merqa-consent", "yes"); box.classList.remove("show"); loadGA(); });
        $("[data-consent=no]", box).addEventListener("click", function () { store.set("merqa-consent", "no"); box.classList.remove("show"); });
      }
    }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-track]");
    if (a) track(a.getAttribute("data-track"), { label: (a.textContent || "").trim().slice(0, 60) });
  });

  /* ===================== PRUEBAS A/B ===================== */
  $$("[data-ab]").forEach(function (el) {
    var key = el.getAttribute("data-ab"), vars = CONFIG.ab[key];
    if (!vars || vars.length < 2) return;
    var i = store.get("merqa-ab-" + key);
    if (i === null) { i = String(Math.floor(Math.random() * vars.length)); store.set("merqa-ab-" + key, i); }
    el.textContent = vars[+i] || vars[0];
    track("ab_exposure", { test: key, variant: i });
  });

  /* ===================== REDES ===================== */
  $$(".social a[data-red]").forEach(function (a) {
    var u = CONFIG.redes[a.getAttribute("data-red")];
    if (u) { a.href = u; a.hidden = false; } else { a.hidden = true; }
  });
  $$(".social").forEach(function (s) { if (!$$("a:not([hidden])", s).length) s.hidden = true; });

  /* ===================== CABECERA Y MENÚS ===================== */
  var hdr = $(".hdr");
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
  var tops = $$(".nav-top[aria-controls]");
  function closeAll(except) {
    tops.forEach(function (b) { if (b !== except) { b.setAttribute("aria-expanded", "false"); var m = document.getElementById(b.getAttribute("aria-controls")); if (m) m.classList.remove("open"); } });
  }
  tops.forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = b.getAttribute("aria-expanded") !== "true";
      closeAll(b);
      b.setAttribute("aria-expanded", open ? "true" : "false");
      var m = document.getElementById(b.getAttribute("aria-controls"));
      if (m) m.classList.toggle("open", open);
      if (open) track("menu_open", { menu: b.textContent.trim() });
    });
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".mega") && !e.target.closest(".nav-top")) closeAll(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeAll(); var nav = $(".nav"); if (nav) nav.classList.remove("open"); } });
  var burger = $(".burger"), nav = $(".nav");
  if (burger && nav) burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o ? "true" : "false");
    document.body.style.overflow = o ? "hidden" : "";
  });
  if (nav) $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); document.body.style.overflow = ""; if (burger) burger.setAttribute("aria-expanded", "false"); closeAll(); }); });

  /* ===================== APARICIÓN AL DESPLAZARSE ===================== */
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".rv").forEach(function (el) { io.observe(el); });
  } else { $$(".rv").forEach(function (el) { el.classList.add("in"); }); }
  function whenVisible(el, fn) {
    if (!el) return;
    if (!("IntersectionObserver" in window)) { fn(); return; }
    var o = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { fn(); o.disconnect(); } }, { threshold: 0.3 });
    o.observe(el);
  }

  /* ===================== PROFUNDIDAD SUTIL ===================== */
  var depthEls = $$("[data-depth], .stage .orbit");
  if (depthEls.length && !reduce && window.matchMedia("(min-width: 900px)").matches) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        depthEls.forEach(function (el, i) {
          var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
          var d = parseFloat(el.getAttribute("data-depth")) || (i % 2 ? .05 : -.04);
          el.style.translate = "0 " + ((r.top + r.height / 2 - innerHeight / 2) * d).toFixed(1) + "px";
        });
        ticking = false;
      });
    }, { passive: true });
  }

  /* ===================== PESTAÑAS (accesibles) ===================== */
  $$("[role=tablist]").forEach(function (list) {
    var tabs = $$("[role=tab]", list);
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t, p = document.getElementById(x.getAttribute("aria-controls"));
        x.setAttribute("aria-selected", on ? "true" : "false"); x.tabIndex = on ? 0 : -1;
        if (p) p.hidden = !on;
      });
      if (focus) t.focus();
      track(list.getAttribute("data-event") || "tab_select", { tab: t.textContent.trim() });
      var ev = document.getElementById(t.getAttribute("aria-controls"));
      if (ev) ev.dispatchEvent(new CustomEvent("shown"));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var n = null, vert = list.getAttribute("aria-orientation") === "vertical";
        if (e.key === (vert ? "ArrowDown" : "ArrowRight")) n = tabs[(i + 1) % tabs.length];
        if (e.key === (vert ? "ArrowUp" : "ArrowLeft")) n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  });

  /* ===================== FILTRO DE CATÁLOGO ===================== */
  $$("[data-cat-filter]").forEach(function (bar) {
    var grid = document.getElementById(bar.getAttribute("data-cat-filter"));
    $$("button", bar).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("button", bar).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        var f = b.getAttribute("data-f");
        $$(".prod", grid).forEach(function (p) { p.classList.toggle("hide", f !== "todo" && p.getAttribute("data-c").indexOf(f) < 0); });
        track("demo_interaction", { demo: "catalogo", filtro: f });
      });
    });
  });
  // catálogo que se filtra solo (bento)
  $$("[data-cat-auto]").forEach(function (bar) {
    if (reduce) return;
    var btns = $$("button", bar), i = 0;
    whenVisible(bar, function () { setInterval(function () { i = (i + 1) % btns.length; btns[i].click(); }, 2400); });
  });

  /* ===================== HERO: ecosistema en movimiento ===================== */
  var stage = $(".stage");
  if (stage) {
    stage.classList.add("reveal-on");
    var orbs = $$(".orbit[data-step]", stage).sort(function (a, b) { return +a.getAttribute("data-step") - +b.getAttribute("data-step"); });
    var stockEl = $("[data-stock]", stage), xls = $("[data-xls] tbody", stage), barsH = $$("[data-hbars] i", stage), totEl = $("[data-xtot]", stage);
    var stock = 48, tot = 1685, rowsN = 0;
    var ventas = [["Ají causa 10 kg", 65], ["Comino 2 kg", 24], ["Mayonesa x1 caja", 148], ["Café x2", 32], ["Ajo pelado 5 kg", 45]];
    function cycle() {
      if (document.hidden) return;
      var v = ventas[rowsN % ventas.length]; rowsN++;
      orbs.forEach(function (o, i) {
        setTimeout(function () {
          o.classList.add("pulse");
          setTimeout(function () { o.classList.remove("pulse"); }, 700);
          var k = o.getAttribute("data-k");
          if (k === "stock" && stockEl && v[0].indexOf("Ají") === 0) { stock = stock > 12 ? stock - 10 : 48; stockEl.textContent = stock + " kg"; }
          if (k === "xls" && xls) {
            var tr = document.createElement("tr"); tr.className = "new";
            tr.innerHTML = "<td>" + v[0] + "</td><td class=n>" + v[1].toFixed(2) + "</td>";
            xls.insertBefore(tr, xls.firstChild);
            while (xls.children.length > 3) xls.removeChild(xls.lastChild);
            tot += v[1]; if (totEl) totEl.textContent = tot.toLocaleString("es-PE", { minimumFractionDigits: 2 });
          }
          if (k === "chart" && barsH.length) { var last = barsH[barsH.length - 1]; var h = parseFloat(last.style.getPropertyValue("--v")) || 60; last.style.setProperty("--v", Math.min(100, h + 6) + "%"); if (h > 94) barsH.forEach(function (b, j) { b.style.setProperty("--v", [34, 52, 44, 70, 58, 80, 60][j] + "%"); }); }
        }, i * 420);
      });
    }
    if (!reduce) setTimeout(function () { cycle(); setInterval(cycle, 5200); }, 1600);
  }

  /* ===================== "UNA VENTA CONECTA TODO" ===================== */
  $$("[data-sim]").forEach(function (sim) {
    var btn = $("[data-sim-run]", sim), nodes = $$(".node", sim), line = $(".flow .line", sim), running = false;
    function run() {
      if (running) return; running = true; btn.disabled = true;
      nodes.forEach(function (n) { n.classList.remove("on"); });
      if (line) { line.style.transition = "none"; line.style.width = "0"; void line.offsetWidth; line.style.transition = ""; line.style.width = reduce ? "88%" : "88%"; }
      nodes.forEach(function (n, i) { setTimeout(function () { n.classList.add("on"); if (i === nodes.length - 1) { running = false; btn.disabled = false; btn.textContent = "Registrar otra venta (demo)"; } }, reduce ? 0 : 200 + i * 650); });
      track("demo_interaction", { demo: "una_venta_conecta" });
    }
    if (btn) btn.addEventListener("click", run);
    whenVisible(sim, function () { if (!reduce) setTimeout(run, 500); });
  });

  /* ===================== DEMO INTERACTIVA ===================== */
  var demo = $("[data-demo-app]");
  if (demo) {
    var P = {
      aji: { n: "Ají causa", u: "kg", p: 6.5, s: 48, t: "ex", c: 4.2 },
      ajo: { n: "Ajo pelado", u: "kg", p: 9, s: 16, t: "ex", c: 6.1 },
      com: { n: "Comino molido", u: "kg", p: 12, s: 30, t: "gr", c: 8.0 },
      may: { n: "Mayonesa x12", u: "caja", p: 148, s: 16, t: "gr", c: 118 },
      sil: { n: "Sillao x12", u: "caja", p: 96, s: 5, t: "gr", c: 74 },
      caf: { n: "Café Altomayo", u: "und", p: 16, s: 44, t: "gr", c: 11.5 }
    };
    var log = [], days = [420, 515, 480, 610, 560, 720, 0];
    function totals() {
      var t = 0, g = 0, e = 0;
      log.forEach(function (r) { t += r.total; if (P[r.k].t === "gr") g += r.total; else e += r.total; });
      return { t: t, g: g, e: e, igv: g - g / 1.18 };
    }
    function render() {
      var T = totals();
      $$("[data-d=total]", demo).forEach(function (el) { el.textContent = money(T.t); });
      $$("[data-d=count]", demo).forEach(function (el) { el.textContent = log.length; });
      $$("[data-d=avg]", demo).forEach(function (el) { el.textContent = log.length ? money(T.t / log.length) : money(0); });
      var lb = $("[data-d=log]", demo);
      if (lb) lb.innerHTML = log.length ? log.slice().reverse().map(function (r, i) {
        return '<tr class="' + (i === 0 ? "new" : "") + '"><td>' + r.h + '</td><td>' + P[r.k].n + ' · ' + r.q + ' ' + P[r.k].u + '</td><td>' + r.pago + '</td><td class="n">' + r.total.toFixed(2) + '</td></tr>';
      }).join("") : '<tr><td colspan="4">Todavía no registras ventas en esta demo.</td></tr>';
      var ib = $("[data-d=inv]", demo);
      if (ib) ib.innerHTML = Object.keys(P).map(function (k) {
        var x = P[k], low = x.s <= (x.u === "caja" ? 3 : 8);
        return '<tr><td>' + x.n + '</td><td class="n">' + x.s + ' ' + x.u + '</td><td>' + (low ? '<span class="pill warn">Reponer</span>' : '<span class="pill ok">Bien</span>') + '</td><td class="n">' + money(x.s * x.c) + '</td></tr>';
      }).join("");
      var val = 0; Object.keys(P).forEach(function (k) { val += P[k].s * P[k].c; });
      $$("[data-d=valor]", demo).forEach(function (el) { el.textContent = money(val); });
      $$("[data-d=gr]", demo).forEach(function (el) { el.textContent = money(T.g); });
      $$("[data-d=ex]", demo).forEach(function (el) { el.textContent = money(T.e); });
      $$("[data-d=igv]", demo).forEach(function (el) { el.textContent = money(T.igv); });
      var rb = $("[data-d=rep]", demo);
      if (rb) {
        var byK = {}; log.forEach(function (r) { byK[r.k] = (byK[r.k] || 0) + r.total; });
        var keys = Object.keys(byK);
        rb.innerHTML = keys.length ? keys.map(function (k) { return '<tr><td>' + P[k].n + '</td><td>' + (P[k].t === "gr" ? "Gravado" : "Exonerado") + '</td><td class="n">' + byK[k].toFixed(2) + '</td></tr>'; }).join("") +
          '<tr class="tot"><td>Total</td><td></td><td class="n">' + T.t.toFixed(2) + '</td></tr>' : '<tr><td colspan="3">Registra una venta para ver el reporte.</td></tr>';
      }
      days[6] = T.t;
      drawChart(T.t > 0);
    }
    function drawChart(today) {
      var svg = $("[data-d=chart]", demo); if (!svg) return;
      var W = 520, H = 170, pad = 24, max = Math.max.apply(null, days.concat([800]));
      var all = days.map(function (v, i) { return [pad + i * (W - 2 * pad) / 6, H - 28 - (v / max) * (H - 50)]; });
      var pts = today ? all : all.slice(0, 6);
      var d = "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L");
      $(".ln", svg).setAttribute("d", d);
      $(".ar", svg).setAttribute("d", d + "L" + pts[pts.length - 1][0] + " " + (H - 28) + "L" + pts[0][0] + " " + (H - 28) + "Z");
      var lab = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Hoy"];
      $(".lb", svg).innerHTML = all.map(function (p, i) { return '<text x="' + p[0] + '" y="' + (H - 8) + '" text-anchor="middle">' + lab[i] + '</text>'; }).join("") +
        (today ? '<circle cx="' + all[6][0] + '" cy="' + all[6][1] + '" r="5" fill="#BC3866"/>' : "");
    }
    var f = $("[data-d=form]", demo);
    if (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var k = f.elements.prod.value, q = Math.max(1, Math.min(999, parseFloat(f.elements.qty.value) || 1));
        var msg = $("[data-d=msg]", demo);
        if (q > P[k].s) { msg.textContent = "Solo quedan " + P[k].s + " " + P[k].u + " de " + P[k].n + " en esta demo."; return; }
        P[k].s = Math.round((P[k].s - q) * 100) / 100;
        var now = new Date(), h = now.getHours() + ":" + ("0" + now.getMinutes()).slice(-2);
        log.push({ k: k, q: q, total: Math.round(q * P[k].p * 100) / 100, pago: f.elements.pago.value, h: h });
        msg.textContent = "Venta registrada: " + money(q * P[k].p) + ". El inventario, el reporte y el resumen ya se actualizaron.";
        render();
        track("demo_interaction", { demo: "registrar_venta", producto: k });
      });
    }
    render();
  }

  /* ===================== CALCULADORAS ===================== */
  $$("[data-calc]").forEach(function (c) {
    var type = c.getAttribute("data-calc"), started = false;
    function num(n) { var el = c.querySelector("[name=" + n + "]"); return el ? parseFloat(String(el.value).replace(",", ".")) || 0 : 0; }
    function out(n, v) { $$("[data-o=" + n + "]", c).forEach(function (el) { el.textContent = v; }); }
    function calc() {
      if (type === "margen") {
        var costo = num("costo"), precio = num("precio"), cant = num("cantidad") || 1;
        var gan = precio - costo, mg = precio > 0 ? gan / precio * 100 : 0, mk = costo > 0 ? gan / costo * 100 : 0;
        out("ganancia", money(gan)); out("margen", mg.toFixed(1) + "%"); out("markup", mk.toFixed(1) + "%"); out("total", money(gan * cant));
      }
      if (type === "precio") {
        var cst = num("costo"), m = num("margen");
        var p = m < 100 ? cst / (1 - m / 100) : 0;
        out("precio", money(p)); out("ganancia", money(p - cst)); out("markup", cst > 0 ? ((p - cst) / cst * 100).toFixed(1) + "%" : "0%");
      }
      if (type === "tiempo") {
        var n = num("ventas"), min = num("minutos"), d = num("dias");
        var horas = n * min * d / 60;
        out("horas", horas.toFixed(1) + " h"); out("jornadas", (horas / 8).toFixed(1));
      }
    }
    $$("input", c).forEach(function (i) {
      i.addEventListener("input", function () { calc(); if (!started) { started = true; track("tool_use", { tool: type }); } });
    });
    calc();
  });

  /* ===================== PREGUNTAS FRECUENTES ===================== */
  $$("[data-faq-cats]").forEach(function (bar) {
    var list = document.getElementById(bar.getAttribute("data-faq-cats"));
    $$("button", bar).forEach(function (b) {
      b.addEventListener("click", function () {
        var cat = b.getAttribute("data-cat");
        $$("button", bar).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        $$("details.q", list).forEach(function (d) { d.hidden = cat !== "todas" && d.getAttribute("data-cat") !== cat; });
      });
    });
  });

  /* ===================== FORMULARIO DE PRUEBA ===================== */
  $$("form[data-lead]").forEach(function (f) {
    var err = $(".err", f), started = false, sent = false;
    f.addEventListener("input", function () { if (!started) { started = true; track("form_start", { form: f.getAttribute("data-lead") }); } });
    window.addEventListener("pagehide", function () { if (started && !sent) track("form_abandon", { form: f.getAttribute("data-lead") }); });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = f.elements[CONFIG.form.nombre].value.trim();
      var cel = f.elements[CONFIG.form.celular].value.replace(/\D/g, "").replace(/^51(?=9\d{8}$)/, "");
      var pick = f.querySelector('input[name="' + CONFIG.form.boletas + '"]:checked');
      var msg = !name ? "Escribe tu nombre y el de tu negocio." :
                !/^9\d{8}$/.test(cel) ? "Revisa tu celular: son 9 dígitos y empieza con 9." :
                !pick ? "Elige si ya emites boletas electrónicas." : "";
      if (msg) { err.textContent = msg; err.hidden = false; track("form_error", { reason: msg }); return; }
      err.hidden = true;
      var data = new URLSearchParams();
      data.append(CONFIG.form.nombre, name); data.append(CONFIG.form.celular, cel); data.append(CONFIG.form.boletas, pick.value);
      var btn = f.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = "Enviando…";
      fetch(CONFIG.form.url, { method: "POST", mode: "no-cors", body: data }).then(function () {
        sent = true; track("form_submit", { form: f.getAttribute("data-lead") });
        f.innerHTML = '<div class="done" role="status"><span class="ok"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#103E46" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></span><b>¡Listo, gracias!</b><span>Te escribimos por WhatsApp en menos de 24 horas.</span></div>';
      }).catch(function () {
        btn.disabled = false; btn.textContent = "Quiero probar Merqa";
        err.textContent = "No se pudo enviar. Revisa tu conexión e inténtalo otra vez."; err.hidden = false;
      });
    });
  });
})();
