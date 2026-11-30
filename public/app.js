const LANG_CODES = {
  hinglish: 'en-IN',
  hindi: 'hi-IN',
  english: 'en-IN',
  marathi: 'mr-IN',
  tamil: 'ta-IN',
  telugu: 'te-IN',
  bengali: 'bn-IN',
  gujarati: 'gu-IN',
  kannada: 'kn-IN',
  malayalam: 'ml-IN',
  punjabi: 'pa-IN'
};

const ROBOTIC_VOICE_BLOCKLIST = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Fred|Good News|Jester|Junior|Organ|Ralph|Superstar|Trinoids|Whisper|Wobble|Zarvox/i;

const storedUser = (() => {
  try {
    return JSON.parse(localStorage.getItem('sawaalbol_user') || 'null');
  } catch {
    return null;
  }
})();

const state = {
  language: 'hinglish',
  hasPhoto: false,
  lastSpokenText: '',
  selectedVoiceURI: 'auto',
  speed: 1.0,
  user: storedUser || {
    username: 'demo_student',
    fullName: 'Tanishq (Class 9)',
    grade: 'Class 9',
    assistantName: 'Jarvis'
  }
};

const langSelect = document.getElementById('langSelect');
const voiceSelect = document.getElementById('voiceSelect');
const speedSelect = document.getElementById('speedSelect');
const doubtInput = document.getElementById('doubtInput');
const doubtMicBtn = document.getElementById('doubtMicBtn');
const doubtMicStatus = document.getElementById('doubtMicStatus');
const answerCard = document.getElementById('answerCard');
const answerTopic = document.getElementById('answerTopic');
const answerTitle = document.getElementById('answerTitle');
const answerSteps = document.getElementById('answerSteps');
const followUpHint = document.getElementById('followUpHint');
const statusBanner = document.getElementById('statusBanner');

const practiceInput = document.getElementById('practiceInput');
const practiceTopicSelect = document.getElementById('practiceTopicSelect');
const practiceFeedbackCard = document.getElementById('practiceFeedbackCard');

const smartDeviceModal = document.getElementById('smartDeviceModal');
const accountModal = document.getElementById('accountModal');
const accountLabel = document.getElementById('accountLabel');
const assistantBadge = document.getElementById('assistantBadge');
const historyList = document.getElementById('historyList');

function showBanner(msg) {
  statusBanner.textContent = msg;
  statusBanner.classList.remove('hidden');
  setTimeout(() => {
    statusBanner.classList.add('hidden');
  }, 5000);
}

function syncProfileUI() {
  const name = state.user.assistantName || 'Jarvis';
  accountLabel.textContent = `@${state.user.username}`;
  assistantBadge.textContent = name;
  doubtMicStatus.textContent = `Tap Orb & Ask ${name}`;
  document.getElementById('profileNameDisplay').textContent = state.user.fullName;
  document.getElementById('profileMetaDisplay').textContent = `@${state.user.username} · Assistant: ${name}`;
  document.getElementById('profileGradeBadge').textContent = state.user.grade;
  document.getElementById('assistantNameInput').value = name;
  localStorage.setItem('sawaalbol_user', JSON.stringify(state.user));
}

function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices().filter((v) => !ROBOTIC_VOICE_BLOCKLIST.test(v.name));
  if (!voices.length) return;

  const currentVal = voiceSelect.value;
  voiceSelect.innerHTML = '<option value="auto">Auto (Clearest)</option>';

  const preferred = voices.filter((v) =>
    /IN|Google|Samantha|Karen|Tessa|Lekha|Rishi|Veena|Neerja|Natural/i.test(v.lang + ' ' + v.name)
  );
  const list = preferred.length ? preferred : voices.slice(0, 12);

  list.forEach((v) => {
    const opt = document.createElement('option');
    opt.value = v.voiceURI;
    opt.textContent = `${v.name} (${v.lang})`;
    voiceSelect.appendChild(opt);
  });

  if (currentVal && [...voiceSelect.options].some((o) => o.value === currentVal)) {
    voiceSelect.value = currentVal;
  }
}

