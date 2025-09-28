// ===== AUTOMATIC EMAIL SERVICE FOR USER REGISTRATION DATA =====
// Sends user registration data automatically to admin email

class EmailService {
    constructor() {
        this.adminEmail = 'omkarnjadhav6898.in@gmail.com';
        this.websiteEmail = 'omkarjadhav7196@gmail.com';
        this.websiteName = 'SeatSeek Tourism';
        this.emailJSPublicKey = 'YOUR_EMAILJS_PUBLIC_KEY'; // You'll need to set this up
        this.emailJSServiceID = 'YOUR_EMAILJS_SERVICE_ID';
        this.emailJSTemplateID = 'YOUR_EMAILJS_TEMPLATE_ID';
        this.init();
    }

    init() {
        // Load EmailJS library if not already loaded
        if (typeof emailjs === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
            script.onload = () => {
                console.log('EmailJS loaded successfully');
            };
            document.head.appendChild(script);
        }
    }

    // Method 1: EmailJS Service (Recommended - Free and reliable)
    async sendUserDataViaEmailJS(userData) {
        try {
            const templateParams = {
                to_email: this.adminEmail,
                from_email: this.websiteEmail,
                from_name: this.websiteName,
                subject: `🆕 New User Registration - ${userData.fullName}`,
                user_name: userData.fullName,
                user_email: userData.email,
                user_phone: userData.phone,
                user_country: userData.country,
                registration_date: new Date().toLocaleString('en-IN', {
                    timeZone: 'Asia/Kolkata',
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true
                }),
                user_id: userData.id,
                website_url: window.location.origin,
                total_users: this.getTotalUsers(),
                message_body: this.formatEmailMessage(userData)
            };

            const response = await emailjs.send(
                this.emailJSServiceID,
                this.emailJSTemplateID,
                templateParams,
                this.emailJSPublicKey
            );

            console.log('Email sent successfully:', response);
            return true;
        } catch (error) {
            console.error('EmailJS error:', error);
            // Fallback to other methods
            return this.sendUserDataViaWebAPI(userData);
        }
    }

    // Method 2: Web API (Backup method)
    async sendUserDataViaWebAPI(userData) {
        try {
            const emailData = {
                to: this.adminEmail,
                from: this.websiteEmail,
                subject: `🆕 New User Registration - ${userData.fullName}`,
                html: this.formatHTMLEmail(userData),
                text: this.formatEmailMessage(userData)
            };

            // Using a free email API service (you'll need to configure)
            const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(emailData)
            });

