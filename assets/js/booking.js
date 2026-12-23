(function () {
  "use strict";
  var C = window.STILO;
  var form = document.getElementById("form-agendamento");
  var status = document.getElementById("form-status");
  var button = form.querySelector("[type=submit]");
  var label = button.querySelector("span");

  var today = new Date();
  var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  form.data.min = iso;

  var rules = {
    tutor: "Informe o nome do tutor.",
    pet: "Informe o nome do pet.",
    especie: "Selecione a espécie.",
    porte: "Selecione o porte.",
    servico: "Escolha banho, tosa ou banho e tosa.",
    data: "Escolha a data desejada."
  };

  function check(name) {
    var field = form.elements[name];
    var value = field.value.trim();
    var msg = value ? "" : rules[name];
    if (name === "data" && value && value < iso) msg = "Escolha uma data a partir de hoje.";
    var input = field.length && !field.tagName ? field[0] : field;
    var wrap = input.closest(".field");
    wrap.classList.toggle("invalid", !!msg);
    wrap.querySelector(".error").textContent = msg;
    wrap.querySelectorAll("input, select").forEach(function (i) { i.setAttribute("aria-invalid", String(!!msg)); });
    return !msg;
  }

  function clearStatus() { status.className = "status"; status.textContent = ""; }

  form.addEventListener("input", function (e) {
    clearStatus();
    var wrap = e.target.closest(".field");
    if (wrap && wrap.classList.contains("invalid")) check(e.target.name);
  });

  /* Botões "Agendar banho" / "Agendar tosa" já marcam o serviço */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-service]");
    if (!a) return;
    var radio = form.querySelector('input[name=servico][data-id="' + a.dataset.service + '"]');
    if (radio) { radio.checked = true; check("servico"); }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var invalid = Object.keys(rules).filter(function (n) { return !check(n); });
    if (invalid.length) {
      status.className = "status is-error";
      status.textContent = "Revise os campos destacados antes de enviar.";
      var first = form.elements[invalid[0]];
      (first.tagName ? first : first[0]).focus();
      return;
    }

    var v = function (n) { return form.elements[n].value.trim(); };
    var lines = [
      "🐾 *Solicitação de agendamento — " + C.nome + "*",
      "",
      "*Tutor:* " + v("tutor"),
      "*Pet:* " + v("pet"),
      "*Espécie:* " + v("especie"),
      v("raca") ? "*Raça:* " + v("raca") : null,
      "*Porte:* " + v("porte"),
      "*Serviço:* " + v("servico"),
      "*Data desejada:* " + v("data").split("-").reverse().join("/"),
      v("horario") ? "*Horário preferido:* " + v("horario") : null,
      v("obs") ? "*Observações:* " + v("obs") : null,
      "",
      "Aguardo a confirmação. Obrigado!"
    ].filter(function (l) { return l !== null; });
    var url = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));

    button.disabled = true;
    button.classList.add("loading");
    label.textContent = "Abrindo o WhatsApp…";

    // Aberto direto no clique para não ser barrado como pop-up
    var win = window.open(url, "_blank");
    if (win) win.opener = null;

    setTimeout(function () {
      button.disabled = false;
      button.classList.remove("loading");
      label.textContent = "Enviar pelo WhatsApp";
      status.className = "status is-success";
      status.textContent = "Mensagem pronta! Toque em enviar no WhatsApp para concluir. O horário depende da confirmação da loja. ";
      var a = document.createElement("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener";
      a.textContent = "O WhatsApp não abriu? Clique aqui.";
      status.appendChild(a);
    }, 700);
  });
})();