if ('speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function pickBestVoice(textToSpeak) {
  const voices = window.speechSynthesis.getVoices().filter((v) => !ROBOTIC_VOICE_BLOCKLIST.test(v.name));
  if (!voices.length) return null;

  if (state.selectedVoiceURI !== 'auto') {
    const chosen = voices.find((v) => v.voiceURI === state.selectedVoiceURI);
    if (chosen) return chosen;
  }

  const desiredCode = LANG_CODES[state.language] || 'en-IN';
  const hasNativeScript = /[\u0900-\u0D7F]/.test(textToSpeak);

  const exact = voices.filter((v) => v.lang.toLowerCase() === desiredCode.toLowerCase());
  const naturalExact = exact.find((v) => /Google|Natural|Samantha|Karen|Lekha|Neerja|Veena|Rishi/i.test(v.name));
  if (naturalExact) return naturalExact;
  if (exact.length) return exact[0];

  if (hasNativeScript) {
    const hiVoice = voices.find((v) => v.lang.toLowerCase().startsWith('hi'));
    if (hiVoice) return hiVoice;
  }

  return (
    voices.find((v) => /en-IN/i.test(v.lang) && /Google|Natural|Veena|Rishi|Neerja/i.test(v.name)) ||
    voices.find((v) => /en-IN/i.test(v.lang)) ||
    voices.find((v) => /Samantha|Karen|Tessa|Google/i.test(v.name)) ||
    voices[0]
  );
}

let activeAudio = null;

function stopAllSpeech() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  doubtMicBtn.classList.remove('speaking');
  doubtMicStatus.textContent = `Tap Orb & Ask ${state.user.assistantName || 'Jarvis'}`;
}

function speakWithBrowser(cleanText) {
  if (!('speechSynthesis' in window) || !cleanText) return;
  const utter = new SpeechSynthesisUtterance(cleanText);
  const bestVoice = pickBestVoice(cleanText);
  if (bestVoice) {
    utter.voice = bestVoice;
    utter.lang = bestVoice.lang;
  } else {
    utter.lang = /[\u0900-\u097F]/.test(cleanText) ? 'hi-IN' : 'en-IN';
  }
  utter.rate = state.speed;
  utter.pitch = 1.02;
  utter.onstart = () => {
    doubtMicBtn.classList.add('speaking');
    doubtMicStatus.textContent = `${state.user.assistantName || 'Jarvis'} is explaining...`;
  };
  utter.onend = () => {
    doubtMicBtn.classList.remove('speaking');
    doubtMicStatus.textContent = `Tap Orb & Ask ${state.user.assistantName || 'Jarvis'}`;
  };
  window.speechSynthesis.speak(utter);
}

async function speakText(text) {
  if (!text) return;
  stopAllSpeech();
  const cleanText = text.replace(/[*_`#]/g, '').trim();

  try {
    const chunk = cleanText.slice(0, 195);
    const resp = await fetch(`/api/tts?lang=${encodeURIComponent(state.language)}&text=${encodeURIComponent(chunk)}`);
    if (resp.status === 200) {
      const blob = await resp.blob();
      if (blob.size > 200) {
        const url = URL.createObjectURL(blob);
        activeAudio = new Audio(url);
        activeAudio.playbackRate = state.speed;
        doubtMicBtn.classList.add('speaking');
        doubtMicStatus.textContent = `${state.user.assistantName || 'Jarvis'} is explaining...`;
        activeAudio.onended = () => {
          URL.revokeObjectURL(url);
          doubtMicBtn.classList.remove('speaking');
          doubtMicStatus.textContent = `Tap Orb & Ask ${state.user.assistantName || 'Jarvis'}`;
        };
        await activeAudio.play();
        return;
      }
    }
  } catch {
    // Fallback to browser speech synthesis
  }

  speakWithBrowser(cleanText);
}

async function submitDoubt(queryText, mode = 'normal') {
  const query = (queryText || doubtInput.value || '').trim();
  if (!query) {
    showBanner('Tap the orb or pick a quick prompt first.');
    return;
  }

  try {
    const res = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query,
        language: state.language,
        mode,
        hasPhoto: state.hasPhoto,
        username: state.user.username,
        assistantName: state.user.assistantName
      })
    });
    const data = await res.json();

    answerTopic.textContent = data.topic || 'Study Buddy';
    answerTitle.textContent = data.title || 'Explanation';
    answerSteps.innerHTML = '';
    (data.steps || []).forEach((step) => {
      const li = document.createElement('li');
      li.textContent = step;
      answerSteps.appendChild(li);
    });
    followUpHint.textContent = data.followUpHint || '';
    state.lastSpokenText = data.spokenText || '';
    answerCard.classList.remove('hidden');

    speakText(state.lastSpokenText);
    if (data.status === 'ok') {
      loadHistory();
    }
  } catch {
    showBanner('Could not reach SawaalBol server.');
  }
}

async function submitPractice(transcriptText) {
  const transcript = (transcriptText || practiceInput.value || '').trim();
  if (!transcript) {
    showBanner('Speak an answer or tap "Try Sample" first.');
    return;
  }

  try {
    const res = await fetch('/api/practice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        transcript,
        topic: practiceTopicSelect.value
      })
    });
    const data = await res.json();
    if (data.status === 'unclear') {
      showBanner(data.message);
      return;
    }

    document.getElementById('clarityScoreVal').textContent = data.clarityScore;
    document.getElementById('wordCountVal').textContent = data.wordCount;
    document.getElementById('fillerCountVal').textContent = data.fillerCount;
    document.getElementById('fbWell').textContent = data.wentWell;
    document.getElementById('fbTip').textContent = data.tip;
    document.getElementById('fbSmoother').textContent = data.smootherSentence;
    practiceFeedbackCard.classList.remove('hidden');
  } catch {
    showBanner('Could not evaluate speaking practice.');
  }
}

async function loadHistory() {
  try {
    const res = await fetch(`/api/history?username=${encodeURIComponent(state.user.username)}`);
    const data = await res.json();
    historyList.innerHTML = '';
    (data.sessions || []).forEach((item) => {
      const card = document.createElement('div');
      card.className = 'history-item';

      const meta = document.createElement('div');
      meta.className = 'history-meta';
      const src = document.createElement('span');
      src.className = 'history-source';
      src.textContent = item.source;
      const time = document.createElement('span');
      time.textContent = item.createdAt;
      meta.append(src, time);

      const q = document.createElement('div');
      q.className = 'history-query';
      q.textContent = item.query;

      const s = document.createElement('div');
      s.className = 'history-summary';
      s.textContent = (item.steps && item.steps[0]) || item.title;

      card.append(meta, q, s);
      historyList.appendChild(card);
    });
  } catch {
    // ignore
  }
}

function startSpeechRecognition(onResult, onStatus) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showBanner('Browser mic speech-to-text is unavailable here—use the quick prompts or type above.');
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = LANG_CODES[state.language] || 'en-IN';
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  onStatus(true);

  recognition.onresult = (event) => {
    const transcript = Array.from(event.results)
      .map((r) => r[0].transcript)
      .join(' ');
    onResult(transcript, event.results[event.results.length - 1].isFinal);
  };

  recognition.onerror = () => {
    onStatus(false);
    showBanner('Thoda shor tha ya mic permission nahi mili—quick prompt try karo ya text edit karo.');
  };

  recognition.onend = () => {
    onStatus(false);
  };

  recognition.start();
}

// Navigation tabs
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${target}`).classList.add('active');
    if (target === 'history') loadHistory();
  });
});

