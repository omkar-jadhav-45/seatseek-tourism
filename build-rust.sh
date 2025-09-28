#!/bin/bash

# SeatSeek Tourism Rust Build Script
echo "🦀 Building SeatSeek Tourism Rust Components..."

# Check if Rust is installed
if ! command -v rustc &> /dev/null; then
    echo "❌ Rust is not installed. Please install Rust from https://rustup.rs/"
    exit 1
fi

# Check if wasm-pack is installed
if ! command -v wasm-pack &> /dev/null; then
    echo "📦 Installing wasm-pack..."
    curl https://rustwasm.github.io/wasm-pack/installer/init.sh -sSf | sh
fi

# Navigate to Rust directory
cd rust

echo "🔧 Building WebAssembly module..."
wasm-pack build --target web --out-dir ../wasm-pkg

if [ $? -eq 0 ]; then
    echo "✅ WebAssembly build successful!"
else
    echo "❌ WebAssembly build failed!"
    exit 1
fi

echo "🔧 Building Rust backend server..."
cargo build --release

if [ $? -eq 0 ]; then
    echo "✅ Backend server build successful!"
else
    echo "❌ Backend server build failed!"
    exit 1
fi

echo "🦀 All Rust components built successfully!"
echo "📁 WebAssembly files are in: wasm-pkg/"
echo "📁 Backend executable is in: rust/target/release/"

cd ..

echo "🔗 Integrating with website..."

# Create integration script
cat > rust-integration.js << 'EOF'
// ===== SEATSEEK TOURISM RUST INTEGRATION =====

class RustIntegration {
    constructor() {
        this.wasmModule = null;
        this.authEngine = null;
        this.searchEngine = null;
        this.performanceMonitor = null;
        this.isInitialized = false;
    }

    async initialize() {
        try {
            console.log('🦀 Initializing Rust WebAssembly module...');
            
            // Import the WASM module
            const wasmModule = await import('./wasm-pkg/seatseek_tourism_rust.js');
            await wasmModule.default();
            
            this.wasmModule = wasmModule;
            
            // Initialize Rust components
            this.authEngine = new wasmModule.RustAuthEngine();
            this.searchEngine = new wasmModule.DestinationSearchEngine();
            this.performanceMonitor = new wasmModule.PerformanceMonitor();
            
            // Load existing data
            await this.authEngine.load_from_storage();
            
            this.isInitialized = true;
            console.log('✅ Rust WebAssembly module initialized successfully!');
            
            // Start performance monitoring
            this.performanceMonitor.start_measurement('session_duration');
            
            return true;
        } catch (error) {
            console.error('❌ Failed to initialize Rust module:', error);
            return false;
        }
    }

    // ===== AUTHENTICATION METHODS =====

    async registerUser(userData) {
        if (!this.isInitialized) {
            await this.initialize();
        }

        try {
            this.performanceMonitor.start_measurement('user_registration');
            
            const sessionToken = this.authEngine.register_user(
                userData.fullName,
                userData.email,
                userData.phone,
                userData.country,
                userData.password
            );
            
            this.performanceMonitor.end_measurement('user_registration');
            
            return {
                success: true,
                sessionToken: sessionToken,
                message: 'Account created successfully with lifetime access!'
            };
        } catch (error) {
            this.performanceMonitor.end_measurement('user_registration');
            return {
                success: false,
                error: error.toString()
            };
        }
    }

    async loginUser(email, password) {
        if (!this.isInitialized) {
            await this.initialize();
        }

        try {
            this.performanceMonitor.start_measurement('user_login');
            
            const sessionToken = this.authEngine.login_user(email, password);
            
            this.performanceMonitor.end_measurement('user_login');
            
            return {
                success: true,
                sessionToken: sessionToken,
                message: 'Login successful!'
            };
        } catch (error) {
            this.performanceMonitor.end_measurement('user_login');
            return {
                success: false,
                error: error.toString()
            };
        }
    }

    validateSession(token) {
        if (!this.isInitialized || !this.authEngine) {
            return false;
        }

        try {
            return this.authEngine.validate_session(token);
        } catch (error) {
            console.error('Session validation error:', error);
            return false;
        }
    }

    // ===== DESTINATION SEARCH METHODS =====

    async searchDestinations(query, maxResults = 10) {
        if (!this.isInitialized) {
            await this.initialize();
        }

        try {
            this.performanceMonitor.start_measurement('destination_search');
            
            const resultsJson = this.searchEngine.search_destinations(query, maxResults);
            const results = JSON.parse(resultsJson);
            
            this.performanceMonitor.end_measurement('destination_search');
            
            console.log(`🦀 Rust search found ${results.length} destinations for "${query}"`);
            return results;
        } catch (error) {
            this.performanceMonitor.end_measurement('destination_search');
            console.error('Search error:', error);
            return [];
        }
    }

