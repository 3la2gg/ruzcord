const I18N = {
  en: {
    auth_subtitle: "Fast, clean chat for friends on every device.",
    continue_google: "Continue with Google",
    or_email: "or with email",
    sign_in: "Sign In",
    sign_up: "Create Account",
    friends: "Friends",
    direct_messages: "DIRECT MESSAGES",
    text_channels: "TEXT CHANNELS",
    voice_channels: "VOICE CHANNELS",
    add_friend_title: "Add Friend",
    add_friend_desc: "Add friends using their exact username (e.g. r.tx1).",
    send_request: "Add Friend",
    your_username: "YOUR USERNAME",
    copy: "Copy",
    copied: "Copied!",
    all_friends: "ALL FRIENDS",
    send: "Send",
    members: "MEMBERS",
    settings_title: "Settings",
    tab_profile: "Profile Edit",
    tab_account: "Account Info",
    tab_app: "App & Language",
    upload_photo: "Upload Photo",
    remove_photo: "Remove",
    display_name: "Display Name",
    username: "Username",
    email: "Email",
    new_password: "New Password (optional)",
    status_text: "Custom Status / Description",
    presence: "Presence",
    bio: "Bio / About Me",
    avatar_color: "Fallback Avatar Color",
    account_status_title: "Account Status",
    sign_out: "Sign Out",
    language: "Language / اللغة",
    install_title: "Install as App",
    install_desc: "Add Ruzcord to your phone home screen or PC desktop like a native app.",
    install_btn: "Install Ruzcord",
    cancel: "Cancel",
    save: "Save Changes",
    create_server: "Create Server",
    server_name: "Server Name",
    server_icon: "Icon / Emoji (optional)",
    create: "Create",
    create_channel: "Create Channel",
    channel_name: "Channel Name",
    channel_type: "Channel Type",
    demo_mode: "Demo Mode",
    live_mode: "Live Cloud",
    no_friends: "No friends yet. Share your @username or add a friend above!",
    message_btn: "Message",
    empty_channel: "No messages yet. Start the conversation!",
    voice_preview: "Voice channels are coming soon via WebRTC.",
  },
  ar: {
    auth_subtitle: "تطبيق محادثات خفيف وسريع للأصدقاء على كل الأجهزة.",
    continue_google: "المتابعة باستخدام Google",
    or_email: "أو عبر البريد الإلكتروني",
    sign_in: "تسجيل الدخول",
    sign_up: "إنشاء حساب",
    friends: "الأصدقاء",
    direct_messages: "الرسائل الخاصة",
    text_channels: "القنوات النصية",
    voice_channels: "القنوات الصوتية",
    add_friend_title: "إضافة صديق",
    add_friend_desc: "أضف أصدقاءك باستخدام اسم المستخدم مباشرة (مثل r.tx1).",
    send_request: "إضافة صديق",
    your_username: "اسم المستخدم الخاص بك",
    copy: "نسخ",
    copied: "تم النسخ!",
    all_friends: "كل الأصدقاء",
    send: "إرسال",
    members: "الأعضاء",
    settings_title: "الإعدادات",
    tab_profile: "تعديل البروفايل",
    tab_account: "معلومات الحساب",
    tab_app: "التطبيق واللغة",
    upload_photo: "رفع صورة",
    remove_photo: "إزالة",
    display_name: "الاسم المعروض",
    username: "اسم المستخدم (اليوزر)",
    email: "البريد الإلكتروني",
    new_password: "كلمة مرور جديدة (اختياري)",
    status_text: "الحالة / الوصف",
    presence: "حالة التواجد",
    bio: "النبذة (Bio)",
    avatar_color: "لون الصورة الافتراضي",
    account_status_title: "حالة الحساب",
    sign_out: "تسجيل الخروج",
    language: "Language / اللغة",
    install_title: "تثبيت كتطبيق",
    install_desc: "أضف Ruzcord إلى شاشة هاتفك الرئيسية أو سطح المكتب كتطبيق حقيقي.",
    install_btn: "تثبيت Ruzcord",
    cancel: "إلغاء",
    save: "حفظ التغييرات",
    create_server: "إنشاء سيرفر",
    server_name: "اسم السيرفر",
    server_icon: "أيقونة أو إيموجي (اختياري)",
    create: "إنشاء",
    create_channel: "إنشاء قناة",
    channel_name: "اسم القناة",
    channel_type: "نوع القناة",
    demo_mode: "وضع تجريبي",
    live_mode: "متصل سحابياً",
    no_friends: "لا يوجد أصدقاء بعد. شارك @username الخاص بك أو أضف صديقاً من الأعلى!",
    message_btn: "مراسلة",
    empty_channel: "لا توجد رسائل بعد. ابدأ المحادثة الآن!",
    voice_preview: "القنوات الصوتية قريباً عبر WebRTC.",
  },
};

