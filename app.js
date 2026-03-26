/* app.js */

const translations = {
    en: {
        appTitle: "Kisan Mitra AI",
        weatherTitle: "Weather Info",
        weatherLoading: "Loading weather data...",
        temp: "Temperature",
        humidity: "Humidity",
        rain: "Rainfall",
        chatTitle: "AI Assistant",
        chatInputPlaceholder: "Ask your farming query...",
        schemesTitle: "Government Schemes",
        applyNow: "Apply Now",
        langBtn: "தமிழ்",
        botGreeting: "Hello! I am your AI Farmer Assistant. How can I help you today?",
        micListening: "Listening...",
        micError: "Could not hear clearly. Try again.",
        weatherAdviceRain: "Rain expected tomorrow → avoid spraying pesticides.",
        weatherAdviceHeat: "High temperature → increase irrigation.",
        weatherAdviceNormal: "Weather is normal for farming activities.",
        consultOfficer: "Please consult local agriculture officer for professional guidance."
    },
    ta: {
        appTitle: "கிசான் மித்ரா AI",
        weatherTitle: "வானிலை தகவல்",
        weatherLoading: "வானிலை தரவு ஏற்றப்படுகிறது...",
        temp: "வெப்பநிலை",
        humidity: "ஈரப்பதம்",
        rain: "மழைப்பொழிவு",
        chatTitle: "AI உதவியாளர்",
        chatInputPlaceholder: "உங்கள் விவசாய கேள்வியைக் கேளுங்கள்...",
        schemesTitle: "அரசு திட்டங்கள்",
        applyNow: "இப்போதே விண்ணப்பிக்கவும்",
        langBtn: "English",
        botGreeting: "வணக்கம்! நான் உங்கள் விவசாய AI உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
        micListening: "கேட்கிறது...",
        micError: "தெளிவாகக் கேட்கவில்லை. மீண்டும் முயற்சிக்கவும்.",
        weatherAdviceRain: "நாளை மழை எதிர்பார்க்கப்படுகிறது → பூச்சிக்கொல்லி தெளிப்பதைத் தவிர்க்கவும்.",
        weatherAdviceHeat: "அதிக வெப்பநிலை → நீர்ப்பாசனத்தை அதிகரிக்கவும்.",
        weatherAdviceNormal: "விவசாய நடவடிக்கைகளுக்கு வானிலை சாதாரணமாக உள்ளது.",
        consultOfficer: "தொழில்முறை வழிகாட்டலுக்கு உள்ளூர் விவசாய அதிகாரியிடம் ஆலோசனை பெறவும்."
    }
};

const governmentSchemes = [
    {
        id: 1,
        titleEn: "PM-Kisan Samman Nidhi",
        titleTa: "பி.எம்-கிசான் சம்மான் நிதி",
        benefitEn: "₹6,000 per year",
        benefitTa: "ஆண்டுக்கு ₹6,000",
        descEn: "Income support for small and marginal farmers.",
        descTa: "சிறு மற்றும் குறு விவசாயிகளுக்கான வருமான உதவி.",
        url: "https://pmkisan.gov.in"
    },
    {
        id: 2,
        titleEn: "Pradhan Mantri Fasal Bima Yojana",
        titleTa: "பிரதான் மந்திரி பயிர் காப்பீட்டுத் திட்டம்",
        benefitEn: "Crop Insurance",
        benefitTa: "பயிர் காப்பீடு",
        descEn: "Financial support to farmers suffering crop loss.",
        descTa: "பயிர் இழப்பால் அவதிப்படும் விவசாயிகளுக்கு நிதியுதவி.",
        url: "https://pmfby.gov.in"
    }
];

let currentLang = 'en';

const el = {
    appTitle: document.getElementById('app-title'),
    langToggle: document.getElementById('lang-toggle'),
    weatherTitle: document.getElementById('weather-title'),
    weatherLoading: document.getElementById('weather-loading'),
    weatherGrid: document.getElementById('weather-grid'),
    labelTemp: document.getElementById('lbl-temp'),
    labelHumidity: document.getElementById('lbl-humidity'),
    labelRain: document.getElementById('lbl-rain'),
    valTemp: document.getElementById('val-temp'),
    valHumidity: document.getElementById('val-humidity'),
    valRain: document.getElementById('val-rain'),
    weatherAdviceBox: document.getElementById('weather-advice-box'),
    weatherAdviceText: document.getElementById('weather-advice-text'),
    chatTitle: document.getElementById('chat-title'),
    chatHistory: document.getElementById('chat-history'),
    chatInput: document.getElementById('chat-input'),
    sendBtn: document.getElementById('send-btn'),
    micBtn: document.getElementById('mic-btn'),
    schemesTitle: document.getElementById('schemes-title'),
    schemesContainer: document.getElementById('schemes-container')
};

