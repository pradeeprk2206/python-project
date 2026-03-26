from flask import Flask, render_template, request, jsonify
import datetime
import random

app = Flask(__name__)

# Mock Market Prices (Tamil Nadu)
MARKET_DATA = [
    {"crop": "Tomato", "market": "Oddanchatram", "price": "₹35/kg", "trend": "up"},
    {"crop": "Paddy", "market": "Thanjavur", "price": "₹2200/quintal", "trend": "stable"},
    {"crop": "Onion", "market": "Erode", "price": "₹42/kg", "trend": "down"},
    {"crop": "Turmeric", "market": "Erode", "price": "₹14000/quintal", "trend": "up"}
]

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/market')
def get_market_data():
    return jsonify(MARKET_DATA)

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    query = data.get('query', '').lower()
    lang = data.get('lang', 'en')
    
    # Enhanced Python-based AI Logic
    response = get_bot_response(query, lang)
    return jsonify({"response": response})

def get_bot_response(query, lang):
    is_en = lang == 'en'
    
    # Simple rule-based engine (can be expanded)
    if any(k in query for k in ['yellow', 'leaf', 'மஞ்சள்', 'இலை']):
        if is_en:
            return "🌱 **PROBLEM**: Yellow Leaves\n\n**POSSIBLE CAUSES**:\n• Nitrogen Deficiency\n• Overwatering (Root rot)\n• Iron deficiency\n\n**SOLUTION**:\n• Apply 5-10g of Urea per plant.\n• Improve soil drainage.\n• Spray micro-nutrient mix.\n\n❓ **ASK**: Which crop is this occurring in?"
        else:
            return "🌱 **பிரச்சனை**: மஞ்சள் இலைகள்\n\n**சாத்தியமான காரணங்கள்**:\n• நைட்ரஜன் குறைபாடு\n• அதிகப்படியான நீர்\n• இரும்புச்சத்து குறைபாடு\n\n**தீர்வு**:\n• செடிக்கு 5-10 கிராம் யூரியாவை இடவும்.\n• மண் வடிகால் வசதியை மேம்படுத்தவும்.\n• நுண்ணூட்டச்சத்து கலவையை தெளிக்கவும்.\n\n❓ **கேள்வி**: இது எந்தப் பயிரில் நடக்கிறது?"

    if any(k in query for k in ['tomato', 'தக்காளி']):
        if is_en:
            return "🍅 **TOMATO CARE ADVICE**\n\n**Pests**: Watch for Fruit Borer (spray Neem Oil 3ml/L).\n**Disease**: For Late Blight, apply Mancozeb 2g/L.\n**Fertilizer**: Use NPK 15:15:15 during flowering.\n\n💡 Current Stage: Is your tomato plant flowering?"
        else:
            return "🍅 **தக்காளி பராமரிப்பு**\n\n**பூச்சிகள்**: காய் துளைப்பானைக் கவனிக்கவும்.\n**நோய்**: பருவகால கருகல் நோய்க்கு மேன்கோசெப் இடவும்.\n**உரம்**: பூக்கும் நிலையில் NPK 15:15:15 ஐப் பயன்படுத்தவும்.\n\n💡 நிலை: உங்கள் தக்காளி செடி பூக்கிறதா?"

    # Default
    if is_en:
        return "I understand. To help better, please specify the **Crop Name** and **Symptoms**. Always consult your local Agriculture Officer for critical issues."
    else:
        return "தெரிகிறது. சிறந்த உதவிக்கு, தயவுசெய்து **பயிரின் பெயர்** மற்றும் **அறிகுறிகளைக்** குறிப்பிடவும். முக்கியப் பிரச்சினைகளுக்கு உங்கள் உள்ளூர் விவசாய அதிகாரியை அணுகவும்."

if __name__ == '__main__':
    app.run(debug=True, port=5000)
