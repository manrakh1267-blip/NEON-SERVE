import json

lang_data = {
  "services": {
    "service-deep-cleaning": {
      "en": { "title": "Deep Cleaning", "desc": "Complete home deep cleaning, bathroom cleaning, and sofa dry cleaning services.", "tags": ["Cleaning", "Home"] },
      "hi": { "title": "डीप क्लीनिंग", "desc": "पूरे घर की गहरी सफाई, बाथरूम क्लीनिंग, और सोफा क्लीनिंग सेवाएं।", "tags": ["क्लीनिंग", "घर"] },
      "hin": { "title": "Deep Cleaning", "desc": "Poore ghar ki gehri safai, bathroom cleaning, aur sofa cleaning sevayen.", "tags": ["Cleaning", "Ghar"] }
    },
    "service-refrigerator": {
      "en": { "title": "Refrigerator Repair", "desc": "Cooling issues, gas refilling, compressor repair, and thermostat changes.", "tags": ["Repair", "Cooling"] },
      "hi": { "title": "रेफ्रिजरेटर मरम्मत", "desc": "कूलिंग समस्या, गैस रिफिलिंग, कंप्रेसर और थर्मोस्टेट बदलाव।", "tags": ["मरम्मत", "कूलिंग"] },
      "hin": { "title": "Refrigerator Marammat", "desc": "Cooling samasya, gas refilling, compressor aur thermostat badlav.", "tags": ["Marammat", "Cooling"] }
    },
    "service-geyser": {
      "en": { "title": "Geyser Repair", "desc": "Heating element replacements, thermostat fixes, and leakage resolutions.", "tags": ["Repair", "Heating"] },
      "hi": { "title": "गीज़र मरम्मत", "desc": "हीटिंग एलिमेंट बदलाव, थर्मोस्टेट फिक्स और लीकेज ठीक करना।", "tags": ["मरम्मत", "हीटिंग"] },
      "hin": { "title": "Geyser Marammat", "desc": "Heating element badlav, thermostat fix aur leakage theek karna.", "tags": ["Marammat", "Heating"] }
    },
    "service-ro": {
      "en": { "title": "Water Purifier Repair", "desc": "Filter changes, RO servicing, motor replacements, and TDS adjustments.", "tags": ["Filter", "Service"] },
      "hi": { "title": "वाटर प्यूरिफायर मरम्मत", "desc": "फिल्टर बदलाव, RO सर्विसिंग, मोटर मरम्मत और TDS एडजस्टमेंट।", "tags": ["फिल्टर", "सर्विस"] },
      "hin": { "title": "Water Purifier Marammat", "desc": "Filter badlav, RO servicing, motor marammat aur TDS adjustment.", "tags": ["Filter", "Service"] }
    },
    "service-washing": {
      "en": { "title": "Washing Machine Repair", "desc": "Drum jamming, motor repair, part replacements, and logic board fixes.", "tags": ["Repair", "Noise"] },
      "hi": { "title": "वाशिंग मशीन मरम्मत", "desc": "ड्रम जाम, मोटर मरम्मत, रिप्लेसमेंट और पैनल लॉजिक एरर ठीक करना।", "tags": ["मरम्मत", "नोइज़"] },
      "hin": { "title": "Washing Machine Marammat", "desc": "Drum jam, motor marammat, replacement aur panel logic error theek karna.", "tags": ["Marammat", "Noise"] }
    },
    "service-plumbing": {
      "en": { "title": "Plumbing", "desc": "Leakage fixes, pipe repairs, drain unblocking, and full bathroom fittings.", "tags": ["Repair", "Emergency"] },
      "hi": { "title": "प्लंबिंग", "desc": "लीकेज ठीक करना, पाइप मरम्मत, नाली खोलना और पूरा बाथरूम फिटिंग।", "tags": ["मरम्मत", "इमरजेंसी"] },
      "hin": { "title": "Plumbing", "desc": "Leakage theek karna, pipe marammat, nali kholna aur poora bathroom fitting.", "tags": ["Marammat", "Emergency"] }
    },
    "service-electrical": {
      "en": { "title": "Electrical", "desc": "Safe wiring, switch upgrades, panel inspections, and smart home devices.", "tags": ["Wiring", "Smart Home"] },
      "hi": { "title": "इलेक्ट्रिकल", "desc": "सुरक्षित वायरिंग, स्विच अपग्रेड, पैनल इंस्पेक्शन और स्मार्ट होम डिवाइस।", "tags": ["वायरिंग", "स्मार्ट होम"] },
      "hin": { "title": "Electrical", "desc": "Surakshit wiring, switch upgrade, panel inspection aur smart home device.", "tags": ["Wiring", "Smart Home"] }
    },
    "service-painting": {
      "en": { "title": "Painting", "desc": "Interior and exterior premium finishes, clean masking, zero mess.", "tags": ["Interior", "Exterior"] },
      "hi": { "title": "पेंटिंग", "desc": "अंदर और बाहर प्रीमियम फिनिश, क्लीन मास्किंग, ज़ीरो मेस — बेहतरीन नतीजे।", "tags": ["इंटीरियर", "एक्सटीरियर"] },
      "hin": { "title": "Painting", "desc": "Andar aur bahar premium finish, clean masking, zero mess — behtareen natije.", "tags": ["Interior", "Exterior"] }
    },
    "service-carpentry": {
      "en": { "title": "Carpentry", "desc": "Custom furniture, door repairs, cabinet installations, and woodwork.", "tags": ["Custom", "Repair"] },
      "hi": { "title": "कारपेंट्री", "desc": "कस्टम फर्नीचर, दरवाज़ा मरम्मत, कैबिनेट इंस्टॉलेशन और वुडवर्क।", "tags": ["कस्टम", "मरम्मत"] },
      "hin": { "title": "Carpentry", "desc": "Custom furniture, darwaza marammat, cabinet installation aur woodwork.", "tags": ["Custom", "Marammat"] }
    },
    "service-ac": {
      "en": { "title": "AC Service", "desc": "Deep cleaning, gas refilling, filter changes, and full HVAC system diagnostics.", "tags": ["Servicing", "Repair"] },
      "hi": { "title": "AC सर्विस", "desc": "डीप क्लीनिंग, गैस रिफिलिंग, फिल्टर बदलाव और पूरा HVAC सिस्टम डायग्नोस्टिक।", "tags": ["सर्विसिंग", "मरम्मत"] },
      "hin": { "title": "AC Service", "desc": "Deep cleaning, gas refilling, filter badlav aur poora HVAC system diagnostic.", "tags": ["Servicing", "Marammat"] }
    },
    "service-relocation": {
      "en": { "title": "Home Shifting", "desc": "Home shifting, mini trucks, and professional labor — move easily to your new place.", "tags": ["Transport", "Shifting"] },
      "hi": { "title": "घर शिफ्टिंग", "desc": "होम शिफ्टिंग, मिनी ट्रक्स और प्रोफेशनल लेबर — नई जगह आसानी से जाएं।", "tags": ["ट्रांसपोर्ट", "शिफ्टिंग"] },
      "hin": { "title": "Ghar Shifting", "desc": "Home shifting, mini trucks aur professional labor — nayi jagah aasani se jayein.", "tags": ["Transport", "Shifting"] }
    },
    "service-solar": {
      "en": { "title": "Solar Installation", "desc": "Rooftop solar panel fitting, wiring, inverter setup, and subsidy assistance.", "tags": ["Green Energy", "Installation"] },
      "hi": { "title": "सोलर इंस्टॉलेशन", "desc": "रूफटॉप सोलर पैनल लगाना, वायरिंग, इन्वर्टर सेटअप और सरकारी सब्सिडी सहायता।", "tags": ["ग्रीन एनर्जी", "इंस्टॉलेशन"] },
      "hin": { "title": "Solar Installation", "desc": "Rooftop solar panel lagana, wiring, inverter setup aur sarkari subsidy sahayata.", "tags": ["Green Energy", "Installation"] }
    }
  },
  "hiw": {
    "hiw-step-1": {
      "en": { "title": "Booking Placed", "desc": "Your service request is instantly logged into our system." },
      "hi": { "title": "बुकिंग हो गई", "desc": "आपकी सेवा की रिक्वेस्ट तुरंत हमारे सिस्टम में दर्ज हो जाती है।" },
      "hin": { "title": "Booking Ho Gayi", "desc": "Aapki seva ki request turant hamare system mein darj ho jati hai." }
    },
    "hiw-step-2": {
      "en": { "title": "Serviceman Assigned", "desc": "The closest verified professional is matched to your booking within minutes." },
      "hi": { "title": "सेवाकर्मी मिल गया", "desc": "आपके सबसे नज़दीकी वेरिफाइड प्रोफेशनल को कुछ ही मिनटों में आपकी बुकिंग से जोड़ा जाता है।" },
      "hin": { "title": "Sevak Karmi Mil Gaya", "desc": "Aapke sabse nazdeeki verified professional ko kuch hi minton mein aapki booking se joda jata hai." }
    },
    "hiw-step-3": {
      "en": { "title": "Pro Accepted", "desc": "The service professional reviews your request and officially accepts the job, confirming availability." },
      "hi": { "title": "प्रो ने स्वीकार किया", "desc": "सेवाकर्मी आपकी रिक्वेस्ट देखकर काम स्वीकार करता है और उपलब्धता पक्की करता है।" },
      "hin": { "title": "Pro Ne Swikar Kiya", "desc": "Sevak karmi aapki request dekhkar kaam swikar karta hai aur uplabdhta pakki karta hai." }
    },
    "hiw-step-4": {
      "en": { "title": "Estimate Sent", "desc": "The service professional provides a transparent cost estimate based on your selected issue and their experience before arriving at your home — no hidden charges, ever." },
      "hi": { "title": "अनुमान भेजा गया", "desc": "प्रोफेशनल घर आने से पहले ही पारदर्शी लागत का अनुमान देता है — कोई छुपा चार्ज नहीं" },
      "hin": { "title": "Anuman Bheja Gaya", "desc": "Professional ghar aane se pehle hi pardarshi lagat ka anuman deta hai — koi chupa charge nahi." }
    },
    "hiw-step-5": {
      "en": { "title": "Arrival Confirmed", "desc": "You confirm when the serviceman is at your door — our team supports you all the way." },
      "hi": { "title": "पहुंच की पुष्टि", "desc": "जब सेवाकर्मी आपके दरवाज़े पर हो, तो आप पुष्टि करें — हमारी टीम पूरा साथ देती है।" },
      "hin": { "title": "Pahunch Ki Pushti", "desc": "Jab sevak karmi aapke darwaze par ho, toh aap pushti karein — hamari team poora saath deti hai." }
    },
    "hiw-step-6": {
      "en": { "title": "Final Price & Pay", "desc": "Post-inspection, the final price is quoted — pay online or offline at your convenience." },
      "hi": { "title": "अंतिम कीमत और भुगतान", "desc": "निरीक्षण के बाद आपको अंतिम कीमत बताई जाती है — ऑनलाइन या ऑफलाइन, जैसे चाहें भुगतान करें।" },
      "hin": { "title": "Antim Keemat Aur Bhugtan", "desc": "Nirikshan ke baad aapko antim keemat batai jati hai — online ya offline, jaise chahein bhugtan karein." }
    },
    "hiw-step-7": {
      "en": { "title": "Job Done!", "desc": "Awesome! Rate your experience and enjoy a clean, repaired, or upgraded home." },
      "hi": { "title": "काम पूरा!", "desc": "बढ़िया! अपना अनुभव रेट करें और एक साफ, ठीक या अपग्रेड किए हुए घर का आनंद लें।" },
      "hin": { "title": "Kaam Poora!", "desc": "Badhiya! Apna anubhav rate karein aur ek saaf, theek ya upgrade kiye hue ghar ka anand lein." }
    }
  }
}

