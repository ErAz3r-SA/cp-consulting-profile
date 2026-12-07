const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav?.classList.toggle('is-open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    nav?.classList.remove('is-open');
    menuButton.focus();
  }
});

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-form-status');

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('[type="submit"]');
  if (submitButton?.disabled) return;

  if (submitButton) submitButton.disabled = true;
  if (contactStatus) contactStatus.textContent = 'Sending your enquiry…';

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
    });
    const result = await response.json();

    if (response.ok && result.success) {
      contactForm.reset();
      if (contactStatus) contactStatus.textContent = 'Thank you. Your enquiry has been sent, and Chris will be in touch.';
    } else {
      if (contactStatus) contactStatus.textContent = result.message || 'Your enquiry could not be sent. Please use WhatsApp or email instead.';
    }
  } catch {
    if (contactStatus) contactStatus.textContent = 'Your enquiry could not be sent. Please use WhatsApp or email instead.';
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});
