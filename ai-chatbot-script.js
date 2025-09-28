// ===== AI CHATBOT SCRIPT WITH FULL DESTINATION DATABASE ACCESS =====

class AITravelAssistant {
    constructor() {
        this.destinations = [];
        this.userPreferences = {};
        this.conversationHistory = [];
        this.isTyping = false;
        this.databaseLoaded = false;
        
        this.init();
    }

    async init() {
        // Check authentication
        if (!this.checkAuth()) {
            window.location.href = 'login.html';
            return;
        }

        // Load destinations database
        await this.loadDestinationsDatabase();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Initialize UI
        this.updateDatabaseStatus();
        this.setupNavigationInteraction();
        
        console.log('🤖 AI Travel Assistant initialized with', this.destinations.length, 'destinations');
    }

    checkAuth() {
        const authenticated = sessionStorage.getItem('authenticated');
        const userEmail = sessionStorage.getItem('userEmail');
        
        if (authenticated === 'true' && userEmail) {
            document.getElementById('userEmail').textContent = userEmail;
            return true;
        }
        return false;
    }

    async loadDestinationsDatabase() {
        // Load destinations from the main destinations script
        try {
            // Create instance of DestinationsApp to get data
            const tempApp = new DestinationsApp();
            // Wait for destinations to load
            await new Promise(resolve => {
                const checkLoaded = () => {
                    if (tempApp.destinations && tempApp.destinations.length > 0) {
                        this.destinations = [...tempApp.destinations];
                        this.databaseLoaded = true;
                        resolve();
                    } else {
                        setTimeout(checkLoaded, 100);
                    }
                };
                checkLoaded();
            });
            
            console.log('✅ Database loaded:', this.destinations.length, 'destinations');
        } catch (error) {
            console.error('❌ Error loading destinations database:', error);
            this.showError('Failed to load destinations database');
        }
    }

    setupEventListeners() {
        const chatInput = document.getElementById('chatInput');
        const sendBtn = document.getElementById('sendBtn');

        // Enter key to send message
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Auto-resize input and suggestions
        chatInput.addEventListener('input', () => {
            this.handleInputChange();
        });

        // Send button click
        sendBtn.addEventListener('click', () => {
            this.sendMessage();
        });

        // Setup navigation logout
        window.logout = () => {
            sessionStorage.clear();
            window.location.href = 'login.html';
        };
    }

