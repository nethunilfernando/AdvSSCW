const verifyPanel = document.querySelector('.auth-panel');
const verifyMessage = document.querySelector('#verifyMessage');

if (verifyPanel && verifyMessage) {
  fetch(`/api/auth/verify-email/${verifyPanel.dataset.token}`)
    .then(async (response) => {
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Verification failed');
      }
      verifyMessage.textContent = 'Email verified successfully. You can log in now.';
    })
    .catch((error) => {
      verifyMessage.textContent = error.message;
    });
}
