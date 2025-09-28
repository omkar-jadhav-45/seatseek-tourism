// ===== 3D LOGIN FUNCTIONALITY =====

class Login3D {
    constructor() {
        this.validEmail = 'omkarnjadhav6898.in@gmail.com';
        this.validPassword = '8459390980';
        this.registeredUsers = [];
        this.init();
        this.createParticles();
    }

    init() {
        // Form submission handlers
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            handleRegistration();
        });

        // Input focus effects
        this.addInputEffects();
        
        // Initialize 3D effects
        this.init3DEffects();
        
        // Add mouse movement parallax
        this.addParallaxEffect();

        // Initialize registered users from localStorage
        this.registeredUsers = JSON.parse(localStorage.getItem('seatseek_users') || '[]');
    }

    async handleLogin() {
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');
        const errorText = document.getElementById('errorText');
        const loadingOverlay = document.getElementById('loadingOverlay');

        // Hide previous error
        errorMessage.classList.remove('show');

        // Show loading
        loadingOverlay.classList.add('show');

        try {
            // Use the new authentication backend
            const loginResult = await window.SeatSeekAuth.loginUser(email, password);
            
            if (loginResult.success) {
                // Create success particle explosion
                this.createSuccessEffect();
                
                // Store authentication data
                sessionStorage.setItem('authenticated', 'true');
                sessionStorage.setItem('userEmail', loginResult.user.email);
                sessionStorage.setItem('userType', loginResult.user.userType);
                sessionStorage.setItem('userName', loginResult.user.fullName);
                sessionStorage.setItem('sessionToken', loginResult.sessionToken);
                sessionStorage.setItem('loginTime', new Date().toISOString());
                
                // Show success message
                this.showSuccessMessage(loginResult.message);
                
                // Add success class for smooth transition
                document.body.classList.add('login-success');
                
                // Redirect to destinations page
                setTimeout(() => {
                    window.location.href = 'destinations.html';
                }, 1500);
                
            } else {
                // Hide loading
                loadingOverlay.classList.remove('show');
                
                // Show error message
                errorText.textContent = loginResult.error;
                errorMessage.classList.add('show');
                this.shakeLoginBox();
                
                // Clear password field
                document.getElementById('password').value = '';
                
                // Add error particles
                this.createErrorEffect();
            }
        } catch (error) {
            // Hide loading
            loadingOverlay.classList.remove('show');
            
            // Show generic error
            errorText.textContent = 'An unexpected error occurred. Please try again.';
            errorMessage.classList.add('show');
            this.shakeLoginBox();
            this.createErrorEffect();
        }
    }

    processLogin(email, userType, fullName = null) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        
        // Show loading
        loadingOverlay.classList.add('show');
        
        // Create success particle explosion
        this.createSuccessEffect();
        
        // Simulate loading and redirect
        setTimeout(() => {
            // Store authentication in session
            sessionStorage.setItem('authenticated', 'true');
            sessionStorage.setItem('userEmail', email);
            sessionStorage.setItem('userType', userType);
            sessionStorage.setItem('loginTime', new Date().toISOString());
            
            // Add success class for smooth transition
            document.body.classList.add('login-success');
            
            // Redirect to main application
            setTimeout(() => {
                window.location.href = 'destinations.html';
            }, 1000);
        }, 2000);
    }

    validateRegisteredUser(email, password) {
        const registeredUsers = JSON.parse(localStorage.getItem('seatseek_users') || '[]');
        const user = registeredUsers.find(u => u.email === email);
        return user && user.password === password;
    }

    addInputEffects() {
        const inputs = document.querySelectorAll('input[type="email"], input[type="password"], input[type="text"], input[type="tel"]');
        
        inputs.forEach(input => {
            // Focus effect
            input.addEventListener('focus', (e) => {
                const icon = e.target.parentElement.querySelector('.input-icon');
                if (icon) {
                    icon.style.color = '#ff6b6b';
                    icon.style.transform = 'scale(1.1)';
                }
            });

            // Blur effect
            input.addEventListener('blur', (e) => {
                const icon = e.target.parentElement.querySelector('.input-icon');
                if (icon) {
                    icon.style.color = 'rgba(255, 255, 255, 0.7)';
                    icon.style.transform = 'scale(1)';
                }
            });

            // Typing effect
            input.addEventListener('input', (e) => {
                const container = e.target.parentElement;
                if (e.target.value.length > 0) {
                    container.classList.add('has-content');
                } else {
                    container.classList.remove('has-content');
                }
            });
        });
    }

    createSuccessParticles() {
        const colors = ['#28a745', '#20c997', '#00d4ff', '#ffd700'];
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: fixed;
                    width: 8px;
                    height: 8px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 10000;
                    left: 50%;
                    top: 50%;
                    animation: successParticle 2s ease-out forwards;
                `;
                
                document.body.appendChild(particle);
                
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 2000);
            }, i * 100);
        }
    }

    shakeLoginBox() {
        const loginBox = document.querySelector('.login-box');
        loginBox.style.animation = 'shake 0.5s ease-in-out';
        
        setTimeout(() => {
            loginBox.style.animation = '';
        }, 500);
    }

    createParticles() {
        const particlesContainer = document.getElementById('particles');
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                this.createParticle(particlesContainer);
            }, i * 300);
        }

        // Continuously create particles
        setInterval(() => {
            this.createParticle(particlesContainer);
        }, 3000);
    }

    createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random starting position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(particle);

        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 20000);
    }

    createSuccessEffect() {
        const container = document.querySelector('.login-container');
        
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.position = 'absolute';
                particle.style.width = '6px';
                particle.style.height = '6px';
                particle.style.background = '#4CAF50';
                particle.style.borderRadius = '50%';
                particle.style.left = '50%';
                particle.style.top = '50%';
                particle.style.transform = 'translate(-50%, -50%)';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '1000';
                
                const angle = (i * 360 / 30) * (Math.PI / 180);
                const distance = Math.random() * 200 + 100;
                const duration = Math.random() * 1000 + 1000;
                
                container.appendChild(particle);
                
                particle.animate([
                    {
                        transform: 'translate(-50%, -50%) scale(0)',
                        opacity: 1
                    },
                    {
                        transform: `translate(${Math.cos(angle) * distance - 50}%, ${Math.sin(angle) * distance - 50}%) scale(1)`,
                        opacity: 0
                    }
                ], {
                    duration: duration,
                    easing: 'ease-out'
                });
                
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, duration);
            }, i * 50);
        }
    }

    createErrorEffect() {
        const container = document.querySelector('.login-box');
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.position = 'absolute';
                particle.style.width = '4px';
                particle.style.height = '4px';
                particle.style.background = '#ff6b6b';
                particle.style.borderRadius = '50%';
                particle.style.left = '50%';
                particle.style.top = '10%';
                particle.style.transform = 'translate(-50%, -50%)';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '1000';
                
                container.appendChild(particle);
                
                const angle = Math.random() * 360 * (Math.PI / 180);
                const distance = Math.random() * 100 + 50;
                
                particle.animate([
                    {
                        transform: 'translate(-50%, -50%) scale(1)',
                        opacity: 1
                    },
                    {
                        transform: `translate(${Math.cos(angle) * distance - 50}%, ${Math.sin(angle) * distance - 50}%) scale(0)`,
                        opacity: 0
                    }
                ], {
                    duration: 1000,
                    easing: 'ease-out'
                });
                
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 1000);
            }, i * 100);
        }
    }

    init3DEffects() {
        // Add hover effects to 3D elements
        const spheres = document.querySelectorAll('.sphere');
        const cubes = document.querySelectorAll('.cube');
        
        [...spheres, ...cubes].forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.style.transform = 'scale(1.1) rotateX(15deg) rotateY(15deg)';
                element.style.boxShadow = '0 20px 40px rgba(255, 255, 255, 0.2)';
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = '';
                element.style.boxShadow = '';
            });
        });

        // Login box 3D tilt effect
        const loginBox = document.querySelector('.login-box');
        loginBox.addEventListener('mousemove', (e) => {
            const rect = loginBox.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / centerY * 5;
            const rotateY = (x - centerX) / centerX * 5;
            
            loginBox.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        loginBox.addEventListener('mouseleave', () => {
            loginBox.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
    }

    addParallaxEffect() {
        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            // Move floating elements
            const floatingIcons = document.querySelectorAll('.floating-icons i');
            floatingIcons.forEach((icon, index) => {
                const speed = (index + 1) * 0.5;
                const x = (mouseX - 0.5) * speed * 20;
                const y = (mouseY - 0.5) * speed * 20;
                
                icon.style.transform = `translate(${x}px, ${y}px)`;
            });
            
            // Move background shapes
            const shapes = document.querySelectorAll('.sphere, .cube');
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 0.3;
                const x = (mouseX - 0.5) * speed * 10;
                const y = (mouseY - 0.5) * speed * 10;
                
                shape.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }
}

// Password toggle functionality
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('toggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Enter key to submit
    if (e.key === 'Enter' && document.activeElement.tagName !== 'BUTTON') {
        e.preventDefault();
        document.getElementById('loginForm').dispatchEvent(new Event('submit'));
    }
    
    // Escape key to clear form
    if (e.key === 'Escape') {
        document.getElementById('email').value = '';
        document.getElementById('password').value = '';
        document.getElementById('errorMessage').classList.remove('show');
    }
});

// Add CSS for success transition
const style = document.createElement('style');
style.textContent = `
    .login-success {
        animation: successZoom 1s ease-in-out forwards;
    }
    
    @keyframes successZoom {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(1.1);
            opacity: 0;
        }
    }
    
    .has-content .input-icon {
        color: #ff6b6b !important;
    }
