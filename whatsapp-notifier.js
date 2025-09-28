// ===== WHATSAPP NOTIFICATION SYSTEM =====
// WhatsApp API integration for user registration notifications

class WhatsAppNotifier {
    constructor() {
        this.adminWhatsApp = '7448124528';
        this.apiEndpoint = 'https://api.whatsapp.com/send';
        this.webhookEndpoint = 'https://graph.facebook.com/v17.0/YOUR_PHONE_NUMBER_ID/messages';
        this.accessToken = 'YOUR_WHATSAPP_BUSINESS_API_TOKEN'; // You'll need to get this from Meta Business
        this.init();
    }

    init() {
        console.log('WhatsApp Notifier initialized for admin:', this.adminWhatsApp);
    }

    // Method 1: Simple WhatsApp Web redirect (works immediately)
    sendBasicNotification(userDetails) {
        const message = this.formatUserMessage(userDetails);
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `${this.apiEndpoint}?phone=${this.adminWhatsApp}&text=${encodedMessage}`;
        
        // Open WhatsApp Web in a new tab
        window.open(whatsappUrl, '_blank');
    }

    // Method 2: WhatsApp Business API (requires setup but automatic)
    async sendBusinessAPINotification(userDetails) {
        const message = this.formatUserMessage(userDetails);
        
        try {
            const response = await fetch(this.webhookEndpoint, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.accessToken}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    messaging_product: 'whatsapp',
                    to: this.adminWhatsApp,
                    type: 'text',
                    text: {
                        preview_url: false,
                        body: message
                    }
                })
            });

            if (response.ok) {
                console.log('WhatsApp notification sent successfully');
                return true;
            } else {
                console.error('Failed to send WhatsApp notification:', response.statusText);
                return false;
            }
        } catch (error) {
            console.error('WhatsApp API error:', error);
            return false;
        }
    }

    // Method 3: Email to WhatsApp gateway (backup method)
    sendEmailToWhatsApp(userDetails) {
        const message = this.formatUserMessage(userDetails);
        const subject = '🆕 New SeatSeek Tourism Registration';
        
        // Many telecom providers offer email-to-SMS/WhatsApp gateways
        const emailGateways = [
            `${this.adminWhatsApp}@sms.gateway.com`, // Replace with your provider's gateway
            `${this.adminWhatsApp}@txt.att.net`,     // AT&T
            `${this.adminWhatsApp}@vtext.com`,       // Verizon
            `${this.adminWhatsApp}@tmomail.net`      // T-Mobile
        ];

        // Create mailto link
        const mailtoLink = `mailto:${emailGateways[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
        window.open(mailtoLink);
    }

    formatUserMessage(userDetails) {
        const timestamp = new Date().toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });

        const message = `
🌟 *SeetSeek Tourism - New User Registration* 🌟

👤 *User Details:*
• Name: ${userDetails.fullName}
• Email: ${userDetails.email}
• Phone: ${userDetails.phone}
• Country: ${userDetails.country}
• Registration Time: ${timestamp}
• User ID: ${userDetails.id}

🎯 *System Info:*
• User Type: Registered
• Platform: SeatSeek Tourism Website
• Status: Active

🚀 *Quick Actions:*
• Total Registered Users: ${this.getTotalUsers()}
• View Dashboard: https://seatseek-tourism.com/admin
• User Profile: https://seatseek-tourism.com/user/${userDetails.id}

---
SeatSeek Tourism Admin Alert System
        `.trim();

        return message;
    }

    getTotalUsers() {
        const users = JSON.parse(localStorage.getItem('seatseek_users') || '[]');
        return users.length;
    }

    // Method to show admin notification popup
    showAdminNotificationPopup(userDetails) {
        const popup = document.createElement('div');
        popup.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: linear-gradient(135deg, #25D366, #128C7E);
            color: white;
            padding: 20px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(37, 211, 102, 0.3);
            z-index: 10000;
            max-width: 350px;
            animation: slideInUp 0.5s ease;
        `;

        popup.innerHTML = `
            <div style="display: flex; align-items: center; margin-bottom: 15px;">
                <i class="fab fa-whatsapp" style="font-size: 24px; margin-right: 10px;"></i>
                <h4 style="margin: 0; color: white;">New User Registered!</h4>
            </div>
            <p style="margin: 10px 0; font-size: 14px;">
                <strong>${userDetails.fullName}</strong><br>
                📧 ${userDetails.email}<br>
                📱 ${userDetails.phone}<br>
                🌍 ${userDetails.country}
            </p>
            <div style="display: flex; gap: 10px; margin-top: 15px;">
                <button onclick="whatsappNotifier.sendBasicNotification(${JSON.stringify(userDetails).replace(/"/g, '&quot;')})" 
                        style="flex: 1; background: rgba(255,255,255,0.2); border: none; color: white; padding: 8px 12px; border-radius: 8px; cursor: pointer; font-size: 12px;">
                    📱 Send to WhatsApp
                </button>
                <button onclick="this.parentElement.parentElement.remove()" 
                        style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 8px 12px; border-radius: 8px; cursor: pointer;">
                    ✕
                </button>
            </div>
        `;

        // Add animation styles
        if (!document.getElementById('whatsappNotificationStyles')) {
            const style = document.createElement('style');
            style.id = 'whatsappNotificationStyles';
            style.textContent = `
                @keyframes slideInUp {
                    from { transform: translateY(100%); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(popup);

        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (popup.parentNode) {
                popup.style.animation = 'slideOutDown 0.5s ease';
                setTimeout(() => popup.remove(), 500);
            }
        }, 10000);
    }

    // Admin dashboard method to view all users
    generateUserReport() {
        const users = JSON.parse(localStorage.getItem('seatseek_users') || '[]');
        
        const report = `
🎯 *SeatSeek Tourism - User Report*
📅 Generated: ${new Date().toLocaleString('en-IN', {timeZone: 'Asia/Kolkata'})}

📊 *Statistics:*
• Total Users: ${users.length}
• Today's Registrations: ${this.getTodayRegistrations()}
• This Week: ${this.getWeekRegistrations()}
• This Month: ${this.getMonthRegistrations()}

👥 *Recent Users:*
${users.slice(-5).map((user, index) => `
${index + 1}. ${user.fullName}
   📧 ${user.email}
   📱 ${user.phone}
   🌍 ${user.country}
   📅 ${new Date(user.createdAt).toLocaleDateString('en-IN')}
`).join('\n')}

---
SeatSeek Tourism Admin Report
        `.trim();

        return report;
    }

    getTodayRegistrations() {
        const users = JSON.parse(localStorage.getItem('seatseek_users') || '[]');
        const today = new Date().toDateString();
        return users.filter(user => new Date(user.createdAt).toDateString() === today).length;
    }

    getWeekRegistrations() {
        const users = JSON.parse(localStorage.getItem('seatseek_users') || '[]');
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return users.filter(user => new Date(user.createdAt) >= weekAgo).length;
    }

    getMonthRegistrations() {
        const users = JSON.parse(localStorage.getItem('seatseek_users') || '[]');
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return users.filter(user => new Date(user.createdAt) >= monthAgo).length;
    }

    // Method to send weekly/daily reports
    sendPeriodicReport() {
        const report = this.generateUserReport();
        const encodedReport = encodeURIComponent(report);
        const whatsappUrl = `${this.apiEndpoint}?phone=${this.adminWhatsApp}&text=${encodedReport}`;
        window.open(whatsappUrl, '_blank');
    }
}

// Initialize WhatsApp notifier
const whatsappNotifier = new WhatsAppNotifier();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WhatsAppNotifier;
}