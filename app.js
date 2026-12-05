/* Fasal Doctor - app logic (vanilla JS, no dependencies) */
(function () {
  "use strict";

  var GEMINI_MODELS = ["gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.8-flash", "gemini-2.5-flash-lite"];
  /* Paste your deployed proxy URL here (e.g. "https://fasal-doctor-api.vercel.app/api/analyze").
     Leave "" to require each user's own Gemini key (Settings tab). */
  var PROXY_URL = "https://faster-doctor.vercel.app/api/analyze";
  var LS_KEY = "fasaldoctor.apikey";
  var LS_HISTORY = "fasaldoctor.history";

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

  analyzeBtn.addEventListener("click", function () {
    if (!currentPhoto) return;
    var key = localStorage.getItem(LS_KEY);
    if (!key && !PROXY_URL) {
      analyzeNote.innerHTML = "No AI key saved yet. Add your free key in the <b>Settings</b> tab, or use the offline <b>Guide</b> tab.";
      return;
    }
    if (!navigator.onLine) {
      analyzeNote.textContent = "You are offline. The Guide tab works without internet - or come back when you have signal.";
      return;
    }
    analyzeBtn.disabled = true;
    analyzeNote.textContent = "Analyzing… usually takes 5-10 seconds.";

    var userText = PROMPT + (cropHint.value ? "\nThe farmer says this crop is: " + cropHint.value + "." : "");
    var body = {
      contents: [{
        parts: [
          { text: userText },
          { inline_data: { mime_type: currentPhoto.mime, data: currentPhoto.base64 } }
        ]
      }],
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
          analyzeNote.textContent = "Problem: " + err.message +
            " (Check your connection or the key in Settings, or use the offline Guide tab.)";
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
    if (!arr || !arr.length) return "<p class='note'>Nothing specific.</p>";
    return "<ul>" + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  function renderResult(r, thumb) {
    var type = (r.issue_type || "disease").toLowerCase();
    var typeLabel = { pest: "Pest", disease: "Disease", nutrient: "Nutrient", healthy: "Healthy" }[type] || "Disease";
    resultCard.innerHTML =
      '<div class="res-head">' +
      (thumb ? '<img class="res-thumb" src="' + thumb + '" alt="crop photo">' : "") +
      "<div>" +
      '<span class="badge ' + esc(type) + '">' + typeLabel + "</span> " +
      '<span class="severity">Severity: ' + esc(r.severity || "?") +
      " · Confidence: " + esc(r.confidence_pct != null ? r.confidence_pct + "%" : "?") + "</span>" +
      "<h3>" + esc(r.issue_name || "Unknown issue") + "</h3>" +
      '<p class="note">Crop: ' + esc(r.crop || "unknown") + "</p>" +
      "</div>" +
      "</div>" +
      "<h4>What I see</h4>" + list(r.symptoms_seen) +
      "<h4>Low-cost / organic treatment</h4>" + list(r.organic_treatment) +
      "<h4>Chemical treatment (use carefully)</h4>" + list(r.chemical_treatment) +
      "<h4>Stop it next season</h4>" + list(r.prevention) +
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
    btn.textContent = "🔊 Read the diagnosis aloud";
    btn.addEventListener("click", function () {
      if (speaking) {
        window.speechSynthesis.cancel();
        speaking = false;
        btn.textContent = "🔊 Read the diagnosis aloud";
        return;
      }
      var parts = [];
      parts.push("Diagnosis for " + (r.crop || "your crop") + ". " + (r.issue_name || "Unknown issue") + ". Severity: " + (r.severity || "unknown") + ".");
      if (r.organic_treatment && r.organic_treatment.length)
        parts.push("Low cost treatment. " + r.organic_treatment.join(". ") + ".");
      if (r.chemical_treatment && r.chemical_treatment.length)
        parts.push("Chemical treatment. " + r.chemical_treatment.join(". ") + ".");
      if (r.prevention && r.prevention.length)
        parts.push("To prevent this next season. " + r.prevention.join(". ") + ".");
      if (r.urgency_note) parts.push("Important. " + r.urgency_note);
      var u = new SpeechSynthesisUtterance(parts.join(" "));
      u.lang = "en-IN";
      u.rate = 0.95;
      u.onend = u.onerror = function () { speaking = false; btn.textContent = "🔊 Read the diagnosis aloud"; };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      speaking = true;
      btn.textContent = "⏹ Stop reading";
    });
    resultCard.appendChild(btn);
  }

  /* ---------- Spray tank calculator (offline) ---------- */
  document.getElementById("calcBtn").addEventListener("click", function () {
    var tank = parseFloat(document.getElementById("tankSize").value);
    var dose = parseFloat(document.getElementById("dosePerLitre").value);
    var out = document.getElementById("calcResult");
    if (!tank || tank <= 0) { out.textContent = "Enter your tank size in litres."; return; }
    if (isNaN(dose) || dose < 0) { out.textContent = "Enter the dose per litre from the treatment above."; return; }
    var total = Math.round(tank * dose * 100) / 100;
    out.innerHTML = "For a " + esc(tank) + "-litre tank at " + esc(dose) + " per litre: mix <b>" + esc(total) + " ml/g</b> in total." +
      '<span class="safety">Fill half the tank with water, add the medicine, stir, then fill the rest. Spray in the morning or evening, never in strong sun or just before rain. Wear gloves and cover your nose and mouth.</span>';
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
      try { localStorage.setItem(LS_HISTORY, JSON.stringify(items.slice(0, 10))); } catch (e2) { }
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
  cropChips.innerHTML = crops.map(function (c) {
    return '<button class="chip' + (c === "All" ? " active" : "") + '" data-crop="' + esc(c) + '">' + esc(c.split(" (")[0]) + "</button>";
  }).join("");
  cropChips.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeCrop = chip.dataset.crop;
      cropChips.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("active", c === chip); });
      renderGuide();
    });
  });
  guideSearch.addEventListener("input", renderGuide);

  function renderGuide() {
    var q = guideSearch.value.trim().toLowerCase();
    var items = DISEASE_GUIDE.filter(function (d) {
      if (activeCrop !== "All" && d.crop !== activeCrop) return false;
      if (!q) return true;
      var hay = (d.crop + " " + d.name + " " + d.type + " " + d.symptoms.join(" ")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    guideList.innerHTML = items.length ? items.map(function (d) {
      return '<div class="guide-item">' +
        "<h3>" + esc(d.name) + ' <span class="badge ' + esc(d.type) + '">' + esc(d.type) + "</span></h3>" +
        '<div class="meta">' + esc(d.crop) + "</div>" +
        "<details><summary>Symptoms &amp; treatment</summary>" +
        "<h4>Symptoms</h4>" + list(d.symptoms) +
        "<h4>Low-cost / organic</h4>" + list(d.organic) +
        "<h4>Chemical</h4>" + list(d.chemical) +
        "<h4>Prevention</h4>" + list(d.prevention) +
        "</details></div>";
    }).join("") : '<div class="card"><p>No matches. Try a simpler word like "yellow" or "spots".</p></div>';
  }
  renderGuide();

  /* ---------- Settings ---------- */
  var apiKeyInput = document.getElementById("apiKey");
  var keyStatus = document.getElementById("keyStatus");
  var savedKey = localStorage.getItem(LS_KEY);
  if (savedKey) {
    apiKeyInput.value = savedKey;
    keyStatus.textContent = "Key saved on this device ✓";
  }
  document.getElementById("saveKeyBtn").addEventListener("click", function () {
    var k = apiKeyInput.value.trim();
    if (!k) { keyStatus.textContent = "Paste the key first."; return; }
    localStorage.setItem(LS_KEY, k);
    keyStatus.textContent = "Key saved on this device ✓";
  });

  /* ---------- Service worker (offline) ---------- */
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function () { /* offline support is best-effort */ });
  }
})();
