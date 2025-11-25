/**
 * ML VMD AI - Algorithms Page JavaScript
 * Created by VINO K
 * Handles algorithm display, search, filtering, and AI integration
 */

// ===================================
// STATE MANAGEMENT
// ===================================
const state = {
    allAlgorithms: [],
    filteredAlgorithms: [],
    currentCategory: 'all',
    searchQuery: '',
    viewedAlgorithms: [],
    favorites: JSON.parse(localStorage.getItem('ml_favorites') || '[]')
};

// ===================================
// INITIALIZATION
// ===================================
window.initAlgorithms = function () {
    console.log("Initializing Algorithms Page...");

    // Re-select elements inside init to ensure they exist in the DOM
    const elements = {
        searchInput: document.getElementById('searchInput'),
        clearSearch: document.getElementById('clearSearch'),
        categoryFilters: document.getElementById('categoryFilters'),
        algorithmsGrid: document.getElementById('algorithmsGrid'),
        resultsCount: document.getElementById('countText'),
        noResults: document.getElementById('noResults'),
        loadingState: document.getElementById('loadingState'),
        aiSubtitleText: document.getElementById('aiSubtitleText'),
        recommendationContent: document.getElementById('recommendationContent'),
        themeToggle: document.getElementById('theme-toggle'),
        mobileToggle: document.getElementById('mobileMenuToggle'),
        navLinks: document.getElementById('navLinks')
    };

    // Store elements in a way accessible to other functions if needed, 
    // or just pass them around. For simplicity, we'll attach to state or window, 
    // but better to keep scope clean.
    // Since functions like handleSearch need access, we'll update a module-level variable
    // or use a closure.

    // Update the module-level elements object
    window.algoElements = elements;

    loadTheme(elements);
    loadAlgorithms(elements);
    setupEventListeners(elements);
    generateAISubtitle(elements);
    updateRecommendations(elements);
    console.log('🚀 Algorithms Page Loaded Successfully!');
};

// ===================================
// THEME MANAGEMENT
// ===================================
function loadTheme(elements) {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme, elements);
}

function toggleTheme(elements) {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme, elements);
}

function updateThemeIcon(theme, elements) {
    if (elements && elements.themeToggle) {
        const icon = elements.themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
}

// ===================================
// EVENT LISTENERS
// ===================================
function setupEventListeners(elements) {
    if (elements.searchInput) elements.searchInput.addEventListener('input', (e) => handleSearch(e, elements));
    if (elements.clearSearch) elements.clearSearch.addEventListener('click', () => clearSearch(elements));

    if (elements.categoryFilters) {
        const filterButtons = elements.categoryFilters.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => handleCategoryFilter(btn, elements));
        });
    }

    if (elements.themeToggle) elements.themeToggle.addEventListener('click', () => toggleTheme(elements));
    if (elements.mobileToggle) elements.mobileToggle.addEventListener('click', () => toggleMobileMenu(elements));

    window.addEventListener('scroll', handleNavbarScroll);
}

function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

