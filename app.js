const LOCATIONS = {
  delhi: { en: "New Delhi", hi: "नई दिल्ली", lat: 28.6139, lon: 77.2090 },
  noida: { en: "Noida", hi: "नोएडा", lat: 28.5355, lon: 77.3910 },
  gurugram: { en: "Gurugram", hi: "गुरुग्राम", lat: 28.4595, lon: 77.0266 },
  ghaziabad: { en: "Ghaziabad", hi: "गाज़ियाबाद", lat: 28.6692, lon: 77.4538 },
  faridabad: { en: "Faridabad", hi: "फरीदाबाद", lat: 28.4089, lon: 77.3178 },
};

const TEXT = {
  en: {
    oldPrototype: "Original prototype", eyebrow: "DELHI-NCR · OUTDOOR WORK", title: "Plan your work around heat and air stress.",
    lede: "See an hourly forecast, understand the score, and plan a safer work window for your job.",
    liveModel: "Live forecast · Python scoring · No sign-in", stepOne: "STEP 1 · SET YOUR WORKDAY", plannerTitle: "Choose your area and work type",
    language: "Language", location: "Area", job: "Type of work", alert: "Official IMD heat alert", alertHint: "Enter an alert only when confirmed for this area and date.",
    dataMode: "Forecast mode", sampleDay: "Sample day", latitude: "Latitude", longitude: "Longitude", coordinateHint: "Use decimal latitude and longitude for your area.",
    sourceNote: "Forecasts are area-level model estimates. The advisor does not store your choices.", refresh: "Get today’s outlook", stepTwo: "STEP 2 · YOUR OUTLOOK", outlookFor: "Outlook for",
    peakRisk: "HIGHEST FORECAST STRESS", low: "Low", moderate: "Moderate", high: "High", severe: "Severe", heatIndex: "Peak heat index", airQuality: "Peak PM2.5",
    bestWindow: "Lowest-score window", windowHint: "Use as a planning aid", stepThree: "STEP 3 · PLAN BY HOUR", hourlyTitle: "Today, hour by hour",
    lowestHours: "Lowest-score hours", highestHours: "Highest-score hours to prioritize for rest", practicalGuidance: "PRACTICAL GUIDANCE", adviceTitle: "Plan with care",
    scoreExplain: "How the score is calculated", scoreIntro: "The website runs the project’s Python scoring module in your browser. It uses the same rules as the Python command-line demo.",
    ruleHeat: "Heat level: calculate heat index from temperature and humidity, then classify as 0–3 using project cutoffs: below 32°C, 32–<39°C, 39–<51°C, or at least 51°C.",
    ruleAir: "Air level: classify PM2.5 as 0–3 using project bands: at most 60, 61–90, 91–120, or over 120 µg/m³.",
    ruleCombine: "Start with the higher level. Add one, capped at 3, if both heat and air levels are at least 2.",
    ruleJob: "Add one, capped at 3, for delivery riders, construction workers and sanitation workers when the base score is at least 1.",
    ruleAlert: "An entered orange IMD alert raises the heat level to at least 2; red sets it to 3. Alerts are not fetched automatically.",
    scoreCaution: "Project heuristic for education and planning only. Hourly model PM2.5 compared with daily CPCB bands is an approximation; this is not a medical or official combined-risk standard.",
    dataTitle: "Forecast data", dataText: "Open-Meteo weather and CAMS global air-quality forecast, at area-level grid resolution.", safetyTitle: "Safety first",
    safetyText: "General guidance, not medical advice. Follow local authorities and workplace safety procedures.", privacyTitle: "Privacy",
    privacyText: "Your job selection stays in this browser. Area coordinates go to the forecast service only to request weather and air data.",
    footerDisclaimer: "General safety information only · Not medical advice", engineStarting: "Starting Python scoring engine…", engineReady: "Python scoring engine ready",
    engineError: "Python scoring engine unavailable", loading: "Fetching forecast and calculating today’s outlook…", loadingSample: "Loading the sample day and calculating the score…",
    loadError: "The live forecast could not be loaded. Check your connection, or switch to Sample day for an offline demo.",
    sampleError: "The sample scenario could not be loaded. Please refresh the page and try again.",
    dataSourceLive: "Open-Meteo forecast · CAMS global air quality · model estimates", dataSourceSample: "SIMULATED sample day · not a measurement or forecast",
    noWindow: "No lower-score window found", noRest: "No hours flagged", notAvailable: "Not available", calculated: "Calculated with the Python scoring module",
    peakAt: "Highest combined score expected at", advicePeak: "Suggested precautions for the highest-score hour", workWords: "work", restWords: "rest",
    invalidCoordinates: "Enter valid latitude and longitude for your area.", noHours: "No complete forecast hours are available between 06:00 and 22:00.",
    heatLevelLabel: "Heat level", airLevelLabel: "Air level", labels: ["Low", "Moderate", "High", "Severe"], locations: { custom: "Enter coordinates" },
    jobs: ["Delivery rider", "Construction worker", "Street vendor", "Auto / cab driver", "Security guard", "Sanitation worker"],
    alerts: ["No alert entered", "Yellow", "Orange", "Red"], modes: ["Live Open-Meteo forecast", "Sample day (simulated)"],
    samples: ["Summer heatwave", "Winter smog", "Humid pre-monsoon", "Mild day"],
  },
  hi: {
    oldPrototype: "मूल प्रोटोटाइप", eyebrow: "दिल्ली-NCR · बाहरी काम", title: "गर्मी और खराब हवा के अनुसार काम की योजना बनाएँ।",
    lede: "हर घंटे का अनुमान देखें, स्कोर समझें और अपने काम के लिए बेहतर समय चुनें।",
    liveModel: "लाइव पूर्वानुमान · Python स्कोरिंग · साइन-इन नहीं", stepOne: "चरण 1 · काम का दिन तय करें", plannerTitle: "अपना क्षेत्र और काम चुनें",
    language: "भाषा", location: "क्षेत्र", job: "काम का प्रकार", alert: "IMD का आधिकारिक हीट अलर्ट", alertHint: "अलर्ट तभी चुनें जब इस क्षेत्र और तारीख के लिए पुष्टि हो।",
    dataMode: "पूर्वानुमान का तरीका", sampleDay: "उदाहरण वाला दिन", latitude: "अक्षांश", longitude: "देशांतर", coordinateHint: "अपने क्षेत्र का दशमलव अक्षांश और देशांतर भरें।",
    sourceNote: "पूर्वानुमान क्षेत्र-स्तरीय मॉडल अनुमान हैं। आपकी पसंद सहेजी नहीं जाती।", refresh: "आज का अनुमान देखें", stepTwo: "चरण 2 · आपका अनुमान", outlookFor: "क्षेत्र",
    peakRisk: "अनुमानित सबसे अधिक तनाव", low: "कम", moderate: "मध्यम", high: "ज़्यादा", severe: "बहुत ज़्यादा", heatIndex: "सबसे अधिक हीट इंडेक्स", airQuality: "सबसे अधिक PM2.5",
    bestWindow: "सबसे कम स्कोर का समय", windowHint: "योजना बनाने में मदद", stepThree: "चरण 3 · घंटे के अनुसार योजना", hourlyTitle: "आज, घंटे के अनुसार",
    lowestHours: "सबसे कम स्कोर वाले घंटे", highestHours: "आराम के लिए प्राथमिकता वाले सबसे अधिक स्कोर के घंटे", practicalGuidance: "व्यावहारिक सुझाव", adviceTitle: "सावधानी से योजना बनाएँ",
    scoreExplain: "स्कोर कैसे निकाला जाता है", scoreIntro: "यह वेबसाइट आपके ब्राउज़र में परियोजना का Python स्कोरिंग मॉड्यूल चलाती है। नियम Python कमांड-लाइन डेमो जैसे ही हैं।",
    ruleHeat: "गर्मी का स्तर: तापमान और नमी से हीट इंडेक्स निकालें, फिर परियोजना की सीमाओं से 0–3 स्तर तय करें: 32°C से कम, 32–39°C से कम, 39–51°C से कम, या 51°C और अधिक।",
    ruleAir: "हवा का स्तर: PM2.5 को परियोजना की सीमाओं से 0–3 में रखें: 60 तक, 61–90, 91–120, या 120 µg/m³ से अधिक।",
    ruleCombine: "पहले गर्मी और हवा में से बड़ा स्तर लें। दोनों स्तर 2 या अधिक हों तो 1 जोड़ें, अधिकतम 3 तक।",
    ruleJob: "डिलीवरी राइडर, निर्माण और सफाई के काम में मूल स्कोर 1 या अधिक हो तो 1 जोड़ें, अधिकतम 3 तक।",
    ruleAlert: "दर्ज किया गया नारंगी IMD अलर्ट गर्मी का स्तर कम से कम 2 करता है; लाल इसे 3 करता है। अलर्ट अपने आप नहीं आते।",
    scoreCaution: "यह परियोजना का शैक्षिक और योजना संबंधी अनुमान है। प्रति-घंटे PM2.5 की तुलना दैनिक CPCB सीमाओं से अनुमानित है; यह चिकित्सा या आधिकारिक संयुक्त-जोखिम मानक नहीं है।",
    dataTitle: "पूर्वानुमान डेटा", dataText: "Open-Meteo मौसम और CAMS वैश्विक वायु-गुणवत्ता पूर्वानुमान, क्षेत्र-स्तरीय ग्रिड पर।", safetyTitle: "सुरक्षा पहले",
    safetyText: "सामान्य मार्गदर्शन, चिकित्सा सलाह नहीं। स्थानीय प्रशासन और कार्यस्थल सुरक्षा निर्देश मानें।", privacyTitle: "गोपनीयता",
    privacyText: "काम का चयन इसी ब्राउज़र में रहता है। मौसम और हवा का डेटा माँगने के लिए क्षेत्र के निर्देशांक पूर्वानुमान सेवा को भेजे जाते हैं।",
    footerDisclaimer: "केवल सामान्य सुरक्षा जानकारी · चिकित्सा सलाह नहीं", engineStarting: "Python स्कोरिंग शुरू हो रही है…", engineReady: "Python स्कोरिंग तैयार है",
    engineError: "Python स्कोरिंग उपलब्ध नहीं है", loading: "पूर्वानुमान लेकर आज का स्कोर निकाला जा रहा है…", loadingSample: "उदाहरण वाला दिन लोड करके स्कोर निकाला जा रहा है…",
    loadError: "लाइव पूर्वानुमान नहीं मिल सका। इंटरनेट जाँचें या बिना इंटरनेट डेमो के लिए उदाहरण वाला दिन चुनें।",
    sampleError: "उदाहरण वाला दिन लोड नहीं हो सका। पेज रीफ़्रेश करके फिर प्रयास करें।",
    dataSourceLive: "Open-Meteo पूर्वानुमान · CAMS वैश्विक वायु गुणवत्ता · मॉडल अनुमान", dataSourceSample: "काल्पनिक उदाहरण · माप या पूर्वानुमान नहीं",
    noWindow: "कम स्कोर वाला समय नहीं मिला", noRest: "कोई घंटे चिह्नित नहीं", notAvailable: "उपलब्ध नहीं", calculated: "Python स्कोरिंग मॉड्यूल से गणना",
    peakAt: "सबसे अधिक संयुक्त स्कोर का समय", advicePeak: "सबसे अधिक स्कोर वाले घंटे के लिए सुझाव", workWords: "काम", restWords: "आराम",
    invalidCoordinates: "अपने क्षेत्र के लिए सही अक्षांश और देशांतर भरें।", noHours: "06:00 से 22:00 के बीच पूरा पूर्वानुमान उपलब्ध नहीं है।",
    heatLevelLabel: "गर्मी का स्तर", airLevelLabel: "हवा का स्तर", labels: ["कम", "मध्यम", "ज़्यादा", "बहुत ज़्यादा"], locations: { custom: "निर्देशांक भरें" },
    jobs: ["डिलीवरी राइडर", "निर्माण श्रमिक", "फेरीवाला", "ऑटो / कैब चालक", "सुरक्षा गार्ड", "सफाई श्रमिक"],
    alerts: ["अलर्ट नहीं चुना", "पीला", "नारंगी", "लाल"], modes: ["लाइव Open-Meteo पूर्वानुमान", "उदाहरण वाला दिन (काल्पनिक)"],
    samples: ["गर्मी की लहर", "सर्दियों का स्मॉग", "नम प्री-मानसून", "सामान्य दिन"],
  },
};