function cleanUsername(val) {
  return (val || "").trim().replace(/^@+/, "").replace(/[#\s]+/g, "");
}

function dmChannelIdFor(a, b) {
  return "dm-" + [a, b].sort().join("-");
}

const fbConfig = window.RUZCORD_FIREBASE_CONFIG || {};
const isFirebaseConfigured = Boolean(fbConfig.apiKey && fbConfig.projectId);

let auth = null;
let db = null;
let fbFns = null;
let unsubMessages = null;

const state = {
  lang: localStorage.getItem("ruzcord_lang") || "en",
  mode: "friends",
  activeServerId: null,
  activeChannelId: null,
  activeDmFriend: null,
  pendingAvatarUrl: undefined,
  deferredPrompt: null,
  profile: JSON.parse(localStorage.getItem("ruzcord_web_profile") || "null") || {
    id: "local-" + Math.random().toString(36).slice(2, 10),
    username: "player",
    display_name: "Player",
    avatar_color: "#5865f2",
    avatar_url: null,
    bio: "",
    custom_status: "",
    presence: "online",
    email: "",
  },
  servers: [
    {
      id: "ruzcord-hq",
      name: "Ruzcord HQ",
      icon: "R",
      channels: [
        { id: "ch-general", name: "general", kind: "text" },
        { id: "ch-hangout", name: "hangout", kind: "text" },
        { id: "ch-voice", name: "Voice Lounge", kind: "voice" },
      ],
    },
  ],
  friends: JSON.parse(localStorage.getItem("ruzcord_web_friends") || "[]"),
  members: [],
  messagesByChannel: {},
};

const els = {
  authScreen: document.getElementById("authScreen"),
  authGoogleBtn: document.getElementById("authGoogleBtn"),
  authEmailForm: document.getElementById("authEmailForm"),
  authRegisterBtn: document.getElementById("authRegisterBtn"),
  authEmailInput: document.getElementById("authEmailInput"),
  authPasswordInput: document.getElementById("authPasswordInput"),
  authUsernameInput: document.getElementById("authUsernameInput"),
  authFeedback: document.getElementById("authFeedback"),
  appShell: document.querySelector(".app-shell"),
  backdrop: document.getElementById("drawerBackdrop"),
  homeBtn: document.getElementById("homeBtn"),
  serversList: document.getElementById("serversList"),
  sidebarTitle: document.getElementById("sidebarTitle"),
  sidebarActionBtn: document.getElementById("sidebarActionBtn"),
  friendsSidebarBody: document.getElementById("friendsSidebarBody"),
  serverSidebarBody: document.getElementById("serverSidebarBody"),
  openFriendsTabBtn: document.getElementById("openFriendsTabBtn"),
  dmList: document.getElementById("dmList"),
  textChannels: document.getElementById("textChannels"),
  voiceChannels: document.getElementById("voiceChannels"),
  headerIcon: document.getElementById("headerIcon"),
  activeTitle: document.getElementById("activeTitle"),
  connPill: document.getElementById("connPill"),
  connText: document.getElementById("connText"),
  friendsView: document.getElementById("friendsView"),
  chatView: document.getElementById("chatView"),
  addFriendForm: document.getElementById("addFriendForm"),
  friendTargetInput: document.getElementById("friendTargetInput"),
  addFriendFeedback: document.getElementById("addFriendFeedback"),
  myUsernameChip: document.getElementById("myUsernameChip"),
  copyUsernameBtn: document.getElementById("copyUsernameBtn"),
  friendsCount: document.getElementById("friendsCount"),
  friendsListMain: document.getElementById("friendsListMain"),
  messagesContainer: document.getElementById("messagesContainer"),
  messageForm: document.getElementById("messageForm"),
  messageInput: document.getElementById("messageInput"),
  membersList: document.getElementById("membersList"),
  onlineCount: document.getElementById("onlineCount"),
  selfAvatar: document.getElementById("selfAvatar"),
  selfPresenceDot: document.getElementById("selfPresenceDot"),
  selfName: document.getElementById("selfName"),
  selfSub: document.getElementById("selfSub"),
  settingsDialog: document.getElementById("settingsDialog"),
  settingsForm: document.getElementById("settingsForm"),
  previewAvatar: document.getElementById("previewAvatar"),
  previewDisplayName: document.getElementById("previewDisplayName"),
  previewUsername: document.getElementById("previewUsername"),
  previewBio: document.getElementById("previewBio"),
  avatarFileInput: document.getElementById("avatarFileInput"),
  uploadAvatarBtn: document.getElementById("uploadAvatarBtn"),
  clearAvatarBtn: document.getElementById("clearAvatarBtn"),
  displayNameInput: document.getElementById("displayNameInput"),
  usernameInput: document.getElementById("usernameInput"),
  emailInput: document.getElementById("emailInput"),
  newPasswordInput: document.getElementById("newPasswordInput"),
  accountFeedback: document.getElementById("accountFeedback"),
  accountStatusText: document.getElementById("accountStatusText"),
  signOutBtn: document.getElementById("signOutBtn"),
  statusInput: document.getElementById("statusInput"),
  presenceInput: document.getElementById("presenceInput"),
  bioInput: document.getElementById("bioInput"),
  avatarColorInput: document.getElementById("avatarColorInput"),
  languageSelect: document.getElementById("languageSelect"),
  installPwaBtn: document.getElementById("installPwaBtn"),
  serverDialog: document.getElementById("serverDialog"),
  serverForm: document.getElementById("serverForm"),
  channelDialog: document.getElementById("channelDialog"),
  channelForm: document.getElementById("channelForm"),
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  els.connPill.className = `conn-pill ${isFirebaseConfigured ? "online" : "offline"}`;
  els.connText.textContent = isFirebaseConfigured ? t("live_mode") : t("demo_mode");
  if (state.mode === "friends") {
    els.sidebarTitle.textContent = t("friends");
    els.activeTitle.textContent = t("friends");
  }
}

function paintAvatar(el, name, color, url) {
  if (url) {
    el.style.backgroundImage = `url(${url})`;
    el.style.backgroundColor = color || "#5865f2";
    el.textContent = "";
  } else {
    el.style.backgroundImage = "";
    el.style.backgroundColor = color || "#5865f2";
    el.textContent = (name || "?").trim().charAt(0).toUpperCase();
  }
}

function formatTime(ms) {
  try {
    return new Date(ms).toLocaleTimeString(state.lang === "ar" ? "ar-SA" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch { return ""; }
}

function renderSelf() {
  els.selfName.textContent = state.profile.display_name || state.profile.username;
  els.selfSub.textContent = state.profile.custom_status || `@${state.profile.username}`;
  els.selfPresenceDot.className = `presence-badge ${state.profile.presence || "online"}`;
  paintAvatar(els.selfAvatar, state.profile.display_name, state.profile.avatar_color, state.profile.avatar_url);
  els.myUsernameChip.textContent = `@${state.profile.username}`;
}

function renderServers() {
  els.homeBtn.classList.toggle("active", state.mode === "friends" || state.mode === "dm");
  els.serversList.innerHTML = "";
  state.servers.forEach((srv) => {
    const btn = document.createElement("button");
    btn.className = "server-btn" + (state.mode === "server" && state.activeServerId === srv.id ? " active" : "");
    btn.title = srv.name;
    btn.textContent = srv.icon || srv.name.charAt(0).toUpperCase();
    btn.addEventListener("click", () => {
      state.mode = "server";
      state.activeServerId = srv.id;
      const first = (srv.channels || []).find((c) => c.kind === "text") || (srv.channels || [])[0];
      state.activeChannelId = first ? first.id : null;
      renderAll();
      if (state.activeChannelId) subscribeMessages(state.activeChannelId);
    });
    els.serversList.appendChild(btn);
  });
}

function renderSidebar() {
  if (state.mode === "server") {
    els.friendsSidebarBody.classList.add("hidden");
    els.serverSidebarBody.classList.remove("hidden");
    const srv = state.servers.find((s) => s.id === state.activeServerId);
    if (!srv) return;
    els.sidebarTitle.textContent = srv.name;
    els.textChannels.innerHTML = "";
    els.voiceChannels.innerHTML = "";
    (srv.channels || []).forEach((ch) => {
      const btn = document.createElement("button");
      btn.className = "channel-item" + (ch.id === state.activeChannelId ? " active" : "");
      btn.textContent = `${ch.kind === "voice" ? "🔊" : "#"} ${ch.name}`;
      btn.addEventListener("click", () => {
        state.activeChannelId = ch.id;
        closeDrawers();
        renderSidebar();
        renderMain();
        if (ch.kind === "text") subscribeMessages(ch.id);
      });
      (ch.kind === "voice" ? els.voiceChannels : els.textChannels).appendChild(btn);
    });
  } else {
    els.friendsSidebarBody.classList.remove("hidden");
    els.serverSidebarBody.classList.add("hidden");
    els.sidebarTitle.textContent = t("friends");
    els.openFriendsTabBtn.classList.toggle("active", state.mode === "friends");
    els.dmList.innerHTML = "";
    state.friends.forEach((f) => {
      const btn = document.createElement("button");
      btn.className =
        "channel-item" + (state.mode === "dm" && state.activeDmFriend && state.activeDmFriend.id === f.id ? " active" : "");
      const av = document.createElement("div");
      av.className = "user-avatar";
      av.style.width = "26px";
      av.style.height = "26px";
      av.style.fontSize = "11px";
      paintAvatar(av, f.display_name, f.avatar_color, f.avatar_url);
      const span = document.createElement("span");
      span.textContent = f.display_name || f.username;
      btn.appendChild(av);
      btn.appendChild(span);
      btn.addEventListener("click", () => openDM(f));
      els.dmList.appendChild(btn);
    });
  }
}

function openDM(friend) {
  state.mode = "dm";
  state.activeDmFriend = friend;
  state.activeChannelId = dmChannelIdFor(state.profile.id, friend.id);
  closeDrawers();
  renderAll();
  subscribeMessages(state.activeChannelId);
}

function renderFriendsMain() {
  els.friendsCount.textContent = String(state.friends.length);
  els.friendsListMain.innerHTML = "";
  if (state.friends.length === 0) {
    const empty = document.createElement("div");
    empty.className = "muted";
    empty.style.padding = "12px 4px";
    empty.textContent = t("no_friends");
    els.friendsListMain.appendChild(empty);
    return;
  }
  state.friends.forEach((f) => {
    const card = document.createElement("div");
    card.className = "friend-card";
    const info = document.createElement("div");
    info.className = "friend-info";
    const av = document.createElement("div");
    av.className = "user-avatar";
    paintAvatar(av, f.display_name, f.avatar_color, f.avatar_url);
    const meta = document.createElement("div");
    const name = document.createElement("div");
    name.className = "member-name";
    name.textContent = `${f.display_name} (@${f.username})`;
    const sub = document.createElement("div");
    sub.className = "member-status";
    sub.textContent = f.custom_status || f.bio || f.presence || "online";
    meta.appendChild(name);
    meta.appendChild(sub);
    info.appendChild(av);
    info.appendChild(meta);

    const msgBtn = document.createElement("button");
    msgBtn.className = "btn primary";
    msgBtn.textContent = t("message_btn");
    msgBtn.addEventListener("click", () => openDM(f));
    card.appendChild(info);
    card.appendChild(msgBtn);
    els.friendsListMain.appendChild(card);
  });
}

function renderMain() {
  if (state.mode === "friends") {
    els.friendsView.classList.remove("hidden");
    els.chatView.classList.add("hidden");
    els.headerIcon.textContent = "👥";
    els.activeTitle.textContent = t("friends");
    renderFriendsMain();
    return;
  }
  els.friendsView.classList.add("hidden");
  els.chatView.classList.remove("hidden");

  if (state.mode === "dm" && state.activeDmFriend) {
    els.headerIcon.textContent = "@";
    els.activeTitle.textContent = state.activeDmFriend.display_name;
    els.messageInput.disabled = false;
    els.messageInput.placeholder = `Message @${state.activeDmFriend.display_name}...`;
    renderMessages(state.activeChannelId, false);
    return;
  }
  const srv = state.servers.find((s) => s.id === state.activeServerId);
  const ch = (srv?.channels || []).find((c) => c.id === state.activeChannelId);
  if (!ch) return;
  els.headerIcon.textContent = ch.kind === "voice" ? "🔊" : "#";
  els.activeTitle.textContent = ch.name;
  els.messageInput.disabled = ch.kind === "voice";
  els.messageInput.placeholder = ch.kind === "voice" ? t("voice_preview") : `Message #${ch.name}...`;
  renderMessages(ch.id, ch.kind === "voice");
}

function renderMessages(channelId, isVoice) {
  els.messagesContainer.innerHTML = "";
  if (isVoice) {
    const box = document.createElement("div");
    box.className = "empty-state";
    box.textContent = `🔊 ${t("voice_preview")}`;
    els.messagesContainer.appendChild(box);
    return;
  }
  const list = state.messagesByChannel[channelId] || [];
  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = t("empty_channel");
    els.messagesContainer.appendChild(empty);
    return;
  }
  list.forEach((msg) => {
    const row = document.createElement("div");
    row.className = "msg-row";
    const av = document.createElement("div");
    av.className = "msg-avatar";
    paintAvatar(av, msg.author, msg.avatar_color, msg.avatar_url);
    const body = document.createElement("div");
    body.className = "msg-body";
    const hdr = document.createElement("div");
    hdr.className = "msg-header";
    const author = document.createElement("span");
    author.className = "msg-author";
    author.textContent = msg.author;
    const time = document.createElement("span");
    time.className = "msg-time";
    time.textContent = formatTime(msg.created_at || Date.now());
    const text = document.createElement("div");
    text.className = "msg-text";
    text.textContent = msg.content;
    hdr.appendChild(author);
    hdr.appendChild(time);
    body.appendChild(hdr);
    body.appendChild(text);
    row.appendChild(av);
    row.appendChild(body);
    els.messagesContainer.appendChild(row);
  });
  els.messagesContainer.scrollTop = els.messagesContainer.scrollHeight;
}

function renderMembers() {
  const list = state.members.length > 0 ? state.members : [state.profile];
  els.onlineCount.textContent = String(list.length);
  els.membersList.innerHTML = "";
  list.forEach((u) => {
    const item = document.createElement("div");
    item.className = "member-item";
    const av = document.createElement("div");
    av.className = "user-avatar";
    av.style.width = "30px";
    av.style.height = "30px";
    av.style.fontSize = "12px";
    paintAvatar(av, u.display_name || u.username, u.avatar_color, u.avatar_url);
    const text = document.createElement("div");
    text.className = "member-text";
    const nm = document.createElement("div");
    nm.className = "member-name";
    nm.textContent = u.display_name || u.username;
    const st = document.createElement("div");
    st.className = "member-status";
    st.textContent = u.custom_status || `@${u.username}`;
    text.appendChild(nm);
    text.appendChild(st);
    item.appendChild(av);
    item.appendChild(text);
    els.membersList.appendChild(item);
  });
}

function renderAll() {
  renderSelf();
  renderServers();
  renderSidebar();
  renderMain();
  renderMembers();
}

function closeDrawers() {
  els.appShell.classList.remove("drawer-open", "members-open");
  document.getElementById("membersSidebar").classList.remove("open");
}

function subscribeMessages(channelId) {
  if (!db || !fbFns) {
    renderMain();
    return;
  }
  if (unsubMessages) { unsubMessages(); unsubMessages = null; }
  const q = fbFns.query(
    fbFns.collection(db, "messages", channelId, "items"),
    fbFns.orderBy("created_at", "asc"),
    fbFns.limit(100)
  );
  unsubMessages = fbFns.onSnapshot(q, (snap) => {
    state.messagesByChannel[channelId] = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (state.activeChannelId === channelId) renderMain();
  });
}

async function ensureSeedServer() {
  if (!db || !fbFns) return;
  const sref = fbFns.doc(db, "servers", "ruzcord-hq");
  const snap = await fbFns.getDoc(sref);
  if (!snap.exists()) {
    await fbFns.setDoc(sref, { name: "Ruzcord HQ", icon: "R", created_at: Date.now() });
    await fbFns.setDoc(fbFns.doc(db, "servers", "ruzcord-hq", "channels", "ch-general"), { name: "general", kind: "text", created_at: Date.now() });
    await fbFns.setDoc(fbFns.doc(db, "servers", "ruzcord-hq", "channels", "ch-hangout"), { name: "hangout", kind: "text", created_at: Date.now() + 1 });
  }
}

async function loadCloudData() {
  if (!db || !fbFns) return;
  await ensureSeedServer();

  fbFns.onSnapshot(fbFns.collection(db, "users"), (snap) => {
    state.members = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    renderMembers();
  });

  fbFns.onSnapshot(fbFns.collection(db, "friendships", state.profile.id, "list"), (snap) => {
    state.friends = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    renderSidebar();
    renderFriendsMain();
  });

  fbFns.onSnapshot(fbFns.query(fbFns.collection(db, "servers"), fbFns.orderBy("created_at", "asc")), async (snap) => {
    const list = [];
    for (const d of snap.docs) {
      const chSnap = await fbFns.getDocs(fbFns.query(fbFns.collection(db, "servers", d.id, "channels"), fbFns.orderBy("created_at", "asc")));
      list.push({ id: d.id, ...d.data(), channels: chSnap.docs.map((c) => ({ id: c.id, ...c.data() })) });
    }
    state.servers = list;
    renderServers();
    renderSidebar();
  });
}

async function initFirebaseIfConfigured() {
  if (!isFirebaseConfigured) return;
  try {
    const appMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js");
    const authMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js");
    const fsMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");

    const app = appMod.initializeApp(fbConfig);
    auth = authMod.getAuth(app);
    db = fsMod.getFirestore(app);
    fbFns = { ...authMod, ...fsMod };

    els.signOutBtn.classList.remove("hidden");
    els.accountStatusText.textContent = "Connected to Firebase Cloud (24/7 Free Tier).";

    authMod.onAuthStateChanged(auth, async (user) => {
      if (!user) {
        els.authScreen.classList.remove("hidden");
        return;
      }
      els.authScreen.classList.add("hidden");
      const uref = fsMod.doc(db, "users", user.uid);
      const usnap = await fsMod.getDoc(uref);
      if (usnap.exists()) {
        state.profile = { id: user.uid, ...usnap.data() };
      } else {
        const defaultUser = cleanUsername((user.email || user.displayName || "user").split("@")[0]) || "user";
        state.profile = {
          id: user.uid,
          username: defaultUser,
          display_name: user.displayName || defaultUser,
          avatar_color: "#5865f2",
          avatar_url: user.photoURL || null,
          bio: "",
          custom_status: "",
          presence: "online",
          email: user.email || "",
        };
        await fsMod.setDoc(uref, state.profile);
      }
      renderAll();
      await loadCloudData();
    });
  } catch (err) {
    console.error("Firebase init failed:", err);
  }
}

// Auth Handlers
els.authGoogleBtn.addEventListener("click", async () => {
  if (!auth || !fbFns) return;
  try {
    const provider = new fbFns.GoogleAuthProvider();
    await fbFns.signInWithPopup(auth, provider);
  } catch (e) {
    els.authFeedback.textContent = e.message || "Google sign-in failed.";
  }
});

els.authEmailForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!auth || !fbFns) return;
  els.authFeedback.textContent = "";
  try {
    await fbFns.signInWithEmailAndPassword(auth, els.authEmailInput.value.trim(), els.authPasswordInput.value);
  } catch (err) {
    els.authFeedback.textContent = err.message;
  }
});