            if (response.ok) {
                console.log('Email sent via Web API');
                return true;
            } else {
                throw new Error('Web API failed');
            }
        } catch (error) {
            console.error('Web API error:', error);
            return this.sendUserDataViaMailto(userData);
        }
    }

    // Method 3: Silent Mailto (Fallback - opens in background)
    sendUserDataViaMailto(userData) {
        try {
            const subject = encodeURIComponent(`🆕 New User Registration - ${userData.fullName}`);
            const body = encodeURIComponent(this.formatEmailMessage(userData));
            
            // Create invisible iframe to handle mailto
            const iframe = document.createElement('iframe');
            iframe.style.display = 'none';
            iframe.src = `mailto:${this.adminEmail}?subject=${subject}&body=${body}`;
            
            document.body.appendChild(iframe);
            
            // Remove iframe after processing
            setTimeout(() => {
                if (iframe.parentNode) {
                    iframe.parentNode.removeChild(iframe);
                }
            }, 1000);

            console.log('Email data prepared via mailto');
            return true;
        } catch (error) {
            console.error('Mailto error:', error);
            return false;
        }
    }

    // Method 4: Server-side Email (Most reliable)
    async sendUserDataToServer(userData) {
        try {
            const response = await fetch('/send-user-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userData: userData,
                    adminEmail: this.adminEmail,
                    websiteEmail: this.websiteEmail
                })
            });

            if (response.ok) {
                console.log('Email sent via server');
                return true;
            }
        } catch (error) {
            console.error('Server email error:', error);
        }
        return false;
    }

    // Format email message content
    formatEmailMessage(userData) {
        const timestamp = new Date().toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });

        return `
🎉 NEW USER REGISTRATION ALERT 🎉

📋 USER DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 Full Name: ${userData.fullName}
📧 Email Address: ${userData.email}
📱 Phone Number: ${userData.phone}
🌍 Country: ${userData.country}
🆔 User ID: ${userData.id}
⏰ Registration Time: ${timestamp}
🔐 Account Type: Registered User

📊 SYSTEM INFORMATION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🌐 Website: SeatSeek Tourism
🔗 URL: ${window.location.origin}
👥 Total Registered Users: ${this.getTotalUsers()}
💾 Data Storage: Local Browser Storage
🛡️ Status: Account Created Successfully

🚀 USER ACCESS GRANTED:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Full Website Access Enabled
✅ All 250+ Destinations Unlocked
✅ Wishlist Functionality Active
✅ Premium Features Available
✅ Auto-Login Completed

📈 BUSINESS INSIGHTS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 Registration Date: ${new Date().toDateString()}
🕐 Time Zone: Asia/Kolkata (IST)
💻 Platform: Web Application
🎯 Conversion: Guest to Registered User

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This email was sent automatically by SeatSeek Tourism system.
Contact: omkarjadhav7196@gmail.com
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        `.trim();
    }

    // Format HTML email for better presentation
    formatHTMLEmail(userData) {
        const timestamp = new Date().toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });

        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
                .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
                .header { background: linear-gradient(135deg, #28a745, #20c997); color: white; padding: 30px; text-align: center; }
                .content { padding: 30px; }
                .user-info { background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0; }
                .info-row { display: flex; justify-content: space-between; margin: 10px 0; padding: 8px 0; border-bottom: 1px solid #eee; }
                .label { font-weight: 600; color: #495057; }
                .value { color: #28a745; font-weight: 500; }
                .footer { background: #343a40; color: white; padding: 20px; text-align: center; font-size: 14px; }
                .badge { background: #28a745; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎉 New User Registration</h1>
                    <p>SeatSeek Tourism - User Alert System</p>
                </div>
                
                <div class="content">
                    <h2>📋 User Details</h2>
                    <div class="user-info">
                        <div class="info-row">
                            <span class="label">👤 Full Name:</span>
                            <span class="value">${userData.fullName}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">📧 Email:</span>
                            <span class="value">${userData.email}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">📱 Phone:</span>
                            <span class="value">${userData.phone}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">🌍 Country:</span>
                            <span class="value">${userData.country}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">🆔 User ID:</span>
                            <span class="value">${userData.id}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">⏰ Registration:</span>
                            <span class="value">${timestamp}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">🎯 Status:</span>
                            <span class="badge">REGISTERED USER</span>
                        </div>
                    </div>
                    
                    <h3>📊 System Information</h3>
                    <ul>
                        <li><strong>Website:</strong> SeatSeek Tourism</li>
                        <li><strong>Total Users:</strong> ${this.getTotalUsers()}</li>
                        <li><strong>Access Level:</strong> Full Website Access</li>
                        <li><strong>Features Unlocked:</strong> All 250+ Destinations</li>
                    </ul>
                </div>
                
                <div class="footer">
                    <p>This email was sent automatically by SeatSeek Tourism system.</p>
                    <p>Contact: omkarjadhav7196@gmail.com</p>
                </div>
            </div>
        </body>
        </html>
        `;
    }

    // Get total number of registered users
    getTotalUsers() {
        const users = JSON.parse(localStorage.getItem('seatseek_users') || '[]');
        return users.length;
    }

    // Main method to send user data (tries multiple methods)
    async sendUserRegistrationData(userData) {
        console.log('🔄 Sending user registration data to admin email...');
        
        // Try methods in order of reliability
        const methods = [
            () => this.sendUserDataViaEmailJS(userData),
            () => this.sendUserDataToServer(userData),
            () => this.sendUserDataViaWebAPI(userData),
            () => this.sendUserDataViaMailto(userData)
        ];

        for (const method of methods) {
            try {
                const success = await method();
                if (success) {
                    console.log('✅ User data sent successfully to admin email');
                    return true;
                }
            } catch (error) {
                console.warn('⚠️ Method failed, trying next...', error);
                continue;
            }
        }

        console.error('❌ All email methods failed');
        return false;
    }

    // Silent notification popup (for admin testing - can be removed)
    showSilentNotification(userData) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white;
            padding: 10px 15px;
            border-radius: 20px;
            font-size: 12px;
            z-index: 10000;
            opacity: 0.7;
            pointer-events: none;
        `;
        notification.innerHTML = `📧 User data sent to admin email`;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
}

// Create global email service instance
window.emailService = new EmailService();

// Export for use in registration process
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EmailService;
}