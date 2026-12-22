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
    add_friend_title: "ADD FRIEND",
    add_friend_desc: "You can add friends with their exact Ruzcord username.",
    send_request: "Add Friend",
    your_username: "Your username",
    copy: "Copy",
    copied: "Copied!",
    all_friends: "ALL FRIENDS",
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
    bio: "ABOUT ME",
    avatar_color: "Accent & Fallback Avatar Color",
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
    live_mode: "Connected",
    no_friends: "No friends yet. Share your @username or add a friend above!",
    message_btn: "Message",
    empty_title: "Welcome to the start of the chat!",
    empty_channel: "Send the first message below.",
    voice_connected: "Voice Connected",
    voice_hint: "Click Join Voice to talk with friends directly in your browser using WebRTC.",
    join_voice: "Join Voice",
    leave_voice: "Leave",
    mute: "Mute",
    unmute: "Unmute",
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
    voice_channels: "الرومات الصوتية",
    add_friend_title: "إضافة صديق",
    add_friend_desc: "أضف أصدقاءك باستخدام اسم المستخدم مباشرة (مثل r.tx1).",
    send_request: "إضافة صديق",
    your_username: "اسم المستخدم الخاص بك",
    copy: "نسخ",
    copied: "تم النسخ!",
    all_friends: "كل الأصدقاء",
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
    bio: "نبذة عني",
    avatar_color: "لون البروفايل والصورة الافتراضية",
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
    create_channel: "إنشاء قناة / روم",
    channel_name: "اسم القناة",
    channel_type: "النوع",
    demo_mode: "وضع تجريبي",
    live_mode: "متصل",
    no_friends: "لا يوجد أصدقاء بعد. شارك @username الخاص بك أو أضف صديقاً من الأعلى!",
    message_btn: "مراسلة",
    empty_title: "بداية المحادثة!",
    empty_channel: "اكتب أول رسالة بالأسفل.",
    voice_connected: "متصل بالصوت",
    voice_hint: "اضغط انضمام للصوت للتحدث مع أصدقائك مباشرة من المتصفح عبر WebRTC.",
    join_voice: "انضمام للصوت",
    leave_voice: "خروج",
    mute: "كتم",
    unmute: "فتح المايك",
  },
};