els.authRegisterBtn.addEventListener("click", async () => {
  if (!auth || !fbFns) return;
  els.authFeedback.textContent = "";
  try {
    const cred = await fbFns.createUserWithEmailAndPassword(auth, els.authEmailInput.value.trim(), els.authPasswordInput.value);
    const uname = cleanUsername(els.authUsernameInput.value) || cleanUsername(els.authEmailInput.value.split("@")[0]) || "user";
    await fbFns.setDoc(fbFns.doc(db, "users", cred.user.uid), {
      username: uname,
      display_name: uname,
      avatar_color: "#5865f2",
      avatar_url: null,
      bio: "",
      custom_status: "",
      presence: "online",
      email: cred.user.email || "",
    });
  } catch (err) {
    els.authFeedback.textContent = err.message;
  }
});

els.signOutBtn.addEventListener("click", async () => {
  if (auth && fbFns) {
    els.settingsDialog.close();
    await fbFns.signOut(auth);
  }
});

// UI Handlers
els.homeBtn.addEventListener("click", () => { state.mode = "friends"; closeDrawers(); renderAll(); });
els.openFriendsTabBtn.addEventListener("click", () => { state.mode = "friends"; closeDrawers(); renderAll(); });
els.sidebarActionBtn.addEventListener("click", () => {
  if (state.mode === "server") {
    document.getElementById("newChannelName").value = "";
    els.channelDialog.showModal();
  } else {
    state.mode = "friends";
    renderAll();
    els.friendTargetInput.focus();
  }
});
document.getElementById("addServerBtn").addEventListener("click", () => {
  document.getElementById("newServerName").value = "";
  document.getElementById("newServerIcon").value = "";
  els.serverDialog.showModal();
});
document.getElementById("menuToggleBtn").addEventListener("click", () => {
  els.appShell.classList.toggle("drawer-open");
  document.getElementById("membersSidebar").classList.remove("open");
  els.appShell.classList.remove("members-open");
});
document.getElementById("membersToggleBtn").addEventListener("click", () => {
  const sb = document.getElementById("membersSidebar");
  const open = !sb.classList.contains("open");
  closeDrawers();
  if (open) { sb.classList.add("open"); els.appShell.classList.add("members-open"); }
});
els.backdrop.addEventListener("click", closeDrawers);

