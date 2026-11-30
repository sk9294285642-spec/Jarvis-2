const chat = document.getElementById('chat');
const form = document.getElementById('chatForm');
const input = document.getElementById('textInput');
const micBtn = document.getElementById('micBtn');
const stateLabel = document.getElementById('stateLabel');
const installBtn = document.getElementById('installBtn');
let recognition, installPrompt;

function addMessage(text, who='assistant') {
  const row = document.createElement('div'); row.className = `message ${who}`;
  if (who === 'assistant') { const av = document.createElement('span'); av.className='avatar'; av.textContent='J'; row.appendChild(av); }
  const bubble = document.createElement('div'); bubble.className='bubble'; bubble.textContent=text; row.appendChild(bubble);
  chat.appendChild(row); chat.scrollTop=chat.scrollHeight;
}
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-IN'; utter.rate = 1; utter.pitch = 0.95;
  window.speechSynthesis.speak(utter);
}
function localReply(raw) {
  const q=raw.toLowerCase().trim();
  if (/\b(hi|hello|hey|jarvis)\b/.test(q)) return 'Hello! I am ready. What would you like help with?';
  if (q.includes('time')) return `The time is ${new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})}.`;
  if (q.includes('date') || q.includes('today')) return `Today is ${new Date().toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'})}.`;
  if (q.includes('your name') || q.includes('who are you')) return 'I am JARVIS, your browser-based personal assistant demo.';
  if (q.includes('help')) return 'I can tell the time and date, respond to simple greetings, and try basic arithmetic. Ask me something!';
  const math = q.match(/(-?\d+(?:\.\d+)?)\s*([+\-*\/])\s*(-?\d+(?:\.\d+)?)/);
  if (math) { const a=Number(math[1]), b=Number(math[3]); let result; switch(math[2]){case '+':result=a+b;break;case '-':result=a-b;break;case '*':result=a*b;break;case '/':result=b===0?'Division by zero is undefined.':a/b;break;} return `The answer is ${result}.`; }
  return 'I heard you, but this demo has a limited offline brain. Add an AI service to enable open-ended conversations.';
}
function process(text) {
  const clean=text.trim(); if(!clean) return;
  addMessage(clean,'user'); input.value=''; stateLabel.textContent='PROCESSING';
  setTimeout(()=>{const reply=localReply(clean); addMessage(reply); speak(reply); stateLabel.textContent='SYSTEM READY';},250);
}
form.addEventListener('submit',e=>{e.preventDefault();process(input.value);});
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  recognition = new SpeechRecognition(); recognition.lang='en-IN'; recognition.interimResults=false; recognition.maxAlternatives=1;
  recognition.onstart=()=>{micBtn.classList.add('listening');stateLabel.textContent='LISTENING';micBtn.querySelector('span:last-child').textContent='Listening…';};
  recognition.onresult=e=>process(e.results[0][0].transcript);
  recognition.onerror=e=>{stateLabel.textContent='SYSTEM READY';addMessage(`Voice input error: ${e.error}. You can type instead.`);};
  recognition.onend=()=>{micBtn.classList.remove('listening');stateLabel.textContent='SYSTEM READY';micBtn.querySelector('span:last-child').textContent='Tap to speak';};
  micBtn.addEventListener('click',()=>{try{recognition.start();}catch(e){}});
} else { micBtn.addEventListener('click',()=>addMessage('Voice recognition is not supported in this browser. Please type your message.')); }
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;installBtn.hidden=false;});
installBtn.addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true;});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
