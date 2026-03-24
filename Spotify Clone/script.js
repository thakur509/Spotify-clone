document.addEventListener('DOMContentLoaded', function() {
    const chatToggle = document.querySelector('.nav-option a[href="#"]:nth-child(3)'); 
    const chatPanel = document.getElementById('chatPanel');
    const chatClose = document.getElementById('chatClose');
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatMessages = document.getElementById('chatMessages');

    const playlists = {
        happy: [
            { title: "Happy Vibes", img: "./Assets/card1img.jpeg", desc: "Upbeat playlist" },
            { title: "Summer Hits", img: "./Assets/card2img.jpeg", desc: "Feel good tracks" }
        ],
        sad: [
            { title: "Chill Nights", img: "./Assets/card3img.jpeg", desc: "Relaxing tunes" },
            { title: "Acoustic", img: "./Assets/card4img.jpeg", desc: "Soft melodies" }
        ],
        energetic: [
            { title: "Workout", img: "./Assets/card5img.jpeg", desc: "High energy" },
            { title: "Party Mix", img: "./Assets/card6img.jpeg", desc: "Dance hits" }
        ],
        chill: [
            { title: "Lo-fi Beats", img: "./Assets/card1img.jpeg", desc: "Study vibes" },
            { title: "Rainy Days", img: "./Assets/card2img.jpeg", desc: "Cozy playlist" }
        ]
    };

    if (chatToggle) {
        chatToggle.closest('.nav-option').addEventListener('click', function(e) {
            e.preventDefault();
            chatPanel.classList.toggle('active');
        });
    }

    if (chatClose) {
        chatClose.addEventListener('click', function() {
            chatPanel.classList.remove('active');
        });
    }

    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        addMessage(message, 'user');
        chatInput.value = '';

        setTimeout(() => {
            const mood = detectMood(message.toLowerCase());
            const response = getResponse(mood, message);
            addMessage(response, 'bot');
        }, 800);
    }

    if (sendBtn) sendBtn.addEventListener('click', sendMessage);
    if (chatInput) chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerHTML = `<div class="message-content">${content}</div>`;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function detectMood(text) {
        if (text.includes('happy') || text.includes('excited') || text.includes('good')) return 'happy';
        if (text.includes('sad') || text.includes('down') || text.includes('crying')) return 'sad';
        if (text.includes('energy') || text.includes('workout') || text.includes('gym') || text.includes('energetic')) return 'energetic';
        if (text.includes('chill') || text.includes('relax') || text.includes('calm')) return 'chill';
        return 'chill';
    }

    function getResponse(mood, originalText) {
        const playlist = playlists[mood] || playlists.chill;
        let response = `🎵 Perfect! For "${originalText}", I recommend these ${mood} playlists:<div class="playlist-suggestion">`;
        
        playlist.forEach((item) => {
            response += `
                <div class="playlist-item" onclick="alert('Play ${item.title}?')">
                    <img src="${item.img}" alt="${item.title}">
                    <div>
                        <strong>${item.title}</strong>
                        <br><small>${item.desc}</small>
                    </div>
                </div>
            `;
        });
        
        response += '</div>Enjoy! 🎧 Want something else?';
        return response;
    }
});
