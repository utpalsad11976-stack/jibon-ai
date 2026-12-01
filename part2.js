const PROXY_URL = "https://script.google.com/macros/s/AKfycbwtz36Vr9HVgbuCQYso_DM0TQwoKUfeB6nsSsyt3WZ-vQef3fvlN3568AUDdDXfT9Or/exec";

async function callGeminiJSON(systemInstruction, promptText) {
  async function tryModel(mdl) {
    const cleanMdl = String(mdl || "gemini-2.5-flash-lite").replace(/^models\//, "").trim();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 25000);
    try {
      const res = await fetch(PROXY_URL, {
        method: "POST",
        signal: ctrl.signal,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          model: cleanMdl,
          body: {
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [{ role: "user", parts: [{ text: promptText }] }],
            generationConfig: { temperature: 0.95, responseMimeType: "application/json" }
          }
        })
      });
      const data = await res.json();
      if (!res.ok || data?.error) {
        const err = new Error(data?.error?.message || `HTTP ${res.status}`);
        err.status = data?.error?.code || res.status;
        throw err;
      }
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const cleaned = rawText.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
      try { return JSON.parse(cleaned); }
      catch {
        const m = cleaned.match(/\{[\s\S]*\}/);
        if (m) return JSON.parse(m[0]);
        return { reply: rawText || "হুম, একটু ব্যস্ত ছিলাম..." };
      }
    } finally {
      clearTimeout(timer);
    }
  }

  const candidates = [state.model, "gemini-2.5-flash-lite", "gemini-3.8-flash"]
    .filter((v, i, a) => v && a.indexOf(v) === i);

  let lastErr = null;
  for (const mdl of candidates) {
    try {
      const out = await tryModel(mdl);
      if (state.model !== mdl) {
        state.model = mdl;
        saveState();
      }
      return out;
    } catch (err) {
      lastErr = err.name === "AbortError" ? new Error("সার্ভার থেকে উত্তর আসতে দেরি হচ্ছে, আবার চেষ্টা করো।") : err;
      const msg = String(lastErr.message).toLowerCase();
      if (msg.includes("api key not valid") || err.status === 401 || err.status === 403) throw lastErr;
    }
  }

  throw lastErr || new Error("এই মুহূর্তে কোনো মডেল সাড়া দিচ্ছে না, একটু পর চেষ্টা করো।");
}

function openNewCharModal() {
  openModal("newCharModal");
}