const $ = (selector) => document.querySelector(selector);
const form = $("#planner-form");
const locationSelect = $("#location-select");
const jobSelect = $("#job-select");
const alertSelect = $("#alert-select");
const modeSelect = $("#mode-select");
const sampleSelect = $("#sample-select");
const languageSelect = $("#language-select");
const worker = new Worker("./score-worker.mjs", { type: "module" });
let currentLanguage = "en";
let requestCounter = 0;
let waiting = new Map();
let engineReady = false;
let lastHourly = null;
let lastMeta = null;

function t(key) { return TEXT[currentLanguage][key]; }
function setEngineStatus(kind, message) {
  $("#engine-status").textContent = message;
  $("#engine-dot").className = `status-dot ${kind}`;
}

worker.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "ready") {
    engineReady = true;
    setEngineStatus("ready", t("engineReady"));
    if (!$("#results").hidden) reScoreLast();
    else runAdvisor();
    return;
  }
  if (data.type === "engine-error") {
    setEngineStatus("error", t("engineError"));
    showError(`${t("engineError")}: ${data.message}`);
    return;
  }
  const pending = waiting.get(data.requestId);
  if (!pending) return;
  waiting.delete(data.requestId);
  if (data.type === "score-error") pending.reject(new Error(data.message));
  else pending.resolve(data.result);
});

