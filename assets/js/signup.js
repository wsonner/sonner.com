// Sea Glass sign-up.
// Once the Kit form number is in sea-glass/index.html, the form posts
// straight to Kit and this file does nothing. Until then it stops the
// form and says the sign-up is not connected yet.
{
  const form = document.getElementById('signup');
  const status = document.getElementById('status');
  if (form && form.getAttribute('action').includes('KIT_FORM_ID')) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = 'The sign-up isn’t connected yet. Nothing was sent.';
    });
  }
}
