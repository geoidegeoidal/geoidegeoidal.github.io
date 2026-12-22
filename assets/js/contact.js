// Contact form: sends in place and reports the result. Without JavaScript it is a plain POST to the same endpoint.
(function () {
  const form = document.getElementById('contact-form'), status = document.getElementById('form-status');
  if (!form) return;
  const button = form.querySelector('[type=submit]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    button.disabled = true; status.textContent = 'Enviando tu mensaje…';
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: controller.signal });
      if (!response.ok) throw new Error('failed');
      status.textContent = 'Gracias. Tu mensaje se envió correctamente.'; form.reset();
    } catch (error) {
      status.textContent = 'No pudimos confirmar el envío. Tus datos siguen aquí; puedes reintentar o escribirme por correo.';
    } finally { clearTimeout(timer); button.disabled = false; }
  });
})();
