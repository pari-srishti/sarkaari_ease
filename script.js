// Handles the interactive checklist: progress bar + saving ticks per device
document.addEventListener('DOMContentLoaded', () => {
  const checkboxes = document.querySelectorAll('.check-input');
  if (checkboxes.length === 0) return; // not a checklist page, stop here

  const pageKey = 'sarkaari-ease-' + window.location.pathname.split('/').pop();
  const saved = JSON.parse(localStorage.getItem(pageKey) || '{}');

  const progressFill = document.getElementById('progressFill');
  const progressDone = document.getElementById('progressDone');
  const progressTotal = document.getElementById('progressTotal');
  progressTotal.textContent = checkboxes.length;

  function updateProgress() {
    const doneCount = document.querySelectorAll('.check-input:checked').length;
    progressDone.textContent = doneCount;
    progressFill.style.width = (doneCount / checkboxes.length * 100) + '%';
  }

  checkboxes.forEach(box => {
    const id = box.dataset.id;
    if (saved[id]) box.checked = true;

    box.addEventListener('change', () => {
      saved[id] = box.checked;
      localStorage.setItem(pageKey, JSON.stringify(saved));
      updateProgress();
    });
  });

  updateProgress();
});
// ---------- Chatbot logic ----------
// A small, fixed knowledge base — this is what "locked to verified rules" means:
// the bot can ONLY answer from this list, never invent an answer.
// A knowledge base — "locked to verified rules" means the bot can ONLY
// answer from this list, never invent an answer. This version covers far
// more phrasing, greetings, and real concerns from students, rural users,
// and senior citizens.
const knowledgeBase = [
  // ---------- Greetings & small talk ----------
  {
    keywords: ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'good morning', 'good afternoon', 'good evening'],
    answer: "Namaste! I'm here to help with Passport, Aadhaar, Driving License, and Ration Card questions. What would you like to know?"
  },
  {
    keywords: ['thank', 'thanks', 'thank you', 'shukriya', 'dhanyavad'],
    answer: "You're welcome! Feel free to ask anything else about your paperwork — I'm here 24/7."
  },
  {
    keywords: ['who are you', 'what are you', 'are you real', 'are you human', 'are you ai', 'robot'],
    answer: "I'm an automated guide built into Sarkaari-Ease. I only answer using a fixed set of verified rules — I'm not a human official, and I don't guess when I'm unsure."
  },

  // ---------- Passport ----------
  {
    keywords: ['passport', 'document', 'documents', 'paper', 'papers', 'paperwork', 'need', 'require', 'apply', 'application'],
    answer: "For a passport application you'll need: Aadhaar card (original + copy), proof of date of birth, 2 passport-size photos, your online ARN confirmation slip, and the fee receipt. Minors and name-change cases need extra annexures."
  },
  {
    keywords: ['annexure', 'annexures', 'minor', 'child', 'name change', 'lost passport', 'damaged'],
    answer: "Annexures are extra forms required for special cases — minors, name changes, or lost/damaged passports each need a specific annexure. Check the Passport checklist page for the exact one that applies to you."
  },
  {
    keywords: ['passport', 'fee', 'fees', 'cost', 'price', 'how much'],
    answer: "A normal passport costs ₹2,500 (36-page) or ₹3,500 (60-page). Tatkal (urgent) adds ₹2,000 more but is processed in 1–3 days instead of 10–15. Fees are revised periodically, so always confirm on the official Passport Seva fee calculator."
  },
  {
    keywords: ['tatkal', 'urgent', 'fast', 'quickly', 'emergency passport'],
    answer: "Tatkal is the express passport service — you pay an extra ₹2,000 and typically get your passport in 1–3 working days instead of the usual 10–15, subject to police verification."
  },
  {
    keywords: ['student', 'college', 'university', 'abroad', 'study'],
    answer: "For students applying for a passport to study abroad, the process is the same as a normal application, but consider applying early since university deadlines are often tighter than the standard 10–15 day processing time. If you're short on time, Tatkal is worth considering."
  },

  // ---------- Aadhaar ----------
  {
    keywords: ['aadhaar', 'update', 'change', 'address', 'online', 'website', 'portal'],
    answer: "Address updates can often be done online via the myAadhaar Self-Service Update Portal if you have a valid proof of address. For biometric or mobile number updates, you must visit an Aadhaar centre in person."
  },
  {
    keywords: ['aadhaar', 'mobile', 'otp', 'number', 'phone', 'sim'],
    answer: "Yes — you must carry a phone with your Aadhaar-linked mobile number active, since OTP verification is required during most Aadhaar updates. Mobile number changes themselves must be done at a centre, not online."
  },
  {
    keywords: ['aadhaar', 'fee', 'fees', 'cost', 'price', 'how much', 'charge', 'charges'],
    answer: "Aadhaar enrolment is completely free. Demographic updates (name, address, DOB) cost around ₹75, and biometric updates (fingerprint, iris, photo) cost around ₹125. Charges are periodically revised — check the myAadhaar portal for current rates."
  },
  {
    keywords: ['senior', 'elderly', 'old age', 'grandmother', 'grandfather', 'parents cant'],
    answer: "Senior citizens can update Aadhaar at any enrolment centre without needing to book online — walk-ins are accepted. If mobility is a concern, some UIDAI camps offer doorstep service in select areas; check with your local municipal office."
  },

  // ---------- Driving License ----------
  {
    keywords: ['learner', 'learners', 'license', 'licence', 'permit', 'old', 'valid', 'wait', 'waiting', 'days'],
    answer: "Your learner's license must be at least 30 days old before you're eligible to book the permanent driving license test, and you must book it within 180 days of getting your LL."
  },
  {
    keywords: ['driving', 'test', 'slot', 'book', 'booking', 'appointment', 'schedule'],
    answer: "Driving test slots should be booked online in advance through the Sarathi Parivahan portal or your state RTO portal — walk-in slots are rarely available, so book ahead of your visit."
  },
  {
    keywords: ['medical', 'certificate', 'form 1a'],
    answer: "A medical certificate (Form 1A) is only required for transport vehicle licenses, or for applicants above 40 years of age."
  },
  {
    keywords: ['driving', 'license', 'licence', 'fee', 'fees', 'cost', 'price', 'how much'],
    answer: "Total cost for a first-time license is roughly ₹700–1,000: about ₹200 for the learner's license, ₹300 for the driving test, and ₹200 for the permanent license card. Avoid unofficial 'agents' who charge extra for paperwork you can easily do yourself."
  },
  {
    keywords: ['age', 'minimum age', 'how old', 'eligible', 'eligibility'],
    answer: "You can apply for a learner's license for a gearless two-wheeler up to 50cc from age 16 with parental consent. For cars and geared vehicles, the minimum age is 18."
  },

  // ---------- Ration Card ----------
  {
    keywords: ['ration', 'income', 'certificate', 'salary', 'earning', 'category', 'apl', 'bpl'],
    answer: "An income certificate, issued by your local tehsildar or revenue office, is used to determine which category your ration card falls under (APL or BPL)."
  },
  {
    keywords: ['ration', 'transfer', 'another state', 'moved', 'relocate', 'relocating', 'surrender'],
    answer: "If you're transferring from another state, you must first get a surrender certificate cancelling your old ration card before a new one can be issued."
  },
  {
    keywords: ['ration', 'fee', 'fees', 'cost', 'price', 'how much'],
    answer: "Ration cards are free to apply for under the National Food Security Act. Some states charge a small ₹5–25 fee just for printing the physical card."
  },
  {
    keywords: ['ration', 'village', 'rural', 'no internet', 'far', 'nearest'],
    answer: "If online access is difficult, you can apply entirely offline — visit your nearest Fair Price Shop, Tehsildar office, or Gram Panchayat office and submit a paper application. The process and documents needed are identical to the online route."
  },

  // ---------- General / meta ----------
  {
    keywords: ['language', 'languages', 'regional', 'speak', 'read', 'listen', 'audio', 'voice'],
    answer: "Sarkaari-Ease supports multiple regional languages with text-to-speech, so low-literacy users can listen to instructions instead of reading them. Use the language dropdown at the top of the homepage."
  },
  {
    keywords: ['how', 'work', 'works', 'what is this', 'about', 'purpose'],
    answer: "Sarkaari-Ease is an educational guide — not a government portal. It helps you understand and prepare paperwork before visiting an office, so you don't need to make a second trip."
  },
  {
    keywords: ['no internet', 'offline', 'without internet', 'internet access'],
    answer: "Every service listed here has a fully offline application path too, not just online — check the 'How to apply' tabs on each service's page for step-by-step offline instructions."
  },
  {
    keywords: ['safe', 'privacy', 'data', 'store', 'save', 'trust'],
    answer: "Sarkaari-Ease never stores, submits, or transmits your documents anywhere. Checklist progress is saved only on your own device, and nothing you type here is sent to any government system."
  }
];

