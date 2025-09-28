// ===== WISHLIST MANAGEMENT SYSTEM =====
// Comprehensive wishlist functionality for SeatSeek Tourism

class WishlistManager {
    constructor() {
        this.wishlist = this.loadWishlist();
        this.updateWishlistCount();
        this.init();
    }

    init() {
        // Create notification styles if not already present
        this.createNotificationStyles();
        
        // Update wishlist count on all pages
        this.updateWishlistCount();
        
        console.log('SeatSeek Wishlist Manager initialized');
    }

    loadWishlist() {
        try {
            const saved = localStorage.getItem('seatseek_wishlist');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('Error loading wishlist:', error);
            return [];
        }
    }

    saveWishlist() {
        try {
            localStorage.setItem('seatseek_wishlist', JSON.stringify(this.wishlist));
            this.updateWishlistCount();
            
            // Dispatch custom event for other parts of the app
            window.dispatchEvent(new CustomEvent('wishlistUpdated', {
                detail: { wishlist: this.wishlist }
            }));
        } catch (error) {
            console.error('Error saving wishlist:', error);
        }
    }

    addToWishlist(destination) {
        if (!destination || !destination.id) {
            console.error('Invalid destination data');
            return false;
        }

        if (!this.isInWishlist(destination.id)) {
            // Create a clean destination object for storage
            const cleanDestination = {
                id: destination.id,
                name: destination.name,
                country: destination.country,
                continent: destination.continent,
                shortDescription: destination.shortDescription,
                image: destination.image,
                rating: destination.rating,
                cost: destination.cost,
                category: destination.category,
                dateAdded: new Date().toISOString()
            };

            this.wishlist.push(cleanDestination);
            this.saveWishlist();
            this.showNotification(`${destination.name} added to wishlist!`, 'success');
            return true;
        } else {
            this.showNotification(`${destination.name} is already in your wishlist!`, 'info');
            return false;
        }
    }

    removeFromWishlist(destinationId) {
        const index = this.wishlist.findIndex(item => item.id === destinationId);
        if (index > -1) {
            const removed = this.wishlist.splice(index, 1)[0];
            this.saveWishlist();
            this.showNotification(`${removed.name} removed from wishlist!`, 'info');
            this.renderWishlist();
            return true;
        }
        return false;
    }

    isInWishlist(destinationId) {
        return this.wishlist.some(item => item.id === destinationId);
    }

    clearWishlist() {
        if (confirm('Are you sure you want to clear your entire wishlist?')) {
            this.wishlist = [];
            this.saveWishlist();
            this.renderWishlist();
            this.showNotification('Wishlist cleared!', 'info');
        }
    }

    getWishlistStats() {
        return {
            totalItems: this.wishlist.length,
            categories: [...new Set(this.wishlist.map(item => item.category))],
            continents: [...new Set(this.wishlist.map(item => item.continent))],
            averageRating: this.wishlist.length > 0 
                ? (this.wishlist.reduce((sum, item) => sum + (item.rating || 0), 0) / this.wishlist.length).toFixed(1)
                : 0
        };
    }

    updateWishlistCount() {
        const countElements = document.querySelectorAll('#wishlistCount, .wishlist-count');
        countElements.forEach(element => {
            element.textContent = this.wishlist.length;
            
            // Add pulsing animation when count changes
            element.style.animation = 'pulse 0.3s ease';
            setTimeout(() => {
                element.style.animation = '';
            }, 300);
        });
    }

    renderWishlist() {
        const wishlistGrid = document.getElementById('wishlistGrid');
        const emptyWishlist = document.getElementById('emptyWishlist');

        if (!wishlistGrid || !emptyWishlist) return;

        if (this.wishlist.length === 0) {
            emptyWishlist.style.display = 'block';
            wishlistGrid.style.display = 'none';
        } else {
            emptyWishlist.style.display = 'none';
            wishlistGrid.style.display = 'grid';
            
            // Sort wishlist by date added (newest first)
            const sortedWishlist = [...this.wishlist].sort((a, b) => 
                new Date(b.dateAdded) - new Date(a.dateAdded)
            );
            
            wishlistGrid.innerHTML = sortedWishlist.map(destination => `
                <div class="wishlist-item" data-aos="fade-up">
                    <img src="${destination.image}" alt="${destination.name}" loading="lazy">
                    <div class="wishlist-item-content">
                        <h3 class="wishlist-item-title">${destination.name}</h3>
                        <p class="wishlist-item-location">
                            <i class="fas fa-map-marker-alt"></i>
                            ${destination.country}, ${destination.continent}
                        </p>
                        <p class="wishlist-item-description">${destination.shortDescription || 'Amazing destination waiting to be explored!'}</p>
                        <div class="wishlist-item-meta">
                            <div class="rating">
                                <div class="stars">${this.generateStars(destination.rating)}</div>
                                <span class="rating-text">${destination.rating}</span>
                            </div>
                            <span class="category-tag">${destination.category}</span>
                        </div>
                        <div class="wishlist-item-actions">
                            <span class="price-tag">${destination.cost}</span>
                            <div class="action-buttons">
                                <button class="view-details-btn" onclick="viewDestinationDetails(${destination.id})" title="View Details">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <button class="remove-wishlist-btn" onclick="wishlistManager.removeFromWishlist(${destination.id})" title="Remove from Wishlist">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                        <div class="date-added">
                            <small><i class="far fa-calendar-alt"></i> Added ${this.formatDate(destination.dateAdded)}</small>
                        </div>
                    </div>
                </div>
            `).join('');

            // Initialize AOS for new elements
            if (typeof AOS !== 'undefined') {
                AOS.refresh();
            }
        }

        // Update wishlist stats
        this.updateWishlistStats();
    }