    setupNavigationInteraction() {
        // Add navigation hover effects
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                if (!link.classList.contains('active')) {
                    link.style.transform = 'translateY(-2px)';
                }
            });
            link.addEventListener('mouseleave', () => {
                link.style.transform = 'translateY(0)';
            });
        });
    }

    handleInputChange() {
        const input = document.getElementById('chatInput').value;
        const suggestionsContainer = document.getElementById('inputSuggestions');
        
        if (input.length > 2) {
            const suggestions = this.generateInputSuggestions(input);
            this.displayInputSuggestions(suggestions);
        } else {
            suggestionsContainer.innerHTML = '';
        }
    }

    generateInputSuggestions(input) {
        const keywords = input.toLowerCase().split(' ');
        const suggestions = [];
        
        // Search destinations for matches
        this.destinations.forEach(dest => {
            const searchText = `${dest.name} ${dest.country} ${dest.continent} ${dest.category} ${dest.tags.join(' ')}`.toLowerCase();
            
            if (keywords.some(keyword => searchText.includes(keyword))) {
                suggestions.push(`Tell me about ${dest.name}`);
                suggestions.push(`Show ${dest.name} photos and details`);
                if (suggestions.length >= 4) return;
            }
        });

        return suggestions.slice(0, 4);
    }

    displayInputSuggestions(suggestions) {
        const container = document.getElementById('inputSuggestions');
        container.innerHTML = suggestions.map(suggestion => 
            `<div class="input-suggestion" onclick="aiAssistant.selectSuggestion('${suggestion}')">${suggestion}</div>`
        ).join('');
    }

    selectSuggestion(suggestion) {
        document.getElementById('chatInput').value = suggestion;
        document.getElementById('inputSuggestions').innerHTML = '';
        this.sendMessage();
    }

    async sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message || this.isTyping) return;

        // Add user message
        this.addMessage(message, 'user');
        input.value = '';
        document.getElementById('inputSuggestions').innerHTML = '';

        // Hide quick suggestions after first message
        document.getElementById('quickSuggestions').style.display = 'none';

        // Process message with AI
        await this.processAIResponse(message);
    }

    sendQuickMessage(message) {
        document.getElementById('chatInput').value = message;
        this.sendMessage();
    }

    async processAIResponse(userMessage) {
        this.showTyping(true);
        
        // Simulate AI processing time
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
        
        const response = this.generateAIResponse(userMessage);
        
        this.showTyping(false);
        this.addMessage(response.text, 'bot', response.destinations);
        
        // Show destination preview if applicable
        if (response.destinations && response.destinations.length > 0) {
            this.showDestinationPreview(response.destinations[0]);
        }
    }

    generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        let matchedDestinations = [];
        let responseText = '';

        // Parse user intent and search destinations
        if (message.includes('beach') || message.includes('ocean') || message.includes('sea')) {
            matchedDestinations = this.findDestinations({category: 'Beach', tags: ['Beach', 'Tropical', 'Ocean']});
            responseText = `🏖️ I found ${matchedDestinations.length} amazing beach destinations for you! Here are the best ones with complete details:`;
        } 
        else if (message.includes('adventure') || message.includes('hiking') || message.includes('mountain')) {
            matchedDestinations = this.findDestinations({category: 'Adventure', tags: ['Adventure', 'Hiking', 'Mountain']});
            responseText = `🏔️ Perfect! I found ${matchedDestinations.length} thrilling adventure destinations with full details and photos:`;
        }
        else if (message.includes('romantic') || message.includes('couple') || message.includes('honeymoon')) {
            matchedDestinations = this.findDestinations({tags: ['Romance', 'Romantic'], rating: 4.5});
            responseText = `💕 Here are ${matchedDestinations.length} incredibly romantic destinations perfect for couples, with all photos and details:`;
        }
        else if (message.includes('budget') || message.includes('cheap') || message.includes('affordable')) {
            matchedDestinations = this.findDestinations({maxCost: 100});
            responseText = `💰 Great choice! I found ${matchedDestinations.length} budget-friendly destinations under $100 with complete information:`;
        }
        else if (message.includes('family') || message.includes('kids') || message.includes('children')) {
            matchedDestinations = this.findDestinations({tags: ['Family', 'Family-friendly'], category: 'City'});
            responseText = `👨‍👩‍👧‍👦 Excellent! Here are ${matchedDestinations.length} family-friendly destinations with all details and photos:`;
        }
        else if (message.includes('historical') || message.includes('history') || message.includes('culture')) {
            matchedDestinations = this.findDestinations({category: 'Historical', tags: ['Historical', 'Cultural', 'UNESCO']});
            responseText = `🏛️ Fascinating! I found ${matchedDestinations.length} historical and cultural destinations with complete details:`;
        }
        else if (message.includes('show') || message.includes('tell me about')) {
            // Extract destination name
            const destinationName = this.extractDestinationName(message);
            if (destinationName) {
                matchedDestinations = this.destinations.filter(dest => 
                    dest.name.toLowerCase().includes(destinationName.toLowerCase())
                );
                if (matchedDestinations.length > 0) {
                    responseText = `📍 Here's everything about ${matchedDestinations[0].name} with complete details and photos:`;
                } else {
                    responseText = `I couldn't find a destination matching "${destinationName}". Let me show you some popular alternatives:`;
                    matchedDestinations = this.getPopularDestinations(5);
                }
            }
        }
        else {
            // General recommendation
            matchedDestinations = this.getPopularDestinations(6);
            responseText = `🌟 Based on your query, here are some top-rated destinations with full details and photos:`;
        }

        // Sort by rating and popularity
        matchedDestinations = matchedDestinations
            .sort((a, b) => (b.rating * b.popularity) - (a.rating * a.popularity))
            .slice(0, 6);

        return {
            text: responseText,
            destinations: matchedDestinations
        };
    }

    findDestinations(criteria) {
        return this.destinations.filter(dest => {
            // Category filter
            if (criteria.category && dest.category !== criteria.category) {
                return false;
            }
            
            // Tags filter
            if (criteria.tags && !criteria.tags.some(tag => 
                dest.tags.some(destTag => destTag.toLowerCase().includes(tag.toLowerCase()))
            )) {
                return false;
            }
            
            // Rating filter
            if (criteria.rating && dest.rating < criteria.rating) {
                return false;
            }
            
            // Cost filter
            if (criteria.maxCost) {
                const costMatch = dest.cost.match(/\$(\d+)-\$?(\d+)/);
                if (costMatch) {
                    const minCost = parseInt(costMatch[1]);
                    if (minCost > criteria.maxCost) {
                        return false;
                    }
                }
            }
            
            return true;
        });
    }

    extractDestinationName(message) {
        // Simple extraction - look for destination names in the message
        const words = message.split(' ');
        for (let dest of this.destinations) {
            if (message.includes(dest.name.toLowerCase())) {
                return dest.name;
            }
        }
        return null;
    }

    getPopularDestinations(count = 5) {
        return this.destinations
            .filter(dest => dest.featured || dest.rating >= 4.5)
            .sort((a, b) => b.popularity - a.popularity)
            .slice(0, count);
    }

    addMessage(text, sender, destinations = null) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const currentTime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        if (sender === 'user') {
            messageDiv.innerHTML = `
                <div class="message-content">
                    <div class="message-text">${text}</div>
                    <div class="message-time">${currentTime}</div>
                </div>
                <div class="message-avatar">
                    <i class="fas fa-user"></i>
                </div>
            `;
        } else {
            let destinationsHTML = '';
            if (destinations && destinations.length > 0) {
                destinationsHTML = `
                    <div class="destination-results">
                        ${destinations.map(dest => this.createDestinationCard(dest)).join('')}
                    </div>
                `;
            }
            
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <div class="message-text">${text}</div>
                    ${destinationsHTML}
                    <div class="message-time">${currentTime}</div>
                </div>
            `;
        }
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Animate new message
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateY(20px)';
        setTimeout(() => {
            messageDiv.style.transition = 'all 0.3s ease';
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0)';
        }, 100);
    }

    createDestinationCard(destination) {
        const stars = this.generateStars(destination.rating);
        const mainImage = destination.image || destination.gallery?.[0] || 'image/slide-1.jpeg';
        
        // Generate cuisine preview
        let cuisinePreview = '';
        if (destination.cuisine && destination.cuisine.length > 0) {
            cuisinePreview = `
                <div class="cuisine-preview">
                    <i class="fas fa-utensils"></i>
                    <span>${destination.cuisine.slice(0, 2).join(', ')}${destination.cuisine.length > 2 ? '...' : ''}</span>
                </div>
            `;
        }
        
        return `
            <div class="ai-destination-card" onclick="aiAssistant.showDestinationDetails(${destination.id})">
                <div class="destination-image-container">
                    <img src="${mainImage}" alt="${destination.name}" class="destination-image">
                    ${destination.gallery && destination.gallery.length > 1 ? `<div class="gallery-indicator"><i class="fas fa-images"></i> ${destination.gallery.length}</div>` : ''}
                    <div class="destination-rating">
                        <div class="stars">${stars}</div>
                        <span>${destination.rating}</span>
                    </div>
                </div>
                <div class="destination-info">
                    <h4 class="destination-name">${destination.name}</h4>
                    <p class="destination-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${destination.country}, ${destination.continent}
                    </p>
                    <p class="destination-description">${destination.shortDescription || destination.description}</p>
                    ${cuisinePreview}
                    <div class="destination-tags">
                        ${destination.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <div class="destination-meta">
                        <span class="price">${destination.cost}</span>
                        <span class="duration">${destination.duration}</span>
                        ${destination.popularity ? `<span class="popularity">Popular: ${destination.popularity}/5</span>` : ''}
                    </div>
                    <button class="view-details-btn" onclick="event.stopPropagation(); aiAssistant.showDestinationDetails(${destination.id})">
                        <i class="fas fa-eye"></i> View Full Details
                    </button>
                </div>
            </div>
        `;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        
        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        
        return stars;
    }

    switchMainImage(imageSrc) {
        const mainImage = document.getElementById('mainPreviewImage');
        const galleryImages = document.querySelectorAll('.gallery-image');
        
        if (mainImage) {
            mainImage.src = imageSrc;
            
            // Update active gallery image
            galleryImages.forEach(img => {
                img.classList.remove('active');
                if (img.src === imageSrc) {
                    img.classList.add('active');
                }
            });
        }
    }

    showDestinationDetails(destinationId) {
        const destination = this.destinations.find(dest => dest.id === destinationId);
        if (destination) {
            this.showDestinationPreview(destination);
        }
    }

    showDestinationPreview(destination) {
        const previewPanel = document.getElementById('destinationPreview');
        const previewContent = document.getElementById('previewContent');
        
        // Generate gallery HTML
        let galleryHTML = '';
        if (destination.gallery && destination.gallery.length > 0) {
            galleryHTML = `
                <div class="preview-gallery">
                    ${destination.gallery.map((img, index) => 
                        `<img src="${img}" alt="${destination.name} ${index + 1}" 
                         class="gallery-image ${index === 0 ? 'active' : ''}" 
                         onclick="aiAssistant.switchMainImage('${img}')">`
                    ).join('')}
                </div>
            `;
        }
        
        // Generate cuisine HTML
        let cuisineHTML = '';
        if (destination.cuisine && destination.cuisine.length > 0) {
            cuisineHTML = `
                <div class="preview-section">
                    <h4><i class="fas fa-utensils"></i> Local Cuisine</h4>
                    <div class="cuisine-tags">
                        ${destination.cuisine.map(dish => `<span class="cuisine-tag">${dish}</span>`).join('')}
                    </div>
                </div>
            `;
        }
        
        // Generate activities HTML
        let activitiesHTML = '';
        if (destination.activities && Array.isArray(destination.activities)) {
            activitiesHTML = `
                <div class="preview-section">
                    <h4><i class="fas fa-hiking"></i> Activities</h4>
                    <div class="activity-list">
                        ${destination.activities.map(activity => `<span class="activity-item">${activity}</span>`).join('')}
                    </div>
                </div>
            `;
        }
        
        // Generate highlights HTML
        let highlightsHTML = '';
        if (destination.highlights && destination.highlights.length > 0) {
            highlightsHTML = `
                <div class="preview-highlights">
                    <h4><i class="fas fa-star"></i> Highlights</h4>
                    <ul>
                        ${destination.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        
        previewContent.innerHTML = `
            <div class="preview-destination">
                <div class="preview-image">
                    <img id="mainPreviewImage" src="${destination.image || destination.gallery?.[0] || 'image/slide-1.jpeg'}" alt="${destination.name}">
                    ${destination.gallery && destination.gallery.length > 1 ? `<div class="gallery-indicator"><i class="fas fa-images"></i> ${destination.gallery.length}</div>` : ''}
                    <div class="preview-rating">
                        <div class="stars">${this.generateStars(destination.rating)}</div>
                        <span class="rating-text">${destination.rating}/5</span>
                    </div>
                </div>
                
                ${galleryHTML}
                
                <div class="preview-details">
                    <h3 class="preview-title">${destination.name}</h3>
                    <p class="preview-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${destination.country}, ${destination.continent}
                    </p>
                    <div class="preview-tags">
                        ${destination.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <p class="preview-description">${destination.description}</p>
                    
                    ${cuisineHTML}
                    ${activitiesHTML}
                    ${highlightsHTML}
                    
                    <div class="preview-info-grid">
                        <div class="info-item">
                            <i class="fas fa-dollar-sign"></i>
                            <span class="info-label">Cost</span>
                            <span class="info-value">${destination.cost}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-clock"></i>
                            <span class="info-label">Duration</span>
                            <span class="info-value">${destination.duration}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-calendar"></i>
                            <span class="info-label">Best Time</span>
                            <span class="info-value">${destination.bestTime}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-fire"></i>
                            <span class="info-label">Popularity</span>
                            <span class="info-value">${destination.popularity}%</span>
                        </div>
                    </div>
                    
                    <div class="preview-attractions">
                        <h4><i class="fas fa-star"></i> Top Attractions</h4>
                        <ul>
                            ${destination.attractions.map(attraction => `<li>${attraction}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="preview-actions">
                        <button class="add-to-wishlist-btn" onclick="toggleWishlist(${destination.id})">
                            <i class="fas fa-heart"></i> Add to Wishlist
                        </button>
                        <button class="get-more-info-btn" onclick="aiAssistant.getMoreInfo(${destination.id})">
                            <i class="fas fa-info-circle"></i> Get More Info
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        previewPanel.style.display = 'block';
        setTimeout(() => {
            previewPanel.classList.add('show');
        }, 100);
    }

    closePreview() {
        const previewPanel = document.getElementById('destinationPreview');
        previewPanel.classList.remove('show');
        setTimeout(() => {
            previewPanel.style.display = 'none';
        }, 300);
    }

    getMoreInfo(destinationId) {
        const destination = this.destinations.find(dest => dest.id === destinationId);
        if (destination) {
            const message = `Tell me more detailed information about ${destination.name}, including travel tips, local culture, and hidden gems.`;
            this.closePreview();
            
            // Add user message
            this.addMessage(message, 'user');
            
            // Generate detailed response
            setTimeout(() => {
                const detailedResponse = `🔍 <strong>Detailed Information about ${destination.name}</strong><br><br>
                
                📍 <strong>Location:</strong> ${destination.country}, ${destination.continent}<br>
                ⭐ <strong>Rating:</strong> ${destination.rating}/5 (${destination.popularity}% popularity)<br>
                💰 <strong>Budget:</strong> ${destination.cost}<br>
                🕒 <strong>Recommended Duration:</strong> ${destination.duration}<br>
                📅 <strong>Best Time to Visit:</strong> ${destination.bestTime}<br><br>
                
                <strong>Complete Description:</strong><br>
                ${destination.description}<br><br>
                
                <strong>🎯 Category:</strong> ${destination.category}<br>
                <strong>🏷️ Tags:</strong> ${destination.tags.join(', ')}<br><br>
                
                <strong>🌟 Must-Visit Attractions:</strong><br>
                ${destination.attractions.map((attraction, index) => `${index + 1}. ${attraction}`).join('<br>')}<br><br>
                
                💡 <strong>Travel Tip:</strong> This destination is ${destination.featured ? 'featured' : 'highly recommended'} and perfect for ${destination.category.toLowerCase()} enthusiasts!`;
                
                this.addMessage(detailedResponse, 'bot');
            }, 1000);
        }
    }

    showTyping(show) {
        const typingIndicator = document.getElementById('typingIndicator');
        this.isTyping = show;
        
        if (show) {
            typingIndicator.style.display = 'flex';
        } else {
            typingIndicator.style.display = 'none';
        }
    }

    updateDatabaseStatus() {
        const statusElement = document.getElementById('databaseStatus');
        const countElement = document.getElementById('destinationCount');
        
        if (this.databaseLoaded) {
            statusElement.classList.add('connected');
            countElement.textContent = this.destinations.length;
        }
    }

    showError(message) {
        this.addMessage(`❌ Error: ${message}`, 'bot');
    }

    // Utility functions for global access
    minimizeChat() {
        const container = document.getElementById('chatbotContainer');
        container.classList.toggle('minimized');
    }

    toggleFullscreen() {
        const container = document.getElementById('chatbotContainer');
        container.classList.toggle('fullscreen');
    }
}

// Global functions
window.sendQuickMessage = (message) => {
    if (window.aiAssistant) {
        window.aiAssistant.sendQuickMessage(message);
    }
};

window.closePreview = () => {
    if (window.aiAssistant) {
        window.aiAssistant.closePreview();
    }
};

window.minimizeChat = () => {
    if (window.aiAssistant) {
        window.aiAssistant.minimizeChat();
    }
};

window.toggleFullscreen = () => {
    if (window.aiAssistant) {
        window.aiAssistant.toggleFullscreen();
    }
};

// Initialize AI Assistant when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.aiAssistant = new AITravelAssistant();
});

console.log('🤖 AI Travel Assistant script loaded with full database authorization!');