langSelect.addEventListener('change', () => {
  state.language = langSelect.value;
  if (doubtInput.value.trim() && !answerCard.classList.contains('hidden')) {
    submitDoubt(doubtInput.value);
  }
});

voiceSelect.addEventListener('change', () => {
  state.selectedVoiceURI = voiceSelect.value;
});

speedSelect.addEventListener('change', () => {
  state.speed = parseFloat(speedSelect.value) || 1.0;
});

document.getElementById('testVoiceBtn').addEventListener('click', () => {
  const name = state.user.assistantName || 'Jarvis';
  speakText(`Hi! I am ${name}, your SawaalBol study buddy.`);
});

document.querySelectorAll('.sample-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const q = chip.dataset.query;
    doubtInput.value = q;
    submitDoubt(q);
  });
});

document.getElementById('editTranscriptBtn').addEventListener('click', () => submitDoubt(doubtInput.value));
document.getElementById('simplerBtn').addEventListener('click', () => submitDoubt(doubtInput.value, 'simpler'));
document.getElementById('exampleBtn').addEventListener('click', () => submitDoubt(doubtInput.value, 'example'));
document.getElementById('ttsToggleBtn').addEventListener('click', () => speakText(state.lastSpokenText));
document.getElementById('ttsStopBtn').addEventListener('click', stopAllSpeech);

doubtMicBtn.addEventListener('click', () => {
  stopAllSpeech();
  startSpeechRecognition(
    (transcript, isFinal) => {
      doubtInput.value = transcript;
      if (isFinal) submitDoubt(transcript);
    },
    (listening) => {
      doubtMicBtn.classList.toggle('listening', listening);
      doubtMicStatus.textContent = listening
        ? `${state.user.assistantName || 'Jarvis'} is listening...`
        : `Tap Orb & Ask ${state.user.assistantName || 'Jarvis'}`;
    }
  );
});

const photoInput = document.getElementById('photoInput');
const photoPreviewBox = document.getElementById('photoPreviewBox');
const clearPhotoBtn = document.getElementById('clearPhotoBtn');

photoInput.addEventListener('change', () => {
  if (photoInput.files && photoInput.files[0]) {
    state.hasPhoto = true;
    document.getElementById('photoLabel').textContent = photoInput.files[0].name;
    photoPreviewBox.classList.remove('hidden');
    clearPhotoBtn.classList.remove('hidden');
  }
});

