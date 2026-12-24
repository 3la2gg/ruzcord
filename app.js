const SVG_HASH = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>';
const SVG_VOICE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
const SVG_MSG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"/></svg>';
const SVG_CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
const SVG_X = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
const SVG_MORE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';

const I18N = {
  en: {
    auth_subtitle: "Fast, clean chat for friends on every device.",
    continue_google: "Continue with Google",
    or_email: "or with email",
    sign_in: "Sign In",
    sign_up: "Create Account",
    sign_out: "Sign Out",
    friends: "Friends",
    find_convo: "Find or start a conversation",
    direct_messages: "Direct Messages",
    text_channels: "TEXT CHANNELS",
    voice_channels: "VOICE CHANNELS",
    tab_online: "Online",
    tab_all: "All",
    tab_pending: "Pending",
    add_friend: "Add Friend",
    add_friend_desc: "You can add friends with their exact Ruzcord username.",
    your_username: "Your username",
    add_friend_btn: "Send Request",
    search: "Search",
    active_now: "Active Now",
    quiet_now: "It's quiet for now...",
    quiet_desc: "When a friend starts an activity—like hanging out on voice—we'll show it here!",
    voice_connected: "Voice Connected",
    voice_stage_desc: "Live peer-to-peer voice inside your browser. Mute or leave anytime.",
    join_voice: "Join Voice",
    leave_voice: "Disconnect",
    create_server: "Create a Server",
    server_name: "Server Name",
    server_icon: "Short Icon (1–2 letters)",
    create_channel: "Create Channel",
    channel_name: "Channel Name",
    channel_type: "Channel Type",
    text_channel: "Text Channel",
    voice_channel: "Voice Channel",
    cancel: "Cancel",
    create: "Create",
    save: "Save Changes",
    tab_profile: "Profile Edit",
    tab_account: "Account Info",
    tab_app: "App & Language",
    display_name: "Display Name",
    avatar_color: "Fallback Color",
    upload_photo: "Upload Photo",
    remove_photo: "Remove Photo",
    custom_status: "Custom Status",
    presence: "Presence",
    bio: "About Me",
    send_message: "Message",
    cloud_account: "Cloud Account",
    username: "Username",
    email: "Email",
    new_password: "New Password (optional, min 6 chars)",
    language: "Language",
    no_online: "No one's around right now.",
    no_friends: "No friends yet. Click Add Friend above!",
    no_pending: "There are no pending friend requests.",
    ctx_profile: "Profile",
    ctx_message: "Message",
    ctx_copy: "Copy Username",
    ctx_remove: "Remove Friend",
    ctx_close_dm: "Close DM",
    ctx_accept_req: "Accept Request",
    ctx_decline_req: "Ignore Request",
    ctx_cancel_req: "Cancel Request",
    privacy_dm_title: "Friends-Only Direct Messages",
    privacy_dm_desc: "Require people to be accepted friends before they can send you a message.",
  },
  ar: {
    auth_subtitle: "تواصل سريع ومرتّب مع أصدقائك من كل جهاز.",
    continue_google: "المتابعة باستخدام Google",
    or_email: "أو عبر الإيميل",
    sign_in: "تسجيل الدخول",
    sign_up: "إنشاء حساب",
    sign_out: "تسجيل الخروج",
    friends: "الأصدقاء",
    find_convo: "ابحث أو ابدأ محادثة",
    direct_messages: "الرسائل الخاصة",
    text_channels: "القنوات النصية",
    voice_channels: "الغرف الصوتية",
    tab_online: "متصل",
    tab_all: "الكل",
    tab_pending: "الطلبات",
    add_friend: "إضافة صديق",
    add_friend_desc: "أضف أصدقاءك باستخدام اسم المستخدم (اليوزرنيم) الصحيح.",
    your_username: "اليوزرنيم الخاص بك",
    add_friend_btn: "إضافة",
    search: "بحث",
    active_now: "نشط الآن",
    quiet_now: "الوضع هادئ الآن...",
    quiet_desc: "عندما يدخل أحد أصدقائك روم صوتي سيظهر هنا!",
    voice_connected: "متصل بالصوت",
    voice_stage_desc: "صوت مباشر بين المتصفحات. تقدر تكتم المايك أو تخرج أي وقت.",
    join_voice: "دخول الفويس",
    leave_voice: "خروج",
    create_server: "إنشاء سيرفر",
    server_name: "اسم السيرفر",
    server_icon: "أيقونة قصيرة (حرف أو حرفين)",
    create_channel: "إنشاء روم",
    channel_name: "اسم الروم",
    channel_type: "نوع الروم",
    text_channel: "روم كتابي",
    voice_channel: "روم صوتي",
    cancel: "إلغاء",
    create: "إنشاء",
    save: "حفظ التغييرات",
    tab_profile: "تعديل البروفايل",
    tab_account: "معلومات الحساب",
    tab_app: "التطبيق واللغة",
    display_name: "الاسم المعروض",
    avatar_color: "اللون البديل",
    upload_photo: "رفع صورة",
    remove_photo: "إزالة الصورة",
    custom_status: "الحالة المخصصة",
    presence: "حالة التواجد",
    bio: "نبذة عني",
    send_message: "مراسلة",
    cloud_account: "الحساب السحابي",
    username: "اسم المستخدم (اليوزر)",
    email: "البريد الإلكتروني",
    new_password: "كلمة مرور جديدة (اختياري، 6 أحرف على الأقل)",
    language: "اللغة",
    no_online: "لا يوجد أصدقاء متصلون حالياً.",
    no_friends: "لا يوجد أصدقاء بعد. اضغط إضافة صديق بالأعلى!",
    no_pending: "لا توجد طلبات صداقة معلقة.",
    ctx_profile: "عرض البروفايل",
    ctx_message: "مراسلة",
    ctx_copy: "نسخ اليوزرنيم",
    ctx_remove: "إزالة الصديق",
    ctx_close_dm: "إغلاق المحادثة",
    ctx_accept_req: "قبول الطلب",
    ctx_decline_req: "رفض الطلب",
    ctx_cancel_req: "إلغاء الطلب",
    privacy_dm_title: "الرسائل الخاصة للأصدقاء فقط",
    privacy_dm_desc: "إلزام المستخدم بقبول طلب الصداقة قبل أن يتمكن من مراسلتك.",
  }
};

function cleanUsername(val) {
  return (val || "")
    .trim()
    .toLowerCase()
    .replace(/^@+/, "")
    .replace(/[^a-z0-9._-]+/g, "")
    .slice(0, 32);
}

function dmChannelIdFor(a, b) {
  return "dm-" + [a, b].sort().join("-");
}

function voiceRoomIdFor(serverId, channelId) {
  return `${serverId}__${channelId}`;
}

function toMillis(ts) {
  if (!ts) return 0;
  if (typeof ts === "number") return ts;
  if (typeof ts === "object") {
    if (typeof ts.toMillis === "function") return ts.toMillis();
    if (typeof ts.seconds === "number") return ts.seconds * 1000 + Math.floor((ts.nanoseconds || 0) / 1e6);
  }
  const parsed = Date.parse(ts);
  return Number.isFinite(parsed) ? parsed : 0;
}

function msgTime(m) {
  const srv = toMillis(m?.server_ts);
  if (srv) return srv;
  return toMillis(m?.created_at) || 0;
}