const fallbackAnswer = "I don't have a verified answer for that specific question yet — but I only respond from confirmed official rules rather than guessing, so I'd rather be honest than make something up. Try asking about documents, fees, timelines, or the online/offline process for Passport, Aadhaar, Driving License, or Ration Card — or check that service's checklist page directly.";

function normalize(text) {
  return text.toLowerCase().replace(/[^\w\s]/g, '').trim();
}

function findBestAnswer(userText) {
  const text = normalize(userText);
  let bestMatch = null;
  let bestScore = 0;

  knowledgeBase.forEach(entry => {
    let score = 0;
    entry.keywords.forEach(keyword => {
      const pattern = new RegExp('\\b' + keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b');
      if (pattern.test(text)) score++;
    });
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  });

  // Lowered to 1 match — the wider keyword coverage above now makes
  // single-keyword matches reliable enough without false positives
  return bestScore >= 1 ? bestMatch.answer : fallbackAnswer;
}

function addMessage(text, sender) {
  const chatWindow = document.getElementById('chatWindow');
  const msg = document.createElement('div');
  msg.className = 'chat-msg ' + sender;
  msg.innerHTML = `
    <div class="chat-avatar">${sender === 'bot' ? '🛈' : '🙂'}</div>
    <div class="chat-bubble">${text}</div>
  `;
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return msg;
}

function showTypingIndicator() {
  const chatWindow = document.getElementById('chatWindow');
  const msg = document.createElement('div');
  msg.className = 'chat-msg bot';
  msg.id = 'typingIndicator';
  msg.innerHTML = `
    <div class="chat-avatar">🛈</div>
    <div class="chat-bubble typing"><span></span><span></span><span></span></div>
  `;
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function removeTypingIndicator() {
  const indicator = document.getElementById('typingIndicator');
  if (indicator) indicator.remove();
}

function handleUserMessage(text) {
  if (!text.trim()) return;
  addMessage(text, 'user');
  showTypingIndicator();

  setTimeout(() => {
    removeTypingIndicator();
    const answer = findBestAnswer(text);
    addMessage(answer, 'bot');
  }, 700 + Math.random() * 500); // small delay feels more natural than an instant reply
}

const chatForm = document.getElementById('chatForm');
if (chatForm) {
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    handleUserMessage(input.value);
    input.value = '';
  });

  document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      handleUserMessage(chip.textContent);
    });
  });
}
// ---------- Language switching ----------
const translations = {
  en: {
    brandTagline: "Educational Pre-Visit Guide",
    langLabel: "भाषा / Language",
    heroEyebrow: "Not a portal. Not storage. A teacher.",
    heroHeadline: "Prepare once.<br>Visit once.",
    heroSub: "Sarkaari-Ease translates government procedure into plain steps, in your language, before you leave the house — so you don't have to go back a second time.",
    verifyStrong: "AI guidance, on a leash.",
    verifyDesc: "Answers only from confirmed official procedure — never a guess.",
    sectionIndex: "Start here",
    sectionHeading: "Choose the service you need",
    passportTitle: "Passport",
    passportDesc: "New application, renewal, or address change — know every document before you queue.",
    passportDept: "Ministry of External Affairs",
    aadhaarTitle: "Aadhaar Card",
    aadhaarDesc: "Enrolment, corrections, or updates — the exact proofs accepted at your centre.",
    aadhaarDept: "UIDAI",
    dlTitle: "Driving License",
    dlDesc: "Learner's permit to renewal — including the test slots people forget to book.",
    dlDept: "Regional Transport Office",
    rcTitle: "Ration Card",
    rcDesc: "New family entries, address transfer, and the income proofs each state actually asks for.",
    rcDept: "Dept. of Food &amp; Civil Supplies",
    footerDisclaimer: "<strong>Independent educational resource.</strong> Sarkaari-Ease is not affiliated with any government body and does not store, submit, or process official documents. It exists solely to help you prepare."
  },
  hi: {
    brandTagline: "शैक्षणिक पूर्व-यात्रा मार्गदर्शिका",
    langLabel: "भाषा / Language",
    heroEyebrow: "यह पोर्टल नहीं, भंडारण नहीं — एक शिक्षक है।",
    heroHeadline: "एक बार तैयारी करें।<br>एक ही बार जाएं।",
    heroSub: "सरकारी-ईज़ सरकारी प्रक्रिया को आपकी भाषा में सरल चरणों में बदलता है — घर से निकलने से पहले, ताकि आपको दोबारा न जाना पड़े।",
    verifyStrong: "एआई मार्गदर्शन, नियंत्रण में।",
    verifyDesc: "उत्तर केवल पुष्ट आधिकारिक प्रक्रिया से — कभी अनुमान नहीं।",
    sectionIndex: "यहाँ से शुरू करें",
    sectionHeading: "अपनी सेवा चुनें",
    passportTitle: "पासपोर्ट",
    passportDesc: "नया आवेदन, नवीनीकरण, या पता परिवर्तन — कतार में लगने से पहले हर दस्तावेज़ जान लें।",
    passportDept: "विदेश मंत्रालय",
    aadhaarTitle: "आधार कार्ड",
    aadhaarDesc: "नामांकन, सुधार, या अपडेट — आपके केंद्र पर स्वीकृत सटीक प्रमाण।",
    aadhaarDept: "यूआईडीएआई",
    dlTitle: "ड्राइविंग लाइसेंस",
    dlDesc: "लर्नर परमिट से नवीनीकरण तक — वे टेस्ट स्लॉट भी जो लोग बुक करना भूल जाते हैं।",
    dlDept: "क्षेत्रीय परिवहन कार्यालय",
    rcTitle: "राशन कार्ड",
    rcDesc: "नई पारिवारिक प्रविष्टियाँ, पता स्थानांतरण, और हर राज्य में वास्तव में मांगे जाने वाले आय प्रमाण।",
    rcDept: "खाद्य एवं नागरिक आपूर्ति विभाग",
    footerDisclaimer: "<strong>स्वतंत्र शैक्षणिक संसाधन।</strong> सरकारी-ईज़ किसी भी सरकारी निकाय से संबद्ध नहीं है और यह किसी आधिकारिक दस्तावेज़ को संग्रहीत, सबमिट या संसाधित नहीं करता। यह केवल आपकी तैयारी में मदद के लिए मौजूद है।"
  },
  kn: {
    brandTagline: "ಶೈಕ್ಷಣಿಕ ಪೂರ್ವ-ಭೇಟಿ ಮಾರ್ಗದರ್ಶಿ",
    langLabel: "ಭಾಷೆ / Language",
    heroEyebrow: "ಇದು ಪೋರ್ಟಲ್ ಅಲ್ಲ, ಸಂಗ್ರಹಣೆ ಅಲ್ಲ — ಒಂದು ಶಿಕ್ಷಕ.",
    heroHeadline: "ಒಮ್ಮೆ ಸಿದ್ಧಗೊಳಿಸಿ.<br>ಒಮ್ಮೆ ಭೇಟಿ ನೀಡಿ.",
    heroSub: "ಸರ್ಕಾರಿ-ಈಸ್ ಸರ್ಕಾರಿ ಕಾರ್ಯವಿಧಾನವನ್ನು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಸರಳ ಹಂತಗಳಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ — ಮನೆಯಿಂದ ಹೊರಡುವ ಮೊದಲೇ.",
    verifyStrong: "ಎಐ ಮಾರ್ಗದರ್ಶನ, ನಿಯಂತ್ರಣದಲ್ಲಿ.",
    verifyDesc: "ಉತ್ತರಗಳು ಕೇವಲ ಖಚಿತಪಡಿಸಿದ ಅಧಿಕೃತ ಕಾರ್ಯವಿಧಾನದಿಂದ ಮಾತ್ರ — ಎಂದಿಗೂ ಊಹೆಯಲ್ಲ.",
    sectionIndex: "ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭಿಸಿ",
    sectionHeading: "ನಿಮಗೆ ಬೇಕಾದ ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ",
    passportTitle: "ಪಾಸ್‌ಪೋರ್ಟ್",
    passportDesc: "ಹೊಸ ಅರ್ಜಿ, ನವೀಕರಣ, ಅಥವಾ ವಿಳಾಸ ಬದಲಾವಣೆ — ಸಾಲಿನಲ್ಲಿ ನಿಲ್ಲುವ ಮೊದಲು ಪ್ರತಿ ದಾಖಲೆ ತಿಳಿಯಿರಿ.",
    passportDept: "ವಿದೇಶಾಂಗ ವ್ಯವಹಾರಗಳ ಸಚಿವಾಲಯ",
    aadhaarTitle: "ಆಧಾರ್ ಕಾರ್ಡ್",
    aadhaarDesc: "ನೋಂದಣಿ, ತಿದ್ದುಪಡಿ, ಅಥವಾ ನವೀಕರಣ — ನಿಮ್ಮ ಕೇಂದ್ರದಲ್ಲಿ ಸ್ವೀಕರಿಸುವ ನಿಖರ ಪುರಾವೆಗಳು.",
    aadhaarDept: "ಯುಐಡಿಎಐ",
    dlTitle: "ಚಾಲನಾ ಪರವಾನಗಿ",
    dlDesc: "ಕಲಿಕಾ ಪರವಾನಗಿಯಿಂದ ನವೀಕರಣದವರೆಗೆ — ಜನರು ಬುಕ್ ಮಾಡಲು ಮರೆಯುವ ಪರೀಕ್ಷಾ ಸ್ಲಾಟ್‌ಗಳು ಸೇರಿದಂತೆ.",
    dlDept: "ಪ್ರಾದೇಶಿಕ ಸಾರಿಗೆ ಕಚೇರಿ",
    rcTitle: "ಪಡಿತರ ಚೀಟಿ",
    rcDesc: "ಹೊಸ ಕುಟುಂಬ ಪ್ರವೇಶಗಳು, ವಿಳಾಸ ವರ್ಗಾವಣೆ, ಮತ್ತು ಪ್ರತಿ ರಾಜ್ಯ ನಿಜವಾಗಿ ಕೇಳುವ ಆದಾಯ ಪುರಾವೆಗಳು.",
    rcDept: "ಆಹಾರ ಮತ್ತು ನಾಗರಿಕ ಸರಬರಾಜು ಇಲಾಖೆ",
    footerDisclaimer: "<strong>ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ಸಂಪನ್ಮೂಲ.</strong> ಸರ್ಕಾರಿ-ಈಸ್ ಯಾವುದೇ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಯೊಂದಿಗೆ ಸಂಬಂಧ ಹೊಂದಿಲ್ಲ ಮತ್ತು ಯಾವುದೇ ಅಧಿಕೃತ ದಾಖಲೆಗಳನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ, ಸಲ್ಲಿಸುವುದಿಲ್ಲ ಅಥವಾ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುವುದಿಲ್ಲ. ಇದು ಕೇವಲ ನಿಮಗೆ ಸಿದ್ಧಗೊಳ್ಳಲು ಸಹಾಯ ಮಾಡಲು ಇದೆ."
  },
  ta: {
    brandTagline: "கல்வி முன்-வருகை வழிகாட்டி",
    langLabel: "மொழி / Language",
    heroEyebrow: "இது ஒரு போர்ட்டல் அல்ல, சேமிப்பு அல்ல — ஒரு ஆசிரியர்.",
    heroHeadline: "ஒருமுறை தயார் செய்யுங்கள்.<br>ஒருமுறை செல்லுங்கள்.",
    heroSub: "சர்க்காரி-ஈஸ் அரசு நடைமுறையை உங்கள் மொழியில் எளிய படிகளாக மாற்றுகிறது — வீட்டை விட்டு கிளம்புவதற்கு முன்பே.",
    verifyStrong: "AI வழிகாட்டுதல், கட்டுப்பாட்டில்.",
    verifyDesc: "பதில்கள் உறுதிப்படுத்தப்பட்ட அதிகாரப்பூர்வ நடைமுறையிலிருந்து மட்டுமே — ஒருபோதும் யூகம் இல்லை.",
    sectionIndex: "இங்கிருந்து தொடங்குங்கள்",
    sectionHeading: "உங்களுக்கு தேவையான சேவையை தேர்ந்தெடுக்கவும்",
    passportTitle: "பாஸ்போர்ட்",
    passportDesc: "புதிய விண்ணப்பம், புதுப்பித்தல், அல்லது முகவரி மாற்றம் — வரிசையில் நிற்கும் முன் ஒவ்வொரு ஆவணத்தையும் அறியுங்கள்.",
    passportDept: "வெளியுறவு அமைச்சகம்",
    aadhaarTitle: "ஆதார் அட்டை",
    aadhaarDesc: "பதிவு, திருத்தங்கள், அல்லது புதுப்பிப்புகள் — உங்கள் மையத்தில் ஏற்கப்படும் சரியான ஆதாரங்கள்.",
    aadhaarDept: "UIDAI",
    dlTitle: "ஓட்டுநர் உரிமம்",
    dlDesc: "லேர்னர் அனுமதியிலிருந்து புதுப்பித்தல் வரை — மக்கள் மறந்துவிடும் தேர்வு நேரங்கள் உட்பட.",
    dlDept: "பிராந்திய போக்குவரத்து அலுவலகம்",
    rcTitle: "ரேஷன் கார்டு",
    rcDesc: "புதிய குடும்ப உறுப்பினர்கள், முகவரி மாற்றம், மற்றும் ஒவ்வொரு மாநிலமும் உண்மையில் கேட்கும் வருமான ஆதாரங்கள்.",
    rcDept: "உணவு மற்றும் குடிமக்கள் வழங்கல் துறை",
    footerDisclaimer: "<strong>சுயாதீன கல்வி வளம்.</strong> சர்க்காரி-ஈஸ் எந்த அரசு அமைப்புடனும் இணைக்கப்படவில்லை மற்றும் எந்த அதிகாரப்பூர்வ ஆவணங்களையும் சேமிக்கவோ, சமர்ப்பிக்கவோ, செயலாக்கவோ செய்யாது. இது உங்களை தயார் செய்ய உதவுவதற்காக மட்டுமே உள்ளது."
  }
};

function applyLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  localStorage.setItem('sarkaari-ease-lang', lang);
}

const langSelect = document.getElementById('langSelect');
if (langSelect) {
  const savedLang = localStorage.getItem('sarkaari-ease-lang') || 'en';
  langSelect.value = savedLang;
  applyLanguage(savedLang);

  langSelect.addEventListener('change', () => {
    applyLanguage(langSelect.value);
  });
}
// ---------- Text-to-speech ----------
const speakBtn = document.getElementById('speakBtn');

if (speakBtn) {
  speakBtn.addEventListener('click', () => {
    // If it's already reading, clicking again should stop it
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      speakBtn.classList.remove('speaking');
      return;
    }

    // Gather the readable text from the main content of whichever page we're on
    const mainContent = document.querySelector('main');
    const textToRead = mainContent ? mainContent.innerText : document.body.innerText;

    const utterance = new SpeechSynthesisUtterance(textToRead);

    // Match the voice to whichever language is currently selected
    const currentLang = localStorage.getItem('sarkaari-ease-lang') || 'en';
    const langCodes = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN', ta: 'ta-IN' };
    utterance.lang = langCodes[currentLang] || 'en-IN';
    utterance.rate = 0.95;

    utterance.onstart = () => speakBtn.classList.add('speaking');
    utterance.onend = () => speakBtn.classList.remove('speaking');

    window.speechSynthesis.speak(utterance);
  });
}
// ---------- Online/Offline process tabs ----------
document.querySelectorAll('.process-tabs').forEach(tabGroup => {
  const section = tabGroup.closest('.process-section');
  const buttons = tabGroup.querySelectorAll('.tab-btn');
  const panels = section.querySelectorAll('.process-panel');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.tab;
      panels.forEach(panel => {
        panel.hidden = panel.dataset.panel !== target;
      });
    });
  });
});
// ---------- Smart Pre-Check engine ----------
// Rule-based: each service has a set of questions; if an answer matches
// the "trigger" value, we surface a specific, actionable warning.
// This is NOT AI/ML — it's the same honest "verified rules" logic as the
// chatbot, applied proactively before the citizen travels to the office.
const precheckRules = {
  passport: [
    { q: 'q1', trigger: 'no', message: "Your Aadhaar address doesn't match your current address — either update your Aadhaar first, or carry an additional address proof plus the address-mismatch annexure." },
    { q: 'q2', trigger: 'renewal', message: "Since this is a renewal, bring your original old passport for verification — this is easy to forget." },
    { q: 'q3', trigger: 'yes', message: "Since your name has changed, bring your marriage certificate or gazette notification and fill the name-change annexure." },
    { q: 'q4', trigger: 'yes', message: "For a minor applicant, bring both parents' passport copies (or birth certificate + one parent's ID if only one is available) and fill the minor annexure." }
  ],
  aadhaar: [
    { q: 'q1', trigger: 'yes', message: "Mobile number updates can't be done online — you'll need to visit a centre in person for this specific change." },
    { q: 'q2', trigger: 'no', message: "You don't have a proof of address ready — without this, a demographic update request will be rejected at the centre." },
    { q: 'q3', trigger: 'yes', message: "Biometric changes (fingerprint/iris/photo) always require an in-person visit — this can't be completed online regardless of other answers." }
  ],
  dl: [
    { q: 'q1', trigger: 'no', message: "Your learner's license is under 30 days old — you're not yet eligible to book the permanent license test. Wait until it crosses 30 days." },
    { q: 'q2', trigger: 'no', message: "You haven't booked a test slot yet — walk-in slots are rare, so book online in advance to avoid a wasted trip." },
    { q: 'q3', trigger: 'yes', message: "Since you're over 40 or applying for a transport vehicle license, you'll need Form 1A (medical certificate) — this is commonly missed." }
  ],
  ration: [
    { q: 'q1', trigger: 'yes', message: "Since you're transferring from another state, you must get a surrender certificate cancelling your old ration card BEFORE applying for a new one." },
    { q: 'q2', trigger: 'no', message: "You don't have an income certificate yet — this is required to determine your card category (APL/BPL) and applications are often rejected without it." }
  ]
};

