# AI Farmer Assistant - Walkthrough

The AI Farmer Assistant (Kisan Mitra AI) is now complete. It provides a premium, mobile-first experience for farmers in Tamil Nadu, offering weather-based advice, a voice-enabled AI chat, and government scheme updates in both English and Tamil.

## Features Implemented

### 1. Dual-Language Support
Choose between **English** and **Tamil (தமிழ்)**. The entire UI, including weather advice and government schemes, updates instantly to the selected language.

### 2. Weather-Based Advice
Fetches local weather data (simulated) and provides actionable farming tips:
- **Heat Wave**: Suggests increasing irrigation.
- **Rain Forecast**: Advises against spraying pesticides.

### 3. Voice-Enabled Assistant
- **Speech-to-Text**: Farmers can tap the microphone and speak their queries instead of typing.
- **Text-to-Speech**: The assistant reads back responses in a slow, clear voice tailored for rural users.
- **Topic Search**: Handles queries like "yellow leaves" with specific diagnostic advice.

### 4. Government Schemes Dashboard
Horizontal cards displaying key information for:
- PM-Kisan Samman Nidhi
- Pradhan Mantri Fasal Bima Yojana
- TN Free Electricity Scheme

Each card includes a direct "Apply Now" link to official government portals.

## How to Run
1. Open the project folder: `c:\Users\Lenovo\OneDrive\Desktop\python project`
2. Double-click `index.html` to open it in your browser.
3. Use the **தமிழ்** button at the top to switch languages.
4. Click the **Microphone** icon to use voice search (requires browser permissions).

## Technical Details
- **Frontend**: Vanilla HTML5, CSS3, and JavaScript.
- **Styling**: Modern, responsive design with a green "Farmer centric" theme.
- **Web APIs**: Uses `SpeechSynthesis` and `SpeechRecognition` for voice features.
