/**
 * ML VMD AI - Homepage JavaScript
 * Created by VINO K
 * Handles all interactive features, animations, and AI integration
 */

// ===================================
// CONFIGURATION
// ===================================
const CONFIG = {
    GEMINI_API_KEY: "AIzaSyACAdv4Hl5Bqx3uKqwBE8j2RA7MWCWl98k",
    GEMINI_API_URL: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent"
};

// ===================================
// NAVBAR FUNCTIONALITY
// ===================================
class Navbar {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.mobileToggle = document.getElementById('mobileMenuToggle');
        this.navLinks = document.getElementById('navLinks');
        this.themeToggle = document.getElementById('theme-toggle');

        this.init();
    }

    init() {
        // Scroll effect
        window.addEventListener('scroll', () => this.handleScroll());

        // Mobile menu toggle
        if (this.mobileToggle) {
            this.mobileToggle.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Theme toggle
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Close mobile menu when clicking a link
        const links = this.navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 968) {
                    this.toggleMobileMenu();
                }
            });
        });
    }

    handleScroll() {
        if (window.scrollY > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    }

    toggleMobileMenu() {
        this.navLinks.classList.toggle('active');
        const icon = this.mobileToggle.querySelector('i');
        if (this.navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }

    toggleTheme() {
        const html = document.documentElement;
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Update icon
        const icon = this.themeToggle.querySelector('i');
        if (newTheme === 'dark') {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
}

// ===================================
// HERO PARTICLES ANIMATION
// ===================================
class ParticlesAnimation {
    constructor() {
        this.container = document.getElementById('heroParticles');
        this.particleCount = 50;
        this.init();
    }

    init() {
        if (!this.container) return;

        for (let i = 0; i < this.particleCount; i++) {
            this.createParticle();
        }
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';

        // Random animation duration
        particle.style.animationDuration = (Math.random() * 10 + 5) + 's';

        // Random delay
        particle.style.animationDelay = Math.random() * 5 + 's';

        // Random size
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        this.container.appendChild(particle);
    }
}

// ===================================
// SCROLL ANIMATIONS
// ===================================
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, this.observerOptions);

        // Observe all cards and sections
        const elements = document.querySelectorAll('.feature-card, .project-card, .stat-item');
        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
}

// ===================================
// AI ASSISTANT
// ===================================
class AIAssistant {
    constructor() {
        this.input = document.getElementById('aiInput');
        this.askBtn = document.getElementById('askAiBtn');
        this.output = document.getElementById('aiOutput');
        this.loading = document.getElementById('aiLoading');
        this.response = document.getElementById('aiResponse');
        this.suggestions = document.querySelectorAll('.suggestion-chip');

        this.init();
    }

    init() {
        if (!this.askBtn) return;

        // Ask button click
        this.askBtn.addEventListener('click', () => this.askQuestion());

        // Enter key in input
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.askQuestion();
            }
        });

        // Suggestion chips
        this.suggestions.forEach(chip => {
            chip.addEventListener('click', () => {
                const question = chip.getAttribute('data-question');
                this.input.value = question;
                this.askQuestion();
            });
        });
    }

    async askQuestion() {
        const question = this.input.value.trim();

        if (!question) {
            this.showError('Please enter a question');
            return;
        }

        // Show loading state
        this.output.classList.add('active');
        this.loading.style.display = 'flex';
        this.response.style.display = 'none';
        this.askBtn.disabled = true;

        try {
            const answer = await this.callGeminiAPI(question);
            this.showResponse(answer);
        } catch (error) {
            console.error('AI Error:', error);
            const errorMessage = error.message.includes('Rate limit')
                ? "I'm receiving too many requests right now. Please wait a minute and try again."
                : "Sorry, I encountered an error. Please check your connection and try again.";
            this.showError(errorMessage);
        } finally {
            this.askBtn.disabled = false;
        }
    }

    async callGeminiAPI(question) {
        const prompt = `You are ML VMD AI, an expert machine learning assistant. Answer the following question concisely and clearly:\n\n${question}`;

        const requestBody = {
            contents: [{
                parts: [{
                    text: prompt
                }]
            }],
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 500,
            }
        };

        const response = await fetch(`${CONFIG.GEMINI_API_URL}?key=${CONFIG.GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            if (response.status === 429) {
                throw new Error('Rate limit exceeded. Please wait a moment before trying again.');
            }
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('Invalid API response');
        }
    }

    showResponse(text) {
        this.loading.style.display = 'none';
        this.response.style.display = 'block';

        // Format the response with markdown-like styling
        const formattedText = this.formatResponse(text);
        this.response.innerHTML = formattedText;
    }

    formatResponse(text) {
        // Simple formatting: convert **bold** and add line breaks
        let formatted = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br>');

        return `<p>${formatted}</p>`;
    }

    showError(message) {
        this.loading.style.display = 'none';
        this.response.style.display = 'block';
        this.response.innerHTML = `<p style="color: #ef4444;"><i class="fas fa-exclamation-circle"></i> ${message}</p>`;
        this.output.classList.add('active');
    }
}

// ===================================
// SMOOTH SCROLL
// ===================================
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// ===================================
// STATS COUNTER ANIMATION
// ===================================
class StatsCounter {
    constructor() {
        this.stats = document.querySelectorAll('.stat-number');
        this.animated = false;
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animated) {
                    this.animateCounters();
                    this.animated = true;
                }
            });
        }, { threshold: 0.5 });

        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            observer.observe(statsSection);
        }
    }

    animateCounters() {
        this.stats.forEach(stat => {
            const target = stat.textContent;
            const isPercentage = target.includes('%');
            const isPlus = target.includes('+');
            const number = parseInt(target.replace(/[^0-9]/g, ''));

            let current = 0;
            const increment = number / 50;
            const duration = 2000;
            const stepTime = duration / 50;

            const timer = setInterval(() => {
                current += increment;
                if (current >= number) {
                    current = number;
                    clearInterval(timer);
                }

                let display = Math.floor(current).toString();
                if (isPlus) display += '+';
                if (isPercentage) display += '%';

                stat.textContent = display;
            }, stepTime);
        });
    }
}

// ===================================
// INITIALIZE ON PAGE LOAD
// ===================================
window.initHome = function () {
    console.log("Initializing Home...");
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Update theme toggle icon
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (savedTheme === 'dark') {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }

    // Initialize all components
    new Navbar();
    new ParticlesAnimation();
    new ScrollAnimations();
    new AIAssistant();
    new SmoothScroll();
    new StatsCounter();

    console.log('🚀 ML VMD AI Homepage Loaded Successfully!');
    console.log('Created by VINO K');
};

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Add active class to current nav link
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Prevent default behavior for demo project links
document.addEventListener('click', (e) => {
    if (e.target.closest('.project-btn')) {
        const link = e.target.closest('.project-btn');
        const href = link.getAttribute('href');

        // Check if projects page exists, otherwise show alert
        if (href && href.includes('projects.html')) {
            // Allow navigation
            return true;
        }
    }
});