async function createNewCharacter() {
  const gender = document.getElementById("ncGender").value;
  const age = clamp(parseInt(document.getElementById("ncAge").value, 10) || 21, 18, 55);
  const religion = document.getElementById("ncReligion").value;
  const country = document.getElementById("ncCountry").value;
  const vibe = document.getElementById("ncVibe").value;
  const btn = document.getElementById("createCharBtn"), rt = getRealTimeContext();
  const uName = currentUser?.name || "";
  const langName = currentLang === "en" ? "English" : currentLang === "hi" ? "Hindi" : "Bengali";
  const randSeed = Math.floor(Math.random() * 9000) + 1000;

  btn.disabled = true;
  btn.textContent = "চরিত্র তৈরি হচ্ছে...";
  try {
    const sys = `তুমি একটি বাস্তবসম্মত ভার্চুয়াল মানুষ তৈরির ইঞ্জিন। শুধুমাত্র বৈধ JSON দাও। firstMessage হবে ${langName} ভাষায়।`;
    const prompt = `একটি একদম নতুন ও বাস্তব মানুষের চরিত্র তৈরি করো (ভ্যারিয়েশন কোড: ${randSeed})।
লিঙ্গ: ${gender} (অবশ্যই ${gender}-দের একটি একদম নতুন ও স্বাভাবিক নাম দাও, কখনোই "${uName}" নামটি দেবে না)।
বয়স: ${age}, ধর্ম: ${religion}, দেশ: ${country}, স্বভাব: ${vibe}।

বৈবাহিক অবস্থা ও পারিবারিক জীবনের বাস্তব বৈচিত্র্য (খুব জরুরি—প্রতিবার একরকম দেবে না):
1. বৈবাহিক অবস্থা: বয়স ২০ বা তার বেশি হলে শুধু অবিবাহিত দেবে না। বাস্তবের মতো মাঝেমধ্যে অবিবাহিত, মাঝেমধ্যে সদ্য বিবাহিত, মাঝেমধ্যে বিবাহিত ও ছোট বাচ্চার মা/বাবা, আবার মাঝেমধ্যে বিয়ের কথা চলছে—এভাবে স্বাভাবিক বৈচিত্র্য রাখো।
2. পরিবার: সবার পরিবার একইরকম (বাবা-মা ও ছোট ভাই) হবে না। বাস্তবের মতো যেকোনো একটি আলাদা পরিস্থিতি বেছে নাও—যেমন:
   - বাবা মারা গেছেন, শুধু মা আর ও থাকে; বা মা নেই, বাবার সাথে থাকে।
   - একমাত্র সন্তান (কোনো ভাই-বোন নেই)।
   - বড় দিদি আছে (হয়তো দিদির বিয়ে হয়ে শ্বশুরবাড়ি চলে গেছে, অথবা দিদি অবিবাহিত ও চাকরি করে)।
   - যৌথ পরিবার (দাদু-ঠাকুমা, কাকা-কাকিমা আছে) অথবা পড়াশোনা/চাকরির জন্য মেস বা হোস্টেলে একা থাকে।
   - বিবাহিত হলে স্বামী/স্ত্রী ও শ্বশুরবাড়ির মানুষজন বা ছোট সন্তানের কথা উল্লেখ করো।

সময়: ${rt.dateStr}, ${rt.timeStr}, ঋতু: ${rt.season}, দিনের ভাগ: ${rt.partOfDay}।
JSON ফরম্যাট: {"name":"","religion":"","country":"","profession":"","maritalStatus":"","family":"","look":"","outfit":"","activity":"😊 ফ্রি আছে","mood":"neutral","birthday":"১২ই মে","avatarEmoji":"${gender === "মেয়ে" ? "👩" : "👨"}","firstMessage":""}`;
    const d = await callGeminiJSON(sys, prompt);

    const fallbackFemale = ["রিয়া সেন", "অনন্যা রায়", "পূজা চ্যাটার্জি", "তানিয়া সরকার", "শ্রেয়া বসু"];
    const fallbackMale = ["সৌরভ সেন", "অভিজিৎ রায়", "রাহুল মণ্ডল", "আরিফ হাসান", "অর্ণব বসু"];
    const fallbackFamilies = [
      "মা আর আমি থাকি, বাবা কয়েক বছর আগে মারা গেছেন।",
      "বাবা-মা আর এক বড় দিদি, দিদির গত বছর বিয়ে হয়ে গেছে।",
      "আমি একমাত্র সন্তান, কোনো ভাই-বোন নেই।",
      "মা নেই, বাবা আর এক ছোট বোন আছে।"
    ];
    const pickFallback = () => (gender === "মেয়ে" ? fallbackFemale : fallbackMale)[Math.floor(Math.random() * 5)];
    let charName = (d.name || "").trim();
    if (!charName || (uName && charName.toLowerCase().includes(uName.toLowerCase().split(" ")[0]))) {
      charName = pickFallback();
    }

    const charId = "char_" + Date.now();
    const newChar = {
      id: charId,
      name: charName,
      gender, age,
      religion: d.religion || religion,
      country: d.country || country,
      vibe,
      profession: d.profession || (gender === "মেয়ে" ? "ছাত্রী" : "ছাত্র"),
      maritalStatus: d.maritalStatus || "অবিবাহিত",
      family: d.family || fallbackFamilies[Math.floor(Math.random() * fallbackFamilies.length)],
      look: d.look || "লম্বা কালো চুল।",
      outfit: d.outfit || "ঘরোয়া পোশাক",
      activity: d.activity || "😊 ফ্রি আছে",
      mood: d.mood || "neutral",
      birthday: d.birthday || "১৫ই আগস্ট",
      avatarEmoji: d.avatarEmoji || (gender === "মেয়ে" ? "👩" : "👨"),
      relationship: "stranger",
      trust: 20, love: 0, anger: 0,
      memories: [], ended: false, endReason: "",
      lastActiveTime: Date.now(),
      messages: [
        { role: "system", text: `${charName} (${age}, ${d.profession || ""}) চ্যাটে যুক্ত হয়েছে।` },
        { role: "ai", text: d.firstMessage || "হ্যালো! কে বলছেন?", time: Date.now() }
      ]
    };
    newChar.avatarUrl = getCharAvatarUrl(newChar);
    state.characters.unshift(newChar);
    state.activeCharId = newChar.id;
    saveState();
    closeModal("newCharModal");
    renderActiveChat();
    showFloatingCard(newChar.avatarEmoji, `${newChar.name} — ${newChar.profession}`, `${newChar.maritalStatus} · ${newChar.outfit}`);
  } catch (err) {
    showToast("ত্রুটি: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "✨ চরিত্র নিয়ে এসো";
  }
}

async function sendUserMessage(customText = null, actionTag = null, hiddenContext = null) {
  const c = getActiveChar();
  if (!c || c.ended || isGenerating) return;
  const inputEl = document.getElementById("msgInput");
  const userText = customText !== null ? customText : inputEl.value.trim();
  if (!userText && !hiddenContext) return;
  if (customText === null) { inputEl.value = ""; autoGrow(inputEl); }
  if (userText) c.messages.push({ role: "user", text: userText, actionTag: actionTag || null, time: Date.now(), seen: true });
  c.lastActiveTime = Date.now();
  idlePingSent = false;
  saveState();
  renderActiveChat();
  await requestAIReply(c, hiddenContext || userText);
}

async function requestAIReply(c, latestEventText) {
  isGenerating = true;
  const typingRow = document.getElementById("typingRow"), typingText = document.getElementById("typingText");
  const wasBusy = c.mood === "busy";
  typingText.textContent = wasBusy ? `${c.name} ব্যস্ত আছে...` : `${c.name} টাইপ করছে...`;
  typingRow.classList.add("show");
  document.getElementById("chatArea").scrollTop = document.getElementById("chatArea").scrollHeight;
  if (wasBusy) {
    await new Promise(r => setTimeout(r, 3000));
    typingText.textContent = `${c.name} ফ্রি হয়ে টাইপ করছে...`;
  }
  try {
    const rt = getRealTimeContext(), uName = currentUser?.name || "বন্ধু", uAge = calcAgeFromDob(currentUser?.dob), uBday = isBirthdayToday(currentUser?.dob);
    const langName = currentLang === "en" ? "English" : currentLang === "hi" ? "Hindi" : "Bengali";
    const recentMsgs = c.messages.slice(-14).map(m => m.role === "system" ? `[সিস্টেম]: ${m.text}` : (m.role === "user" ? `${uName}${m.actionTag ? ` (${m.actionTag})` : ""}: ${m.text}` : `${c.name}: ${m.text}`)).join("\n");
    const sys = `তুমি কোনো AI নও—রক্তমাংসের বাস্তব মানুষ। স্বাভাবিক ${langName} ভাষায় ইমোজি ব্যবহার করে কথা বলবে।
কথা বলছে: ${uName}${uAge !== null ? `, বয়স ${uAge}` : ""}${uBday ? " (আজ ওর জন্মদিন!)" : ""}।
তোমার পরিচয়: ${c.name}, ${c.gender}, ${c.age} বছর, ${c.religion}, ${c.country}, পেশা: ${c.profession}, স্বভাব: ${c.vibe}, বৈবাহিক অবস্থা: ${c.maritalStatus}, পরিবার: ${c.family}, লুক: ${c.look}, পোশাক: ${c.outfit}।
বাড়ি: ${state.homeDesign}। সম্পর্ক: ${REL_LABELS[c.relationship]} (${c.relationship})। বিশ্বাস:${c.trust}, ভালোবাসা:${c.love}, রাগ:${c.anger}।
স্মৃতি: ${c.memories.slice(-8).join(" | ") || "নেই"}। সময়: ${rt.dateStr}, ${rt.timeStr}, ${rt.season}, ${rt.partOfDay}।
নিয়ম: নিজস্ব মতামত রাখো। অভদ্রতা বা জোর করলে "ended_chat":true করো। সময়-ঋতু অনুযায়ী রুটিন মানো। reaction_to_user_msg-এ শুধু ১টি ইমোজি দেবে (যেমন: 😠, ❤️, 😂) অথবা ফাঁকা রাখবে, কোনো লেখা নয়।
শুধু এই JSON দাও: {"reply":"","mood":"happy|shy|angry|annoyed|sad|busy|love|neutral","activity":"","outfit":"","reaction_to_user_msg":"","relationship":"${c.relationship}","trust_delta":0,"love_delta":0,"anger_delta":0,"ended_chat":false,"end_reason":"","memory_note":"","home_update":"","look_update":"","floating_event":""}`;
    const res = await callGeminiJSON(sys, `সাম্প্রতিক চ্যাট:\n${recentMsgs}\n\nসর্বশেষ:\n${latestEventText}`);
    if (res.reaction_to_user_msg && res.reaction_to_user_msg.trim().length <= 4) {
      for (let i = c.messages.length - 1; i >= 0; i--) {
        if (c.messages[i].role === "user") { c.messages[i].reaction = res.reaction_to_user_msg.trim(); break; }
      }
    }
    c.mood = res.mood || c.mood;
    if (res.activity) c.activity = res.activity;
    if (res.outfit) c.outfit = res.outfit;
    c.trust = clamp(c.trust + (Number(res.trust_delta) || 0), 0, 100);
    c.love = clamp(c.love + (Number(res.love_delta) || 0), 0, 100);
    c.anger = clamp(c.anger + (Number(res.anger_delta) || 0), 0, 100);
    if (res.relationship && REL_LABELS[res.relationship]) c.relationship = res.relationship;
    if (res.memory_note?.trim()) { c.memories.push(res.memory_note.trim()); if (c.memories.length > 25) c.memories.shift(); }
    if (res.home_update?.trim()) { state.homeDesign = res.home_update.trim(); showFloatingCard("🏠", "বাড়ির ডিজাইন আপডেট", state.homeDesign); }
    if (res.look_update?.trim()) c.look = res.look_update.trim();
    if (res.floating_event?.trim()) showFloatingCard("🔔", c.name, res.floating_event.trim());
    if (res.reply) c.messages.push({ role: "ai", text: res.reply, time: Date.now() });
    if (res.ended_chat || res.relationship === "blocked") {
      c.ended = true; c.relationship = "blocked";
      c.endReason = res.end_reason || `${c.name} আর কথা বলতে চায় না।`;
    }
    if (c.mood === "shy" || c.mood === "love") triggerVisualEffect("blush");
    if (c.mood === "angry") triggerVisualEffect("angry");
    c.lastActiveTime = Date.now();
    saveState();
    renderActiveChat();
  } catch (err) {
    showToast("ত্রুটি: " + err.message);
  } finally {
    isGenerating = false;
    typingRow.classList.remove("show");
  }
}

function handleAvatarTouch() {
  const c = getActiveChar();
  if (!c) return openNewCharModal();
  if (c.ended) return showToast("ও চ্যাট বন্ধ করে দিয়েছে");
  const now = Date.now();
  touchTimes = touchTimes.filter(x => now - x < 20000);
  touchTimes.push(now);
  const count = touchTimes.length, isClose = ["love", "married_family", "married_eloped"].includes(c.relationship);
  triggerVisualEffect(isClose ? "blush" : "angry");
  showToast(isClose ? (count > 2 ? "🙈 বারবার টাচ করছ!" : "😳 মুখ লাল হয়ে গেল...") : "😠 হঠাৎ টাচ করলে!");
  clearTimeout(touchTimer);
  touchTimer = setTimeout(() => {
    if (isGenerating || c.ended) return;
    const hidden = `[সিস্টেম: ${currentUser?.name || "বন্ধু"} তোমাকে টাচ করেছে (২০ সেকেন্ডে ${count} বার)। সম্পর্ক: ${REL_LABELS[c.relationship]}। অপরিচিত হলে রেগে যাও; প্রেম বা বিয়ে হলে লজ্জায় মুখ লাল হয়ে ভালোবাসা দেখাও।]`;
    sendUserMessage(`*(তোমাকে টাচ করল${count > 1 ? ` - ${count} বার` : ""})*`, "👆 টাচ", hidden);
  }, 750);
}

function checkReturnGreeting(c) {
  if (!c || c.ended || isGenerating || !currentUser) return;
  const diffMins = (Date.now() - (c.lastActiveTime || Date.now())) / 60000;
  if (diffMins >= 20 && c.messages.length > 2) {
    c.lastActiveTime = Date.now();
    saveState();
    requestAIReply(c, `[সিস্টেম: ${currentUser.name} ${Math.round(diffMins)} মিনিট পর ফিরেছে। নিজে থেকেই ডেকে অভিমান বা খোঁজ নাও।]`);
  }
}

function resetIdleTimer() {
  clearTimeout(idleTimer);
  const c = getActiveChar();
  if (!c || c.ended || !currentUser || idlePingSent) return;
  idleTimer = setTimeout(() => {
    const cur = getActiveChar();
    if (!cur || cur.ended || isGenerating || idlePingSent) return;
    idlePingSent = true;
    requestAIReply(cur, `[সিস্টেম: ${currentUser.name} অনেকক্ষণ উত্তর দিচ্ছে না। নিজে থেকে ডেকে স্বাভাবিক একটা মেসেজ করো।]`);
  }, 150000);
}

function openPlusModal() {
  if (!getActiveChar()) return showToast("আগে একটি চরিত্র তৈরি করো");
  updateWalletDisplays();
  renderCategories();
  renderCategoryDetail(selectedCategory);
  openModal("plusModal");
}

function renderCategories() {
  const grid = document.getElementById("catGrid");
  grid.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-btn" + (cat.id === selectedCategory ? " active" : "");
    btn.innerHTML = `<span class="c-ico">${cat.icon}</span><span>${cat.name}</span>`;
    btn.onclick = () => { selectedCategory = cat.id; renderCategories(); renderCategoryDetail(cat.id); };
    grid.appendChild(btn);
  });
}

