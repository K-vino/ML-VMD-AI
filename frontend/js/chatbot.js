window.initChatbot = function () {
    console.log("Initializing Chatbot...");

    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const newChatBtn = document.getElementById('new-chat');

    if (!chatMessages || !chatInput || !sendBtn) return;

    let conversationHistory = [];

    // Auto-resize textarea
    chatInput.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = this.scrollHeight + 'px';
    });

    // Send message
    async function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';
        chatInput.style.height = 'auto';

        // Show typing indicator
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'typing-indicator active';
        typingIndicator.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
        chatMessages.appendChild(typingIndicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Get AI response
        try {
            const response = window.askGemini ? await window.askGemini(message) : "AI not connected.";
            typingIndicator.remove();
            addMessage(response, 'ai');

            // Store conversation
            conversationHistory.push({ user: message, ai: response });
            localStorage.setItem('chatHistory', JSON.stringify(conversationHistory));
        } catch (error) {
            typingIndicator.remove();
            addMessage('Sorry, I encountered an error. Please try again.', 'ai');
        }
    }

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';

        const content = document.createElement('div');
        content.className = 'message-content';

        // Format text with markdown-like syntax
        const formatted = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');
        content.innerHTML = `<p>${formatted}</p>`;

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        chatMessages.appendChild(messageDiv);

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Event listeners
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Quick prompts
    document.querySelectorAll('.quick-prompt').forEach(prompt => {
        prompt.addEventListener('click', () => {
            chatInput.value = prompt.dataset.prompt;
            sendMessage();
        });
    });

    // New chat
    if (newChatBtn) {
        newChatBtn.addEventListener('click', () => {
            chatMessages.innerHTML = '';
            conversationHistory = [];
            addMessage('👋 Hello! I\'m your ML Assistant. What would you like to learn today?', 'ai');
        });
    }

    // Load previous conversation
    // Only load if empty? Or always?
    // If we just reloaded the page, we might want to restore.
    // But if we navigated away and back, we might want to restore.
    const savedHistory = localStorage.getItem('chatHistory');
    if (savedHistory) {
        conversationHistory = JSON.parse(savedHistory);
        // If we want to display history, we should loop through it.
        // But the original code didn't loop to display, it just loaded it into memory?
        // Wait, the original code:
        // if (savedHistory) { conversationHistory = JSON.parse(savedHistory); }
        // It didn't actually render it! That seems like a bug or incomplete feature in original code.
        // I will render it for better UX.

        // Clear default welcome message if history exists?
        // Actually, let's just append history.
        if (conversationHistory.length > 0) {
            // Remove default message if it exists and is the only thing
            // But usually we start fresh.
            chatMessages.innerHTML = '';
            conversationHistory.forEach(turn => {
                addMessage(turn.user, 'user');
                addMessage(turn.ai, 'ai');
            });
        } else {
            // Ensure welcome message is there if no history
            if (chatMessages.children.length === 0) {
                addMessage('👋 Hello! I\'m your ML Assistant. What would you like to learn today?', 'ai');
            }
        }
    } else {
        // Default welcome if no history and empty
        if (chatMessages.children.length === 0) {
            addMessage('👋 Hello! I\'m your ML Assistant. What would you like to learn today?', 'ai');
        }
    }
};
