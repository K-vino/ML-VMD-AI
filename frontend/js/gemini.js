/**
 * Gemini AI Integration
 * Handles communication with Google Gemini API.
 * 
 * NOTE:
 * For production: DO NOT expose your API key on the frontend.
 * Use a backend proxy instead. This version is safe for development.
 */

async function askGemini(userMessage) {
    const apiKey = "AIzaSyACAdv4Hl5Bqx3uKqwBE8j2RA7MWCWl98k";
    const model = "gemini-2.5-flash-preview-09-2025";

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    // ==========================
    // API KEY VALIDATION
    // ==========================
    if (!apiKey || apiKey.trim() === "" || apiKey.includes("YOUR_")) {
        console.warn("❗ Gemini API Key is missing or invalid.");
        return "⚠️ Gemini API key not configured. Please update gemini.js with a valid key.";
    }

    try {
        // ==========================
        // SEND REQUEST TO GEMINI API
        // ==========================
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({
                contents: [
                    {
                        role: "user",
                        parts: [{ text: userMessage }]
                    }
                ]
            })
        });

        // ==========================
        // HANDLE BAD API RESPONSE
        // ==========================
        if (!response.ok) {
            const errorText = await response.text();
            console.error("Gemini API Error:", errorText);
            return `❌ Gemini API error (${response.status}): ${response.statusText}`;
        }

        // ==========================
        // PROCESS API RESPONSE
        // ==========================
        const data = await response.json();

        const aiResponse =
            data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            "🤖 No response from Gemini.";

        return aiResponse;

    } catch (err) {
        console.error("🔥 Error contacting Gemini:", err);
        return "❌ Error: Unable to reach Gemini API. Check your internet connection or API key.";
    }
}

// Make accessible globally for debugging/testing
window.askGemini = askGemini;
