// Admin Navigation System for SeatSeek Tourism Admin Panel

class AdminNavigation {
    constructor() {
        this.currentPage = window.location.pathname.split('/').pop();
        this.init();
    }

    init() {
        if (window.adminAuth && window.adminAuth.isAdminAuthenticated()) {
            this.createAdminNavigation();
            this.addAdminStyles();
        }
    }

    createAdminNavigation() {
        const nav = document.createElement('div');
        nav.id = 'adminNavigation';
        nav.innerHTML = `
            <div style="
                position: fixed; top: 0; left: 0; right: 0; z-index: 9999;
                background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
                padding: 15px 30px; box-shadow: 0 5px 20px rgba(0,0,0,0.3);
                border-bottom: 2px solid rgba(222, 165, 132, 0.3);
            ">
                <div style="display: flex; justify-content: space-between; align-items: center; max-width: 1400px; margin: 0 auto;">
                    
                    <!-- Admin Brand -->
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <div style="color: #dea584; font-size: 2rem;">🛡️</div>
                        <div>
                            <h3 style="color: white; margin: 0; font-size: 1.3rem;">SeatSeek Admin Panel</h3>
                            <small style="color: rgba(255,255,255,0.7); font-size: 0.8rem;" id="adminUserInfo">Loading...</small>
                        </div>
                    </div>

                    <!-- Navigation Links -->
                    <div style="display: flex; gap: 10px; align-items: center;">
                        ${this.createNavLink('admin-dashboard.html', '👥', 'User Management')}
                        ${this.createNavLink('rust-dashboard.html', '🦀', 'Performance')}
                        ${this.createNavLink('rust-tests.html', '🧪', 'System Tests')}
                    </div>

                    <!-- Admin Actions -->
                    <div style="display: flex; gap: 10px; align-items: center;">
                        <a href="index.html" style="
                            background: rgba(255,255,255,0.1); color: white; padding: 8px 15px;
                            border-radius: 8px; text-decoration: none; font-size: 0.9rem;
                            border: 1px solid rgba(255,255,255,0.2); transition: all 0.3s ease;
                        " onmouseover="this.style.background='rgba(255,255,255,0.2)'"
                           onmouseout="this.style.background='rgba(255,255,255,0.1)'">
                            <i class="fas fa-home"></i> Home
                        </a>
                        <button onclick="adminLogout()" style="
                            background: linear-gradient(45deg, #dc3545, #c82333);
                            color: white; border: none; padding: 8px 15px;
                            border-radius: 8px; cursor: pointer; font-size: 0.9rem;
                            transition: all 0.3s ease;
                        " onmouseover="this.style.transform='translateY(-1px)'"
                           onmouseout="this.style.transform='translateY(0)'">
                            <i class="fas fa-sign-out-alt"></i> Logout
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertBefore(nav, document.body.firstChild);
        this.updateAdminInfo();
        
        // Add top padding to main content
        document.body.style.paddingTop = '80px';
    }

    createNavLink(href, icon, label) {
        const isActive = this.currentPage === href;
        const activeStyle = isActive ? 
            'background: rgba(222, 165, 132, 0.2); border-color: #dea584;' : 
            'background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.1);';
        
        return `
            <a href="${href}" style="
                ${activeStyle}
                color: white; padding: 10px 15px; border-radius: 8px;
                text-decoration: none; font-size: 0.9rem; font-weight: 500;
                border: 1px solid; transition: all 0.3s ease;
                display: flex; align-items: center; gap: 8px;
            " onmouseover="if(this.href.split('/').pop() !== '${this.currentPage}') this.style.background='rgba(255,255,255,0.1)'"
               onmouseout="if(this.href.split('/').pop() !== '${this.currentPage}') this.style.background='rgba(255,255,255,0.05)'">
                <span style="font-size: 1.2rem;">${icon}</span>
                ${label}
            </a>
        `;
    }

    updateAdminInfo() {
        const adminInfo = window.adminAuth.getAdminInfo();
        if (adminInfo) {
            document.getElementById('adminUserInfo').textContent = 
                `Logged in as: ${adminInfo.email} • ${adminInfo.loginTime}`;
        }
    }

    addAdminStyles() {
        const style = document.createElement('style');
        style.id = 'adminNavigationStyles';
        style.textContent = `
            /* Admin Navigation Responsive Styles */
            @media (max-width: 768px) {
                #adminNavigation > div {
                    flex-direction: column !important;
                    gap: 15px !important;
                    padding: 15px !important;
                }
                
                #adminNavigation h3 {
                    font-size: 1.1rem !important;
                }
                
                #adminNavigation small {
                    font-size: 0.7rem !important;
                }
                
                body {
                    padding-top: 120px !important;
                }
            }
            
            @media (max-width: 480px) {
                #adminNavigation a, #adminNavigation button {
                    font-size: 0.8rem !important;
                    padding: 8px 12px !important;
                }
                
                body {
                    padding-top: 140px !important;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize admin navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait for admin auth to be ready
    setTimeout(() => {
        if (window.adminAuth && window.adminAuth.isAdminAuthenticated()) {
            window.adminNav = new AdminNavigation();
        }
    }, 100);
});