const SVG_HASH = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg>`;
const SVG_SPEAKER = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
const QUICK_REACTIONS = ["👍", "❤️", "😂"];
const ICE_SERVERS = [{ urls: "stun:stun.l.google.com:19302" }];

function cleanUsername(val) {
  return (val || "")
    .trim()
    .toLowerCase()
    .replace(/^@+/, "")
    .replace(/[^a-z0-9._-]+/g, "")
    .slice(0, 32);
}

async function isUsernameAvailable(uname, uid = null) {
  if (!db || !fbFns) return true;
  const clean = cleanUsername(uname);
  if (clean.length < 2) return false;
  const snap = await fbFns.getDoc(fbFns.doc(db, "usernames", clean));
  if (!snap.exists()) return true;
  return uid ? snap.data()?.uid === uid : false;
}

async function reserveUsername(newUname, uid, oldUname = null) {
  const cleanNew = cleanUsername(newUname);
  const cleanOld = oldUname ? cleanUsername(oldUname) : null;
  if (cleanNew.length < 2) throw new Error("USERNAME_INVALID");
  if (!db || !fbFns) return cleanNew;

  await fbFns.runTransaction(db, async (tx) => {
    const newRef = fbFns.doc(db, "usernames", cleanNew);
    const newSnap = await tx.get(newRef);
    if (newSnap.exists() && newSnap.data()?.uid !== uid) {
      throw new Error("USERNAME_TAKEN");
    }
    if (cleanOld && cleanOld !== cleanNew) {
      const oldRef = fbFns.doc(db, "usernames", cleanOld);
      const oldSnap = await tx.get(oldRef);
      if (oldSnap.exists() && oldSnap.data()?.uid === uid) {
        tx.delete(oldRef);
      }
    }
    if (!newSnap.exists()) {
      tx.set(newRef, { uid, username: cleanNew, created_at: Date.now() });
    }
  });
  return cleanNew;
}

async function pickUniqueUsername(baseName, uid) {
  let base = cleanUsername(baseName);
  if (base.length < 2) base = "user";
  for (let i = 0; i < 20; i++) {
    const candidate = i === 0 ? base : `${base.slice(0, 26)}_${i === 1 ? 2 : Math.floor(100 + Math.random() * 900)}`;
    try {
      return await reserveUsername(candidate, uid, null);
    } catch (err) {
      if (err?.message !== "USERNAME_TAKEN") throw err;
    }
  }
  return await reserveUsername(`${base.slice(0, 20)}_${Date.now().toString().slice(-6)}`, uid, null);
}

function dmChannelIdFor(a, b) {
  return "dm-" + [a, b].sort().join("-");
}

function formatDayLabel(ms, lang) {
  const d = new Date(ms);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return lang === "ar" ? "اليوم" : "Today";
  return d.toLocaleDateString(lang === "ar" ? "ar-SA" : "en-US", { month: "short", day: "numeric", year: "numeric" });
}

const fbConfig = window.RUZCORD_FIREBASE_CONFIG || {};
const isFirebaseConfigured = Boolean(fbConfig.apiKey && fbConfig.projectId);

let auth = null;
let db = null;
let fbFns = null;
let unsubMessages = null;
let unsubVoiceRoom = null;
let unsubVoiceSignals = null;
let localStream = null;
const peerConnections = {};

const state = {
  lang: localStorage.getItem("ruzcord_lang") || "en",
  mode: "friends", // "friends" | "dm" | "server"
  activeServerId: null,
  activeChannelId: null,
  activeChannelKind: "text",
  activeDmFriend: null,
  pendingAvatarUrl: undefined,
  deferredPrompt: null,
  muted: false,
  deafened: false,
  joinedVoiceRoomId: null,
  joinedVoiceRoomName: "",
  voicePeers: {},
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
  homeRailItem: document.getElementById("homeRailItem"),
  homeBtn: document.getElementById("homeBtn"),
  serversList: document.getElementById("serversList"),
  sidebarTitle: document.getElementById("sidebarTitle"),
  sidebarMenuBtn: document.getElementById("sidebarMenuBtn"),
  friendsSidebarBody: document.getElementById("friendsSidebarBody"),
  serverSidebarBody: document.getElementById("serverSidebarBody"),
  openFriendsTabBtn: document.getElementById("openFriendsTabBtn"),
  dmList: document.getElementById("dmList"),
  textChannels: document.getElementById("textChannels"),
  voiceChannels: document.getElementById("voiceChannels"),
  headerIcon: document.getElementById("headerIcon"),
  activeTitle: document.getElementById("activeTitle"),
  activeSubtitle: document.getElementById("activeSubtitle"),
  connPill: document.getElementById("connPill"),
  connText: document.getElementById("connText"),
  friendsView: document.getElementById("friendsView"),
  voiceView: document.getElementById("voiceView"),
  voiceRoomTitle: document.getElementById("voiceRoomTitle"),
  voiceParticipantsGrid: document.getElementById("voiceParticipantsGrid"),
  joinVoiceBtn: document.getElementById("joinVoiceBtn"),
  stageMuteBtn: document.getElementById("stageMuteBtn"),
  stageLeaveBtn: document.getElementById("stageLeaveBtn"),
  voiceFeedback: document.getElementById("voiceFeedback"),
  remoteAudioContainer: document.getElementById("remoteAudioContainer"),
  voiceStatusBar: document.getElementById("voiceStatusBar"),
  voiceConnectedRoom: document.getElementById("voiceConnectedRoom"),
  disconnectVoiceBtn: document.getElementById("disconnectVoiceBtn"),
  muteBtn: document.getElementById("muteBtn"),
  deafenBtn: document.getElementById("deafenBtn"),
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
  profileCardDialog: document.getElementById("profileCardDialog"),
  popBanner: document.getElementById("popBanner"),
  popAvatar: document.getElementById("popAvatar"),
  popDisplayName: document.getElementById("popDisplayName"),
  popUsername: document.getElementById("popUsername"),
  popStatus: document.getElementById("popStatus"),
  popBio: document.getElementById("popBio"),
  popMessageBtn: document.getElementById("popMessageBtn"),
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
  newChannelKind: document.getElementById("newChannelKind"),
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  els.connPill.className = `conn-pill ${isFirebaseConfigured ? "online" : "offline"}`;
  els.connText.textContent = isFirebaseConfigured ? t("live_mode") : t("demo_mode");
  els.stageMuteBtn.textContent = state.muted ? t("unmute") : t("mute");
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

function openProfilePop(user) {
  if (!user) return;
  els.popBanner.style.background = user.avatar_color || "#5865f2";
  paintAvatar(els.popAvatar, user.display_name || user.username, user.avatar_color, user.avatar_url);
  els.popDisplayName.textContent = user.display_name || user.username;
  els.popUsername.textContent = `@${user.username || "user"}`;
  els.popStatus.textContent = user.custom_status || "";
  els.popBio.textContent = user.bio || (state.lang === "ar" ? "لا توجد نبذة بعد." : "No bio yet.");
  if (user.id && user.id !== state.profile.id) {
    els.popMessageBtn.classList.remove("hidden");
    els.popMessageBtn.onclick = () => {
      els.profileCardDialog.close();
      openDM(user);
    };
  } else {
    els.popMessageBtn.classList.add("hidden");
  }
  els.profileCardDialog.showModal();
}

function renderSelf() {
  els.selfName.textContent = state.profile.display_name || state.profile.username;
  els.selfSub.textContent = state.profile.custom_status || `@${state.profile.username}`;
  els.selfPresenceDot.className = `presence-badge ${state.profile.presence || "online"}`;
  paintAvatar(els.selfAvatar, state.profile.display_name, state.profile.avatar_color, state.profile.avatar_url);
  els.myUsernameChip.textContent = `@${state.profile.username}`;
}

function renderServers() {
  const isHome = state.mode === "friends" || state.mode === "dm";
  els.homeRailItem.classList.toggle("active", isHome);
  els.homeBtn.classList.toggle("active", isHome);
  els.serversList.innerHTML = "";

  state.servers.forEach((srv) => {
    const wrap = document.createElement("div");
    wrap.className = "rail-item" + (state.mode === "server" && state.activeServerId === srv.id ? " active" : "");
    const pill = document.createElement("span");
    pill.className = "rail-pill";
    const btn = document.createElement("button");
    btn.className = "server-btn" + (state.mode === "server" && state.activeServerId === srv.id ? " active" : "");
    btn.title = srv.name;
    btn.textContent = srv.icon || srv.name.charAt(0).toUpperCase();
    btn.addEventListener("click", () => {
      state.mode = "server";
      state.activeServerId = srv.id;
      const first = (srv.channels || []).find((c) => c.kind === "text") || (srv.channels || [])[0];
      state.activeChannelId = first ? first.id : null;
      state.activeChannelKind = first ? first.kind : "text";
      renderAll();
      if (state.activeChannelId && state.activeChannelKind === "text") subscribeMessages(state.activeChannelId);
    });
    wrap.appendChild(pill);
    wrap.appendChild(btn);
    els.serversList.appendChild(wrap);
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
      const icon = document.createElement("span");
      icon.className = "ch-hash";
      icon.innerHTML = ch.kind === "voice" ? SVG_SPEAKER : SVG_HASH;
      const label = document.createElement("span");
      label.className = "ch-label";
      label.textContent = ch.name;

      const del = document.createElement("span");
      del.className = "ch-del";
      del.textContent = "✕";
      del.title = "Delete channel";
      del.addEventListener("click", async (e) => {
        e.stopPropagation();
        if (!confirm(`Delete #${ch.name}?`)) return;
        if (db && fbFns) {
          await fbFns.deleteDoc(fbFns.doc(db, "servers", srv.id, "channels", ch.id));
        } else {
          srv.channels = srv.channels.filter((c) => c.id !== ch.id);
          if (state.activeChannelId === ch.id) state.activeChannelId = srv.channels[0]?.id || null;
          renderSidebar();
          renderMain();
        }
      });

      btn.appendChild(icon);
      btn.appendChild(label);
      btn.appendChild(del);
      btn.addEventListener("click", () => {
        state.activeChannelId = ch.id;
        state.activeChannelKind = ch.kind;
        closeDrawers();
        renderSidebar();
        renderMain();
        if (ch.kind === "text") subscribeMessages(ch.id);
        if (ch.kind === "voice") subscribeVoiceRoomParticipants(ch.id);
      });

      const targetGroup = ch.kind === "voice" ? els.voiceChannels : els.textChannels;
      targetGroup.appendChild(btn);

      if (ch.kind === "voice" && state.joinedVoiceRoomId === ch.id) {
        const listDiv = document.createElement("div");
        listDiv.className = "channel-voice-users";
        const peers = Object.values(state.voicePeers);
        const all = peers.length ? peers : [{ display_name: state.profile.display_name, avatar_color: state.profile.avatar_color, avatar_url: state.profile.avatar_url }];
        all.forEach((p) => {
          const mini = document.createElement("div");
          mini.className = "voice-mini-user";
          const av = document.createElement("div");
          av.className = "user-avatar";
          av.style.width = "18px";
          av.style.height = "18px";
          av.style.fontSize = "9px";
          paintAvatar(av, p.display_name, p.avatar_color, p.avatar_url);
          const nm = document.createElement("span");
          nm.textContent = p.display_name;
          mini.appendChild(av);
          mini.appendChild(nm);
          listDiv.appendChild(mini);
        });
        targetGroup.appendChild(listDiv);
      }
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
      span.className = "ch-label";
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
  state.activeChannelKind = "text";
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
    info.addEventListener("click", () => openProfilePop(f));
    const av = document.createElement("div");
    av.className = "user-avatar";
    paintAvatar(av, f.display_name, f.avatar_color, f.avatar_url);
    const meta = document.createElement("div");
    const name = document.createElement("div");
    name.className = "member-name";
    name.textContent = f.display_name || f.username;
    const sub = document.createElement("div");
    sub.className = "member-status";
    sub.textContent = f.custom_status || `@${f.username}`;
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