worker.addEventListener("error", (event) => {
  setEngineStatus("error", t("engineError"));
  showError(`${t("engineError")}: ${event.message || "The browser could not start the scoring worker."}`);
});

function scoreInPython(hourly, job, alert, lang) {
  return new Promise((resolve, reject) => {
    const requestId = ++requestCounter;
    waiting.set(requestId, { resolve, reject });
    worker.postMessage({ requestId, payload: { hourly, job, alert, lang } });
  });
}

function localDateISO() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function getLocation() {
  if (locationSelect.value !== "custom") return LOCATIONS[locationSelect.value];
  const lat = Number($("#latitude-input").value);
  const lon = Number($("#longitude-input").value);
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) throw new Error(t("invalidCoordinates"));
  return { en: "Selected area", hi: "चुना हुआ क्षेत्र", lat, lon };
}

async function fetchJson(url) {
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`Forecast request failed (${response.status}).`);
  const data = await response.json();
  if (data.error) throw new Error(data.reason || "Forecast service returned an error.");
  return data;
}

async function getLiveHourly(location) {
  const common = new URLSearchParams({ latitude: String(location.lat), longitude: String(location.lon), timezone: "Asia/Kolkata", forecast_days: "2" });
  const weatherParams = new URLSearchParams(common);
  weatherParams.set("hourly", "temperature_2m,relative_humidity_2m");
  const airParams = new URLSearchParams(common);
  airParams.set("hourly", "pm2_5");
  const [weather, air] = await Promise.all([
    fetchJson(`https://api.open-meteo.com/v1/forecast?${weatherParams}`),
    fetchJson(`https://air-quality-api.open-meteo.com/v1/air-quality?${airParams}`),
  ]);
  const airByTime = new Map(air.hourly.time.map((time, i) => [time, air.hourly.pm2_5[i]]));
  const joined = weather.hourly.time.map((time, i) => ({
    time,
    temp_c: weather.hourly.temperature_2m[i],
    rh: weather.hourly.relative_humidity_2m[i],
    pm25: airByTime.get(time),
  })).filter((row) => row.temp_c !== null && row.rh !== null && row.pm25 !== null && row.pm25 !== undefined);
  const today = localDateISO();
  let targetDate = today;
  let daily = joined.filter((row) => row.time.startsWith(today));
  if (!daily.some((row) => Number(row.time.slice(11, 13)) >= 6 && Number(row.time.slice(11, 13)) < 22)) {
    const dates = [...new Set(joined.map((row) => row.time.slice(0, 10)))];
    targetDate = dates.find((date) => joined.some((row) => row.time.startsWith(date) && Number(row.time.slice(11, 13)) >= 6 && Number(row.time.slice(11, 13)) < 22));
    daily = targetDate ? joined.filter((row) => row.time.startsWith(targetDate)) : [];
  }
  const hourly = daily.map((row) => ({ hour: Number(row.time.slice(11, 13)), temp_c: row.temp_c, rh: row.rh, pm25: row.pm25 }));
  if (!hourly.some((row) => row.hour >= 6 && row.hour < 22)) throw new Error(t("noHours"));
  return { hourly, date: targetDate, source: "live" };
}

