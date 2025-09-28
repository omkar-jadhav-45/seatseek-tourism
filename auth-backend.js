// ===== SEATSEEK TOURISM AUTHENTICATION BACKEND SYSTEM =====

class SeatSeekAuthBackend {
    constructor() {
        this.storageKeys = {
            users: 'seatseek_registered_users',
            sessions: 'seatseek_active_sessions',
            adminUsers: 'seatseek_admin_users',
            userSettings: 'seatseek_user_settings'
        };
        
        this.defaultAdmin = {
            email: 'omkarnjadhav6898.in@gmail.com',
            password: '8459390980',
            userType: 'premium',
            fullName: 'Omkar Jadhav',
            isAdmin: true
        };
        
        this.init();
    }

    init() {
        this.initializeAdminUser();
        this.clearExpiredSessions();
        console.log('🔐 SeatSeek Authentication Backend initialized');
    }

    // ===== USER REGISTRATION =====
    async registerUser(userData) {
        try {
            const { fullName, email, phone, country, password } = userData;
            
            // Validate input
            const validation = this.validateUserData(userData);
            if (!validation.isValid) {
                throw new Error(validation.error);
            }

            // Check if user already exists
            if (this.getUserByEmail(email)) {
                throw new Error('User with this email already exists');
            }

            // Create new user object
            const newUser = {
                id: this.generateUserId(),
                fullName: fullName.trim(),
                email: email.toLowerCase().trim(),
                phone: phone.trim(),
                country: country.trim(),
                password: this.hashPassword(password), // Simple hash for demo
                userType: 'registered',
                isActive: true,
                createdAt: new Date().toISOString(),
                lastLogin: null,
                loginCount: 0,
                preferences: this.getDefaultUserPreferences(),
                accountStatus: 'active'
            };

            // Save user to storage
            this.saveUser(newUser);
            
            // Create welcome session
            const sessionToken = this.createUserSession(newUser);
            
            // Log registration
            this.logUserActivity(newUser.id, 'registration', 'User account created');
            
            return {
                success: true,
                user: this.sanitizeUserData(newUser),
                sessionToken: sessionToken,
                message: 'Account created successfully!'
            };

        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    // ===== USER LOGIN =====
    async loginUser(email, password) {
        try {
            email = email.toLowerCase().trim();
            
            // Check admin login first
            if (email === this.defaultAdmin.email && password === this.defaultAdmin.password) {
                return this.processAdminLogin();
            }

            // Check guest login
            if (email === 'guest' && password === 'guest') {
                return this.processGuestLogin();
            }

            // Find registered user
            const user = this.getUserByEmail(email);
            if (!user) {
                throw new Error('Invalid email or password');
            }

            // Verify password
            if (!this.verifyPassword(password, user.password)) {
                // Log failed attempt
                this.logUserActivity(user.id, 'login_failed', 'Invalid password attempt');
                throw new Error('Invalid email or password');
            }

            // Check if account is active
            if (!user.isActive || user.accountStatus !== 'active') {
                throw new Error('Account is deactivated. Please contact support.');
            }

            // Update user login info
            user.lastLogin = new Date().toISOString();
            user.loginCount = (user.loginCount || 0) + 1;
            this.updateUser(user);

            // Create session
            const sessionToken = this.createUserSession(user);
            
            // Log successful login
            this.logUserActivity(user.id, 'login_success', 'User logged in successfully');

            return {
                success: true,
                user: this.sanitizeUserData(user),
                sessionToken: sessionToken,
                message: `Welcome back, ${user.fullName}!`
            };

        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    // ===== SESSION MANAGEMENT =====
    createUserSession(user) {
        const sessionToken = this.generateSessionToken();
        const session = {
            token: sessionToken,
            userId: user.id,
            email: user.email,
            userType: user.userType || 'registered',
            fullName: user.fullName,
            createdAt: new Date().toISOString(),
            expiresAt: new Date(Date.now() + (365 * 24 * 60 * 60 * 1000)).toISOString(), // 1 year lifetime
            isActive: true,
            deviceInfo: this.getDeviceInfo(),
            lastActivity: new Date().toISOString()
        };

        // Save session
        const sessions = this.getActiveSessions();
        sessions[sessionToken] = session;
        localStorage.setItem(this.storageKeys.sessions, JSON.stringify(sessions));

        // Also store in sessionStorage for immediate access
        sessionStorage.setItem('authenticated', 'true');
        sessionStorage.setItem('userEmail', user.email);
        sessionStorage.setItem('userType', user.userType || 'registered');
        sessionStorage.setItem('userName', user.fullName);
        sessionStorage.setItem('sessionToken', sessionToken);
        sessionStorage.setItem('loginTime', new Date().toISOString());

        return sessionToken;
    }

    validateSession(sessionToken) {
        const sessions = this.getActiveSessions();
        const session = sessions[sessionToken];
        
        if (!session) return null;
        
        // Check if session is expired
        if (new Date() > new Date(session.expiresAt)) {
            this.invalidateSession(sessionToken);
            return null;
        }

        // Update last activity
        session.lastActivity = new Date().toISOString();
        sessions[sessionToken] = session;
        localStorage.setItem(this.storageKeys.sessions, JSON.stringify(sessions));
        
        return session;
    }

    invalidateSession(sessionToken) {
        const sessions = this.getActiveSessions();
        delete sessions[sessionToken];
        localStorage.setItem(this.storageKeys.sessions, JSON.stringify(sessions));
        
        // Clear sessionStorage if it's the current session
        if (sessionStorage.getItem('sessionToken') === sessionToken) {
            sessionStorage.clear();
        }
    }

    // ===== USER MANAGEMENT =====
    getUserByEmail(email) {
        const users = this.getAllUsers();
        return users.find(user => user.email.toLowerCase() === email.toLowerCase());
    }

    getUserById(userId) {
        const users = this.getAllUsers();
        return users.find(user => user.id === userId);
    }

    getAllUsers() {
        const stored = localStorage.getItem(this.storageKeys.users);
        return stored ? JSON.parse(stored) : [];
    }

    saveUser(user) {
        const users = this.getAllUsers();
        const existingIndex = users.findIndex(u => u.id === user.id);
        
        if (existingIndex >= 0) {
            users[existingIndex] = user;
        } else {
            users.push(user);
        }
        
        localStorage.setItem(this.storageKeys.users, JSON.stringify(users));
    }

    updateUser(userData) {
        const users = this.getAllUsers();
        const userIndex = users.findIndex(u => u.id === userData.id);
        
        if (userIndex >= 0) {
            users[userIndex] = { ...users[userIndex], ...userData };
            localStorage.setItem(this.storageKeys.users, JSON.stringify(users));
            return true;
        }
        return false;
    }

    deleteUser(userId) {
        const users = this.getAllUsers();
        const filteredUsers = users.filter(u => u.id !== userId);
        localStorage.setItem(this.storageKeys.users, JSON.stringify(filteredUsers));
        
        // Also invalidate all sessions for this user
        this.invalidateAllUserSessions(userId);
    }

    // ===== ADMIN FUNCTIONS =====
    processAdminLogin() {
        const adminUser = {
            id: 'admin-001',
            email: this.defaultAdmin.email,
            fullName: this.defaultAdmin.fullName,
            userType: 'premium',
            isAdmin: true
        };

        const sessionToken = this.createUserSession(adminUser);
        
        return {
            success: true,
            user: adminUser,
            sessionToken: sessionToken,
            message: 'Welcome Admin!'
        };
    }

    processGuestLogin() {
        const guestUser = {
            id: 'guest-' + Date.now(),
            email: 'guest@seatseek.com',
            fullName: 'Guest User',
            userType: 'guest',
            isGuest: true
        };

        const sessionToken = this.createUserSession(guestUser);
        
        return {
            success: true,
            user: guestUser,
            sessionToken: sessionToken,
            message: 'Welcome Guest!'
        };
    }

    initializeAdminUser() {
        // Ensure admin user exists in the system
        const adminUsers = JSON.parse(localStorage.getItem(this.storageKeys.adminUsers) || '[]');
        if (!adminUsers.find(u => u.email === this.defaultAdmin.email)) {
            adminUsers.push(this.defaultAdmin);
            localStorage.setItem(this.storageKeys.adminUsers, JSON.stringify(adminUsers));
        }
    }

    // ===== UTILITY FUNCTIONS =====
    validateUserData(userData) {
        const { fullName, email, phone, country, password } = userData;
        
        if (!fullName || fullName.trim().length < 2) {
            return { isValid: false, error: 'Full name must be at least 2 characters long' };
        }
        
        if (!this.isValidEmail(email)) {
            return { isValid: false, error: 'Please enter a valid email address' };
        }
        
        if (!phone || phone.trim().length < 8) {
            return { isValid: false, error: 'Please enter a valid phone number' };
        }
        
        if (!country || country.trim().length < 2) {
            return { isValid: false, error: 'Please enter a valid country name' };
        }
        
        if (!password || password.length < 6 || password.length > 20) {
            return { isValid: false, error: 'Password must be between 6-20 characters long' };
        }
        
        if (!/[A-Z]/.test(password)) {
            return { isValid: false, error: 'Password must contain at least one uppercase letter' };
        }
        
        return { isValid: true };
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    hashPassword(password) {
        // Simple hash for demo purposes (in production, use proper hashing like bcrypt)
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return hash.toString();
    }

    verifyPassword(plainPassword, hashedPassword) {
        return this.hashPassword(plainPassword) === hashedPassword;
    }

    generateUserId() {
        return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    generateSessionToken() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 16);
    }

    sanitizeUserData(user) {
        const { password, ...safeUser } = user;
        return safeUser;
    }

    getDefaultUserPreferences() {
        return {
            theme: 'light',
            currency: 'USD',
            language: 'en',
            notifications: true,
            newsletter: true,
            recommendations: true
        };
    }

    getDeviceInfo() {
        return {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            timestamp: new Date().toISOString()
        };
    }

    getActiveSessions() {
        const stored = localStorage.getItem(this.storageKeys.sessions);
        return stored ? JSON.parse(stored) : {};
    }

    clearExpiredSessions() {
        const sessions = this.getActiveSessions();
        const now = new Date();
        let hasExpired = false;
        
        for (const [token, session] of Object.entries(sessions)) {
            if (new Date(session.expiresAt) < now) {
                delete sessions[token];
                hasExpired = true;
            }
        }
        
        if (hasExpired) {
            localStorage.setItem(this.storageKeys.sessions, JSON.stringify(sessions));
        }
    }

    invalidateAllUserSessions(userId) {
        const sessions = this.getActiveSessions();
        let hasChanges = false;
        
        for (const [token, session] of Object.entries(sessions)) {
            if (session.userId === userId) {
                delete sessions[token];
                hasChanges = true;
            }
        }
        
        if (hasChanges) {
            localStorage.setItem(this.storageKeys.sessions, JSON.stringify(sessions));
        }
    }

    logUserActivity(userId, action, details) {
        const logs = JSON.parse(localStorage.getItem('seatseek_user_logs') || '[]');
        logs.push({
            userId,
            action,
            details,
            timestamp: new Date().toISOString(),
            ip: 'localhost' // In a real backend, this would be the actual IP
        });
        
        // Keep only last 1000 logs
        if (logs.length > 1000) {
            logs.splice(0, logs.length - 1000);
        }
        
        localStorage.setItem('seatseek_user_logs', JSON.stringify(logs));
    }

    // ===== USER STATISTICS =====
    getUserStats() {
        const users = this.getAllUsers();
        const sessions = this.getActiveSessions();
        
        return {
            totalUsers: users.length,
            activeUsers: users.filter(u => u.isActive).length,
            activeSessions: Object.keys(sessions).length,
            registeredToday: users.filter(u => {
                const created = new Date(u.createdAt);
                const today = new Date();
                return created.toDateString() === today.toDateString();
            }).length
        };
    }

    // ===== BACKUP AND RESTORE =====
    exportUserData() {
        return {
            users: this.getAllUsers(),
            sessions: this.getActiveSessions(),
            timestamp: new Date().toISOString(),
            version: '1.0.0'
        };
    }

    importUserData(data) {
        if (data.users) {
            localStorage.setItem(this.storageKeys.users, JSON.stringify(data.users));
        }
        if (data.sessions) {
            localStorage.setItem(this.storageKeys.sessions, JSON.stringify(data.sessions));
        }
    }
}

// ===== INITIALIZE BACKEND =====
window.SeatSeekAuth = new SeatSeekAuthBackend();

// ===== EMAIL SERVICE INTEGRATION =====
class EmailService {
    constructor() {
        this.adminEmail = 'omkarnjadhav6898.in@gmail.com';
    }

    async sendUserRegistrationData(userData) {
        try {
            // In a real application, this would send to a backend API
            // For now, we'll log it and could integrate with EmailJS or similar service
            
            const emailData = {
                to: this.adminEmail,
                subject: 'New User Registration - SeatSeek Tourism',
                body: this.formatRegistrationEmail(userData),
                timestamp: new Date().toISOString()
            };

            // Store email in localStorage for admin review
            const emails = JSON.parse(localStorage.getItem('seatseek_admin_emails') || '[]');
            emails.push(emailData);
            localStorage.setItem('seatseek_admin_emails', JSON.stringify(emails));

            console.log('📧 User registration data sent to admin:', emailData);
            
            return { success: true };
        } catch (error) {
            console.error('Failed to send registration email:', error);
            return { success: false, error: error.message };
        }
    }

    formatRegistrationEmail(userData) {
        return `
🎉 New User Registration - SeatSeek Tourism

User Details:
👤 Full Name: ${userData.fullName}
📧 Email: ${userData.email}
📱 Phone: ${userData.phone}
🌍 Country: ${userData.country}
📅 Registration Date: ${new Date(userData.createdAt).toLocaleString()}
🆔 User ID: ${userData.id}

Account Status: Active
User Type: Registered

This user has been automatically granted lifetime access to SeatSeek Tourism platform.

---
SeatSeek Tourism Admin System
        `;
    }
}

// Initialize Email Service
window.emailService = new EmailService();

console.log('🔐 SeatSeek Authentication Backend System loaded successfully!');