clearPhotoBtn.addEventListener('click', () => {
  state.hasPhoto = false;
  photoInput.value = '';
  document.getElementById('photoLabel').textContent = 'Attach textbook photo';
  photoPreviewBox.classList.add('hidden');
  clearPhotoBtn.classList.add('hidden');
});

document.getElementById('practiceSampleBtn').addEventListener('click', () => {
  const sample = 'Um, hello, my name is Tanishq and basically I am a college student from India who likes building useful apps.';
  practiceInput.value = sample;
  submitPractice(sample);
});

document.getElementById('checkPracticeBtn').addEventListener('click', () => submitPractice(practiceInput.value));
document.getElementById('hearSmootherBtn').addEventListener('click', () => {
  speakText(document.getElementById('fbSmoother').textContent);
});

document.getElementById('practiceMicBtn').addEventListener('click', () => {
  startSpeechRecognition(
    (transcript, isFinal) => {
      practiceInput.value = transcript;
      if (isFinal) submitPractice(transcript);
    },
    (listening) => {
      document.getElementById('practiceMicBtn').textContent = listening ? 'Listening...' : 'Speak Answer';
    }
  );
});

document.getElementById('smartDeviceBtn').addEventListener('click', () => {
  smartDeviceModal.classList.remove('hidden');
});
document.getElementById('closeModalBtn').addEventListener('click', () => {
  smartDeviceModal.classList.add('hidden');
});

// Student Account Modal
document.getElementById('accountBtn').addEventListener('click', () => {
  accountModal.classList.remove('hidden');
});
document.getElementById('closeAccountModalBtn').addEventListener('click', () => {
  accountModal.classList.add('hidden');
});
document.getElementById('showLoginTabBtn').addEventListener('click', () => {
  document.getElementById('loginForm').classList.remove('hidden');
  document.getElementById('registerForm').classList.add('hidden');
});
document.getElementById('showRegisterTabBtn').addEventListener('click', () => {
  document.getElementById('registerForm').classList.remove('hidden');
  document.getElementById('loginForm').classList.add('hidden');
});

document.getElementById('saveAssistantNameBtn').addEventListener('click', async () => {
  const newName = (document.getElementById('assistantNameInput').value || 'Jarvis').trim();
  state.user.assistantName = newName;
  syncProfileUI();
  try {
    await fetch('/api/auth/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: state.user.username, assistantName: newName })
    });
  } catch {
    // local update still applied
  }
  accountModal.classList.add('hidden');
  showBanner(`Your study assistant is now named "${newName}"! Try saying "${newName} what is Newton's law".`);
});

document.getElementById('loginSubmitBtn').addEventListener('click', async () => {
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (!res.ok) {
      showBanner(data.error || 'Login failed');
      return;
    }
    state.user = data.user;
    syncProfileUI();
    accountModal.classList.add('hidden');
    loadHistory();
    showBanner(`Welcome back, ${state.user.fullName}!`);
  } catch {
    showBanner('Could not log in.');
  }
});

document.getElementById('registerSubmitBtn').addEventListener('click', async () => {
  const fullName = document.getElementById('regFullName').value.trim();
  const grade = document.getElementById('regGrade').value;
  const username = document.getElementById('regUsername').value.trim();
  const password = document.getElementById('regPassword').value.trim();
  const assistantName = (document.getElementById('assistantNameInput').value || 'Jarvis').trim();
  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, grade, username, password, assistantName })
    });
    const data = await res.json();
    if (!res.ok) {
      showBanner(data.error || 'Registration failed');
      return;
    }
    state.user = data.user;
    syncProfileUI();
    accountModal.classList.add('hidden');
    loadHistory();
    showBanner(`Account @${state.user.username} created!`);
  } catch {
    showBanner('Could not create account.');
  }
});

async function syncFromAlexa(customQuery) {
  try {
    const res = await fetch('/api/alexa-sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        deviceName: 'Alexa Echo Dot',
        language: state.language,
        query: customQuery,
        username: state.user.username
      })
    });
    const data = await res.json();
    if (data.status === 'synced') {
      smartDeviceModal.classList.add('hidden');
      showBanner(`Synced "${data.entry.query}" from Alexa to History.`);
      loadHistory();
    }
  } catch {
    showBanner('Alexa sync failed.');
  }
}

document.getElementById('triggerAlexaSyncBtn').addEventListener('click', () => {
  syncFromAlexa(document.getElementById('alexaTestInput').value);
});
document.getElementById('syncAlexaNowBtn').addEventListener('click', () => {
  syncFromAlexa('1/x ka derivative step by step batao');
});

syncProfileUI();
loadHistory();
