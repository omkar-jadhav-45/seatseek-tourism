// Admin Authentication System for SeatSeek Tourism
// Only authorized admin can access restricted pages

class AdminAuth {
    constructor() {
        this.adminCredentials = {
            email: 'omkarnjadhav6898.in@gmail.com',
            password: 'admin123'
        };
        this.sessionKey = 'seatseek_admin_session';
        this.init();
    }

    init() {
        // Check if current page requires admin access
        const restrictedPages = ['admin-panel.html', 'admin-dashboard.html', 'rust-dashboard.html', 'rust-tests.html'];
        const currentPage = window.location.pathname.split('/').pop();
        
        if (restrictedPages.includes(currentPage)) {
            this.checkAdminAccess();
        }
    }

    checkAdminAccess() {
        const session = this.getAdminSession();
        
        if (!session || !this.isSessionValid(session)) {
            this.showAdminLogin();
            return false;
        }
        
        // Update last activity
        this.updateSession();
        return true;
    }

    getAdminSession() {
        try {
            const sessionData = localStorage.getItem(this.sessionKey);
            return sessionData ? JSON.parse(sessionData) : null;
        } catch (error) {
            return null;
        }
    }

    isSessionValid(session) {
        const now = new Date().getTime();
        const sessionAge = now - session.timestamp;
        const maxAge = 4 * 60 * 60 * 1000; // 4 hours
        
        return session.authenticated && sessionAge < maxAge;
    }

    updateSession() {
        const session = this.getAdminSession();
        if (session) {
            session.lastActivity = new Date().getTime();
            localStorage.setItem(this.sessionKey, JSON.stringify(session));
        }
    }