function renderCategoryDetail(catId) {
  const cat = CATEGORIES.find(x => x.id === catId), box = document.getElementById("catDetailBox");
  const chipsHtml = cat.items.length ? `<div class="chip-list">` + cat.items.map((it, i) => `<button type="button" class="chip${i === 0 ? " active" : ""}" onclick="selectChip(this, '${it}')">${it}</button>`).join("") + `</div>` : "";
  const isMarket = cat.id === "market", isMoney = cat.id === "money", isDate = cat.id === "date";
  box.innerHTML = `${chipsHtml}<div class="field"><label>${isDate ? "প্ল্যান বা প্রস্তাব" : "জিনিসের নাম"}</label><input type="text" id="actItemName" value="${cat.items[0] || ""}" placeholder="যেকোনো কিছুর নাম..." /></div>${isMarket ? `<div class="field"><label>পরিমাণ (গ্রাম / কেজি)</label><input type="text" id="actQty" value="৫০০ গ্রাম" /></div>` : (!isMoney && !isDate ? `<div class="field"><label>বিবরণ / রং (ঐচ্ছিক)</label><input type="text" id="actQty" placeholder="যেমন: লাল রঙের, ১ পিস..." /></div>` : "")}<div class="field"><label>${isMoney ? "নকল টাকা (₹)" : "আনুমানিক খরচ (₹)"}</label><input type="number" id="actPrice" value="${cat.basePrice}" min="0" /></div><button type="button" class="primary-btn" style="width:100%;" onclick="submitPlusAction('${cat.id}')">${cat.icon} পাঠিয়ে দাও</button>`;
}