    async getRecommendations(preferences, count = 6) {
        if (!this.isInitialized) {
            await this.initialize();
        }

        try {
            this.performanceMonitor.start_measurement('get_recommendations');
            
            const resultsJson = this.searchEngine.get_recommendations(preferences, count);
            const results = JSON.parse(resultsJson);
            
            this.performanceMonitor.end_measurement('get_recommendations');
            
            console.log(`🦀 Generated ${results.length} recommendations`);
            return results;
        } catch (error) {
            this.performanceMonitor.end_measurement('get_recommendations');
            console.error('Recommendations error:', error);
            return [];
        }
    }

    // ===== PERFORMANCE MONITORING =====

    getPerformanceStats() {
        if (!this.performanceMonitor) {
            return {};
        }

        try {
            const uptime = this.performanceMonitor.get_uptime();
            const memoryUsage = this.performanceMonitor.memory_usage();
            
            return {
                uptime: Math.round(uptime),
                memoryUsage: memoryUsage,
                userCount: this.authEngine ? this.authEngine.get_user_count() : 0,
                activeSessionCount: this.authEngine ? this.authEngine.get_active_session_count() : 0
            };
        } catch (error) {
            console.error('Performance stats error:', error);
            return {};
        }
    }

    // ===== DATA LOADING =====

    loadDestinationsToRust(destinations) {
        if (!this.isInitialized || !this.searchEngine) {
            return false;
        }

        try {
            let loadedCount = 0;
            for (const dest of destinations) {
                const rustDestination = {
                    id: dest.id || 0,
                    name: dest.name || '',
                    country: dest.country || '',
                    continent: dest.continent || '',
                    category: dest.category || '',
                    rating: dest.rating || 0,
                    popularity: dest.popularity || 0,
                    cost_min: this.extractCostMin(dest.cost),
                    cost_max: this.extractCostMax(dest.cost),
                    tags: dest.tags || []
                };
                
                this.searchEngine.add_destination(JSON.stringify(rustDestination));
                loadedCount++;
            }
            
            console.log(`🦀 Loaded ${loadedCount} destinations into Rust search engine`);
            return true;
        } catch (error) {
            console.error('Error loading destinations to Rust:', error);
            return false;
        }
    }

    extractCostMin(costString) {
        if (!costString) return 0;
        const match = costString.match(/\$(\d+)/);
        return match ? parseInt(match[1]) : 0;
    }

    extractCostMax(costString) {
        if (!costString) return 0;
        const matches = costString.match(/\$(\d+)/g);
        if (matches && matches.length > 1) {
            return parseInt(matches[1].replace('$', ''));
        }
        return this.extractCostMin(costString);
    }

    // ===== CLEANUP =====

    async cleanup() {
        if (this.performanceMonitor) {
            const sessionDuration = this.performanceMonitor.end_measurement('session_duration');
            console.log(`🦀 Session duration: ${sessionDuration.toFixed(2)}ms`);
        }

        if (this.authEngine) {
            const cleanedSessions = this.authEngine.cleanup_expired_sessions();
            console.log(`🦀 Cleaned up ${cleanedSessions} expired sessions`);
        }

        console.log('🦀 Rust integration cleanup completed');
    }
}

// Initialize global Rust integration
window.RustIntegration = new RustIntegration();

// Auto-initialize on load
document.addEventListener('DOMContentLoaded', async () => {
    const success = await window.RustIntegration.initialize();
    if (success) {
        console.log('🦀 SeatSeek Tourism now powered by Rust for enhanced performance!');
        
        // Display performance stats
        setTimeout(() => {
            const stats = window.RustIntegration.getPerformanceStats();
            console.log('🦀 Performance Stats:', stats);
        }, 1000);
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (window.RustIntegration) {
        window.RustIntegration.cleanup();
    }
});

console.log('🦀 Rust Integration module loaded');
EOF

echo "✅ Rust integration script created!"
echo ""
echo "🎉 Rust integration completed successfully!"
echo ""
echo "To use Rust features in your website:"
echo "1. Include rust-integration.js in your HTML files"
echo "2. Use window.RustIntegration methods for authentication and search"
echo "3. Enjoy enhanced performance, memory safety, and concurrency!"
echo ""
echo "Example usage:"
echo "  await window.RustIntegration.registerUser(userData)"
echo "  await window.RustIntegration.searchDestinations(query)"
echo "  const stats = window.RustIntegration.getPerformanceStats()"