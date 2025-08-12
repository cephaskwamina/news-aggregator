class NewsAPI {
    constructor() {
        // Initialize with your API key and base URL
        this.apiKey = 'YOUR_API_KEY'; 
        this.baseUrl = 'https://newsapi.org/v2';
        this.cnnSources = 'cnn';
    }
    // Fetch news articles from CNN sources
    async fetchNews(category = 'general', pageSize = 12) {
        try {
            console.log(`Fetching ${category} news from CNN sources...`);
            await this.delay(800);
            return this.getMockCNNNews(category);
        } catch (error) {
            console.error('Error fetching news:', error);
            throw error;
        }
    }
    // Simulate a delay to mimic API response time
    async delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Mock function to simulate fetching news from CNN
    getMockCNNNews(category) {
        const baseNews = [
            {
                title: "Global AI Summit 2024 Concludes with Historic Agreement on Ethical Guidelines",
                description: "World leaders and tech executives have reached a landmark agreement on international AI ethics standards, establishing new frameworks for responsible development and deployment of artificial intelligence systems.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/1E293B/6366F1?text=AI+Summit+2024",
                publishedAt: "2024-01-15T10:30:00Z",
                source: {
                    name: "CNN Technology"
                }
            },
            {
                title: "Mars Rover Discovers Evidence of Ancient Microbial Life",
                description: "NASA's Perseverance rover has detected complex organic molecules in Martian rock samples, providing the strongest evidence yet of past microbial life on the Red Planet.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/121826/8B5CF6?text=Mars+Discovery",
                publishedAt: "2024-01-14T15:45:00Z",
                source: {
                    name: "CNN Science"
                }
            },
            {
                title: "Historic Climate Accord Signed by 195 Nations at COP29",
                description: "In a groundbreaking move, countries have committed to achieving net-zero emissions by 2050 with concrete milestones and financial mechanisms to support developing nations in their transition to renewable energy.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/1E293B/10B981?text=Climate+Accord",
                publishedAt: "2024-01-13T09:20:00Z",
                source: {
                    name: "CNN Politics"
                }
            },
            {
                title: "Quantum Computing Breakthrough Enables 1000-Qubit Processor",
                description: "Researchers at Quantum Labs have unveiled a stable 1000-qubit quantum processor, marking a significant leap toward practical quantum computing applications in medicine, cryptography, and materials science.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/121826/F59E0B?text=Quantum+Computing",
                publishedAt: "2024-01-12T14:10:00Z",
                source: {
                    name: "CNN Technology"
                }
            },
            {
                title: "Olympic Games Paris 2024 Unveil Sustainable Infrastructure",
                description: "Organizers have revealed the completed eco-friendly venues for this summer's Olympics, featuring solar-powered stadiums, water recycling systems, and carbon-neutral transportation networks.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/1E293B/EC4899?text=Paris+2024+Olympics",
                publishedAt: "2024-01-11T11:35:00Z",
                source: {
                    name: "CNN Sports"
                }
            },
            {
                title: "CRISPR Gene Therapy Cures Genetic Disorder in Clinical Trial",
                description: "A revolutionary gene-editing treatment has successfully cured patients with sickle cell disease in phase 3 trials, marking a new era in precision medicine and genetic therapies.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/121826/10B981?text=Gene+Therapy",
                publishedAt: "2024-01-10T08:50:00Z",
                source: {
                    name: "CNN Health"
                }
            },
            {
                title: "Global Election Super Cycle Begins with Key Democratic Transitions",
                description: "Over 50 countries are holding national elections in 2024, including major democracies, in what analysts are calling the largest democratic exercise in human history.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/1E293B/6366F1?text=Global+Elections",
                publishedAt: "2024-01-09T13:25:00Z",
                source: {
                    name: "CNN Politics"
                }
            },
            {
                title: "Electric Aviation Takes Flight with First Commercial Electric Airline",
                description: "The world's first fully electric commercial airline has launched operations, connecting regional cities with zero-emission aircraft that promise to revolutionize short-haul air travel.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/121826/8B5CF6?text=Electric+Aviation",
                publishedAt: "2024-01-08T16:40:00Z",
                source: {
                    name: "CNN Technology"
                }
            },
            {
                title: "World Cup 2024: Underdog Nation Reaches Final for First Time",
                description: "In a stunning upset, the previously unranked team has advanced to the championship match, capturing the world's attention with their innovative playing style and team spirit.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/1E293B/EF4444?text=World+Cup+2024",
                publishedAt: "2024-01-07T19:15:00Z",
                source: {
                    name: "CNN Sports"
                }
            },
            {
                title: "Deep Sea Exploration Reveals New Species in Mariana Trench",
                description: "A deep-sea expedition has discovered over 30 previously unknown species in the Mariana Trench, including bioluminescent creatures and organisms that thrive in extreme pressure environments.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/121826/06B6D4?text=Deep+Sea+Discovery",
                publishedAt: "2024-01-06T07:30:00Z",
                source: {
                    name: "CNN Science"
                }
            },
            {
                title: "Metaverse Commerce Reaches $1 Trillion in Annual Transactions",
                description: "Virtual economies have achieved mainstream adoption as consumers spend record amounts on digital goods, virtual real estate, and NFT-based experiences in immersive online worlds.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/1E293B/6366F1?text=Metaverse+Economy",
                publishedAt: "2024-01-05T12:20:00Z",
                source: {
                    name: "CNN Technology"
                }
            },
            {
                title: "Global Renewable Energy Capacity Surpasses Fossil Fuels",
                description: "For the first time in history, renewable energy sources generate more electricity worldwide than coal, oil, and natural gas combined, marking a pivotal moment in the energy transition.",
                url: "#",
                urlToImage: "https://placehold.co/600x400/121826/10B981?text=Renewable+Energy",
                publishedAt: "2024-01-04T14:55:00Z",
                source: {
                    name: "CNN Environment"
                }
            }
        ];

        // Filter news based on the selected category
        if (category !== 'general') {
            return baseNews.filter(news => 
                news.source.name.toLowerCase().includes(category) || 
                news.title.toLowerCase().includes(category) ||
                news.description.toLowerCase().includes(category)
            ).slice(0, 6);
        }

        return baseNews.slice(0, 12);
    }
}