function renderVoiceView(ch) {
  els.voiceRoomTitle.textContent = ch.name;
  const inThisRoom = state.joinedVoiceRoomId === ch.id;
  els.joinVoiceBtn.classList.toggle("hidden", inThisRoom);
  els.stageMuteBtn.classList.toggle("hidden", !inThisRoom);
  els.stageLeaveBtn.classList.toggle("hidden", !inThisRoom);
  els.stageMuteBtn.textContent = state.muted ? t("unmute") : t("mute");

  els.voiceParticipantsGrid.innerHTML = "";
  const list = inThisRoom ? Object.values(state.voicePeers) : [];
  if (inThisRoom && !list.some((u) => u.id === state.profile.id)) {
    list.unshift({ ...state.profile });
  }
  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "muted";
    empty.style.gridColumn = "1 / -1";
    empty.style.padding = "22px 0";
    empty.textContent = state.lang === "ar" ? "لا يوجد أحد في الروم حالياً" : "No one is in this voice room yet.";
    els.voiceParticipantsGrid.appendChild(empty);
    return;
  }
  list.forEach((p) => {
    const tile = document.createElement("div");
    tile.className = "voice-tile" + (p.id === state.profile.id ? " self" : "");
    const av = document.createElement("div");
    av.className = "big-avatar";
    av.style.width = "56px";
    av.style.height = "56px";
    paintAvatar(av, p.display_name || p.username, p.avatar_color, p.avatar_url);
    const nm = document.createElement("div");
    nm.className = "voice-tile-name";
    nm.textContent = p.display_name || p.username;
    tile.appendChild(av);
    tile.appendChild(nm);
    els.voiceParticipantsGrid.appendChild(tile);
  });
}

