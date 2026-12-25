'use strict';

window.addEventListener('hashchange', () => {
  if (window.location.hash === '#menu') {
    document.body.classList.add('page__body--with-menu');
  } else {
    document.body.classList.remove('page__body--with-menu');
  }
});

// The menu is opened by the #menu link, Escape closes it.
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && window.location.hash === '#menu') {
    window.location.hash = '#home';
  }
});

const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  form.reset();
  form.querySelector('[role="status"]').textContent =
    'Thank you! This is a demo page, so the message was not sent.';
});