// News aggregator class to manage news display and interactions
class NewsAggregator2024 {
    constructor() {
        this.currentCategory = 'general';
        this.currentFilter = 'latest';
        this.newsContainer = document.getElementById('news-container');
        this.searchInput = document.querySelector('.search-input');
        this.newsAPI = new NewsAPI();
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadNews();
    }

    async loadNews() {
        try {
            this.showLoading();
            const news = await this.newsAPI.fetchNews(this.currentCategory);
            this.displayNews(news);
        } catch (error) {
            this.showError("Failed to load news. Please try again later.");
            console.error('Error loading news:', error);
        }
    }

    
    bindEvents() {
        // Category navigation
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const category = link.getAttribute('data-category');
                this.setActiveCategory(category);
                this.loadNews();
            });
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = btn.getAttribute('data-filter');
                this.setActiveFilter(filter);
                this.filterNews();
            });
        });

        // Search input
        this.searchInput.addEventListener('input', (e) => {
            this.searchNews(e.target.value);
        });
    }

    setActiveCategory(category) {
        this.currentCategory = category;
        document.querySelectorAll('nav a').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`nav a[data-category="${category}"]`).classList.add('active');
    }

    setActiveFilter(filter) {
        this.currentFilter = filter;
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`.filter-btn[data-filter="${filter}"]`).classList.add('active');
    }

    showLoading() {
        this.newsContainer.innerHTML = `
            <div class="loading">Loading today's news articles...</div>
        `;
    }

    showError(message) {
        this.newsContainer.innerHTML = `
            <div class="error">
                <p>${message}</p>
            </div>
        `;
    }

    formatTime(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
        
        if (diffInHours < 1) {
            const diffInMinutes = Math.floor((now - date) / (1000 * 60));
            return `${diffInMinutes}m ago`;
        } else if (diffInHours < 24) {
            return `${diffInHours}h ago`;
        } else if (diffInHours < 48) {
            return 'Yesterday';
        } else {
            return date.toLocaleDateString();
        }
    }

    displayNews(news) {
        if (!news || news.length === 0) {
            this.newsContainer.innerHTML = `
                <div class="error">
                    <p>No news articles found. Please try a different category or check back later.</p>
                </div>
            `;
            return;
        }

        // Create a container for the news cards
        const container = document.createElement('div');
        container.className = 'news-grid animated';
        
        news.forEach((newsItem, index) => {
            const newsCard = document.createElement('article');
            newsCard.className = 'news-card';
            newsCard.style.animationDelay = `${0.3 + index * 0.1}s`;
            
            newsCard.innerHTML = `
                <img src="${newsItem.urlToImage}" alt="${newsItem.title}" class="news-image">
                <div class="news-content">
                    <span class="news-source">${newsItem.source.name}</span>
                    <h3 class="news-title">${newsItem.title}</h3>
                    <p class="news-description">${newsItem.description}</p>
                    <div class="news-meta">
                        <span class="news-time">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            ${this.formatTime(newsItem.publishedAt)}
                        </span>
                    </div>
                    <a href="${newsItem.url}" class="read-more" target="_blank">
                        Continue reading
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                </div>
            `;
            
            container.appendChild(newsCard);
        });
        
        this.newsContainer.innerHTML = '';
        this.newsContainer.appendChild(container);
    }
    // Filter news based on the current category and filter
    filterNews() {
        this.showLoading();
        setTimeout(() => {
            this.loadNews();
        }, 600);
    }

    searchNews(query) {
        if (!query.trim()) {
            this.loadNews();
            return;
        }

        this.showLoading();
        
        // Simulate a search operation with a delay
        setTimeout(() => {
            this.newsContainer.innerHTML = `
                <div class="error">
                    <p>Search functionality would show results for "${query}" here. In a real implementation, this would query the CNN API with your search term.</p>
                </div>
            `;
        }, 800);
    }
}

// Initialize the news aggregator when the document is ready
document.addEventListener('DOMContentLoaded', () => {
    new NewsAggregator2024();
});