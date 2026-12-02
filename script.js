const pass = document.getElementById('pass');
const toggle = document.getElementById('togglePass');
toggle.addEventListener('click', () => {
  const show = pass.type === 'password';
  pass.type = show ? 'text' : 'password';
  toggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  // TODO: connect to your sign in API
});
