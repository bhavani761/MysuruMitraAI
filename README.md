![Mysuru Mitra AI Banner](images/banner.png)
# 🌸 Mysuru Mitra AI

### Your Smart AI Guide to Mysuru, Karnataka

Mysuru Mitra AI is an AI-powered chatbot designed to help people explore and discover information about Mysuru city.

Ask questions about famous tourist places, hotels, hostels, colleges, restaurants, hospitals, shopping areas, history, culture and more.

## ✨ Features

- 🤖 AI-powered chatbot using Google Gemini
- 🎤 Voice-based question input
- 🔊 AI answers with voice output
- 🌐 English, Kannada and Hindi voice options
- 🏰 Information about famous places in Mysuru
- 🏨 Hotel and accommodation information
- 🎓 College and education information
- 🍛 Mysuru food and restaurant information
- 🏥 Hospital and healthcare information
- 📱 Responsive web interface

## 🛠️ Technologies Used

- Python
- Flask
- Google Gemini API
- HTML
- CSS
- JavaScript
- Web Speech API

## 📂 Project Structure

```text
MysuruMitraAI/
│
├── app.py
├── requirements.txt
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
├── database/
├── services/
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/bhavani761/MysuruMitraAI.git
```

### 2. Open the project

```bash
cd MysuruMitraAI
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

### 4. Activate the environment

Windows:

```powershell
venv\Scripts\activate
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Configure Gemini API

Create a `.env` file in the project folder:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder with your own Gemini API key.

### 7. Run the application

```bash
python app.py
```

Open your browser:

```text
http://127.0.0.1:5000
```

## 🎤 Voice Assistant

Mysuru Mitra AI supports browser-based voice recognition and speech output.

Available voice language options:

- English
- ಕನ್ನಡ (Kannada)
- हिन्दी (Hindi)

Microphone permission is required. Voice availability depends on browser and system support.

## 🔐 Security

- API keys are stored in the local `.env` file.
- `.env` is excluded from Git using `.gitignore`.
- Never upload your personal API key to GitHub.

## 👩‍💻 Developer

**Bhavani**

GitHub: https://github.com/bhavani761

## ❤️ Project

Mysuru Mitra AI – Discover Mysuru with the power of AI!