function formatDayLabel(ts) {
  const d = new Date(ts || Date.now());
  const today = new Date();
  if (d.toDateString() === today.toDateString()) return state.lang === "ar" ? "اليوم" : "Today";
  return d.toLocaleDateString(state.lang === "ar" ? "ar-SA" : "en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatTime(ts) {
  return new Date(ts || Date.now()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function presenceLabel(p) {
  if (p === "dnd") return state.lang === "ar" ? "عدم الإزعاج" : "Do Not Disturb";
  if (p === "idle") return state.lang === "ar" ? "خامل" : "Idle";
  if (p === "offline") return state.lang === "ar" ? "غير متصل" : "Offline";
  return state.lang === "ar" ? "متصل" : "Online";
}

function t(k) { return (I18N[state.lang] || I18N.en)[k] || k; }

/* ---------- State ---------- */
const state = {
  lang: localStorage.getItem("ruzcord_lang") === "ar" ? "ar" : "en",
  mode: "friends", // "friends" | "dm" | "server"
  friendsTab: "online", // "online" | "all" | "pending" | "add"
  profile: {
    id: "local-user",
    username: "user",
    display_name: "User",
    avatar_color: "#5865f2",
    avatar_url: null,
    bio: "",
    custom_status: "",
    presence: "online",
    email: "",
    require_friend_to_dm: false,
  },
  servers: [],
  activeServerId: null,
  activeChannelId: null,
  activeChannelKind: "text",
  activeDmUser: null,
  friends: [],
  incomingRequests: [],
  outgoingRequests: [],
  seenIncomingIds: new Set(),
  requestsInitialized: false,
  ctxTarget: null,
  ctxFromDm: false,
  dmThreads: JSON.parse(localStorage.getItem("ruzcord_dm_threads") || "[]"),
  members: [],
  messages: [],
  voicePeers: {},
  joinedVoiceRoomId: null,
  joinedVoiceServerId: null,
  joinedVoiceChannelId: null,
  joinedVoiceRoomName: "",
  muted: false,
  deafened: false,
  pendingAvatarUrl: undefined,
  popUser: null,
};

let db = null, auth = null, fbFns = null;
let unsubMessages = null, unsubVoiceRoom = null, unsubVoiceSignals = null;
let localStream = null;
const peerConnections = {};
const pendingIceCandidates = {};
const ICE_SERVERS = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
];

const fbConfig = window.RUZCORD_FIREBASE_CONFIG || null;
const isFirebaseConfigured = Boolean(fbConfig && fbConfig.apiKey && !String(fbConfig.apiKey).includes("YOUR_"));

/* ---------- DOM Elements ---------- */
const els = {
  authScreen: document.getElementById("authScreen"),
  authGoogleBtn: document.getElementById("authGoogleBtn"),
  authEmailForm: document.getElementById("authEmailForm"),
  authEmailInput: document.getElementById("authEmailInput"),
  authPasswordInput: document.getElementById("authPasswordInput"),
  authUsernameInput: document.getElementById("authUsernameInput"),
  authRegisterBtn: document.getElementById("authRegisterBtn"),
  authFeedback: document.getElementById("authFeedback"),

  appShell: document.querySelector(".app-shell"),
  drawerBackdrop: document.getElementById("drawerBackdrop"),
  homeRailItem: document.getElementById("homeRailItem"),
  homeBtn: document.getElementById("homeBtn"),
  serversList: document.getElementById("serversList"),
  addServerBtn: document.getElementById("addServerBtn"),

  homeSidebarHeader: document.getElementById("homeSidebarHeader"),
  dmQuickSearch: document.getElementById("dmQuickSearch"),
  serverSidebarHeader: document.getElementById("serverSidebarHeader"),
  sidebarTitle: document.getElementById("sidebarTitle"),
  sidebarMenuBtn: document.getElementById("sidebarMenuBtn"),

  homeNav: document.getElementById("homeNav"),
  openFriendsTabBtn: document.getElementById("openFriendsTabBtn"),
  quickAddDmBtn: document.getElementById("quickAddDmBtn"),
  dmList: document.getElementById("dmList"),

  serverNav: document.getElementById("serverNav"),
  addTextChannelBtn: document.getElementById("addTextChannelBtn"),
  addVoiceChannelBtn: document.getElementById("addVoiceChannelBtn"),
  textChannelsList: document.getElementById("textChannelsList"),
  voiceChannelsList: document.getElementById("voiceChannelsList"),

  voiceStatusBar: document.getElementById("voiceStatusBar"),
  voiceConnectedRoom: document.getElementById("voiceConnectedRoom"),
  disconnectVoiceBtn: document.getElementById("disconnectVoiceBtn"),

  selfProfileBtn: document.getElementById("selfProfileBtn"),
  selfAvatar: document.getElementById("selfAvatar"),
  selfPresenceDot: document.getElementById("selfPresenceDot"),
  selfName: document.getElementById("selfName"),
  selfSub: document.getElementById("selfSub"),
  muteBtn: document.getElementById("muteBtn"),
  micIconOn: document.getElementById("micIconOn"),
  micIconOff: document.getElementById("micIconOff"),
  deafenBtn: document.getElementById("deafenBtn"),
  headsetIconOn: document.getElementById("headsetIconOn"),
  headsetIconOff: document.getElementById("headsetIconOff"),
  settingsBtn: document.getElementById("settingsBtn"),

  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  friendsTopBar: document.getElementById("friendsTopBar"),
  channelTopBar: document.getElementById("channelTopBar"),
  headerIcon: document.getElementById("headerIcon"),
  headerTitle: document.getElementById("headerTitle"),
  headerSubtitle: document.getElementById("headerSubtitle"),
  toggleMembersBtn: document.getElementById("toggleMembersBtn"),

  friendsView: document.getElementById("friendsView"),
  addFriendPanel: document.getElementById("addFriendPanel"),
  friendsListPanel: document.getElementById("friendsListPanel"),
  myUsernameChip: document.getElementById("myUsernameChip"),
  copyHandleBtn: document.getElementById("copyHandleBtn"),
  addFriendForm: document.getElementById("addFriendForm"),
  friendTargetInput: document.getElementById("friendTargetInput"),
  addFriendFeedback: document.getElementById("addFriendFeedback"),
  friendsSearchInput: document.getElementById("friendsSearchInput"),
  friendsCountLabel: document.getElementById("friendsCountLabel"),
  friendsList: document.getElementById("friendsList"),

  voiceView: document.getElementById("voiceView"),
  voiceStageTitle: document.getElementById("voiceStageTitle"),
  voiceParticipantsGrid: document.getElementById("voiceParticipantsGrid"),
  stageMuteBtn: document.getElementById("stageMuteBtn"),
  stageDeafenBtn: document.getElementById("stageDeafenBtn"),
  stageJoinBtn: document.getElementById("stageJoinBtn"),
  stageLeaveBtn: document.getElementById("stageLeaveBtn"),
  voiceFeedback: document.getElementById("voiceFeedback"),

  chatView: document.getElementById("chatView"),
  messagesContainer: document.getElementById("messagesContainer"),
  messageForm: document.getElementById("messageForm"),
  messageInput: document.getElementById("messageInput"),

  activeNowPane: document.getElementById("activeNowPane"),
  activeNowContent: document.getElementById("activeNowContent"),
  membersPane: document.getElementById("membersPane"),
  membersHeading: document.getElementById("membersHeading"),
  membersList: document.getElementById("membersList"),

  profileCardDialog: document.getElementById("profileCardDialog"),
  popBanner: document.getElementById("popBanner"),
  popAvatar: document.getElementById("popAvatar"),
  popPresenceDot: document.getElementById("popPresenceDot"),
  popDisplayName: document.getElementById("popDisplayName"),
  popUsername: document.getElementById("popUsername"),
  popStatus: document.getElementById("popStatus"),
  popBio: document.getElementById("popBio"),
  popMessageBtn: document.getElementById("popMessageBtn"),
  popFriendBtn: document.getElementById("popFriendBtn"),
  serverContextMenu: document.getElementById("serverContextMenu"),
  editServerDialog: document.getElementById("editServerDialog"),
  editServerForm: document.getElementById("editServerForm"),
  editServerName: document.getElementById("editServerName"),
  editServerIcon: document.getElementById("editServerIcon"),

  serverDialog: document.getElementById("serverDialog"),
  serverForm: document.getElementById("serverForm"),
  channelDialog: document.getElementById("channelDialog"),
  channelForm: document.getElementById("channelForm"),
  newChannelKind: document.getElementById("newChannelKind"),

  settingsDialog: document.getElementById("settingsDialog"),
  settingsForm: document.getElementById("settingsForm"),
  displayNameInput: document.getElementById("displayNameInput"),
  usernameInput: document.getElementById("usernameInput"),
  emailInput: document.getElementById("emailInput"),
  newPasswordInput: document.getElementById("newPasswordInput"),
  avatarColorInput: document.getElementById("avatarColorInput"),
  avatarColorHex: document.getElementById("avatarColorHex"),
  avatarFileInput: document.getElementById("avatarFileInput"),
  clearAvatarBtn: document.getElementById("clearAvatarBtn"),
  statusInput: document.getElementById("statusInput"),
  presenceInput: document.getElementById("presenceInput"),
  bioInput: document.getElementById("bioInput"),
  languageSelect: document.getElementById("languageSelect"),
  signOutBtn: document.getElementById("signOutBtn"),
  accountStatusText: document.getElementById("accountStatusText"),
  accountFeedback: document.getElementById("accountFeedback"),

  previewBanner: document.getElementById("previewBanner"),
  previewAvatar: document.getElementById("previewAvatar"),
  previewDot: document.getElementById("previewDot"),
  previewDisplayName: document.getElementById("previewDisplayName"),
  previewUsername: document.getElementById("previewUsername"),
  previewBio: document.getElementById("previewBio"),
  sidebarPendingBadge: document.getElementById("sidebarPendingBadge"),
  tabPendingBadge: document.getElementById("tabPendingBadge"),
  userContextMenu: document.getElementById("userContextMenu"),
  ctxAcceptReqBtn: document.getElementById("ctxAcceptReqBtn"),
  ctxDeclineReqBtn: document.getElementById("ctxDeclineReqBtn"),
  ctxCancelReqBtn: document.getElementById("ctxCancelReqBtn"),
  ctxRemoveFriendBtn: document.getElementById("ctxRemoveFriendBtn"),
  privacyDmToggle: document.getElementById("privacyDmToggle"),
  ctxCloseDmBtn: document.getElementById("ctxCloseDmBtn"),
  toastStack: document.getElementById("toastStack"),
  remoteAudioContainer: document.getElementById("remoteAudioContainer"),
};

/* ---------- Unique Username Helpers (Firestore atomic transaction) ---------- */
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
    if (newSnap.exists() && newSnap.data()?.uid !== uid) throw new Error("USERNAME_TAKEN");
    if (cleanOld && cleanOld !== cleanNew) {
      const oldRef = fbFns.doc(db, "usernames", cleanOld);
      const oldSnap = await tx.get(oldRef);
      if (oldSnap.exists() && oldSnap.data()?.uid === uid) tx.delete(oldRef);
    }
    if (!newSnap.exists()) tx.set(newRef, { uid, username: cleanNew, created_at: Date.now() });
  });
  return cleanNew;
}

async function pickUniqueUsername(baseName, uid) {
  let base = cleanUsername(baseName);
  if (base.length < 2) base = "user";
  for (let i = 0; i < 20; i++) {
    const candidate = i === 0 ? base : `${base.slice(0, 26)}_${i === 1 ? 2 : Math.floor(100 + Math.random() * 900)}`;
    try { return await reserveUsername(candidate, uid, null); }
    catch (err) { if (err?.message !== "USERNAME_TAKEN") throw err; }
  }
  return await reserveUsername(`${base.slice(0, 20)}_${Date.now().toString().slice(-6)}`, uid, null);
}

/* ---------- UI Helpers ---------- */
function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (I18N[state.lang][key]) el.placeholder = I18N[state.lang][key];
  });
}

function paintAvatar(el, name, color, url) {
  if (url) {
    el.style.backgroundImage = `url("${url}")`;
    el.style.backgroundColor = "transparent";
    el.textContent = "";
  } else {
    el.style.backgroundImage = "none";
    el.style.backgroundColor = color || "#5865f2";
    el.textContent = ((name || "U").trim().charAt(0) || "U").toUpperCase();
  }
}

