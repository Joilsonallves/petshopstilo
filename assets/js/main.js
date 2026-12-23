(function () {
  "use strict";
  var C = window.STILO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  var icon = function (name) {
    var ns = "http://www.w3.org/2000/svg";
    var s = document.createElementNS(ns, "svg");
    s.setAttribute("class", "ico");
    s.setAttribute("aria-hidden", "true");
    var u = document.createElementNS(ns, "use");
    u.setAttribute("href", "#i-" + name);
    s.appendChild(u);
    return s;
  };
  var wa = function (msg) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg); };
  var external = function (a, url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; };
  var endereco = C.endereco.rua + " — " + C.endereco.bairro + ", " + C.endereco.cidade + "/" + C.endereco.uf;

  /* Textos, contatos e fotos vindos do config.js */
  var values = {
    nome: C.nome, telefone: C.telefone, endereco: endereco, usuario: C.instagram.usuario,
    heroTitulo: C.textos.heroTitulo, heroTexto: C.textos.heroTexto, frase: C.textos.frase
  };
  $$("[data-cfg]").forEach(function (e) { e.textContent = values[e.dataset.cfg]; });
  $$("[data-wa]").forEach(function (a) { external(a, wa(a.dataset.wa)); });
  $$("[data-ig]").forEach(function (a) { external(a, C.instagram.url); });
  $$("[data-rota]").forEach(function (a) { external(a, C.mapa.rota); });
  $$("[data-tel]").forEach(function (a) { a.href = "tel:+" + C.whatsapp; });
  if (C.logotipo) {
    $$("[data-logo]").forEach(function (box) {
      var img = el("img", "logo-img"); img.src = C.logotipo; img.alt = C.nome;
      box.replaceChildren(img);
    });
  }

  function photoFallback(img) {
    img.addEventListener("error", function () {
      img.parentElement.classList.add("no-photo");
      img.hidden = true;
    });
  }
  $$("img[data-foto]").forEach(function (img) {
    photoFallback(img);
    if (img.getAttribute("src") !== C.fotos[img.dataset.foto]) img.src = C.fotos[img.dataset.foto];
  });

  $("#sobre-texto").replaceChildren.apply($("#sobre-texto"), C.textos.sobre.map(function (t) { return el("p", "", t); }));

  /* Produtos */
  var grid = $("#produtos-grid");
  C.produtos.forEach(function (p) {
    var card = el("article", "product reveal");
    var art = el("div", "product-art"); art.appendChild(icon(p.icone));
    var a = el("a", "btn btn-light", "Consultar disponibilidade");
    external(a, wa("Olá! Vim pelo site e gostaria de consultar a disponibilidade de produtos da categoria " + p.nome + "."));
    a.setAttribute("aria-label", "Consultar disponibilidade de " + p.nome + " pelo WhatsApp");
    card.append(art, el("h3", "", p.nome), el("p", "", p.texto), a);
    grid.appendChild(card);
  });

  /* Banho e tosa */
  var services = $("#servicos-grid");
  C.servicos.forEach(function (s) {
    var card = el("article", "service reveal");
    var fig = el("div", "service-photo");
    var img = el("img"); photoFallback(img);
    img.alt = s.alt; img.loading = "lazy"; img.width = 900; img.height = 650; img.src = C.fotos[s.foto];
    fig.appendChild(img);
    var body = el("div", "service-body");
    var a = el("a", "btn btn-primary", s.botao);
    a.href = "#agendar"; a.dataset.service = s.id;
    body.append(el("h3", "", s.nome), el("p", "", s.texto), a);
    card.append(fig, body);
    services.appendChild(card);
  });
  if (C.outrosCuidados.length) {
    var box = $("#outros"); box.hidden = false;
    C.outrosCuidados.forEach(function (o) {
      var card = el("article", "card");
      card.append(el("h3", "", o.nome), el("p", "", o.texto));
      $("#outros-grid").appendChild(card);
    });
  }

  /* Galeria + visualização ampliada */
  if (C.galeria.length) {
    var gg = $("#galeria-grid"), dlg = $("#lightbox"), current = 0;
    var show = function (i) {
      current = (i + C.galeria.length) % C.galeria.length;
      $("img", dlg).src = C.galeria[current].src;
      $("img", dlg).alt = C.galeria[current].alt;
      $("p", dlg).textContent = C.galeria[current].alt;
    };
    C.galeria.forEach(function (g, i) {
      var b = el("button", "shot reveal"); b.type = "button";
      b.setAttribute("aria-label", "Ampliar foto: " + g.alt);
      var img = el("img"); img.src = g.src; img.alt = g.alt; img.loading = "lazy";
      b.appendChild(img);
      b.addEventListener("click", function () { show(i); dlg.showModal(); });
      gg.appendChild(b);
    });
    gg.hidden = false;
    $("#galeria-vazia").hidden = true;
    $(".lb-close", dlg).addEventListener("click", function () { dlg.close(); });
    $(".lb-prev", dlg).addEventListener("click", function () { show(current - 1); });
    $(".lb-next", dlg).addEventListener("click", function () { show(current + 1); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* Depoimentos: a seção só aparece se houver avaliações reais */
  if (C.depoimentos.length) {
    $("#depoimentos").hidden = false;
    $$('a[href="#depoimentos"]').forEach(function (a) { a.parentElement.hidden = false; });
    C.depoimentos.forEach(function (d) {
      var q = el("figure", "card");
      q.append(el("blockquote", "", d.texto), el("figcaption", "", d.nome + (d.origem ? " · " + d.origem : "")));
      $("#depoimentos-grid").appendChild(q);
    });
  }

  C.faq.forEach(function (f) {
    var d = el("details", "faq-item");
    var s = el("summary", "", f.p); s.appendChild(icon("chevron-down"));
    d.append(s, el("p", "", f.r));
    $("#faq-list").appendChild(d);
  });

  if (C.horarios.length) {
    $("#horarios").hidden = false;
    C.horarios.forEach(function (h) { $("#horarios ul").appendChild(el("li", "", h)); });
  }

  var map = $("#mapa iframe");
  map.src = C.mapa.incorporar;

  var dev = $("#dev-logo");
  var logo = el("img"); logo.src = C.desenvolvedor.logo; logo.alt = C.desenvolvedor.nome; logo.width = 150; logo.height = 33; logo.loading = "lazy";
  if (C.desenvolvedor.url) {
    var link = el("a"); external(link, C.desenvolvedor.url); link.appendChild(logo); dev.appendChild(link);
  } else dev.appendChild(logo);
  $("#ano").textContent = new Date().getFullYear();

  /* Dados estruturados (somente informações do config.js) */
  var ld = el("script"); ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "PetStore", name: C.nome,
    telephone: "+" + C.whatsapp, sameAs: [C.instagram.url],
    address: { "@type": "PostalAddress", streetAddress: C.endereco.rua + " — " + C.endereco.bairro,
      addressLocality: C.endereco.cidade, addressRegion: C.endereco.uf, addressCountry: "BR" },
    makesOffer: C.servicos.map(function (s) { return { "@type": "Offer", itemOffered: { "@type": "Service", name: s.nome } }; })
  });
  document.head.appendChild(ld);

  /* Menu mobile */
  var toggle = $("#menu-toggle"), nav = $("#menu");
  var setMenu = function (open) {
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    $("use", toggle).setAttribute("href", open ? "#i-x" : "#i-menu");
  };
  toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 1101px)").addEventListener("change", function () { setMenu(false); });

  /* Voltar ao topo e link ativo */
  var top = $("#to-top");
  var onScroll = function () { top.classList.toggle("show", window.scrollY > 600);
    document.body.classList.toggle("at-top", window.scrollY < 320);
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        $$("#menu a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { spy.observe(s); });

    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.documentElement.classList.add("js-anim");
    $$(".reveal").forEach(function (e) { rev.observe(e); });
  }
})();
