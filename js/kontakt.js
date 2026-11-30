const contactForm = document.querySelector('#contact-form');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get('name').trim();
  const email = formData.get('email').trim();
  const subject = formData.get('subject').trim();
  const message = formData.get('message').trim();
  const body = `Navn: ${name}\nE-post: ${email}\n\n${message}`;
  const mailto = `mailto:riccardo.nunes@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  document.querySelector('#form-note').textContent = 'E-postprogrammet åpnes med meldingen klar til sending.';
  window.location.href = mailto;
});