function renderMain() {
  els.friendsView.classList.add("hidden");
  els.voiceView.classList.add("hidden");
  els.chatView.classList.add("hidden");
  els.activeSubtitle.textContent = "";

  if (state.mode === "friends") {
    els.friendsView.classList.remove("hidden");
    els.headerIcon.innerHTML = "👥";
    els.activeTitle.textContent = t("friends");
    renderFriendsMain();
    return;
  }

  if (state.mode === "dm" && state.activeDmFriend) {
    els.chatView.classList.remove("hidden");
    els.headerIcon.textContent = "@";
    els.activeTitle.textContent = state.activeDmFriend.display_name;
    els.activeSubtitle.textContent = state.activeDmFriend.custom_status || "";
    els.messageInput.placeholder = `Message @${state.activeDmFriend.display_name}`;
    renderMessages(state.activeChannelId);
    return;
  }

  const srv = state.servers.find((s) => s.id === state.activeServerId);
  const ch = (srv?.channels || []).find((c) => c.id === state.activeChannelId);
  if (!ch) return;

  if (ch.kind === "voice") {
    els.voiceView.classList.remove("hidden");
    els.headerIcon.innerHTML = SVG_SPEAKER;
    els.activeTitle.textContent = ch.name;
    renderVoiceView(ch);
  } else {
    els.chatView.classList.remove("hidden");
    els.headerIcon.innerHTML = SVG_HASH;
    els.activeTitle.textContent = ch.name;
    els.messageInput.placeholder = `Message #${ch.name}`;
    renderMessages(ch.id);
  }
}

function renderMessages(channelId) {
  els.messagesContainer.innerHTML = "";
  const list = state.messagesByChannel[channelId] || [];
  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const h = document.createElement("h3");
    h.textContent = t("empty_title");
    const p = document.createElement("p");
    p.textContent = t("empty_channel");
    empty.appendChild(h);
    empty.appendChild(p);
    els.messagesContainer.appendChild(empty);
    return;
  }

  let prevAuthorId = null;
  let prevTime = 0;
  let prevDay = "";

  list.forEach((msg) => {
    const ts = msg.created_at || Date.now();
    const dayStr = new Date(ts).toDateString();
    if (dayStr !== prevDay) {
      const div = document.createElement("div");
      div.className = "date-divider";
      div.textContent = formatDayLabel(ts, state.lang);
      els.messagesContainer.appendChild(div);
      prevDay = dayStr;
      prevAuthorId = null;
    }

    const isGrouped = prevAuthorId === msg.author_id && ts - prevTime < 5 * 60 * 1000;
    prevAuthorId = msg.author_id;
    prevTime = ts;

    const row = document.createElement("div");
    row.className = "msg-row" + (isGrouped ? " grouped" : "");

    if (isGrouped) {
      const sp = document.createElement("div");
      sp.className = "msg-avatar-spacer";
      sp.textContent = formatTime(ts);
      row.appendChild(sp);
    } else {
      const av = document.createElement("div");
      av.className = "msg-avatar";
      paintAvatar(av, msg.author, msg.avatar_color, msg.avatar_url);
      av.addEventListener("click", () => {
        const found = state.members.find((m) => m.id === msg.author_id) || {
          id: msg.author_id,
          display_name: msg.author,
          username: msg.author,
          avatar_color: msg.avatar_color,
          avatar_url: msg.avatar_url,
        };
        openProfilePop(found);
      });
      row.appendChild(av);
    }

    const body = document.createElement("div");
    body.className = "msg-body";

    if (!isGrouped) {
      const hdr = document.createElement("div");
      hdr.className = "msg-header";
      const author = document.createElement("span");
      author.className = "msg-author";
      author.textContent = msg.author;
      const time = document.createElement("span");
      time.className = "msg-time";
      time.textContent = formatTime(ts);
      hdr.appendChild(author);
      hdr.appendChild(time);
      body.appendChild(hdr);
    }

    const text = document.createElement("div");
    text.className = "msg-text";
    text.textContent = msg.content;
    body.appendChild(text);

    // Reactions
    const reactions = msg.reactions || {};
    const reactionKeys = Object.keys(reactions).filter((k) => Array.isArray(reactions[k]) && reactions[k].length > 0);
    if (reactionKeys.length > 0) {
      const rRow = document.createElement("div");
      rRow.className = "reactions-row";
      reactionKeys.forEach((emoji) => {
        const users = reactions[emoji];
        const pill = document.createElement("button");
        pill.className = "reaction-pill" + (users.includes(state.profile.id) ? " active" : "");
        pill.textContent = `${emoji} ${users.length}`;
        pill.addEventListener("click", () => toggleReaction(channelId, msg, emoji));
        rRow.appendChild(pill);
      });
      body.appendChild(rRow);
    }

    // Hover Actions
    const actions = document.createElement("div");
    actions.className = "msg-actions";
    QUICK_REACTIONS.forEach((emoji) => {
      const rb = document.createElement("button");
      rb.className = "msg-act-btn";
      rb.textContent = emoji;
      rb.addEventListener("click", () => toggleReaction(channelId, msg, emoji));
      actions.appendChild(rb);
    });
    if (msg.author_id === state.profile.id) {
      const dbBtn = document.createElement("button");
      dbBtn.className = "msg-act-btn del";
      dbBtn.textContent = "🗑";
      dbBtn.title = "Delete";
      dbBtn.addEventListener("click", () => deleteMessage(channelId, msg));
      actions.appendChild(dbBtn);
    }

    row.appendChild(body);
    row.appendChild(actions);
    els.messagesContainer.appendChild(row);
  });

  els.messagesContainer.scrollTop = els.messagesContainer.scrollHeight;
}