els.copyUsernameBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(state.profile.username); } catch {}
  els.copyUsernameBtn.textContent = t("copied");
  setTimeout(() => { els.copyUsernameBtn.textContent = t("copy"); }, 1400);
});

// Add Friend
els.addFriendForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const target = cleanUsername(els.friendTargetInput.value);
  if (!target) return;
  els.addFriendFeedback.className = "feedback";
  els.addFriendFeedback.textContent = "";

  if (db && fbFns) {
    const q = fbFns.query(fbFns.collection(db, "users"), fbFns.where("username", "==", target));
    const snap = await fbFns.getDocs(q);
    if (snap.empty) {
      els.addFriendFeedback.className = "feedback err";
      els.addFriendFeedback.textContent = `User @${target} not found.`;
      return;
    }
    const fdoc = snap.docs[0];
    if (fdoc.id === state.profile.id) {
      els.addFriendFeedback.className = "feedback err";
      els.addFriendFeedback.textContent = "You cannot add yourself.";
      return;
    }
    const fdata = fdoc.data();
    await fbFns.setDoc(fbFns.doc(db, "friendships", state.profile.id, "list", fdoc.id), fdata);
    await fbFns.setDoc(fbFns.doc(db, "friendships", fdoc.id, "list", state.profile.id), state.profile);
    els.addFriendFeedback.textContent = `Added ${fdata.display_name || fdata.username}!`;
    els.friendTargetInput.value = "";
  } else {
    state.friends.push({
      id: "local-" + Date.now(),
      username: target,
      display_name: target,
      avatar_color: "#23a55a",
      avatar_url: null,
      bio: "",
      custom_status: "",
      presence: "online",
    });
    localStorage.setItem("ruzcord_web_friends", JSON.stringify(state.friends));
    els.addFriendFeedback.textContent = `Added @${target} (Demo Mode).`;
    els.friendTargetInput.value = "";
    renderSidebar();
    renderFriendsMain();
  }
});

