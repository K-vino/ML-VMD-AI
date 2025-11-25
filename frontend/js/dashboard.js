window.initDashboard = function () {
    console.log("Initializing Dashboard...");

    // Check if Chart.js is loaded
    if (typeof Chart === 'undefined') {
        console.warn("Chart.js not loaded. Charts will not be rendered.");
        // We could dynamically load it here if we wanted
    }

    // Dashboard Logic
    const badges = [
        { id: 'first-step', name: 'First Step', icon: '🎯', description: 'Complete your first algorithm', unlocked: true },
        { id: 'explorer', name: 'Explorer', icon: '🗺️', description: 'Try 10 different algorithms', unlocked: false },
        { id: 'master', name: 'Master', icon: '🏆', description: 'Complete 50 algorithms', unlocked: false },
        { id: 'quiz-ace', name: 'Quiz Ace', icon: '📝', description: 'Score 100% on 5 quizzes', unlocked: false },
        { id: 'project-pro', name: 'Project Pro', icon: '💼', description: 'Complete all mini-projects', unlocked: false },
        { id: 'ai-enthusiast', name: 'AI Enthusiast', icon: '🤖', description: 'Use AI assistant 20 times', unlocked: false }
    ];

    function loadDashboardData() {
        // Load from localStorage or use defaults
        const completed = JSON.parse(localStorage.getItem('completedAlgorithms') || '[]');
        const xp = parseInt(localStorage.getItem('xpPoints') || '0');
        const streak = parseInt(localStorage.getItem('streakDays') || '0');

        const completedEl = document.getElementById('completed-count');
        const xpEl = document.getElementById('xp-points');
        const streakEl = document.getElementById('streak-days');
        const progressEl = document.getElementById('overall-progress');
        const progressTextEl = document.getElementById('progress-text');
        const badgesEl = document.getElementById('badges-earned');

        if (completedEl) completedEl.textContent = completed.length;
        if (xpEl) xpEl.textContent = xp;
        if (streakEl) streakEl.textContent = streak;

        // Calculate progress
        const totalAlgorithms = 150;
        const progress = Math.round((completed.length / totalAlgorithms) * 100);
        if (progressEl) {
            progressEl.style.width = progress + '%';
            progressEl.textContent = progress + '%';
        }
        if (progressTextEl) progressTextEl.textContent = `${completed.length} out of ${totalAlgorithms}+`;

        // Badges
        const unlockedBadges = badges.filter(b => b.unlocked).length;
        if (badgesEl) badgesEl.textContent = unlockedBadges;

        renderBadges();
        renderChart(completed);
        loadRecentActivity();
    }

    function renderBadges() {
        const container = document.getElementById('badges-container');
        if (!container) return;
        container.innerHTML = badges.map(badge => `
            <div class="badge-item ${badge.unlocked ? '' : 'locked'}">
                <div class="badge-icon">${badge.icon}</div>
                <strong>${badge.name}</strong>
                <p style="font-size: 0.8rem; opacity: 0.7; margin-top: 0.5rem;">${badge.description}</p>
            </div>
        `).join('');
    }

    function renderChart(completed) {
        const canvas = document.getElementById('progressChart');
        if (!canvas) return;

        // Destroy existing chart if any
        if (window.dashboardChart) {
            window.dashboardChart.destroy();
        }

        const ctx = canvas.getContext('2d');
        window.dashboardChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Algorithms Completed',
                    data: [2, 5, 8, completed.length],
                    borderColor: 'rgb(79, 70, 229)',
                    backgroundColor: 'rgba(79, 70, 229, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: true }
                }
            }
        });
    }

    function loadRecentActivity() {
        const activity = JSON.parse(localStorage.getItem('recentActivity') || '[]');
        const container = document.getElementById('activity-list');
        if (!container) return;

        if (activity.length === 0) {
            container.innerHTML = '<p class="text-muted">No recent activity</p>';
            return;
        }

        container.innerHTML = activity.slice(0, 5).map(item => `
            <div class="activity-item">
                <div class="activity-icon"><i class="${item.icon}"></i></div>
                <div>
                    <strong>${item.title}</strong>
                    <p style="font-size: 0.85rem; opacity: 0.7;">${item.time}</p>
                </div>
            </div>
        `).join('');
    }

    async function generateAIRecommendations() {
        const recEl = document.getElementById('next-recommendation');
        if (!recEl) return;

        const completed = JSON.parse(localStorage.getItem('completedAlgorithms') || '[]');
        const prompt = `Based on a user who has completed ${completed.length} machine learning algorithms, suggest the next 3 algorithms they should learn and why. Keep it brief and motivating.`;

        recEl.textContent = 'Generating personalized recommendations...';

        if (window.askGemini) {
            const recommendation = await window.askGemini(prompt);
            recEl.textContent = recommendation;
        } else {
            recEl.textContent = 'Continue with Linear Regression to build a strong foundation!';
        }
    }

    const refreshBtn = document.getElementById('refresh-recommendations');
    if (refreshBtn) refreshBtn.addEventListener('click', generateAIRecommendations);

    // Initial Load
    loadDashboardData();
    generateAIRecommendations();
};