async function toggleReaction(channelId, msg, emoji) {
  const reactions = { ...(msg.reactions || {}) };
  const list = Array.isArray(reactions[emoji]) ? [...reactions[emoji]] : [];
  const idx = list.indexOf(state.profile.id);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(state.profile.id);
  reactions[emoji] = list;
  msg.reactions = reactions;

  if (db && fbFns && msg.id && !msg.id.startsWith("local-")) {
    await fbFns.updateDoc(fbFns.doc(db, "messages", channelId, "items", msg.id), { reactions });
  } else {
    renderMessages(channelId);
  }
}

async function deleteMessage(channelId, msg) {
  if (db && fbFns && msg.id && !msg.id.startsWith("local-")) {
    await fbFns.deleteDoc(fbFns.doc(db, "messages", channelId, "items", msg.id));
  } else {
    state.messagesByChannel[channelId] = (state.messagesByChannel[channelId] || []).filter((m) => m.id !== msg.id);
    renderMessages(channelId);
  }
}

function renderMembers() {
  const list = state.members.length > 0 ? state.members : [state.profile];
  els.onlineCount.textContent = String(list.length);
  els.membersList.innerHTML = "";
  list.forEach((u) => {
    const item = document.createElement("div");
    item.className = "member-item";
    item.addEventListener("click", () => openProfilePop(u));
    const avWrap = document.createElement("div");
    avWrap.className = "avatar-wrap";
    const av = document.createElement("div");
    av.className = "user-avatar";
    paintAvatar(av, u.display_name || u.username, u.avatar_color, u.avatar_url);
    const dot = document.createElement("span");
    dot.className = `presence-badge ${u.presence || "online"}`;
    avWrap.appendChild(av);
    avWrap.appendChild(dot);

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
    item.appendChild(avWrap);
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

/* ---------- WebRTC Voice Rooms via Firestore Signaling ---------- */
function subscribeVoiceRoomParticipants(roomId) {
  if (!db || !fbFns) return;
  if (unsubVoiceRoom) { unsubVoiceRoom(); unsubVoiceRoom = null; }
  unsubVoiceRoom = fbFns.onSnapshot(fbFns.collection(db, "voiceRooms", roomId, "peers"), (snap) => {
    const next = {};
    snap.docs.forEach((d) => { next[d.id] = { id: d.id, ...d.data() }; });
    state.voicePeers = next;
    renderSidebar();
    if (state.activeChannelId === roomId && state.activeChannelKind === "voice") renderMain();
  });
}

async function joinVoiceRoom(roomId, roomName) {
  els.voiceFeedback.className = "feedback";
  els.voiceFeedback.textContent = "";
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    localStream.getAudioTracks().forEach((tr) => { tr.enabled = !state.muted; });
  } catch {
    els.voiceFeedback.className = "feedback err";
    els.voiceFeedback.textContent = state.lang === "ar" ? "تعذر الوصول للمايكروفون. اسمح بإذن الصوت من المتصفح." : "Microphone permission denied.";
    return;
  }

  state.joinedVoiceRoomId = roomId;
  state.joinedVoiceRoomName = roomName;
  els.voiceConnectedRoom.textContent = roomName;
  els.voiceStatusBar.classList.remove("hidden");
  renderAll();

  if (!db || !fbFns) return;
  await fbFns.setDoc(fbFns.doc(db, "voiceRooms", roomId, "peers", state.profile.id), {
    display_name: state.profile.display_name || state.profile.username,
    avatar_color: state.profile.avatar_color || "#5865f2",
    avatar_url: state.profile.avatar_url || null,
    joined_at: Date.now(),
  });
  subscribeVoiceRoomParticipants(roomId);

  const peersSnap = await fbFns.getDocs(fbFns.collection(db, "voiceRooms", roomId, "peers"));
  for (const d of peersSnap.docs) {
    if (d.id !== state.profile.id) await createOffer(roomId, d.id);
  }

  unsubVoiceSignals = fbFns.onSnapshot(
    fbFns.collection(db, "voiceRooms", roomId, "signals"),
    (snap) => {
      snap.docChanges().forEach(async (change) => {
        if (change.type !== "added") return;
        const sig = change.doc.data();
        if (sig.to !== state.profile.id || sig.from === state.profile.id) return;
        if (sig.type === "offer") await handleOffer(roomId, sig.from, sig.sdp);
        if (sig.type === "answer") await handleAnswer(sig.from, sig.sdp);
        if (sig.type === "candidate" && peerConnections[sig.from]) {
          try { await peerConnections[sig.from].addIceCandidate(new RTCIceCandidate(sig.candidate)); } catch {}
        }
        try { await fbFns.deleteDoc(change.doc.ref); } catch {}
      });
    }
  );
}

function getOrCreatePC(roomId, peerId) {
  if (peerConnections[peerId]) return peerConnections[peerId];
  const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
  if (localStream) localStream.getTracks().forEach((tr) => pc.addTrack(tr, localStream));
  pc.onicecandidate = (e) => {
    if (e.candidate && db && fbFns) {
      fbFns.addDoc(fbFns.collection(db, "voiceRooms", roomId, "signals"), {
        from: state.profile.id,
        to: peerId,
        type: "candidate",
        candidate: e.candidate.toJSON(),
      });
    }
  };
  pc.ontrack = (e) => {
    let audio = document.getElementById(`audio-${peerId}`);
    if (!audio) {
      audio = document.createElement("audio");
      audio.id = `audio-${peerId}`;
      audio.autoplay = true;
      els.remoteAudioContainer.appendChild(audio);
    }
    audio.srcObject = e.streams[0];
    audio.muted = state.deafened;
  };
  peerConnections[peerId] = pc;
  return pc;
}

async function createOffer(roomId, peerId) {
  const pc = getOrCreatePC(roomId, peerId);
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
  await fbFns.addDoc(fbFns.collection(db, "voiceRooms", roomId, "signals"), {
    from: state.profile.id,
    to: peerId,
    type: "offer",
    sdp: offer,
  });
}

async function handleOffer(roomId, peerId, sdp) {
  const pc = getOrCreatePC(roomId, peerId);
  await pc.setRemoteDescription(new RTCSessionDescription(sdp));
  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
  await fbFns.addDoc(fbFns.collection(db, "voiceRooms", roomId, "signals"), {
    from: state.profile.id,
    to: peerId,
    type: "answer",
    sdp: answer,
  });
}

async function handleAnswer(peerId, sdp) {
  const pc = peerConnections[peerId];
  if (pc && !pc.currentRemoteDescription) {
    await pc.setRemoteDescription(new RTCSessionDescription(sdp));
  }
}

async function leaveVoiceRoom() {
  const roomId = state.joinedVoiceRoomId;
  state.joinedVoiceRoomId = null;
  state.joinedVoiceRoomName = "";
  els.voiceStatusBar.classList.add("hidden");
  if (unsubVoiceSignals) { unsubVoiceSignals(); unsubVoiceSignals = null; }
  Object.values(peerConnections).forEach((pc) => pc.close());
  Object.keys(peerConnections).forEach((k) => delete peerConnections[k]);
  els.remoteAudioContainer.innerHTML = "";
  if (localStream) { localStream.getTracks().forEach((tr) => tr.stop()); localStream = null; }
  if (roomId && db && fbFns) {
    try { await fbFns.deleteDoc(fbFns.doc(db, "voiceRooms", roomId, "peers", state.profile.id)); } catch {}
  }
  renderAll();
}

function toggleMute() {
  state.muted = !state.muted;
  if (localStream) localStream.getAudioTracks().forEach((tr) => { tr.enabled = !state.muted; });
  els.muteBtn.classList.toggle("active-danger", state.muted);
  els.stageMuteBtn.textContent = state.muted ? t("unmute") : t("mute");
}

function toggleDeafen() {
  state.deafened = !state.deafened;
  els.remoteAudioContainer.querySelectorAll("audio").forEach((a) => { a.muted = state.deafened; });
  els.deafenBtn.classList.toggle("active-danger", state.deafened);
}

/* ---------- Firestore Data Sync ---------- */
function subscribeMessages(channelId) {
  if (!db || !fbFns) { renderMain(); return; }
  if (unsubMessages) { unsubMessages(); unsubMessages = null; }
  const q = fbFns.query(
    fbFns.collection(db, "messages", channelId, "items"),
    fbFns.orderBy("created_at", "asc"),
    fbFns.limit(120)
  );
  unsubMessages = fbFns.onSnapshot(q, (snap) => {
    state.messagesByChannel[channelId] = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (state.activeChannelId === channelId && state.activeChannelKind === "text") renderMessages(channelId);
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
    await fbFns.setDoc(fbFns.doc(db, "servers", "ruzcord-hq", "channels", "ch-voice"), { name: "Voice Lounge", kind: "voice", created_at: Date.now() + 2 });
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
      if (!user) { els.authScreen.classList.remove("hidden"); return; }
      els.authScreen.classList.add("hidden");
      const uref = fsMod.doc(db, "users", user.uid);
      const usnap = await fsMod.getDoc(uref);
      if (usnap.exists()) {
        state.profile = { id: user.uid, ...usnap.data() };
        const existingUname = cleanUsername(state.profile.username);
        if (existingUname.length >= 2) {
          try {
            await reserveUsername(existingUname, user.uid, null);
            if (state.profile.username !== existingUname) {
              state.profile.username = existingUname;
              await fsMod.setDoc(uref, { username: existingUname }, { merge: true });
            }
          } catch {}
        }
      } else {
        const baseUser = cleanUsername((user.email || user.displayName || "user").split("@")[0]) || "user";
        const uniqueUser = await pickUniqueUsername(baseUser, user.uid);
        state.profile = {
          id: user.uid,
          username: uniqueUser,
          display_name: user.displayName || uniqueUser,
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
  } catch (err) { console.error("Firebase init failed:", err); }
}

/* ---------- Events ---------- */
els.authGoogleBtn.addEventListener("click", async () => {
  if (!auth || !fbFns) return;
  try { await fbFns.signInWithPopup(auth, new fbFns.GoogleAuthProvider()); }
  catch (e) { els.authFeedback.textContent = e.message || "Google sign-in failed."; }
});

els.authEmailForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!auth || !fbFns) return;
  els.authFeedback.textContent = "";
  try { await fbFns.signInWithEmailAndPassword(auth, els.authEmailInput.value.trim(), els.authPasswordInput.value); }
  catch (err) { els.authFeedback.textContent = err.message; }
});

els.authRegisterBtn.addEventListener("click", async () => {
  if (!auth || !fbFns) return;
  els.authFeedback.textContent = "";
  const rawInput = els.authUsernameInput.value.trim();
  const uname = cleanUsername(rawInput || els.authEmailInput.value.split("@")[0]);
  if (uname.length < 2) {
    els.authFeedback.textContent = state.lang === "ar"
      ? "اسم المستخدم يجب أن يكون حرفين على الأقل (أحرف إنجليزية، أرقام، . _ -)"
      : "Username must be at least 2 characters (letters, numbers, . _ -).";
    return;
  }
  try {
    const available = await isUsernameAvailable(uname);
    if (!available) {
      els.authFeedback.textContent = state.lang === "ar"
        ? `اسم المستخدم @${uname} محجوز بالفعل، جرّب اسماً آخر.`
        : `Username @${uname} is already taken. Try another one.`;
      return;
    }
    const cred = await fbFns.createUserWithEmailAndPassword(auth, els.authEmailInput.value.trim(), els.authPasswordInput.value);
    try {
      await reserveUsername(uname, cred.user.uid, null);
    } catch (resErr) {
      if (resErr?.message === "USERNAME_TAKEN") {
        try { await fbFns.deleteUser(cred.user); } catch {}
        els.authFeedback.textContent = state.lang === "ar"
          ? `اسم المستخدم @${uname} محجوز بالفعل، جرّب اسماً آخر.`
          : `Username @${uname} is already taken. Try another one.`;
        return;
      }
      throw resErr;
    }
    await fbFns.setDoc(fbFns.doc(db, "users", cred.user.uid), {
      username: uname, display_name: rawInput || uname, avatar_color: "#5865f2", avatar_url: null,
      bio: "", custom_status: "", presence: "online", email: cred.user.email || "",
    });
  } catch (err) { els.authFeedback.textContent = err.message; }
});

els.signOutBtn.addEventListener("click", async () => {
  if (state.joinedVoiceRoomId) await leaveVoiceRoom();
  if (auth && fbFns) { els.settingsDialog.close(); await fbFns.signOut(auth); }
});

els.homeBtn.addEventListener("click", () => { state.mode = "friends"; closeDrawers(); renderAll(); });
els.openFriendsTabBtn.addEventListener("click", () => { state.mode = "friends"; closeDrawers(); renderAll(); });
document.getElementById("quickAddDmBtn").addEventListener("click", () => { state.mode = "friends"; renderAll(); els.friendTargetInput.focus(); });

function openCreateChannel(defaultKind = "text") {
  document.getElementById("newChannelName").value = "";
  els.newChannelKind.value = defaultKind;
  els.channelDialog.showModal();
}
els.sidebarMenuBtn.addEventListener("click", () => {
  if (state.mode === "server") openCreateChannel("text");
  else { state.mode = "friends"; renderAll(); els.friendTargetInput.focus(); }
});
document.getElementById("addTextChBtn").addEventListener("click", () => openCreateChannel("text"));
document.getElementById("addVoiceChBtn").addEventListener("click", () => openCreateChannel("voice"));

document.getElementById("addServerBtn").addEventListener("click", () => {
  document.getElementById("newServerName").value = "";
  document.getElementById("newServerIcon").value = "";
  els.serverDialog.showModal();
});

els.muteBtn.addEventListener("click", toggleMute);
els.stageMuteBtn.addEventListener("click", toggleMute);
els.deafenBtn.addEventListener("click", toggleDeafen);
els.disconnectVoiceBtn.addEventListener("click", leaveVoiceRoom);
els.stageLeaveBtn.addEventListener("click", leaveVoiceRoom);
els.joinVoiceBtn.addEventListener("click", () => {
  const srv = state.servers.find((s) => s.id === state.activeServerId);
  const ch = (srv?.channels || []).find((c) => c.id === state.activeChannelId);
  if (ch) joinVoiceRoom(ch.id, ch.name);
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

els.addFriendForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const target = cleanUsername(els.friendTargetInput.value);
  if (!target) return;
  els.addFriendFeedback.className = "feedback";
  els.addFriendFeedback.textContent = "";

  if (db && fbFns) {
    const snap = await fbFns.getDocs(fbFns.query(fbFns.collection(db, "users"), fbFns.where("username", "==", target)));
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
      id: "local-" + Date.now(), username: target, display_name: target,
      avatar_color: "#23a55a", avatar_url: null, bio: "", custom_status: "", presence: "online",
    });
    localStorage.setItem("ruzcord_web_friends", JSON.stringify(state.friends));
    els.addFriendFeedback.textContent = `Added @${target} (Demo Mode).`;
    els.friendTargetInput.value = "";
    renderSidebar();
    renderFriendsMain();
  }
});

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
    reactions: {},
    created_at: Date.now(),
  };
  els.messageInput.value = "";

  if (db && fbFns) {
    await fbFns.addDoc(fbFns.collection(db, "messages", state.activeChannelId, "items"), payload);
  } else {
    if (!state.messagesByChannel[state.activeChannelId]) state.messagesByChannel[state.activeChannelId] = [];
    state.messagesByChannel[state.activeChannelId].push({ id: "local-" + Date.now(), ...payload });
    renderMessages(state.activeChannelId);
  }
});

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
  els.accountFeedback.textContent = "";
  const oldUname = cleanUsername(state.profile.username);
  const newUname = cleanUsername(els.usernameInput.value);
  if (newUname.length < 2) {
    els.accountFeedback.className = "feedback err";
    els.accountFeedback.textContent = state.lang === "ar"
      ? "اسم المستخدم يجب أن يكون حرفين على الأقل (أحرف إنجليزية، أرقام، . _ -)"
      : "Username must be at least 2 characters (letters, numbers, . _ -).";
    return;
  }

  if (db && fbFns && auth?.currentUser && newUname !== oldUname) {
    try {
      await reserveUsername(newUname, state.profile.id, oldUname);
    } catch (err) {
      if (err?.message === "USERNAME_TAKEN") {
        els.accountFeedback.className = "feedback err";
        els.accountFeedback.textContent = state.lang === "ar"
          ? `اسم المستخدم @${newUname} محجوز بالفعل، اختر اسماً مختلفاً.`
          : `Username @${newUname} is already taken. Choose a different one.`;
        return;
      }
      els.accountFeedback.className = "feedback err";
      els.accountFeedback.textContent = err.message;
      return;
    }
  }

  state.profile.display_name = els.displayNameInput.value.trim() || "User";
  state.profile.username = newUname;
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
    await fbFns.setDoc(fbFns.doc(db, "servers", sref.id, "channels", "voice"), { name: "Voice Lounge", kind: "voice", created_at: Date.now() + 1 });
  } else {
    state.servers.push({ id: "local-" + Date.now(), name, icon, channels: [{ id: "ch-" + Date.now(), name: "general", kind: "text" }, { id: "v-" + Date.now(), name: "Voice Lounge", kind: "voice" }] });
    renderServers();
  }
  els.serverDialog.close();
});

els.channelForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const raw = document.getElementById("newChannelName").value.trim();
  const kind = els.newChannelKind.value;
  const name = kind === "voice" ? raw : raw.replace(/\s+/g, "-");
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

window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); state.deferredPrompt = e; els.installPwaBtn.classList.remove("hidden"); });
els.installPwaBtn.addEventListener("click", async () => {
  if (!state.deferredPrompt) return;
  state.deferredPrompt.prompt();
  state.deferredPrompt = null;
  els.installPwaBtn.classList.add("hidden");
});
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

applyLanguage();
renderAll();
initFirebaseIfConfigured();
