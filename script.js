document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            const errorMessage = document.getElementById('errorMessage');
            const loginBtn = document.querySelector('.login-btn');

            // Validar as credenciais específicas
            if (usernameInput.value.trim() === 'fernandolocucoes' && passwordInput.value === 'Ronaldo321') {
                // Simulate loading
                const originalText = loginBtn.textContent;
                loginBtn.textContent = 'Carregando...';
                loginBtn.style.opacity = '0.7';

                // Simulate API call delay
                setTimeout(() => {
                    // Always succeed for this user request
                    window.location.href = 'success.html';
                }, 800);
            } else {
                errorMessage.textContent = 'Usuário ou senha incorretos.';

                // Form shake animation for error
                const loginBox = document.querySelector('.login-box');
                loginBox.style.animation = 'none';
                loginBox.offsetHeight; /* trigger reflow */
                loginBox.style.animation = 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both';
            }
        });
    }
});

// Add shake animation to document dynamically
const style = document.createElement('style');
style.innerHTML = `
@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
  40%, 60% { transform: translate3d(4px, 0, 0); }
}
`;
document.head.appendChild(style);
