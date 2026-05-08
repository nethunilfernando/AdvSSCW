const form = document.querySelector('#authForm');
const panel = document.querySelector('.auth-panel');
const message = document.querySelector('#authMessage');

const endpoints = {
  login: '/api/auth/login',
  register: '/api/auth/register',
  reset: '/api/auth/forgot-password',
  'reset-confirm': '',
};

if (form && panel) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    message.textContent = 'Connecting...';

    const mode = panel.dataset.mode;
    const payload = Object.fromEntries(new FormData(form).entries());
    const endpoint = mode === 'reset-confirm'
      ? `/api/auth/reset-password/${form.dataset.token}`
      : endpoints[mode];

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(formatError(result));
      }

      if (mode === 'login' && result.data) {
        localStorage.setItem('authToken', result.data.token);
        localStorage.setItem('authUser', JSON.stringify(result.data.user));
        message.textContent = 'Login successful. Opening dashboard...';
        window.location.href = '/dashboard';
        return;
      }

      message.innerHTML = formatSuccess(mode, result);
      form.reset();
    } catch (error) {
      message.textContent = error.message;
    }
  });
}

function formatError(result) {
  if (Array.isArray(result.errors) && result.errors.length > 0) {
    return result.errors.map((error) => error.message).join(' ');
  }
  return result.message || 'Request failed';
}

function formatSuccess(mode, result) {
  const text = result.message || 'Request completed successfully.';
  const url = result.data?.verificationUrl || result.data?.resetUrl;

  if ((mode === 'register' || mode === 'reset') && url) {
    return `${text}<br><a href="${url}">Open ${mode === 'register' ? 'verification' : 'reset'} link</a>`;
  }

  return text;
}