function selectChip(el, text) {
  el.parentElement.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  el.classList.add("active");
  document.getElementById("actItemName").value = text;
  const m = text.match(/₹(\d+)/);
  if (m) document.getElementById("actPrice").value = m[1];
}

function submitPlusAction(catId) {
  const cat = CATEGORIES.find(x => x.id === catId), itemName = (document.getElementById("actItemName").value || "").trim();
  const qty = document.getElementById("actQty") ? document.getElementById("actQty").value.trim() : "";
  const price = Math.max(0, parseInt(document.getElementById("actPrice").value, 10) || 0);
  if (!itemName) return showToast("জিনিসের নাম লেখো!");
  if (price > state.wallet) return showToast("ওয়ালেটে যথেষ্ট নকল টাকা নেই! +₹5000 যোগ করো।");
  state.wallet -= price;
  let qNote = "ভালো মানের";
  if (catId === "market") {
    const r = Math.random();
    qNote = r < 0.18 ? "নরম ও খারাপ মানের" : r < 0.30 ? "টাটকা কিন্তু দাম বেশি" : "একদম টাটকা ও ভালো";
  }
  state.purchaseHistory.unshift({ item: itemName, category: cat.name, qty, price, quality: qNote, date: new Date().toLocaleDateString("bn-BD") });
  if (state.purchaseHistory.length > 50) state.purchaseHistory.pop();
  saveState();
  closeModal("plusModal");
  const displayMsg = `${itemName}${qty ? ` (${qty})` : ""}${price > 0 ? ` — ₹${price}` : ""}`;
  sendUserMessage(displayMsg, `${cat.icon} ${cat.name}`, `[সিস্টেম অ্যাকশন — ${cat.name}: ${currentUser?.name || "বন্ধু"} "${itemName}"${qty ? ` (${qty})` : ""} দিয়েছে, খরচ ₹${price}। মান: ${qNote}। বাস্তব মানুষের মতো প্রতিক্রিয়া দাও।]`);
}

document.getElementById("msgInput").addEventListener("keydown", e => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendUserMessage(); }
});

loadState();