// Send message
els.messageForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const content = els.messageInput.value.trim();
  if (!content || !state.activeChannelId) return;
  const payload = {
    author_id: state.profile.id,
    author: state.profile.display_name || state.profile.username,
    avatar_color: state.profile.avatar_color || "#5865f2",
    avatar_url: state.profile.avatar_url || null,
    content,
    created_at: Date.now(),
  };
  els.messageInput.value = "";

  if (db && fbFns) {
    await fbFns.addDoc(fbFns.collection(db, "messages", state.activeChannelId, "items"), payload);
  } else {
    if (!state.messagesByChannel[state.activeChannelId]) state.messagesByChannel[state.activeChannelId] = [];
    state.messagesByChannel[state.activeChannelId].push(payload);
    renderMain();
  }
});

// Settings
function openSettings() {
  state.pendingAvatarUrl = state.profile.avatar_url;
  els.displayNameInput.value = state.profile.display_name || state.profile.username;
  els.usernameInput.value = state.profile.username;
  els.emailInput.value = state.profile.email || "";
  els.newPasswordInput.value = "";
  els.accountFeedback.textContent = "";
  els.statusInput.value = state.profile.custom_status || "";
  els.presenceInput.value = state.profile.presence || "online";
  els.bioInput.value = state.profile.bio || "";
  els.avatarColorInput.value = state.profile.avatar_color || "#5865f2";
  els.languageSelect.value = state.lang;
  updatePreview();
  els.settingsDialog.showModal();
}

