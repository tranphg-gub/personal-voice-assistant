// Initialize Speech Recognition API
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
} else {
    console.warn('Speech Recognition API not supported');
}

// DOM Elements
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const clearBtn = document.getElementById('clear-btn');
const submitTextBtn = document.getElementById('submit-text-btn');
const textInput = document.getElementById('text-input');
const questionText = document.getElementById('question-text');
const answerText = document.getElementById('answer-text');
const speakQuestionBtn = document.getElementById('speak-question');
const speakAnswerBtn = document.getElementById('speak-answer');
const statusIndicator = document.getElementById('status-indicator');
const historyList = document.getElementById('history-list');
const linkContainer = document.getElementById('link-container');
const responseLink = document.getElementById('response-link');
const clearHistoryBtn = document.getElementById('clear-history-btn');

let currentQuestion = '';
let currentAnswer = '';
let conversationHistory = [];
let isListening = false;

// Event Listeners
startBtn.addEventListener('click', startListening);
stopBtn.addEventListener('click', stopListening);
clearBtn.addEventListener('click', clearAll);
submitTextBtn.addEventListener('click', submitTextQuestion);
speakQuestionBtn.addEventListener('click', () => speakText(currentQuestion));
speakAnswerBtn.addEventListener('click', () => speakText(currentAnswer));
clearHistoryBtn.addEventListener('click', clearHistory);

// Allow pressing Enter to submit text
textInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        submitTextQuestion();
    }
});

// Check browser support
window.addEventListener('load', () => {
    if (!recognition) {
        startBtn.disabled = true;
        alert('Speech Recognition not supported. Please use Chrome, Edge, or Safari.');
    }
});

// Start listening to user's voice
function startListening() {
    if (!recognition) return;
    
    currentQuestion = '';
    questionText.textContent = 'Listening...';
    updateStatus('listening', '🔴 Listening...');
    startBtn.disabled = true;
    stopBtn.disabled = false;
    textInput.disabled = true;
    submitTextBtn.disabled = true;
    linkContainer.style.display = 'none';
    isListening = true;
    
    recognition.start();
}

// Stop listening
function stopListening() {
    if (!recognition) return;
    recognition.stop();
    stopBtn.disabled = true;
    startBtn.disabled = false;
    textInput.disabled = false;
    submitTextBtn.disabled = false;
    isListening = false;
}

// Clear all
function clearAll() {
    currentQuestion = '';
    currentAnswer = '';
    questionText.textContent = 'Waiting for your input...';
    answerText.textContent = 'Awaiting question...';
    textInput.value = '';
    linkContainer.style.display = 'none';
    speakQuestionBtn.disabled = true;
    speakAnswerBtn.disabled = true;
    updateStatus('idle', '✅ Ready');
    window.speechSynthesis.cancel();
}

// Submit text question
function submitTextQuestion() {
    const text = textInput.value.trim();
    if (!text) {
        alert('Please enter a question');
        return;
    }
    currentQuestion = text;
    sendQuestion(text);
}

// Handle speech recognition results
if (recognition) {
    recognition.onstart = function() {
        console.log('Speech recognition started');
    };

    recognition.onresult = function(event) {
        let interimTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            
            if (event.results[i].isFinal) {
                currentQuestion += transcript + ' ';
            } else {
                interimTranscript += transcript;
            }
        }
        
        questionText.textContent = (currentQuestion + interimTranscript).trim();
    };

    // When speech recognition ends
    recognition.onend = function() {
        updateStatus('processing', '🟡 Processing...');
        startBtn.disabled = false;
        stopBtn.disabled = true;
        textInput.disabled = false;
        submitTextBtn.disabled = false;
        isListening = false;
        
        if (currentQuestion.trim()) {
            // Add a small delay to ensure UI updates
            setTimeout(() => {
                sendQuestion(currentQuestion.trim());
            }, 500);
        } else {
            questionText.textContent = 'No question detected. Please try again.';
            updateStatus('idle', '✅ Ready');
        }
    };

    // Handle errors
    recognition.onerror = function(event) {
        console.error('Speech recognition error:', event.error);
        updateStatus('idle', '❌ Error: ' + event.error);
        questionText.textContent = `Error: ${event.error}. Please try again.`;
        startBtn.disabled = false;
        stopBtn.disabled = true;
        textInput.disabled = false;
        submitTextBtn.disabled = false;
        isListening = false;
    };
}