function closeDrawers() {
  els.appShell.classList.remove("drawer-open", "members-open");
}

function resolveUser(id, fallback = null) {
  if (id === state.profile.id) return state.profile;
  return state.members.find((m) => m.id === id)
    || state.friends.find((f) => f.id === id)
    || state.dmThreads.find((d) => d.id === id)
    || fallback
    || { id, display_name: "User", username: "user", presence: "online", avatar_color: "#5865f2" };
}

function openProfileCard(user) {
  if (!user) return;
  const full = resolveUser(user.id, user);
  state.popUser = full;
  els.popBanner.style.backgroundColor = full.avatar_color || "#5865f2";
  paintAvatar(els.popAvatar, full.display_name || full.username, full.avatar_color, full.avatar_url);
  els.popPresenceDot.className = `presence-dot lg ${full.presence || "online"}`;
  els.popDisplayName.textContent = full.display_name || full.username || "User";
  els.popUsername.textContent = `@${full.username || "user"}`;
  els.popStatus.textContent = full.custom_status || presenceLabel(full.presence || "online");
  els.popBio.textContent = full.bio || "—";
  els.popMessageBtn.classList.toggle("hidden", full.id === state.profile.id);
  updateProfileFriendButton(full);
  els.profileCardDialog.showModal();
}


async function sendFriendRequestTo(targetUser) {
  if (!targetUser || !targetUser.id || targetUser.id === state.profile.id) return false;
  if (!db || !fbFns || !auth?.currentUser) return false;
  const me = {
    id: state.profile.id,
    username: state.profile.username,
    display_name: state.profile.display_name || state.profile.username,
    avatar_color: state.profile.avatar_color || "#5865f2",
    avatar_url: state.profile.avatar_url || null,
    presence: state.profile.presence || "online",
    custom_status: state.profile.custom_status || "",
    created_at: Date.now(),
  };
  await fbFns.setDoc(fbFns.doc(db, "friendRequests", targetUser.id, "incoming", state.profile.id), me);
  await fbFns.setDoc(fbFns.doc(db, "friendRequests", state.profile.id, "outgoing", targetUser.id), { ...targetUser, created_at: Date.now() });
  return true;
}

function updateProfileFriendButton(user) {
  const btn = els.popFriendBtn;
  if (!btn) return;
  const isSelf = !user?.id || user.id === state.profile.id;
  btn.classList.toggle("hidden", isSelf);
  if (isSelf) return;

  const isFriend = state.friends.some((f) => f.id === user.id);
  const incoming = state.incomingRequests.find((r) => r.id === user.id);
  const outgoing = state.outgoingRequests.some((r) => r.id === user.id);
  const ar = state.lang === "ar";

  btn.classList.remove("danger", "accept", "secondary", "primary");
  if (isFriend) {
    btn.classList.add("danger");
    btn.textContent = ar ? "إزالة الصديق" : "Remove Friend";
    btn.onclick = async () => {
      await removeFriend(user.id);
      updateProfileFriendButton(user);
    };
  } else if (incoming) {
    btn.classList.add("accept");
    btn.textContent = ar ? "قبول طلب الصداقة" : "Accept Request";
    btn.onclick = async () => {
      await acceptFriendRequest(incoming);
      updateProfileFriendButton(user);
    };
  } else if (outgoing) {
    btn.classList.add("secondary");
    btn.textContent = ar ? "إلغاء الطلب" : "Cancel Request";
    btn.onclick = async () => {
      await declineOrCancelRequest(user.id, "outgoing");
      updateProfileFriendButton(user);
    };
  } else {
    btn.classList.add("secondary");
    btn.textContent = ar ? "إضافة صديق" : "Add Friend";
    btn.onclick = async () => {
      try {
        await sendFriendRequestTo(user);
        showToast(ar ? "تم إرسال الطلب" : "Request Sent", `@${user.username || user.display_name || "user"}`);
        updateProfileFriendButton(user);
      } catch (err) {
        showToast(ar ? "تعذر الإرسال" : "Error", err?.message || "");
      }
    };
  }
}

function syncAudioIcons() {
  els.micIconOn.classList.toggle("hidden", state.muted);
  els.micIconOff.classList.toggle("hidden", !state.muted);
  els.headsetIconOn.classList.toggle("hidden", state.deafened);
  els.headsetIconOff.classList.toggle("hidden", !state.deafened);
}

/* ---------- Persistent DM Threads ---------- */
function saveLocalDmThreads() {
  localStorage.setItem("ruzcord_dm_threads", JSON.stringify(state.dmThreads));
}

async function upsertDmThread(peerUser) {
  if (!peerUser || !peerUser.id || peerUser.id === state.profile.id) return;
  const now = Date.now();
  const entry = {
    id: peerUser.id,
    username: cleanUsername(peerUser.username) || "user",
    display_name: peerUser.display_name || peerUser.username || "User",
    avatar_color: peerUser.avatar_color || "#5865f2",
    avatar_url: peerUser.avatar_url || null,
    presence: peerUser.presence || "online",
    custom_status: peerUser.custom_status || "",
    last_message_at: now,
  };
  const idx = state.dmThreads.findIndex((d) => d.id === entry.id);
  if (idx >= 0) state.dmThreads[idx] = { ...state.dmThreads[idx], ...entry };
  else state.dmThreads.unshift(entry);
  state.dmThreads.sort((a, b) => (b.last_message_at || 0) - (a.last_message_at || 0));
  saveLocalDmThreads();
  renderSidebar();

  if (db && fbFns && auth?.currentUser) {
    try {
      await fbFns.setDoc(fbFns.doc(db, "dmThreads", state.profile.id, "list", entry.id), entry, { merge: true });
      await fbFns.setDoc(fbFns.doc(db, "dmThreads", entry.id, "list", state.profile.id), {
        id: state.profile.id,
        username: cleanUsername(state.profile.username) || "user",
        display_name: state.profile.display_name || state.profile.username || "User",
        avatar_color: state.profile.avatar_color || "#5865f2",
        avatar_url: state.profile.avatar_url || null,
        presence: state.profile.presence || "online",
        custom_status: state.profile.custom_status || "",
        last_message_at: now,
      }, { merge: true });
    } catch (err) {
      console.warn("dmThreads sync failed:", err);
    }
  }
}

async function removeDmThread(peerId) {
  state.dmThreads = state.dmThreads.filter((d) => d.id !== peerId);
  saveLocalDmThreads();
  if (state.mode === "dm" && state.activeDmUser?.id === peerId) {
    state.mode = "friends";
    state.activeDmUser = null;
  }
  if (db && fbFns && auth?.currentUser) {
    try { await fbFns.deleteDoc(fbFns.doc(db, "dmThreads", state.profile.id, "list", peerId)); } catch {}
  }
  renderAll();
}

async function openDm(user) {
  const full = resolveUser(user.id, user);
  if (!canMessageUser(full)) {
    showPrivacyBlockedToast(full);
    return;
  }
  await upsertDmThread(full);
  state.mode = "dm";
  state.activeDmUser = full;
  state.activeChannelId = dmChannelIdFor(state.profile.id, full.id);
  state.activeChannelKind = "text";
  closeDrawers();
  subscribeMessages(state.activeChannelId);
  renderAll();
}