function init() {
    updateUIStrings();
    loadSchemes();
    simulateWeather();
    addMessage('bot', translations[currentLang].botGreeting);
    
    el.langToggle.onclick = toggleLanguage;
    el.sendBtn.onclick = handleSend;
    el.chatInput.onkeypress = (e) => e.key === 'Enter' && handleSend();
    el.micBtn.onclick = handleVoiceInput;
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ta' : 'en';
    updateUIStrings();
    loadSchemes();
}

function updateUIStrings() {
    const t = translations[currentLang];
    el.appTitle.innerText = t.appTitle;
    el.langToggle.innerText = t.langBtn;
    el.weatherTitle.innerText = t.weatherTitle;
    el.weatherLoading.innerText = t.weatherLoading;
    el.labelTemp.innerText = t.temp;
    el.labelHumidity.innerText = t.humidity;
    el.labelRain.innerText = t.rain;
    el.chatTitle.innerText = t.chatTitle;
    el.chatInput.placeholder = t.chatInputPlaceholder;
    el.schemesTitle.innerText = t.schemesTitle;
}

function loadSchemes() {
    el.schemesContainer.innerHTML = '';
    governmentSchemes.forEach(scheme => {
        const title = currentLang === 'en' ? scheme.titleEn : scheme.titleTa;
        const benefit = currentLang === 'en' ? scheme.benefitEn : scheme.benefitTa;
        const desc = currentLang === 'en' ? scheme.descEn : scheme.descTa;
        
        const card = document.createElement('div');
        card.className = 'scheme-card';
        card.innerHTML = `
            <h3>${title}</h3>
            <div class="scheme-benefit">${benefit}</div>
            <p class="scheme-desc">${desc}</p>
            <a href="${scheme.url}" target="_blank" class="btn-apply">${translations[currentLang].applyNow}</a>
        `;
        el.schemesContainer.appendChild(card);
    });
}

function simulateWeather() {
    setTimeout(() => {
        el.weatherLoading.classList.add('hidden');
        el.weatherGrid.classList.remove('hidden');
        el.weatherAdviceBox.classList.remove('hidden');
        el.valTemp.innerText = `32°C`;
        el.valHumidity.innerText = `65%`;
        el.valRain.innerText = `0 mm`;
        el.weatherAdviceText.innerText = translations[currentLang].weatherAdviceHeat;
    }, 1000);
}

function addMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message message-${sender}`;
    msgDiv.innerHTML = text.split('\n').map(line => `<p>${line}</p>`).join('');
    el.chatHistory.appendChild(msgDiv);
    el.chatHistory.scrollTop = el.chatHistory.scrollHeight;
    if (sender === 'bot') speak(text);
}

function handleSend() {
    const text = el.chatInput.value.trim();
    if (!text) return;
    addMessage('user', text);
    el.chatInput.value = '';
    setTimeout(() => {
        const response = getBotResponse(text);
        addMessage('bot', response);
    }, 800);
}

function getBotResponse(input) {
    const query = input.toLowerCase();
    const t = translations[currentLang];
    if (query.includes('yellow') || query.includes('மஞ்சள்')) {
        return currentLang === 'en' 
            ? "🌱 Problem: Yellow leaves\n\nPossible Causes:\n• Nutrient deficiency\n• Water stress\n\nSolution:\n• Apply nitrogen fertilizer\n• Check irrigation\n\nAsk: Which crop are you growing?"
            : "🌱 பிரச்சனை: மஞ்சள் இலைகள்\n\nகாரணங்கள்:\n• ஊட்டச்சத்து குறைபாடு\n• நீர் அழுத்தம்\n\nதீர்வு:\n• நைட்ரஜன் உரத்தைப் பயன்படுத்துங்கள்\n• நீர்ப்பாசனத்தைச் சரிபார்க்கவும்\n\nகேளுங்கள்: நீங்கள் எந்தப் பயிரை வளர்க்கிறீர்கள்?";
    }
    return currentLang === 'en' ? "I understand. " + t.consultOfficer : "எனக்கு புரிகிறது. " + t.consultOfficer;
}

function speak(text) {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text.replace(/[^\w\s\u0B80-\u0BFF]/g, ''));
    utterance.lang = currentLang === 'en' ? 'en-IN' : 'ta-IN';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
}

function handleVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { alert("Speech not supported"); return; }
    const rec = new SpeechRecognition();
    rec.lang = currentLang === 'en' ? 'en-IN' : 'ta-IN';
    rec.onstart = () => el.micBtn.classList.add('recording');
    rec.onresult = (e) => { el.chatInput.value = e.results[0][0].transcript; handleSend(); };
    rec.onend = () => el.micBtn.classList.remove('recording');
    rec.start();
}

init();