document.querySelectorAll('.precheck-form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const service = form.dataset.service;
    const rules = precheckRules[service];
    const resultBox = form.parentElement.querySelector('.precheck-result');

    const formData = new FormData(form);
    const answers = {};
    formData.forEach((value, key) => { answers[key] = value; });

    const flags = rules.filter(rule => answers[rule.q] === rule.trigger);

    resultBox.innerHTML = '';
    resultBox.hidden = false;

    if (flags.length === 0) {
      resultBox.innerHTML = `
        <div class="precheck-flag success">
          <span class="precheck-flag-icon">✅</span>
          <span>Based on your answers, no common issues were flagged. You still need everything on the checklist above — but nothing extra stands out for your case.</span>
        </div>
      `;
    } else {
      flags.forEach(flag => {
        resultBox.innerHTML += `
          <div class="precheck-flag warning">
            <span class="precheck-flag-icon">⚠️</span>
            <span>${flag.message}</span>
          </div>
        `;
      });
    }

    resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});
// ---------- Find nearest office (geolocation + Google Maps, no API key) ----------
function findNearestOffice(query) {
  const openFallbackSearch = () => {
    const url = `https://www.google.com/maps/search/${encodeURIComponent(query + ' near me')}`;
    window.open(url, '_blank');
  };

  if (!navigator.geolocation) {
    openFallbackSearch();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      const url = `https://www.google.com/maps/search/${encodeURIComponent(query)}/@${latitude},${longitude},14z`;
      window.open(url, '_blank');
    },
    () => {
      // Permission denied or unavailable — fall back to a plain text search
      openFallbackSearch();
    },
    { timeout: 8000 }
  );
}

document.querySelectorAll('.locate-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    findNearestOffice(btn.dataset.query);
  });
});