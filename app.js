// Sample 5 generated X captions
const captions = [
    {
        id: 1,
        text: "🚀 Consistency is the real cheat code. Show up every single day, build in public, and watch compound interest do its magic. What are you building today? #BuildInPublic #IndieHacker",
        charCount: 173
    },
    {
        id: 2,
        text: "💡 Simple reminder for tech founders: Solve your own problems first. If it's painful for you, it's likely painful for hundreds of others. Build the fix. 🛠️✨ #Entrepreneurship #Startup",
        charCount: 181
    },
    {
        id: 3,
        text: "📊 Data beats opinions every time. Stop guessing what your audience wants and start testing rapidly. Fail fast, learn faster, iterate endlessly. 🔄🚀 #GrowthHacking #Marketing",
        charCount: 176
    },
    {
        id: 4,
        text: "☕ Morning code session hits different when the logic finally clicks after 3 hours of debugging. Who else is fueled purely by coffee and determination right now? 💻🔥 #CodeNewbie #WebDev",
        charCount: 185
    },
    {
        id: 5,
        text: "✨ The best time to start was 5 years ago. The second best time is right now. Don't wait for permission to pursue your next big idea. Take the leap! 🌍🚀 #Motivation #Mindset",
        charCount: 173
    }
];

document.addEventListener('DOMContentLoaded', () => {
    renderCaptions();
});

function renderCaptions() {
    const container = document.getElementById('captions-container');
    container.innerHTML = '';

    captions.forEach((cap, index) => {
        const card = document.createElement('div');
        card.className = 'caption-card';
        
        card.innerHTML = `
            <div class="caption-header">
                <span>Option #${index + 1}</span>
                <span>${cap.charCount} chars</span>
            </div>
            <div class="caption-text" id="caption-${cap.id}">${escapeHtml(cap.text)}</div>
            <button class="copy-btn" onclick="copyCaption(${cap.id}, this)">
                <i class="fa-regular fa-copy"></i> Copy
            </button>
        `;
        
        container.appendChild(card);
    });
}

function copyCaption(id, btnElement) {
    const captionObj = captions.find(c => c.id === id);
    if (!captionObj) return;

    navigator.clipboard.writeText(captionObj.text).then(() => {
        // Update button state
        const originalHTML = btnElement.innerHTML;
        btnElement.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
        btnElement.classList.add('copied');

        showToast();

        setTimeout(() => {
            btnElement.innerHTML = originalHTML;
            btnElement.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy. Please select and copy manually.');
    });
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.remove('hidden');
    
    // Clear any existing timeout to prevent overlap bugs
    if (window.toastTimeout) clearTimeout(window.toastTimeout);
    
    window.toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
    }, 2500);
}

function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\"/g, "&quot;")
        .replace(/'/g, "&#039;");
}