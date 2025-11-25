/**
 * ML VMD AI - AI Popup & Gemini Integration
 * Handles the AI explanation popup and Gemini API calls
 */

const AI_CONFIG = {
    API_KEY: "AIzaSyACAdv4Hl5Bqx3uKqwBE8j2RA7MWCWl98k",
    API_URL: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent"
};

class AIPopup {
    constructor() {
        this.modal = document.getElementById('aiModal');
        this.modalBody = document.getElementById('modalBody');
        this.modalTitle = document.getElementById('modalTitle');
        this.closeBtn = document.getElementById('modalClose');
        this.overlay = document.getElementById('modalOverlay');

        this.init();
    }

    init() {
        if (this.closeBtn) this.closeBtn.addEventListener('click', () => this.close());
        if (this.overlay) this.overlay.addEventListener('click', () => this.close());

        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isVisible()) {
                this.close();
            }
        });
    }

    isVisible() {
        return this.modal && !this.modal.classList.contains('hidden');
    }

    open(title, content = null) {
        if (!this.modal) {
            // Try to re-select if modal was injected dynamically
            this.modal = document.getElementById('aiModal');
            this.modalBody = document.getElementById('modalBody');
            this.modalTitle = document.getElementById('modalTitle');
            this.closeBtn = document.getElementById('modalClose');
            this.overlay = document.getElementById('modalOverlay');
            this.init(); // Re-bind events
        }

        if (!this.modal) {
            console.error("AI Modal not found in DOM");
            return;
        }

        this.modalTitle.textContent = title;
        this.modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';

        if (content) {
            this.modalBody.innerHTML = content;
        } else {
            this.showLoading();
        }
    }

    close() {
        if (!this.modal) return;
        this.modal.classList.add('hidden');
        document.body.style.overflow = '';
    }

    showLoading(message = "AI is analyzing...") {
        this.modalBody.innerHTML = `
            <div class="ai-loading">
                <div class="loading-spinner"></div>
                <p>${message}</p>
            </div>
        `;
    }

    showError(message) {
        this.modalBody.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-circle"></i>
                <p>${message}</p>
            </div>
        `;
    }

    displayResponse(text) {
        // Format markdown-like text
        const formatted = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br>')
            .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');

        this.modalBody.innerHTML = `
            <div class="ai-explanation">
                ${formatted}
            </div>
            <div class="ai-actions mt-4">
                <p class="text-muted text-sm mb-2">Ask a follow-up question:</p>
                <div class="ai-input-group">
                    <input type="text" id="followUpInput" class="search-input" placeholder="e.g., Give me a code example...">
                    <button id="followUpBtn" class="btn btn-primary">Ask</button>
                </div>
            </div>
        `;

        // Attach listener for follow-up
        const btn = document.getElementById('followUpBtn');
        const input = document.getElementById('followUpInput');
        if (btn && input) {
            btn.addEventListener('click', () => {
                if (input.value.trim()) {
                    this.handleFollowUp(input.value.trim());
                }
            });
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && input.value.trim()) {
                    this.handleFollowUp(input.value.trim());
                }
            });
        }
    }

    async handleFollowUp(question) {
        this.showLoading("Thinking...");
        try {
            const response = await askGemini(question);
            this.displayResponse(response);
        } catch (error) {
            this.showError("Failed to get response. Please try again.");
        }
    }
}

// Global AI Popup Instance
let aiPopupInstance = null;

window.initAIPopup = function () {
    aiPopupInstance = new AIPopup();
};

/**
 * Core Gemini API Function
 * @param {string} question - The prompt to send to Gemini
 * @returns {Promise<string>} - The text response
 */
async function askGemini(question) {
    try {
        const response = await fetch(`${AI_CONFIG.API_URL}?key=${AI_CONFIG.API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{
                    role: "user",
                    parts: [{ text: question }]
                }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 1000,
                }
            })
        });

        if (!response.ok) {
            if (response.status === 429) {
                throw new Error('Rate limit exceeded. Please wait a moment before trying again.');
            }
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        return data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI.";
    } catch (error) {
        console.error("Gemini API Error:", error);
        throw error;
    }
}

/**
 * Open AI Popup for a specific algorithm
 * @param {string} algorithmName - Name of the algorithm
 */
async function openAIForAlgorithm(algorithmName) {
    if (!aiPopupInstance) aiPopupInstance = new AIPopup();

    aiPopupInstance.open(`${algorithmName} - AI Explanation`);

    const prompt = `You are an expert ML tutor. Explain the "${algorithmName}" algorithm in simple terms.
            Include:
        1. What is it?
        2. Real-world example
        3. Pros & Cons
        4. When to use it
    
    Keep it concise and easy to understand.`;

    try {
        const response = await askGemini(prompt);
        aiPopupInstance.displayResponse(response);
    } catch (error) {
        aiPopupInstance.showError("Sorry, I couldn't generate an explanation at this moment.");
    }
}

// Export functions globally
window.askGemini = askGemini;
window.openAIForAlgorithm = openAIForAlgorithm;