/* ---------- Toasts & Context Menu ---------- */
function showToast(title, subtitle, onClick = null) {
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<div><strong>${title}</strong><div class="muted" style="font-size:12px;">${subtitle}</div></div>`;
  if (onClick) el.addEventListener("click", () => { onClick(); el.remove(); });
  els.toastStack.appendChild(el);
  setTimeout(() => { el.remove(); }, 5000);
}


function hideServerContextMenu() {
  els.serverContextMenu?.classList.add("hidden");
  state.ctxServer = null;
}

function openServerContextMenu(x, y, srv) {
  if (!els.serverContextMenu || !srv) return;
  hideContextMenu();
  state.ctxServer = srv;
  const ar = state.lang === "ar";
  const editBtn = els.serverContextMenu.querySelector('[data-sctx="edit"]');
  const delBtn = els.serverContextMenu.querySelector('[data-sctx="delete"]');
  if (editBtn) editBtn.textContent = ar ? "تعديل الاسم / الأيقونة" : "Edit Name / Icon";
  if (delBtn) delBtn.textContent = ar ? "حذف" : "Delete";

  els.serverContextMenu.classList.remove("hidden");
  const rect = els.serverContextMenu.getBoundingClientRect();
  const px = Math.min(x, window.innerWidth - (rect.width || 190) - 8);
  const py = Math.min(y, window.innerHeight - (rect.height || 100) - 8);
  els.serverContextMenu.style.left = `${Math.max(8, px)}px`;
  els.serverContextMenu.style.top = `${Math.max(8, py)}px`;
}

els.serverContextMenu?.addEventListener("click", async (e) => {
  const action = e.target.closest(".ctx-item")?.dataset?.sctx;
  const srv = state.ctxServer;
  hideServerContextMenu();
  if (!action || !srv) return;

  if (action === "edit") {
    els.editServerName.value = srv.name || "";
    els.editServerIcon.value = srv.icon || "";
    els.editServerForm.dataset.serverId = srv.id;
    els.editServerDialog.showModal();
  } else if (action === "delete") {
    const ar = state.lang === "ar";
    const ok = window.confirm(ar ? `هل تريد حذف "${srv.name}" نهائياً؟` : `Delete "${srv.name}" permanently?`);
    if (!ok) return;
    if (db && fbFns) {
      await fbFns.deleteDoc(fbFns.doc(db, "servers", srv.id));
    }
    if (state.activeServerId === srv.id) {
      state.mode = "friends";
      state.activeServerId = null;
      state.activeChannelId = null;
      renderAll();
    }
  }
});

els.editServerForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const sid = e.currentTarget.dataset.serverId;
  const name = els.editServerName.value.trim();
  const icon = els.editServerIcon.value.trim() || name.charAt(0).toUpperCase();
  if (!sid || !name) return;
  if (db && fbFns) {
    await fbFns.updateDoc(fbFns.doc(db, "servers", sid), { name, icon });
  }
  els.editServerDialog.close();
});

function hideContextMenu() {
  els.userContextMenu.classList.add("hidden");
  state.ctxTarget = null;
  state.ctxFromDm = false;
}

function canMessageUser(targetUser) {
  if (!targetUser || targetUser.id === state.profile.id) return true;
  const full = resolveUser(targetUser.id, targetUser);
  if (!full.require_friend_to_dm) return true;
  return state.friends.some((f) => f.id === full.id);
}

function showPrivacyBlockedToast(targetUser) {
  const uname = targetUser?.username || "user";
  showToast(
    state.lang === "ar" ? "الرسائل مقفلة" : "Direct Messages Restricted",
    state.lang === "ar"
      ? `@${uname} يقبل الرسائل من الأصدقاء فقط. أرسل طلب صداقة أو اقبل الطلب أولاً.`
      : `@${uname} only accepts messages from friends. Accept or send a friend request first.`
  );
}

function openUserContextMenu(x, y, user, fromDm = false, reqDir = null) {
  const full = resolveUser(user.id, user);
  state.ctxTarget = full;
  state.ctxFromDm = fromDm;
  const isFriend = state.friends.some((f) => f.id === full.id);
  els.ctxAcceptReqBtn.classList.toggle("hidden", reqDir !== "incoming");
  els.ctxDeclineReqBtn.classList.toggle("hidden", reqDir !== "incoming");
  els.ctxCancelReqBtn.classList.toggle("hidden", reqDir !== "outgoing");
  els.ctxRemoveFriendBtn.classList.toggle("hidden", !isFriend || Boolean(reqDir));
  els.ctxCloseDmBtn.classList.toggle("hidden", !fromDm);

  els.userContextMenu.classList.remove("hidden");
  const mw = 196, mh = 180;
  const left = Math.min(Math.max(8, x), window.innerWidth - mw - 8);
  const top = Math.min(Math.max(8, y), window.innerHeight - mh - 8);
  els.userContextMenu.style.left = `${left}px`;
  els.userContextMenu.style.top = `${top}px`;
}

function updatePendingBadges() {
  const count = state.incomingRequests.length;
  els.sidebarPendingBadge.textContent = count;
  els.sidebarPendingBadge.classList.toggle("hidden", count === 0);
  els.tabPendingBadge.textContent = count;
  els.tabPendingBadge.classList.toggle("hidden", count === 0);
}

async function acceptFriendRequest(reqUser) {
  if (!db || !fbFns || !reqUser?.id) return;
  const target = resolveUser(reqUser.id, reqUser);
  const me = {
    id: state.profile.id,
    username: state.profile.username,
    display_name: state.profile.display_name || state.profile.username,
    avatar_color: state.profile.avatar_color || "#5865f2",
    avatar_url: state.profile.avatar_url || null,
    presence: state.profile.presence || "online",
    custom_status: state.profile.custom_status || "",
  };
  await fbFns.setDoc(fbFns.doc(db, "friendships", state.profile.id, "list", target.id), target);
  await fbFns.setDoc(fbFns.doc(db, "friendships", target.id, "list", state.profile.id), me);
  try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", state.profile.id, "incoming", target.id)); } catch {}
  try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", target.id, "outgoing", state.profile.id)); } catch {}
  showToast(
    state.lang === "ar" ? "تم قبول الطلب" : "Friend Added",
    state.lang === "ar" ? `أصبحتما أصدقاء مع @${target.username}` : `You are now friends with @${target.username}!`
  );
}

async function declineOrCancelRequest(peerId, direction) {
  if (!db || !fbFns || !peerId) return;
  if (direction === "incoming") {
    try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", state.profile.id, "incoming", peerId)); } catch {}
    try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", peerId, "outgoing", state.profile.id)); } catch {}
  } else {
    try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", state.profile.id, "outgoing", peerId)); } catch {}
    try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", peerId, "incoming", state.profile.id)); } catch {}
  }
}

async function removeFriend(peerId) {
  if (!db || !fbFns || !peerId) return;
  try { await fbFns.deleteDoc(fbFns.doc(db, "friendships", state.profile.id, "list", peerId)); } catch {}
  try { await fbFns.deleteDoc(fbFns.doc(db, "friendships", peerId, "list", state.profile.id)); } catch {}
  showToast(
    state.lang === "ar" ? "تمت إزالة الصديق" : "Friend Removed",
    state.lang === "ar" ? "تم حذف الصديق من القائمة." : "Removed from your friends list."
  );
}

/* ---------- Rendering ---------- */
function renderAll() {
  renderSelf();
  renderServers();
  renderSidebar();
  renderMain();
  renderRightPanel();
  syncAudioIcons();
}

function renderSelf() {
  paintAvatar(els.selfAvatar, state.profile.display_name || state.profile.username, state.profile.avatar_color, state.profile.avatar_url);
  els.selfPresenceDot.className = `presence-dot ${state.profile.presence || "online"}`;
  els.selfName.textContent = state.profile.display_name || state.profile.username;
  els.selfSub.textContent = state.profile.custom_status || presenceLabel(state.profile.presence || "online");
  els.myUsernameChip.textContent = `@${state.profile.username}`;
}

function renderServers() {
  const isHome = state.mode === "friends" || state.mode === "dm";
  els.homeRailItem.classList.toggle("active", isHome);
  els.homeBtn.classList.toggle("active", isHome);
  els.serversList.innerHTML = "";
  state.servers.forEach((srv) => {
    const active = state.mode === "server" && state.activeServerId === srv.id;
    const item = document.createElement("div");
    item.className = "rail-item" + (active ? " active" : "");
    const pill = document.createElement("span");
    pill.className = "rail-pill";
    const btn = document.createElement("button");
    btn.className = "server-btn" + (active ? " active" : "");
    btn.title = srv.name;
    btn.textContent = (srv.icon || srv.name.charAt(0) || "S").slice(0, 2).toUpperCase();
    btn.addEventListener("click", () => {
      state.mode = "server";
      state.activeServerId = srv.id;
      const firstCh = srv.channels?.[0];
      if (firstCh) {
        state.activeChannelId = firstCh.id;
        state.activeChannelKind = firstCh.kind || "text";
        if (firstCh.kind === "voice") subscribeVoiceRoomParticipants(voiceRoomIdFor(srv.id, firstCh.id));
        else subscribeMessages(firstCh.id);
      }
      closeDrawers();
      renderAll();
    });
    btn.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      openServerContextMenu(e.clientX, e.clientY, srv);
    });
    item.append(pill, btn);
    els.serversList.appendChild(item);
  });
}

function renderSidebar() {
  const isHome = state.mode === "friends" || state.mode === "dm";
  els.homeSidebarHeader.classList.toggle("hidden", !isHome);
  els.serverSidebarHeader.classList.toggle("hidden", isHome);
  els.homeNav.classList.toggle("hidden", !isHome);
  els.serverNav.classList.toggle("hidden", isHome);
  els.openFriendsTabBtn.classList.toggle("active", state.mode === "friends");

  if (isHome) {
    const q = (els.dmQuickSearch.value || "").trim().toLowerCase();
    els.dmList.innerHTML = "";
    const filtered = state.dmThreads
      .map((d) => resolveUser(d.id, d))
      .filter((d) => !q || (d.display_name || "").toLowerCase().includes(q) || (d.username || "").toLowerCase().includes(q));

    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "muted";
      empty.style.cssText = "font-size:12px;padding:8px;";
      empty.textContent = state.lang === "ar" ? "لا توجد محادثات خاصة بعد." : "No direct messages yet.";
      els.dmList.appendChild(empty);
      return;
    }

    filtered.forEach((d) => {
      const row = document.createElement("div");
      row.className = "channel-row";
      const btn = document.createElement("button");
      btn.className = "dm-item" + (state.mode === "dm" && state.activeDmUser?.id === d.id ? " active" : "");
      const wrap = document.createElement("div");
      wrap.className = "avatar-wrap";
      const av = document.createElement("div");
      av.className = "avatar sm";
      paintAvatar(av, d.display_name || d.username, d.avatar_color, d.avatar_url);
      const dot = document.createElement("span");
      dot.className = `presence-dot ${d.presence || "online"}`;
      wrap.append(av, dot);
      const label = document.createElement("span");
      label.className = "dm-label";
      label.textContent = d.display_name || d.username;
      btn.append(wrap, label);
      btn.addEventListener("click", () => openDm(d));
      btn.addEventListener("contextmenu", (e) => { e.preventDefault(); openUserContextMenu(e.clientX, e.clientY, d, true); });

      const closeBtn = document.createElement("button");
      closeBtn.className = "dm-close-btn";
      closeBtn.title = "Close DM";
      closeBtn.textContent = "×";
      closeBtn.addEventListener("click", (e) => { e.stopPropagation(); removeDmThread(d.id); });

      row.append(btn, closeBtn);
      els.dmList.appendChild(row);
    });
    return;
  }

  const srv = state.servers.find((s) => s.id === state.activeServerId);
  els.sidebarTitle.textContent = srv ? srv.name : "Ruzcord";
  els.textChannelsList.innerHTML = "";
  els.voiceChannelsList.innerHTML = "";
  (srv?.channels || []).forEach((ch) => {
    const isVoice = ch.kind === "voice";
    const roomId = isVoice ? voiceRoomIdFor(srv.id, ch.id) : null;
    const active = state.activeChannelId === ch.id;
    const row = document.createElement("div");
    row.className = "channel-row";

    const btn = document.createElement("button");
    btn.className = "channel-item" + (active ? " active" : "");
    const ic = document.createElement("span");
    ic.className = "ch-icon";
    ic.innerHTML = isVoice ? SVG_VOICE : SVG_HASH;
    const lb = document.createElement("span");
    lb.className = "ch-label";
    lb.textContent = ch.name;
    btn.append(ic, lb);

    btn.addEventListener("click", () => {
      state.activeChannelId = ch.id;
      state.activeChannelKind = ch.kind || "text";
      if (isVoice) {
        subscribeVoiceRoomParticipants(roomId);
        if (state.joinedVoiceRoomId !== roomId) joinVoiceRoom(srv.id, ch.id, ch.name);
      } else {
        subscribeMessages(ch.id);
      }
      closeDrawers();
      renderAll();
    });

    const del = document.createElement("button");
    del.className = "ch-del-btn";
    del.title = "Delete Channel";
    del.textContent = "×";
    del.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (!confirm(`Delete #${ch.name}?`)) return;
      if (db && fbFns) {
        await fbFns.deleteDoc(fbFns.doc(db, "servers", srv.id, "channels", ch.id));
      } else {
        srv.channels = srv.channels.filter((c) => c.id !== ch.id);
      }
      if (state.activeChannelId === ch.id) state.activeChannelId = null;
      renderSidebar();
      renderMain();
    });

    row.append(btn, del);
    const holder = isVoice ? els.voiceChannelsList : els.textChannelsList;
    holder.appendChild(row);

    // Show active participants right beneath the voice channel name
    if (isVoice && state.voicePeers[roomId]) {
      const peers = Object.values(state.voicePeers[roomId]);
      if (peers.length) {
        const sub = document.createElement("div");
        sub.className = "voice-sub-peers";
        peers.forEach((p) => {
          const pe = document.createElement("div");
          pe.className = "voice-sub-peer";
          const av = document.createElement("div");
          av.className = "avatar xs";
          paintAvatar(av, p.display_name || "User", p.avatar_color, p.avatar_url);
          const nm = document.createElement("span");
          nm.textContent = p.display_name || "User";
          pe.append(av, nm);
          sub.appendChild(pe);
        });
        holder.appendChild(sub);
      }
    }
  });
}

