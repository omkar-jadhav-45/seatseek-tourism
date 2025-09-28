class TourismChatbot {
    constructor() {
        this.initializeElements();
        this.initializeEventListeners();
        this.conversationHistory = [];
        this.sessionId = null;
        this.apiBaseUrl = 'http://localhost:5000/api';
        this.initializeSession();
    }

    initializeElements() {
        this.chatbotToggle = document.getElementById('chatbotToggle');
        this.chatbotContainer = document.getElementById('chatbotContainer');
        this.chatbotMessages = document.getElementById('chatbotMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendMessage');
        this.minimizeButton = document.getElementById('minimizeChat');
        this.closeButton = document.getElementById('closeChat');
        this.quickReplies = document.getElementById('quickReplies');
    }

    initializeEventListeners() {
        this.chatbotToggle.addEventListener('click', () => this.toggleChatbot());
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        this.minimizeButton.addEventListener('click', () => this.minimizeChatbot());
        this.closeButton.addEventListener('click', () => this.closeChatbot());
        
        // Quick reply buttons
        this.quickReplies.addEventListener('click', (e) => {
            if (e.target.classList.contains('quick-reply-btn')) {
                const message = e.target.getAttribute('data-message');
                this.sendUserMessage(message, true);
            }
        });
    }

    async initializeSession() {
        try {
            const response = await fetch(`${this.apiBaseUrl}/chat/start`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userInfo: {
                        name: 'Guest User',
                        ipAddress: 'unknown'
                    }
                })
            });

            const data = await response.json();
            if (data.success) {
                this.sessionId = data.data.sessionId;
                console.log('Chat session initialized:', this.sessionId);
                
                // Display initial bot message
                if (data.data.conversation && data.data.conversation.length > 0) {
                    const initialMessage = data.data.conversation[0];
                    this.displayInitialMessage(initialMessage.content);
                }
            } else {
                console.error('Failed to initialize chat session:', data.message);
                this.displayFallbackWelcome();
            }
        } catch (error) {
            console.error('Error initializing chat session:', error);
            this.displayFallbackWelcome();
        }
    }

    displayInitialMessage(content) {
        // Clear existing messages except the initial one
        const existingMessages = this.chatbotMessages.querySelectorAll('.message');
        existingMessages.forEach(msg => msg.remove());
        
        // Add the server's welcome message
        this.addMessage(content, 'bot');
    }

    displayFallbackWelcome() {
        const welcomeMessage = `Hello! Welcome to SeatSeek Tourism! 🌍

I'm here to help you plan your perfect adventure. You can ask me about:
• 🏔️ Tour destinations
• 💰 Pricing information  
• 📅 Booking assistance
• 🎒 Travel tips
• 📞 Contact details

How can I assist you today?`;
        
        this.addMessage(welcomeMessage, 'bot');
    }

    toggleChatbot() {
        this.chatbotContainer.classList.toggle('active');
        if (this.chatbotContainer.classList.contains('active')) {
            this.messageInput.focus();
        }
    }

    minimizeChatbot() {
        this.chatbotContainer.classList.remove('active');
    }

    closeChatbot() {
        this.chatbotContainer.classList.remove('active');
    }

    sendMessage() {
        const message = this.messageInput.value.trim();
        if (message) {
            this.sendUserMessage(message, false);
            this.messageInput.value = '';
        }
    }

    async sendUserMessage(message, isQuickReply = false) {
        this.addMessage(message, 'user');
        this.conversationHistory.push({ type: 'user', message });
        
        // Show typing indicator
        this.showTypingIndicator();
        
        try {
            // Send message to backend API
            const response = await this.sendMessageToAPI(message, isQuickReply);
            this.hideTypingIndicator();
            
            if (response.success) {
                this.addMessage(response.data.response, 'bot');
                this.conversationHistory.push({ type: 'bot', message: response.data.response });
                
                // Update quick replies if available
                if (response.data.suggestions && response.data.suggestions.length > 0) {
                    this.updateQuickReplies(response.data.suggestions);
                }
            } else {
                throw new Error(response.message || 'Failed to get response');
            }
        } catch (error) {
            this.hideTypingIndicator();
            console.error('Error sending message:', error);
            
            // Show error message
            const errorMessage = "I apologize, but I'm having trouble processing your request right now. Please try again or contact our support team at omkarnjadhav6898.in@gmail.com or 1800 22 0000.";
            this.addMessage(errorMessage, 'bot');
            this.conversationHistory.push({ type: 'bot', message: errorMessage });
        }
    }

    async sendMessageToAPI(message, isQuickReply) {
        if (!this.sessionId) {
            throw new Error('No active chat session');
        }

        const response = await fetch(`${this.apiBaseUrl}/chat/message`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                sessionId: this.sessionId,
                message: message,
                quickReply: isQuickReply
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    }

    addMessage(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'message-avatar';
        avatarDiv.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = this.formatMessage(message);
        
        messageDiv.appendChild(avatarDiv);
        messageDiv.appendChild(contentDiv);
        
        this.chatbotMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    formatMessage(message) {
        // Convert markdown-style formatting to HTML
        return message
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>')
            .replace(/•/g, '&bull;');
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-message';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        this.chatbotMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const typingMessage = this.chatbotMessages.querySelector('.typing-message');
        if (typingMessage) {
            typingMessage.remove();
        }
    }

    updateQuickReplies(suggestions) {
        // Clear existing quick replies
        this.quickReplies.innerHTML = '';
        
        // Add new suggestions
        suggestions.forEach(suggestion => {
            const button = document.createElement('button');
            button.className = 'quick-reply-btn';
            button.setAttribute('data-message', suggestion);
            button.textContent = suggestion;
            this.quickReplies.appendChild(button);
        });
    }

    scrollToBottom() {
        this.chatbotMessages.scrollTop = this.chatbotMessages.scrollHeight;
    }

    // Method to end chat session when closing
    async endChatSession() {
        if (this.sessionId) {
            try {
                await fetch(`${this.apiBaseUrl}/chat/end/${this.sessionId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    }
                });
            } catch (error) {
                console.error('Error ending chat session:', error);
            }
        }
    }
}

// Initialize the chatbot when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TourismChatbot();
});

// Add pulse animation to chat toggle button
document.addEventListener('DOMContentLoaded', () => {
    setInterval(() => {
        const toggle = document.getElementById('chatbotToggle');
        if (toggle && !document.getElementById('chatbotContainer').classList.contains('active')) {
            toggle.style.animation = 'pulse 2s infinite';
            setTimeout(() => {
                toggle.style.animation = '';
            }, 2000);
        }
    }, 10000);
});

// CSS animation for pulse effect
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Handle page unload to end chat session
window.addEventListener('beforeunload', () => {
    if (window.chatbot) {
        window.chatbot.endChatSession();
    }
});