
// auth.js - Authentication functionality for CycloWatch

document.addEventListener('DOMContentLoaded', function() {
    // Login form elements
    const loginToggle = document.getElementById('loginToggle');
    const loginFormContainer = document.getElementById('loginFormContainer');
    const loginOverlay = document.getElementById('loginOverlay');
    const loginCloseBtn = document.getElementById('loginCloseBtn');
    const loginForm = document.getElementById('loginForm');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const signupLink = document.getElementById('signupLink');

    // Toggle login form visibility
    function toggleLoginForm() {
        loginFormContainer.classList.toggle('active');
        loginOverlay.classList.toggle('active');
        
        // Prevent scrolling when login form is open
        if (loginFormContainer.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    // Toggle password visibility
    function togglePasswordVisibility() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle eye icon
        const eyeIcon = togglePassword.querySelector('i');
        if (type === 'text') {
            eyeIcon.className = 'fas fa-eye-slash';
            togglePassword.setAttribute('aria-label', 'Hide password');
        } else {
            eyeIcon.className = 'fas fa-eye';
            togglePassword.setAttribute('aria-label', 'Show password');
        }
    }

    // Handle form submission
    function handleLoginSubmit(event) {
        event.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = passwordInput.value;
        const rememberMe = document.getElementById('rememberMe').checked;
        
        // Simple validation
        if (!username || !password) {
            showMessage('Please fill in all fields', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = loginForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Signing in...</span>';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // For demo purposes, accept any non-empty credentials
            if (username && password) {
                showMessage('Login successful! Welcome to CycloWatch.', 'success');
                
                // Update login button
                loginToggle.innerHTML = '<i class="fas fa-user-check"></i><span>Profile</span>';
                loginToggle.style.background = 'linear-gradient(45deg, var(--success-color), var(--primary-color))';
                
                // Store login state
                if (rememberMe) {
                    localStorage.setItem('cyclowatch_rememberMe', 'true');
                    localStorage.setItem('cyclowatch_username', username);
                }
                
                // Close login form after successful login
                setTimeout(() => {
                    toggleLoginForm();
                }, 1500);
            } else {
                showMessage('Invalid credentials. Please try again.', 'error');
            }
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    }

    // Show message to user
    function showMessage(message, type) {
        // Remove any existing messages
        const existingMessage = document.querySelector('.login-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `login-message login-message-${type}`;
        messageEl.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="message-close">&times;</button>
        `;
        
        // Insert message
        loginForm.insertBefore(messageEl, loginForm.firstChild);
        
        // Add close button functionality
        messageEl.querySelector('.message-close').addEventListener('click', () => {
            messageEl.remove();
        });
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.remove();
            }
        }, 5000);
        
        // Add CSS for messages
        const style = document.createElement('style');
        style.textContent = `
            .login-message {
                padding: 1rem;
                border-radius: 10px;
                margin-bottom: 1.5rem;
                display: flex;
                align-items: center;
                gap: 0.75rem;
                animation: slideIn 0.3s ease;
            }
            
            .login-message-success {
                background: rgba(0, 255, 157, 0.1);
                border: 1px solid rgba(0, 255, 157, 0.3);
                color: var(--success-color);
            }
            
            .login-message-error {
                background: rgba(255, 46, 99, 0.1);
                border: 1px solid rgba(255, 46, 99, 0.3);
                color: var(--accent-color);
            }
            
            .login-message i {
                font-size: 1.2rem;
            }
            
            .message-close {
                margin-left: auto;
                background: none;
                border: none;
                color: inherit;
                cursor: pointer;
                font-size: 1.5rem;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background-color var(--transition-speed);
            }
            
            .message-close:hover {
                background: rgba(255, 255, 255, 0.1);
            }
            
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateY(-10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        
        if (!document.querySelector('#login-message-styles')) {
            style.id = 'login-message-styles';
            document.head.appendChild(style);
        }
    }

    // Check for remembered login
    function checkRememberedLogin() {
        const remembered = localStorage.getItem('cyclowatch_rememberMe');
        const username = localStorage.getItem('cyclowatch_username');
        
        if (remembered === 'true' && username) {
            // Auto-fill username
            document.getElementById('username').value = username;
            document.getElementById('rememberMe').checked = true;
            
            // Update login button
            loginToggle.innerHTML = '<i class="fas fa-user-check"></i><span>Profile</span>';
            loginToggle.style.background = 'linear-gradient(45deg, var(--success-color), var(--primary-color))';
        }
    }

    // Social login handlers
    function handleSocialLogin(provider) {
        showMessage(`Redirecting to ${provider} login...`, 'success');
        
        // In a real application, this would redirect to OAuth provider
        setTimeout(() => {
            showMessage(`${provider} login is not implemented in this demo.`, 'error');
        }, 1000);
    }

    // Initialize authentication
    function initAuth() {
        // Event listeners
        loginToggle.addEventListener('click', toggleLoginForm);
        loginCloseBtn.addEventListener('click', toggleLoginForm);
        loginOverlay.addEventListener('click', toggleLoginForm);
        togglePassword.addEventListener('click', togglePasswordVisibility);
        loginForm.addEventListener('submit', handleLoginSubmit);
        
        // Social login buttons
        document.querySelector('.google-btn').addEventListener('click', () => {
            handleSocialLogin('Google');
        });
        
        document.querySelector('.github-btn').addEventListener('click', () => {
            handleSocialLogin('GitHub');
        });
        
        // Signup link
        signupLink.addEventListener('click', (e) => {
            e.preventDefault();
            showMessage('Sign up feature coming soon!', 'success');
        });
        
        // Forgot password link
        document.querySelector('.forgot-password').addEventListener('click', (e) => {
            e.preventDefault();
            showMessage('Password reset feature coming soon!', 'success');
        });
        
        // Check for remembered login
        checkRememberedLogin();
        
        // Handle Enter key in password field
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                loginForm.dispatchEvent(new Event('submit'));
            }
        });
    }

    // Initialize authentication when DOM is loaded
    initAuth();
});