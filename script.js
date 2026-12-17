const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const subject = encodeURIComponent(`Website inquiry: ${data.get('topic')}`);
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nTopic: ${data.get('topic')}\n\n${data.get('message')}`
  );
  const status = document.getElementById('formStatus');
  status.textContent = 'Opening your email app with the message prepared…';

  // Replace this placeholder with the school's verified email address.
  const schoolEmail = 'ADD-OFFICIAL-SCHOOL-EMAIL-HERE';
  if (schoolEmail.includes('ADD-OFFICIAL')) {
    status.textContent = 'The form is working, but the school email address has not been configured yet. Add the official email in script.js to enable email handoff.';
    return;
  }
  window.location.href = `mailto:${schoolEmail}?subject=${subject}&body=${body}`;
});
