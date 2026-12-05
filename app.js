/* Fasal Doctor - app logic (vanilla JS, no dependencies) */
(function () {
  "use strict";

  var GEMINI_MODELS = ["gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.8-flash", "gemini-2.5-flash-lite"];
  /* Paste your deployed proxy URL here (e.g. "https://fasal-doctor-api.vercel.app/api/analyze").
     Leave "" to require each user's own Gemini key (Settings tab). */
  var PROXY_URL = "https://faster-doctor.vercel.app/api/analyze";
  var LS_KEY = "fasaldoctor.apikey";
  var LS_HISTORY = "fasaldoctor.history";

  /* ---------- Language (Hindi default, English toggle) ---------- */
  var LS_LANG = "fasaldoctor.lang";
  var LANG = localStorage.getItem(LS_LANG) || "hi";
  var HI = {
    tagline: "बिहार के किसानों के लिए AI फसल डॉक्टर",
    tab_diagnose: "📷 जांच", tab_guide: "📖 गाइड", tab_history: "🕘 पुरानी जांच", tab_settings: "⚙️ सेटिंग",
    intro: "<strong>अपनी फसल की फोटो खींचिए।</strong> फसल डॉक्टर कीट और बीमारी पहचानकर आसान हिंदी में बताएगा कि क्या करना है।",
    photo_tap: "फोटो खींचने या गैलरी से चुनने के लिए दबाएं",
    crop_label: "फसल (ज़रूरी नहीं, पर सही नतीजे के लिए बताइए)",
    crop_any: "पता नहीं / AI पहचान ले",
    analyze: "🔍 फसल की जांच करें",
    calc_h: "स्प्रे टंकी कैलकुलेटर",
    calc_p: "टंकी का साइज़ और दवा की मात्रा (प्रति लीटर) डालिए। कितनी दवा मिलानी है, ठीक-ठीक पता चल जाएगा।",
    tank: "टंकी का साइज़ (लीटर)", dose: "प्रति लीटर दवा (मिली या ग्राम)", calc_btn: "हिसाब लगाएं",
    tip_h: "इंटरनेट नहीं है? कोई बात नहीं।",
    tip_btn: "गाइड टैब", tip_p: "में बिहार की आम फसल समस्याओं की जानकारी और इलाज है। यह बिना इंटरनेट के चलता है (गाइड अभी अंग्रेज़ी में है)।",
    search_ph: "खोजें: rice blast, aphid, yellow leaves…",
    hist_empty: "अभी तक कोई जांच नहीं हुई। आपकी जांच इस फोन में सेव रहती है।",
    key_h: "फ्री AI की (फोटो जांच के लिए)",
    key_p: "फसल डॉक्टर Google की Gemini AI इस्तेमाल करता है। की फ्री है और सिर्फ आपके फोन में रहती है। अगर ऐप पर पहले से AI चालू है तो इसकी ज़रूरत नहीं।",
    key_save: "की सेव करें",
    about_h: "ऐप के बारे में",
    n_nokey: "AI की सेव नहीं है। सेटिंग टैब में फ्री की डालिए, या ऑफलाइन गाइड टैब देखिए।",
    n_offline: "आप ऑफलाइन हैं। गाइड टैब बिना इंटरनेट चलता है। नेटवर्क आने पर फिर कोशिश करें।",
    n_wait: "जांच हो रही है… 5-10 सेकंड लगते हैं।",
    n_problem: "दिक्कत: ", n_problem2: " (अपना नेटवर्क या सेटिंग की की जांच करें, या ऑफलाइन गाइड देखें।)",
    sev: "गंभीरता", conf: "भरोसा", crop: "फसल", unknown: "पता नहीं", unk_issue: "अज्ञात समस्या",
    h_see: "क्या दिख रहा है", h_org: "सस्ता / जैविक इलाज", h_chem: "रासायनिक इलाज (सावधानी से इस्तेमाल करें)", h_prev: "अगले सीज़न में कैसे रोकें",
    nothing: "कुछ खास नहीं।",
    speak: "🔊 जांच सुनिए", stop: "⏹ रोकिए",
    s_diag: "जांच, फसल: ", s_sev: "गंभीरता: ", s_org: "सस्ता इलाज। ", s_chem: "रासायनिक इलाज। ", s_prev: "अगले सीज़न में रोकने के लिए। ", s_imp: "ज़रूरी बात। ",
    c_tank: "अपनी टंकी का साइज़ लीटर में डालिए।", c_dose: "ऊपर इलाज में लिखी प्रति लीटर मात्रा डालिए।",
    c_res1: " लीटर की टंकी में प्रति लीटर ", c_res2: " के हिसाब से कुल मिलाइए: ", c_res3: " मिली/ग्राम",
    c_safe: "टंकी में आधा पानी भरिए, दवा डालिए, हिलाइए, फिर बाकी पानी भरिए। सुबह या शाम को छिड़काव कीजिए, तेज़ धूप में या बारिश से पहले नहीं। दस्ताने पहनिए और नाक-मुंह ढकिए।",
    k_saved: "की इस फोन में सेव हो गई ✓", k_paste: "पहले की पेस्ट कीजिए।",
    sevmap: { low: "कम", medium: "मध्यम", high: "ज़्यादा" },
    typemap: { pest: "कीट", disease: "रोग", nutrient: "पोषण की कमी", healthy: "स्वस्थ" }
  };
  var EN = {
    n_nokey: "No AI key saved yet. Add your free key in the Settings tab, or use the offline Guide tab.",
    n_offline: "You are offline. The Guide tab works without internet - or come back when you have signal.",
    n_wait: "Analyzing… usually takes 5-10 seconds.",
    n_problem: "Problem: ", n_problem2: " (Check your connection or the key in Settings, or use the offline Guide tab.)",
    sev: "Severity", conf: "Confidence", crop: "Crop", unknown: "unknown", unk_issue: "Unknown issue",
    h_see: "What I see", h_org: "Low-cost / organic treatment", h_chem: "Chemical treatment (use carefully)", h_prev: "Stop it next season",
    nothing: "Nothing specific.",
    speak: "🔊 Read the diagnosis aloud", stop: "⏹ Stop reading",
    s_diag: "Diagnosis for ", s_sev: "Severity: ", s_org: "Low cost treatment. ", s_chem: "Chemical treatment. ", s_prev: "To prevent this next season. ", s_imp: "Important. ",
    c_tank: "Enter your tank size in litres.", c_dose: "Enter the dose per litre from the treatment above.",
    c_res1: "-litre tank at ", c_res2: " per litre: mix ", c_res3: " ml/g",
    c_safe: "Fill half the tank with water, add the medicine, stir, then fill the rest. Spray in the morning or evening, never in strong sun or just before rain. Wear gloves and cover your nose and mouth.",
    k_saved: "Key saved on this device ✓", k_paste: "Paste the key first.",
    sevmap: { low: "low", medium: "medium", high: "high" },
    typemap: { pest: "Pest", disease: "Disease", nutrient: "Nutrient", healthy: "Healthy" }
  };
  var ORIG = {};
  function t(k) { var d = LANG === "hi" ? HI : EN; return d[k] != null ? d[k] : (EN[k] != null ? EN[k] : k); }
  function applyLang() {
    document.documentElement.lang = LANG === "hi" ? "hi" : "en";
    document.querySelectorAll("[data-i18n],[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n") || el.getAttribute("data-i18n-html");
      var html = el.hasAttribute("data-i18n-html");
      if (!(k in ORIG)) ORIG[k] = html ? el.innerHTML : el.textContent;
      var v = (LANG === "hi" && HI[k] != null) ? HI[k] : ORIG[k];
      if (html) el.innerHTML = v; else el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (!(("ph_" + k) in ORIG)) ORIG["ph_" + k] = el.getAttribute("placeholder");
      el.setAttribute("placeholder", (LANG === "hi" && HI[k]) ? HI[k] : ORIG["ph_" + k]);
    });
    var lb = document.getElementById("langBtn");
    if (lb) lb.textContent = LANG === "hi" ? "English" : "हिन्दी";
    if (typeof buildChips === "function" && cropChips) { buildChips(); renderGuide(); }
  }


  /* ---------- Tabs ---------- */
  var tabs = document.querySelectorAll(".tab");
  function showTab(name) {
    tabs.forEach(function (t) { t.classList.toggle("active", t.dataset.tab === name); });
    document.querySelectorAll(".tab-panel").forEach(function (p) {
      p.classList.toggle("active", p.id === "tab-" + name);
    });
  }
  tabs.forEach(function (t) { t.addEventListener("click", function () { showTab(t.dataset.tab); }); });
  document.getElementById("goGuideFromTip").addEventListener("click", function () { showTab("guide"); });

  /* ---------- Online/offline badge ---------- */
  var netBadge = document.getElementById("netStatus");
  function updateNet() {
    var on = navigator.onLine;
    netBadge.textContent = on ? "Online" : "Offline";
    netBadge.classList.toggle("offline", !on);
  }
  window.addEventListener("online", updateNet);
  window.addEventListener("offline", updateNet);
  updateNet();

  /* ---------- Photo handling ---------- */
  var photoInput = document.getElementById("photoInput");
  var photoPreview = document.getElementById("photoPreview");
  var photoPlaceholder = document.getElementById("photoPlaceholder");
  var analyzeBtn = document.getElementById("analyzeBtn");
  var analyzeNote = document.getElementById("analyzeNote");
  var cropHint = document.getElementById("cropHint");
  var currentPhoto = null; // {dataUrl, base64, mime}

  photoInput.addEventListener("change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    downscaleImage(file, 768, 0.72, function (result) {
      currentPhoto = result;
      photoPreview.src = result.dataUrl;
      photoPreview.hidden = false;
      photoPlaceholder.style.display = "none";
      analyzeBtn.disabled = false;
      analyzeNote.textContent = "";
    });
  });

  function downscaleImage(file, maxDim, quality, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        var w = Math.round(img.width * scale);
        var h = Math.round(img.height * scale);
        var canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        var dataUrl = canvas.toDataURL("image/jpeg", quality);
        cb({ dataUrl: dataUrl, base64: dataUrl.split(",")[1], mime: "image/jpeg" });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  /* ---------- Gemini analysis ---------- */
  var PROMPT = [
    "You are an expert plant pathologist helping small farmers in Bihar, India.",
    "Analyze this crop photo for pests, diseases, and nutrient problems.",
    "Respond with ONLY a JSON object, no markdown, exactly these keys:",
    '{"crop": string, "issue_name": string, "issue_type": "pest"|"disease"|"nutrient"|"healthy",',
    ' "confidence_pct": number, "severity": "low"|"medium"|"high",',
    ' "symptoms_seen": string[], "organic_treatment": string[],',
    ' "chemical_treatment": string[], "prevention": string[], "urgency_note": string}',
    "Rules: treatments must use products actually sold in rural Indian markets, with doses per litre of water.",
    "Use simple words a farmer can understand. If the plant looks healthy, say so and give prevention tips.",
    "If the photo is not a plant or is too unclear, set issue_name to 'Unclear photo' and explain in urgency_note."
  ].join(" ");
  function promptFor() {
    return PROMPT + (LANG === "hi"
      ? " IMPORTANT: Write ALL text values (crop, issue_name, symptoms_seen, organic_treatment, chemical_treatment, prevention, urgency_note) in very simple Hindi in Devanagari script that an uneducated farmer in Bihar understands. Keep medicine and product names and doses (like ml, g, litre) in common form. Keep the JSON keys and the values of issue_type and severity in English."
      : "");
  }

  analyzeBtn.addEventListener("click", function () {
    if (!currentPhoto) return;
    var key = localStorage.getItem(LS_KEY);
    if (!key && !PROXY_URL) {
      analyzeNote.textContent = t("n_nokey");
      return;
    }
    if (!navigator.onLine) {
      analyzeNote.textContent = t("n_offline");
      return;
    }
    analyzeBtn.disabled = true;
    analyzeNote.textContent = t("n_wait");

    var userText = promptFor() + (cropHint.value ? "\nThe farmer says this crop is: " + cropHint.value + "." : "");
    var body = {
      contents: [{ parts: [
        { text: userText },
        { inline_data: { mime_type: currentPhoto.mime, data: currentPhoto.base64 } }
      ]}],
      generationConfig: { responseMimeType: "application/json" }
    };

    analyzeModels(0);

    function analyzeModels(idx) {
    var useProxy = !key && PROXY_URL;
    var reqUrl = useProxy ? PROXY_URL :
      "https://generativelanguage.googleapis.com/v1beta/models/" + GEMINI_MODELS[idx] +
      ":generateContent?key=" + encodeURIComponent(key);
    var reqBody = useProxy ? { prompt: userText, mime: currentPhoto.mime, data: currentPhoto.base64 } : body;
    fetch(reqUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reqBody)
    })
    .then(function (res) {
      if (!res.ok) {
        return res.json().catch(function () { return {}; }).then(function (err) {
          var msg = (err && err.error && err.error.message) || ("Request failed (" + res.status + ")");
          throw new Error(msg);
        });
      }
      return res.json();
    })
    .then(function (data) {
      var text = data.candidates && data.candidates[0] &&
                 data.candidates[0].content && data.candidates[0].content.parts &&
                 data.candidates[0].content.parts[0] &&
                 data.candidates[0].content.parts[0].text;
      if (!text) throw new Error("AI returned an empty answer. Try a clearer photo.");
      var result;
      try { result = JSON.parse(text); }
      catch (e) {
        var m = text.match(/\{[\s\S]*\}/);
        if (!m) throw new Error("Could not read the AI answer. Try again.");
        result = JSON.parse(m[0]);
      }
      renderResult(result, currentPhoto.dataUrl);
      saveHistory(result, currentPhoto.dataUrl);
      analyzeNote.textContent = "";
    })
    .catch(function (err) {
      if (/not found|NOT_FOUND|not supported|no longer available|deprecated|not available|does not exist|invalid model|Invalid model/i.test(err.message) && idx + 1 < GEMINI_MODELS.length) {
        analyzeModels(idx + 1);
        return;
      }
      analyzeNote.textContent = t("n_problem") + err.message + t("n_problem2");
    })
    .finally(function () {
      analyzeBtn.disabled = false;
    });
    }
  });

  /* ---------- Result rendering ---------- */
  var resultCard = document.getElementById("resultCard");
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function list(arr) {
    if (!arr || !arr.length) return "<p class='note'>" + t("nothing") + "</p>";
    return "<ul>" + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  function renderResult(r, thumb) {
    var type = (r.issue_type || "disease").toLowerCase();
    var typeLabel = (LANG === "hi" ? HI : EN).typemap[type] || type;
    resultCard.innerHTML =
      '<div class="res-head">' +
        (thumb ? '<img class="res-thumb" src="' + thumb + '" alt="crop photo">' : "") +
        "<div>" +
          '<span class="badge ' + esc(type) + '">' + typeLabel + "</span> " +
          '<span class="severity">' + t("sev") + ": " + esc(((LANG === "hi" ? HI : EN).sevmap[String(r.severity || "").toLowerCase()]) || r.severity || "?") +
            " · " + t("conf") + ": " + esc(r.confidence_pct != null ? r.confidence_pct + "%" : "?") + "</span>" +
          "<h3>" + esc(r.issue_name || t("unk_issue")) + "</h3>" +
          '<p class="note">' + t("crop") + ": " + esc(r.crop || t("unknown")) + "</p>" +
        "</div>" +
      "</div>" +
      "<h4>" + t("h_see") + "</h4>" + list(r.symptoms_seen) +
      "<h4>" + t("h_org") + "</h4>" + list(r.organic_treatment) +
      "<h4>" + t("h_chem") + "</h4>" + list(r.chemical_treatment) +
      "<h4>" + t("h_prev") + "</h4>" + list(r.prevention) +
      (r.urgency_note ? '<div class="urgency">⚠️ ' + esc(r.urgency_note) + "</div>" : "");
    resultCard.hidden = false;
    addSpeakButton(r);
    resultCard.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- Read-aloud (device text-to-speech, works offline) ---------- */
  var speaking = false;
  function addSpeakButton(r) {
    if (!("speechSynthesis" in window)) return;
    var old = document.getElementById("speakBtn");
    if (old) old.remove();
    var btn = document.createElement("button");
    btn.className = "btn";
    btn.id = "speakBtn";
    btn.style.marginTop = "10px";
    btn.textContent = t("speak");
    btn.addEventListener("click", function () {
      if (speaking) {
        window.speechSynthesis.cancel();
        speaking = false;
        btn.textContent = t("speak");
        return;
      }
      var parts = [];
      parts.push(t("s_diag") + (r.crop || t("unknown")) + ". " + (r.issue_name || t("unk_issue")) + ". " + t("s_sev") + (((LANG === "hi" ? HI : EN).sevmap[String(r.severity || "").toLowerCase()]) || r.severity || t("unknown")) + ".");
      if (r.organic_treatment && r.organic_treatment.length)
        parts.push(t("s_org") + r.organic_treatment.join(". ") + ".");
      if (r.chemical_treatment && r.chemical_treatment.length)
        parts.push(t("s_chem") + r.chemical_treatment.join(". ") + ".");
      if (r.prevention && r.prevention.length)
        parts.push(t("s_prev") + r.prevention.join(". ") + ".");
      if (r.urgency_note) parts.push(t("s_imp") + r.urgency_note);
      var u = new SpeechSynthesisUtterance(parts.join(" "));
      u.lang = LANG === "hi" ? "hi-IN" : "en-IN";
      try {
        var vs = window.speechSynthesis.getVoices();
        var pick = vs.filter(function (v) { return v.lang && v.lang.toLowerCase().replace("_", "-").indexOf(LANG === "hi" ? "hi" : "en-in") === 0; })[0];
        if (pick) u.voice = pick;
      } catch (e) {}
      u.rate = 0.95;
      u.onend = u.onerror = function () { speaking = false; btn.textContent = t("speak"); };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      speaking = true;
      btn.textContent = t("stop");
    });
    resultCard.appendChild(btn);
  }

  /* ---------- Spray tank calculator (offline) ---------- */
  document.getElementById("calcBtn").addEventListener("click", function () {
    var tank = parseFloat(document.getElementById("tankSize").value);
    var dose = parseFloat(document.getElementById("dosePerLitre").value);
    var out = document.getElementById("calcResult");
    if (!tank || tank <= 0) { out.textContent = t("c_tank"); return; }
    if (isNaN(dose) || dose < 0) { out.textContent = t("c_dose"); return; }
    var total = Math.round(tank * dose * 100) / 100;
    out.innerHTML = (LANG === "hi" ? esc(tank) + t("c_res1") + esc(dose) + t("c_res2") + "<b>" + esc(total) + t("c_res3") + "</b>" : "For a " + esc(tank) + t("c_res1") + esc(dose) + t("c_res2") + "<b>" + esc(total) + t("c_res3") + "</b> in total.") +
      '<span class="safety">' + t("c_safe") + "</span>";
  });

  /* ---------- History ---------- */
  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(LS_HISTORY)) || []; }
    catch (e) { return []; }
  }
  function saveHistory(r, thumb) {
    var items = loadHistory();
    items.unshift({
      date: new Date().toISOString(),
      issue: r.issue_name || "Unknown",
      crop: r.crop || "",
      type: r.issue_type || "",
      thumb: thumb || null,
      result: r
    });
    // keep the 20 most recent; drop thumbnails if storage is tight
    while (items.length > 20) items.pop();
    try { localStorage.setItem(LS_HISTORY, JSON.stringify(items)); }
    catch (e) {
      items.forEach(function (it) { it.thumb = null; });
      try { localStorage.setItem(LS_HISTORY, JSON.stringify(items.slice(0, 10))); } catch (e2) {}
    }
    renderHistory();
  }
  function renderHistory() {
    var listEl = document.getElementById("historyList");
    var emptyEl = document.getElementById("historyEmpty");
    var items = loadHistory();
    emptyEl.style.display = items.length ? "none" : "block";
    listEl.innerHTML = items.map(function (it, i) {
      var d = new Date(it.date);
      return '<div class="history-item" data-i="' + i + '">' +
        (it.thumb ? '<img src="' + it.thumb + '" alt="">' : '<img alt="" style="background:#e0e0e0">') +
        '<div><div class="h-title">' + esc(it.issue) + '</div>' +
        '<div class="h-date">' + esc(it.crop) + " · " + d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) +
        " " + d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) + "</div></div></div>";
    }).join("");
    listEl.querySelectorAll(".history-item").forEach(function (el) {
      el.addEventListener("click", function () {
        var it = items[Number(el.dataset.i)];
        if (it && it.result) {
          showTab("diagnose");
          renderResult(it.result, it.thumb);
        }
      });
    });
  }
  renderHistory();

  /* ---------- Guide ---------- */
  var guideList = document.getElementById("guideList");
  var guideSearch = document.getElementById("guideSearch");
  var cropChips = document.getElementById("cropChips");
  var activeCrop = "All";

  var crops = ["All"].concat(DISEASE_GUIDE.map(function (d) { return d.crop; })
    .filter(function (c, i, a) { return a.indexOf(c) === i; }));
  function cropLabel(c) { return (LANG === "hi" && typeof CROP_HI !== "undefined" && CROP_HI[c]) ? CROP_HI[c] : c.split(" (")[0]; }
  function buildChips() {
    cropChips.innerHTML = crops.map(function (c) {
      return '<button class="chip' + (c === activeCrop ? " active" : "") + '" data-crop="' + esc(c) + '">' + esc(cropLabel(c)) + "</button>";
    }).join("");
    cropChips.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        activeCrop = chip.dataset.crop;
        cropChips.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("active", c === chip); });
        renderGuide();
      });
    });
  }
  buildChips();
  guideSearch.addEventListener("input", renderGuide);
  var GH = { sym_tr: ["Symptoms & treatment", "लक्षण और इलाज"], sym: ["Symptoms", "लक्षण"], org: ["Low-cost / organic", "सस्ता / जैविक"], chem: ["Chemical", "रासायनिक"], prev: ["Prevention", "बचाव"],
    nomatch: ['No matches. Try a simpler word like "yellow" or "spots".', "कुछ नहीं मिला। आसान शब्द लिखकर देखिए, जैसे yellow, spots, धान, आलू।"] };
  function gh(k) { return GH[k][LANG === "hi" ? 1 : 0]; }
  function loc(d) {
    var h = (LANG === "hi" && typeof DISEASE_HI !== "undefined") ? DISEASE_HI[DISEASE_GUIDE.indexOf(d)] : null;
    return h ? { name: h.name, crop: h.crop, symptoms: h.symptoms, organic: h.organic, chemical: h.chemical, prevention: h.prevention, type: d.type }
             : d;
  }

  function renderGuide() {
    var q = guideSearch.value.trim().toLowerCase();
    var items = DISEASE_GUIDE.filter(function (d) {
      if (activeCrop !== "All" && d.crop !== activeCrop) return false;
      if (!q) return true;
      var L = loc(d);
      var hay = (d.crop + " " + d.name + " " + d.type + " " + d.symptoms.join(" ") + " " + L.crop + " " + L.name + " " + L.symptoms.join(" ")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    guideList.innerHTML = items.length ? items.map(function (d0) {
      var d = loc(d0);
      return '<div class="guide-item">' +
        "<h3>" + esc(d.name) + ' <span class="badge ' + esc(d.type) + '">' + esc((LANG === "hi" ? HI : EN).typemap[d.type] || d.type) + "</span></h3>" +
        '<div class="meta">' + esc(d.crop) + "</div>" +
        "<details><summary>" + gh("sym_tr") + "</summary>" +
        "<h4>" + gh("sym") + "</h4>" + list(d.symptoms) +
        "<h4>" + gh("org") + "</h4>" + list(d.organic) +
        "<h4>" + gh("chem") + "</h4>" + list(d.chemical) +
        "<h4>" + gh("prev") + "</h4>" + list(d.prevention) +
        "</details></div>";
    }).join("") : '<div class="card"><p>' + gh("nomatch") + "</p></div>";
  }
  renderGuide();

  /* ---------- Settings ---------- */
  var apiKeyInput = document.getElementById("apiKey");
  var keyStatus = document.getElementById("keyStatus");
  var savedKey = localStorage.getItem(LS_KEY);
  if (savedKey) {
    apiKeyInput.value = savedKey;
    keyStatus.textContent = t("k_saved");
  }
  document.getElementById("saveKeyBtn").addEventListener("click", function () {
    var k = apiKeyInput.value.trim();
    if (!k) { keyStatus.textContent = t("k_paste"); return; }
    localStorage.setItem(LS_KEY, k);
    keyStatus.textContent = t("k_saved");
  });

  /* ---------- Service worker (offline) ---------- */
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function () { /* offline support is best-effort */ });
  }
  document.getElementById("langBtn").addEventListener("click", function () {
    LANG = LANG === "hi" ? "en" : "hi";
    localStorage.setItem(LS_LANG, LANG);
    applyLang();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  });
  document.getElementById("goGuideFromTip").addEventListener("click", function () { showTab("guide"); });
  applyLang();
})();