function renderMain() {
  const isFriends = state.mode === "friends";
  els.friendsTopBar.classList.toggle("hidden", !isFriends);
  els.channelTopBar.classList.toggle("hidden", isFriends);
  els.friendsView.classList.toggle("hidden", !isFriends);

  const isVoice = state.mode === "server" && state.activeChannelKind === "voice";
  els.voiceView.classList.toggle("hidden", !isVoice);
  els.chatView.classList.toggle("hidden", isFriends || isVoice);

  if (isFriends) {
    renderFriendsMain();
    return;
  }

  if (isVoice) {
    const srv = state.servers.find((s) => s.id === state.activeServerId);
    const ch = srv?.channels?.find((c) => c.id === state.activeChannelId);
    const roomId = srv && ch ? voiceRoomIdFor(srv.id, ch.id) : null;
    els.headerIcon.innerHTML = SVG_VOICE;
    els.headerTitle.textContent = ch?.name || "Voice Lounge";
    els.headerSubtitle.textContent = srv?.name || "";
    els.voiceStageTitle.textContent = ch?.name || "Voice Lounge";

    const joined = roomId && state.joinedVoiceRoomId === roomId;
    els.stageJoinBtn.classList.toggle("hidden", joined);
    els.stageLeaveBtn.classList.toggle("hidden", !joined);

    const peers = roomId && state.voicePeers[roomId] ? Object.values(state.voicePeers[roomId]) : [];
    els.voiceParticipantsGrid.innerHTML = "";
    if (!peers.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.style.gridColumn = "1 / -1";
      empty.textContent = state.lang === "ar" ? "اضغط دخول الفويس لبدء المكالمة الصوتية." : "No one is in this voice room yet. Click Join Voice!";
      els.voiceParticipantsGrid.appendChild(empty);
    } else {
      peers.forEach((p) => {
        const tile = document.createElement("div");
        tile.className = "voice-tile speaking";
        const av = document.createElement("div");
        av.className = "avatar lg";
        paintAvatar(av, p.display_name || "User", p.avatar_color, p.avatar_url);
        const nm = document.createElement("div");
        nm.className = "voice-tile-name";
        nm.textContent = p.display_name || "User";
        tile.append(av, nm);
        els.voiceParticipantsGrid.appendChild(tile);
      });
    }
    return;
  }

  if (state.mode === "dm" && state.activeDmUser) {
    els.headerIcon.innerHTML = "";
    els.headerTitle.textContent = state.activeDmUser.display_name || state.activeDmUser.username;
    els.headerSubtitle.textContent = `@${state.activeDmUser.username || "user"}`;
    els.messageInput.placeholder = `Message @${state.activeDmUser.username || "user"}`;
  } else {
    const srv = state.servers.find((s) => s.id === state.activeServerId);
    const ch = srv?.channels?.find((c) => c.id === state.activeChannelId);
    els.headerIcon.innerHTML = SVG_HASH;
    els.headerTitle.textContent = ch?.name || "general";
    els.headerSubtitle.textContent = srv?.name || "";
    els.messageInput.placeholder = `Message #${ch?.name || "general"}`;
  }
  renderMessages();
}

function renderFriendsMain() {
  updatePendingBadges();
  document.querySelectorAll(".ftab").forEach((b) => {
    b.classList.toggle("active", b.dataset.ftab === state.friendsTab);
  });
  const isAdd = state.friendsTab === "add";
  els.addFriendPanel.classList.toggle("hidden", !isAdd);
  els.friendsListPanel.classList.toggle("hidden", isAdd);
  if (isAdd) return;

  const q = (els.friendsSearchInput.value || "").trim().toLowerCase();
  els.friendsList.innerHTML = "";

  if (state.friendsTab === "pending") {
    const incoming = state.incomingRequests
      .map((r) => ({ ...resolveUser(r.id, r), _dir: "incoming" }))
      .filter((r) => !q || (r.display_name || "").toLowerCase().includes(q) || (r.username || "").toLowerCase().includes(q));
    const outgoing = state.outgoingRequests
      .map((r) => ({ ...resolveUser(r.id, r), _dir: "outgoing" }))
      .filter((r) => !q || (r.display_name || "").toLowerCase().includes(q) || (r.username || "").toLowerCase().includes(q));
    const allPending = [...incoming, ...outgoing];
    els.friendsCountLabel.textContent = `PENDING — ${allPending.length}`;

    if (!allPending.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.style.padding = "22px 6px";
      empty.textContent = t("no_pending");
      els.friendsList.appendChild(empty);
      return;
    }

    allPending.forEach((req) => {
      const row = document.createElement("div");
      row.className = "friend-row";
      row.addEventListener("click", () => openDm(req));
      row.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        openUserContextMenu(e.clientX, e.clientY, req, false, req._dir);
      });

      const meta = document.createElement("div");
      meta.className = "friend-meta";
      const wrap = document.createElement("div");
      wrap.className = "avatar-wrap";
      const av = document.createElement("div");
      av.className = "avatar md";
      paintAvatar(av, req.display_name || req.username, req.avatar_color, req.avatar_url);
      wrap.append(av);
      const info = document.createElement("div");
      const name = document.createElement("div");
      name.className = "friend-name";
      name.textContent = `${req.display_name || req.username} `;
      const handle = document.createElement("span");
      handle.className = "muted";
      handle.style.fontSize = "12px";
      handle.textContent = `@${req.username}`;
      name.appendChild(handle);
      const status = document.createElement("div");
      status.className = "friend-status";
      status.textContent = req._dir === "incoming"
        ? (state.lang === "ar" ? "طلب صداقة وارد" : "Incoming Friend Request")
        : (state.lang === "ar" ? "طلب صداقة مُرسل" : "Outgoing Friend Request");
      info.append(name, status);
      meta.append(wrap, info);

      const actions = document.createElement("div");
      actions.className = "friend-actions";
      if (req._dir === "incoming") {
        const okBtn = document.createElement("button");
        okBtn.className = "circle-action-btn accept";
        okBtn.title = state.lang === "ar" ? "قبول" : "Accept";
        okBtn.innerHTML = SVG_CHECK;
        okBtn.addEventListener("click", (e) => { e.stopPropagation(); acceptFriendRequest(req); });
        actions.appendChild(okBtn);
      }
      const xBtn = document.createElement("button");
      xBtn.className = "circle-action-btn decline";
      xBtn.title = req._dir === "incoming" ? (state.lang === "ar" ? "رفض" : "Ignore") : (state.lang === "ar" ? "إلغاء الطلب" : "Cancel Request");
      xBtn.innerHTML = SVG_X;
      xBtn.addEventListener("click", (e) => { e.stopPropagation(); declineOrCancelRequest(req.id, req._dir); });
      actions.appendChild(xBtn);

      row.append(meta, actions);
      els.friendsList.appendChild(row);
    });
    return;
  }

  const enriched = state.friends.map((f) => resolveUser(f.id, f));
  let list = state.friendsTab === "online"
    ? enriched.filter((f) => (f.presence || "online") !== "offline")
    : enriched;
  if (q) {
    list = list.filter((f) => (f.display_name || "").toLowerCase().includes(q) || (f.username || "").toLowerCase().includes(q));
  }

  const labelKey = state.friendsTab === "online" ? "ONLINE" : "ALL FRIENDS";
  els.friendsCountLabel.textContent = `${labelKey} — ${list.length}`;

  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.style.padding = "22px 6px";
    empty.textContent = state.friendsTab === "online" ? t("no_online") : t("no_friends");
    els.friendsList.appendChild(empty);
    return;
  }

  list.forEach((f) => {
    const row = document.createElement("div");
    row.className = "friend-row";
    // Left-click goes straight to DMs!
    row.addEventListener("click", () => openDm(f));
    // Right-click opens Discord-style context menu!
    row.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      openUserContextMenu(e.clientX, e.clientY, f, false);
    });

    const meta = document.createElement("div");
    meta.className = "friend-meta";
    const wrap = document.createElement("div");
    wrap.className = "avatar-wrap";
    const av = document.createElement("div");
    av.className = "avatar md";
    paintAvatar(av, f.display_name || f.username, f.avatar_color, f.avatar_url);
    const dot = document.createElement("span");
    dot.className = `presence-dot ${f.presence || "online"}`;
    wrap.append(av, dot);
    const info = document.createElement("div");
    const name = document.createElement("div");
    name.className = "friend-name";
    name.textContent = f.display_name || f.username;
    const status = document.createElement("div");
    status.className = "friend-status";
    status.textContent = f.custom_status || presenceLabel(f.presence || "online");
    info.append(name, status);
    meta.append(wrap, info);

    const actions = document.createElement("div");
    actions.className = "friend-actions";
    const msgBtn = document.createElement("button");
    msgBtn.className = "circle-action-btn";
    msgBtn.title = "Message";
    msgBtn.innerHTML = SVG_MSG;
    msgBtn.addEventListener("click", (e) => { e.stopPropagation(); openDm(f); });
    const moreBtn = document.createElement("button");
    moreBtn.className = "circle-action-btn";
    moreBtn.title = "More";
    moreBtn.innerHTML = SVG_MORE;
    moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const rect = moreBtn.getBoundingClientRect();
      openUserContextMenu(rect.right - 190, rect.bottom + 6, f, false);
    });
    actions.append(msgBtn, moreBtn);

    row.append(meta, actions);
    els.friendsList.appendChild(row);
  });
}

