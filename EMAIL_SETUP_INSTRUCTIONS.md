# 📧 Email Service Setup Instructions

## Overview
Your SeatSeek Tourism website now has an **automatic email notification system** that will silently send user registration data to `omkarnjadhav6898.in@gmail.com` whenever someone creates a new account.

## 🚀 Quick Setup (5 minutes)

### Step 1: Create EmailJS Account
1. Go to [https://emailjs.com](https://emailjs.com)
2. Sign up with your email: `omkarjadhav7196@gmail.com`
3. Verify your email address

### Step 2: Set Up Email Service
1. In EmailJS dashboard, click **"Add New Service"**
2. Choose **Gmail** as your email service
3. Connect your Gmail account: `omkarjadhav7196@gmail.com`
4. Note down the **Service ID** (will look like: `service_xyz123`)

### Step 3: Create Email Template
1. Go to **"Email Templates"** in EmailJS
2. Click **"Create New Template"**
3. Use this template content:

**Subject:** `New User Registration - SeatSeek Tourism`

**Template Body:**
```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .header { background: #2c3e50; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f4f4f4; }
        .user-info { background: white; padding: 15px; border-left: 4px solid #3498db; margin: 10px 0; }
        .footer { text-align: center; padding: 10px; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <h2>🎯 New User Registration Alert</h2>
        <p>SeatSeek Tourism</p>
    </div>
    <div class="content">
        <h3>New user has registered on your website!</h3>
        <div class="user-info">
            <p><strong>👤 Name:</strong> {{user_name}}</p>
            <p><strong>📧 Email:</strong> {{user_email}}</p>
            <p><strong>📱 Phone:</strong> {{user_phone}}</p>
            <p><strong>🌍 Country:</strong> {{user_country}}</p>
            <p><strong>🆔 User ID:</strong> {{user_id}}</p>
            <p><strong>⏰ Registration Time:</strong> {{registration_time}}</p>
        </div>
        <p><em>This email was sent automatically by your SeatSeek Tourism website.</em></p>
    </div>
    <div class="footer">
        <p>SeatSeek Tourism - Automated Notification System</p>
    </div>
</body>
</html>
```

4. Set **"To Email"** to: `omkarnjadhav6898.in@gmail.com`
5. Save the template and note down the **Template ID**

### Step 4: Update Your Website Code
1. Open `email-service.js` file
2. Find these lines around line 10:
```javascript
this.emailJSPublicKey = 'YOUR_EMAILJS_PUBLIC_KEY';
this.emailJSServiceID = 'YOUR_EMAILJS_SERVICE_ID';
this.emailJSTemplateID = 'YOUR_EMAILJS_TEMPLATE_ID';
```

3. Replace with your actual values:
```javascript
this.emailJSPublicKey = 'your_actual_public_key';
this.emailJSServiceID = 'your_actual_service_id';
this.emailJSTemplateID = 'your_actual_template_id';
```

### Step 5: Get Your Public Key
1. In EmailJS dashboard, go to **"Account"** → **"API Keys"**
2. Copy your **Public Key**
3. Paste it in the code above

## 🔧 How It Works

1. **User Registration**: When someone creates an account on your website
2. **Automatic Trigger**: The system automatically captures their data
3. **Silent Sending**: Email is sent to `omkarnjadhav6898.in@gmail.com` without user knowing
4. **Professional Format**: Email includes all user details in a nice format

## 📧 What You'll Receive

Every time someone registers, you'll get an email with:
- ✅ User's full name
- ✅ Email address
- ✅ Phone number  
- ✅ Country
- ✅ Unique user ID
- ✅ Registration timestamp

## 🛠️ Troubleshooting

**If emails don't send:**
1. Check your EmailJS account is active
2. Verify Gmail is connected properly
3. Make sure template variables match exactly
4. Check browser console for any errors

**Test the system:**
1. Create a test account on your website
2. Check `omkarnjadhav6898.in@gmail.com` inbox
3. Email should arrive within 1-2 minutes

## 🎯 Current Status

✅ **Complete**: Email service code is ready  
✅ **Complete**: Integration with registration form  
✅ **Complete**: Silent operation (user unaware)  
⏳ **Pending**: EmailJS account setup (5 minutes)  

## 📞 Support

If you need help setting this up, the code is ready to work as soon as you complete the EmailJS configuration above.

---
**Note**: The user will never know their data is being sent to you - it happens completely silently in the background! 🤫