function updatePreview() {
  const dn = els.displayNameInput.value.trim() || els.usernameInput.value.trim() || "User";
  const un = cleanUsername(els.usernameInput.value) || "user";
  els.previewDisplayName.textContent = dn;
  els.previewUsername.textContent = `@${un}`;
  els.previewBio.textContent = els.bioInput.value.trim();
  paintAvatar(els.previewAvatar, dn, els.avatarColorInput.value, state.pendingAvatarUrl);
}

document.getElementById("settingsBtn").addEventListener("click", openSettings);
document.getElementById("selfProfileTrigger").addEventListener("click", openSettings);
document.getElementById("selfProfileMeta").addEventListener("click", openSettings);
[els.displayNameInput, els.usernameInput, els.bioInput, els.avatarColorInput].forEach((el) => el.addEventListener("input", updatePreview));

els.uploadAvatarBtn.addEventListener("click", () => els.avatarFileInput.click());
els.avatarFileInput.addEventListener("change", () => {
  const file = els.avatarFileInput.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 160; c.height = 160;
      const ctx = c.getContext("2d");
      const m = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 160, 160);
      state.pendingAvatarUrl = c.toDataURL("image/jpeg", 0.85);
      updatePreview();
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});
els.clearAvatarBtn.addEventListener("click", () => { state.pendingAvatarUrl = null; els.avatarFileInput.value = ""; updatePreview(); });

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