function renderMessages() {
  const c = els.messagesContainer;
  c.innerHTML = "";
  const welcome = document.createElement("div");
  welcome.className = "chat-welcome";
  const wt = document.createElement("h2");
  wt.textContent = state.mode === "dm" && state.activeDmUser ? `@${state.activeDmUser.username}` : `#${els.headerTitle.textContent}`;
  const ws = document.createElement("p");
  ws.className = "muted";
  ws.textContent = state.mode === "dm" ? "This is the start of your direct message history." : `Welcome to #${els.headerTitle.textContent}!`;
  welcome.append(wt, ws);
  c.appendChild(welcome);

  let lastDay = "";
  let prevMsg = null;

  const sortedMessages = [...state.messages].sort((a, b) => {
    const diff = msgTime(a) - msgTime(b);
    if (diff !== 0) return diff;
    return String(a.id || "").localeCompare(String(b.id || ""));
  });

  sortedMessages.forEach((m) => {
    const mTs = msgTime(m);
    const day = formatDayLabel(mTs);
    if (day !== lastDay) {
      lastDay = day;
      const div = document.createElement("div");
      div.className = "date-divider";
      div.textContent = day;
      c.appendChild(div);
      prevMsg = null;
    }

    const grouped = prevMsg && prevMsg.author_id === m.author_id && (mTs - msgTime(prevMsg)) < 5 * 60 * 1000;
    const row = document.createElement("div");
    row.className = "msg-row" + (grouped ? " grouped" : "");

    const gutter = document.createElement("div");
    gutter.className = "msg-gutter";
    if (grouped) {
      const ht = document.createElement("span");
      ht.className = "msg-hover-time";
      ht.textContent = formatTime(mTs);
      gutter.appendChild(ht);
    } else {
      const av = document.createElement("div");
      av.className = "avatar md";
      av.style.cursor = "pointer";
      const u = resolveUser(m.author_id, { id: m.author_id, display_name: m.author, username: m.author_username || m.author, avatar_color: m.avatar_color, avatar_url: m.avatar_url });
      paintAvatar(av, u.display_name || m.author, u.avatar_color || m.avatar_color, u.avatar_url || m.avatar_url);
      av.addEventListener("click", () => openProfileCard(u));
      gutter.appendChild(av);
    }

    const body = document.createElement("div");
    body.className = "msg-body";
    if (!grouped) {
      const hdr = document.createElement("div");
      hdr.className = "msg-header";
      const authEl = document.createElement("span");
      authEl.className = "msg-author";
      authEl.textContent = m.author || "User";
      authEl.addEventListener("click", () => openProfileCard(resolveUser(m.author_id, { id: m.author_id, display_name: m.author, username: m.author_username || m.author, avatar_color: m.avatar_color, avatar_url: m.avatar_url })));
      const tm = document.createElement("span");
      tm.className = "msg-time";
      tm.textContent = formatTime(mTs);
      hdr.append(authEl, tm);
      body.appendChild(hdr);
    }

    const txt = document.createElement("div");
    txt.className = "msg-text";
    txt.textContent = m.content || "";
    body.appendChild(txt);

    // Reactions
    const rx = m.reactions || {};
    const rxKeys = Object.keys(rx).filter((k) => Array.isArray(rx[k]) && rx[k].length);
    if (rxKeys.length) {
      const rwrap = document.createElement("div");
      rwrap.className = "msg-reactions";
      rxKeys.forEach((em) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "reaction-chip" + (rx[em].includes(state.profile.id) ? " mine" : "");
        chip.textContent = `${em} ${rx[em].length}`;
        chip.addEventListener("click", () => toggleReaction(m, em));
        rwrap.appendChild(chip);
      });
      body.appendChild(rwrap);
    }

    // Hover Actions
    const acts = document.createElement("div");
    acts.className = "msg-actions";
    ["👍", "❤️", "😂"].forEach((em) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "msg-act-btn";
      b.textContent = em;
      b.addEventListener("click", () => toggleReaction(m, em));
      acts.appendChild(b);
    });
    if (m.author_id === state.profile.id) {
      const del = document.createElement("button");
      del.type = "button";
      del.className = "msg-act-btn del";
      del.title = "Delete";
      del.textContent = "🗑";
      del.addEventListener("click", async () => {
        if (!db || !fbFns || !state.activeChannelId) return;
        await fbFns.deleteDoc(fbFns.doc(db, "messages", state.activeChannelId, "items", m.id));
      });
      acts.appendChild(del);
    }

    row.append(gutter, body, acts);
    c.appendChild(row);
    prevMsg = m;
  });

  c.scrollTop = c.scrollHeight;
}

async function toggleReaction(msg, emoji) {
  if (!db || !fbFns || !state.activeChannelId || !msg.id) return;
  const rx = { ...(msg.reactions || {}) };
  const arr = Array.isArray(rx[emoji]) ? [...rx[emoji]] : [];
  const i = arr.indexOf(state.profile.id);
  if (i >= 0) arr.splice(i, 1); else arr.push(state.profile.id);
  rx[emoji] = arr;
  await fbFns.updateDoc(fbFns.doc(db, "messages", state.activeChannelId, "items", msg.id), { reactions: rx });
}

function renderRightPanel() {
  const isHome = state.mode === "friends" || state.mode === "dm";
  els.activeNowPane.classList.toggle("hidden", !isHome);
  els.membersPane.classList.toggle("hidden", isHome);

  if (isHome) {
    const activeFriends = state.friends.map((f) => resolveUser(f.id, f)).filter((f) => f.custom_status);
    if (!activeFriends.length) {
      els.activeNowContent.className = "active-now-card";
      els.activeNowContent.innerHTML = `<strong>${t("quiet_now")}</strong><p class="muted">${t("quiet_desc")}</p>`;
    } else {
      els.activeNowContent.className = "";
      els.activeNowContent.innerHTML = "";
      activeFriends.forEach((f) => {
        const card = document.createElement("div");
        card.className = "active-now-item";
        const wrap = document.createElement("div");
        wrap.className = "avatar-wrap";
        const av = document.createElement("div");
        av.className = "avatar sm";
        paintAvatar(av, f.display_name || f.username, f.avatar_color, f.avatar_url);
        const dot = document.createElement("span");
        dot.className = `presence-dot ${f.presence || "online"}`;
        wrap.append(av, dot);
        const info = document.createElement("div");
        const nm = document.createElement("div");
        nm.className = "member-name";
        nm.textContent = f.display_name || f.username;
        const st = document.createElement("div");
        st.className = "member-status";
        st.textContent = f.custom_status;
        info.append(nm, st);
        card.append(wrap, info);
        card.addEventListener("click", () => openProfileCard(f));
        els.activeNowContent.appendChild(card);
      });
    }
    return;
  }

  els.membersHeading.textContent = `MEMBERS — ${state.members.length}`;
  els.membersList.innerHTML = "";
  state.members.forEach((u) => {
    const item = document.createElement("div");
    item.className = "member-item";
    const wrap = document.createElement("div");
    wrap.className = "avatar-wrap";
    const av = document.createElement("div");
    av.className = "avatar sm";
    paintAvatar(av, u.display_name || u.username, u.avatar_color, u.avatar_url);
    const dot = document.createElement("span");
    dot.className = `presence-dot ${u.presence || "online"}`;
    wrap.append(av, dot);
    const meta = document.createElement("div");
    meta.className = "member-meta";
    const nm = document.createElement("div");
    nm.className = "member-name";
    nm.textContent = u.display_name || u.username;
    const st = document.createElement("div");
    st.className = "member-status";
    st.textContent = u.custom_status || `@${u.username}`;
    meta.append(nm, st);
    item.append(wrap, meta);
    item.addEventListener("click", () => openProfileCard(u));
    els.membersList.appendChild(item);
  });
}

/* ---------- WebRTC Voice Rooms (Fixed!) ---------- */
function subscribeVoiceRoomParticipants(roomId) {
  if (!db || !fbFns || !roomId) return;
  if (unsubVoiceRoom) { unsubVoiceRoom(); unsubVoiceRoom = null; }
  unsubVoiceRoom = fbFns.onSnapshot(fbFns.collection(db, "voiceRooms", roomId, "peers"), (snap) => {
    const next = {};
    snap.docs.forEach((d) => { next[d.id] = { id: d.id, ...d.data() }; });
    state.voicePeers[roomId] = next;
    renderSidebar();
    if (state.mode === "server" && state.activeChannelKind === "voice") renderMain();
  });
}