function toggleMobileMenu(elements) {
    elements.navLinks.classList.toggle('active');
    const icon = elements.mobileToggle.querySelector('i');
    if (elements.navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

// ===================================
// ALGORITHMS LOADING
// ===================================
function loadAlgorithms(elements) {
    // ALGORITHMS global should be available from algorithms_data.js
    if (typeof ALGORITHMS !== 'undefined') {
        state.allAlgorithms = ALGORITHMS;
        state.filteredAlgorithms = state.allAlgorithms;
        renderAlgorithms(elements);
        updateResultsCount(elements);
        if (elements.loadingState) elements.loadingState.classList.add('hidden');
    } else if (window.algorithmsData) {
        state.allAlgorithms = window.algorithmsData;
        state.filteredAlgorithms = state.allAlgorithms;
        renderAlgorithms(elements);
        updateResultsCount(elements);
        if (elements.loadingState) elements.loadingState.classList.add('hidden');
    } else {
        console.error('Algorithms data not loaded');
        if (elements.loadingState) elements.loadingState.innerHTML = '<p style="color: #ef4444;">Error loading algorithms</p>';
    }
}

// ===================================
// SEARCH & FILTER
// ===================================
function handleSearch(e, elements) {
    state.searchQuery = e.target.value.toLowerCase().trim();
    if (elements.clearSearch) elements.clearSearch.classList.toggle('hidden', !state.searchQuery);
    filterAlgorithms(elements);
}

function clearSearch(elements) {
    if (elements.searchInput) elements.searchInput.value = '';
    state.searchQuery = '';
    if (elements.clearSearch) elements.clearSearch.classList.add('hidden');
    filterAlgorithms(elements);
}

function handleCategoryFilter(button, elements) {
    const allButtons = elements.categoryFilters.querySelectorAll('.filter-btn');
    allButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    state.currentCategory = button.getAttribute('data-category');
    filterAlgorithms(elements);
}

function filterAlgorithms(elements) {
    let filtered = state.allAlgorithms;

    if (state.currentCategory !== 'all') {
        filtered = filtered.filter(algo => algo.category === state.currentCategory);
    }

    if (state.searchQuery) {
        filtered = filtered.filter(algo =>
            algo.name.toLowerCase().includes(state.searchQuery) ||
            algo.description.toLowerCase().includes(state.searchQuery) ||
            algo.category.toLowerCase().includes(state.searchQuery)
        );
    }

    state.filteredAlgorithms = filtered;
    renderAlgorithms(elements);
    updateResultsCount(elements);
}

// ===================================
// RENDERING
// ===================================
function renderAlgorithms(elements) {
    if (!elements.algorithmsGrid) return;

    if (state.filteredAlgorithms.length === 0) {
        elements.algorithmsGrid.classList.add('hidden');
        if (elements.noResults) elements.noResults.classList.remove('hidden');
        return;
    }

    elements.algorithmsGrid.classList.remove('hidden');
    if (elements.noResults) elements.noResults.classList.add('hidden');
    elements.algorithmsGrid.innerHTML = '';

    state.filteredAlgorithms.forEach((algo, index) => {
        const card = createAlgorithmCard(algo, index);
        elements.algorithmsGrid.appendChild(card);
    });

    observeCards();
}

function createAlgorithmCard(algo, index) {
    const card = document.createElement('div');
    card.className = 'algorithm-card glass';
    card.style.animationDelay = `${index * 0.05}s`;

    const isFavorite = state.favorites.includes(algo.id);
    const badgeClass = (algo.difficulty || 'beginner').toLowerCase();
    const typeIcon = getTypeIcon(algo.type);

    card.innerHTML = `
        <div class="card-header">
            <span class="difficulty-badge ${badgeClass}">${algo.difficulty || 'Beginner'}</span>
            <div class="header-actions">
                <button class="favorite-btn ${isFavorite ? 'active' : ''}" 
                        onclick="toggleFavorite('${algo.id}', this)" 
                        aria-label="Toggle favorite">
                    <i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <span class="type-icon" title="${algo.type}">
                    <i class="${typeIcon}"></i>
                </span>
            </div>
        </div>
        
        <h3 class="algorithm-name">${algo.name}</h3>
        
        <div class="algorithm-meta">
            <span class="category-tag">
                <i class="fas fa-tag"></i>
                ${algo.category}
            </span>
            <span class="type-tag">
                <i class="fas fa-cube"></i>
                ${algo.type}
            </span>
        </div>
        
        <p class="algorithm-description">${algo.description}</p>
        
        <div class="card-actions">
            <button class="btn btn-secondary btn-sm" onclick="openLearnPage('${algo.id}')">
                <i class="fas fa-book-open"></i>
                Learn
            </button>
            <button class="btn btn-primary btn-sm" onclick="openPlayground('${algo.id}')">
                <i class="fas fa-play"></i>
                Try It
            </button>
            <button class="btn btn-ai btn-sm" onclick="openAIForAlgorithm('${algo.name}')">
                <i class="fas fa-robot"></i>
                Ask AI
            </button>
        </div>
    `;

    return card;
}

function getTypeIcon(type) {
    const icons = {
        'Classification': 'fas fa-sitemap',
        'Regression': 'fas fa-chart-line',
        'Clustering': 'fas fa-project-diagram',
        'Deep Learning': 'fas fa-brain',
        'Neural Network': 'fas fa-network-wired',
        'Reduction': 'fas fa-compress-alt',
        'Anomaly Detection': 'fas fa-exclamation-triangle',
        'Time Series': 'fas fa-clock',
        'RL': 'fas fa-gamepad',
        'NLP': 'fas fa-language',
        'Optimization': 'fas fa-cogs',
        'Probabilistic': 'fas fa-dice',
        'Collaborative Filtering': 'fas fa-users',
        'Content-Based': 'fas fa-file-alt',
        'Ensemble': 'fas fa-layer-group',
        'Structure': 'fas fa-cubes',
        'Generative': 'fas fa-magic',
        'Visualization': 'fas fa-eye',
        'Evolutionary': 'fas fa-dna'
    };
    return icons[type] || 'fas fa-cube';
}

function updateResultsCount(elements) {
    const count = state.filteredAlgorithms.length;
    if (elements.resultsCount) elements.resultsCount.textContent = `Showing ${count} algorithm${count !== 1 ? 's' : ''}`;
}

// ===================================
// SCROLL ANIMATIONS
// ===================================
function observeCards() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    const cards = document.querySelectorAll('.algorithm-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// ===================================
// ACTIONS & NAVIGATION
// ===================================
function openLearnPage(algorithmId) {
    trackViewedAlgorithm(algorithmId);
    // Use router if available, else fallback
    if (window.router) window.router.navigate(`algorithm.html?id=${algorithmId}`);
    else window.location.href = `algorithm.html?id=${algorithmId}`;
}

function openPlayground(algorithmId) {
    trackViewedAlgorithm(algorithmId);
    if (window.router) window.router.navigate(`playground.html?model=${algorithmId}`);
    else window.location.href = `playground.html?model=${algorithmId}`;
}

function toggleFavorite(id, btn) {
    const index = state.favorites.indexOf(id);
    if (index === -1) {
        state.favorites.push(id);
        btn.classList.add('active');
        btn.querySelector('i').classList.replace('far', 'fas');
    } else {
        state.favorites.splice(index, 1);
        btn.classList.remove('active');
        btn.querySelector('i').classList.replace('fas', 'far');
    }
    localStorage.setItem('ml_favorites', JSON.stringify(state.favorites));
}

function trackViewedAlgorithm(id) {
    if (!state.viewedAlgorithms.includes(id)) {
        state.viewedAlgorithms.push(id);
        // We need elements to update recommendations, but we might not have them in this scope easily
        // if called from onclick. 
        // Best effort:
        if (window.algoElements) updateRecommendations(window.algoElements);
    }
}

// ===================================
// AI FEATURES
// ===================================
async function generateAISubtitle(elements) {
    if (!elements.aiSubtitleText) return;
    try {
        const prompt = "Write a short inspirational sentence about exploring machine learning algorithms.";
        const response = typeof askGemini !== 'undefined' ? await askGemini(prompt) : "Master algorithms through interactive learning!";
        elements.aiSubtitleText.textContent = response.replace(/['"]/g, '');
    } catch (error) {
        elements.aiSubtitleText.textContent = "Master algorithms through interactive learning and practice!";
    }
}

async function updateRecommendations(elements) {
    if (state.viewedAlgorithms.length === 0 || !elements.recommendationContent) return;

    try {
        const viewedNames = state.viewedAlgorithms
            .map(id => state.allAlgorithms.find(a => a.id === id)?.name)
            .filter(Boolean)
            .join(', ');

        const prompt = `Based on these viewed ML algorithms: ${viewedNames}. Suggest 3 related algorithms to learn next. Format as a numbered list.`;
        const response = typeof askGemini !== 'undefined' ? await askGemini(prompt) : "1. Linear Regression<br>2. Decision Trees<br>3. K-Means";

        const formatted = response.replace(/\n/g, '<br>');
        elements.recommendationContent.innerHTML = `
            <p class="recommendation-intro">Based on what you viewed, here are algorithms you should learn next:</p>
            <div class="recommendation-list">${formatted}</div>
        `;
    } catch (error) {
        console.error('Recommendations Error:', error);
    }
}

// Export functions
window.openLearnPage = openLearnPage;
window.openPlayground = openPlayground;
window.toggleFavorite = toggleFavorite;
// openAIForAlgorithm is likely global from ai_popup.js
