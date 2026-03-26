# 🌾 Kisan Mitra AI Farmer Assistant

Kisan Mitra AI is a premium, full-stack assistant designed specifically for farmers in Tamil Nadu, India. It provides actionable agricultural advice, real-time weather alerts, market price trends, and government scheme information in both **English** and **Tamil**.

## ✨ Key Features

- **🧠 Python-Based AI Assistant**: A robust backend handler for crop, pest, and fertilizer queries.
- **🌦️ Real-Time Weather Intelligence**: Integrated with the Open-Meteo API to provide location-specific farming advice.
- **📈 Market Price Hub**: Follow price trends for major crops across Tamil Nadu Mandis (Oddanchatram, Erode, etc.).
- **🩺 Quick Diagnosis Wizard**: Interactive symptom-based cards for rapid problem identification.
- **🗓️ Seasonal Engine**: Dynamic suggestions based on Tamil Nadu farming seasons (Navarai, Kuruvai, Samba).
- **🗣️ Bilingual Voice Support**: Full voice-to-text (STT) and text-to-speech (TTS) in English and Tamil.
- **📱 PWA (Progressive Web App)**: Installable on home screens with offline support via Service Workers.
- **✨ Premium UI**: Modern glassmorphism design with lush gradients and micro-animations.

## 📁 Project Structure

```text
python project/
├── app.py                # Flask Server & AI Logic
├── static/               # Assets
│   ├── app.js            # Frontend Logic
│   ├── style.css         # Premium Styles
│   ├── manifest.json     # PWA Configuration
│   ├── service-worker.js # Offline Caching
│   ├── schemes.json      # Government Data
│   └── images/           # Crop Diagnosis References
├── templates/            # HTML Views
│   └── index.html        # Main Application UI
├── requirements.txt      # Python Dependencies
└── README.md             # This guide
```

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the Application**:
   ```bash
   python app.py
   ```

3. **Access the App**:
   Navigate to `http://127.0.0.1:5000` in your web browser.

## 🛠️ Tech Stack

- **Backend**: Flask (Python)
- **Frontend**: Vanilla JS, Glassmorphism (CSS)
- **APIs**: Open-Meteo (Weather), Geolocation API, Web Speech API
- **Icons**: FontAwesome 6.4.0

## 🛡️ Safety Disclaimer
*Kisan Mitra AI provides general guidance. Farmers are always advised to consult their local Agriculture Extension Officer for professional, on-field diagnostics.*

---
Built with ❤️ for Indian Farmers.