    generateStars(rating) {
        if (!rating) return '';
        
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        
        return stars;
    }

    formatDate(dateString) {
        if (!dateString) return 'Recently';
        
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) return 'Today';
        if (diffDays === 2) return 'Yesterday';
        if (diffDays <= 7) return `${diffDays} days ago`;
        if (diffDays <= 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
        
        return date.toLocaleDateString();
    }

    updateWishlistStats() {
        const statsElement = document.getElementById('wishlistStats');
        if (statsElement && this.wishlist.length > 0) {
            const stats = this.getWishlistStats();
            statsElement.innerHTML = `
                <div class="stat-item">
                    <i class="fas fa-heart"></i>
                    <span>${stats.totalItems} Destinations</span>
                </div>
                <div class="stat-item">
                    <i class="fas fa-globe"></i>
                    <span>${stats.continents.length} Continents</span>
                </div>
                <div class="stat-item">
                    <i class="fas fa-star"></i>
                    <span>${stats.averageRating} Avg Rating</span>
                </div>
            `;
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            warning: '#ffc107',
            info: '#17a2b8'
        };

        notification.className = 'wishlist-notification';
        notification.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            background: ${colors[type] || colors.info};
            color: white;
            padding: 12px 20px;
            border-radius: 25px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
            z-index: 3000;
            animation: slideInRight 0.5s ease;
            font-weight: 500;
            max-width: 300px;
            word-wrap: break-word;
        `;
        
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px;">
                <i class="fas fa-heart"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove notification
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 500);
        }, 3000);
    }

    createNotificationStyles() {
        if (document.getElementById('wishlist-notification-styles')) return;

        const style = document.createElement('style');
        style.id = 'wishlist-notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
            
            .wishlist-notification {
                font-family: 'Poppins', sans-serif;
            }
        `;
        document.head.appendChild(style);
    }

    // Export wishlist data
    exportWishlist() {
        const dataStr = JSON.stringify(this.wishlist, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `seatseek-wishlist-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.showNotification('Wishlist exported successfully!', 'success');
    }

    // Import wishlist data
    importWishlist(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedWishlist = JSON.parse(e.target.result);
                if (Array.isArray(importedWishlist)) {
                    // Merge with existing wishlist, avoiding duplicates
                    const existingIds = this.wishlist.map(item => item.id);
                    const newItems = importedWishlist.filter(item => !existingIds.includes(item.id));
                    
                    this.wishlist.push(...newItems);
                    this.saveWishlist();
                    this.renderWishlist();
                    
                    this.showNotification(`${newItems.length} new destinations imported!`, 'success');
                } else {
                    throw new Error('Invalid wishlist format');
                }
            } catch (error) {
                this.showNotification('Error importing wishlist file!', 'error');
                console.error('Import error:', error);
            }
        };
        reader.readAsText(file);
    }
}

// Global functions for wishlist management
function initializeWishlistManager() {
    if (typeof window.wishlistManager === 'undefined') {
        window.wishlistManager = new WishlistManager();
    }
    return window.wishlistManager;
}

// Toggle wishlist function for heart icons
function toggleWishlist(destinationId) {
    const manager = window.wishlistManager || initializeWishlistManager();
    
    if (manager.isInWishlist(destinationId)) {
        manager.removeFromWishlist(destinationId);
        // Update heart icon
        updateHeartIcon(destinationId, false);
    } else {
        // Get destination data
        const destination = getDestinationById(destinationId);
        if (destination && manager.addToWishlist(destination)) {
            // Update heart icon
            updateHeartIcon(destinationId, true);
        }
    }
}

// Update heart icon appearance
function updateHeartIcon(destinationId, isInWishlist) {
    const heartIcons = document.querySelectorAll(`[onclick*="toggleWishlist(${destinationId})"]`);
    heartIcons.forEach(heartIcon => {
        if (isInWishlist) {
            heartIcon.classList.add('active');
            heartIcon.innerHTML = '<i class="fas fa-heart"></i>';
        } else {
            heartIcon.classList.remove('active');
            heartIcon.innerHTML = '<i class="far fa-heart"></i>';
        }
    });
}

// Get destination by ID (needs to be implemented per page)
function getDestinationById(destinationId) {
    // This function should be implemented on pages that have destination data
    if (typeof window.destinationsApp !== 'undefined' && window.destinationsApp.destinations) {
        return window.destinationsApp.destinations.find(d => d.id === destinationId);
    }
    
    // Fallback: try to get from global destinations data
    if (typeof destinationsData !== 'undefined') {
        return destinationsData.find(d => d.id === destinationId);
    }
    
    console.warn('Could not find destination data for ID:', destinationId);
    return null;
}

// View destination details
function viewDestinationDetails(destinationId) {
    // Redirect to destinations page with modal open
    if (window.location.pathname.includes('destinations.html')) {
        // If already on destinations page, open modal
        if (typeof window.destinationsApp !== 'undefined') {
            window.destinationsApp.openModal(destinationId);
        }
    } else {
        // Redirect to destinations page
        window.location.href = `destinations.html#destination-${destinationId}`;
    }
}

// Initialize wishlist manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWishlistManager();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { WishlistManager, initializeWishlistManager };
}