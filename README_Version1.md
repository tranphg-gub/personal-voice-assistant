# Personal Voice Assistant

A modern web-based voice assistant that recognizes speech, processes questions, and responds with text and synthesized audio. It includes intelligent keyword detection for PTIT/AIoT admissions inquiries.

## Features

✅ **Voice Recognition** - Uses Web Speech API for browser-based voice input
✅ **Text Input** - Alternative text-based question input
✅ **Keyword Detection** - Automatically detects PTIT/AIoT-related keywords
✅ **Smart Responses** - Returns relevant links for specific topics
✅ **Text-to-Speech** - Auto-responds with synthesized audio
✅ **Modern UI** - Beautiful, responsive interface with gradient design
✅ **Conversation History** - Persists Q&A exchanges using localStorage
✅ **Cross-browser Compatible** - Works on Chrome, Edge, Safari, and Firefox

## System Requirements

- Python 3.8+
- Modern web browser with Web Speech API support (Chrome, Edge, Safari, Firefox)
- 50MB disk space

## Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/tranphg-gub/personal-voice-assistant.git
cd personal-voice-assistant
```

### Step 2: Create Virtual Environment

```bash
# On Windows
python -m venv venv
venv\Scripts\activate

# On macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Run the Application

```bash
python app.py
```

The application will start on `http://localhost:5000`

## Usage

### Voice Input
1. Click the **"🎤 Start Listening"** button
2. Speak your question clearly
3. The app will automatically process your speech and provide an answer
4. The response will be displayed and read aloud

### Text Input
1. Type your question in the text area
2. Press **"📤 Submit Text"** or use **Ctrl+Enter**
3. Get your answer instantly

### Keyword Detection Examples

The assistant detects these keywords:
- Admissions / Admission
- Selection / Register
- PTIT / AIoT
- Apply / Enrollment
- And Vietnamese variants (đại học, đăng ký, tuyển sinh)

**When keywords are detected**, the response will include the UDU Facebook page link.

## File Structure

```
personal-voice-assistant/
├── app.py                      # Flask backend application
├── requirements.txt            # Python dependencies
├── templates/
│   └── index.html             # Web interface
├── static/
│   ├── style.css              # UI styling
│   └── script.js              # Frontend JavaScript logic
├── README.md                  # This file
└── .gitignore                 # Git ignore configuration
```

## API Endpoints

### POST /ask
Processes a question and returns an answer.

**Request:**
```json
{
  "question": "What about PTIT admissions?"
}
```

**Response:**
```json
{
  "question": "What about PTIT admissions?",
  "answer": "Please access the link below:\nhttps://www.facebook.com/share/g/1FBmfRyRNd/",
  "has_link": true
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "ok"
}
```

## Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Best performance |
| Edge | ✅ Full | Recommended |
| Safari | ✅ Full | Web Speech API supported |
| Firefox | ✅ Full | Works well |
| Opera | ✅ Full | Web Speech API supported |
| IE | ❌ No | Not supported |

## Troubleshooting

### "Speech Recognition not supported" Error
- Update your browser to the latest version
- Try a different browser (Chrome, Edge, Safari)
- Check your browser's microphone permissions

### Microphone Permission Denied
- Check your browser's permission settings
- Allow microphone access for the website
- Ensure no other applications are blocking the microphone

### Answer Not Speaking
- Check your system volume
- Ensure speakers are connected
- Try the "Speak Answer" button manually

### Speech Recognition Timing Out
- Speak clearly and at a normal pace
- Avoid background noise
- Check your internet connection

## Customization

### Changing Keywords

Edit `app.py` and modify the `PTIT_KEYWORDS` list:

```python
PTIT_KEYWORDS = ['admissions', 'selection', 'ptit', 'aiot', ...]
```

### Changing the Response Link

Edit the `UDU_LINK` variable in `app.py`:

```python
UDU_LINK = 'https://your-custom-link-here/'
```

### Changing Default Responses

Modify the `get_answer()` function in `app.py` to customize responses.

## Advanced Features (Future)

- Integration with OpenAI GPT for smarter responses
- Multi-language support
- User authentication
- Database integration for conversation logging
- Custom training for better speech recognition
- Integration with chatbot platforms

## Deployment

### Heroku Deployment

1. Create a `Procfile`:
```
web: gunicorn app:app
```

2. Add to requirements.txt:
```
gunicorn==20.1.0
```

3. Deploy:
```bash
heroku create your-app-name
git push heroku main
```

### Docker Deployment

Create a `Dockerfile`:
```dockerfile
FROM python:3.9
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "app.py"]
```

Build and run:
```bash
docker build -t voice-assistant .
docker run -p 5000:5000 voice-assistant
```

## License

MIT License - Feel free to use this project for personal or commercial use.

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues.

## Author

Created with ❤️ by tranphg-gub

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Last Updated:** March 14, 2026