
// SPA Router
class Router {
    constructor() {
        this.appContent = document.getElementById('app-content');
        this.navLinks = document.querySelectorAll('.nav-links a');
        this.init();
    }

    init() {
        // Intercept clicks
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && link.href && link.href.startsWith(window.location.origin)) {
                // Ignore hash links
                if (link.getAttribute('href').startsWith('#')) return;

                const path = new URL(link.href).pathname;
                // Only intercept .html or root
                if (path.endsWith('.html') || path.endsWith('/')) {
                    e.preventDefault();
                    // Handle query params
                    const fullPath = path + window.location.search;
                    this.navigate(link.getAttribute('href')); // Use relative path from href to preserve query params if any
                }
            }
        });

        // Handle Back/Forward
        window.addEventListener('popstate', () => {
            this.loadPage(window.location.pathname + window.location.search);
        });

        // Initial Load
        this.loadPage(window.location.pathname + window.location.search);
    }

    navigate(path) {
        window.history.pushState({}, '', path);
        this.loadPage(path);
    }

    async loadPage(path) {
        // Normalize path (remove query params for file fetching)
        let url = path;
        if (url.startsWith('/')) url = url.substring(1); // Remove leading slash
        if (url === '' || url === '/') url = 'index.html';

        // Split query params
        const [filePath, query] = url.split('?');
        const page = filePath.split('/').pop() || 'index.html';

        console.log(`Loading page: ${page}`);

        // Update Active Link
        this.navLinks.forEach(link => {
            const linkPath = link.getAttribute('href');
            if (linkPath === page) link.classList.add('active');
            else link.classList.remove('active');
        });

        // Determine Init Function
        let initFunc = null;
        if (page === 'index.html') initFunc = 'initHome';
        else if (page === 'playground.html') initFunc = 'initPlayground';
        else if (page === 'algorithms.html') initFunc = 'initAlgorithms';
        else if (page === 'algorithm.html') initFunc = 'initAlgorithmDetail';
        else if (page === 'quiz.html') initFunc = 'initQuiz';
        else if (page === 'dashboard.html') initFunc = 'initDashboard';
        else if (page === 'chatbot.html') initFunc = 'initChatbot';
        else if (page === 'upload.html') initFunc = 'initUpload';
        else if (page === 'profile.html') initFunc = 'initProfile';

        await this.fetchAndRender(page, initFunc);
    }

    async fetchAndRender(url, initFuncName) {
        try {
            this.appContent.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';

            const response = await fetch(url);
            if (!response.ok) throw new Error('Page not found');
            const text = await response.text();

            const parser = new DOMParser();
            const doc = parser.parseFromString(text, 'text/html');

            const newContent = document.createElement('div');

            // Extraction Logic
            if (url.includes('playground.html')) {
                const layout = doc.querySelector('.playground-layout');
                const modal = doc.getElementById('upload-modal');
                if (layout) newContent.appendChild(layout);
                if (modal) newContent.appendChild(modal);
            } else if (url.includes('index.html')) {
                const sections = doc.querySelectorAll('section');
                sections.forEach(sec => newContent.appendChild(sec));
            } else if (url.includes('algorithms.html')) {
                const sections = doc.querySelectorAll('section');
                sections.forEach(sec => newContent.appendChild(sec));
                const modals = doc.querySelectorAll('.modal');
                modals.forEach(m => newContent.appendChild(m));
            } else if (url.includes('algorithm.html')) {
                const container = doc.querySelector('.container') || doc.querySelector('main');
                if (container) {
                    Array.from(container.children).forEach(child => newContent.appendChild(child.cloneNode(true)));
                } else {
                    Array.from(doc.body.children).forEach(child => {
                        if (child.tagName !== 'NAV' && child.tagName !== 'FOOTER' && child.tagName !== 'SCRIPT') {
                            newContent.appendChild(child.cloneNode(true));
                        }
                    });
                }
                const modals = doc.querySelectorAll('.modal');
                modals.forEach(m => newContent.appendChild(m));
            } else if (url.includes('quiz.html')) {
                const container = doc.querySelector('.quiz-container') || doc.querySelector('.container');
                if (container) newContent.appendChild(container.cloneNode(true));
            } else if (url.includes('projects.html')) {
                const container = doc.querySelector('.project-container') || doc.querySelector('.container');
                if (container) newContent.appendChild(container.cloneNode(true));
            } else if (url.includes('dashboard.html')) {
                const container = doc.querySelector('.dashboard-container') || doc.querySelector('.container');
                if (container) newContent.appendChild(container.cloneNode(true));
            } else if (url.includes('chatbot.html')) {
                const container = doc.querySelector('.chat-container') || doc.querySelector('.container');
                if (container) newContent.appendChild(container.cloneNode(true));
            } else if (url.includes('upload.html')) {
                const container = doc.querySelector('.upload-container') || doc.querySelector('.container');
                if (container) newContent.appendChild(container.cloneNode(true));
            } else if (url.includes('profile.html')) {
                const container = doc.querySelector('.profile-container') || doc.querySelector('.container');
                if (container) newContent.appendChild(container.cloneNode(true));
            } else {
                // Fallback
                const main = doc.querySelector('main') || doc.querySelector('.container') || doc.body;
                Array.from(main.children).forEach(child => {
                    if (child.tagName !== 'NAV' && child.tagName !== 'FOOTER' && child.tagName !== 'SCRIPT') {
                        newContent.appendChild(child.cloneNode(true));
                    }
                });
            }

            this.appContent.innerHTML = '';
            this.appContent.appendChild(newContent);

            // Execute Init Function
            if (initFuncName && window[initFuncName]) {
                window[initFuncName]();
            }

            // Always init AI Popup if the modal exists in the new content
            if (document.getElementById('aiModal') && window.initAIPopup) {
                window.initAIPopup();
            }

        } catch (err) {
            console.error(err);
            this.appContent.innerHTML = '<div class="error-msg">Failed to load page.</div>';
        }
    }
}

// Initialize Router when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.router = new Router();
});