js_code = f"""
const langData = {json.dumps(lang_data)};

function updateContent(lang) {{
  // Update Services
  for (const [id, data] of Object.entries(langData.services)) {{
    const el = document.getElementById(id);
    if (el) {{
      const title = el.querySelector('.card-title');
      const desc = el.querySelector('.card-desc');
      const tags = el.querySelectorAll('.card-tags .tag');
      
      if (title) title.innerText = data[lang].title;
      if (desc) desc.innerText = data[lang].desc;
      if (tags && tags.length > 0) {{
        tags[0].innerText = data[lang].tags[0];
        if (tags[1] && data[lang].tags[1]) {{
          tags[1].innerText = data[lang].tags[1];
        }}
      }}
    }}
  }}

  // Update How it Works
  for (const [id, data] of Object.entries(langData.hiw)) {{
    const el = document.getElementById(id);
    if (el) {{
      const title = el.querySelector('.hiw-step-title');
      const desc = el.querySelector('.hiw-step-desc');
      
      if (title) title.innerText = data[lang].title;
      if (desc) desc.innerText = data[lang].desc;
    }}
  }}
}}

document.addEventListener('DOMContentLoaded', () => {{
  const modalHTML = `
    <div id="lang-modal-overlay" class="lang-modal-overlay">
      <div class="lang-modal-card">
        <h3>Choose Language / भाषा चुनें</h3>
        <p>Select your preferred language for the best experience.</p>
        <div class="lang-buttons">
          <button class="lang-btn" data-lang="hi">हिंदी (Hindi)</button>
          <button class="lang-btn" data-lang="hin">Hinglish</button>
          <button class="lang-btn" data-lang="en">English</button>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const modalOverlay = document.getElementById('lang-modal-overlay');
  const buttons = document.querySelectorAll('.lang-btn');

  // Check initial state
  const savedLang = localStorage.getItem('preferredLang');
  if (savedLang) {{
    updateContent(savedLang);
  }}

  // Event Listeners for buttons
  buttons.forEach(btn => {{
    btn.addEventListener('click', () => {{
      const selectedLang = btn.getAttribute('data-lang');
      localStorage.setItem('preferredLang', selectedLang);
      updateContent(selectedLang);
      modalOverlay.classList.remove('active');
    }});
  }});

  // Intersection Observer for scroll trigger
  const observer = new IntersectionObserver((entries) => {{
    entries.forEach(entry => {{
      if (entry.isIntersecting && !localStorage.getItem('preferredLang')) {{
        modalOverlay.classList.add('active');
      }}
    }});
  }}, {{ threshold: 0.1 }});

  const servicesSection = document.getElementById('services');
  if (servicesSection) {{
    observer.observe(servicesSection);
  }}
}});
"""

css_code = """
/* Language Modal Styles */
.lang-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.lang-modal-overlay.active {
  opacity: 1;
  visibility: visible;
}

.lang-modal-card {
  background: rgba(255, 255, 255, 0.9);
  padding: 32px;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 400px;
  width: 90%;
  transform: translateY(20px);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.lang-modal-overlay.active .lang-modal-card {
  transform: translateY(0);
}

.lang-modal-card h3 {
  font-size: 1.5rem;
  color: #1f2937;
  margin-bottom: 8px;
  font-family: 'Inter', sans-serif;
  font-weight: 700;
}

.lang-modal-card p {
  color: #6b7280;
  margin-bottom: 24px;
  font-size: 0.95rem;
}

.lang-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.lang-btn {
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
  border: none;
  padding: 14px 20px;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  font-family: inherit;
}

.lang-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(234, 88, 12, 0.3);
}

.lang-btn:active {
  transform: translateY(0);
}
"""

with open('styles.css', 'a', encoding='utf-8') as f:
    f.write(css_code)

with open('app.js', 'a', encoding='utf-8') as f:
    f.write(js_code)

print("Injected successfully.")
