window.initProfile = function () {
    console.log("Initializing Profile Page...");

    const progressList = document.getElementById('progress-list');
    const algoCount = document.getElementById('algo-count');
    const quizCount = document.getElementById('quiz-count');
    const totalScoreEl = document.getElementById('total-score');
    const certSection = document.getElementById('certificate-section');
    const downloadCertBtn = document.getElementById('download-cert-btn');

    if (!progressList) return;

    const progress = JSON.parse(localStorage.getItem('ml_progress') || '{}');
    const algos = Object.keys(progress);

    if (algoCount) algoCount.textContent = algos.length;
    if (quizCount) quizCount.textContent = algos.length;

    let totalScore = 0;

    if (algos.length > 0) {
        progressList.innerHTML = '';
        algos.forEach(algo => {
            const p = progress[algo];
            totalScore += p.score;

            const item = document.createElement('div');
            item.className = 'progress-item';
            item.innerHTML = `
                <h3>${algo}</h3>
                <p>Score: ${p.score}%</p>
                <p>Date: ${new Date(p.date).toLocaleDateString()}</p>
            `;
            progressList.appendChild(item);
        });
    } else {
        progressList.innerHTML = '<p class="text-muted">No activity yet. Start a quiz!</p>';
    }

    if (totalScoreEl) totalScoreEl.textContent = totalScore;

    if (algos.length >= 3 && certSection) {
        certSection.classList.remove('hidden');
    }

    if (downloadCertBtn) {
        const newBtn = downloadCertBtn.cloneNode(true);
        downloadCertBtn.parentNode.replaceChild(newBtn, downloadCertBtn);

        newBtn.addEventListener('click', () => {
            if (!window.jspdf) {
                alert('PDF generator not loaded. Please refresh the page.');
                return;
            }
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();

            doc.setFontSize(24);
            doc.text("Certificate of Completion", 105, 50, { align: "center" });
            doc.setFontSize(16);
            doc.text("This certifies that", 105, 80, { align: "center" });
            doc.setFontSize(20);
            doc.text("Learner", 105, 100, { align: "center" });
            doc.setFontSize(16);
            doc.text("has successfully completed", 105, 120, { align: "center" });
            doc.text(`${algos.length} Machine Learning Algorithms`, 105, 140, { align: "center" });
            doc.setFontSize(12);
            doc.text("ML Learning Platform", 105, 180, { align: "center" });
            doc.text(new Date().toLocaleDateString(), 105, 190, { align: "center" });

            doc.save("ML_Certificate.pdf");
        });
    }
};
