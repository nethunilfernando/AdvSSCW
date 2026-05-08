const logoutButton = document.querySelector('#logoutButton');

if (logoutButton) {
  logoutButton.addEventListener('click', () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    window.location.href = '/dashboard/login';
  });
}