// Send question to backend
async function sendQuestion(question) {
    try {
        updateStatus('processing', '🟡 Processing...');
        
        const response = await fetch('/ask', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ question: question })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            currentQuestion = data.question;
            currentAnswer = data.answer;
            
            questionText.textContent = currentQuestion;
            answerText.textContent = currentAnswer;
            textInput.value = '';
            speakQuestionBtn.disabled = false;
            speakAnswerBtn.disabled = false;
            
            // Check if answer contains a link
            if (data.has_link) {
                linkContainer.style.display = 'block';
                responseLink.href = extractLink(currentAnswer);
            } else {
                linkContainer.style.display = 'none';
            }
            
            // Add to history
            addToHistory(currentQuestion, currentAnswer);
            
            // Auto-speak answer
            speakText(currentAnswer);
        } else {
            answerText.textContent = `Error: ${data.error}`;
            speakAnswerBtn.disabled = true;
        }
    } catch (error) {
        console.error('Error:', error);
        answerText.textContent = `Error: ${error.message}`;
        speakAnswerBtn.disabled = true;
    }
    
    updateStatus('idle', '✅ Ready');
}

// Extract link from answer
function extractLink(text) {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const match = text.match(urlRegex);
    return match ? match[0] : '#';
}

// Text-to-speech
function speakText(text) {
    if (!text) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    window.speechSynthesis.speak(utterance);
}

// Add to conversation history
function addToHistory(question, answer) {
    const historyItem = {
        question: question,
        answer: answer,
        timestamp: new Date().toLocaleTimeString()
    };
    
    conversationHistory.unshift(historyItem);
    
    // Keep only last 20 items
    if (conversationHistory.length > 20) {
        conversationHistory.pop();
    }
    
    // Save to localStorage
    localStorage.setItem('conversationHistory', JSON.stringify(conversationHistory));
    
    renderHistory();
}

// Render conversation history
function renderHistory() {
    historyList.innerHTML = '';
    
    if (conversationHistory.length === 0) {
        historyList.innerHTML = '<p style="color: #999; text-align: center;">No conversation history yet</p>';
        return;
    }
    
    conversationHistory.forEach((item, index) => {
        const historyElement = document.createElement('div');
        historyElement.className = 'history-item';
        
        const answerPreview = item.answer.substring(0, 60) + (item.answer.length > 60 ? '...' : '');
        
        historyElement.innerHTML = `
            <div class="history-item-question">❓ ${item.question}</div>
            <div class="history-item-answer">💬 ${answerPreview}</div>
            <div class="history-item-time">⏰ ${item.timestamp}</div>
        `;
        
        historyList.appendChild(historyElement);
    });
}

// Clear history
function clearHistory() {
    if (confirm('Are you sure you want to clear conversation history?')) {
        conversationHistory = [];
        localStorage.removeItem('conversationHistory');
        renderHistory();
    }
}

// Update status indicator
function updateStatus(status, text) {
    statusIndicator.textContent = text;
    statusIndicator.className = `status-indicator status-${status}`;
}

// Load history from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedHistory = localStorage.getItem('conversationHistory');
    if (savedHistory) {
        try {
            conversationHistory = JSON.parse(savedHistory);
            renderHistory();
        } catch (e) {
            console.error('Error loading history:', e);
        }
    }
    updateStatus('idle', '✅ Ready');
});