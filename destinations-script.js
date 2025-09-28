// ===== DESTINATIONS PAGE FUNCTIONALITY =====

class DestinationsApp {
    constructor() {
        this.destinations = [];
        this.filteredDestinations = [];
        this.currentPage = 1;
        this.itemsPerPage = 12;
        this.currentView = 'grid';
        this.isLoading = false;
        
        this.init();
    }

    async init() {
        // Check authentication
        if (!this.checkAuth()) {
            window.location.href = 'login.html';
            return;
        }

        // Initialize AOS
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });

        // Load destinations data
        await this.loadDestinations();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Load initial content
        this.loadFeaturedDestinations();
        this.loadDestinations();
        
        // Setup navigation
        this.setupNavigation();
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

    async loadDestinations() {
        this.showLoading(true);
        
        try {
            // In a real app, this would be an API call
            // For now, we'll use the local data
            this.destinations = await this.generateDestinations();
            this.filteredDestinations = [...this.destinations];
            
            this.renderDestinations();
            this.updateResultsCount();
        } catch (error) {
            console.error('Error loading destinations:', error);
            this.showError('Failed to load destinations. Please try again.');
        } finally {
            this.showLoading(false);
        }
    }

    async generateDestinations() {
        // Generate 250 comprehensive destinations
        const destinations = [
            // Featured destinations with detailed information
            {
                id: 1, name: "Bali", country: "Indonesia", continent: "Asia", category: "Beach",
                shortDescription: "Tropical paradise with stunning beaches, temples, and rice terraces",
                description: "Bali is Indonesia's most famous island, known for its stunning beaches, ancient Hindu temples, lush rice terraces, and vibrant culture. From the artistic town of Ubud to the beach resorts of Seminyak, Bali offers diverse experiences including world-class surfing, yoga retreats, traditional markets, and incredible cuisine. Experience breathtaking sunsets at Tanah Lot, explore the cultural heart in Ubud, enjoy luxury beach clubs in Seminyak, and trek the active volcano Mount Batur for sunrise views.",
                image: "image/slide-1.jpeg",
                gallery: ["image/slide-1.jpeg", "image/cover1.jfif", "image/2-1.jpg"],
                rating: 4.8, popularity: 95, bestTime: "Apr-Oct", cost: "$50-150", duration: "5-10 days",
                featured: true, tags: ["Tropical", "Culture", "Surfing", "Temples", "Rice Terraces"],
                attractions: ["Ubud Monkey Forest Sanctuary", "Tanah Lot Temple", "Mount Batur Sunrise Trek", "Tegallalang Rice Terraces", "Seminyak Beach", "Sacred Monkey Forest"],
                cuisine: ["Nasi Goreng", "Rendang", "Satay", "Gado-Gado", "Bebek Betutu"],
                activities: ["Surfing lessons", "Yoga retreats", "Temple hopping", "Rice terrace tours", "Volcano trekking", "Traditional cooking classes"],
                accommodation: ["Luxury beach resorts", "Boutique villas", "Jungle retreats", "Budget hostels"],
                transportation: "International flights to Ngurah Rai Airport, local transport via scooter or taxi",
                climate: "Tropical climate with dry season Apr-Oct, wet season Nov-Mar",
                language: "Indonesian (Bahasa Indonesia), English widely spoken",
                currency: "Indonesian Rupiah (IDR)",
                highlights: ["Watch sunrise from Mount Batur", "Explore ancient temples", "Experience traditional Balinese culture", "Enjoy world-class spa treatments"]
            },
            {
                id: 2, name: "Tokyo", country: "Japan", continent: "Asia", category: "City",
                shortDescription: "Modern metropolis blending tradition with cutting-edge technology",
                description: "Tokyo is Japan's bustling capital that seamlessly blends ultra-modern life with traditional culture. Experience the neon-lit streets of Shibuya, serene temples like Senso-ji, world-class cuisine from sushi to ramen, innovative technology districts, and beautiful gardens. The city offers an incredible mix of shopping, entertainment, and cultural experiences. Explore diverse neighborhoods from traditional Asakusa to trendy Harajuku, enjoy cherry blossoms in spring, and experience the world's most efficient transportation system.",
                image: "image/slide-2.jpg",
                gallery: ["image/slide-2.jpg", "image/cover2.jpg", "image/2-2.jpg"],
                rating: 4.9, popularity: 98, bestTime: "Mar-May, Sep-Nov", cost: "$100-300", duration: "4-7 days",
                featured: true, tags: ["Modern", "Technology", "Culture", "Food", "Shopping"],
                attractions: ["Tokyo Skytree Observatory", "Senso-ji Temple Complex", "Tsukiji Outer Market", "Shibuya Crossing", "Meiji Shrine", "Tokyo Imperial Palace", "Ginza Shopping District", "Akihabara Electronics Town"],
                cuisine: ["Sushi", "Ramen", "Tempura", "Yakitori", "Tonkatsu", "Okonomiyaki"],
                activities: ["Temple visits", "Sushi making classes", "Robot restaurant shows", "Cherry blossom viewing", "Shopping tours", "Traditional tea ceremonies"],
                accommodation: ["Luxury hotels", "Business hotels", "Capsule hotels", "Traditional ryokans"],
                transportation: "Extensive rail network (JR Pass recommended), subway system, taxis, buses",
                climate: "Humid subtropical climate, four distinct seasons, spring cherry blossoms",
                language: "Japanese, English in tourist areas",
                currency: "Japanese Yen (JPY)",
                highlights: ["Experience the busiest intersection in the world", "Enjoy authentic sushi at Tsukiji", "Visit traditional temples and shrines", "Explore unique themed cafes and restaurants"]
            },
            {
                id: 3, name: "Paris", country: "France", continent: "Europe", category: "City",
                shortDescription: "City of Light with iconic landmarks and romantic atmosphere",
                description: "Paris, the City of Light, is renowned for its art, fashion, gastronomy, and culture. Home to iconic landmarks like the Eiffel Tower, Louvre Museum, and Notre-Dame Cathedral. Stroll along the Seine, explore charming neighborhoods like Montmartre, enjoy world-class cuisine, and experience the romance that has inspired artists for centuries. Discover hidden gems in the Latin Quarter, enjoy wine tasting in Saint-Germain, and experience the bohemian atmosphere of Montmartre where Picasso and Renoir once lived.",
                image: "image/slide-3.webp",
                gallery: ["image/slide-3.webp", "image/tatra.jpeg", "image/2-3.jpg"],
                rating: 4.7, popularity: 98, bestTime: "Apr-Jun, Sep-Oct", cost: "$80-250", duration: "4-7 days",
                featured: true, tags: ["Romance", "Art", "Fashion", "History", "Cuisine"],
                attractions: ["Eiffel Tower Summit", "Louvre Museum & Mona Lisa", "Notre-Dame Cathedral", "Champs-Élysées Avenue", "Arc de Triomphe", "Sacré-Cœur Basilica", "Versailles Palace", "Seine River Cruise", "Montmartre District"],
                cuisine: ["Croissants", "French Onion Soup", "Coq au Vin", "Crème Brûlée", "Macarons", "Wine & Cheese"],
                activities: ["Seine river cruises", "Museum tours", "Wine tasting", "Fashion shopping", "Cabaret shows", "Cooking classes", "Walking tours"],
                accommodation: ["Luxury palace hotels", "Boutique hotels", "Charming B&Bs", "Budget hostels"],
                transportation: "Metro system, buses, taxis, bike sharing (Vélib'), walking",
                climate: "Temperate oceanic climate, mild winters, warm summers",
                language: "French, English in tourist areas",
                currency: "Euro (EUR)",
                highlights: ["Ascend the Eiffel Tower at sunset", "See the Mona Lisa at the Louvre", "Stroll through Montmartre's artistic streets", "Enjoy a romantic Seine river dinner cruise"]
            },
            {
                id: 4, name: "Santorini", country: "Greece", continent: "Europe", category: "Island",
                shortDescription: "Iconic white-washed buildings overlooking the Aegean Sea",
                description: "Santorini is a breathtaking Greek island famous for its dramatic cliff-top villages, blue-domed churches, and spectacular sunsets. The island offers luxury accommodations, fine dining with sea views, ancient archaeological sites, unique volcanic beaches, and some of the world's most romantic settings. Formed by a volcanic eruption, Santorini's unique landscape features black sand beaches, white limestone cliffs, and incredible sunset views from Oia village.",
                image: "image/cover1.jfif",
                gallery: ["image/cover1.jfif", "image/cover2.jpg", "image/2-1.jpg"],
                rating: 4.8, popularity: 94, bestTime: "Apr-Oct", cost: "$80-250", duration: "3-6 days",
                featured: true, tags: ["Romance", "Sunset", "Architecture", "Wine", "Beaches"],
                attractions: ["Oia Village Sunset Point", "Red Beach Volcanic Sands", "Akrotiri Archaeological Site", "Santo Wines Vineyard", "Fira Town Center", "Blue Dome Churches", "Caldera Views", "Ancient Thera Ruins"],
                cuisine: ["Fresh Seafood", "Fava Beans", "Tomato Keftedes", "Baklava", "Greek Salad", "Ouzo"],
                activities: ["Sunset watching", "Wine tours", "Volcano tours", "Sailing trips", "Beach relaxation", "Photography tours"],
                accommodation: ["Cliff-side luxury resorts", "Cave hotels", "Infinity pool villas", "Traditional houses"],
                transportation: "Ferry from Athens, local buses, ATV rentals, taxis",
                climate: "Mediterranean climate, hot dry summers, mild winters",
                language: "Greek, English widely spoken",
                currency: "Euro (EUR)",
                highlights: ["Watch the world's most famous sunset from Oia", "Explore ancient Minoan ruins at Akrotiri", "Swim at unique black sand beaches", "Taste exceptional volcanic wines"]
            },
            {
                id: 5, name: "Machu Picchu", country: "Peru", continent: "South America", category: "Historical",
                shortDescription: "Ancient Incan citadel high in the Andes Mountains",
                description: "Machu Picchu is an ancient Incan citadel set high in the Andes Mountains of Peru. This UNESCO World Heritage site is renowned for its sophisticated dry-stone walls, astronomical alignments, and panoramic views. Reach it via the famous Inca Trail trek or scenic train journey through the Sacred Valley. Built in the 15th century and later abandoned, this 'Lost City of the Incas' represents the pinnacle of Incan architecture and engineering, sitting majestically at 2,430 meters above sea level.",
                image: "image/2-2.jpg",
                gallery: ["image/2-2.jpg", "image/2-3.jpg", "image/tatra.jpeg"],
                rating: 4.8, popularity: 95, bestTime: "May-Sep", cost: "$60-200", duration: "2-5 days",
                featured: true, tags: ["Ancient", "Hiking", "UNESCO", "Mountains", "History"],
                attractions: ["Huayna Picchu Peak Climb", "Temple of the Sun", "Inca Trail Classic Trek", "Sacred Valley Tour", "Intihuatana Stone", "Temple of the Three Windows", "Llama Terraces", "Guardian's House Viewpoint"],
                cuisine: ["Ceviche", "Quinoa Soup", "Alpaca Steak", "Pisco Sour", "Lomo Saltado", "Anticuchos"],
                activities: ["Inca Trail trekking", "Huayna Picchu climbing", "Sacred Valley tours", "Train journeys", "Photography workshops", "Cultural experiences"],
                accommodation: ["Luxury mountain lodges", "Sacred Valley hotels", "Cusco colonial hotels", "Eco-lodges"],
                transportation: "Flights to Cusco, train to Aguas Calientes, bus to Machu Picchu",
                climate: "Subtropical highland climate, dry season May-Sep, rainy season Oct-Apr",
                language: "Spanish, Quechua, English in tourist areas",
                currency: "Peruvian Sol (PEN)",
                highlights: ["Witness sunrise over the ancient citadel", "Climb Huayna Picchu for panoramic views", "Walk the famous Inca Trail", "Explore the mystery of Incan engineering"]
            },
            // Additional featured destinations with comprehensive details
            {
                id: 6, name: "Iceland", country: "Iceland", continent: "Europe", category: "Nature",
                shortDescription: "Land of fire and ice with dramatic landscapes and natural wonders",
                description: "Iceland is a Nordic island nation known for its dramatic landscape of volcanoes, geysers, hot springs, and lava fields. Experience the Northern Lights, explore ice caves, relax in geothermal spas like the Blue Lagoon, and drive the famous Ring Road to see waterfalls, glaciers, and black sand beaches.",
                image: "image/iceland.webp",
                gallery: ["image/iceland.webp", "image/dolo.jpg", "image/tatra.jpeg"],
                rating: 4.9, popularity: 92, bestTime: "Jun-Aug (summer), Oct-Mar (Northern Lights)", cost: "$120-300", duration: "5-10 days",
                featured: true, tags: ["Nature", "Adventure", "Northern Lights", "Geothermal", "Glaciers"],
                attractions: ["Blue Lagoon Geothermal Spa", "Gullfoss Waterfall", "Geysir Hot Springs", "Jökulsárlón Glacier Lagoon", "Northern Lights", "Reynisfjara Black Beach", "Seljalandsfoss Waterfall"],
                cuisine: ["Fresh Fish", "Lamb", "Skyr", "Brennivín", "Lobster Soup", "Icelandic Hot Dogs"],
                activities: ["Northern Lights hunting", "Glacier hiking", "Ice cave exploration", "Whale watching", "Geothermal spa visits", "Ring Road driving"],
                accommodation: ["Unique bubble hotels", "Glacier lodges", "Boutique guesthouses", "Farm stays"],
                transportation: "Car rentals recommended, domestic flights, buses",
                climate: "Subarctic climate, mild summers, cold winters",
                language: "Icelandic, English widely spoken",
                currency: "Icelandic Króna (ISK)",
                highlights: ["See the magical Northern Lights", "Relax in natural geothermal pools", "Explore dramatic ice caves", "Drive the scenic Ring Road"]
            },
            {
                id: 7, name: "Dolomites", country: "Italy", continent: "Europe", category: "Mountain",
                shortDescription: "Spectacular mountain range in Northern Italy with dramatic peaks",
                description: "The Dolomites are a mountain range in northeastern Italy, known for their distinctive vertical walls and pale-colored rock. This UNESCO World Heritage site offers world-class hiking, skiing, climbing, and some of the most spectacular mountain scenery in Europe.",
                image: "image/dolo.jpg",
                gallery: ["image/dolo.jpg", "image/tatra.jpeg", "image/slide-1.jpeg"],
                rating: 4.7, popularity: 88, bestTime: "Jun-Sep (hiking), Dec-Mar (skiing)", cost: "$70-200", duration: "4-8 days",
                featured: true, tags: ["Mountains", "Hiking", "Skiing", "UNESCO", "Alpine"],
                attractions: ["Tre Cime di Lavaredo", "Alpe di Siusi", "Lago di Braies", "Seceda Peak", "Val di Funes", "Cortina d'Ampezzo"],
                cuisine: ["Speck", "Knödel", "Strudel", "Alpine Cheese", "Grappa", "Tyrolean Wine"],
                activities: ["Alpine hiking", "Rock climbing", "Skiing", "Via ferrata", "Photography tours", "Mountain biking"],
                accommodation: ["Mountain huts", "Alpine hotels", "Farm stays", "Ski resorts"],
                transportation: "Car rental recommended, cable cars, mountain railways",
                climate: "Alpine climate, warm summers, snowy winters",
                language: "Italian, German, English in tourist areas",
                currency: "Euro (EUR)",
                highlights: ["Hike the famous Tre Cime circuit", "Experience alpenglow on the peaks", "Ski world-class slopes", "Enjoy Italian-Austrian mountain culture"]
            }
        ];

        // Generate additional destinations to reach 250
        const continents = ["Asia", "Europe", "North America", "South America", "Africa", "Australia"];
        const categories = ["Beach", "Mountain", "City", "Historical", "Adventure", "Nature", "Cultural", "Religious", "Island", "Desert"];
        const countries = {
            "Asia": ["Japan", "Thailand", "Indonesia", "India", "China", "Vietnam", "Malaysia", "Singapore", "Philippines", "South Korea"],
            "Europe": ["France", "Italy", "Spain", "Germany", "United Kingdom", "Greece", "Switzerland", "Austria", "Netherlands", "Croatia"],
            "North America": ["USA", "Canada", "Mexico"],
            "South America": ["Peru", "Brazil", "Argentina", "Chile", "Colombia", "Ecuador"],
            "Africa": ["South Africa", "Kenya", "Tanzania", "Morocco", "Egypt", "Zimbabwe"],
            "Australia": ["Australia", "New Zealand", "Fiji", "French Polynesia"]
        };

        const destinationNames = [
            "Kyoto", "Barcelona", "New York", "Rio de Janeiro", "Cape Town", "Sydney",
            "Dubai", "Singapore", "Istanbul", "Prague", "Venice", "Amsterdam",
            "Bangkok", "Hong Kong", "Seoul", "Mumbai", "Delhi", "Goa",
            "Phuket", "Langkawi", "Boracay", "Palawan", "Jeju Island", "Busan",
            "Osaka", "Hiroshima", "Nara", "Kanazawa", "Takayama", "Hakone",
            "Chiang Mai", "Pattaya", "Krabi", "Koh Samui", "Railay Beach", "Ayutthaya",
            "Yogyakarta", "Lombok", "Komodo Island", "Flores", "Sumatra", "Java",
            "Rajasthan", "Kerala", "Himachal Pradesh", "Uttarakhand", "Kashmir", "Ladakh",
            "Tibet", "Bhutan", "Nepal", "Sri Lanka", "Maldives", "Seychelles",
            "Shanghai", "Beijing", "Xi'an", "Guilin", "Zhangjiajie", "Yangshuo",
            "Ho Chi Minh City", "Hanoi", "Sapa", "Hoi An", "Da Nang", "Phu Quoc",
            "Kuala Lumpur", "Penang", "Malacca", "Sabah", "Sarawak", "Borneo",
            "Manila", "Cebu", "Bohol", "Siargao", "El Nido", "Coron",
            "Florence", "Rome", "Milan", "Naples", "Tuscany", "Amalfi Coast",
            "Cinque Terre", "Sicily", "Sardinia", "Lake Como", "Bologna", "Verona",
            "Madrid", "Seville", "Granada", "Valencia", "Bilbao", "San Sebastian",
            "Ibiza", "Mallorca", "Canary Islands", "Toledo", "Segovia", "Salamanca",
            "Berlin", "Munich", "Hamburg", "Cologne", "Dresden", "Frankfurt",
            "Heidelberg", "Rothenburg", "Neuschwanstein", "Black Forest", "Rhine Valley", "Bavarian Alps",
            "London", "Edinburgh", "Bath", "York", "Oxford", "Cambridge",
            "Stonehenge", "Lake District", "Scottish Highlands", "Wales", "Northern Ireland", "Isle of Skye",
            "Mykonos", "Crete", "Rhodes", "Corfu", "Meteora", "Delphi",
            "Olympia", "Thessaloniki", "Paros", "Naxos", "Zakynthos", "Kefalonia",
            "Zurich", "Geneva", "Interlaken", "Zermatt", "Lucerne", "St. Moritz",
            "Grindelwald", "Jungfraujoch", "Rhine Falls", "Appenzell", "Ticino", "Engadin",
            "Vienna", "Salzburg", "Hallstatt", "Innsbruck", "Graz", "Melk",
            "Wachau Valley", "Salzkammergut", "Tyrol", "Carinthia", "Styria", "Burgenland"
        ];

        // Generate remaining destinations
        for (let i = 6; i <= 250; i++) {
            const continent = continents[Math.floor(Math.random() * continents.length)];
            const country = countries[continent][Math.floor(Math.random() * countries[continent].length)];
            const category = categories[Math.floor(Math.random() * categories.length)];
            const name = destinationNames[Math.floor(Math.random() * destinationNames.length)] || `Destination ${i}`;
            
            destinations.push({
                id: i,
                name: name,
                country: country,
                continent: continent,
                category: category,
                shortDescription: `Beautiful ${category.toLowerCase()} destination in ${country}`,
                description: `${name} is a stunning ${category.toLowerCase()} destination located in ${country}. Known for its natural beauty, cultural significance, and unique attractions, it offers visitors an unforgettable experience with plenty of activities and sights to explore.`,
                image: this.getLocalImage(i),
                rating: Math.round((Math.random() * 2 + 3) * 10) / 10, // 3.0 - 5.0
                popularity: Math.floor(Math.random() * 50 + 50), // 50-100
                bestTime: "Year-round",
                cost: `$${Math.floor(Math.random() * 200 + 30)}-${Math.floor(Math.random() * 300 + 100)}`,
                duration: `${Math.floor(Math.random() * 5 + 2)}-${Math.floor(Math.random() * 7 + 5)} days`,
                featured: Math.random() < 0.1, // 10% chance of being featured
                tags: this.generateTags(category, continent),
                attractions: this.generateAttractions(name, category)
            });
        }

        return destinations;
    }

    getLocalImage(index) {
        const localImages = [
            "image/slide-1.jpeg",
            "image/slide-2.jpg", 
            "image/slide-3.webp",
            "image/iceland.webp",
            "image/dolo.jpg",
            "image/tatra.jpeg",
            "image/cover1.jfif",
            "image/cover2.jpg",
            "image/2-1.jpg",
            "image/2-2.jpg",
            "image/2-3.jpg"
        ];
        
        // Rotate through available local images
        return localImages[index % localImages.length];
    }

    generateTags(category, continent) {
        const tagOptions = {
            "Beach": ["Tropical", "Swimming", "Snorkeling", "Surfing", "Relaxation"],
            "Mountain": ["Hiking", "Skiing", "Views", "Adventure", "Nature"],
            "City": ["Culture", "Museums", "Shopping", "Nightlife", "Architecture"],
            "Historical": ["Ancient", "UNESCO", "Heritage", "Culture", "Monuments"],
            "Adventure": ["Extreme Sports", "Hiking", "Climbing", "Wildlife", "Outdoor"],
            "Nature": ["Wildlife", "National Park", "Scenic", "Photography", "Eco-tourism"],
            "Cultural": ["Traditional", "Art", "Music", "Festivals", "Local Life"],
            "Religious": ["Temples", "Pilgrimage", "Spiritual", "Sacred", "Architecture"],
            "Island": ["Beaches", "Water Sports", "Paradise", "Tropical", "Resorts"],
            "Desert": ["Sand Dunes", "Adventure", "Camping", "Stargazing", "Camel Safari"]
        };

        const baseTags = tagOptions[category] || ["Scenic", "Popular", "Must-visit"];
        const continentTag = continent;
        
        return [continentTag, ...baseTags.slice(0, 3)];
    }

    generateAttractions(destination, category) {
        const attractionTypes = {
            "Beach": ["Beach", "Resort", "Marina", "Lighthouse"],
            "Mountain": ["Peak", "Trail", "Lodge", "Viewpoint"],
            "City": ["Museum", "Square", "Cathedral", "Market"],
            "Historical": ["Temple", "Castle", "Ruins", "Monument"],
            "Adventure": ["Adventure Park", "Zip Line", "Rock Climbing", "River Rafting"],
            "Nature": ["National Park", "Waterfall", "Forest", "Wildlife Reserve"],
            "Cultural": ["Cultural Center", "Art Gallery", "Traditional Village", "Festival Ground"],
            "Religious": ["Temple", "Monastery", "Sacred Site", "Pilgrimage Route"],
            "Island": ["Lagoon", "Coral Reef", "Island Tour", "Beach Resort"],
            "Desert": ["Sand Dunes", "Oasis", "Desert Camp", "Camel Trek"]
        };

        const types = attractionTypes[category] || ["Landmark", "Attraction", "Site", "Point of Interest"];
        return types.map(type => `${destination} ${type}`);
    }

    setupEventListeners() {
        // Search functionality
        document.getElementById('searchInput').addEventListener('input', debounce(() => {
            this.searchDestinations();
        }, 300));

        // Filter controls
        document.getElementById('continentFilter').addEventListener('change', () => {
            this.filterDestinations();
        });

        document.getElementById('categoryFilter').addEventListener('change', () => {
            this.filterDestinations();
        });

        document.getElementById('sortFilter').addEventListener('change', () => {
            this.sortDestinations();
        });

        // View toggle
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.toggleView(e.target.dataset.view);
            });
        });

        // Load more button
        document.getElementById('loadMoreBtn').addEventListener('click', () => {
            this.loadMoreDestinations();
        });

        // Category cards
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const category = e.currentTarget.dataset.category;
                this.filterByCategory(category);
            });
        });

        // Navigation
        document.getElementById('navToggle').addEventListener('click', () => {
            document.getElementById('navMenu').classList.toggle('active');
        });

        // Scroll events
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });

        // Modal close
        document.getElementById('modalOverlay').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                this.closeModal();
            }
        });
    }

    setupNavigation() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }

                // Update active link
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');

                // Close mobile menu
                document.getElementById('navMenu').classList.remove('active');
            });
        });
    }

    searchDestinations() {
        const query = document.getElementById('searchInput').value.toLowerCase().trim();
        
        if (query === '') {
            this.filteredDestinations = [...this.destinations];
        } else {
            this.filteredDestinations = this.destinations.filter(dest => 
                dest.name.toLowerCase().includes(query) ||
                dest.country.toLowerCase().includes(query) ||
                dest.description.toLowerCase().includes(query) ||
                dest.tags.some(tag => tag.toLowerCase().includes(query))
            );
        }
        
        this.currentPage = 1;
        this.renderDestinations();
        this.updateResultsCount();
    }

    filterDestinations() {
        const continent = document.getElementById('continentFilter').value;
        const category = document.getElementById('categoryFilter').value;
        
        this.filteredDestinations = this.destinations.filter(dest => {
            const continentMatch = !continent || dest.continent === continent;
            const categoryMatch = !category || dest.category === category;
            return continentMatch && categoryMatch;
        });
        
        this.currentPage = 1;
        this.renderDestinations();
        this.updateResultsCount();
    }


    filterByCategory(category) {
        document.getElementById('categoryFilter').value = category;
        this.filterDestinations();
        
        // Scroll to destinations section
        document.getElementById('destinations').scrollIntoView({
            behavior: 'smooth'
        });
    }

    sortDestinations() {
        const sortBy = document.getElementById('sortFilter').value;
        
        this.filteredDestinations.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'rating':
                    return b.rating - a.rating;
                case 'popularity':
                    return b.popularity - a.popularity;
                case 'country':
                    return a.country.localeCompare(b.country);
                default:
                    return 0;
            }
        });
        
        this.renderDestinations();
    }

    resetFilters() {
        document.getElementById('searchInput').value = '';
        document.getElementById('continentFilter').value = '';
        document.getElementById('categoryFilter').value = '';
        document.getElementById('sortFilter').value = 'name';
        
        this.filteredDestinations = [...this.destinations];
        this.currentPage = 1;
        this.renderDestinations();
        this.updateResultsCount();
    }

    toggleView(view) {
        this.currentView = view;
        
        // Update button states
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');
        
        // Update grid class
        const grid = document.getElementById('destinationsGrid');
        if (view === 'list') {
            grid.classList.add('list-view');
        } else {
            grid.classList.remove('list-view');
        }
    }

    loadFeaturedDestinations() {
        const featured = this.destinations.filter(dest => dest.featured).slice(0, 6);
        const featuredGrid = document.getElementById('featuredGrid');
        
        featuredGrid.innerHTML = featured.map(dest => this.createFeaturedCard(dest)).join('');
        
        // Add click listeners
        featuredGrid.querySelectorAll('.featured-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Don't open modal if clicking on heart icon
                if (e.target.closest('.heart-icon')) return;
                
                const id = parseInt(e.currentTarget.dataset.id);
                this.openModal(id);
            });
        });
        
        // Update wishlist heart icons for featured cards
        setTimeout(() => this.updateWishlistIcons(), 100);
    }

    renderDestinations() {
        const startIndex = 0;
        const endIndex = this.currentPage * this.itemsPerPage;
        const destinationsToShow = this.filteredDestinations.slice(startIndex, endIndex);
        
        const grid = document.getElementById('destinationsGrid');
        grid.innerHTML = destinationsToShow.map(dest => this.createDestinationCard(dest)).join('');
        
        // Add click listeners
        grid.querySelectorAll('.destination-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Don't open modal if clicking on heart icon
                if (e.target.closest('.heart-icon')) return;
                
                const id = parseInt(e.currentTarget.dataset.id);
                this.openModal(id);
            });
        });
        
        // Update wishlist heart icons
        this.updateWishlistIcons();
        
        // Update load more button
        this.updateLoadMoreButton();
    }

    updateWishlistIcons() {
        // Update heart icons based on current wishlist state
        if (typeof wishlistManager !== 'undefined') {
            document.querySelectorAll('.heart-icon').forEach(heartIcon => {
                const onclickAttr = heartIcon.getAttribute('onclick');
                const idMatch = onclickAttr.match(/toggleWishlist\((\d+)\)/);
                if (idMatch) {
                    const destinationId = parseInt(idMatch[1]);
                    if (wishlistManager.isInWishlist(destinationId)) {
                        heartIcon.classList.add('active');
                        heartIcon.innerHTML = '<i class="fas fa-heart"></i>';
                    } else {
                        heartIcon.classList.remove('active');
                        heartIcon.innerHTML = '<i class="far fa-heart"></i>';
                    }
                }
            });
        }
    }

    loadMoreDestinations() {
        if (this.isLoading) return;
        
        this.currentPage++;
        this.renderDestinations();
    }

    updateLoadMoreButton() {
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        const totalItems = this.filteredDestinations.length;
        const currentlyShown = this.currentPage * this.itemsPerPage;
        
        if (currentlyShown >= totalItems) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-flex';
        }
    }

    createFeaturedCard(destination) {
        // Determine state for Maharashtra destinations
        const maharashtraPlaces = ['Tuljapur', 'Kolhapur', 'Maymore', 'Ajanta Caves', 'Ellora Caves', 'Shirdi', 'Nashik', 'Aurangabad', 'Pune', 'Lonavala', 'Mumbai', 'Mahabaleshwar', 'Sindhudurg Fort', 'Ganpatipule', 'Matheran'];
        const isMarharashtra = maharashtraPlaces.includes(destination.name);
        const popularityLevel = destination.popularity > 80 ? 'high' : destination.popularity > 60 ? 'medium' : 'low';
        
        return `
            <div class="featured-card" 
                 data-id="${destination.id}"
                 data-country="${destination.country}"
                 data-category="${destination.category}"
                 data-popularity="${popularityLevel}"
                 ${isMarharashtra ? 'data-state="Maharashtra"' : ''}
                 data-aos="fade-up">
                <div class="featured-card-inner">
                    <img src="${destination.image}" alt="${destination.name}" class="featured-card-image">
                    <button class="heart-icon" onclick="toggleWishlist(${destination.id})" title="Add to Wishlist">
                        <i class="far fa-heart"></i>
                    </button>
                    <div class="featured-card-content">
                        <h3 class="featured-card-title">${destination.name}</h3>
                        <p class="featured-card-location">
                            <i class="fas fa-map-marker-alt"></i>
                            ${destination.country}, ${destination.continent}
                        </p>
                        <p class="featured-card-description">${destination.shortDescription}</p>
                        <div class="featured-card-meta">
                            <div class="rating">
                                <div class="stars">${this.generateStars(destination.rating)}</div>
                                <span class="rating-text">${destination.rating}</span>
                            </div>
                            <div class="card-price">${destination.cost}</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    createDestinationCard(destination) {
        return `
            <div class="destination-card" data-id="${destination.id}" data-aos="fade-up">
                <div class="destination-card-inner">
                    <img src="${destination.image}" alt="${destination.name}" class="destination-image">
                    <button class="heart-icon" onclick="toggleWishlist(${destination.id})" title="Add to Wishlist">
                        <i class="far fa-heart"></i>
                    </button>
                    <div class="destination-content">
                        <h3 class="destination-title">${destination.name}</h3>
                        <p class="destination-location">
                            <i class="fas fa-map-marker-alt"></i>
                            ${destination.country}, ${destination.continent}
                        </p>
                        <p class="destination-description">${destination.shortDescription}</p>
                        <div class="destination-tags">
                            ${destination.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                        <div class="destination-meta">
                            <div class="rating">
                                <div class="stars">${this.generateStars(destination.rating)}</div>
                                <span class="rating-text">${destination.rating}</span>
                            </div>
                            <div class="destination-price">${destination.cost}</div>
                        </div>
                    </div>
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

    openModal(destinationId) {
        const destination = this.destinations.find(d => d.id === destinationId);
        if (!destination) return;
        
        const modal = document.getElementById('destinationModal');
        const modalContent = document.getElementById('modalContent');
        
        modalContent.innerHTML = `
            <div class="modal-header">
                <img src="${destination.image}" alt="${destination.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 15px 15px 0 0;">
            </div>
            <div class="modal-body" style="padding: 2rem;">
                <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--text-dark);">${destination.name}</h2>
                <p style="color: var(--text-light); margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem;">
                    <i class="fas fa-map-marker-alt"></i>
                    ${destination.country}, ${destination.continent}
                </p>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
                    <div style="text-align: center; padding: 1rem; background: var(--light-gray); border-radius: 10px;">
                        <i class="fas fa-star" style="color: #ffd700; font-size: 1.5rem;"></i>
                        <p style="font-weight: 600; margin: 0.5rem 0;">${destination.rating}/5</p>
                        <p style="color: var(--text-light); font-size: 0.9rem;">Rating</p>
                    </div>
                    <div style="text-align: center; padding: 1rem; background: var(--light-gray); border-radius: 10px;">
                        <i class="fas fa-clock" style="color: var(--primary-color); font-size: 1.5rem;"></i>
                        <p style="font-weight: 600; margin: 0.5rem 0;">${destination.duration}</p>
                        <p style="color: var(--text-light); font-size: 0.9rem;">Duration</p>
                    </div>
                    <div style="text-align: center; padding: 1rem; background: var(--light-gray); border-radius: 10px;">
                        <i class="fas fa-dollar-sign" style="color: var(--accent-color); font-size: 1.5rem;"></i>
                        <p style="font-weight: 600; margin: 0.5rem 0;">${destination.cost}</p>
                        <p style="color: var(--text-light); font-size: 0.9rem;">Cost Range</p>
                    </div>
                    <div style="text-align: center; padding: 1rem; background: var(--light-gray); border-radius: 10px;">
                        <i class="fas fa-calendar" style="color: var(--secondary-color); font-size: 1.5rem;"></i>
                        <p style="font-weight: 600; margin: 0.5rem 0;">${destination.bestTime}</p>
                        <p style="color: var(--text-light); font-size: 0.9rem;">Best Time</p>
                    </div>
                </div>
                
                <h3 style="margin-bottom: 1rem; color: var(--text-dark);">About This Destination</h3>
                <p style="line-height: 1.8; margin-bottom: 2rem; color: var(--text-light);">${destination.description}</p>
                
                <h3 style="margin-bottom: 1rem; color: var(--text-dark);">Top Attractions</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
                    ${destination.attractions.map(attraction => `
                        <div style="padding: 1rem; background: var(--light-gray); border-radius: 10px; text-align: center;">
                            <i class="fas fa-map-pin" style="color: var(--primary-color); margin-bottom: 0.5rem;"></i>
                            <p style="font-weight: 500;">${attraction}</p>
                        </div>
                    `).join('')}
                </div>
                
                <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem;">
                    <button onclick="bookDestination(${destination.id})" style="background: linear-gradient(45deg, var(--primary-color), var(--secondary-color)); color: white; border: none; padding: 1rem 2rem; border-radius: 25px; cursor: pointer; font-weight: 600;">
                        Book Now
                    </button>
                    <button onclick="addToWishlist(${destination.id})" style="background: var(--accent-color); color: white; border: none; padding: 1rem 2rem; border-radius: 25px; cursor: pointer; font-weight: 600;">
                        Add to Wishlist
                    </button>
                </div>
            </div>
        `;
        
        document.getElementById('modalOverlay').classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        document.getElementById('modalOverlay').classList.remove('show');
        document.body.style.overflow = 'auto';
    }

    updateResultsCount() {
        const count = this.filteredDestinations.length;
        document.getElementById('resultsCount').textContent = `${count} destinations found`;
    }

    showLoading(show) {
        const spinner = document.getElementById('loadingSpinner');
        if (show) {
            spinner.classList.add('show');
        } else {
            spinner.classList.remove('show');
        }
        this.isLoading = show;
    }

    showError(message) {
        alert(message); // In a real app, you'd use a proper toast/notification system
    }

    handleScroll() {
        const navbar = document.getElementById('navbar');
        const backToTop = document.getElementById('backToTop');
        
        // Navbar background on scroll
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Back to top button
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }
}

// Global functions
function scrollToDestinations() {
    document.getElementById('destinations').scrollIntoView({
        behavior: 'smooth'
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function logout() {
    sessionStorage.clear();
    window.location.href = 'login.html';
}

function bookDestination(id) {
    alert(`Booking functionality for destination ${id} would be implemented here!`);
}

function addToWishlist(id) {
    alert(`Added destination ${id} to wishlist!`);
}

function resetFilters() {
    if (window.destinationsApp) {
        window.destinationsApp.resetFilters();
    }
}

function toggleView(view) {
    if (window.destinationsApp) {
        window.destinationsApp.toggleView(view);
    }
}

function filterDestinations() {
    if (window.destinationsApp) {
        window.destinationsApp.filterDestinations();
    }
}

function sortDestinations() {
    if (window.destinationsApp) {
        window.destinationsApp.sortDestinations();
    }
}

function searchDestinations() {
    if (window.destinationsApp) {
        window.destinationsApp.searchDestinations();
    }
}

function loadMoreDestinations() {
    if (window.destinationsApp) {
        window.destinationsApp.loadMoreDestinations();
    }
}

function closeModal() {
    if (window.destinationsApp) {
        window.destinationsApp.closeModal();
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.destinationsApp = new DestinationsApp();
});