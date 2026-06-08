document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('error-message');
    loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const usuario = document.getElementById('usuario').value;
    const password = document.getElementById('password').value;

    try {
        const btn = loginForm.querySelector('button');
        btn.disabled = true;
        btn.textContent = 'Iniciando sesión...';
        const response = await api.post('auth', '/api/login', {
            usuario,
            password
      });
        if (response.success) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('usuario', JSON.stringify(response.data.usuario));
            window.location.href = 'index.html';
      } else {
            errorMessage.textContent = response.message || 'Error al iniciar sesión';
            errorMessage.style.display = 'block';
      }
    } catch (error) {
        errorMessage.textContent = '❌ ' + (error.message || 'Error de conexión');
        errorMessage.style.display = 'block';
        console.error('Error:', error);
    } finally {
        const btn = loginForm.querySelector('button');
        btn.disabled = false;
        btn.textContent = 'Iniciar Sesión';
    }
  });
});