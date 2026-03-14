from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import re

app = Flask(__name__)
CORS(app)

# Keywords for PTIT/AIoT information
PTIT_KEYWORDS = ['admissions', 'admission', 'selection', 'ptit', 'aiot', 'apply', 'enrollment', 'register', 'đại học', 'đăng ký', 'tuyển sinh']
UDU_LINK = 'https://www.facebook.com/share/g/1FBmfRyRNd/'

def contains_ptit_keyword(question):
    """Check if question contains PTIT-related keywords"""
    question_lower = question.lower()
    for keyword in PTIT_KEYWORDS:
        if keyword in question_lower:
            return True
    return False

def get_answer(question):
    """Generate answer based on question"""
    # Check if question is about PTIT/AIoT admissions
    if contains_ptit_keyword(question):
        return f"Please access the link below:\n{UDU_LINK}"
    
    # Default response for other questions
    return f"I received your question: '{question}'. Feel free to ask me anything about PTIT admissions, selection process, or AIoT programs!"

@app.route('/')
def index():
    """Serve the main page"""
    return render_template('index.html')

@app.route('/ask', methods=['POST'])
def ask():
    """Handle voice/text question processing"""
    try:
        data = request.get_json()
        question = data.get('question', '').strip()
        
        if not question:
            return jsonify({'error': 'No question provided'}), 400
        
        # Get answer
        answer = get_answer(question)
        
        return jsonify({
            'question': question,
            'answer': answer,
            'has_link': contains_ptit_keyword(question)
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'ok'})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)