async function joinVoiceRoom(serverId, channelId, roomName) {
  const roomId = voiceRoomIdFor(serverId, channelId);
  els.voiceFeedback.className = "feedback";
  els.voiceFeedback.textContent = "";

  if (state.joinedVoiceRoomId && state.joinedVoiceRoomId !== roomId) {
    await leaveVoiceRoom();
  }

  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    localStream.getAudioTracks().forEach((tr) => { tr.enabled = !state.muted; });
  } catch (err) {
    els.voiceFeedback.className = "feedback err";
    els.voiceFeedback.textContent = state.lang === "ar"
      ? "تعذر الوصول للمايكروفون. اسمح بإذن المايك من المتصفح."
      : "Microphone permission denied or unavailable.";
    return;
  }

  state.joinedVoiceRoomId = roomId;
  state.joinedVoiceServerId = serverId;
  state.joinedVoiceChannelId = channelId;
  state.joinedVoiceRoomName = roomName;
  els.voiceConnectedRoom.textContent = roomName;
  els.voiceStatusBar.classList.remove("hidden");
  renderAll();

  if (!db || !fbFns) return;
  try {
    // 1. Register ourselves in the room
    await fbFns.setDoc(fbFns.doc(db, "voiceRooms", roomId, "peers", state.profile.id), {
      display_name: state.profile.display_name || state.profile.username,
      avatar_color: state.profile.avatar_color || "#5865f2",
      avatar_url: state.profile.avatar_url || null,
      joined_at: Date.now(),
    });
    subscribeVoiceRoomParticipants(roomId);

    // 2. Listen to signals BEFORE sending offers (fixes race condition!)
    if (unsubVoiceSignals) { unsubVoiceSignals(); unsubVoiceSignals = null; }
    unsubVoiceSignals = fbFns.onSnapshot(
      fbFns.collection(db, "voiceRooms", roomId, "signals"),
      (snap) => {
        snap.docChanges().forEach(async (change) => {
          if (change.type !== "added") return;
          const sig = change.doc.data();
          if (sig.to !== state.profile.id || sig.from === state.profile.id) return;
          try {
            if (sig.type === "offer") await handleOffer(roomId, sig.from, sig.sdp);
            else if (sig.type === "answer") await handleAnswer(sig.from, sig.sdp);
            else if (sig.type === "candidate") await handleCandidate(sig.from, sig.candidate);
          } catch (e) { console.warn("Signal error:", e); }
          try { await fbFns.deleteDoc(change.doc.ref); } catch {}
        });
      }
    );

    // 3. Send WebRTC offers to existing peers
    const peersSnap = await fbFns.getDocs(fbFns.collection(db, "voiceRooms", roomId, "peers"));
    for (const d of peersSnap.docs) {
      if (d.id !== state.profile.id) await createOffer(roomId, d.id);
    }
  } catch (err) {
    els.voiceFeedback.className = "feedback err";
    els.voiceFeedback.textContent = err.message || "Failed to connect to voice room.";
  }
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
        created_at: Date.now(),
      }).catch(() => {});
    }
  };
  pc.ontrack = (e) => {
    let audio = document.getElementById(`audio-${peerId}`);
    if (!audio) {
      audio = document.createElement("audio");
      audio.id = `audio-${peerId}`;
      audio.autoplay = true;
      audio.playsInline = true;
      els.remoteAudioContainer.appendChild(audio);
    }
    audio.srcObject = e.streams[0];
    audio.muted = state.deafened;
    audio.play().catch(() => {});
  };
  peerConnections[peerId] = pc;
  return pc;
}

async function flushQueuedCandidates(peerId, pc) {
  const q = pendingIceCandidates[peerId] || [];
  delete pendingIceCandidates[peerId];
  for (const cand of q) {
    try { await pc.addIceCandidate(new RTCIceCandidate(cand)); } catch {}
  }
}

async function createOffer(roomId, peerId) {
  const pc = getOrCreatePC(roomId, peerId);
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
  // MUST serialize to plain object for Firestore!
  await fbFns.addDoc(fbFns.collection(db, "voiceRooms", roomId, "signals"), {
    from: state.profile.id,
    to: peerId,
    type: "offer",
    sdp: { type: offer.type, sdp: offer.sdp },
    created_at: Date.now(),
  });
}

async function handleOffer(roomId, peerId, sdp) {
  const pc = getOrCreatePC(roomId, peerId);
  await pc.setRemoteDescription(new RTCSessionDescription(sdp));
  await flushQueuedCandidates(peerId, pc);
  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
  // MUST serialize to plain object for Firestore!
  await fbFns.addDoc(fbFns.collection(db, "voiceRooms", roomId, "signals"), {
    from: state.profile.id,
    to: peerId,
    type: "answer",
    sdp: { type: answer.type, sdp: answer.sdp },
    created_at: Date.now(),
  });
}

async function handleAnswer(peerId, sdp) {
  const pc = peerConnections[peerId];
  if (!pc || pc.currentRemoteDescription) return;
  await pc.setRemoteDescription(new RTCSessionDescription(sdp));
  await flushQueuedCandidates(peerId, pc);
}

async function handleCandidate(peerId, candidate) {
  const pc = peerConnections[peerId];
  if (!pc || !pc.remoteDescription) {
    if (!pendingIceCandidates[peerId]) pendingIceCandidates[peerId] = [];
    pendingIceCandidates[peerId].push(candidate);
    return;
  }
  try { await pc.addIceCandidate(new RTCIceCandidate(candidate)); } catch {}
}

async function leaveVoiceRoom() {
  const roomId = state.joinedVoiceRoomId;
  state.joinedVoiceRoomId = null;
  state.joinedVoiceServerId = null;
  state.joinedVoiceChannelId = null;
  state.joinedVoiceRoomName = "";
  els.voiceStatusBar.classList.add("hidden");
  if (unsubVoiceSignals) { unsubVoiceSignals(); unsubVoiceSignals = null; }
  Object.values(peerConnections).forEach((pc) => pc.close());
  Object.keys(peerConnections).forEach((k) => delete peerConnections[k]);
  Object.keys(pendingIceCandidates).forEach((k) => delete pendingIceCandidates[k]);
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
  syncAudioIcons();
}

function toggleDeafen() {
  state.deafened = !state.deafened;
  els.remoteAudioContainer.querySelectorAll("audio").forEach((a) => { a.muted = state.deafened; });
  syncAudioIcons();
}

/* ---------- Cloud Subscriptions ---------- */
function subscribeMessages(channelId) {
  if (!db || !fbFns || !channelId) return;
  if (unsubMessages) { unsubMessages(); unsubMessages = null; }
  const q = fbFns.query(fbFns.collection(db, "messages", channelId, "items"), fbFns.orderBy("created_at", "asc"));
  unsubMessages = fbFns.onSnapshot(q, (snap) => {
    state.messages = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => {
        const diff = msgTime(a) - msgTime(b);
        if (diff !== 0) return diff;
        return String(a.id || "").localeCompare(String(b.id || ""));
      });
    renderMessages();
  });
}

async function ensureSeedServer() {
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
    renderRightPanel();
    if (state.mode === "friends") renderFriendsMain();
    if (state.mode === "dm" || state.mode === "friends") renderSidebar();
  });

  fbFns.onSnapshot(fbFns.collection(db, "friendships", state.profile.id, "list"), (snap) => {
    state.friends = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    renderFriendsMain();
    renderRightPanel();
  });

  fbFns.onSnapshot(fbFns.collection(db, "friendRequests", state.profile.id, "incoming"), (snap) => {
    const next = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (state.requestsInitialized) {
      next.forEach((req) => {
        if (!state.seenIncomingIds.has(req.id)) {
          showToast(
            state.lang === "ar" ? "طلب صداقة جديد!" : "New Friend Request!",
            state.lang === "ar" ? `@${req.username} أرسل لك طلب صداقة — اضغط للعرض` : `@${req.username} sent you a friend request — click to view`,
            () => { state.mode = "friends"; state.friendsTab = "pending"; renderAll(); }
          );
        }
      });
    }
    state.incomingRequests = next;
    state.seenIncomingIds = new Set(next.map((r) => r.id));
    state.requestsInitialized = true;
    updatePendingBadges();
    if (state.mode === "friends") renderFriendsMain();
  });

  fbFns.onSnapshot(fbFns.collection(db, "friendRequests", state.profile.id, "outgoing"), (snap) => {
    state.outgoingRequests = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (state.mode === "friends" && state.friendsTab === "pending") renderFriendsMain();
  });

  fbFns.onSnapshot(fbFns.collection(db, "dmThreads", state.profile.id, "list"), (snap) => {
    state.dmThreads = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    state.dmThreads.sort((a, b) => (b.last_message_at || 0) - (a.last_message_at || 0));
    saveLocalDmThreads();
    if (state.mode === "friends" || state.mode === "dm") renderSidebar();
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
          id: user.uid, username: uniqueUser, display_name: user.displayName || uniqueUser,
          avatar_color: "#5865f2", avatar_url: user.photoURL || null,
          bio: "", custom_status: "", presence: "online", email: user.email || "",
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
    try { await reserveUsername(uname, cred.user.uid, null); }
    catch (resErr) {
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
els.dmQuickSearch.addEventListener("input", renderSidebar);
els.friendsSearchInput.addEventListener("input", renderFriendsMain);

document.querySelectorAll(".ftab").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.friendsTab = btn.dataset.ftab;
    renderFriendsMain();
  });
});

els.quickAddDmBtn.addEventListener("click", () => {
  state.mode = "friends";
  state.friendsTab = "add";
  renderAll();
  els.friendTargetInput.focus();
});

function openCreateChannel(kind = "text") {
  document.getElementById("newChannelName").value = "";
  els.newChannelKind.value = kind;
  els.channelDialog.showModal();
}
els.sidebarMenuBtn.addEventListener("click", () => openCreateChannel("text"));
els.addTextChannelBtn.addEventListener("click", () => openCreateChannel("text"));
els.addVoiceChannelBtn.addEventListener("click", () => openCreateChannel("voice"));

