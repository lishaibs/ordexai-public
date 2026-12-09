/* Content pages (solutions, integrations, knowledge center) and the guide.
   1) the accessibility widget, same behavior and storage key as the home page;
   2) the short contact form → info@ordexai.com through FormSubmit (fetch only; no third-party script). */
(function () {
  'use strict';

  /* ===== Accessibility widget (text size · contrast · motion · links) — IS 5568 / WCAG AA ===== */
  var KEY = 'ordex_a11y';
  var state = { font: 100, hc: false, motion: false, links: false };
  try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  function setPressed(name, on) { var b = document.querySelector('[data-a11y="' + name + '"]'); if (b) b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  function apply() {
    document.documentElement.style.fontSize = state.font + '%';
    document.body.classList.toggle('hc', !!state.hc);
    document.body.classList.toggle('no-motion', !!state.motion);
    document.body.classList.toggle('ul-links', !!state.links);
    setPressed('contrast', state.hc); setPressed('motion', state.motion); setPressed('links', state.links);
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-a11y]'); if (!t) return;
    var a = t.getAttribute('data-a11y');
    if (a === 'font-inc') state.font = Math.min(150, state.font + 12.5);
    else if (a === 'font-dec') state.font = Math.max(87.5, state.font - 12.5);
    else if (a === 'font-reset') state.font = 100;
    else if (a === 'contrast') state.hc = !state.hc;
    else if (a === 'motion') state.motion = !state.motion;
    else if (a === 'links') state.links = !state.links;
    else if (a === 'reset') state = { font: 100, hc: false, motion: false, links: false };
    else return;
    apply();
  });
  var toggle = document.getElementById('a11yToggle'), panel = document.getElementById('a11yPanel');
  if (toggle && panel) {
    var close = function (focus) { panel.setAttribute('hidden', ''); toggle.setAttribute('aria-expanded', 'false'); if (focus) toggle.focus(); };
    toggle.addEventListener('click', function () {
      var opening = panel.hasAttribute('hidden');
      if (opening) panel.removeAttribute('hidden'); else panel.setAttribute('hidden', '');
      toggle.setAttribute('aria-expanded', opening ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hasAttribute('hidden')) close(true); });
    document.addEventListener('click', function (e) { if (!panel.hasAttribute('hidden') && !e.target.closest('.a11y')) close(false); });
  }
  apply();

  /* ===== Contact form → FormSubmit (AJAX), mail-client fallback ===== */
  var form = document.getElementById('contactForm');
  if (!form) return;
  var TARGET = 'info@ordexai.com';
  var UI = {
    he: { need: 'אנא מלאו שם וטלפון.', consent: 'יש לאשר את מדיניות הפרטיות כדי לשלוח.', sending: 'שולח…', sent: '✓ תודה! קיבלנו את הפרטים ונחזור אליכם בהקדם.',
          failed: 'השליחה נכשלה.', mail: 'שלחו לנו מייל ישירות', name: 'שם: ', business: 'עסק: ', phone: 'טלפון: ', country: 'מדינה: ', page: 'עמוד: ' },
    en: { need: 'Please enter your name and phone number.', consent: 'Please agree to the Privacy Policy to send.', sending: 'Sending…', sent: '✓ Thank you! We got your details and will get back to you soon.',
          failed: 'Sending failed.', mail: 'Email us directly', name: 'Name: ', business: 'Business: ', phone: 'Phone: ', country: 'Country: ', page: 'Page: ' },
    es: { need: 'Completá tu nombre y tu WhatsApp o teléfono.', consent: 'Para enviar, aceptá la política de privacidad.', sending: 'Enviando…', sent: '✓ ¡Gracias! Recibimos tus datos y te contactamos pronto.',
          failed: 'No se pudo enviar.', mail: 'Escribinos por mail', name: 'Nombre: ', business: 'Empresa: ', phone: 'WhatsApp: ', country: 'País: ', page: 'Página: ' }
  }[document.documentElement.lang] || null;
  if (!UI) return;
  var statusBox = document.getElementById('formStatus'), submitBtn = document.getElementById('cf-submit');
  function show(type, html) { statusBox.className = 'form-status ' + type; statusBox.innerHTML = html; }
  function mark(fields) {
    [form.name, form.phone, form.privacy_consent].forEach(function (f) { f.removeAttribute('aria-invalid'); });
    fields.forEach(function (f) { f.setAttribute('aria-invalid', 'true'); });
    if (fields[0]) fields[0].focus();
  }
  form.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); });
  form.addEventListener('change', function (e) { e.target.removeAttribute('aria-invalid'); });
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (form._honey.value) return;                                   // spam bot filled the honeypot
    var missing = [form.name, form.phone].filter(function (f) { return !f.value.trim(); });
    if (missing.length) { mark(missing); show('err', UI.need); return; }
    // privacy-policy consent before any personal data leaves the browser (Amendment 13)
    if (!form.privacy_consent.checked) { mark([form.privacy_consent]); show('err', UI.consent); return; }
    mark([]);
    var original = submitBtn.innerHTML;
    submitBtn.disabled = true; submitBtn.textContent = UI.sending; statusBox.className = 'form-status';
    var payload = {};
    new FormData(form).forEach(function (v, k) { payload[k] = v; });
    fetch('https://formsubmit.co/ajax/' + TARGET, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!(res.ok && (data.success === 'true' || data.success === true))) throw new Error('formsubmit');
        form.reset(); show('ok', UI.sent);
      });
    }).catch(function () {
      var body = encodeURIComponent(UI.name + form.name.value + '\n' + UI.business + form.business.value + '\n' + UI.phone + form.phone.value +
        (form.country ? '\n' + UI.country + form.country.value : '') + '\n' + UI.page + form.page.value);
      var mailto = 'mailto:' + TARGET + '?subject=' + encodeURIComponent(form._subject.value) + '&body=' + body;
      show('err', UI.failed + ' <a href="' + mailto + '">' + UI.mail + '</a>');
    }).then(function () { submitBtn.disabled = false; submitBtn.innerHTML = original; });
  });
})();