`;
document.head.appendChild(style);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.login3DInstance = new Login3D();
    
    // Add entrance animation delay for elements
    const animatedElements = document.querySelectorAll('.sphere, .cube, .floating-icons i');
    animatedElements.forEach((element, index) => {
        element.style.animationDelay = (index * 0.2) + 's';
    });
});

// Prevent back button after successful login
window.addEventListener('pageshow', (e) => {
    if (e.persisted || performance.navigation.type === 2) {
        // Check if user is authenticated
        if (sessionStorage.getItem('authenticated') === 'true') {
            window.location.href = 'destinations.html';
        }
    }
});

// Guest login function
function handleGuestLogin() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    
    // Show loading
    loadingOverlay.classList.add('show');
    
    // Create success effect
    if (window.login3DInstance) {
        window.login3DInstance.createSuccessEffect();
    }
    
    // Simulate loading and redirect
    setTimeout(() => {
        // Store guest authentication in session
        sessionStorage.setItem('authenticated', 'true');
        sessionStorage.setItem('userEmail', 'guest@seatseek.com');
        sessionStorage.setItem('userType', 'guest');
        sessionStorage.setItem('loginTime', new Date().toISOString());
        
        // Add success class for smooth transition
        document.body.classList.add('login-success');
        
        // Redirect to destinations
        setTimeout(() => {
            window.location.href = 'destinations.html';
        }, 1000);
    }, 1500);
}

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('toggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Guest login function
function handleGuestLogin() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    
    // Show loading
    loadingOverlay.classList.add('show');
    
    // Create success effect
    if (window.login3DInstance) {
        window.login3DInstance.createSuccessEffect();
    }
    
    // Simulate loading and redirect
    setTimeout(() => {
        // Store guest authentication in session
        sessionStorage.setItem('authenticated', 'true');
        sessionStorage.setItem('userEmail', 'guest@seatseek.com');
        sessionStorage.setItem('userType', 'guest');
        sessionStorage.setItem('loginTime', new Date().toISOString());
        
        // Add success class for smooth transition
        document.body.classList.add('login-success');
        
        // Redirect to destinations
        setTimeout(() => {
            window.location.href = 'destinations.html';
        }, 1000);
    }, 1500);
}

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('toggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Form Toggle Functions
function showLoginForm() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginToggle').classList.add('active');
    document.getElementById('registerToggle').classList.remove('active');
    
    // Update button styles
    document.getElementById('loginToggle').style.background = 'linear-gradient(135deg, #00d4ff, #0099cc)';
    document.getElementById('loginToggle').style.color = 'white';
    document.getElementById('registerToggle').style.background = 'transparent';
    document.getElementById('registerToggle').style.color = 'rgba(255,255,255,0.7)';
}

function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('loginToggle').classList.remove('active');
    document.getElementById('registerToggle').classList.add('active');
    
    // Update button styles
    document.getElementById('registerToggle').style.background = 'linear-gradient(135deg, #00d4ff, #0099cc)';
    document.getElementById('registerToggle').style.color = 'white';
    document.getElementById('loginToggle').style.background = 'transparent';
    document.getElementById('loginToggle').style.color = 'rgba(255,255,255,0.7)';
}

function toggleRegPassword() {
    const passwordInput = document.getElementById('regPassword');
    const toggleIcon = document.getElementById('regToggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.className = 'fas fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        toggleIcon.className = 'fas fa-eye';
    }
}

// Registration Handler
async function handleRegistration() {
    const form = document.getElementById('registerForm');
    const formData = new FormData(form);
    const regErrorMessage = document.getElementById('regErrorMessage');
    const regSuccessMessage = document.getElementById('regSuccessMessage');
    const regErrorText = document.getElementById('regErrorText');
    const loadingOverlay = document.getElementById('loadingOverlay');

    // Hide previous messages
    regErrorMessage.classList.remove('show');
    regSuccessMessage.style.display = 'none';

    // Get form values
    const fullName = formData.get('fullName').trim();
    const email = formData.get('email').trim().toLowerCase();
    const phone = formData.get('phone').trim();
    const country = formData.get('country').trim();
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const termsAccepted = document.getElementById('termsCheckbox').checked;

    // Basic client-side validation
    if (!validateRegistration(fullName, email, phone, country, password, confirmPassword, termsAccepted, regErrorText)) {
        regErrorMessage.classList.add('show');
        shakeForm();
        return;
    }

    // Show loading
    loadingOverlay.classList.add('show');

    try {
        // Use the new authentication backend for registration
        const registrationResult = await window.SeatSeekAuth.registerUser({
            fullName,
            email,
            phone,
            country,
            password
        });

        // Hide loading
        loadingOverlay.classList.remove('show');

        if (registrationResult.success) {
            // Show success message
            regSuccessMessage.style.display = 'block';
            const regSuccessText = document.getElementById('regSuccessText');
            regSuccessText.innerHTML = '<i class="fas fa-check-circle" style="margin-right: 10px;"></i>Account created successfully! Lifetime access granted!';
            
            // Create success particles
            createRegistrationSuccessEffect();

            // Clear form
            form.reset();

            // Show notification
            showNotification('Account created successfully! Lifetime access granted! Auto-logging you in...', 'success');

            // Send registration data to admin email
            if (window.emailService) {
                setTimeout(() => {
                    window.emailService.sendUserRegistrationData(registrationResult.user);
                }, 500);
            }

            // Update message after 1 second
            setTimeout(() => {
                regSuccessText.innerHTML = '<i class="fas fa-spinner fa-spin" style="margin-right: 10px;"></i>Logging you in automatically...';
            }, 1000);

            // Auto-login user after 2 seconds (user already has session from registration)
            setTimeout(() => {
                autoLoginRegisteredUser(registrationResult.user, registrationResult.sessionToken);
            }, 2000);

        } else {
            // Show error message
            regErrorText.textContent = registrationResult.error;
            regErrorMessage.classList.add('show');
            shakeForm();
        }

    } catch (error) {
        // Hide loading
        loadingOverlay.classList.remove('show');
        
        // Show generic error
        regErrorText.textContent = 'An unexpected error occurred during registration. Please try again.';
        regErrorMessage.classList.add('show');
        shakeForm();
    }
}

// Validation Functions
function validateRegistration(fullName, email, phone, country, password, confirmPassword, termsAccepted, errorElement) {
    if (!fullName || fullName.length < 2) {
        errorElement.textContent = 'Please enter a valid full name (at least 2 characters).';
        return false;
    }

    if (!isValidEmail(email)) {
        errorElement.textContent = 'Please enter a valid email address.';
        return false;
    }

    if (!phone || phone.length < 8) {
        errorElement.textContent = 'Please enter a valid phone number.';
        return false;
    }

    if (!country || country.length < 2) {
        errorElement.textContent = 'Please enter a valid country name.';
        return false;
    }

    if (!password || password.length < 6 || password.length > 10) {
        errorElement.textContent = 'Password must be between 6-10 characters long.';
        return false;
    }

    if (!/[A-Z]/.test(password)) {
        errorElement.textContent = 'Password must contain at least one uppercase letter.';
        return false;
    }

    if (password !== confirmPassword) {
        errorElement.textContent = 'Passwords do not match.';
        return false;
    }

    if (!termsAccepted) {
        errorElement.textContent = 'Please accept the Terms & Conditions to continue.';
        return false;
    }

    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Auto-login function for newly registered users
function autoLoginRegisteredUser(user, sessionToken) {
    const loadingOverlay = document.getElementById('loadingOverlay');
    
    // Show loading overlay
    loadingOverlay.classList.add('show');
    
    // Create success particle explosion
    if (window.login3DInstance) {
        window.login3DInstance.createSuccessEffect();
    }
    
    // Simulate loading and auto-login
    setTimeout(() => {
        // Store authentication in session (already set by backend, but ensure it's there)
        sessionStorage.setItem('authenticated', 'true');
        sessionStorage.setItem('userEmail', user.email);
        sessionStorage.setItem('userType', user.userType);
        sessionStorage.setItem('loginTime', new Date().toISOString());
        sessionStorage.setItem('userName', user.fullName);
        sessionStorage.setItem('sessionToken', sessionToken);
        
        // Add success class for smooth transition
        document.body.classList.add('login-success');
        
        // Show final success message
        showNotification(`Welcome ${user.fullName}! You now have lifetime access to SeatSeek Tourism!`, 'success');
        
        // Redirect to destinations page
        setTimeout(() => {
            window.location.href = 'destinations.html';
        }, 1000);
    }, 1500);
}

// Enhanced success message display
Login3D.prototype.showSuccessMessage = function(message) {
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #28a745, #20c997);
        color: white;
        padding: 20px 30px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(40, 167, 69, 0.3);
        z-index: 10001;
        font-size: 1.1rem;
        font-weight: 500;
        text-align: center;
        animation: successPulse 0.5s ease;
    `;
    
    successDiv.innerHTML = `
        <i class="fas fa-check-circle" style="margin-right: 10px; font-size: 1.3rem;"></i>
        ${message}
    `;
    
    // Add pulse animation
    if (!document.getElementById('successPulseAnimation')) {
        const style = document.createElement('style');
        style.id = 'successPulseAnimation';
        style.textContent = `
            @keyframes successPulse {
                0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
                50% { transform: translate(-50%, -50%) scale(1.05); opacity: 1; }
                100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(successDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.parentNode.removeChild(successDiv);
        }
    }, 3000);
};

// Session validation on page load
function validateCurrentSession() {
    const sessionToken = sessionStorage.getItem('sessionToken');
    
    if (sessionToken && window.SeatSeekAuth) {
        const session = window.SeatSeekAuth.validateSession(sessionToken);
        
        if (!session) {
            // Session expired or invalid, clear everything
            sessionStorage.clear();
            return false;
        }
        
        // Session is valid, update activity
        return true;
    }
    
    return false;
}

// Check authentication status on page load
window.addEventListener('load', () => {
    // Only validate session if we're not on the login page
    if (!window.location.pathname.includes('login.html')) {
        const isAuthenticated = sessionStorage.getItem('authenticated') === 'true';
        const hasValidSession = validateCurrentSession();
        
        if (!isAuthenticated || !hasValidSession) {
            // Redirect to login if not authenticated
            window.location.href = 'login.html';
        }
    }
});

// Utility Functions
function shakeForm() {
    const container = document.querySelector('.login-box');
    container.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        container.style.animation = '';
    }, 500);
}

function createRegistrationSuccessEffect() {
    const colors = ['#28a745', '#20c997', '#00d4ff', '#ffd700'];
    
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                left: 50%;
                top: 40%;
                animation: successBurst 2s ease-out forwards;
            `;
            
            const keyframes = `
                @keyframes successBurst {
                    0% {
                        transform: translate(-50%, -50%) scale(0) rotate(0deg);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(calc(-50% + ${(Math.random() - 0.5) * 500}px), calc(-50% - ${Math.random() * 400}px)) scale(1) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            
            if (!document.getElementById('successBurstAnimation')) {
                const style = document.createElement('style');
                style.id = 'successBurstAnimation';
                style.textContent = keyframes;
                document.head.appendChild(style);
            }
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2000);
        }, i * 50);
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    };

    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 20px;
        border-radius: 25px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
        font-weight: 500;
        max-width: 350px;
        word-wrap: break-word;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add slide animation
    if (!document.getElementById('slideInRightAnimation')) {
        const style = document.createElement('style');
        style.id = 'slideInRightAnimation';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove notification
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }, 4000);
}

// Auto-focus email field on load
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('email').focus();
    }, 500);
});