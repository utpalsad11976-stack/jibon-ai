const USERS_KEY = "jibon_ai_users_v1", SESSION_KEY = "jibon_ai_session_v1", LANG_KEY = "jibon_ai_lang_v1";
const I18N = {
  bn: { loginTitle: "লগইন করো", loginSub: "তোমার অ্যাকাউন্টে ঢুকে পুরোনো চ্যাট ও চরিত্রগুলো ফিরে পাও", regTitle: "নতুন অ্যাকাউন্ট তৈরি করো", regSub: "নাম, জন্মতারিখ ও মোবাইল নম্বর দিয়ে অ্যাকাউন্ট খোলো", lblLoginPhone: "মোবাইল নম্বর", phLoginPhone: "যেমন: 9830012345", lblLoginPass: "পাসওয়ার্ড", phLoginPass: "তোমার পাসওয়ার্ড লেখো", btnDoLogin: "লগইন করো", txtNoAccount: "নতুন অ্যাকাউন্ট খুলতে চাও?", btnGoRegister: "রেজিস্টার করো", lblRegName: "তোমার নাম", phRegName: "তোমার পুরো নাম লেখো", lblRegDob: "জন্মতারিখ (Date of Birth)", lblRegPhone: "মোবাইল নম্বর", phRegPhone: "তোমার মোবাইল নম্বর", lblRegPass: "পাসওয়ার্ড তৈরি করো", phRegPass: "কমপক্ষে ৪ অক্ষরের পাসওয়ার্ড", btnDoRegister: "রেজিস্টার ও শুরু করো", txtHaveAccount: "আগে থেকেই অ্যাকাউন্ট আছে?", btnGoLogin: "লগইন করো", msgFillAll: "সবগুলো ঘর ঠিকমতো পূরণ করো!", msgShortPass: "পাসওয়ার্ড অন্তত ৪ অক্ষরের হতে হবে!", msgExists: "এই মোবাইল নম্বরে আগেই অ্যাকাউন্ট আছে! লগইন করো।", msgNotRegistered: "এই নম্বরে কোনো রেজিস্ট্রেশন নেই! প্লিজ আগে রেজিস্টার করো।", msgWrongPass: "পাসওয়ার্ড ভুল হয়েছে! আবার চেষ্টা করো।", phChat: "কথা বলো...", welcome: "স্বাগতম", welcomeBack: "আবার স্বাগতম", loggedOut: "লগ আউট হয়ে গেছে", navNewChar: "নতুন চরিত্র তৈরি", navWallet: "আমার ওয়ালেট", navHome: "আমার বাড়ির ডিজাইন", navDiary: "পরিবার ও সম্পর্কের ডায়েরি", navHistory: "বাজার ও গিফটের তালিকা", navChars: "তোমার চরিত্রগুলো" },
  en: { loginTitle: "Log In", loginSub: "Sign in to access your saved chats, characters, and wallet", regTitle: "Create Account", regSub: "Register with your name, date of birth, and mobile number", lblLoginPhone: "Mobile Number", phLoginPhone: "e.g. 9830012345", lblLoginPass: "Password", phLoginPass: "Enter your password", btnDoLogin: "Log In", txtNoAccount: "Don't have an account?", btnGoRegister: "Register", lblRegName: "Your Name", phRegName: "Enter your full name", lblRegDob: "Date of Birth", lblRegPhone: "Mobile Number", phRegPhone: "Enter your mobile number", lblRegPass: "Create Password", phRegPass: "At least 4 characters", btnDoRegister: "Register & Continue", txtHaveAccount: "Already have an account?", btnGoLogin: "Log In", msgFillAll: "Please fill in all fields!", msgShortPass: "Password must be at least 4 characters!", msgExists: "This mobile number is already registered! Please log in.", msgNotRegistered: "No account found for this number. Please register first!", msgWrongPass: "Incorrect password! Please try again.", phChat: "Message...", welcome: "Welcome", welcomeBack: "Welcome back", loggedOut: "Logged out", navNewChar: "New Character", navWallet: "My Wallet", navHome: "My Home Design", navDiary: "Family & Diary", navHistory: "Market & Gifts", navChars: "Your Characters" },
  hi: { loginTitle: "लॉगिन करें", loginSub: "अपने पुराने चैट, किरदार और वॉलेट के लिए लॉगिन करें", regTitle: "नया अकाउंट बनाएं", regSub: "नाम, जन्मतिथि और मोबाइल नंबर से रजिस्टर करें", lblLoginPhone: "मोबाइल नंबर", phLoginPhone: "जैसे: 9830012345", lblLoginPass: "पासवर्ड", phLoginPass: "अपना पासवर्ड लिखें", btnDoLogin: "लॉगिन करें", txtNoAccount: "नया अकाउंट बनाना है?", btnGoRegister: "रजिस्टर करें", lblRegName: "आपका नाम", phRegName: "अपना पूरा नाम लिखें", lblRegDob: "जन्मतिथि (Date of Birth)", lblRegPhone: "मोबाइल नंबर", phRegPhone: "अपना मोबाइल नंबर लिखें", lblRegPass: "पासवर्ड बनाएं", phRegPass: "कम से कम 4 अक्षर का पासवर्ड", btnDoRegister: "रजिस्टर करें", txtHaveAccount: "पहले से अकाउंट है?", btnGoLogin: "लॉगिन करें", msgFillAll: "कृपया सभी जानकारी भरें!", msgShortPass: "पासवर्ड कम से कम 4 अक्षर का होना चाहिए!", msgExists: "यह नंबर पहले से रजिस्टर है! लॉगिन करें।", msgNotRegistered: "इस नंबर पर कोई अकाउंट नहीं है। कृपया पहले रजिस्टर करें!", msgWrongPass: "पासवर्ड गलत है! फिर से कोशिश करें।", phChat: "बात करें...", welcome: "स्वागत है", welcomeBack: "फिर से स्वागत है", loggedOut: "लॉगआउट हो गया", navNewChar: "नया किरदार बनाएं", navWallet: "मेरा वॉलेट", navHome: "मेरे घर का डिज़ाइन", navDiary: "परिवार और डायरी", navHistory: "बाज़ार और गिफ्ट", navChars: "आपके किरदार" }
};
const DEFAULT_USER_DATA = { apiKey: "", model: "gemini-2.5-flash-lite", wallet: 15000, homeDesign: "দোতলা ছিমছাম বাড়ি, ২টা শোবার ঘর, একটা রান্নাঘর আর সামনে ছোট বারান্দা।", purchaseHistory: [], characters: [], activeCharId: null };
let currentLang = localStorage.getItem(LANG_KEY) || "bn", authMode = "login", currentUser = null, state = { ...DEFAULT_USER_DATA };
let isGenerating = false, touchTimes = [], touchTimer = null, idleTimer = null, idlePingSent = false, selectedCategory = "market";
const REL_LABELS = { stranger: "অপরিচিত", acquaintance: "চেনা-জানা", friend: "বন্ধু", love: "প্রেম ❤️", married_family: "বিবাহিত (পারিবারিক) 💍", married_eloped: "বিবাহিত (পালিয়ে) 💍", blocked: "চ্যাট শেষ 🚫" };
const CATEGORIES = [
  { id: "market", icon: "🛒", name: "বাজার", items: ["টমেটো", "আলু", "পেঁয়াজ", "রুই মাছ", "মুরগির মাংস", "চাল", "ডাল", "সবজি"], basePrice: 60 },
  { id: "medicine", icon: "💊", name: "মেডিসিন", items: ["জ্বরের ওষুধ", "সর্দি-কাশির ওষুধ", "মাথাব্যথার ওষুধ", "গ্যাসের ওষুধ", "ব্যান্ড-এইড"], basePrice: 80 },
  { id: "dress", icon: "👗", name: "পোশাক", items: ["সুতির শাড়ি", "সিল্কের শাড়ি", "কুর্তি", "শীতের সোয়েটার", "চাদর/শাল", "নাইট ড্রেস"], basePrice: 950 },
  { id: "jewelry", icon: "💍", name: "গয়না ও সাজ", items: ["কানের দুল", "কাঁচের চুড়ি", "রুপোর নূপুর", "সোনার আংটি", "নেকলেস", "টিপ ও কাজল"], basePrice: 1200 },
  { id: "food", icon: "🍲", name: "খাবার", items: ["ফুচকা", "বিরিয়ানি", "আইসক্রিম", "মিষ্টি", "চা-কফি", "মোমো"], basePrice: 180 },
  { id: "home", icon: "🛋️", name: "ঘরের জিনিস", items: ["কাঠের খাট", "আলমারি", "জানালার পর্দা", "ফুলদানি", "টিভি", "ড্রেসিং টেবিল"], basePrice: 2500 },
  { id: "money", icon: "💵", name: "টাকা / রিচার্জ", items: ["হাতখরচ ₹200", "শপিংয়ের টাকা ₹1000", "সংসারের খরচ ₹2500", "রিচার্জ ₹299"], basePrice: 500 },
  { id: "date", icon: "❤️", name: "ডেট ও বিয়ে", items: ["কফি ডেট", "সিনেমা দেখতে যাওয়া", "পার্কে ঘোরা", "ভালোবাসার প্রপোজ", "পারিবারিক বিয়ের প্রস্তাব", "পালিয়ে বিয়ের প্রস্তাব"], basePrice: 300 },
  { id: "custom", icon: "✨", name: "নিজের মতো", items: [], basePrice: 200 }
];
const t = k => (I18N[currentLang] && I18N[currentLang][k]) || I18N.bn[k] || k;
const cleanPhone = p => String(p || "").replace(/\s+/g, "").trim();

