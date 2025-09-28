// Tourism Chatbot - Simple and Clean Implementation
class TourismChatbot {
    constructor() {
        this.conversationHistory = [];
        this.isInitialized = false;
    }
    
    init() {
        if (this.isInitialized) return;
        this.isInitialized = true;
        console.log('Tourism Chatbot initialized successfully');
    }
    
    sendUserMessage(message) {
        this.conversationHistory.push({ type: 'user', message });
        return this.generateResponse(message);
    }
    
    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Beach destinations
        if (message.includes('beach') || message.includes('ocean') || message.includes('sea')) {
            return '🏖️ I recommend beautiful beach destinations like Maldives, Bali, Santorini, or Phuket! Each offers crystal clear waters and amazing experiences.';
        }
        
        // Mountain destinations
        if (message.includes('mountain') || message.includes('hiking') || message.includes('adventure')) {
            return '⛰️ For mountain adventures, check out the Swiss Alps, Mount Fuji, Himalayas, or Patagonia! Perfect for hiking and breathtaking views.';
        }
        
        // City destinations
        if (message.includes('city') || message.includes('urban') || message.includes('culture')) {
            return '🏙️ Great city destinations include Tokyo, Paris, New York, Barcelona, and Rome! Each offers unique culture and attractions.';
        }
        
        // Budget destinations
        if (message.includes('budget') || message.includes('cheap') || message.includes('affordable')) {
            return '💰 Budget-friendly destinations include Vietnam, India, Thailand, and Eastern Europe. Great value with amazing experiences!';
        }
        
        // Romantic destinations
        if (message.includes('romantic') || message.includes('couple') || message.includes('honeymoon')) {
            return '💕 Perfect romantic destinations: Paris, Santorini, Venice, Bali, and Maldives. Ideal for couples and unforgettable memories!';
        }
        
        // Family destinations
        if (message.includes('family') || message.includes('kids') || message.includes('children')) {
            return '👨‍👩‍👧‍👦 Family-friendly destinations: Orlando (Disney World), Japan, Singapore, and Gold Coast Australia. Fun for all ages!';
        }
        
        // Default response
        return '🌍 Thanks for your question! I can help you discover amazing destinations from our collection of 250+ places worldwide. Try asking about beaches, mountains, cities, or budget options!';
    }
    
    addToConversation(userMessage, botResponse) {
        this.conversationHistory.push(
            { type: 'user', message: userMessage },
            { type: 'bot', message: botResponse }
        );
    }
    
    getConversationHistory() {
        return this.conversationHistory;
    }
    
    clearHistory() {
        this.conversationHistory = [];
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (typeof window !== 'undefined') {
        window.tourismChatbot = new TourismChatbot();
        window.tourismChatbot.init();
        console.log('Tourism Chatbot ready for use!');
    }
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TourismChatbot;
}