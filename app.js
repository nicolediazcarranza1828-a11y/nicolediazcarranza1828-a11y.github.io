/* Merqa — interacciones de la web */
(function () {
  // Redes sociales: pega aquí el link de cada cuenta. Las que queden vacías no se muestran.
  var REDES = {
    facebook: "",
    instagram: "",
    tiktok: "",
    whatsapp: ""   // ej: "https://wa.me/51999999999"
  };
  document.querySelectorAll(".social a[data-red]").forEach(function (a) {
    var url = REDES[a.getAttribute("data-red")];
    if (url) { a.href = url; a.removeAttribute("data-off"); } else { a.setAttribute("data-off", ""); }
  });

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Menú en celular
  var menuBtn = document.querySelector(".menu-btn"), nav = document.querySelector("nav.main");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); }); });
  }

  // Pestañas (tipo de negocio y servicios)
  function setupTabs(list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab, p = document.getElementById(t.getAttribute("aria-controls"));
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        if (p) { p.hidden = !on; if (on) play(p); }
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        if (k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    // enlaces del menú que abren una pestaña: #servicio-inventario
    document.querySelectorAll("a[data-tab]").forEach(function (a) {
      a.addEventListener("click", function () {
        var t = document.getElementById(a.getAttribute("data-tab"));
        if (t && tabs.indexOf(t) > -1) select(t);
      });
    });
  }
  document.querySelectorAll('[role="tablist"]').forEach(setupTabs);

  // Demos animadas: se reproducen al mostrarse
  var timers = {};
  function later(id, fn, ms) { (timers[id] = timers[id] || []).push(setTimeout(fn, ms)); }
  function clear(id) { (timers[id] || []).forEach(clearTimeout); timers[id] = []; }

  function play(panel) {
    var demo = panel.querySelector("[data-demo]");
    if (!demo) return;
    var kind = demo.getAttribute("data-demo"), id = panel.id;
    clear(id);
    if (kind === "chat") {
      var msgs = demo.querySelectorAll(".m");
      msgs.forEach(function (m) { m.classList.remove("show"); });
      if (reduce) { msgs.forEach(function (m) { m.classList.add("show"); }); return; }
      msgs.forEach(function (m, i) { later(id, function () { m.classList.add("show"); }, 300 + i * 900); });
      later(id, function () { if (!panel.hidden) play(panel); }, 300 + msgs.length * 900 + 4000);
    }
    if (kind === "stock") {
      var bars = demo.querySelectorAll(".tr i"), alert = demo.querySelector(".alert"), nums = demo.querySelectorAll("[data-from]");
      bars.forEach(function (b) { b.style.setProperty("--w", b.getAttribute("data-from") + "%"); });
      nums.forEach(function (n) { n.textContent = n.getAttribute("data-from") + " " + n.getAttribute("data-u"); });
      alert && alert.classList.remove("show");
      later(id, function () {
        bars.forEach(function (b) { b.style.setProperty("--w", b.getAttribute("data-to") + "%"); });
        nums.forEach(function (n) { count(n, +n.getAttribute("data-from"), +n.getAttribute("data-to"), " " + n.getAttribute("data-u"), 1100); });
        alert && alert.classList.add("show");
      }, reduce ? 0 : 500);
    }
    if (kind === "catalog") {
      var ps = demo.querySelectorAll(".prod");
      ps.forEach(function (p) { p.classList.remove("show"); });
      ps.forEach(function (p, i) { later(id, function () { p.classList.add("show"); }, reduce ? 0 : 120 + i * 110); });
    }
    if (kind === "report") {
      var cols = demo.querySelectorAll(".chart i"), cells = demo.querySelectorAll("[data-n]");
      cols.forEach(function (c) { c.style.height = "0"; });
      later(id, function () { cols.forEach(function (c) { c.style.height = c.getAttribute("data-h") + "%"; }); }, reduce ? 0 : 200);
      cells.forEach(function (c) { count(c, 0, +c.getAttribute("data-n"), "", reduce ? 0 : 1200, true); });
    }
  }

  function fmt(v, money) {
    return money ? v.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Math.round(v).toString();
  }
  function count(el, from, to, suffix, ms, money) {
    if (!ms) { el.textContent = fmt(to, money) + suffix; return; }
    var t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(from + (to - from) * e, money) + suffix;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Primera vez que una sección con pestañas entra en pantalla, se reproduce la demo visible
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var p = en.target.querySelector(".panel:not([hidden])");
          if (p) play(p);
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.25 });
    document.querySelectorAll("[data-tabs-section]").forEach(function (s) { io.observe(s); });
  } else {
    document.querySelectorAll(".panel:not([hidden])").forEach(play);
  }

  // Ventas del día en el inicio: barras que crecen
  document.querySelectorAll(".spark i").forEach(function (b, i) {
    var h = b.getAttribute("data-h");
    if (reduce) { b.style.setProperty("--h", h + "%"); return; }
    b.style.setProperty("--h", "4%");
    setTimeout(function () { b.style.setProperty("--h", h + "%"); }, 2300 + i * 90);
  });
  var hoy = document.querySelector("[data-hoy]");
  if (hoy) setTimeout(function () { count(hoy, 0, +hoy.getAttribute("data-hoy"), "", reduce ? 0 : 1400, true); }, reduce ? 0 : 2200);

  // Formulario: las respuestas van al Google Form de Merqa
  var FORM = "https://docs.google.com/forms/d/e/1FAIpQLSe54dasSIUsW1TncFMUqt_K_TMhZMb2wR7hNdrP_8Uq7qyb0A/formResponse";
  document.querySelectorAll("form.signup[data-google]").forEach(function (f) {
    var err = f.querySelector(".err");
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = f.elements["entry.578275664"].value.trim();
      var cel = f.elements["entry.887364492"].value.replace(/\D/g, "").replace(/^51(?=9\d{8}$)/, "");
      var pick = f.querySelector('input[name="entry.1605190802"]:checked');
      var msg = !name ? "Escribe tu nombre y el de tu negocio." :
                !/^9\d{8}$/.test(cel) ? "Revisa el celular: son 9 dígitos y empieza con 9." :
                !pick ? "Elige si ya emites boletas electrónicas." : "";
      if (msg) { err.textContent = msg; err.hidden = false; return; }
      err.hidden = true;
      var data = new URLSearchParams();
      data.append("entry.578275664", name);
      data.append("entry.887364492", cel);
      data.append("entry.1605190802", pick.value);
      var btn = f.querySelector("button"); btn.disabled = true; btn.textContent = "Enviando…";
      fetch(FORM, { method: "POST", mode: "no-cors", body: data })
        .then(function () {
          f.innerHTML = '<div class="done"><span class="ok"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0F2A30" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></span><b>¡Listo, gracias!</b><span>Te escribimos por WhatsApp en las próximas 24 horas.</span></div>';
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = "Quiero probarlo gratis";
          err.textContent = "No se pudo enviar. Revisa tu internet e inténtalo otra vez."; err.hidden = false;
        });
    });
  });
})();