    showAdminLogin() {
        // Create admin login modal
        const loginModal = document.createElement('div');
        loginModal.id = 'adminAuthModal';
        loginModal.innerHTML = `
            <div style="
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0,0,0,0.9); z-index: 99999;
                display: flex; align-items: center; justify-content: center;
                font-family: 'Poppins', sans-serif;
            ">
                <div style="
                    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
                    padding: 40px; border-radius: 20px;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
                    text-align: center; min-width: 400px;
                    border: 1px solid rgba(255,255,255,0.1);
                ">
                    <div style="color: #dea584; font-size: 4rem; margin-bottom: 20px;">🔐</div>
                    <h2 style="color: white; margin-bottom: 10px; font-size: 1.8rem;">
                        Admin Access Required
                    </h2>
                    <p style="color: rgba(255,255,255,0.7); margin-bottom: 30px;">
                        This is a restricted admin area
                    </p>
                    
                    <div style="margin-bottom: 20px; text-align: left;">
                        <label style="display: block; margin-bottom: 8px; color: white; font-weight: 500;">
                            Admin Email:
                        </label>
                        <input type="email" id="adminEmailInput" style="
                            width: 100%; padding: 12px; border: 2px solid rgba(255,255,255,0.2);
                            border-radius: 10px; font-size: 16px; background: rgba(255,255,255,0.1);
                            color: white; outline: none;
                        " placeholder="Enter admin email">
                    </div>
                    
                    <div style="margin-bottom: 30px; text-align: left;">
                        <label style="display: block; margin-bottom: 8px; color: white; font-weight: 500;">
                            Password:
                        </label>
                        <input type="password" id="adminPasswordInput" style="
                            width: 100%; padding: 12px; border: 2px solid rgba(255,255,255,0.2);
                            border-radius: 10px; font-size: 16px; background: rgba(255,255,255,0.1);
                            color: white; outline: none;
                        " placeholder="Enter password">
                    </div>
                    
                    <div style="display: flex; gap: 15px; justify-content: center;">
                        <button onclick="window.adminAuth.validateLogin()" style="
                            background: linear-gradient(45deg, #dea584, #ff6b6b);
                            color: white; border: none; padding: 15px 25px;
                            border-radius: 10px; cursor: pointer; font-weight: 600;
                            font-size: 16px; transition: all 0.3s ease;
                        " onmouseover="this.style.transform='translateY(-2px)'"
                           onmouseout="this.style.transform='translateY(0)'">
                            <i class="fas fa-sign-in-alt"></i> Access Admin Panel
                        </button>
                        <button onclick="window.adminAuth.denyAccess()" style="
                            background: rgba(255,255,255,0.1); color: white; border: 1px solid rgba(255,255,255,0.3);
                            padding: 15px 25px; border-radius: 10px; cursor: pointer;
                            font-size: 16px;
                        ">
                            Cancel
                        </button>
                    </div>
                    
                    <div id="loginError" style="
                        color: #ff6b6b; margin-top: 20px; font-size: 14px;
                        display: none;
                    "></div>
                </div>
            </div>
        `;
        
        document.body.appendChild(loginModal);
        document.getElementById('adminEmailInput').focus();
        
        // Add enter key support
        ['adminEmailInput', 'adminPasswordInput'].forEach(id => {
            document.getElementById(id).addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.validateLogin();
            });
        });
    }

    validateLogin() {
        const email = document.getElementById('adminEmailInput').value.trim();
        const password = document.getElementById('adminPasswordInput').value;
        const errorDiv = document.getElementById('loginError');
        
        // Clear previous errors
        errorDiv.style.display = 'none';
        
        if (email !== this.adminCredentials.email) {
            this.showError('Invalid admin email address');
            return;
        }
        
        if (password !== this.adminCredentials.password) {
            this.showError('Invalid password');
            return;
        }
        
        // Create admin session
        const session = {
            authenticated: true,
            email: email,
            timestamp: new Date().getTime(),
            lastActivity: new Date().getTime()
        };
        
        localStorage.setItem(this.sessionKey, JSON.stringify(session));
        
        // Remove login modal
        document.getElementById('adminAuthModal').remove();
        
        // Show success notification
        this.showSuccessNotification();
        
        // Reload page to show admin content
        window.location.reload();
    }

    showError(message) {
        const errorDiv = document.getElementById('loginError');
        errorDiv.textContent = '❌ ' + message;
        errorDiv.style.display = 'block';
        
        // Shake animation
        const modal = document.querySelector('#adminAuthModal > div');
        modal.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            modal.style.animation = '';
        }, 500);
    }

    showSuccessNotification() {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed; top: 20px; right: 20px;
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white; padding: 20px; border-radius: 10px;
            box-shadow: 0 10px 30px rgba(40, 167, 69, 0.3);
            z-index: 100000; font-weight: 500;
        `;
        notification.innerHTML = `
            <i class="fas fa-shield-check"></i> 
            Admin Access Granted
            <br><small>Welcome to Admin Panel</small>
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }

    denyAccess() {
        alert('Access to admin panel cancelled');
        window.location.href = 'index.html';
    }

    logout() {
        if (confirm('Are you sure you want to logout from admin panel?')) {
            localStorage.removeItem(this.sessionKey);
            alert('Admin logged out successfully');
            window.location.href = 'index.html';
        }
    }

    isAdminAuthenticated() {
        const session = this.getAdminSession();
        return session && this.isSessionValid(session);
    }

    getAdminInfo() {
        const session = this.getAdminSession();
        if (session && this.isSessionValid(session)) {
            return {
                email: session.email,
                loginTime: new Date(session.timestamp).toLocaleString(),
                lastActivity: new Date(session.lastActivity).toLocaleString()
            };
        }
        return null;
    }
}

// Add shake animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    input:focus {
        border-color: #dea584 !important;
        box-shadow: 0 0 0 3px rgba(222, 165, 132, 0.2) !important;
    }
`;
document.head.appendChild(style);

// Initialize admin authentication
window.adminAuth = new AdminAuth();

// Global admin functions
window.adminLogout = () => window.adminAuth.logout();
window.isAdminAuth = () => window.adminAuth.isAdminAuthenticated();