els.addServerBtn.addEventListener("click", () => {
  document.getElementById("newServerName").value = "";
  document.getElementById("newServerIcon").value = "";
  els.serverDialog.showModal();
});

els.mobileMenuBtn.addEventListener("click", () => els.appShell.classList.toggle("drawer-open"));
els.toggleMembersBtn.addEventListener("click", () => els.appShell.classList.toggle("members-open"));
els.drawerBackdrop.addEventListener("click", closeDrawers);

els.muteBtn.addEventListener("click", toggleMute);
els.stageMuteBtn.addEventListener("click", toggleMute);
els.deafenBtn.addEventListener("click", toggleDeafen);
els.stageDeafenBtn.addEventListener("click", toggleDeafen);
els.disconnectVoiceBtn.addEventListener("click", leaveVoiceRoom);
els.stageLeaveBtn.addEventListener("click", leaveVoiceRoom);
els.stageJoinBtn.addEventListener("click", () => {
  const srv = state.servers.find((s) => s.id === state.activeServerId);
  const ch = srv?.channels?.find((c) => c.id === state.activeChannelId);
  if (srv && ch) joinVoiceRoom(srv.id, ch.id, ch.name);
});

els.popMessageBtn.addEventListener("click", () => {
  els.profileCardDialog.close();
  if (state.popUser) openDm(state.popUser);
});

els.copyHandleBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(state.profile.username); } catch {}
  els.addFriendFeedback.className = "feedback";
  els.addFriendFeedback.textContent = `Copied @${state.profile.username}`;
});

els.addFriendForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const target = cleanUsername(els.friendTargetInput.value);
  if (!target) return;
  els.addFriendFeedback.className = "feedback";
  if (target === cleanUsername(state.profile.username)) {
    els.addFriendFeedback.className = "feedback err";
    els.addFriendFeedback.textContent = "You can't add yourself.";
    return;
  }
  if (db && fbFns && auth?.currentUser) {
    const snap = await fbFns.getDocs(fbFns.query(fbFns.collection(db, "users"), fbFns.where("username", "==", target)));
    if (snap.empty) {
      els.addFriendFeedback.className = "feedback err";
      els.addFriendFeedback.textContent = `No user found with username @${target}.`;
      return;
    }
    const fdoc = snap.docs[0];
    const fdata = { id: fdoc.id, ...fdoc.data() };
    if (state.friends.some((f) => f.id === fdata.id)) {
      els.addFriendFeedback.className = "feedback err";
      els.addFriendFeedback.textContent = state.lang === "ar" ? `أنتما أصدقاء بالفعل مع @${target}!` : `You are already friends with @${target}!`;
      return;
    }
    // If they already sent us a request, accept it automatically!
    if (state.incomingRequests.some((r) => r.id === fdata.id)) {
      await acceptFriendRequest(fdata);
      els.addFriendFeedback.textContent = state.lang === "ar" ? `تم قبول طلب @${target} — أصبحتما أصدقاء!` : `Accepted @${target}'s request — you are now friends!`;
      els.friendTargetInput.value = "";
      return;
    }
    if (state.outgoingRequests.some((r) => r.id === fdata.id)) {
      els.addFriendFeedback.textContent = state.lang === "ar" ? `أرسلت طلباً بالفعل إلى @${target}.` : `Friend request already sent to @${target}.`;
      return;
    }
    const me = {
      id: state.profile.id,
      username: state.profile.username,
      display_name: state.profile.display_name || state.profile.username,
      avatar_color: state.profile.avatar_color || "#5865f2",
      avatar_url: state.profile.avatar_url || null,
      presence: state.profile.presence || "online",
      custom_status: state.profile.custom_status || "",
      created_at: Date.now(),
    };
    await fbFns.setDoc(fbFns.doc(db, "friendRequests", fdata.id, "incoming", state.profile.id), me);
    await fbFns.setDoc(fbFns.doc(db, "friendRequests", state.profile.id, "outgoing", fdata.id), { ...fdata, created_at: Date.now() });
    els.addFriendFeedback.textContent = state.lang === "ar"
      ? `تم إرسال طلب صداقة إلى @${fdata.username}!`
      : `Friend request sent to @${fdata.username}!`;
  }
  els.friendTargetInput.value = "";
});

els.messageForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = els.messageInput.value.trim();
  if (!text || !state.activeChannelId) return;
  els.messageInput.value = "";
  const payload = {
    author_id: state.profile.id,
    author: state.profile.display_name || state.profile.username,
    author_username: state.profile.username,
    avatar_color: state.profile.avatar_color || "#5865f2",
    avatar_url: state.profile.avatar_url || null,
    content: text,
    reactions: {},
    created_at: Date.now(),
    server_ts: fbFns?.serverTimestamp ? fbFns.serverTimestamp() : Date.now(),
  };
  if (state.mode === "dm" && state.activeDmUser) {
    if (!canMessageUser(state.activeDmUser)) {
      showPrivacyBlockedToast(state.activeDmUser);
      return;
    }
    await upsertDmThread(state.activeDmUser);
  }
  if (db && fbFns) {
    await fbFns.addDoc(fbFns.collection(db, "messages", state.activeChannelId, "items"), payload);
  }
});

/* Settings */
function openSettings() {
  state.pendingAvatarUrl = undefined;
  els.accountFeedback.textContent = "";
  els.displayNameInput.value = state.profile.display_name || state.profile.username;
  els.usernameInput.value = state.profile.username;
  els.emailInput.value = state.profile.email || "";
  els.newPasswordInput.value = "";
  els.avatarColorInput.value = state.profile.avatar_color || "#5865f2";
  els.statusInput.value = state.profile.custom_status || "";
  els.presenceInput.value = state.profile.presence || "online";
  els.bioInput.value = state.profile.bio || "";
  els.languageSelect.value = state.lang;
  els.privacyDmToggle.checked = Boolean(state.profile.require_friend_to_dm);
  updatePreview();
  els.settingsDialog.showModal();
}
els.settingsBtn.addEventListener("click", openSettings);
els.selfProfileBtn.addEventListener("click", openSettings);

function updatePreview() {
  const dn = els.displayNameInput.value.trim() || els.usernameInput.value.trim() || "User";
  const un = cleanUsername(els.usernameInput.value) || "user";
  const col = els.avatarColorInput.value || "#5865f2";
  const url = state.pendingAvatarUrl === undefined ? state.profile.avatar_url : state.pendingAvatarUrl;
  els.avatarColorHex.textContent = col;
  els.previewBanner.style.backgroundColor = col;
  paintAvatar(els.previewAvatar, dn, col, url);
  els.previewDot.className = `presence-dot ${els.presenceInput.value || "online"}`;
  els.previewDisplayName.textContent = dn;
  els.previewUsername.textContent = `@${un}`;
  els.previewBio.textContent = els.bioInput.value.trim();
}
[els.displayNameInput, els.usernameInput, els.bioInput, els.avatarColorInput, els.presenceInput].forEach((el) => el.addEventListener("input", updatePreview));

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
      ? "اسم المستخدم يجب أن يكون حرفين على الأقل."
      : "Username must be at least 2 characters.";
    return;
  }
  if (db && fbFns && auth?.currentUser && newUname !== oldUname) {
    try { await reserveUsername(newUname, state.profile.id, oldUname); }
    catch (err) {
      els.accountFeedback.className = "feedback err";
      els.accountFeedback.textContent = err?.message === "USERNAME_TAKEN"
        ? (state.lang === "ar" ? `اسم المستخدم @${newUname} محجوز بالفعل.` : `Username @${newUname} is already taken.`)
        : err.message;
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
  state.profile.require_friend_to_dm = Boolean(els.privacyDmToggle.checked);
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
  }
  els.serverDialog.close();
});

els.channelForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const srv = state.servers.find((s) => s.id === state.activeServerId);
  if (!srv) return;
  const name = document.getElementById("newChannelName").value.trim();
  const kind = els.newChannelKind.value || "text";
  if (!name) return;
  if (db && fbFns) {
    await fbFns.addDoc(fbFns.collection(db, "servers", srv.id, "channels"), { name, kind, created_at: Date.now() });
    const chSnap = await fbFns.getDocs(fbFns.query(fbFns.collection(db, "servers", srv.id, "channels"), fbFns.orderBy("created_at", "asc")));
    srv.channels = chSnap.docs.map((c) => ({ id: c.id, ...c.data() }));
    renderSidebar();
  }
  els.channelDialog.close();
});


/* Context menu handlers */
document.addEventListener("click", (e) => {
  if (!els.userContextMenu.contains(e.target)) hideContextMenu();
  if (els.serverContextMenu && !els.serverContextMenu.contains(e.target)) hideServerContextMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { hideContextMenu(); hideServerContextMenu(); }
});
els.userContextMenu.querySelectorAll(".ctx-item").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const target = state.ctxTarget;
    const action = btn.dataset.ctx;
    hideContextMenu();
    if (!target) return;
    if (action === "profile") openProfileCard(target);
    else if (action === "message") openDm(target);
    else if (action === "copy") {
      try { await navigator.clipboard.writeText(target.username || ""); } catch {}
      showToast(state.lang === "ar" ? "تم النسخ" : "Copied", `@${target.username}`);
    } else if (action === "remove") {
      await removeFriend(target.id);
    } else if (action === "close_dm") {
      await removeDmThread(target.id);
    } else if (action === "accept_req") {
      await acceptFriendRequest(target);
    } else if (action === "decline_req") {
      await declineOrCancelRequest(target.id, "incoming");
    } else if (action === "cancel_req") {
      await declineOrCancelRequest(target.id, "outgoing");
    }
  });
});

/* Boot */
applyLanguage();
renderAll();
initFirebaseIfConfigured();
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js?v=5").then((reg) => reg.update()).catch(() => {});
}
