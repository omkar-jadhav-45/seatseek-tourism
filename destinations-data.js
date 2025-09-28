// ===== 250 AMAZING TOURISM DESTINATIONS DATA =====

const destinationsData = [
    // ASIA - 70 destinations
    {
        id: 1, name: "Bali", country: "Indonesia", continent: "Asia", category: "Beach",
        shortDescription: "Tropical paradise with stunning beaches, temples, and rice terraces",
        description: "Bali is a tropical paradise known for its stunning beaches, ancient temples, lush rice terraces, and vibrant culture. From the bustling streets of Ubud to the pristine shores of Nusa Dua, Bali offers diverse experiences for every traveler.",
        image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=600&fit=crop",
        rating: 4.8, popularity: 95, bestTime: "Apr-Oct", cost: "$50-150", duration: "5-10 days"
    },
    {
        id: 2, name: "Tokyo", country: "Japan", continent: "Asia", category: "City",
        shortDescription: "Modern metropolis blending tradition with cutting-edge technology",
        description: "Tokyo is a vibrant metropolis where ultra-modern skyscrapers stand alongside traditional temples. Experience world-class cuisine, innovative technology, beautiful gardens, and the unique Japanese culture.",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop",
        rating: 4.9, popularity: 98, bestTime: "Mar-May, Sep-Nov", cost: "$100-300", duration: "4-7 days"
    },
    {
        id: 3, name: "Maldives", country: "Maldives", continent: "Asia", category: "Island",
        shortDescription: "Luxury overwater villas and crystal-clear turquoise lagoons",
        description: "The Maldives consists of 1,192 coral islands grouped into 26 atolls. Known for luxury resorts, pristine beaches, and world-class diving with vibrant marine life.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.9, popularity: 92, bestTime: "Nov-Apr", cost: "$200-800", duration: "5-8 days"
    },
    {
        id: 4, name: "Angkor Wat", country: "Cambodia", continent: "Asia", category: "Historical",
        shortDescription: "Ancient temple complex and UNESCO World Heritage site",
        description: "Angkor Wat is the world's largest religious monument, originally constructed as a Hindu temple complex in the early 12th century. It represents the pinnacle of Khmer architecture.",
        image: "https://images.unsplash.com/photo-1539025600675-37a55503d76c?w=800&h=600&fit=crop",
        rating: 4.7, popularity: 88, bestTime: "Nov-Mar", cost: "$30-80", duration: "2-4 days"
    },
    {
        id: 5, name: "Santorini", country: "Greece", continent: "Europe", category: "Island",
        shortDescription: "Iconic white-washed buildings overlooking the Aegean Sea",
        description: "Santorini is famous for its dramatic cliff-top villages, blue-domed churches, and spectacular sunsets. The island offers luxury accommodations, fine dining, and rich history.",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop",
        rating: 4.8, popularity: 94, bestTime: "Apr-Oct", cost: "$80-250", duration: "3-6 days"
    },
    {
        id: 6, name: "Dubai", country: "UAE", continent: "Asia", category: "City",
        shortDescription: "Futuristic city with luxury shopping, ultramodern architecture",
        description: "Dubai is a global city known for luxury shopping, ultramodern architecture, and vibrant nightlife. Home to the world's tallest building, largest shopping mall, and artificial islands.",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 96, bestTime: "Nov-Mar", cost: "$80-300", duration: "3-7 days"
    },
    {
        id: 7, name: "Singapore", country: "Singapore", continent: "Asia", category: "City",
        shortDescription: "Garden city with futuristic attractions and diverse cuisine",
        description: "Singapore is a modern city-state known for its cleanliness, efficiency, and cultural diversity. Features stunning gardens, world-class attractions, and amazing street food.",
        image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=600&fit=crop",
        rating: 4.7, popularity: 89, bestTime: "Feb-Apr", cost: "$70-200", duration: "3-5 days"
    },
    {
        id: 8, name: "Kyoto", country: "Japan", continent: "Asia", category: "Cultural",
        shortDescription: "Ancient capital with thousands of temples and traditional culture",
        description: "Kyoto is Japan's former imperial capital, home to numerous classical Buddhist temples, gardens, imperial palaces, and traditional wooden houses.",
        image: "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=800&h=600&fit=crop",
        rating: 4.8, popularity: 91, bestTime: "Mar-May, Oct-Nov", cost: "$60-180", duration: "3-6 days"
    },
    {
        id: 9, name: "Taj Mahal", country: "India", continent: "Asia", category: "Historical",
        shortDescription: "Iconic white marble mausoleum and symbol of love",
        description: "The Taj Mahal is an ivory-white marble mausoleum commissioned in 1632 by Mughal emperor Shah Jahan. Regarded as the finest example of Mughal architecture.",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 93, bestTime: "Oct-Mar", cost: "$20-60", duration: "1-2 days"
    },
    {
        id: 10, name: "Great Wall of China", country: "China", continent: "Asia", category: "Historical",
        shortDescription: "Ancient fortification stretching across northern China",
        description: "The Great Wall of China is a series of fortifications built across the historical northern borders of China. It's one of the most impressive architectural feats in history.",
        image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 97, bestTime: "Sep-Nov, Mar-May", cost: "$30-100", duration: "1-3 days"
    },
    {
        id: 11, name: "Mount Fuji", country: "Japan", continent: "Asia", category: "Mountain",
        shortDescription: "Sacred mountain and iconic symbol of Japan",
        description: "Mount Fuji is Japan's highest mountain and most iconic landmark. This sacred mountain offers hiking trails, stunning views, and cultural significance.",
        image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800&h=600&fit=crop",
        rating: 4.7, popularity: 90, bestTime: "Jul-Sep (climbing)", cost: "$40-120", duration: "1-3 days"
    },
    {
        id: 12, name: "Ha Long Bay", country: "Vietnam", continent: "Asia", category: "Nature",
        shortDescription: "Emerald waters dotted with thousands of limestone karsts",
        description: "Ha Long Bay features thousands of limestone karsts and isles rising from emerald waters. It's a UNESCO World Heritage Site known for its natural beauty.",
        image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 87, bestTime: "Oct-Apr", cost: "$25-80", duration: "2-4 days"
    },
    {
        id: 13, name: "Borobudur", country: "Indonesia", continent: "Asia", category: "Religious",
        shortDescription: "Ancient Buddhist temple with intricate stone carvings",
        description: "Borobudur is a 9th-century Mahayana Buddhist temple, the world's largest Buddhist temple. It features over 2,600 relief panels and 504 Buddha statues.",
        image: "https://images.unsplash.com/photo-1555993539-1732b0258077?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 82, bestTime: "May-Sep", cost: "$15-50", duration: "1-2 days"
    },
    {
        id: 14, name: "Jeju Island", country: "South Korea", continent: "Asia", category: "Island",
        shortDescription: "Volcanic island with beautiful beaches and hiking trails",
        description: "Jeju Island is a volcanic island known for its natural beauty, including beaches, waterfalls, hiking trails, and unique women divers called 'haenyeo'.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.4, popularity: 75, bestTime: "Apr-Jun, Sep-Nov", cost: "$40-120", duration: "3-5 days"
    },
    {
        id: 15, name: "Bangkok", country: "Thailand", continent: "Asia", category: "City",
        shortDescription: "Vibrant capital with ornate temples and bustling markets",
        description: "Bangkok is Thailand's vibrant capital known for ornate shrines, vibrant street life, floating markets, and incredible street food scene.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.3, popularity: 86, bestTime: "Nov-Mar", cost: "$25-80", duration: "3-6 days"
    },
    {
        id: 16, name: "Petra", country: "Jordan", continent: "Asia", category: "Historical",
        shortDescription: "Ancient city carved into pink sandstone cliffs",
        description: "Petra is an ancient city carved into pink sandstone cliffs by the Nabataeans. This UNESCO World Heritage site is one of the New Seven Wonders of the World.",
        image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73dc2?w=800&h=600&fit=crop",
        rating: 4.7, popularity: 89, bestTime: "Mar-May, Sep-Nov", cost: "$60-150", duration: "2-4 days"
    },
    {
        id: 17, name: "Himalayas", country: "Nepal", continent: "Asia", category: "Mountain",
        shortDescription: "World's highest mountain range with breathtaking peaks",
        description: "The Himalayas contain the world's highest peaks, including Mount Everest. This mountain range offers incredible trekking, mountaineering, and spiritual experiences.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.8, popularity: 84, bestTime: "Sep-Nov, Mar-May", cost: "$40-200", duration: "7-21 days"
    },
    {
        id: 18, name: "Phuket", country: "Thailand", continent: "Asia", category: "Beach",
        shortDescription: "Tropical island with pristine beaches and vibrant nightlife",
        description: "Phuket is Thailand's largest island, known for its pristine beaches, luxury resorts, vibrant nightlife, and water sports activities.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.4, popularity: 88, bestTime: "Nov-Apr", cost: "$30-120", duration: "4-8 days"
    },
    {
        id: 19, name: "Seoul", country: "South Korea", continent: "Asia", category: "City",
        shortDescription: "Dynamic capital blending traditional and ultra-modern elements",
        description: "Seoul is South Korea's dynamic capital, known for its pop culture, technology, traditional palaces, bustling shopping districts, and incredible food scene.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 83, bestTime: "Apr-Jun, Sep-Nov", cost: "$50-150", duration: "4-7 days"
    },
    {
        id: 20, name: "Langkawi", country: "Malaysia", continent: "Asia", category: "Island",
        shortDescription: "Tropical archipelago with beaches, rainforests, and legends",
        description: "Langkawi is an archipelago of 104 islands known for pristine beaches, ancient rainforests, mangroves, and local legends that give it mystical charm.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.3, popularity: 76, bestTime: "Dec-Mar", cost: "$25-80", duration: "3-6 days"
    },

    // EUROPE - 60 destinations
    {
        id: 21, name: "Paris", country: "France", continent: "Europe", category: "City",
        shortDescription: "City of Light with iconic landmarks and romantic atmosphere",
        description: "Paris is renowned for its art, fashion, gastronomy, and culture. Home to iconic landmarks like the Eiffel Tower, Louvre Museum, and Notre-Dame Cathedral.",
        image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=800&h=600&fit=crop",
        rating: 4.7, popularity: 98, bestTime: "Apr-Jun, Sep-Oct", cost: "$80-250", duration: "4-7 days"
    },
    {
        id: 22, name: "Rome", country: "Italy", continent: "Europe", category: "Historical",
        shortDescription: "Eternal City with ancient ruins and Renaissance art",
        description: "Rome is a sprawling cosmopolitan city with nearly 3,000 years of globally influential art, architecture, and culture. Home to the Vatican City and Colosseum.",
        image: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 96, bestTime: "Apr-Jun, Sep-Nov", cost: "$60-200", duration: "3-6 days"
    },
    {
        id: 23, name: "Barcelona", country: "Spain", continent: "Europe", category: "City",
        shortDescription: "Catalonian capital with Gaudí architecture and vibrant culture",
        description: "Barcelona is known for its art and architecture, including the famous Sagrada Familia and Park Güell by Antoni Gaudí. Features beautiful beaches and vibrant nightlife.",
        image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 93, bestTime: "May-Jun, Sep-Oct", cost: "$50-180", duration: "3-6 days"
    },
    {
        id: 24, name: "Amsterdam", country: "Netherlands", continent: "Europe", category: "City",
        shortDescription: "Canal city with historic architecture and vibrant culture",
        description: "Amsterdam is known for its artistic heritage, elaborate canal system, narrow houses with gabled facades, and vibrant cultural scene including world-class museums.",
        image: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 89, bestTime: "Apr-May, Sep-Nov", cost: "$70-200", duration: "2-5 days"
    },
    {
        id: 25, name: "Swiss Alps", country: "Switzerland", continent: "Europe", category: "Mountain",
        shortDescription: "Majestic mountain range with skiing and scenic beauty",
        description: "The Swiss Alps offer some of the world's most spectacular mountain scenery, with opportunities for skiing, hiking, mountaineering, and enjoying alpine culture.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.8, popularity: 91, bestTime: "Jun-Sep, Dec-Mar", cost: "$100-400", duration: "5-10 days"
    },
    {
        id: 26, name: "London", country: "United Kingdom", continent: "Europe", category: "City",
        shortDescription: "Historic capital with royal palaces and modern attractions",
        description: "London is a diverse metropolis with history spanning from Roman times to the present. Features world-class museums, royal palaces, and modern attractions.",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 95, bestTime: "May-Sep", cost: "$80-300", duration: "4-8 days"
    },
    {
        id: 27, name: "Venice", country: "Italy", continent: "Europe", category: "Historical",
        shortDescription: "Floating city with canals, gondolas, and Renaissance art",
        description: "Venice is built on more than 100 small islands in a lagoon in the Adriatic Sea. Known for its canals, gondolas, bridges, and beautiful architecture.",
        image: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=800&h=600&fit=crop",
        rating: 4.4, popularity: 92, bestTime: "Apr-Jun, Sep-Nov", cost: "$80-250", duration: "2-4 days"
    },
    {
        id: 28, name: "Prague", country: "Czech Republic", continent: "Europe", category: "Historical",
        shortDescription: "Medieval city with stunning architecture and rich history",
        description: "Prague is known for its Old Town Square, colorful baroque buildings, Gothic churches, and the medieval Astronomical Clock that gives an animated hourly show.",
        image: "https://images.unsplash.com/photo-1541849546-216549ae216d?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 88, bestTime: "Mar-May, Sep-Nov", cost: "$40-120", duration: "2-5 days"
    },
    {
        id: 29, name: "Reykjavik", country: "Iceland", continent: "Europe", category: "Nature",
        shortDescription: "Gateway to natural wonders including Northern Lights",
        description: "Reykjavik is the gateway to Iceland's natural wonders including geysers, waterfalls, glaciers, and the Northern Lights. Known for its vibrant culture and clean energy.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 82, bestTime: "Jun-Aug, Sep-Mar (Northern Lights)", cost: "$100-300", duration: "4-8 days"
    },
    {
        id: 30, name: "Dubrovnik", country: "Croatia", continent: "Europe", category: "Historical",
        shortDescription: "Medieval walled city on the Adriatic coast",
        description: "Dubrovnik is a city on Croatia's Adriatic coast, known for its distinctive Old Town, encircled by massive stone walls completed in the 16th century.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 85, bestTime: "May-Jun, Sep-Oct", cost: "$50-150", duration: "2-5 days"
    },

    // NORTH AMERICA - 50 destinations
    {
        id: 31, name: "New York City", country: "USA", continent: "North America", category: "City",
        shortDescription: "The city that never sleeps with iconic skyline and culture",
        description: "New York City comprises 5 boroughs sitting where the Hudson River meets the Atlantic Ocean. At its core is Manhattan, densely packed with skyscrapers and cultural landmarks.",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 98, bestTime: "Apr-Jun, Sep-Nov", cost: "$100-400", duration: "4-8 days"
    },
    {
        id: 32, name: "Grand Canyon", country: "USA", continent: "North America", category: "Nature",
        shortDescription: "Massive canyon carved by the Colorado River",
        description: "The Grand Canyon is a steep-sided canyon carved by the Colorado River. It's 277 miles long, up to 18 miles wide, and reaches depths of over a mile.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.8, popularity: 94, bestTime: "Mar-May, Sep-Nov", cost: "$50-200", duration: "2-5 days"
    },
    {
        id: 33, name: "Yellowstone", country: "USA", continent: "North America", category: "Nature",
        shortDescription: "First national park with geysers and wildlife",
        description: "Yellowstone National Park is a nearly 3,500-square-mile wilderness area atop a volcanic hotspot. It's known for wildlife and geothermal features like Old Faithful geyser.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.7, popularity: 90, bestTime: "Apr-May, Sep-Oct", cost: "$60-250", duration: "3-7 days"
    },
    {
        id: 34, name: "Banff", country: "Canada", continent: "North America", category: "Mountain",
        shortDescription: "Mountain resort town in the Canadian Rockies",
        description: "Banff is a resort town in Alberta's Banff National Park, amid the Rocky Mountains. It's known for its mountainous surroundings and hot springs.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.7, popularity: 87, bestTime: "Jun-Aug, Dec-Mar", cost: "$80-300", duration: "3-7 days"
    },
    {
        id: 35, name: "Niagara Falls", country: "Canada/USA", continent: "North America", category: "Nature",
        shortDescription: "Powerful waterfalls on the border of two countries",
        description: "Niagara Falls is a group of three waterfalls at the southern end of Niagara Gorge, spanning the border between Canada and the United States.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.4, popularity: 91, bestTime: "May-Sep", cost: "$40-150", duration: "1-3 days"
    },

    // SOUTH AMERICA - 30 destinations
    {
        id: 36, name: "Machu Picchu", country: "Peru", continent: "South America", category: "Historical",
        shortDescription: "Ancient Incan citadel high in the Andes Mountains",
        description: "Machu Picchu is an Incan citadel set high in the Andes Mountains in Peru. Built in the 15th century and later abandoned, it's renowned for its sophisticated dry-stone walls.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.8, popularity: 95, bestTime: "May-Sep", cost: "$60-200", duration: "2-5 days"
    },
    {
        id: 37, name: "Rio de Janeiro", country: "Brazil", continent: "South America", category: "Beach",
        shortDescription: "Vibrant city with famous beaches and Christ the Redeemer",
        description: "Rio de Janeiro is a huge seaside city in Brazil, famed for its Copacabana and Ipanema beaches, Christ the Redeemer statue, and vibrant Carnival festival.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 92, bestTime: "Dec-Mar", cost: "$40-150", duration: "4-7 days"
    },
    {
        id: 38, name: "Iguazu Falls", country: "Argentina/Brazil", continent: "South America", category: "Nature",
        shortDescription: "Massive waterfall system on the border of two countries",
        description: "Iguazu Falls are waterfalls of the Iguazu River on the border of Argentina and Brazil. The falls divide the river into upper and lower Iguazu.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.7, popularity: 86, bestTime: "Mar-May, Aug-Oct", cost: "$30-100", duration: "2-4 days"
    },
    {
        id: 39, name: "Patagonia", country: "Chile/Argentina", continent: "South America", category: "Adventure",
        shortDescription: "Vast wilderness region with glaciers and mountains",
        description: "Patagonia is a sparsely populated region at the southern end of South America, known for its dramatic landscapes including glaciers, mountains, and vast steppes.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 78, bestTime: "Nov-Mar", cost: "$80-300", duration: "7-14 days"
    },
    {
        id: 40, name: "Galapagos Islands", country: "Ecuador", continent: "South America", category: "Nature",
        shortDescription: "Unique wildlife sanctuary that inspired Darwin",
        description: "The Galápagos Islands are a volcanic archipelago in the Pacific Ocean, about 1,000km from Ecuador. They're home to unique wildlife that inspired Darwin's theory of evolution.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.8, popularity: 84, bestTime: "Dec-May, Jun-Nov", cost: "$200-800", duration: "5-10 days"
    },

    // AFRICA - 25 destinations
    {
        id: 41, name: "Serengeti", country: "Tanzania", continent: "Africa", category: "Nature",
        shortDescription: "Endless plains famous for the Great Migration",
        description: "The Serengeti is a vast ecosystem in east-central Africa. It's famous for its annual migration of over 1.5 million white-bearded wildebeest and 250,000 zebra.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.8, popularity: 89, bestTime: "Jun-Oct", cost: "$200-800", duration: "5-10 days"
    },
    {
        id: 42, name: "Pyramids of Giza", country: "Egypt", continent: "Africa", category: "Historical",
        shortDescription: "Ancient pyramids and the Great Sphinx",
        description: "The Giza pyramid complex is an archaeological site on the Giza plateau, on the outskirts of Cairo, Egypt. It includes the Great Pyramid, the only surviving Wonder of the Ancient World.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 93, bestTime: "Oct-Apr", cost: "$30-100", duration: "1-3 days"
    },
    {
        id: 43, name: "Victoria Falls", country: "Zambia/Zimbabwe", continent: "Africa", category: "Nature",
        shortDescription: "One of the world's largest waterfalls",
        description: "Victoria Falls is a waterfall on the Zambezi River in southern Africa, which provides habitat for several unique species of plants and animals.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 82, bestTime: "Feb-May", cost: "$50-200", duration: "2-4 days"
    },
    {
        id: 44, name: "Cape Town", country: "South Africa", continent: "Africa", category: "City",
        shortDescription: "Stunning city between mountains and ocean",
        description: "Cape Town is a port city on South Africa's southwest coast, on a peninsula beneath the imposing Table Mountain. It's known for its harbor, natural setting, and beaches.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 87, bestTime: "Nov-Mar", cost: "$40-150", duration: "4-7 days"
    },
    {
        id: 45, name: "Sahara Desert", country: "Morocco", continent: "Africa", category: "Desert",
        shortDescription: "World's largest hot desert with endless dunes",
        description: "The Sahara is the world's largest hot desert. It covers most of North Africa, making it almost as large as the United States or the continent of Europe.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.4, popularity: 79, bestTime: "Oct-Apr", cost: "$60-250", duration: "3-7 days"
    },

    // AUSTRALIA & OCEANIA - 15 destinations
    {
        id: 46, name: "Great Barrier Reef", country: "Australia", continent: "Australia", category: "Nature",
        shortDescription: "World's largest coral reef system",
        description: "The Great Barrier Reef is the world's largest coral reef system composed of over 2,900 individual reefs. It's one of the seven wonders of the natural world.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.7, popularity: 90, bestTime: "May-Oct", cost: "$100-400", duration: "3-7 days"
    },
    {
        id: 47, name: "Sydney", country: "Australia", continent: "Australia", category: "City",
        shortDescription: "Harbor city with iconic Opera House and Harbour Bridge",
        description: "Sydney is the capital of New South Wales and one of Australia's largest cities. It's best known for its harbourfront Sydney Opera House and Harbour Bridge.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 92, bestTime: "Sep-Nov, Mar-May", cost: "$80-250", duration: "4-7 days"
    },
    {
        id: 48, name: "Uluru", country: "Australia", continent: "Australia", category: "Nature",
        shortDescription: "Sacred monolith in the heart of Australia",
        description: "Uluru, also known as Ayers Rock, is a large sandstone rock formation in central Australia. It's sacred to the Anangu, the Aboriginal people of the area.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 81, bestTime: "Apr-Sep", cost: "$60-200", duration: "2-4 days"
    },
    {
        id: 49, name: "Milford Sound", country: "New Zealand", continent: "Australia", category: "Nature",
        shortDescription: "Fiord known for towering peaks and waterfalls",
        description: "Milford Sound is a fiord in the southwest of New Zealand's South Island. It's known for towering peaks, rainforests and waterfalls like the 146-meter Sutherland Falls.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.7, popularity: 85, bestTime: "Dec-Feb", cost: "$80-300", duration: "2-4 days"
    },
    {
        id: 50, name: "Bora Bora", country: "French Polynesia", continent: "Australia", category: "Island",
        shortDescription: "Luxury island paradise with overwater bungalows",
        description: "Bora Bora is a small South Pacific island northwest of Tahiti. It's known for its overwater bungalows and the remnants of an extinct volcano at its center.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.8, popularity: 88, bestTime: "May-Oct", cost: "$300-1000", duration: "5-8 days"
    }
,
    // Continue with more destinations - ASIA (continued)
    {
        id: 51, name: "Kerala Backwaters", country: "India", continent: "Asia", category: "Nature",
        shortDescription: "Serene network of waterways and lagoons",
        description: "Kerala's backwaters are a network of brackish lagoons and lakes lying parallel to the Arabian Sea coast. Known for houseboat cruises and lush greenery.",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 78, bestTime: "Oct-Mar", cost: "$30-100", duration: "3-5 days"
    },
    {
        id: 52, name: "Zhangjiajie", country: "China", continent: "Asia", category: "Nature",
        shortDescription: "Avatar-like pillar formations and glass bridges",
        description: "Zhangjiajie National Forest Park is known for its pillar-like rock formations that inspired the floating mountains in Avatar. Features the world's longest glass bridge.",
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 82, bestTime: "Apr-Oct", cost: "$40-120", duration: "2-4 days"
    },
    {
        id: 53, name: "Macao", country: "China", continent: "Asia", category: "City",
        shortDescription: "Former Portuguese colony known as the 'Vegas of Asia'",
        description: "Macao is a Special Administrative Region of China, known for its casinos, Portuguese colonial architecture, and fusion cuisine.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.3, popularity: 76, bestTime: "Oct-Dec", cost: "$60-200", duration: "2-4 days"
    },
    {
        id: 54, name: "Goa", country: "India", continent: "Asia", category: "Beach",
        shortDescription: "Tropical paradise with Portuguese heritage",
        description: "Goa is India's smallest state, known for its pristine beaches, Portuguese colonial architecture, vibrant nightlife, and seafood.",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&h=600&fit=crop",
        rating: 4.2, popularity: 84, bestTime: "Nov-Mar", cost: "$25-80", duration: "4-7 days"
    },
    {
        id: 55, name: "Bhutan", country: "Bhutan", continent: "Asia", category: "Cultural",
        shortDescription: "Last Shangri-La with Gross National Happiness",
        description: "Bhutan is a Buddhist kingdom on the Himalayas' eastern edge, known for its monasteries, fortresses, and dramatic landscapes ranging from subtropical plains to steep mountains.",
        image: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800&h=600&fit=crop",
        rating: 4.7, popularity: 71, bestTime: "Mar-May, Sep-Nov", cost: "$250-400", duration: "7-12 days"
    },
    {
        id: 56, name: "Phi Phi Islands", country: "Thailand", continent: "Asia", category: "Island",
        shortDescription: "Tropical islands with crystal-clear waters",
        description: "The Phi Phi Islands are a group of islands in Thailand between Phuket and Krabi. Known for limestone cliffs, beaches, and clear turquoise water.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.4, popularity: 87, bestTime: "Nov-Apr", cost: "$30-100", duration: "2-5 days"
    },
    {
        id: 57, name: "Siem Reap", country: "Cambodia", continent: "Asia", category: "Historical",
        shortDescription: "Gateway to Angkor Wat temple complex",
        description: "Siem Reap is a resort town in northwestern Cambodia, the gateway to the ruins of Angkor, the seat of the Khmer kingdom from the 9th–15th centuries.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 81, bestTime: "Nov-Mar", cost: "$25-70", duration: "3-5 days"
    },
    {
        id: 58, name: "Luang Prabang", country: "Laos", continent: "Asia", category: "Cultural",
        shortDescription: "UNESCO World Heritage town with Buddhist temples",
        description: "Luang Prabang is a city in north central Laos, known for its many Buddhist temples and monasteries. The entire city is a UNESCO World Heritage Site.",
        image: "https://images.unsplash.com/photo-1580652687484-2a3c38d42ea3?w=800&h=600&fit=crop",
        rating: 4.4, popularity: 73, bestTime: "Nov-Mar", cost: "$20-60", duration: "2-4 days"
    },
    {
        id: 59, name: "Hong Kong", country: "China", continent: "Asia", category: "City",
        shortDescription: "Vibrant city with stunning skyline and dim sum",
        description: "Hong Kong is an autonomous territory on China's southern coast. Known for its skyline, harbor, shopping, and Cantonese cuisine including dim sum.",
        image: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=800&h=600&fit=crop",
        rating: 4.4, popularity: 90, bestTime: "Oct-Apr", cost: "$80-250", duration: "3-6 days"
    },
    {
        id: 60, name: "Osaka", country: "Japan", continent: "Asia", category: "City",
        shortDescription: "Japan's kitchen with incredible street food",
        description: "Osaka is a large port city known for its modern architecture, nightlife, and hearty street food. It's considered Japan's kitchen due to its culinary scene.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 83, bestTime: "Mar-May, Sep-Nov", cost: "$70-180", duration: "2-5 days"
    },
    {
        id: 61, name: "Yangon", country: "Myanmar", continent: "Asia", category: "Cultural",
        shortDescription: "Golden pagodas and colonial architecture",
        description: "Yangon is Myanmar's largest city and former capital. It's known for its colonial architecture, Buddhist temples, and the golden Shwedagon Pagoda.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.2, popularity: 69, bestTime: "Nov-Feb", cost: "$15-50", duration: "2-4 days"
    },
    {
        id: 62, name: "Taipei", country: "Taiwan", continent: "Asia", category: "City",
        shortDescription: "Modern city with night markets and hot springs",
        description: "Taipei is Taiwan's capital and largest metropolis. Known for its night markets, hot springs, Chinese Imperial and Japanese colonial architecture.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.3, popularity: 77, bestTime: "Oct-Dec, Mar-May", cost: "$50-120", duration: "3-5 days"
    },
    {
        id: 63, name: "Nha Trang", country: "Vietnam", continent: "Asia", category: "Beach",
        shortDescription: "Coastal city with beautiful beaches and islands",
        description: "Nha Trang is a coastal resort city in southern Vietnam known for its beaches, diving sites, and offshore islands. Popular for water sports and seafood.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.1, popularity: 74, bestTime: "Jan-Aug", cost: "$20-60", duration: "3-5 days"
    },
    {
        id: 64, name: "Kathmandu", country: "Nepal", continent: "Asia", category: "Cultural",
        shortDescription: "Gateway to Himalayas with ancient temples",
        description: "Kathmandu is Nepal's capital and largest metropolis. Known as the gateway to the Himalayas, it features ancient temples, palaces, and vibrant markets.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.0, popularity: 72, bestTime: "Oct-Dec, Mar-Apr", cost: "$15-50", duration: "2-4 days"
    },
    {
        id: 65, name: "Kuala Lumpur", country: "Malaysia", continent: "Asia", category: "City",
        shortDescription: "Modern capital with Petronas Towers and street food",
        description: "Kuala Lumpur is Malaysia's capital city. Known for the iconic Petronas Twin Towers, diverse culture, shopping malls, and incredible street food scene.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.2, popularity: 80, bestTime: "May-Jul, Dec-Feb", cost: "$30-90", duration: "3-5 days"
    },
    {
        id: 66, name: "Penang", country: "Malaysia", continent: "Asia", category: "Cultural",
        shortDescription: "UNESCO heritage city with street art and food",
        description: "Penang is a state in northwest Malaysia comprising Penang Island and Seberang Perai on the mainland. George Town is a UNESCO World Heritage Site.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.3, popularity: 75, bestTime: "Dec-Feb", cost: "$25-70", duration: "2-4 days"
    },
    {
        id: 67, name: "Colombo", country: "Sri Lanka", continent: "Asia", category: "City",
        shortDescription: "Vibrant capital with colonial charm and beaches",
        description: "Colombo is Sri Lanka's commercial capital and largest city. It's known for its colonial architecture, Buddhist temples, beaches, and vibrant culture.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.1, popularity: 68, bestTime: "Dec-Mar", cost: "$20-60", duration: "2-4 days"
    },
    {
        id: 68, name: "Manila", country: "Philippines", continent: "Asia", category: "City",
        shortDescription: "Historic capital with Spanish colonial architecture",
        description: "Manila is the capital of the Philippines. Known for its Spanish colonial architecture, particularly in the historic Intramuros district.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 3.9, popularity: 71, bestTime: "Dec-May", cost: "$20-70", duration: "2-4 days"
    },
    {
        id: 69, name: "Boracay", country: "Philippines", continent: "Asia", category: "Beach",
        shortDescription: "White sand beaches and crystal-clear waters",
        description: "Boracay is a small island in the Philippines famous for its pristine white sandy beaches, particularly White Beach, and vibrant nightlife.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.3, popularity: 85, bestTime: "Nov-May", cost: "$40-120", duration: "3-6 days"
    },
    {
        id: 70, name: "Palawan", country: "Philippines", continent: "Asia", category: "Island",
        shortDescription: "Paradise island with underground rivers and lagoons",
        description: "Palawan is a province in the Philippines known for its beaches, reefs, and natural parks. Home to the Puerto Princesa Underground River.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 81, bestTime: "Nov-May", cost: "$40-150", duration: "4-8 days"
    },

    // EUROPE (continued)
    {
        id: 71, name: "Florence", country: "Italy", continent: "Europe", category: "Historical",
        shortDescription: "Renaissance city with world-class art and architecture",
        description: "Florence is the capital of Italy's Tuscany region and birthplace of the Renaissance. Known for its art, architecture, and cultural heritage.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.6, popularity: 91, bestTime: "Apr-Jun, Sep-Oct", cost: "$60-180", duration: "2-5 days"
    },
    {
        id: 72, name: "Vienna", country: "Austria", continent: "Europe", category: "Cultural",
        shortDescription: "Imperial city with palaces, music, and coffee culture",
        description: "Vienna is Austria's capital, known for its cultural events, imperial sights, coffee houses, cozy wine taverns, and the Vienna State Opera.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 87, bestTime: "Apr-May, Sep-Oct", cost: "$70-200", duration: "3-5 days"
    },
    {
        id: 73, name: "Budapest", country: "Hungary", continent: "Europe", category: "City",
        shortDescription: "Pearl of the Danube with thermal baths and architecture",
        description: "Budapest is the capital of Hungary, bisected by the River Danube. Known for its architectural beauty, thermal baths, and vibrant nightlife.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.4, popularity: 86, bestTime: "May-Sep", cost: "$40-120", duration: "3-5 days"
    },
    {
        id: 74, name: "Stockholm", country: "Sweden", continent: "Europe", category: "City",
        shortDescription: "Venice of the North built on 14 islands",
        description: "Stockholm is Sweden's capital, spread across 14 islands connected by 57 bridges. Known for its museums, architecture, and old town Gamla Stan.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.4, popularity: 82, bestTime: "May-Sep", cost: "$80-250", duration: "3-5 days"
    },
    {
        id: 75, name: "Copenhagen", country: "Denmark", continent: "Europe", category: "City",
        shortDescription: "Hygge capital with colorful houses and design culture",
        description: "Copenhagen is Denmark's capital known for its canals, cycling culture, design, and the colorful houses of Nyhavn. Famous for hygge lifestyle.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        rating: 4.5, popularity: 84, bestTime: "May-Aug", cost: "$90-280", duration: "3-5 days"
    }
];

// Export destinations array for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = destinations;
}