function getCharAvatarUrl(c) {
  if (!c) return "";
  if (c.avatarUrl) return c.avatarUrl;
  const genderEn = c.gender === "মেয়ে" ? "woman" : "man";
  const regionEn = (c.country || "").includes("বাংলাদেশ") ? "Bangladeshi" : (c.country || "").includes("পশ্চিমবঙ্গ") ? "Bengali Indian" : "South Asian";
  const ageNum = c.age || 22;
  const seed = String(c.id || "12345").replace(/\D/g, "").slice(-6) || "12345";
  const prompt = `realistic natural portrait photo of a ${ageNum} year old ${regionEn} ${genderEn}, warm natural lighting, casual home look, headshot, looking at camera`;
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=256&height=256&seed=${seed}&nologo=true`;
}

function showAuthError(msg) {
  const el = document.getElementById("authError");
  if (el) { el.textContent = msg; el.classList.add("show"); }
  showToast(msg);
}
function clearAuthError() {
  const el = document.getElementById("authError");
  if (el) { el.textContent = ""; el.classList.remove("show"); }
}
function applyLanguageUI() {
  ["bn", "en", "hi"].forEach(l => { const b = document.getElementById("lang-" + l); if (b) b.classList.toggle("active", l === currentLang); });
  const sel = document.getElementById("settingLangSelect"); if (sel) sel.value = currentLang;
  const isReg = authMode === "register";
  document.getElementById("authTitle").textContent = isReg ? t("regTitle") : t("loginTitle");
  document.getElementById("authSub").textContent = isReg ? t("regSub") : t("loginSub");
  ["lblLoginPhone","lblLoginPass","btnDoLogin","txtNoAccount","btnGoRegister","lblRegName","lblRegDob","lblRegPhone","lblRegPass","btnDoRegister","txtHaveAccount","btnGoLogin","navNewChar","navWallet","navHome","navDiary","navHistory","navChars"].forEach(id => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
  document.getElementById("loginPhone").placeholder = t("phLoginPhone");
  document.getElementById("loginPass").placeholder = t("phLoginPass");
  document.getElementById("regName").placeholder = t("phRegName");
  document.getElementById("regPhone").placeholder = t("phRegPhone");
  document.getElementById("regPass").placeholder = t("phRegPass");
  document.getElementById("msgInput").placeholder = t("phChat");
}
function setAppLanguage(lang) {
  currentLang = I18N[lang] ? lang : "bn";
  localStorage.setItem(LANG_KEY, currentLang);
  applyLanguageUI();
  showToast(currentLang === "en" ? "Language: English" : currentLang === "hi" ? "भाषा: हिन्दी" : "ভাষা: বাংলা");
}
const getUsersMap = () => { try { return JSON.parse(localStorage.getItem(USERS_KEY) || "{}"); } catch { return {}; } };
const saveUsersMap = m => localStorage.setItem(USERS_KEY, JSON.stringify(m));

function calcAgeFromDob(dobStr) {
  if (!dobStr) return null; const d = new Date(dobStr); if (isNaN(d.getTime())) return null;
  const n = new Date(); let a = n.getFullYear() - d.getFullYear();
  if (n.getMonth() < d.getMonth() || (n.getMonth() === d.getMonth() && n.getDate() < d.getDate())) a--;
  return a;
}
function isBirthdayToday(dobStr) {
  if (!dobStr) return false; const p = dobStr.split("-"); if (p.length < 3) return false;
  const n = new Date(); return Number(p[1]) === n.getMonth() + 1 && Number(p[2]) === n.getDate();
}
function switchAuthMode(mode) {
  authMode = mode === "register" ? "register" : "login";
  clearAuthError();
  document.getElementById("loginFormBox").style.display = authMode === "register" ? "none" : "block";
  document.getElementById("registerFormBox").style.display = authMode === "register" ? "block" : "none";
  applyLanguageUI();
}
function showAuthScreen(mode = "login") { switchAuthMode(mode); document.getElementById("authScreen").classList.remove("hidden"); }
function hideAuthScreen() { document.getElementById("authScreen").classList.add("hidden"); }

function handleRegister() {
  clearAuthError();
  const name = document.getElementById("regName").value.trim();
  const dob = document.getElementById("regDob").value.trim();
  const phone = cleanPhone(document.getElementById("regPhone").value);
  const pass = document.getElementById("regPass").value.trim();
  if (!name || !dob || !phone || !pass) return showAuthError(t("msgFillAll"));
  if (pass.length < 4) return showAuthError(t("msgShortPass"));
  const users = getUsersMap();
  if (users[phone]) return showAuthError(t("msgExists"));
  users[phone] = { name, dob, phone, pass, data: { ...DEFAULT_USER_DATA, characters: [], purchaseHistory: [] } };
  saveUsersMap(users);
  localStorage.setItem(SESSION_KEY, phone);
  activateSession(phone);
  showToast(`${t("welcome")}, ${name}!`);
}
function handleLogin() {
  clearAuthError();
  const phone = cleanPhone(document.getElementById("loginPhone").value);
  const pass = document.getElementById("loginPass").value.trim();
  if (!phone || !pass) return showAuthError(t("msgFillAll"));
  const u = getUsersMap()[phone];
  if (!u) return showAuthError(t("msgNotRegistered"));
  if (String(u.pass).trim() !== pass) return showAuthError(t("msgWrongPass"));
  localStorage.setItem(SESSION_KEY, phone);
  activateSession(phone);
  showToast(`${t("welcomeBack")}, ${u.name}!`);
}
function handleLogout() {
  saveState(); localStorage.removeItem(SESSION_KEY); currentUser = null;
  state = { ...DEFAULT_USER_DATA, characters: [], purchaseHistory: [] }; clearTimeout(idleTimer);
  document.getElementById("loginPhone").value = ""; document.getElementById("loginPass").value = "";
  updateWalletDisplays(); updateSidebar(); renderActiveChat(); showAuthScreen("login"); showToast(t("loggedOut"));
}
function deleteAccount() {
  if (!currentUser) return;
  if (!confirm("তুমি কি সত্যিই তোমার প্রোফাইল ও সব ডেটা স্থায়ীভাবে ডিলিট করতে চাও?")) return;
  const users = getUsersMap();
  delete users[currentUser.phone];
  saveUsersMap(users);
  localStorage.removeItem(SESSION_KEY);
  currentUser = null;
  state = { ...DEFAULT_USER_DATA, characters: [], purchaseHistory: [] };
  clearTimeout(idleTimer);
  closeModal("settingsModal");
  document.getElementById("loginPhone").value = "";
  document.getElementById("loginPass").value = "";
  updateWalletDisplays(); updateSidebar(); renderActiveChat();
  showAuthScreen("login");
  showToast("প্রোফাইল স্থায়ীভাবে ডিলিট করা হয়েছে");
}
function activateSession(phone) {
  const u = getUsersMap()[phone]; if (!u) return showAuthScreen("login");
  currentUser = { name: u.name, dob: u.dob, phone: u.phone };
  state = { ...DEFAULT_USER_DATA, ...(u.data || {}) };
  if (!Array.isArray(state.characters)) state.characters = [];
  if (!Array.isArray(state.purchaseHistory)) state.purchaseHistory = [];
  hideAuthScreen(); applyLanguageUI(); updateUserDisplays(); updateWalletDisplays(); updateSidebar(); renderActiveChat();
}
function loadState() {
  applyLanguageUI();
  const phone = localStorage.getItem(SESSION_KEY);
  if (phone && getUsersMap()[phone]) return activateSession(phone);
  showAuthScreen("login");
}
function saveState() {
  if (!currentUser) return; const users = getUsersMap(); if (!users[currentUser.phone]) return;
  users[currentUser.phone].data = { ...state }; saveUsersMap(users);
  updateUserDisplays(); updateWalletDisplays(); updateSidebar();
}
function updateUserDisplays() {
  const uName = currentUser?.name || "অনিক", age = calcAgeFromDob(currentUser?.dob);
  const bday = isBirthdayToday(currentUser?.dob) ? " · 🎂 আজ জন্মদিন!" : "";
  document.getElementById("sideUserName").textContent = uName;
  document.getElementById("userAvatarLetter").textContent = uName.charAt(0).toUpperCase() || "অ";
  document.getElementById("sideUserMeta").textContent = (age !== null ? `${age} বছর · ` : "") + (state.apiKey ? "API ✓" : "API নেই") + bday;
}
const getActiveChar = () => state.characters.find(c => c.id === state.activeCharId) || null;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const escapeHtml = s => String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const formatClock = ts => new Date(ts).toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" });
function showToast(msg) {
  const el = document.getElementById("toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(el._timer); el._timer = setTimeout(() => el.classList.remove("show"), 3400);
}
function getRealTimeContext() {
  const now = new Date(), h = now.getHours(), m = now.getMonth() + 1;
  const dateStr = now.toLocaleDateString("bn-BD", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  const timeStr = now.toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" });
  const season = (m >= 11 || m <= 2) ? "শীতকাল (ঠান্ডা, সোয়েটার/চাদরের সময়)" : (m >= 6 && m <= 9) ? "বর্ষাকাল (বৃষ্টি ও মেঘলা)" : m === 10 ? "শরৎকাল" : "গ্রীষ্মকাল (গরম)";
  const partOfDay = h < 10 ? "সকাল" : h < 13 ? "বেলা" : h < 16 ? "দুপুর" : h < 19 ? "বিকেল" : h < 22 ? "সন্ধ্যা/রাত" : "গভীর রাত";
  return { dateStr, timeStr, season, partOfDay, hour: h };
}
function autoGrow(el) { el.style.height = "auto"; el.style.height = Math.min(el.scrollHeight, 110) + "px"; document.getElementById("sendBtn").classList.toggle("ready", el.value.trim().length > 0); }
function toggleSidebar(open) { document.getElementById("sidebar").classList.toggle("open", open); document.getElementById("sidebarOverlay").classList.toggle("show", open); }
const openModal = id => document.getElementById(id).classList.add("show");
const closeModal = id => document.getElementById(id).classList.remove("show");
const closeOnBg = (e, id) => { if (e.target.id === id) closeModal(id); };
function showFloatingCard(icon, title, text) { document.getElementById("floatingIcon").textContent = icon || "✨"; document.getElementById("floatingTitle").textContent = title || "আপডেট"; document.getElementById("floatingText").textContent = text; document.getElementById("floatingCard").classList.add("show"); }
const hideFloatingCard = () => document.getElementById("floatingCard").classList.remove("show");
function triggerVisualEffect(type) {
  const app = document.getElementById("appRoot"), av = document.getElementById("avatarBtn");
  if (type === "blush") { app.classList.add("blush-glow"); av.classList.add("blushing"); setTimeout(() => { app.classList.remove("blush-glow"); av.classList.remove("blushing"); }, 3500); }
  else if (type === "angry") { app.classList.add("angry-glow"); av.classList.add("shake"); setTimeout(() => { app.classList.remove("angry-glow"); av.classList.remove("shake"); }, 1200); }
}
function updateWalletDisplays() { const f = "₹" + (Number(state.wallet) || 0).toLocaleString("en-IN"); document.getElementById("sideWallet").textContent = f; document.getElementById("plusWallet").textContent = f; document.getElementById("walletBig").textContent = f; }
function updateSidebar() {
  const list = document.getElementById("charList"); document.getElementById("charCount").textContent = state.characters.length; list.innerHTML = "";
  if (!state.characters.length) { list.innerHTML = `<div style="padding:10px; font-size:12.5px; color:var(--muted);">এখনও কোনো চরিত্র নেই</div>`; return; }
  state.characters.forEach(c => {
    const div = document.createElement("div"); div.className = "char-list-item" + (c.id === state.activeCharId ? " active" : "");
    const imgUrl = getCharAvatarUrl(c);
    div.innerHTML = `<div style="display:flex; align-items:center; gap:9px; min-width:0;"><img class="side-avatar-img" src="${imgUrl}" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';" /><span style="display:none; font-size:20px;">${c.avatarEmoji || "🧑"}</span><div style="min-width:0;"><div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(c.name)} (${c.age})</div><div style="font-size:11px; color:var(--muted);">${REL_LABELS[c.relationship] || "অপরিচিত"}</div></div></div><button type="button" class="icon-btn" style="width:28px; height:28px; font-size:13px; color:var(--muted);" onclick="event.stopPropagation(); deleteCharacter('${c.id}')">✕</button>`;
    div.onclick = () => { state.activeCharId = c.id; saveState(); renderActiveChat(); toggleSidebar(false); }; list.appendChild(div);
  });
}
function renderHeader() {
  const c = getActiveChar(), avatar = document.getElementById("avatarBtn"), relEl = document.getElementById("headerRel"), avSpan = document.getElementById("avatarEmoji");
  avatar.className = "avatar-wrap";
  if (!c) {
    avSpan.innerHTML = "✨";
    document.getElementById("headerName").textContent = "Jibon AI"; relEl.style.display = "none"; document.getElementById("headerStatus").textContent = "নতুন বাস্তব চরিত্র তৈরি করো"; avatar.classList.add("mood-neutral"); return;
  }
  const imgUrl = getCharAvatarUrl(c), fallbackEmoji = c.avatarEmoji || (c.gender === "মেয়ে" ? "👩" : "👨");
  avSpan.style.width = "100%"; avSpan.style.height = "100%"; avSpan.style.display = "flex"; avSpan.style.alignItems = "center"; avSpan.style.justifyContent = "center";
  avSpan.innerHTML = `<img class="avatar-img" src="${imgUrl}" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';" /><span style="display:none;">${fallbackEmoji}</span>`;
  document.getElementById("headerName").textContent = c.name; relEl.textContent = REL_LABELS[c.relationship] || "অপরিচিত"; relEl.style.display = "inline-block";
  document.getElementById("headerStatus").textContent = c.ended ? "🚫 চ্যাট বন্ধ করে দিয়েছে" : (c.activity || "ফ্রি আছে"); avatar.classList.add("mood-" + (c.mood || "neutral"));
}
function renderActiveChat() {
  renderHeader(); hideFloatingCard();
    const area = document.getElementById("chatArea"), endedBanner = document.getElementById("endedBanner"), inputEl = document.getElementById("msgInput"), plusBtn = document.getElementById("plusBtn"), c = getActiveChar();
  area.innerHTML = "";
  if (!c) {
    endedBanner.classList.remove("show"); inputEl.disabled = true; plusBtn.disabled = true;
    area.innerHTML = `<div class="empty-state"><h2>বাস্তব ভার্চুয়াল জগৎ</h2><p>শুরুতে Gemini API Key সেট করো, তারপর বয়স, ধর্ম ও দেশ দিয়ে চরিত্র তৈরি করো।</p><div style="display:flex; flex-direction:column; gap:10px;">${!state.apiKey ? `<button type="button" class="primary-btn" onclick="openSettingsModal()">🔑 ১. API Key বসাও</button>` : ""}<button type="button" class="primary-btn" onclick="openNewCharModal()">✨ নতুন চরিত্র তৈরি করো</button></div></div>`;
    return;
  }
  inputEl.disabled = !!c.ended; plusBtn.disabled = !!c.ended;
  if (c.ended) { document.getElementById("endedReason").textContent = c.endReason || `${c.name} চ্যাট শেষ করে দিয়েছে।`; endedBanner.classList.add("show"); } else endedBanner.classList.remove("show");
  c.messages.forEach(m => {
    const row = document.createElement("div"); row.className = "msg-row " + m.role;
    const bubble = document.createElement("div"); bubble.className = "msg-bubble";
    let html = m.actionTag ? `<div class="action-tag">${escapeHtml(m.actionTag)}</div>` : "";
    html += escapeHtml(m.text).replace(/\n/g, "<br>");
    if (m.reaction) html += `<div class="msg-reaction">${m.reaction}</div>`;
    bubble.innerHTML = html; row.appendChild(bubble);
    if (m.role !== "system" && m.time) { const tm = document.createElement("div"); tm.className = "msg-time"; tm.textContent = formatClock(m.time) + (m.seen ? " · Seen" : ""); row.appendChild(tm); }
    area.appendChild(row);
  });
  area.scrollTop = area.scrollHeight;
  if (typeof checkReturnGreeting === "function") checkReturnGreeting(c);
  if (typeof resetIdleTimer === "function") resetIdleTimer();
}
function openDiaryModal() {
  const c = getActiveChar(), box = document.getElementById("diaryContent");
  if (!c) { box.innerHTML = `<div class="info-box">এখনও কোনো চরিত্র তৈরি করা হয়নি।</div>`; openModal("diaryModal"); return; }
  const imgUrl = getCharAvatarUrl(c);
  box.innerHTML = `<div class="info-box"><div style="display:flex; align-items:center; gap:12px; margin-bottom:10px;"><img class="diary-avatar-img" src="${imgUrl}" onerror="this.style.display='none';" /><div><div style="font-size:17px; font-weight:700;">${escapeHtml(c.name)} (${c.age} বছর)</div><div style="font-size:12.5px; color:var(--muted);">${escapeHtml(c.profession)} · ${REL_LABELS[c.relationship]}</div></div></div><div><b>ধর্ম ও অঞ্চল:</b> ${escapeHtml(c.religion)}, ${escapeHtml(c.country)}</div><div><b>বৈবাহিক অবস্থা:</b> ${escapeHtml(c.maritalStatus)}</div><div><b>পরিবার:</b> ${escapeHtml(c.family)}</div><div><b>জন্মদিন:</b> ${escapeHtml(c.birthday)}</div><div><b>চেহারা ও চুল:</b> ${escapeHtml(c.look)}</div><div><b>বর্তমান পোশাক:</b> ${escapeHtml(c.outfit)}</div></div><div class="info-box"><div class="stat-row"><div class="stat-label"><span>বিশ্বাস</span><span>${c.trust}%</span></div><div class="bar"><div class="bar-fill" style="width:${c.trust}%; background:var(--green);"></div></div></div><div class="stat-row"><div class="stat-label"><span>ভালোবাসা</span><span>${c.love}%</span></div><div class="bar"><div class="bar-fill" style="width:${c.love}%; background:var(--pink);"></div></div></div><div class="stat-row" style="margin-bottom:0;"><div class="stat-label"><span>রাগ / অভিমান</span><span>${c.anger}%</span></div><div class="bar"><div class="bar-fill" style="width:${c.anger}%; background:var(--red);"></div></div></div></div><div class="info-box"><div style="font-weight:600; margin-bottom:5px;">🧠 মনে রাখা স্মৃতি:</div>${c.memories.length ? c.memories.map(m => `<div>• ${escapeHtml(m)}</div>`).join("") : `<div style="color:var(--muted);">এখনও বিশেষ কোনো স্মৃতি জমেনি।</div>`}</div><button type="button" class="danger-btn" style="width:100%;" onclick="closeModal('diaryModal'); deleteCharacter('${c.id}');">✕ এই চরিত্রটি রিজেক্ট করে মুছে ফেলো</button>`;
  openModal("diaryModal");
}
function deleteCharacter(id) {
  if (!confirm("তুমি কি এই চরিত্রটিকে রিজেক্ট করে চ্যাট মুছে ফেলতে চাও?")) return;
  state.characters = state.characters.filter(c => c.id !== id);
  if (state.activeCharId === id) state.activeCharId = state.characters[0]?.id || null;
  saveState(); renderActiveChat(); showToast("চরিত্রটি বাদ দেওয়া হয়েছে");
}
function openWalletModal() { updateWalletDisplays(); openModal("walletModal"); }
function addFakeMoney(amt) { state.wallet += amt; saveState(); showToast(`+₹${amt.toLocaleString("en-IN")} নকল টাকা যোগ হয়েছে!`); }
function openHomeModal() { document.getElementById("homeDesignInput").value = state.homeDesign || ""; openModal("homeModal"); }
function saveHomeDesign() { state.homeDesign = document.getElementById("homeDesignInput").value.trim() || "ছিমছাম দোতলা বাড়ি।"; saveState(); closeModal("homeModal"); showToast("বাড়ির ডিজাইন সেভ হয়েছে! 🏠"); }
function openHistoryModal() {
  const box = document.getElementById("historyContent");
  box.innerHTML = !state.purchaseHistory.length ? `<div class="info-box" style="color:var(--muted);">এখনও কোনো বাজার বা গিফট কেনা হয়নি।</div>` : state.purchaseHistory.map(h => `<div class="info-box" style="padding:9px 12px;"><div style="display:flex; justify-content:space-between; font-weight:600;"><span>${escapeHtml(h.item)} ${h.qty ? `(${escapeHtml(h.qty)})` : ""}</span><span>₹${h.price}</span></div><div style="font-size:11.5px; color:var(--muted); margin-top:2px;">${escapeHtml(h.category)} · ${escapeHtml(h.date)}</div></div>`).join("");
  openModal("historyModal");
}
function openSettingsModal() {
  const age = calcAgeFromDob(currentUser?.dob);
  document.getElementById("profileInfoBox").innerHTML = `<div class="set-row"><b>👤 ${escapeHtml(currentUser?.name || "অনিক")}</b><div style="font-size:12.5px; color:var(--muted); margin-top:4px;">জন্মতারিখ: ${escapeHtml(currentUser?.dob || "-")} ${age !== null ? `(${age} বছর)` : ""}<br>মোবাইল: ${escapeHtml(currentUser?.phone || "-")}</div></div>`;
  document.getElementById("settingLangSelect").value = currentLang || "bn";
  document.getElementById("apiKeyInput").value = state.apiKey || "";
  const validModels = ["gemini-2.5-flash-lite", "gemini-3.8-flash"];
  document.getElementById("modelSelect").value = validModels.includes(state.model) ? state.model : "gemini-2.5-flash-lite";
  openModal("settingsModal");
}
function saveSettings() {
  const chosenLang = document.getElementById("settingLangSelect").value;
  currentLang = I18N[chosenLang] ? chosenLang : "bn";
  localStorage.setItem(LANG_KEY, currentLang);
  state.apiKey = document.getElementById("apiKeyInput").value.trim();
  state.model = document.getElementById("modelSelect").value;
  saveState(); applyLanguageUI(); closeModal("settingsModal"); renderActiveChat();
  showToast("সেটিংস ও ভাষা সেভ হয়েছে ✓");
}
function resetAllData() {
  if (!confirm("তোমার অ্যাকাউন্টের সব চ্যাট ও চরিত্র মুছে যাবে। নিশ্চিত?")) return;
  state = { ...DEFAULT_USER_DATA, apiKey: state.apiKey, model: state.model };
  saveState(); closeModal("settingsModal"); renderActiveChat(); showToast("সব চ্যাট মুছে ফেলা হয়েছে");
}
