// Centralized game data for NexusPlay
export interface GameData {
    id: string;
    title: string;
    subtitle?: string;
    image: string;
    backgroundImage?: string;
    genres: string[];
    genre?: string;
    description?: string;
    price: number;
    originalPrice?: number;
    discount?: number;
    rating?: number;
    reviewCount?: string;
    releaseDate?: string;
    developer?: string;
    publisher?: string;
    platforms: ("pc" | "console" | "mobile")[];
    tags?: string[];
    badge?: "new" | "early-access";
    isNew?: boolean;
    isFree?: boolean;
    features?: { icon: string; title: string; description: string }[];
    systemRequirements?: {
        windows?: {
            minimum: { label: string; value: string }[];
            recommended: { label: string; value: string }[];
        };
    };
}

export const gamesData: GameData[] = [
    {
        id: "1",
        title: "Elden Ring",
        subtitle: "Shadow of the Erdtree",
        image: "https://m.media-amazon.com/images/I/614Y4NA6CVL._SY500_.jpg",
        backgroundImage: "https://static.bandainamcoent.eu/high/elden-ring/elden-ring-nightreign/01-news/WALLPAPER-NIGHTREIGN/ERN-Wallpapers-Wylder.jpg",
        genres: ["Action RPG", "Open World"],
        genre: "Action RPG",
        description: "Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between. In the Land of Shadow, Miquella awaits the return of his promised Lord. Explore a vast, seamless world of perilous dungeons and master intense combat.",
        price: 59.99,
        rating: 4.9,
        reviewCount: "245k",
        releaseDate: "Feb 25, 2022",
        developer: "FromSoftware",
        publisher: "Bandai Namco",
        platforms: ["pc", "console"],
        tags: ["Souls-like", "Dark Fantasy", "Difficult", "Co-op", "Open World"],
        isNew: false,
        features: [
            { icon: "public", title: "Vast Open World", description: "Explore the Lands Between with complete freedom." },
            { icon: "swords", title: "Challenging Combat", description: "Master intense action combat with various weapons." },
            { icon: "groups", title: "Multiplayer", description: "Summon allies or invade other worlds." },
            { icon: "auto_awesome", title: "Deep Lore", description: "Story crafted by George R.R. Martin." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "OS", value: "Windows 10 64-bit" },
                    { label: "Processor", value: "Intel Core i5-8400 | AMD Ryzen 3 3300X" },
                    { label: "Memory", value: "12 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 1060 3GB | AMD RX 580 4GB" },
                    { label: "Storage", value: "60 GB available space" }
                ],
                recommended: [
                    { label: "OS", value: "Windows 11 64-bit" },
                    { label: "Processor", value: "Intel Core i7-8700K | AMD Ryzen 5 3600X" },
                    { label: "Memory", value: "16 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 1070 8GB | AMD RX Vega 56 8GB" },
                    { label: "Storage", value: "60 GB SSD" }
                ]
            }
        }
    },
    {
        id: "2",
        title: "Cyberpunk 2077",
        subtitle: "Phantom Liberty",
        image: "https://image.api.playstation.com/vulcan/ap/rnd/202111/3013/cKZ4tKNFj9C00giTzYtH8PF1.png",
        backgroundImage: "https://4kwallpapers.com/images/walls/thumbs_3t/13543.jpg",
        genres: ["Action RPG", "Open World"],
        genre: "Action RPG",
        description: "Cyberpunk 2077 is an open-world, action-adventure RPG set in the dark future of Night City. Become a mercenary outlaw and navigate a web of political intrigue in the high-stakes expansion Phantom Liberty.",
        price: 29.99,
        originalPrice: 59.99,
        discount: 50,
        rating: 4.5,
        reviewCount: "186k",
        releaseDate: "Dec 10, 2020",
        developer: "CD Projekt Red",
        publisher: "CD Projekt",
        platforms: ["pc", "console"],
        tags: ["Cyberpunk", "Sci-Fi", "Story Rich", "FPS", "RPG"],
        features: [
            { icon: "visibility", title: "Immersive Night City", description: "Experience a sprawling urban landscape like never before." },
            { icon: "memory", title: "Cybernetic Upgrades", description: "Enhance your body with powerful tech and abilities." },
            { icon: "psychology", title: "Branching Narratives", description: "Every choice you make shapes the world and your story." },
            { icon: "directions_car", title: "Vehicle Combat", description: "Engage in high-speed chases and armed car combat." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "OS", value: "Windows 10 64-bit" },
                    { label: "Processor", value: "Intel Core i7-6700 | AMD Ryzen 5 1600" },
                    { label: "Memory", value: "12 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 1060 6GB | Radeon RX 580 8GB" },
                    { label: "Storage", value: "70 GB SSD" }
                ],
                recommended: [
                    { label: "OS", value: "Windows 10/11 64-bit" },
                    { label: "Processor", value: "Intel Core i7-12700 | AMD Ryzen 7 7800X3D" },
                    { label: "Memory", value: "16 GB RAM" },
                    { label: "Graphics", value: "NVIDIA RTX 2060 SUPER | Radeon RX 5700 XT" },
                    { label: "Storage", value: "70 GB SSD" }
                ]
            }
        }
    },
    {
        id: "3",
        title: "Baldur's Gate 3",
        image: "https://m.media-amazon.com/images/I/71T9Nc8x-3L._AC_SY879_.jpg",
        backgroundImage: "https://w.wallhaven.cc/full/we/wallhaven-wedl7x.jpg",
        genres: ["RPG", "Turn-Based"],
        genre: "RPG",
        description: "Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power. Mysterious abilities are awakening within you, drawn from a mind flayer parasite planted in your brain.",
        price: 59.99,
        rating: 4.9,
        reviewCount: "312k",
        releaseDate: "Aug 3, 2023",
        developer: "Larian Studios",
        publisher: "Larian Studios",
        platforms: ["pc", "console"],
        tags: ["D&D", "Story Rich", "Co-op", "Fantasy", "Choices Matter"],
        isNew: true,
        features: [
            { icon: "casino", title: "D&D Mechanics", description: "Utilize the 5th Edition ruleset for deep tactical combat." },
            { icon: "forum", title: "Vast Dialogue", description: "Over 1.5 million words of cinematic dialogue." },
            { icon: "diversity_3", title: "Origin Characters", description: "Play as pre-set characters with unique backgrounds." },
            { icon: "hub", title: "Couch Co-op", description: "Play with a friend in split-screen or online." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "OS", value: "Windows 10 64-bit" },
                    { label: "Processor", value: "Intel I5-4690 | AMD FX 8350" },
                    { label: "Memory", value: "8 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 970 | Radeon RX 480" },
                    { label: "Storage", value: "150 GB available space" }
                ],
                recommended: [
                    { label: "OS", value: "Windows 10/11 64-bit" },
                    { label: "Processor", value: "Intel i7-8700K | AMD r5 3600" },
                    { label: "Memory", value: "16 GB RAM" },
                    { label: "Graphics", value: "NVIDIA RTX 2060 Super | Radeon RX 5700 XT" },
                    { label: "Storage", value: "150 GB SSD" }
                ]
            }
        }
    },
    {
        id: "4",
        title: "Red Dead Redemption 2",
        image: "https://image.api.playstation.com/cdn/UP1004/CUSA03041_00/Hpl5MtwQgOVF9vJqlfui6SDB5Jl4oBSq.png",
        backgroundImage: "https://w.wallhaven.cc/full/xl/wallhaven-xloweo.png",
        genres: ["Action", "Adventure"],
        genre: "Action Adventure",
        description: "America, 1899. Arthur Morgan and the Van der Linde gang are outlaws on the run. With federal agents and the best bounty hunters in the nation massing on their heels, the gang must rob, steal and fight their way across the rugged heartland of America in order to survive.",
        price: 39.99,
        originalPrice: 59.99,
        discount: 33,
        rating: 4.8,
        reviewCount: "423k",
        releaseDate: "Oct 26, 2018",
        developer: "Rockstar Games",
        publisher: "Rockstar Games",
        platforms: ["pc", "console"],
        tags: ["Western", "Story Rich", "Open World", "Multiplayer", "Realistic"],
        features: [
            { icon: "terrain", title: "Living World", description: "Experience a reactive ecosystem filled with wildlife." },
            { icon: "horse_riding", title: "Immersive Bond", description: "Develop a deep relationship with your horse." },
            { icon: "military_tech", title: "Detailed Gunplay", description: "Realistic weapon mechanics and animations." },
            { icon: "star", title: "Legendary Story", description: "Follow Arthur Morgan's tragic and epic journey." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "OS", value: "Windows 10" },
                    { label: "Processor", value: "Intel Core i5-2500K | AMD FX-6300" },
                    { label: "Memory", value: "8 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 770 2GB | AMD R9 280 3GB" },
                    { label: "Storage", value: "150 GB available space" }
                ],
                recommended: [
                    { label: "OS", value: "Windows 11" },
                    { label: "Processor", value: "Intel Core i7-4770K | AMD Ryzen 5 1500X" },
                    { label: "Memory", value: "12 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 1060 6GB | AMD RX 480 4GB" },
                    { label: "Storage", value: "150 GB SSD" }
                ]
            }
        }
    },
    {
        id: "5",
        title: "God of War Ragnarök",
        image: "https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xJ8XB3bi888QTLZYdl7Oi0s.png",
        backgroundImage: "https://w.wallhaven.cc/full/9d/wallhaven-9d53kx.jpg",
        genres: ["Action", "Adventure"],
        genre: "Action Adventure",
        description: "Join Kratos and Atreus as they explore the Nine Realms in search of answers as the prophetic end of the world approaches. Master the Leviathan Axe and Blades of Chaos in intense combat against gods and monsters.",
        price: 69.99,
        rating: 4.9,
        reviewCount: "167k",
        releaseDate: "Nov 9, 2022",
        developer: "Santa Monica Studio",
        publisher: "Sony Interactive",
        platforms: ["pc", "console"],
        tags: ["Norse Mythology", "Action", "Story Rich", "Hack and Slash", "Exploration"],
        isNew: true,
        features: [
            { icon: "auto_awesome", title: "Nine Realms", description: "Traverse stunning worlds from Asgard to Vanaheim." },
            { icon: "swords", title: "Godly Combat", description: "New abilities and runic attacks for Kratos and Atreus." },
            { icon: "accessible", title: "60+ Accessibility Options", description: "Highly customizable UI and gameplay settings." },
            { icon: "history_edu", title: "Epic Narrative", description: "Conclude the Norse saga with emotional depth." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "OS", value: "Windows 10 64-bit" },
                    { label: "Processor", value: "Intel i5-2500k | AMD Ryzen 3 1200" },
                    { label: "Memory", value: "8 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 960 | AMD R9 290X" },
                    { label: "Storage", value: "70 GB HDD/SSD" }
                ],
                recommended: [
                    { label: "OS", value: "Windows 11 64-bit" },
                    { label: "Processor", value: "Intel i5-8600 | AMD Ryzen 5 3600" },
                    { label: "Memory", value: "16 GB RAM" },
                    { label: "Graphics", value: "NVIDIA RTX 2060 Super | Radeon RX 5700" },
                    { label: "Storage", value: "190 GB SSD" }
                ]
            }
        }
    },
    {
        id: "6",
        title: "Hogwarts Legacy",
        image: "https://m.media-amazon.com/images/I/81A9m2D-mVL._AC_SY879_.jpg",
        backgroundImage: "https://w.wallhaven.cc/full/jx/wallhaven-jx2g9m.jpg",
        genres: ["Action RPG", "Open World"],
        genre: "Action RPG",
        description: "Experience Hogwarts in the 1800s. Your character is a student who holds the key to an ancient secret that threatens to tear the wizarding world apart. Now you can take control of the action and be at the center of your own adventure in the wizarding world.",
        price: 59.99,
        rating: 4.6,
        reviewCount: "198k",
        releaseDate: "Feb 10, 2023",
        developer: "Avalanche Software",
        publisher: "Warner Bros.",
        platforms: ["pc", "console"],
        tags: ["Harry Potter", "Magic", "Fantasy", "Open World", "Adventure"],
        features: [
            { icon: "auto_fix", title: "Master Spells", description: "Learn and cast powerful spells in combat and puzzles." },
            { icon: "castle", title: "Hogwarts Castle", description: "Explore a fully realized and interconnected castle." },
            { icon: "pets", title: "Magical Beasts", description: "Tame and ride legendary creatures across the highlands." },
            { icon: "person_celebrate", title: "Custom Character", description: "Build your own witch or wizard and choose your house." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "OS", value: "Windows 10 64-bit" },
                    { label: "Processor", value: "Intel Core i5-6600 | AMD Ryzen 5 1400" },
                    { label: "Memory", value: "16 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 960 | AMD Radeon RX 470" },
                    { label: "Storage", value: "85 GB Storage" }
                ],
                recommended: [
                    { label: "OS", value: "Windows 10/11 64-bit" },
                    { label: "Processor", value: "Intel Core i7-8700 | AMD Ryzen 5 3600" },
                    { label: "Memory", value: "16 GB RAM" },
                    { label: "Graphics", value: "NVIDIA RTX 1080 Ti | AMD Radeon RX 5700 XT" },
                    { label: "Storage", value: "85 GB SSD" }
                ]
            }
        }
    },
    {
        id: "7",
        title: "Starfield",
        image: "https://m.media-amazon.com/images/I/81K9EVkueWL._SY741_.jpg",
        backgroundImage: "https://w.wallhaven.cc/full/3z/wallhaven-3z1w7v.jpg",
        genres: ["RPG", "Space"],
        genre: "Space RPG",
        description: "Starfield is the first new universe in 25 years from Bethesda Game Studios. Create any character you want and explore with unparalleled freedom as you embark on an epic journey to answer humanity's greatest mystery.",
        price: 69.99,
        rating: 4.2,
        reviewCount: "89k",
        releaseDate: "Sep 6, 2023",
        developer: "Bethesda Game Studios",
        publisher: "Bethesda Softworks",
        platforms: ["pc", "console"],
        tags: ["Space", "Exploration", "Sci-Fi", "Open World", "RPG"],
        badge: "new",
        features: [
            { icon: "rocket_launch", title: "Ship Building", description: "Design and customize your own spacecraft." },
            { icon: "public", title: "1000+ Planets", description: "Explore an incredible variety of star systems." },
            { icon: "psychology", title: "Deep Social Skills", description: "Talk your way through situations with persuasion." },
            { icon: "science", title: "Research & Crafting", description: "Develop new tech and mods for your gear." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "OS", value: "Windows 10 version 22H2" },
                    { label: "Processor", value: "AMD Ryzen 5 2600X | Intel Core i7-6800K" },
                    { label: "Memory", value: "16 GB RAM" },
                    { label: "Graphics", value: "AMD RX 5700 | NVIDIA GTX 1070 Ti" },
                    { label: "Storage", value: "125 GB SSD" }
                ],
                recommended: [
                    { label: "OS", value: "Windows 10/11" },
                    { label: "Processor", value: "AMD Ryzen 5 3600X | Intel i5-10600K" },
                    { label: "Memory", value: "16 GB RAM" },
                    { label: "Graphics", value: "AMD RX 6800 XT | NVIDIA RTX 2080" },
                    { label: "Storage", value: "125 GB SSD" }
                ]
            }
        }
    },
    {
        id: "8",
        title: "Spider-Man 2",
        image: "https://m.media-amazon.com/images/I/71cOX0GAmyL._AC_SY879_.jpg",
        backgroundImage: "https://w.wallhaven.cc/full/5g/wallhaven-5g19k7.png",
        genres: ["Action", "Adventure"],
        genre: "Action Adventure",
        description: "Spider-Men Peter Parker and Miles Morales return for an exciting new adventure in the critically acclaimed Marvel's Spider-Man franchise. Swing, jump and utilize the new Web Wings to travel across Marvel's New York.",
        price: 69.99,
        rating: 4.8,
        reviewCount: "134k",
        releaseDate: "Oct 20, 2023",
        developer: "Insomniac Games",
        publisher: "Sony Interactive",
        platforms: ["console"],
        tags: ["Superhero", "Action", "Open World", "Story Rich", "Cinematic"],
        isNew: true,
        features: [
            { icon: "air", title: "Web Wings", description: "Glide across the city with unprecedented speed." },
            { icon: "group_work", title: "Dual Heroes", description: "Switch instantly between Peter and Miles." },
            { icon: "bolt", title: "Symbiote Powers", description: "Unleash devastating new combat abilities." },
            { icon: "apartment", title: "Expanded NYC", description: "Explore Brooklyn, Queens, and Coney Island." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "Note", value: "Currently Console Exclusive" },
                    { label: "Platform", value: "PlayStation 5" }
                ],
                recommended: [
                    { label: "Status", value: "PC Port Pending" }
                ]
            }
        }
    },
    {
        id: "9",
        title: "Valorant",
        image: "https://w.wallhaven.cc/full/wq/wallhaven-wqm2k7.png",
        backgroundImage: "https://w.wallhaven.cc/full/wq/wallhaven-wqm2k7.png",
        genres: ["FPS", "Tactical"],
        genre: "Tactical Shooter",
        description: "A 5v5 character-based tactical shooter where precise gunplay meets unique agent abilities. Valorant is a game for bold strategists who push the boundaries of creative play.",
        price: 0,
        rating: 4.5,
        reviewCount: "567k",
        releaseDate: "Jun 2, 2020",
        developer: "Riot Games",
        publisher: "Riot Games",
        platforms: ["pc"],
        tags: ["Competitive", "Team-Based", "Free to Play", "eSports", "Shooter"],
        isFree: true,
        features: [
            { icon: "person", title: "Diverse Agents", description: "Play as agents with unique tactical abilities." },
            { icon: "bolt", title: "Tactical Gunplay", description: "Precise shooting where every shot matters." },
            { icon: "event", title: "Regular Updates", description: "New maps, agents, and skins every season." },
            { icon: "emoji_events", title: "Competitive Queue", description: "Climb the ranks in a robust ranked system." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "OS", value: "Windows 10/11 64-bit" },
                    { label: "Processor", value: "Intel i3-540 | AMD Athlon 200GE" },
                    { label: "Memory", value: "4 GB RAM" },
                    { label: "Graphics", value: "Intel HD 4000 | AMD Radeon R5 220" },
                    { label: "Storage", value: "30 GB available space" }
                ],
                recommended: [
                    { label: "OS", value: "Windows 10/11 64-bit" },
                    { label: "Processor", value: "Intel i3-4150 | AMD Ryzen 3 1200" },
                    { label: "Memory", value: "4 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GT 730 | AMD Radeon R7 240" },
                    { label: "Storage", value: "30 GB available space" }
                ]
            }
        }
    },
    {
        id: "10",
        title: "Fortnite",
        image: "https://w.wallhaven.cc/full/r2/wallhaven-r293ow.jpg",
        backgroundImage: "https://w.wallhaven.cc/full/r2/wallhaven-r293ow.jpg",
        genres: ["Battle Royale", "Shooter"],
        genre: "Battle Royale",
        description: "Drop in, gear up, and compete! Build your way to victory in the ultimate battle royale, or enjoy creative modes, concerts, and social spaces with friends.",
        price: 0,
        rating: 4.3,
        reviewCount: "892k",
        releaseDate: "Jul 25, 2017",
        developer: "Epic Games",
        publisher: "Epic Games",
        platforms: ["pc", "console", "mobile"],
        tags: ["Battle Royale", "Building", "Free to Play", "Crossplay", "Social"],
        isFree: true,
        features: [
            { icon: "construction", title: "Building Mechanics", description: "Construct cover and ramps on the fly." },
            { icon: "brush", title: "Creative Mode", description: "Build your own islands and games." },
            { icon: "celebration", title: "Live Events", description: "Participate in giant in-game concerts and events." },
            { icon: "groups", title: "Crossplay Enabled", description: "Play with friends on any platform seamlessly." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "OS", value: "Windows 10/11 64-bit" },
                    { label: "Processor", value: "Intel Core i3-3225 3.3 GHz" },
                    { label: "Memory", value: "8 GB RAM" },
                    { label: "Graphics", value: "Intel HD 4000 | AMD Radeon Vega 8" },
                    { label: "Storage", value: "30 GB available space" }
                ],
                recommended: [
                    { label: "OS", value: "Windows 10/11 64-bit" },
                    { label: "Processor", value: "Core i5-7300U | AMD Ryzen 3 3300U" },
                    { label: "Memory", value: "16 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 960 | AMD Radeon R9 280" },
                    { label: "Storage", value: "30 GB SSD" }
                ]
            }
        }
    },
    {
        id: "11",
        title: "The Witcher 3",
        subtitle: "Wild Hunt",
        image: "https://image.api.playstation.com/vulcan/ap/rnd/202211/0711/kh4MUIuMmHlktOHar3lVl6rY.png",
        backgroundImage: "https://w.wallhaven.cc/full/z8/wallhaven-z831jj.png",
        genres: ["RPG", "Open World"],
        genre: "Action RPG",
        description: "You are Geralt of Rivia, mercenary monster slayer. Before you stands a war-torn, monster-infested continent you can explore at will. Your current contract? Tracking down Ciri — the Child of Prophecy, a living weapon that can alter the shape of the world.",
        price: 9.99,
        originalPrice: 39.99,
        discount: 75,
        rating: 4.9,
        reviewCount: "567k",
        releaseDate: "May 18, 2015",
        developer: "CD Projekt Red",
        publisher: "CD Projekt",
        platforms: ["pc", "console"],
        tags: ["Fantasy", "Story Rich", "Open World", "Choices Matter", "Mature"],
        features: [
            { icon: "auto_fix", title: "Alchemy & Signs", description: "Use potions and magic to gain an edge in combat." },
            { icon: "travel_explore", title: "Massive World", description: "From Novigrad to the wind-swept Skellige Isles." },
            { icon: "playing_cards", title: "Gwent", description: "The legendary in-game card game is yours to master." },
            { icon: "history_edu", title: "Award Winning RPG", description: "Over 800 awards, including Game of the Year." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "OS", value: "Windows 10" },
                    { label: "Processor", value: "Intel Core i5-2500K | AMD Phenom II X4 940" },
                    { label: "Memory", value: "6 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 660 | AMD Radeon HD 7870" },
                    { label: "Storage", value: "35 GB available space" }
                ],
                recommended: [
                    { label: "OS", value: "Windows 10/11" },
                    { label: "Processor", value: "Intel Core i7-3770 | AMD FX-8350" },
                    { label: "Memory", value: "8 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 770 | AMD Radeon R9 290" },
                    { label: "Storage", value: "35 GB SSD" }
                ]
            }
        }
    },
    {
        id: "12",
        title: "Apex Legends",
        image: "https://media.contentapi.ea.com/content/dam/apex-legends/images/2019/01/apex-featured-image-16x9.jpg.adapt.crop191x100.1200w.jpg",
        backgroundImage: "https://w.wallhaven.cc/full/we/wallhaven-wekyv7.jpg",
        genres: ["FPS", "Battle Royale"],
        genre: "Battle Royale",
        description: "Conquer with character in Apex Legends, a free-to-play Battle Royale shooter where legendary characters with powerful abilities team up to battle for fortune & fame on the fringes of the Frontier.",
        price: 0,
        rating: 4.4,
        reviewCount: "456k",
        releaseDate: "Feb 4, 2019",
        developer: "Respawn Entertainment",
        publisher: "Electronic Arts",
        platforms: ["pc", "console", "mobile"],
        tags: ["Hero Shooter", "Team-Based", "Free to Play", "Fast-Paced", "Competitive"],
        isFree: true,
        features: [
            { icon: "person_add", title: "Character Rosters", description: "Master a growing roster of powerful Legends." },
            { icon: "group_work", title: "Team-Based Tactics", description: "Coordinate with your squad to outlast opponents." },
            { icon: "speed", title: "High Octane Action", description: "Fast-paced movement and fluid combat mechanics." },
            { icon: "update", title: "Seasonal Content", description: "New seasons bring new maps and characters." }
        ],
        systemRequirements: {
            windows: {
                minimum: [
                    { label: "OS", value: "Windows 10 64-bit" },
                    { label: "Processor", value: "Intel Core i3-6300 | AMD FX 4350" },
                    { label: "Memory", value: "6 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GT 640 | AMD Radeon HD 7730" },
                    { label: "Storage", value: "75 GB available space" }
                ],
                recommended: [
                    { label: "OS", value: "Windows 10/11 64-bit" },
                    { label: "Processor", value: "Intel i5 3570K | Ryzen 5 CPU" },
                    { label: "Memory", value: "8 GB RAM" },
                    { label: "Graphics", value: "NVIDIA GTX 970 | AMD Radeon R9 290" },
                    { label: "Storage", value: "75 GB available space" }
                ]
            }
        }
    }
];

// Helper function to get a game by ID
export function getGameById(id: string): GameData | undefined {
    return gamesData.find(game => game.id === id);
}

// Helper function to get trending games (top rated)
export function getTrendingGames(limit: number = 4): GameData[] {
    return [...gamesData]
        .sort((a, b) => (b.rating || 0) - (a.rating || 0))
        .slice(0, limit);
}

// Helper function to get games on sale
export function getGamesOnSale(limit: number = 4): GameData[] {
    return gamesData
        .filter(game => game.discount && game.discount > 0)
        .slice(0, limit);
}

// Helper function to get free games
export function getFreeGames(): GameData[] {
    return gamesData.filter(game => game.isFree);
}

// Helper function to get new releases
export function getNewReleases(limit: number = 4): GameData[] {
    return gamesData
        .filter(game => game.isNew || game.badge === "new")
        .slice(0, limit);
}