async function getSampleHourly() {
  const response = await fetch("./data/sample_days.json", { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(t("sampleError"));
  const scenarios = await response.json();
  const hourly = scenarios[sampleSelect.value];
  if (!Array.isArray(hourly)) throw new Error(t("sampleError"));
  return { hourly, date: "SIMULATED", source: "sample", scenario: sampleSelect.value };
}

function setBusy(busy, sample = false) {
  $("#refresh-button").disabled = busy;
  $("#loading-box").hidden = !busy;
  if (busy) $("#loading-text").textContent = sample ? t("loadingSample") : t("loading");
}

function showError(message) {
  const box = $("#error-box");
  box.textContent = message;
  box.hidden = false;
}

async function runAdvisor() {
  if (!engineReady) return;
  $("#error-box").hidden = true;
  const sampleMode = modeSelect.value === "sample";
  setBusy(true, sampleMode);
  try {
    const location = getLocation();
    const fetched = sampleMode ? await getSampleHourly() : await getLiveHourly(location);
    lastHourly = fetched.hourly;
    lastMeta = { ...fetched, location, job: jobSelect.value, alert: alertSelect.value };
    const result = await scoreInPython(fetched.hourly, jobSelect.value, alertSelect.value, currentLanguage);
    renderResult(result, lastMeta);
    $("#error-box").hidden = true;
  } catch (error) {
    showError(`${modeSelect.value === "sample" ? t("sampleError") : t("loadError")} ${error.message || ""}`.trim());
  } finally {
    setBusy(false);
  }
}

async function reScoreLast() {
  if (!lastHourly || !engineReady) return;
  try {
    const result = await scoreInPython(lastHourly, jobSelect.value, alertSelect.value, currentLanguage);
    lastMeta.job = jobSelect.value;
    lastMeta.alert = alertSelect.value;
    renderResult(result, lastMeta);
  } catch (error) {
    showError(error.message || "Could not recalculate the score.");
  }
}

function formatWindows(hours, emptyText) {
  if (!hours.length) return emptyText;
  const groups = [];
  for (const hour of [...hours].sort((a, b) => a - b)) {
    const last = groups[groups.length - 1];
    if (last && hour === last.end) last.end += 1;
    else groups.push({ start: hour, end: hour + 1 });
  }
  return groups.map((group) => `${String(group.start).padStart(2, "0")}:00–${String(group.end).padStart(2, "0")}:00`).join(", ");
}

function formatHour(hour) { return `${String(hour).padStart(2, "0")}:00`; }

function createHourCard(row, labels, peakHour) {
  const card = document.createElement("article");
  card.className = "hour-card";
  card.dataset.level = String(row.score);
  if (row.hour === peakHour) card.setAttribute("aria-label", `${formatHour(row.hour)}. Highest score this forecast.`);
  const top = document.createElement("div");
  top.className = "hour-card-top";
  const time = document.createElement("time");
  time.textContent = formatHour(row.hour);
  const score = document.createElement("span");
  score.className = "hour-score";
  score.textContent = `${labels[row.score]} · ${row.score}/3`;
  top.append(time, score);
  const body = document.createElement("div");
  body.className = "hour-card-body";
  const temp = document.createElement("strong");
  temp.textContent = `${Number(row.temp_c).toFixed(1)}°`;
  const split = document.createElement("span");
  split.textContent = `Heat ${row.heat_level} · Air ${row.air_level}`;
  const pm = document.createElement("span");
  pm.className = "pm";
  pm.textContent = `PM2.5 ${Math.round(row.pm25)}`;
  body.append(temp, split, pm);
  card.append(top, body);
  return card;
}

function renderResult(result, meta) {
  const rows = result.assessment.rows;
  if (!rows.length) throw new Error(t("noHours"));
  const peak = result.peak;
  const labels = t("labels");
  const locationName = meta.source === "sample" ? t("samples")[["summer_heatwave", "winter_smog", "humid_premonsoon", "mild_day"].indexOf(meta.scenario)] : (meta.location[currentLanguage] || meta.location.en);
  $("#result-location").textContent = locationName;
  const updated = $("#updated-at");
  updated.replaceChildren();
  if (meta.source === "sample") {
    updated.textContent = t("dataSourceSample");
  } else {
    const weatherCredit = document.createElement("a");
    weatherCredit.href = "https://open-meteo.com/en/";
    weatherCredit.target = "_blank";
    weatherCredit.rel = "noopener noreferrer";
    weatherCredit.textContent = currentLanguage === "hi" ? "मौसम डेटा: Open-Meteo" : "Weather data by Open-Meteo";
    const airCredit = document.createElement("a");
    airCredit.href = "https://atmosphere.copernicus.eu/";
    airCredit.target = "_blank";
    airCredit.rel = "noopener noreferrer";
    airCredit.textContent = currentLanguage === "hi" ? "वायु डेटा: CAMS Global" : "Air quality: CAMS Global";
    const licenceCredit = document.createElement("a");
    licenceCredit.href = "https://open-meteo.com/en/license";
    licenceCredit.target = "_blank";
    licenceCredit.rel = "noopener noreferrer";
    licenceCredit.textContent = "CC BY 4.0";
    const time = document.createElement("span");
    const date = new Date(`${meta.date}T12:00:00+05:30`);
    const dateText = new Intl.DateTimeFormat(currentLanguage === "hi" ? "hi-IN" : "en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" }).format(date);
    const clockText = new Intl.DateTimeFormat(currentLanguage === "hi" ? "hi-IN" : "en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }).format(new Date());
    time.textContent = `${dateText} · ${clockText} IST`;
    updated.append(weatherCredit, document.createTextNode(" · "), airCredit, document.createTextNode(" · "), licenceCredit, document.createTextNode(" · "), time);
  }
  $("#risk-card").dataset.level = String(peak.score);
  $("#risk-level").textContent = labels[peak.score];
  $("#risk-score").textContent = String(peak.score);
  $("#risk-summary").textContent = `${t("peakAt")} ${formatHour(peak.hour)} · ${t("calculated")}.`;
  $("#risk-meter-fill").style.width = `${Math.max(6, peak.score * 33.333)}%`;
  $("#heat-index-value").textContent = Number(peak.heat_index_c).toFixed(1);
  $("#heat-level-value").textContent = `${TEXT[currentLanguage].heatLevelLabel} ${peak.heat_level}/3`;
  $("#air-level-value").textContent = `${TEXT[currentLanguage].airLevelLabel} ${peak.air_level}/3`;
  $("#pm-value").textContent = Math.round(peak.pm25);
  const bestWindow = formatWindows(result.assessment.best_work_hours, t("noWindow"));
  $("#best-window").textContent = bestWindow;
  $("#work-hours").textContent = formatWindows(result.assessment.best_work_hours, t("noWindow"));
  $("#rest-hours").textContent = formatWindows(result.assessment.rest_hours, t("noRest"));
  const grid = $("#hourly-grid");
  grid.replaceChildren(...rows.map((row) => createHourCard(row, labels, peak.hour)));
  const advice = $("#advice-list");
  advice.replaceChildren(...result.advice.map((line) => { const item = document.createElement("li"); item.textContent = line; return item; }));
  $("#advice-title").textContent = `${t("adviceTitle")} · ${labels[peak.score]}`;
  $("#results").hidden = false;
}

function translateOptions() {
  const lang = TEXT[currentLanguage];
  const cityOptions = [...locationSelect.options];
  cityOptions.forEach((option, index) => {
    if (option.value === "custom") option.textContent = lang.locations.custom;
    else if (LOCATIONS[option.value]) option.textContent = LOCATIONS[option.value][currentLanguage];
  });
  [...jobSelect.options].forEach((option, index) => { option.textContent = lang.jobs[index]; });
  [...alertSelect.options].forEach((option, index) => { option.textContent = lang.alerts[index]; });
  [...modeSelect.options].forEach((option, index) => { option.textContent = lang.modes[index]; });
  [...sampleSelect.options].forEach((option, index) => { option.textContent = lang.samples[index]; });
}

function translatePage() {
  currentLanguage = languageSelect.value;
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = t(element.dataset.i18n);
    if (typeof value === "string") element.textContent = value;
  });
  translateOptions();
  if (engineReady) setEngineStatus("ready", t("engineReady"));
  if (!$("#results").hidden && lastHourly) reScoreLast();
}

locationSelect.addEventListener("change", () => {
  const custom = locationSelect.value === "custom";
  $("#custom-coordinates").hidden = !custom;
  if (custom) $("#latitude-input").focus();
});
modeSelect.addEventListener("change", () => { $("#sample-field").hidden = modeSelect.value !== "sample"; });
form.addEventListener("submit", (event) => { event.preventDefault(); runAdvisor(); });
languageSelect.addEventListener("change", translatePage);

setEngineStatus("", TEXT.en.engineStarting);
translatePage();