els.settingsForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  state.profile.display_name = els.displayNameInput.value.trim() || "User";
  state.profile.username = cleanUsername(els.usernameInput.value) || "user";
  state.profile.email = els.emailInput.value.trim();
  state.profile.custom_status = els.statusInput.value.trim();
  state.profile.presence = els.presenceInput.value || "online";
  state.profile.bio = els.bioInput.value.trim();
  state.profile.avatar_color = els.avatarColorInput.value || "#5865f2";
  if (state.pendingAvatarUrl !== undefined) state.profile.avatar_url = state.pendingAvatarUrl;

  state.lang = els.languageSelect.value === "ar" ? "ar" : "en";
  localStorage.setItem("ruzcord_lang", state.lang);
  localStorage.setItem("ruzcord_web_profile", JSON.stringify(state.profile));

  if (db && fbFns && auth?.currentUser) {
    await fbFns.setDoc(fbFns.doc(db, "users", state.profile.id), state.profile, { merge: true });
    if (els.newPasswordInput.value.length >= 6) {
      try { await fbFns.updatePassword(auth.currentUser, els.newPasswordInput.value); }
      catch (err) { els.accountFeedback.className = "feedback err"; els.accountFeedback.textContent = err.message; return; }
    }
  }
  applyLanguage();
  renderAll();
  els.settingsDialog.close();
});

document.querySelectorAll("[data-close]").forEach((btn) => btn.addEventListener("click", () => document.getElementById(btn.dataset.close).close()));

els.serverForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("newServerName").value.trim();
  const icon = document.getElementById("newServerIcon").value.trim() || name.charAt(0).toUpperCase();
  if (!name) return;
  if (db && fbFns) {
    const sref = await fbFns.addDoc(fbFns.collection(db, "servers"), { name, icon, created_at: Date.now() });
    await fbFns.setDoc(fbFns.doc(db, "servers", sref.id, "channels", "general"), { name: "general", kind: "text", created_at: Date.now() });
  } else {
    state.servers.push({ id: "local-" + Date.now(), name, icon, channels: [{ id: "ch-" + Date.now(), name: "general", kind: "text" }] });
    renderServers();
  }
  els.serverDialog.close();
});

els.channelForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("newChannelName").value.trim().replace(/\s+/g, "-");
  const kind = document.getElementById("newChannelKind").value;
  if (!name || !state.activeServerId) return;
  if (db && fbFns) {
    await fbFns.addDoc(fbFns.collection(db, "servers", state.activeServerId, "channels"), { name, kind, created_at: Date.now() });
  } else {
    const srv = state.servers.find((s) => s.id === state.activeServerId);
    if (srv) srv.channels.push({ id: "ch-" + Date.now(), name, kind });
    renderSidebar();
  }
  els.channelDialog.close();
});

// PWA install & Service Worker
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  state.deferredPrompt = e;
  els.installPwaBtn.classList.remove("hidden");
});
els.installPwaBtn.addEventListener("click", async () => {
  if (!state.deferredPrompt) return;
  state.deferredPrompt.prompt();
  state.deferredPrompt = null;
  els.installPwaBtn.classList.add("hidden");
});
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

applyLanguage();
renderAll();
initFirebaseIfConfigured();
