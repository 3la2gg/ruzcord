const SVG_HASH = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>';
const SVG_VOICE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
const SVG_MSG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"/></svg>';
const SVG_CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
const SVG_X = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
const SVG_MORE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
const SVG_CLOCK = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>';
const SVG_ALERT = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="16.4" x2="12" y2="16.5"/></svg>';
const SVG_REPLY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>';
const SVG_SMILE = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><line x1="9" y1="9.5" x2="9.01" y2="9.5"/><line x1="15" y1="9.5" x2="15.01" y2="9.5"/></svg>';
const SVG_TRASH = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';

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
    create_group: "Create a Group",
    group_name: "Group Name",
    group_icon: "Short Icon (1–2 letters)",
    group_friends: "Add Friends",
    group_friends_desc: "Pick friends to add to this group. Only friends can be added.",
    group_no_friends: "You have no friends yet. Add friends first, then create a group with them.",
    group_add_title: "Add Friends to Group",
    group_add_desc: "Only your friends can join this group.",
    group_add_empty: "All your friends are already in this group.",
    leave_group: "Leave Group",
    delete_group: "Delete Group",
    close: "Close",
    add: "Add",
    remove: "Remove",
    edit_profile: "Edit Profile",
    profile: "Profile",
    status: "Status",
    invisible: "Invisible",
    copy_user_id: "Copy User ID",
    badge_friend: "Friend",
    badge_self: "You",
    member_since: "Member Since",
    no_bio: "No bio yet.",
    banner_color: "Banner Color",
    reply: "Reply",
    replying_to: "Replying to",
    retry: "Retry",
    delete: "Delete",
    sending: "Sending...",
    not_sent: "Not sent",
    add_reaction: "Add Reaction",
    search_emojis: "Search emoji",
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
    ph_email: "Email",
    ph_password: "Password (min 6 chars)",
    ph_username: "Username (for new accounts, e.g. r.tx1)",
    ph_status: "Playing, chilling...",
    ph_friend_target: "Enter exact username",
    chat_welcome: "Welcome to",
    dm_start: "This is the start of your direct message history.",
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
    create_group: "إنشاء مجموعة",
    group_name: "اسم المجموعة",
    group_icon: "أيقونة قصيرة (حرف أو حرفين)",
    group_friends: "إضافة أصدقاء",
    group_friends_desc: "اختر أصدقاءك لإضافتهم إلى هذه المجموعة. لا يمكن إضافة إلا الأصدقاء.",
    group_no_friends: "ليس لديك أصدقاء بعد. أضف أصدقاء أولاً ثم أنشئ مجموعة معهم.",
    group_add_title: "إضافة أصدقاء إلى المجموعة",
    group_add_desc: "لا يمكن أن ينضم للمجموعة إلا أصدقاؤك.",
    group_add_empty: "كل أصدقائك موجودون في هذه المجموعة بالفعل.",
    leave_group: "مغادرة المجموعة",
    delete_group: "حذف المجموعة",
    close: "إغلاق",
    add: "إضافة",
    remove: "إزالة",
    edit_profile: "تعديل الملف الشخصي",
    profile: "الملف الشخصي",
    status: "الحالة",
    invisible: "مخفي",
    copy_user_id: "نسخ معرّف المستخدم",
    badge_friend: "صديق",
    badge_self: "أنت",
    member_since: "عضو منذ",
    no_bio: "لا توجد نبذة بعد.",
    banner_color: "لون الغلاف",
    reply: "رد",
    replying_to: "رداً على",
    retry: "إعادة المحاولة",
    delete: "حذف",
    sending: "جارٍ الإرسال...",
    not_sent: "لم تُرسل",
    add_reaction: "إضافة تفاعل",
    search_emojis: "ابحث عن إيموجي",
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
    ph_email: "البريد الإلكتروني",
    ph_password: "كلمة المرور (6 أحرف على الأقل)",
    ph_username: "اسم المستخدم (للحسابات الجديدة، مثال: r.tx1)",
    ph_status: "يلعب، يسترخي...",
    ph_friend_target: "اكتب اسم المستخدم بالضبط",
    chat_welcome: "مرحباً بك في",
    dm_start: "هذه بداية سجل محادثاتك الخاصة.",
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
  if (p === "invisible") return state.lang === "ar" ? "مخفي" : "Invisible";
  if (p === "offline") return state.lang === "ar" ? "غير متصل" : "Offline";
  return state.lang === "ar" ? "متصل" : "Online";
}

/* ---------- Live presence (heartbeat + offline when the tab/app closes) ---------- */
// While the app is open and visible we refresh users/{uid}.last_seen every 15s.
// Other clients treat a user as offline when last_seen is missing, older than
// 45s, or 0 (written on pagehide/beforeunload when the browser closes the tab).
const PRESENCE_HEARTBEAT_MS = 15000;
const PRESENCE_OFFLINE_AFTER_MS = 45000;
let presenceTimer = null;

function isPresenceConnected() {
  return Boolean(db && fbFns && auth?.currentUser && state.profile?.id);
}

// Presence other people should see for a user document.
function livePresence(user) {
  if (!user) return "offline";
  const chosen = user.presence || "online";
  if (chosen === "invisible" || chosen === "offline") return "offline";
  const seen = toMillis(user.last_seen);
  if (!seen || Date.now() - seen > PRESENCE_OFFLINE_AFTER_MS) return "offline";
  return chosen;
}

// Presence I see for myself (keeps "Invisible" visible to me).
function ownPresence(user) {
  return (user && user.presence) || "online";
}

async function writePresence(lastSeen) {
  if (!isPresenceConnected()) return;
  try {
    await fbFns.setDoc(fbFns.doc(db, "users", state.profile.id), { last_seen: lastSeen }, { merge: true });
  } catch {}
}

function stopPresence() {
  if (presenceTimer) { clearInterval(presenceTimer); presenceTimer = null; }
}

function startPresence() {
  stopPresence();
  if (!isPresenceConnected()) return;
  writePresence(Date.now());
  presenceTimer = setInterval(() => {
    if (document.visibilityState === "visible") writePresence(Date.now());
  }, PRESENCE_HEARTBEAT_MS);
}

// Re-evaluates derived presence for everyone shown in the UI (also runs on a timer).
let lastPresenceSignature = "";
function refreshPresenceUI() {
  if (!state.profile?.id) return;
  const parts = [];
  const add = (u) => {
    if (!u || !u.id) return;
    parts.push(`${u.id}:${u.id === state.profile.id ? ownPresence(u) : livePresence(u)}`);
  };
  add(state.profile);
  state.friends.forEach(add);
  state.members.forEach(add);
  state.dmThreads.forEach(add);
  if (state.popUser) add(state.popUser);
  const sig = parts.join("|");
  if (sig === lastPresenceSignature) return;
  lastPresenceSignature = sig;
  renderSelf();
  if (state.mode === "friends") renderFriendsMain();
  if (state.mode === "friends" || state.mode === "dm") renderSidebar();
  renderRightPanel();
  if (els.profileCardDialog?.open && state.popUser) openProfileCard(resolveUser(state.popUser.id, state.popUser));
}

function setPresenceChoice(value) {
  const next = value || "online";
  state.profile.presence = next;
  renderSelf();
  if (els.presenceInput) els.presenceInput.value = next;
  if (state.popUser && state.popUser.id === state.profile.id) openProfileCard(state.profile);
  if (isPresenceConnected()) {
    // last_seen keeps us online; invisible is hidden by livePresence for others.
    fbFns.setDoc(fbFns.doc(db, "users", state.profile.id), { presence: next, last_seen: Date.now() }, { merge: true }).catch(() => {});
  }
  const note = next === "invisible" ? ` — ${L("others see you as offline", "الآخرون يرونك غير متصل")}` : "";
  showToast(L("Status updated", "تم تحديث الحالة"), presenceLabel(next) + note);
}

function t(k) { return (I18N[state.lang] || I18N.en)[k] || k; }
function L(en, ar) { return state.lang === "ar" ? ar : en; }

function authErrText(err) {
  const code = err?.code || "";
  const ar = state.lang === "ar";
  const map = {
    "auth/invalid-credential": ar ? "الإيميل أو كلمة المرور غير صحيحة." : "Wrong email or password.",
    "auth/wrong-password": ar ? "كلمة المرور غير صحيحة." : "Wrong password.",
    "auth/user-not-found": ar ? "لا يوجد حساب بهذا الإيميل — أنشئ حساباً جديداً." : "No account with this email — create one first.",
    "auth/invalid-email": ar ? "صيغة الإيميل غير صحيحة." : "Invalid email address.",
    "auth/missing-password": ar ? "اكتب كلمة المرور." : "Enter your password.",
    "auth/email-already-in-use": ar ? "هذا الإيميل مسجّل بالفعل — جرّب تسجيل الدخول." : "This email is already registered — try signing in.",
    "auth/weak-password": ar ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل." : "Password must be at least 6 characters.",
    "auth/operation-not-allowed": ar ? "طريقة تسجيل الدخول هذه غير مفعّلة في Firebase Console (فعّل Email/Password وGoogle)." : "This sign-in method is disabled in Firebase Console (enable Email/Password and Google).",
    "auth/unauthorized-domain": ar ? "هذا الدومين غير مسموح به في Firebase Auth → Settings → Authorized domains." : "This domain isn't authorized in Firebase Auth → Settings → Authorized domains.",
    "auth/popup-blocked": ar ? "المتصفح منع النافذة المنبثقة — اسمح بها وجرّب مجدداً." : "Popup blocked by the browser — allow popups and try again.",
    "auth/popup-closed-by-user": ar ? "تم إغلاق نافذة تسجيل الدخول." : "Sign-in popup was closed.",
    "auth/network-request-failed": ar ? "تعذر الاتصال بالإنترنت." : "Network error. Check your connection.",
    "auth/too-many-requests": ar ? "محاولات كثيرة — انتظر قليلاً ثم جرّب." : "Too many attempts — wait a moment and try again.",
    "permission-denied": ar ? "تم رفض الإذن من Firestore — انشر ملف firestore.rules من الكونسول." : "Permission denied by Firestore — publish firestore.rules in the console.",
  };
  return map[code] || (err?.message || String(err));
}

let rulesWarned = false;
function notifyRulesError(err) {
  console.error("Firestore listener error:", err);
  if (err?.code === "permission-denied" && !rulesWarned) {
    rulesWarned = true;
    showToast(
      state.lang === "ar" ? "قواعد Firestore تحتاج تحديث" : "Firestore rules need update",
      state.lang === "ar" ? "انشر firestore.rules من Firebase Console لتشغيل طلبات الصداقة والصوت." : "Publish firestore.rules from Firebase Console to enable friend requests and voice."
    );
  }
}

/* ---------- State ---------- */
const state = {
  lang: localStorage.getItem("ruzcord_lang") === "ar" ? "ar" : "en",
  mode: "friends", // "friends" | "dm" | "group"
  friendsTab: "online", // "online" | "all" | "pending" | "add"
  profile: {
    id: "local-user",
    username: "user",
    display_name: "User",
    avatar_color: "#5865f2",
    banner_color: "#5865f2",
    avatar_url: null,
    bio: "",
    custom_status: "",
    presence: "online",
    email: "",
    require_friend_to_dm: false,
  },
  groups: [],
  activeGroupId: null,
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
  pendingFiles: [],
  uploading: false,
  pendingMessages: [],   // optimistic outgoing messages (pending / sent / failed)
  replyTarget: null,
  scrollToBottomOnNextRender: false,
};

let db = null, auth = null, fbFns = null, fbStorage = null;
// Set when Firebase Storage is unavailable (e.g. Spark plan / bucket not created)
// so later uploads go straight to the Firestore-chunk fallback without retrying.
let storageUnavailable = false;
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
  popBadges: document.getElementById("popBadges"),
  popMeta: document.getElementById("popMeta"),
  popMessageBtn: document.getElementById("popMessageBtn"),
  popFriendBtn: document.getElementById("popFriendBtn"),
  gifBtn: document.getElementById("gifBtn"),
  gifPicker: document.getElementById("gifPicker"),
  gifCloseBtn: document.getElementById("gifCloseBtn"),
  gifUrlInput: document.getElementById("gifUrlInput"),
  gifUrlPreview: document.getElementById("gifUrlPreview"),
  gifSendUrlBtn: document.getElementById("gifSendUrlBtn"),
  gifFileInput: document.getElementById("gifFileInput"),
  gifPickFileBtn: document.getElementById("gifPickFileBtn"),
  gifSearchForm: document.getElementById("gifSearchForm"),
  gifSearchInput: document.getElementById("gifSearchInput"),
  gifSearchStatus: document.getElementById("gifSearchStatus"),
  gifSearchGrid: document.getElementById("gifSearchGrid"),
  notifSoundToggle: document.getElementById("notifSoundToggle"),
  desktopNotifToggle: document.getElementById("desktopNotifToggle"),
  themePresets: document.getElementById("themePresets"),
  themeAccentInput: document.getElementById("themeAccentInput"),
  themeAccentHex: document.getElementById("themeAccentHex"),
  themeFontSizeSelect: document.getElementById("themeFontSizeSelect"),
  themeResetBtn: document.getElementById("themeResetBtn"),
  groupContextMenu: document.getElementById("groupContextMenu"),
  gctxEditBtn: document.getElementById("gctxEditBtn"),
  gctxAddFriendsBtn: document.getElementById("gctxAddFriendsBtn"),
  gctxLeaveBtn: document.getElementById("gctxLeaveBtn"),
  gctxDeleteBtn: document.getElementById("gctxDeleteBtn"),
  editGroupDialog: document.getElementById("editGroupDialog"),
  editGroupForm: document.getElementById("editGroupForm"),
  editGroupTitle: document.getElementById("editGroupTitle"),
  editGroupName: document.getElementById("editGroupName"),
  editGroupIcon: document.getElementById("editGroupIcon"),
  popEditBtn: document.getElementById("popEditBtn"),
  popCopyBtn: document.getElementById("popCopyBtn"),
  popSelfPanel: document.getElementById("popSelfPanel"),
  popStatusChoices: document.getElementById("popStatusChoices"),
  popCopyIdBtn: document.getElementById("popCopyIdBtn"),

  serverDialog: document.getElementById("serverDialog"),
  serverForm: document.getElementById("serverForm"),
  groupFriendsHint: document.getElementById("groupFriendsHint"),
  groupFriendPicker: document.getElementById("groupFriendPicker"),
  groupAddFriendsDialog: document.getElementById("groupAddFriendsDialog"),
  groupAddFriendsList: document.getElementById("groupAddFriendsList"),
  groupAddFriendsBtn: document.getElementById("groupAddFriendsBtn"),
  groupDangerZone: document.getElementById("groupDangerZone"),
  leaveGroupBtn: document.getElementById("leaveGroupBtn"),
  deleteGroupBtn: document.getElementById("deleteGroupBtn"),
  channelDialog: document.getElementById("channelDialog"),
  channelForm: document.getElementById("channelForm"),
  newChannelKind: document.getElementById("newChannelKind"),

  replyPreview: document.getElementById("replyPreview"),
  replyPreviewName: document.getElementById("replyPreviewName"),
  replyPreviewText: document.getElementById("replyPreviewText"),
  replyCancelBtn: document.getElementById("replyCancelBtn"),
  mentionPopup: document.getElementById("mentionPopup"),
  emojiPicker: document.getElementById("emojiPicker"),
  emojiSearch: document.getElementById("emojiSearch"),
  emojiTabs: document.getElementById("emojiTabs"),
  emojiGrid: document.getElementById("emojiGrid"),
  bannerColorInput: document.getElementById("bannerColorInput"),
  bannerColorHex: document.getElementById("bannerColorHex"),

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
  attachBtn: document.getElementById("attachBtn"),
  attachmentInput: document.getElementById("attachmentInput"),
  attachmentPreview: document.getElementById("attachmentPreview"),
  attachmentFeedback: document.getElementById("attachmentFeedback"),
  mediaViewer: document.getElementById("mediaViewer"),
  mediaViewerBody: document.getElementById("mediaViewerBody"),
  mediaViewerClose: document.getElementById("mediaViewerClose"),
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
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.dataset.i18nTitle;
    if (I18N[state.lang][key]) el.title = I18N[state.lang][key];
  });
}

function shadeHex(hex, amt) {
  let h = String(hex || "#5865f2").replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) h = "5865f2";
  const num = parseInt(h, 16);
  const r = (num >> 16) & 255, g = (num >> 8) & 255, b = num & 255;
  const f = (v) => Math.max(0, Math.min(255, Math.round(v + (amt / 100) * 255)));
  return "#" + [f(r), f(g), f(b)].map((v) => v.toString(16).padStart(2, "0")).join("");
}

function bannerStyleFor(user) {
  const base = (user && (user.banner_color || user.avatar_color)) || "#5865f2";
  return `linear-gradient(135deg, ${shadeHex(base, 18)} 0%, ${base} 46%, ${shadeHex(base, -42)} 100%)`;
}

// Normalises Firestore Timestamps, millisecond numbers and ISO strings to ms.
function toMillis(ts) {
  if (ts === null || ts === undefined) return 0;
  if (typeof ts === "number") return ts;
  if (typeof ts.toMillis === "function") { try { return ts.toMillis(); } catch { return 0; } }
  if (typeof ts.seconds === "number") return ts.seconds * 1000 + Math.floor((ts.nanoseconds || 0) / 1e6);
  const parsed = Date.parse(ts);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function msgTime(m) {
  if (!m) return 0;
  const srv = toMillis(m.server_ts);
  if (srv) return srv;
  return toMillis(m.created_at);
}

function findUserByUsername(handle) {
  const uname = cleanUsername(handle);
  if (!uname) return null;
  if (cleanUsername(state.profile.username) === uname) return state.profile;
  const fromMembers = state.members.find((u) => cleanUsername(u.username) === uname);
  if (fromMembers) return resolveUser(fromMembers.id, fromMembers);
  const fromFriends = state.friends.find((u) => cleanUsername(u.username) === uname);
  if (fromFriends) return resolveUser(fromFriends.id, fromFriends);
  return null;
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
  const merged = { ...user, ...full };
  state.popUser = merged;
  const isSelf = merged.id === state.profile.id;
  const isFriend = state.friends.some((f) => f.id === merged.id);
  const presence = isSelf ? ownPresence(merged) : livePresence(merged);

  els.popBanner.style.background = bannerStyleFor(merged);
  paintAvatar(els.popAvatar, merged.display_name || merged.username, merged.avatar_color, merged.avatar_url);
  els.popPresenceDot.className = `presence-dot lg ${presence}`;
  els.popDisplayName.textContent = merged.display_name || merged.username || "User";
  els.popUsername.textContent = `@${merged.username || "user"}`;
  els.popStatus.textContent = merged.custom_status || "";

  // Discord-style badges row
  els.popBadges.innerHTML = "";
  const presenceBadge = document.createElement("span");
  presenceBadge.className = "pop-badge presence-badge";
  const pDot = document.createElement("span");
  pDot.className = `badge-presence-dot ${presence}`;
  presenceBadge.append(pDot, document.createTextNode(presenceLabel(presence)));
  els.popBadges.appendChild(presenceBadge);
  const addBadge = (label, cls) => {
    const b = document.createElement("span");
    b.className = "pop-badge " + (cls || "");
    b.textContent = label;
    els.popBadges.appendChild(b);
  };
  if (isFriend) addBadge(t("badge_friend"), "friend");
  if (isSelf) addBadge(t("badge_self"), "self");
  if (state.groups.some((g) => g.owner_id === merged.id)) addBadge(L("Group Owner", "مالك مجموعة"), "owner");

  els.popBio.textContent = merged.bio || t("no_bio");
  els.popBio.classList.toggle("is-empty", !merged.bio);

  // Member since (shown when the account has a created_at timestamp)
  els.popMeta.innerHTML = "";
  const createdMs = toMillis(merged.created_at);
  if (createdMs) {
    const d = new Date(createdMs);
    if (!Number.isNaN(d.getTime())) {
      const label = document.createElement("span");
      label.className = "pop-meta-label";
      label.textContent = t("member_since");
      const val = document.createElement("strong");
      val.textContent = d.toLocaleDateString(state.lang === "ar" ? "ar" : "en-US", { month: "short", day: "numeric", year: "numeric" });
      els.popMeta.append(label, val);
      els.popMeta.classList.remove("hidden");
    } else {
      els.popMeta.classList.add("hidden");
    }
  } else {
    els.popMeta.classList.add("hidden");
  }

  els.popSelfPanel?.classList.toggle("hidden", !isSelf);
  if (isSelf) renderPopStatusChoices();
  els.popMessageBtn.classList.toggle("hidden", isSelf);
  els.popEditBtn.classList.toggle("hidden", !isSelf);
  updateProfileFriendButton(merged);
  if (!els.profileCardDialog.open) els.profileCardDialog.showModal();
  positionProfileCard(isSelf);
}


async function sendFriendRequestTo(target) {
  if (!db || !fbFns || !auth?.currentUser || !target?.id || target.id === state.profile.id) return;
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
  await fbFns.setDoc(fbFns.doc(db, "friendRequests", target.id, "incoming", state.profile.id), me);
  await fbFns.setDoc(fbFns.doc(db, "friendRequests", state.profile.id, "outgoing", target.id), {
    id: target.id,
    username: target.username || "user",
    display_name: target.display_name || target.username || "User",
    avatar_color: target.avatar_color || "#5865f2",
    avatar_url: target.avatar_url || null,
    presence: target.presence || "offline",
    custom_status: target.custom_status || "",
    created_at: Date.now(),
  });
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

  btn.classList.remove("danger", "accept", "secondary", "primary");
  if (isFriend) {
    btn.classList.add("danger");
    btn.textContent = L("Remove Friend", "إزالة الصديق");
    btn.onclick = async () => {
      await removeFriend(user.id);
      updateProfileFriendButton(user);
    };
  } else if (incoming) {
    btn.classList.add("accept");
    btn.textContent = L("Accept Request", "قبول الطلب");
    btn.onclick = async () => {
      await acceptFriendRequest(incoming);
      updateProfileFriendButton(user);
    };
  } else if (outgoing) {
    btn.classList.add("secondary");
    btn.textContent = L("Cancel Request", "إلغاء الطلب");
    btn.onclick = async () => {
      await declineOrCancelRequest(user.id, "outgoing");
      updateProfileFriendButton(user);
    };
  } else {
    btn.classList.add("secondary");
    btn.textContent = L("Add Friend", "إضافة صديق");
    btn.onclick = async () => {
      try {
        await sendFriendRequestTo(user);
        showToast(L("Request Sent", "تم إرسال الطلب"), `@${user.username || user.display_name || "user"}`);
        updateProfileFriendButton(user);
      } catch (err) {
        showToast(
          L("Failed to send request", "فشل إرسال الطلب"),
          err?.code === "permission-denied"
            ? L("Permission denied by Firestore.", "تم رفض الإذن من Firestore.")
            : (err?.message || String(err))
        );
      }
    };
  }
}

function renderPopStatusChoices() {
  if (!els.popStatusChoices) return;
  els.popStatusChoices.innerHTML = "";
  ["online", "idle", "dnd", "invisible"].forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pop-status-choice" + (ownPresence(state.profile) === p ? " active" : "");
    btn.dataset.status = p;
    const dot = document.createElement("span");
    dot.className = `badge-presence-dot ${p}`;
    const label = document.createElement("span");
    label.textContent = presenceLabel(p);
    btn.append(dot, label);
    btn.addEventListener("click", () => setPresenceChoice(p));
    els.popStatusChoices.appendChild(btn);
  });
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
  onChannelChanged();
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
  try {
    await fbFns.setDoc(fbFns.doc(db, "friendships", state.profile.id, "list", target.id), {
      id: target.id,
      username: target.username || "user",
      display_name: target.display_name || target.username || "User",
      avatar_color: target.avatar_color || "#5865f2",
      avatar_url: target.avatar_url || null,
      presence: target.presence || "offline",
      custom_status: target.custom_status || "",
    });
    await fbFns.setDoc(fbFns.doc(db, "friendships", target.id, "list", state.profile.id), me);
    try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", state.profile.id, "incoming", target.id)); } catch {}
    try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", target.id, "outgoing", state.profile.id)); } catch {}
    showToast(
      state.lang === "ar" ? "\u062a\u0645 \u0625\u0636\u0627\u0641\u0629 \u0635\u062f\u064a\u0642" : "Friend Added",
      state.lang === "ar" ? `\u0623\u0635\u0628\u062d\u062a\u0645\u0627 \u0623\u0635\u062f\u0642\u0627\u0621 \u0645\u0639 @${target.username}` : `You are now friends with @${target.username}!`
    );
  } catch (err) {
    console.error("acceptFriendRequest failed:", err);
    showToast(
      state.lang === "ar" ? "\u0641\u0634\u0644 \u0642\u0628\u0648\u0644 \u0627\u0644\u0637\u0644\u0628" : "Failed to accept request",
      err?.message || String(err)
    );
  }
}

async function declineOrCancelRequest(peerId, direction) {
  if (!db || !fbFns || !peerId) return;
  try {
    if (direction === "incoming") {
      try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", state.profile.id, "incoming", peerId)); } catch {}
      try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", peerId, "outgoing", state.profile.id)); } catch {}
    } else {
      try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", state.profile.id, "outgoing", peerId)); } catch {}
      try { await fbFns.deleteDoc(fbFns.doc(db, "friendRequests", peerId, "incoming", state.profile.id)); } catch {}
    }
  } catch (err) {
    console.error("declineOrCancelRequest failed:", err);
  }
}

async function removeFriend(peerId) {
  if (!db || !fbFns || !peerId) return;
  try {
    try { await fbFns.deleteDoc(fbFns.doc(db, "friendships", state.profile.id, "list", peerId)); } catch {}
    try { await fbFns.deleteDoc(fbFns.doc(db, "friendships", peerId, "list", state.profile.id)); } catch {}
    showToast(
      state.lang === "ar" ? "\u062a\u0645 \u062d\u0630\u0641 \u0627\u0644\u0635\u062f\u064a\u0642" : "Friend Removed",
      state.lang === "ar" ? "\u062a\u0645 \u062d\u0630\u0641\u0647 \u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0623\u0635\u062f\u0642\u0627\u0621." : "Removed from your friends list."
    );
  } catch (err) {
    console.error("removeFriend failed:", err);
  }
}

/* ---------- Rendering ---------- */
function renderAll() {
  renderSelf();
  renderGroups();
  renderSidebar();
  renderMain();
  renderRightPanel();
  syncAudioIcons();
}

function renderSelf() {
  paintAvatar(els.selfAvatar, state.profile.display_name || state.profile.username, state.profile.avatar_color, state.profile.avatar_url);
  els.selfPresenceDot.className = `presence-dot ${ownPresence(state.profile)}`;
  els.selfName.textContent = state.profile.display_name || state.profile.username;
  els.selfSub.textContent = state.profile.custom_status || presenceLabel(ownPresence(state.profile));
  els.myUsernameChip.textContent = `@${state.profile.username}`;
}

function renderGroups() {
  const isHome = state.mode === "friends" || state.mode === "dm";
  els.homeRailItem.classList.toggle("active", isHome);
  els.homeBtn.classList.toggle("active", isHome);
  els.serversList.innerHTML = "";
  state.groups.forEach((grp) => {
    const active = state.mode === "group" && state.activeGroupId === grp.id;
    const item = document.createElement("div");
    item.className = "rail-item" + (active ? " active" : "");
    const pill = document.createElement("span");
    pill.className = "rail-pill";
    const btn = document.createElement("button");
    btn.className = "server-btn" + (active ? " active" : "");
    btn.title = grp.name;
    btn.dataset.groupId = grp.id;
    btn.dataset.groupName = grp.name;
    btn.textContent = (grp.icon || grp.name.charAt(0) || "G").slice(0, 2).toUpperCase();
    btn.addEventListener("click", () => enterGroup(grp.id));
    btn.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      openGroupContextMenu(e.clientX, e.clientY, grp);
    });
    item.append(pill, btn);
    els.serversList.appendChild(item);
  });
}

function enterGroup(groupId) {
  const grp = state.groups.find((g) => g.id === groupId);
  if (!grp) { state.mode = "friends"; renderAll(); return; }
  state.mode = "group";
  state.activeGroupId = grp.id;
  state.activeDmUser = null;
  onChannelChanged();
  const first = (grp.channels || [])[0];
  if (first) {
    state.activeChannelId = first.id;
    state.activeChannelKind = first.kind || "text";
    if (first.kind === "voice") {
      state.messages = [];
      subscribeVoiceRoomParticipants(voiceRoomIdFor(grp.id, first.id));
    } else {
      subscribeMessages(first.id);
    }
  } else {
    state.activeChannelId = null;
    state.activeChannelKind = "text";
    state.messages = [];
    if (unsubMessages) { unsubMessages(); unsubMessages = null; }
  }
  closeDrawers();
  renderAll();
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
      dot.className = `presence-dot ${livePresence(d)}`;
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

  const grp = state.groups.find((g) => g.id === state.activeGroupId);
  const canManage = Boolean(grp && grp.owner_id === state.profile.id);
  els.sidebarMenuBtn.classList.toggle("hidden", !canManage);
  els.addTextChannelBtn.classList.toggle("hidden", !canManage);
  els.addVoiceChannelBtn.classList.toggle("hidden", !canManage);
  els.sidebarTitle.textContent = grp ? grp.name : "Group";
  els.textChannelsList.innerHTML = "";
  els.voiceChannelsList.innerHTML = "";
  (grp?.channels || []).forEach((ch) => {
    const isVoice = ch.kind === "voice";
    const roomId = isVoice ? voiceRoomIdFor(grp.id, ch.id) : null;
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
      onChannelChanged();
      state.activeChannelId = ch.id;
      state.activeChannelKind = ch.kind || "text";
      if (isVoice) {
        state.messages = [];
        subscribeVoiceRoomParticipants(roomId);
        if (state.joinedVoiceRoomId !== roomId) joinVoiceRoom(grp.id, ch.id, ch.name);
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
      if (!confirm(L(`Delete #${ch.name}?`, `حذف #${ch.name}؟`))) return;
      if (db && fbFns) {
        try {
          await fbFns.deleteDoc(fbFns.doc(db, "groups", grp.id, "channels", ch.id));
        } catch (err) {
          showToast(L("Delete failed", "فشل الحذف"), err?.message || String(err));
          return;
        }
      }
      const remaining = (grp.channels || []).filter((c) => c.id !== ch.id);
      grp.channels = remaining;
      if (state.activeChannelId === ch.id) {
        if (isVoice && state.joinedVoiceServerId === grp.id && state.joinedVoiceChannelId === ch.id) leaveVoiceRoom();
        onChannelChanged();
        const next = remaining[0];
        if (next) {
          state.activeChannelId = next.id;
          state.activeChannelKind = next.kind || "text";
          if (next.kind === "voice") {
            state.messages = [];
            subscribeVoiceRoomParticipants(voiceRoomIdFor(grp.id, next.id));
          } else {
            subscribeMessages(next.id);
          }
        } else {
          state.activeChannelId = null;
          state.activeChannelKind = "text";
          state.messages = [];
          if (unsubMessages) { unsubMessages(); unsubMessages = null; }
        }
      }
      renderAll();
    });

    row.append(btn);
    if (canManage) row.appendChild(del);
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

  const isVoice = state.mode === "group" && state.activeChannelKind === "voice";
  els.voiceView.classList.toggle("hidden", !isVoice);
  els.chatView.classList.toggle("hidden", isFriends || isVoice);

  if (isFriends) {
    renderFriendsMain();
    return;
  }

  if (isVoice) {
    const grp = state.groups.find((g) => g.id === state.activeGroupId);
    const ch = grp?.channels?.find((c) => c.id === state.activeChannelId);
    const roomId = grp && ch ? voiceRoomIdFor(grp.id, ch.id) : null;
    els.headerIcon.innerHTML = SVG_VOICE;
    els.headerTitle.textContent = ch?.name || "Voice Lounge";
    els.headerSubtitle.textContent = grp?.name || "";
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
    const grp = state.groups.find((g) => g.id === state.activeGroupId);
    const ch = grp?.channels?.find((c) => c.id === state.activeChannelId);
    els.headerIcon.innerHTML = SVG_HASH;
    els.headerTitle.textContent = ch?.name || "general";
    els.headerSubtitle.textContent = grp?.name || "";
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
    els.friendsCountLabel.textContent = `${t("tab_pending")} — ${allPending.length}`;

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
    ? enriched.filter((f) => livePresence(f) !== "offline")
    : enriched;
  if (q) {
    list = list.filter((f) => (f.display_name || "").toLowerCase().includes(q) || (f.username || "").toLowerCase().includes(q));
  }

  const labelText = state.friendsTab === "online" ? t("tab_online") : t("tab_all");
  els.friendsCountLabel.textContent = `${labelText} — ${list.length}`;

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
    dot.className = `presence-dot ${livePresence(f)}`;
    wrap.append(av, dot);
    const info = document.createElement("div");
    const name = document.createElement("div");
    name.className = "friend-name";
    name.textContent = f.display_name || f.username;
    const status = document.createElement("div");
    status.className = "friend-status";
    status.textContent = f.custom_status || presenceLabel(livePresence(f));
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

/* ---------- Messages: ordering, replies, mentions, optimistic send ---------- */
function clearReplyTarget() {
  state.replyTarget = null;
  renderReplyPreview();
}

function renderReplyPreview() {
  const m = state.replyTarget;
  if (!els.replyPreview) return;
  els.replyPreview.classList.toggle("hidden", !m);
  if (!m) return;
  els.replyPreviewName.textContent = m.author || L("User", "مستخدم");
  els.replyPreviewText.textContent = messageSnippet(m);
}

function messageSnippet(m, max = 110) {
  const raw = String((m && m.content) || "").replace(/\s+/g, " ").trim();
  if (raw) return raw.length > max ? raw.slice(0, max) + "…" : raw;
  if (m && Array.isArray(m.attachments) && m.attachments.length) {
    const first = m.attachments[0];
    const isVideo = first.kind === "video" || String(first.type || "").startsWith("video/");
    return isVideo ? L("🎬 Video attachment", "🎬 مرفق فيديو") : L("🖼️ Image attachment", "🖼️ مرفق صورة");
  }
  return "";
}

function setReplyTarget(m) {
  if (!m || !m.id) return;
  state.replyTarget = m;
  renderReplyPreview();
  if (els.messageInput) els.messageInput.focus();
}

function replyPayloadFor(m) {
  if (!m || !m.id) return null;
  return {
    id: m.id,
    author: m.author || L("User", "مستخدم"),
    author_id: m.author_id || null,
    author_username: m.author_username || null,
    content: messageSnippet(m, 180),
    has_attachments: Boolean(m.attachments && m.attachments.length),
  };
}

function onChannelChanged() {
  if (unsubMessages) { unsubMessages(); unsubMessages = null; }
  state.replyTarget = null;
  renderReplyPreview();
  closeMentionPopup();
  closeEmojiPicker();
  state.scrollToBottomOnNextRender = true;
}

function scrollToMessage(id) {
  if (!id || !els.messagesContainer) return;
  const target = Array.from(els.messagesContainer.querySelectorAll("[data-msg-id]")).find((el) => el.dataset.msgId === id);
  if (!target) return;
  target.scrollIntoView({ block: "center", behavior: "smooth" });
  target.classList.remove("flash");
  void target.offsetWidth; // restart animation
  target.classList.add("flash");
  setTimeout(() => target.classList.remove("flash"), 1600);
}

function appendRichText(el, content) {
  const text = String(content || "");
  const re = /@([a-zA-Z0-9._-]{2,32})/g;
  const myUname = cleanUsername(state.profile.username);
  let last = 0;
  let match;
  while ((match = re.exec(text))) {
    const start = match.index;
    const before = start > 0 ? text[start - 1] : "";
    if (before && !/[\s(\[{"'>,;:!?،؛]/.test(before)) continue;
    if (start > last) el.appendChild(document.createTextNode(text.slice(last, start)));
    const rawHandle = match[1];
    const handle = cleanUsername(rawHandle);
    const span = document.createElement("span");
    span.className = "mention" + (handle === myUname ? " mention-me" : "");
    span.textContent = "@" + rawHandle;
    span.dataset.username = handle;
    span.title = `@${handle}`;
    span.addEventListener("click", (e) => {
      e.stopPropagation();
      const u = findUserByUsername(handle);
      if (u) openProfileCard(u);
    });
    el.appendChild(span);
    last = re.lastIndex;
  }
  if (last < text.length) el.appendChild(document.createTextNode(text.slice(last)));
}

function messageMentionsMe(m) {
  const content = String((m && m.content) || "");
  const myUname = cleanUsername(state.profile.username);
  if (!content) return false;
  const re = /@([a-zA-Z0-9._-]{2,32})/g;
  let match;
  while ((match = re.exec(content))) {
    const start = match.index;
    const before = start > 0 ? content[start - 1] : "";
    if (before && !/[\s(\[{"'>,;:!?،؛]/.test(before)) continue;
    const tag = cleanUsername(match[1]);
    if (myUname && tag === myUname) return true;
    if (tag === "everyone" || tag === "here") return true;
  }
  return false;
}

/* ---------- Discord-like emoji set & recent reactions ---------- */
const EMOJI_SETS = [
  {
    id: "smileys", icon: "😀", name: { en: "Smileys & People", ar: "وجوه ومشاعر" },
    items: [
      ["😀", "grin grinning happy smile"], ["😃", "smiley happy joy"], ["😄", "smile happy joy laugh"], ["😁", "grin beaming teeth"],
      ["😆", "laugh satisfied happy"], ["😅", "sweat smile relief"], ["🤣", "rofl rolling laugh lol"], ["😂", "joy tears laugh lol funny"],
      ["🙂", "slight smile"], ["🙃", "upside down silly"], ["😉", "wink"], ["😊", "blush smile happy"], ["😇", "innocent angel halo"],
      ["🥰", "love hearts smile"], ["😍", "heart eyes love"], ["🤩", "star struck wow excited"], ["😘", "kiss heart"], ["😋", "yum tasty"],
      ["😛", "tongue"], ["😜", "wink tongue silly"], ["🤪", "zany crazy"], ["🤨", "raised eyebrow suspicious"], ["🧐", "monocle hmm"],
      ["🤓", "nerd glasses"], ["😎", "cool sunglasses"], ["🥳", "party celebrate"], ["😏", "smirk"], ["😒", "unamused meh"],
      ["🙄", "eye roll"], ["😬", "grimace awkward"], ["😴", "sleeping zzz tired"], ["🤤", "drool"], ["😷", "mask sick"],
      ["🤒", "sick thermometer"], ["🤕", "hurt bandage"], ["🤢", "nauseated sick"], ["🤮", "vomit"], ["🥵", "hot sweating"],
      ["🥶", "cold freezing"], ["😵", "dizzy dead"], ["🤯", "mind blown exploding"], ["🤠", "cowboy"], ["😈", "devil smile"],
      ["💀", "skull dead lol"], ["👻", "ghost boo"], ["👽", "alien ufo"], ["🤖", "robot bot"], ["🎃", "pumpkin halloween"],
      ["😺", "cat smile"], ["😹", "cat joy tears"], ["😻", "cat heart eyes"], ["🙀", "cat scream"], ["😿", "cat cry"],
      ["😭", "cry sob sad"], ["😡", "angry mad rage"], ["🤬", "swear curse"], ["🤔", "thinking hmm"], ["🤫", "shush quiet"],
      ["🤗", "hug"], ["🤭", "giggle"], ["😐", "neutral meh"], ["😶", "speechless"], ["😮", "wow surprised"],
      ["😲", "astonished shocked"], ["🥺", "pleading puppy eyes"], ["😢", "cry sad tear"], ["😤", "triumph huff"], ["😠", "angry"],
      ["🤥", "liar pinocchio"], ["😌", "relieved calm"], ["😔", "pensive sad"],
    ],
  },
  {
    id: "gestures", icon: "👋", name: { en: "Gestures & People", ar: "إيماءات وأشخاص" },
    items: [
      ["👋", "wave hello hi bye"], ["🤚", "raised back hand"], ["🖐️", "hand fingers"], ["✋", "raised hand stop"], ["🖖", "vulcan spock"],
      ["👌", "ok okay perfect"], ["🤌", "pinched fingers"], ["🤏", "pinch small"], ["✌️", "peace victory"], ["🤞", "fingers crossed luck"],
      ["🤘", "rock horns metal"], ["🤙", "call me shaka"], ["👈", "point left"], ["👉", "point right"], ["👆", "point up"],
      ["👇", "point down"], ["☝️", "point up one"], ["👍", "thumbs up like yes good"], ["👎", "thumbs down dislike no bad"], ["✊", "fist raised"],
      ["👊", "punch fist bump"], ["👏", "clap applause bravo"], ["🙌", "raising hands praise"], ["🫶", "heart hands love"], ["👐", "open hands"],
      ["🤲", "palms up together"], ["🤝", "handshake deal"], ["🙏", "pray thanks please"], ["✍️", "writing"], ["💅", "nails polish"],
      ["💪", "muscle strong flex"], ["🦾", "mechanical arm"], ["🧠", "brain smart"], ["👀", "eyes look watching"], ["👁️", "eye"],
      ["👅", "tongue"], ["👄", "lips mouth"], ["🫂", "hug people"], ["👑", "crown king queen"], ["🎓", "graduate school"],
      ["🕵️", "detective spy"], ["💂", "guard"], ["🧙", "wizard mage"], ["🦸", "superhero"], ["🦹", "supervillain"],
      ["🥷", "ninja"],
    ],
  },
  {
    id: "hearts", icon: "❤️", name: { en: "Hearts & Symbols", ar: "قلوب ورموز" },
    items: [
      ["❤️", "heart red love"], ["🧡", "orange heart"], ["💛", "yellow heart"], ["💚", "green heart"], ["💙", "blue heart"],
      ["💜", "purple heart"], ["🖤", "black heart"], ["🤍", "white heart"], ["🤎", "brown heart"], ["💔", "broken heart"],
      ["❣️", "heart exclamation"], ["💕", "two hearts love"], ["💞", "revolving hearts"], ["💓", "beating heart"], ["💗", "growing heart"],
      ["💖", "sparkling heart"], ["💘", "heart arrow cupid"], ["💝", "heart gift"], ["💟", "heart decoration"], ["💋", "kiss lips"],
      ["💯", "hundred 100 perfect"], ["💢", "anger symbol"], ["💥", "boom collision explosion"], ["💫", "dizzy star"], ["💦", "sweat droplets"],
      ["💨", "dash wind fast"], ["✨", "sparkles shiny magic"], ["⭐", "star"], ["🌟", "glowing star"], ["🔥", "fire lit hot flame"],
      ["🌈", "rainbow pride"], ["☀️", "sun sunny"], ["🌙", "moon night"], ["⚡", "lightning bolt zap"], ["☄️", "comet"],
    ],
  },
  {
    id: "animals", icon: "🐶", name: { en: "Animals & Nature", ar: "حيوانات وطبيعة" },
    items: [
      ["🐶", "dog puppy"], ["🐱", "cat kitten"], ["🐭", "mouse"], ["🐹", "hamster"], ["🐰", "rabbit bunny"],
      ["🦊", "fox"], ["🐻", "bear"], ["🐼", "panda"], ["🐨", "koala"], ["🐯", "tiger"],
      ["🦁", "lion"], ["🐮", "cow face"], ["🐷", "pig face"], ["🐸", "frog"], ["🐵", "monkey face"],
      ["🙈", "see no evil monkey"], ["🙉", "hear no evil monkey"], ["🙊", "speak no evil monkey"], ["🐔", "chicken"], ["🐧", "penguin"],
      ["🐦", "bird"], ["🦆", "duck"], ["🦅", "eagle"], ["🦉", "owl"], ["🦄", "unicorn"],
      ["🐝", "bee"], ["🐛", "bug caterpillar"], ["🦋", "butterfly"], ["🐌", "snail"], ["🐞", "ladybug"],
      ["🐢", "turtle"], ["🐍", "snake"], ["🐙", "octopus"], ["🦑", "squid"], ["🦀", "crab"],
      ["🐬", "dolphin"], ["🐳", "whale"], ["🐟", "fish"], ["🦈", "shark"], ["🐊", "crocodile"],
      ["🐘", "elephant"], ["🦒", "giraffe"], ["🐎", "horse"], ["🐑", "sheep"], ["🐐", "goat"],
      ["🦌", "deer"], ["🐕", "dog"], ["🐈", "cat"], ["🐓", "rooster"], ["🦃", "turkey"],
      ["🐇", "rabbit"], ["🐿️", "chipmunk"], ["🦔", "hedgehog"], ["🌵", "cactus"], ["🌲", "tree evergreen"],
      ["🌳", "tree"], ["🌴", "palm tree"], ["🌱", "seedling plant"], ["🌿", "herb leaf"], ["🍀", "clover luck"],
      ["🍁", "maple leaf"], ["🌸", "cherry blossom flower"], ["🌹", "rose flower"], ["🌻", "sunflower"], ["🌷", "tulip"],
    ],
  },
  {
    id: "food", icon: "🍕", name: { en: "Food & Drink", ar: "طعام وشراب" },
    items: [
      ["🍏", "green apple"], ["🍎", "red apple"], ["🍐", "pear"], ["🍊", "orange tangerine"], ["🍋", "lemon"],
      ["🍌", "banana"], ["🍉", "watermelon"], ["🍇", "grapes"], ["🍓", "strawberry"], ["🫐", "blueberries"],
      ["🍒", "cherries"], ["🍑", "peach"], ["🥭", "mango"], ["🍍", "pineapple"], ["🥥", "coconut"],
      ["🥝", "kiwi"], ["🍅", "tomato"], ["🍆", "eggplant"], ["🥑", "avocado"], ["🥦", "broccoli"],
      ["🥒", "cucumber"], ["🌶️", "hot pepper spicy"], ["🌽", "corn"], ["🥕", "carrot"], ["🥔", "potato"],
      ["🍞", "bread"], ["🥐", "croissant"], ["🥯", "bagel"], ["🥖", "baguette"], ["🥨", "pretzel"],
      ["🧇", "waffle"], ["🥞", "pancakes"], ["🧈", "butter"], ["🍳", "egg cooking"], ["🥓", "bacon"],
      ["🥩", "steak meat"], ["🍗", "chicken leg"], ["🍖", "meat"], ["🌭", "hotdog"], ["🍔", "burger hamburger"],
      ["🍟", "fries"], ["🍕", "pizza"], ["🥪", "sandwich"], ["🌮", "taco"], ["🌯", "burrito"],
      ["🥗", "salad"], ["🍝", "spaghetti pasta"], ["🍜", "ramen noodles"], ["🍲", "stew"], ["🍛", "curry rice"],
      ["🍣", "sushi"], ["🍱", "bento"], ["🍤", "shrimp fried"], ["🍙", "rice ball"], ["🍚", "rice"],
      ["🍦", "ice cream soft"], ["🍨", "ice cream"], ["🍧", "shaved ice"], ["🍰", "cake slice"], ["🎂", "birthday cake"],
      ["🧁", "cupcake"], ["🥧", "pie"], ["🍫", "chocolate"], ["🍬", "candy"], ["🍭", "lollipop"],
      ["🍩", "donut"], ["🍪", "cookie"], ["🍿", "popcorn"], ["🍯", "honey"], ["🥛", "milk"],
      ["☕", "coffee tea cafe"], ["🍵", "tea green"], ["🧃", "juice"], ["🥤", "soda cup"], ["🍺", "beer"],
      ["🍻", "beers cheers"], ["🥂", "champagne cheers toast"], ["🍷", "wine"], ["🥃", "whiskey"], ["🍸", "cocktail"],
      ["🍹", "tropical drink"], ["🍾", "champagne bottle"],
    ],
  },
  {
    id: "activities", icon: "⚽", name: { en: "Activities & Sports", ar: "أنشطة ورياضة" },
    items: [
      ["⚽", "soccer football"], ["🏀", "basketball"], ["🏈", "football american"], ["⚾", "baseball"], ["🥎", "softball"],
      ["🎾", "tennis"], ["🏐", "volleyball"], ["🏉", "rugby"], ["🎱", "pool billiards 8ball"], ["🏓", "ping pong table tennis"],
      ["🏸", "badminton"], ["🏒", "hockey"], ["🏑", "field hockey"], ["🥊", "boxing glove"], ["🥋", "martial arts karate"],
      ["⛳", "golf"], ["🏹", "bow arrow archery"], ["🎣", "fishing"], ["🤿", "diving mask"], ["🎿", "ski"],
      ["⛷️", "skier"], ["🏂", "snowboard"], ["🏋️", "weight lifting gym"], ["🤼", "wrestling"], ["🤸", "cartwheel"],
      ["⛹️", "basketball player"], ["🤺", "fencing"], ["🏌️", "golfing"], ["🏇", "horse racing"], ["🧘", "yoga meditation"],
      ["🏄", "surfing"], ["🏊", "swimming"], ["🤽", "water polo"], ["🚣", "rowing"], ["🧗", "climbing"],
      ["🚵", "mountain biking"], ["🚴", "cycling"], ["🏆", "trophy win"], ["🥇", "gold medal first"], ["🥈", "silver medal"],
      ["🥉", "bronze medal"], ["🏅", "medal"], ["🎖️", "military medal"], ["🎗️", "ribbon"], ["🎫", "ticket"],
      ["🎟️", "admission tickets"], ["🎪", "circus tent"], ["🤹", "juggling"], ["🎭", "theater masks drama"], ["🎨", "art palette paint"],
      ["🎬", "clapper movie film"], ["🎤", "microphone sing"], ["🎧", "headphones music"], ["🎼", "music score"], ["🎹", "piano keyboard"],
      ["🥁", "drum"], ["🎷", "saxophone"], ["🎺", "trumpet"], ["🎸", "guitar"], ["🎻", "violin"],
      ["🎲", "dice game"], ["♟️", "chess pawn"], ["🎯", "dart target bullseye"], ["🎳", "bowling"], ["🎮", "video game controller"],
      ["🎰", "slot machine"], ["🧩", "puzzle"],
    ],
  },
  {
    id: "objects", icon: "🎁", name: { en: "Objects & Symbols", ar: "أشياء ورموز" },
    items: [
      ["🎉", "party popper tada celebrate"], ["🎊", "confetti ball"], ["🎈", "balloon"], ["🎁", "gift present"], ["🎀", "ribbon bow"],
      ["💎", "gem diamond"], ["🔔", "bell notification"], ["🔕", "bell mute"], ["🎵", "music note"], ["🎶", "music notes"],
      ["➕", "plus add"], ["➖", "minus"], ["➗", "divide"], ["✖️", "multiply x"], ["♾️", "infinity"],
      ["💲", "dollar money"], ["💰", "money bag"], ["💳", "credit card"], ["🧾", "receipt"], ["💡", "light bulb idea"],
      ["🔦", "flashlight"], ["🕯️", "candle"], ["🧯", "fire extinguisher"], ["🛍️", "shopping bags"], ["🛒", "shopping cart"],
      ["🎒", "backpack"], ["🧳", "luggage"], ["🔑", "key"], ["🗝️", "old key"], ["🚪", "door"],
      ["🪑", "chair"], ["🛏️", "bed"], ["🛋️", "couch"], ["🚗", "car red"], ["🚕", "taxi"],
      ["🚙", "suv"], ["🚌", "bus"], ["🏎️", "race car fast"], ["🚓", "police car"], ["🚑", "ambulance"],
      ["🚒", "fire engine"], ["🚚", "truck"], ["🚜", "tractor"], ["🏍️", "motorcycle"], ["🛵", "scooter"],
      ["🚲", "bicycle bike"], ["✈️", "airplane plane"], ["🚀", "rocket"], ["🛸", "ufo flying saucer"], ["🚁", "helicopter"],
      ["⛵", "sailboat"], ["🚤", "speedboat"], ["🛳️", "cruise ship"], ["⚓", "anchor"], ["🗺️", "world map"],
      ["🧭", "compass"], ["⏰", "alarm clock"], ["⏳", "hourglass"], ["⌛", "hourglass done"], ["📱", "phone mobile"],
      ["💻", "laptop computer"], ["⌨️", "keyboard"], ["🖥️", "desktop monitor"], ["🖨️", "printer"], ["🖱️", "mouse"],
      ["💾", "floppy save"], ["💿", "cd disc"], ["📷", "camera photo"], ["📹", "video camera"], ["🎥", "movie camera"],
      ["📺", "tv television"], ["📻", "radio"], ["🔋", "battery"], ["🔌", "plug"], ["💤", "sleep zzz"],
      ["✅", "check done yes"], ["❌", "cross no x wrong"], ["⭕", "circle"], ["❗", "exclamation"], ["❓", "question"],
      ["⚠️", "warning"], ["🚫", "prohibited no"], ["♻️", "recycle"], ["🆗", "ok button"], ["🆕", "new"],
      ["🆒", "cool"], ["🆓", "free"], ["🆙", "up"], ["▶️", "play"], ["⏸️", "pause"],
      ["⏹️", "stop"], ["⏭️", "next track"], ["⏮️", "previous track"], ["🔀", "shuffle"], ["🔁", "repeat"],
      ["🔴", "red circle"], ["🟠", "orange circle"], ["🟡", "yellow circle"], ["🟢", "green circle"], ["🔵", "blue circle"],
      ["🟣", "purple circle"], ["⚫", "black circle"], ["⚪", "white circle"], ["🟥", "red square"], ["🟩", "green square"],
      ["🟦", "blue square"], ["🟨", "yellow square"], ["🏁", "checkered flag finish"], ["🚩", "triangular flag"], ["🎌", "crossed flags"],
      ["🏳️", "white flag"], ["🏴", "black flag"],
    ],
  },
];

const RECENT_EMOJIS_KEY = "ruzcord_recent_emojis";
let recentEmojisMemo = null;

function getRecentEmojis() {
  if (Array.isArray(recentEmojisMemo)) return recentEmojisMemo;
  let list = [];
  try {
    const raw = JSON.parse(localStorage.getItem(RECENT_EMOJIS_KEY) || "[]");
    if (Array.isArray(raw)) list = raw.filter((x) => typeof x === "string" && x.length > 0 && x.length <= 24).slice(0, 24);
  } catch {}
  recentEmojisMemo = list;
  return list;
}

function rememberEmoji(emoji) {
  if (!emoji) return;
  const list = [emoji, ...getRecentEmojis().filter((e) => e !== emoji)].slice(0, 24);
  recentEmojisMemo = list;
  try { localStorage.setItem(RECENT_EMOJIS_KEY, JSON.stringify(list)); } catch {}
}

function quickReactionEmojis() {
  const recent = getRecentEmojis();
  const base = recent.length ? recent : ["😂", "👍", "❤️"];
  return base.slice(0, 3);
}

/* ---------- Emoji picker ---------- */
let emojiPickerTarget = null;
let emojiPickerSetId = null;
let emojiPickerQuery = "";

function emojiMatchesQuery(item, tokens) {
  if (!tokens.length) return true;
  const hay = (item[0] + " " + (item[1] || "")).toLowerCase();
  return tokens.every((tk) => hay.includes(tk));
}

function renderEmojiGrid() {
  if (!els.emojiGrid || !els.emojiTabs) return;
  const query = emojiPickerQuery.trim().toLowerCase();
  const recent = getRecentEmojis();

  els.emojiTabs.innerHTML = "";
  const tabDefs = [];
  if (recent.length) tabDefs.push({ id: "__recent", icon: "🕘", label: L("Recent", "الأخيرة") });
  EMOJI_SETS.forEach((s) => tabDefs.push({ id: s.id, icon: s.icon, label: s.name[state.lang] || s.name.en }));
  if (!emojiPickerSetId || !tabDefs.some((td) => td.id === emojiPickerSetId)) emojiPickerSetId = tabDefs[0] ? tabDefs[0].id : null;
  els.emojiTabs.classList.toggle("hidden", Boolean(query));
  tabDefs.forEach((td) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "emoji-tab" + (!query && td.id === emojiPickerSetId ? " active" : "");
    b.textContent = td.icon;
    b.title = td.label;
    b.setAttribute("aria-label", td.label);
    b.addEventListener("click", () => {
      emojiPickerSetId = td.id;
      emojiPickerQuery = "";
      if (els.emojiSearch) els.emojiSearch.value = "";
      renderEmojiGrid();
    });
    els.emojiTabs.appendChild(b);
  });

  let items = [];
  if (query) {
    const tokens = query.split(/\s+/).filter(Boolean);
    const all = [];
    EMOJI_SETS.forEach((s) => s.items.forEach((it) => all.push(it)));
    items = all.filter((it) => emojiMatchesQuery(it, tokens));
  } else if (emojiPickerSetId === "__recent") {
    items = recent.map((e) => [e, "recent"]);
  } else {
    const set = EMOJI_SETS.find((s) => s.id === emojiPickerSetId);
    items = set ? set.items : [];
  }

  els.emojiGrid.innerHTML = "";
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "emoji-empty";
    empty.textContent = query ? L("No emoji found", "لا توجد نتائج") : L("No recent emoji yet", "لا توجد إيموجيات حديثة");
    els.emojiGrid.appendChild(empty);
    return;
  }
  items.forEach(([emoji, keywords]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "emoji-cell";
    b.textContent = emoji;
    b.title = keywords ? `${emoji} ${keywords.split(" ").slice(0, 3).join(", ")}` : emoji;
    b.addEventListener("click", () => {
      const target = emojiPickerTarget;
      closeEmojiPicker();
      if (!target || !target.id) return;
      const fresh = state.messages.find((m) => m.id === target.id) || target;
      toggleReaction(fresh, emoji);
    });
    els.emojiGrid.appendChild(b);
  });
}

function openEmojiPicker(msg, anchorEl) {
  if (!msg || !msg.id || !els.emojiPicker) return;
  const isOpen = !els.emojiPicker.classList.contains("hidden");
  if (isOpen && emojiPickerTarget && emojiPickerTarget.id === msg.id) {
    closeEmojiPicker();
    return;
  }
  emojiPickerTarget = msg;
  emojiPickerQuery = "";
  if (els.emojiSearch) els.emojiSearch.value = "";
  els.emojiPicker.classList.remove("hidden");
  renderEmojiGrid();

  if (window.innerWidth > 640) {
    const rect = anchorEl && anchorEl.getBoundingClientRect
      ? anchorEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, right: window.innerWidth / 2, top: window.innerHeight / 2, bottom: window.innerHeight / 2 };
    const pw = 336, ph = 400;
    let left = rect.right - pw;
    if (left < 8) left = rect.left;
    left = Math.min(Math.max(8, left), Math.max(8, window.innerWidth - pw - 8));
    let top = rect.top - ph - 8;
    if (top < 8) top = Math.min(Math.max(8, rect.bottom + 8), Math.max(8, window.innerHeight - ph - 8));
    els.emojiPicker.style.left = `${left}px`;
    els.emojiPicker.style.top = `${top}px`;
    if (els.emojiSearch) { try { els.emojiSearch.focus({ preventScroll: true }); } catch { els.emojiSearch.focus(); } }
  } else {
    els.emojiPicker.style.left = "";
    els.emojiPicker.style.top = "";
  }
  document.querySelectorAll(".msg-act-btn.picker-open").forEach((b) => b.classList.remove("picker-open"));
  if (anchorEl && anchorEl.classList) anchorEl.classList.add("picker-open");
}

function closeEmojiPicker() {
  if (!els.emojiPicker) return;
  els.emojiPicker.classList.add("hidden");
  emojiPickerTarget = null;
  document.querySelectorAll(".msg-act-btn.picker-open").forEach((b) => b.classList.remove("picker-open"));
}

/* ---------- Mentions autocomplete (composer) ---------- */
let mentionItems = [];
let mentionIndex = 0;
let mentionCtx = null;

function getMentionContext() {
  const input = els.messageInput;
  if (!input) return null;
  const pos = typeof input.selectionStart === "number" ? input.selectionStart : input.value.length;
  const before = input.value.slice(0, pos);
  const m = before.match(/(^|[\s(])@([a-zA-Z0-9._-]*)$/);
  if (!m) return null;
  return { query: m[2].toLowerCase(), start: pos - m[2].length - 1, end: pos };
}

function mentionCandidates(query) {
  const map = new Map();
  const add = (u, rank) => {
    if (!u || !u.username) return;
    const handle = cleanUsername(u.username);
    if (!handle) return;
    const full = resolveUser(u.id, u);
    if (full.id === state.profile.id) return;
    const name = String(full.display_name || "").toLowerCase();
    if (query && !handle.startsWith(query) && !name.includes(query)) return;
    const score = rank + (query ? (handle.startsWith(query) ? 0 : 10) : 0);
    const existing = map.get(handle);
    if (!existing || score < existing.score) map.set(handle, { user: full, score });
  };
  state.friends.forEach((f) => add(f, 0));
  state.dmThreads.forEach((d) => add(d, 1));
  state.members.forEach((u) => add(u, 2));
  const list = Array.from(map.values())
    .sort((a, b) => a.score - b.score || String(a.user.display_name || a.user.username || "").localeCompare(String(b.user.display_name || b.user.username || "")))
    .slice(0, 6)
    .map((x) => x.user);
  if (state.mode === "group") {
    if (!query || "everyone".startsWith(query)) {
      list.unshift({ id: "__everyone", username: "everyone", display_name: "Everyone", avatar_color: "#f59e0b" });
    }
    if (!query || "here".startsWith(query)) {
      list.push({ id: "__here", username: "here", display_name: "Here", avatar_color: "#fbbf24" });
    }
  }
  return list.slice(0, 7);
}

function renderMentionPopup(items, activeIndex) {
  const pop = els.mentionPopup;
  if (!pop) return;
  pop.innerHTML = "";
  if (!items.length) { pop.classList.add("hidden"); return; }
  pop.classList.remove("hidden");
  items.forEach((u, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mention-item" + (idx === activeIndex ? " active" : "");
    btn.dataset.index = String(idx);
    btn.setAttribute("role", "option");
    const av = document.createElement("div");
    av.className = "avatar xs";
    paintAvatar(av, u.display_name || u.username, u.avatar_color, u.avatar_url);
    const nm = document.createElement("span");
    nm.className = "mention-item-name";
    nm.textContent = u.display_name || u.username;
    const hd = document.createElement("span");
    hd.className = "mention-item-handle";
    hd.textContent = `@${u.username}`;
    btn.append(av, nm, hd);
    btn.addEventListener("mousedown", (e) => {
      e.preventDefault(); // keep focus inside the text input
      selectMention(u.username);
    });
    pop.appendChild(btn);
  });
}

function updateMentionPopup() {
  const ctx = getMentionContext();
  if (!ctx) { closeMentionPopup(); return; }
  const items = mentionCandidates(ctx.query);
  if (!items.length) { closeMentionPopup(); return; }
  if (!mentionCtx || mentionCtx.query !== ctx.query) mentionIndex = 0;
  mentionCtx = ctx;
  mentionItems = items;
  if (mentionIndex >= items.length) mentionIndex = 0;
  renderMentionPopup(items, mentionIndex);
}

function closeMentionPopup() {
  mentionCtx = null;
  mentionItems = [];
  mentionIndex = 0;
  if (els.mentionPopup) els.mentionPopup.classList.add("hidden");
}

function selectMention(username) {
  const ctx = mentionCtx || getMentionContext();
  if (!ctx) { closeMentionPopup(); return; }
  const input = els.messageInput;
  const val = input.value;
  const insert = `@${username} `;
  input.value = val.slice(0, ctx.start) + insert + val.slice(ctx.end);
  const caret = ctx.start + insert.length;
  try { input.setSelectionRange(caret, caret); } catch {}
  closeMentionPopup();
  input.focus();
}

/* ---------- Message rendering ---------- */
function isNearBottomOfMessages() {
  const c = els.messagesContainer;
  if (!c) return true;
  return c.scrollHeight - c.scrollTop - c.clientHeight < 140;
}

function createMessageRow(m, opts = {}) {
  const pending = Boolean(opts.pending);
  const failed = Boolean(opts.failed);
  const sentOptimistic = Boolean(opts.sentOptimistic);
  const row = document.createElement("div");
  row.className = "msg-row" + (opts.grouped ? " grouped" : "");
  if (pending || sentOptimistic) row.classList.add("optimistic");
  if (pending) row.classList.add("pending");
  if (failed) row.classList.add("failed");
  if (m.id) row.dataset.msgId = m.id;
  if (m.client_id) row.dataset.clientId = m.client_id;

  const gutter = document.createElement("div");
  gutter.className = "msg-gutter";
  const u = resolveUser(m.author_id, {
    id: m.author_id, display_name: m.author, username: m.author_username || m.author,
    avatar_color: m.avatar_color, avatar_url: m.avatar_url,
  });
  if (opts.grouped) {
    const ht = document.createElement("span");
    ht.className = "msg-hover-time";
    ht.textContent = formatTime(msgTime(m));
    gutter.appendChild(ht);
  } else {
    const av = document.createElement("div");
    av.className = "avatar md";
    av.style.cursor = "pointer";
    paintAvatar(av, u.display_name || m.author, u.avatar_color || m.avatar_color, u.avatar_url || m.avatar_url);
    av.addEventListener("click", () => openProfileCard(u));
    gutter.appendChild(av);
  }

  const body = document.createElement("div");
  body.className = "msg-body";
  if (!opts.grouped) {
    const hdr = document.createElement("div");
    hdr.className = "msg-header";
    const authEl = document.createElement("span");
    authEl.className = "msg-author";
    authEl.textContent = m.author || "User";
    authEl.addEventListener("click", () => openProfileCard(u));
    const tm = document.createElement("span");
    tm.className = "msg-time";
    tm.textContent = formatTime(msgTime(m));
    hdr.append(authEl, tm);
    body.appendChild(hdr);
  }

  if (m.reply_to) {
    const ref = document.createElement("button");
    ref.type = "button";
    ref.className = "msg-reply-ref";
    ref.title = L("Jump to message", "الانتقال إلى الرسالة");
    const icon = document.createElement("span");
    icon.className = "msg-reply-icon";
    icon.innerHTML = SVG_REPLY;
    const line = document.createElement("span");
    line.className = "msg-reply-line";
    const nm = document.createElement("strong");
    nm.textContent = m.reply_to.author || "User";
    const sn = document.createElement("span");
    sn.textContent = m.reply_to.content || "";
    line.append(nm, sn);
    ref.append(icon, line);
    ref.addEventListener("click", () => scrollToMessage(m.reply_to.id));
    body.appendChild(ref);
  }

  if (m.content) {
    const trimmed = String(m.content).trim();
    const isDirectGifUrl = /^https?:\/\/\S+\.gif(\?\S*)?$/i.test(trimmed);
    if (isDirectGifUrl) {
      const wrap = document.createElement("div");
      wrap.className = "msg-attachments";
      const node = buildAttachmentNode({ url: trimmed, kind: "image", type: "image/gif", name: "GIF" });
      if (node) wrap.appendChild(node);
      body.appendChild(wrap);
    } else {
      const txt = document.createElement("div");
      txt.className = "msg-text";
      txt.setAttribute("dir", "auto");
      appendRichText(txt, m.content);
      body.appendChild(txt);
    }
  }

  if (Array.isArray(m.attachments) && m.attachments.length) {
    const attWrap = document.createElement("div");
    attWrap.className = "msg-attachments" + (m.attachments.length > 1 ? " multi" : "");
    m.attachments.forEach((att) => {
      const node = buildAttachmentNode(att);
      if (node) attWrap.appendChild(node);
    });
    if (attWrap.childNodes.length) body.appendChild(attWrap);
  }

  // Reactions (server-backed messages only)
  if (!pending && !failed && !sentOptimistic) {
    const rx = m.reactions || {};
    const rxKeys = Object.keys(rx).filter((k) => Array.isArray(rx[k]) && rx[k].length);
    if (rxKeys.length) {
      const rwrap = document.createElement("div");
      rwrap.className = "msg-reactions";
      rxKeys.forEach((em) => {
        const chip = document.createElement("button");
        chip.type = "button";
        const mine = rx[em].includes(state.profile.id);
        chip.className = "reaction-chip" + (mine ? " mine" : "");
        chip.dataset.emoji = em;
        chip.title = `${em} ${rx[em].map((id) => {
          const usr = resolveUser(id);
          return usr.display_name || usr.username || "User";
        }).join(", ")}`;
        const emEl = document.createElement("span");
        emEl.className = "reaction-emoji";
        emEl.textContent = em;
        const ct = document.createElement("span");
        ct.className = "reaction-count";
        ct.textContent = String(rx[em].length);
        chip.append(emEl, ct);
        chip.addEventListener("click", () => toggleReaction(m, em));
        rwrap.appendChild(chip);
      });
      body.appendChild(rwrap);
    }
  }

  if (pending) {
    const stateLine = document.createElement("div");
    stateLine.className = "msg-state pending";
    stateLine.innerHTML = SVG_CLOCK;
    const label = document.createElement("span");
    label.textContent = t("sending");
    stateLine.appendChild(label);
    body.appendChild(stateLine);
  }

  if (failed) {
    const bar = document.createElement("div");
    bar.className = "msg-failed-bar";
    const alertIcon = document.createElement("span");
    alertIcon.className = "msg-failed-icon";
    alertIcon.innerHTML = SVG_ALERT;
    const msg = document.createElement("span");
    msg.className = "msg-failed-text";
    msg.textContent = `${t("not_sent")}${m._error ? " — " + m._error : ""}`;
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "msg-failed-btn retry";
    retry.textContent = t("retry");
    retry.addEventListener("click", (e) => { e.stopPropagation(); retryPendingMessage(m); });
    const del = document.createElement("button");
    del.type = "button";
    del.className = "msg-failed-btn delete";
    del.textContent = t("delete");
    del.addEventListener("click", (e) => { e.stopPropagation(); discardPendingMessage(m); });
    bar.append(alertIcon, msg, retry, del);
    body.appendChild(bar);
  }

  // Hover actions for confirmed messages
  if (!pending && !failed && !sentOptimistic && m.id) {
    const acts = document.createElement("div");
    acts.className = "msg-actions";
    quickReactionEmojis().forEach((em) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "msg-act-btn emoji-quick";
      b.textContent = em;
      b.title = `${t("add_reaction")}: ${em}`;
      b.addEventListener("click", () => toggleReaction(m, em));
      acts.appendChild(b);
    });

    const addReactionBtn = document.createElement("button");
    addReactionBtn.type = "button";
    addReactionBtn.className = "msg-act-btn add-reaction";
    addReactionBtn.title = t("add_reaction");
    addReactionBtn.setAttribute("aria-label", t("add_reaction"));
    addReactionBtn.innerHTML = SVG_SMILE;
    addReactionBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openEmojiPicker(m, addReactionBtn);
    });
    acts.appendChild(addReactionBtn);

    const replyBtn = document.createElement("button");
    replyBtn.type = "button";
    replyBtn.className = "msg-act-btn reply";
    replyBtn.title = t("reply");
    replyBtn.setAttribute("aria-label", t("reply"));
    replyBtn.innerHTML = SVG_REPLY;
    replyBtn.addEventListener("click", () => setReplyTarget(m));
    acts.appendChild(replyBtn);

    if (m.author_id === state.profile.id) {
      const del = document.createElement("button");
      del.type = "button";
      del.className = "msg-act-btn del";
      del.title = t("delete");
      del.setAttribute("aria-label", t("delete"));
      del.innerHTML = SVG_TRASH;
      del.addEventListener("click", () => deleteMessage(m));
      acts.appendChild(del);
    }
    row.append(gutter, body, acts);
  } else {
    row.append(gutter, body);
  }
  return row;
}

async function deleteMessage(m) {
  if (!db || !fbFns || !state.activeChannelId || !m || !m.id) return;
  const channelId = state.activeChannelId;
  try {
    await fbFns.deleteDoc(fbFns.doc(db, "messages", channelId, "items", m.id));
    if (fbStorage && fbFns.ref && fbFns.deleteObject && Array.isArray(m.attachments)) {
      m.attachments.forEach((att) => {
        if (att && att.path) fbFns.deleteObject(fbFns.ref(fbStorage, att.path)).catch(() => {});
      });
    }
    if (Array.isArray(m.attachments)) {
      m.attachments.forEach((att) => {
        if (att && att.mid) deleteChunkedMedia(att.mid).catch(() => {});
      });
    }
  } catch (err) {
    showToast(L("Delete failed", "فشل حذف الرسالة"), err?.message || String(err));
  }
}

function renderMessages() {
  const c = els.messagesContainer;
  if (!c) return;
  const channelId = state.activeChannelId;
  if (!channelId) {
    c.innerHTML = "";
    return;
  }

  const prevTop = c.scrollTop;
  const stick = state.scrollToBottomOnNextRender || isNearBottomOfMessages();
  state.scrollToBottomOnNextRender = false;

  c.innerHTML = "";
  const welcome = document.createElement("div");
  welcome.className = "chat-welcome";
  const wt = document.createElement("h2");
  wt.textContent = state.mode === "dm" && state.activeDmUser ? `@${state.activeDmUser.username}` : `#${els.headerTitle.textContent}`;
  const ws = document.createElement("p");
  ws.className = "muted";
  ws.textContent = state.mode === "dm" ? t("dm_start") : `${t("chat_welcome")} #${els.headerTitle.textContent}!`;
  welcome.append(wt, ws);
  c.appendChild(welcome);

  // 1) Confirmed messages: deterministic order (created_at asc, then id asc).
  const sorted = [...state.messages].sort((a, b) => {
    const dt = msgTime(a) - msgTime(b);
    if (dt !== 0) return dt;
    return String(a.id || "").localeCompare(String(b.id || ""));
  });
  // 2) Optimistic outgoing messages for this channel always come after confirmed ones.
  const pending = state.pendingMessages
    .filter((p) => p.channel_id === channelId)
    .slice()
    .sort((a, b) => (msgTime(a) - msgTime(b)) || String(a.client_id).localeCompare(String(b.client_id)));
  // Safety: hide an optimistic entry if a server copy with the same client_id is already listed.
  const serverClientIds = new Set(sorted.map((m) => m.client_id).filter(Boolean));
  const pendingToShow = pending.filter((p) => !serverClientIds.has(p.client_id));

  let lastDay = "";
  let prevMsg = null;

  sorted.forEach((m) => {
    const tMs = msgTime(m);
    const day = formatDayLabel(tMs || Date.now());
    if (day !== lastDay) {
      lastDay = day;
      const div = document.createElement("div");
      div.className = "date-divider";
      div.textContent = day;
      c.appendChild(div);
      prevMsg = null;
    }
    const sameAuthor = Boolean(prevMsg && prevMsg.author_id === m.author_id);
    const closeInTime = (tMs - msgTime(prevMsg)) < 5 * 60 * 1000;
    // Own consecutive messages stack tightly (Discord-style); other people's messages keep some air.
    const grouped = m.author_id === state.profile.id && sameAuthor && closeInTime;
    const row = createMessageRow(m, { grouped });
    if (messageMentionsMe(m)) row.classList.add("mentions-me");
    c.appendChild(row);
    prevMsg = m;
  });

  pendingToShow.forEach((p) => {
    const tMs = msgTime(p) || Date.now();
    const day = formatDayLabel(tMs);
    if (day !== lastDay) {
      lastDay = day;
      const div = document.createElement("div");
      div.className = "date-divider";
      div.textContent = day;
      c.appendChild(div);
      prevMsg = null;
    }
    const failed = p._status === "failed";
    const sameAuthor = Boolean(prevMsg && prevMsg.author_id === p.author_id);
    const closeInTime = (tMs - msgTime(prevMsg)) < 5 * 60 * 1000;
    const grouped = p.author_id === state.profile.id && sameAuthor && closeInTime;
    const row = createMessageRow(p, {
      grouped: grouped && !failed,
      pending: p._status === "pending",
      failed,
      sentOptimistic: p._status === "sent",
    });
    if (messageMentionsMe(p)) row.classList.add("mentions-me");
    c.appendChild(row);
    prevMsg = p;
  });

  if (stick) c.scrollTop = c.scrollHeight;
  else c.scrollTop = prevTop;
}

/* ---------- Optimistic sending (pending -> sent / failed + retry) ---------- */
let pendingSeq = 0;

function makeClientId() {
  pendingSeq += 1;
  return `${state.profile.id}_${Date.now().toString(36)}_${pendingSeq.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

function cleanupPendingEntry(entry) {
  if (!entry) return;
  entry._removed = true;
  (entry._previewUrls || []).forEach((u) => { try { URL.revokeObjectURL(u); } catch {} });
  entry._previewUrls = [];
}

function renderIfActiveChannel(channelId) {
  if (state.activeChannelId === channelId && state.mode !== "friends") renderMessages();
}

async function sendPendingMessage(entry) {
  if (!entry || entry.sending || entry._removed) return;
  if (!state.pendingMessages.includes(entry)) return;
  if (entry._status === "failed") {
    entry._status = "pending";
    entry._error = "";
  }
  entry.sending = true;
  renderIfActiveChannel(entry.channel_id);
  try {
    if (!db || !fbFns || !auth?.currentUser) throw new Error(tAtt("not_connected"));
    const channelId = entry.channel_id;
    if (entry.mode === "dm" && entry.dmUser) upsertDmThread(resolveUser(entry.dmUser.id, entry.dmUser)).catch(console.warn);

    // Upload attachments that are not uploaded yet (already uploaded ones are reused on retry).
    if (Array.isArray(entry._files) && entry._files.length) {
      const uploaded = Array.isArray(entry._uploadedAtts) ? [...entry._uploadedAtts] : [];
      for (let i = uploaded.length; i < entry._files.length; i++) {
        const up = await uploadAttachment(entry._files[i], channelId);
        uploaded.push(up);
        entry._uploadedAtts = uploaded;
      }
      entry.attachments = uploaded;
    }

    const payload = {
      author_id: entry.author_id,
      author: entry.author,
      author_username: entry.author_username,
      avatar_color: entry.avatar_color,
      avatar_url: entry.avatar_url,
      content: entry.content,
      reactions: {},
      created_at: entry.created_at,
      server_ts: fbFns.serverTimestamp(),
      client_id: entry.client_id,
    };
    if (entry.reply_to) payload.reply_to = entry.reply_to;
    if (Array.isArray(entry._uploadedAtts) && entry._uploadedAtts.length) payload.attachments = entry._uploadedAtts;
    await fbFns.addDoc(fbFns.collection(db, "messages", channelId, "items"), payload);

    entry.sending = false;
    if (entry._removed) return;
    entry._status = "sent";
    renderIfActiveChannel(channelId);

    // Safety net: normally the realtime snapshot replaces this optimistic entry first.
    setTimeout(() => {
      if (entry._removed || !state.pendingMessages.includes(entry) || entry._status !== "sent") return;
      state.pendingMessages = state.pendingMessages.filter((p) => p !== entry);
      cleanupPendingEntry(entry);
      if (channelId === state.activeChannelId && !state.messages.some((m) => m.client_id === entry.client_id)) {
        state.messages = [...state.messages, { ...payload, server_ts: null, id: `local_${entry.client_id}` }];
      }
      renderIfActiveChannel(channelId);
    }, 4000);
  } catch (err) {
    entry.sending = false;
    if (entry._removed) return;
    entry._status = "failed";
    entry._error = err?.code === "permission-denied"
      ? L("Permission denied — publish firestore.rules.", "تم رفض الإذن — انشر firestore.rules.")
      : (err?.userMessage || err?.message || L("Failed to send", "فشل الإرسال"));
    console.error("Send message failed:", err);
    renderIfActiveChannel(entry.channel_id);
  }
}

function retryPendingMessage(entry) {
  if (!entry || entry.sending || entry._removed) return;
  sendPendingMessage(entry);
}

function discardPendingMessage(entry) {
  if (!entry || entry.sending || entry._removed) return;
  entry._removed = true;
  state.pendingMessages = state.pendingMessages.filter((p) => p !== entry);
  (entry._uploadedAtts || []).forEach((a) => {
    if (!a) return;
    if (a.mid) deleteChunkedMedia(a.mid).catch(() => {});
    if (a.path && fbStorage && fbFns?.ref && fbFns?.deleteObject) fbFns.deleteObject(fbFns.ref(fbStorage, a.path)).catch(() => {});
  });
  cleanupPendingEntry(entry);
  renderIfActiveChannel(entry.channel_id);
}

async function toggleReaction(msg, emoji) {
  if (!db || !fbFns || !state.activeChannelId || !msg || !msg.id) return;
  const channelId = state.activeChannelId;
  const rx = { ...(msg.reactions || {}) };
  const arr = Array.isArray(rx[emoji]) ? [...rx[emoji]] : [];
  const i = arr.indexOf(state.profile.id);
  if (i >= 0) arr.splice(i, 1); else arr.push(state.profile.id);
  if (arr.length) rx[emoji] = arr; else delete rx[emoji];
  msg.reactions = rx;
  rememberEmoji(emoji);
  if (channelId === state.activeChannelId) renderMessages();
  try {
    await fbFns.updateDoc(fbFns.doc(db, "messages", channelId, "items", msg.id), { reactions: rx });
  } catch (err) {
    showToast(
      L("Reaction failed", "فشل التفاعل"),
      err?.code === "permission-denied"
        ? L("Publish the updated firestore.rules.", "انشر ملف firestore.rules المحدّث.")
        : (err?.message || String(err))
    );
  }
}


function renderRightPanel() {
  const isHome = state.mode === "friends" || state.mode === "dm";
  els.appShell.classList.toggle("home-mode", isHome);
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
        dot.className = `presence-dot ${livePresence(f)}`;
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

  const grp = currentGroup();
  const isOwner = Boolean(grp && grp.owner_id === state.profile.id);
  const memberIds = grp ? Array.from(new Set([grp.owner_id, ...(grp.member_ids || [])].filter(Boolean))) : [];
  const members = memberIds
    .map((id) => resolveUser(id))
    .filter(Boolean)
    .sort((a, b) => {
      const ao = a.id === grp.owner_id ? 0 : 1;
      const bo = b.id === grp.owner_id ? 0 : 1;
      if (ao !== bo) return ao - bo;
      return (a.display_name || a.username || "").localeCompare(b.display_name || b.username || "");
    });
  els.membersHeading.textContent = `${L("MEMBERS", "الأعضاء")} — ${members.length}`;
  els.groupAddFriendsBtn.classList.toggle("hidden", !isOwner);
  els.groupDangerZone.classList.toggle("hidden", !grp);
  els.deleteGroupBtn.classList.toggle("hidden", !isOwner);
  els.leaveGroupBtn.classList.toggle("hidden", isOwner);

  els.membersList.innerHTML = "";
  if (!members.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.style.fontSize = "12px";
    empty.style.padding = "6px 8px";
    empty.textContent = L("No members to show yet.", "لا يوجد أعضاء لعرضهم.");
    els.membersList.appendChild(empty);
    return;
  }
  members.forEach((u) => {
    const item = document.createElement("div");
    item.className = "member-item";
    const wrap = document.createElement("div");
    wrap.className = "avatar-wrap";
    const av = document.createElement("div");
    av.className = "avatar sm";
    paintAvatar(av, u.display_name || u.username, u.avatar_color, u.avatar_url);
    const dot = document.createElement("span");
    dot.className = `presence-dot ${livePresence(u)}`;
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

    if (grp && u.id === grp.owner_id) {
      const ownerTag = document.createElement("span");
      ownerTag.className = "member-owner-tag";
      ownerTag.textContent = L("Owner", "المالك");
      item.appendChild(ownerTag);
    } else if (grp && isOwner) {
      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "member-remove-btn";
      rm.title = L("Remove from group", "إزالة من المجموعة");
      rm.setAttribute("aria-label", "Remove from group");
      rm.innerHTML = SVG_X;
      rm.addEventListener("click", async (e) => {
        e.stopPropagation();
        const nm = u.display_name || u.username || "User";
        if (!confirm(L(`Remove ${nm} from this group?`, `إزالة ${nm} من هذه المجموعة؟`))) return;
        await removeGroupMember(grp, u.id);
      });
      item.appendChild(rm);
    }
    item.addEventListener("click", () => openProfileCard(u));
    els.membersList.appendChild(item);
  });
}

/* ---------- Friend-Only Groups ---------- */
function currentGroup() {
  return state.groups.find((g) => g.id === state.activeGroupId) || null;
}

function renderGroupFriendPicker() {
  const wrap = els.groupFriendPicker;
  if (!wrap) return;
  wrap.innerHTML = "";
  const friends = state.friends
    .map((f) => resolveUser(f.id, f))
    .filter((f) => f.id !== state.profile.id)
    .sort((a, b) => (a.display_name || a.username || "").localeCompare(b.display_name || b.username || ""));
  els.groupFriendsHint.textContent = friends.length ? t("group_friends_desc") : t("group_no_friends");
  if (!friends.length) {
    wrap.classList.add("is-empty");
    return;
  }
  wrap.classList.remove("is-empty");
  friends.forEach((f) => {
    const label = document.createElement("label");
    label.className = "pick-row";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.value = f.id;
    cb.className = "pick-check";
    const av = document.createElement("div");
    av.className = "avatar sm";
    paintAvatar(av, f.display_name || f.username, f.avatar_color, f.avatar_url);
    const meta = document.createElement("div");
    meta.className = "pick-meta";
    const nm = document.createElement("div");
    nm.className = "pick-name";
    nm.textContent = f.display_name || f.username;
    const hd = document.createElement("div");
    hd.className = "pick-handle";
    hd.textContent = `@${f.username}`;
    meta.append(nm, hd);
    label.append(cb, av, meta);
    wrap.appendChild(label);
  });
}

function openGroupAddFriendsDialog() {
  const grp = currentGroup();
  if (!grp) return;
  if (grp.owner_id !== state.profile.id) {
    showToast(L("Group owner only", "لمالك المجموعة فقط"), L("Only the group owner can add friends.", "فقط مالك المجموعة يمكنه إضافة الأصدقاء."));
    return;
  }
  const wrap = els.groupAddFriendsList;
  wrap.innerHTML = "";
  const memberIds = new Set([grp.owner_id, ...(grp.member_ids || [])]);
  const candidates = state.friends
    .map((f) => resolveUser(f.id, f))
    .filter((f) => !memberIds.has(f.id))
    .sort((a, b) => (a.display_name || a.username || "").localeCompare(b.display_name || b.username || ""));
  if (!candidates.length) {
    const p = document.createElement("p");
    p.className = "muted pick-empty";
    p.textContent = t("group_add_empty");
    wrap.appendChild(p);
  } else {
    candidates.forEach((f) => {
      const row = document.createElement("div");
      row.className = "pick-row";
      const av = document.createElement("div");
      av.className = "avatar sm";
      paintAvatar(av, f.display_name || f.username, f.avatar_color, f.avatar_url);
      const meta = document.createElement("div");
      meta.className = "pick-meta";
      const nm = document.createElement("div");
      nm.className = "pick-name";
      nm.textContent = f.display_name || f.username;
      const hd = document.createElement("div");
      hd.className = "pick-handle";
      hd.textContent = `@${f.username}`;
      meta.append(nm, hd);
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn primary small";
      addBtn.textContent = t("add");
      addBtn.addEventListener("click", async () => {
        addBtn.disabled = true;
        await addGroupMember(grp, f);
        if (els.groupAddFriendsDialog.open) openGroupAddFriendsDialog();
      });
      row.append(av, meta, addBtn);
      wrap.appendChild(row);
    });
  }
  if (!els.groupAddFriendsDialog.open) els.groupAddFriendsDialog.showModal();
}

async function addGroupMember(grp, friend) {
  if (!grp || !friend || !friend.id) return;
  if (!state.friends.some((f) => f.id === friend.id)) {
    showToast(L("Friends only", "للأصدقاء فقط"), L("You can only add people from your friends list.", "يمكنك إضافة أصدقائك فقط."));
    return;
  }
  if ((grp.member_ids || []).includes(friend.id) || friend.id === state.profile.id) return;
  if (!db || !fbFns || !auth?.currentUser) return;
  const next = Array.from(new Set([...(grp.member_ids || []), friend.id]));
  try {
    await fbFns.updateDoc(fbFns.doc(db, "groups", grp.id), { member_ids: next });
    grp.member_ids = next;
    renderRightPanel();
    const nm = friend.display_name || friend.username || "Friend";
    showToast(L("Friend added to group", "تمت إضافة الصديق للمجموعة"), `${nm} • @${friend.username || "user"}`);
  } catch (err) {
    console.error("addGroupMember failed:", err);
    showToast(
      L("Could not add friend", "تعذر إضافة الصديق"),
      err?.code === "permission-denied"
        ? L("Publish the updated firestore.rules.", "انشر ملف firestore.rules المحدّث.")
        : (err?.message || String(err))
    );
  }
}

async function removeGroupMember(grp, memberId) {
  if (!grp || !memberId || memberId === grp.owner_id) return;
  if (!db || !fbFns || !auth?.currentUser) return;
  const next = (grp.member_ids || []).filter((id) => id !== memberId);
  try {
    await fbFns.updateDoc(fbFns.doc(db, "groups", grp.id), { member_ids: next });
    grp.member_ids = next;
    renderRightPanel();
  } catch (err) {
    console.error("removeGroupMember failed:", err);
    showToast(
      L("Could not remove member", "تعذر إزالة العضو"),
      err?.code === "permission-denied"
        ? L("Publish the updated firestore.rules.", "انشر ملف firestore.rules المحدّث.")
        : (err?.message || String(err))
    );
  }
}

function resetToHomeAfterGroupLoss() {
  state.mode = "friends";
  state.activeGroupId = null;
  state.activeChannelId = null;
  state.activeChannelKind = "text";
  state.messages = [];
  if (unsubMessages) { unsubMessages(); unsubMessages = null; }
}

async function leaveGroup(grp) {
  if (!grp || !db || !fbFns || !auth?.currentUser) return;
  if (!confirm(L(`Leave "${grp.name}"?`, `مغادرة "${grp.name}"؟`))) return;
  const next = (grp.member_ids || []).filter((id) => id !== state.profile.id);
  try {
    await fbFns.updateDoc(fbFns.doc(db, "groups", grp.id), { member_ids: next });
    if (state.joinedVoiceServerId === grp.id) await leaveVoiceRoom();
    if (state.activeGroupId === grp.id) resetToHomeAfterGroupLoss();
    state.groups = state.groups.filter((g) => g.id !== grp.id);
    renderAll();
  } catch (err) {
    console.error("leaveGroup failed:", err);
    showToast(
      L("Could not leave group", "تعذر مغادرة المجموعة"),
      err?.code === "permission-denied"
        ? L("Publish the updated firestore.rules.", "انشر ملف firestore.rules المحدّث.")
        : (err?.message || String(err))
    );
  }
}

async function deleteGroup(grp) {
  if (!grp || !db || !fbFns || !auth?.currentUser) return;
  if (grp.owner_id !== state.profile.id) return;
  if (!confirm(L(`Delete "${grp.name}" and all its channels?`, `حذف "${grp.name}" وكل روماتها؟`))) return;
  try {
    for (const ch of grp.channels || []) {
      try { await fbFns.deleteDoc(fbFns.doc(db, "groups", grp.id, "channels", ch.id)); } catch {}
    }
    await fbFns.deleteDoc(fbFns.doc(db, "groups", grp.id));
    if (state.joinedVoiceServerId === grp.id) await leaveVoiceRoom();
    if (state.activeGroupId === grp.id) resetToHomeAfterGroupLoss();
    state.groups = state.groups.filter((g) => g.id !== grp.id);
    renderAll();
  } catch (err) {
    console.error("deleteGroup failed:", err);
    showToast(
      L("Could not delete group", "تعذر حذف المجموعة"),
      err?.code === "permission-denied"
        ? L("Publish the updated firestore.rules.", "انشر ملف firestore.rules المحدّث.")
        : (err?.message || String(err))
    );
  }
}

/* ---------- WebRTC Voice Rooms (Fixed!) ---------- */
function subscribeVoiceRoomParticipants(roomId) {
  if (!db || !fbFns || !roomId) return;
  if (unsubVoiceRoom) { unsubVoiceRoom(); unsubVoiceRoom = null; }
  unsubVoiceRoom = fbFns.onSnapshot(
    fbFns.collection(db, "voiceRooms", roomId, "peers"),
    (snap) => {
      const prev = state.voicePeers[roomId] || {};
      const next = {};
      snap.docs.forEach((d) => { next[d.id] = { id: d.id, ...d.data() }; });
      state.voicePeers[roomId] = next;
      // Deterministic offerer (lower uid offers) avoids offer glare between peers.
      if (state.joinedVoiceRoomId === roomId && db && fbFns) {
        Object.keys(next).forEach((pid) => {
          // NOTE: do not skip peers already present in `prev` — the subscription is
          // re-attached right after joining, so `prev` already contains them and the
          // lower-uid newcomer would otherwise never send its offer.
          if (pid === state.profile.id || peerConnections[pid]) return;
          if (state.profile.id < pid) {
            createOffer(roomId, pid).catch((e) => {
              console.warn("Offer error:", e);
              const pc = peerConnections[pid];
              if (pc) { try { pc.close(); } catch {} delete peerConnections[pid]; }
            });
          }
        });
      }
      // Clean up peer connections for anyone who left the room.
      Object.keys(peerConnections).forEach((pid) => {
        if (next[pid]) return;
        try { peerConnections[pid].close(); } catch {}
        delete peerConnections[pid];
        delete pendingIceCandidates[pid];
        const audio = document.getElementById(`audio-${pid}`);
        if (audio) { audio.srcObject = null; audio.remove(); }
      });
      renderSidebar();
      if (state.mode === "group" && state.activeChannelKind === "voice") renderMain();
    },
    (err) => {
      console.warn("Voice peers listener error:", err);
      els.voiceFeedback.className = "feedback err";
      els.voiceFeedback.textContent = (state.lang === "ar" ? "خطأ في تحميل المشاركين: " : "Voice participants error: ") + (err?.message || err);
    }
  );
}

async function joinVoiceRoom(serverId, channelId, roomName) {
  const roomId = voiceRoomIdFor(serverId, channelId);
  els.voiceFeedback.className = "feedback";
  els.voiceFeedback.textContent = "";

  if (state.joinedVoiceRoomId === roomId && localStream) {
    renderAll();
    return;
  }
  if (state.joinedVoiceRoomId && state.joinedVoiceRoomId !== roomId) {
    await leaveVoiceRoom();
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    els.voiceFeedback.className = "feedback err";
    els.voiceFeedback.textContent = state.lang === "ar"
      ? "\u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0644\u0627 \u064a\u062f\u0639\u0645 \u0627\u0644\u0635\u0648\u062a \u0623\u0648 \u064a\u062a\u0637\u0644\u0628 HTTPS."
      : "Voice requires HTTPS and a browser with microphone support.";
    return;
  }

  try {
    localStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
    });
    localStream.getAudioTracks().forEach((tr) => { tr.enabled = !state.muted; });
  } catch (err) {
    els.voiceFeedback.className = "feedback err";
    els.voiceFeedback.textContent = state.lang === "ar"
      ? "\u062a\u0639\u0630\u0631 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u0645\u064a\u0643\u0631\u0648\u0641\u0648\u0646. \u0627\u0633\u0645\u062d \u0628\u0627\u0644\u0645\u064a\u0643\u0631\u0648\u0641\u0648\u0646 \u0645\u0646 \u0627\u0644\u0645\u062a\u0635\u0641\u062d."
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
    // 1. Listen to signals BEFORE registering (avoids missing answers).
    if (unsubVoiceSignals) { unsubVoiceSignals(); unsubVoiceSignals = null; }
    unsubVoiceSignals = fbFns.onSnapshot(
      fbFns.collection(db, "voiceRooms", roomId, "signals"),
      (snap) => {
        snap.docChanges().forEach(async (change) => {
          if (change.type !== "added") return;
          const sig = change.doc.data();
          if (!sig || sig.to !== state.profile.id || sig.from === state.profile.id) return;
          try {
            if (sig.type === "offer") await handleOffer(roomId, sig.from, sig.sdp);
            else if (sig.type === "answer") await handleAnswer(sig.from, sig.sdp);
            else if (sig.type === "candidate") await handleCandidate(sig.from, sig.candidate);
          } catch (e) { console.warn("Signal error:", e); }
          try { await fbFns.deleteDoc(change.doc.ref); } catch {}
        });
      },
      (err) => {
        console.warn("Voice signals listener error:", err);
        els.voiceFeedback.className = "feedback err";
        els.voiceFeedback.textContent = (state.lang === "ar" ? "\u062e\u0637\u0623 \u0641\u064a \u0627\u062a\u0635\u0627\u0644 \u0627\u0644\u0635\u0648\u062a: " : "Voice connection error: ") + (err?.message || err);
      }
    );

    // 2. Register in the room; subscribeVoiceRoomParticipants initiates offers to existing peers.
    await fbFns.setDoc(fbFns.doc(db, "voiceRooms", roomId, "peers", state.profile.id), {
      display_name: state.profile.display_name || state.profile.username,
      avatar_color: state.profile.avatar_color || "#5865f2",
      avatar_url: state.profile.avatar_url || null,
      joined_at: Date.now(),
    });
    subscribeVoiceRoomParticipants(roomId);
  } catch (err) {
    console.error("joinVoiceRoom failed:", err);
    els.voiceFeedback.className = "feedback err";
    const msg = err?.code === "permission-denied"
      ? (state.lang === "ar" ? "\u062a\u0645 \u0631\u0641\u0636 \u0627\u0644\u0625\u0630\u0646 \u0645\u0646 Firestore \u0644\u0644\u0631\u0648\u0645\u0627\u062a \u0627\u0644\u0635\u0648\u062a\u064a\u0629. \u062a\u0623\u0643\u062f \u0645\u0646 \u0646\u0634\u0631 \u0642\u0648\u0627\u0639\u062f firestore.rules." : "Permission denied by Firestore for voice rooms. Deploy the updated firestore.rules.")
      : (err?.message || "Failed to connect to voice room.");
    els.voiceFeedback.textContent = msg;
    try { if (localStream) { localStream.getTracks().forEach((tr) => tr.stop()); localStream = null; } } catch {}
    if (unsubVoiceSignals) { unsubVoiceSignals(); unsubVoiceSignals = null; }
    if (unsubVoiceRoom) { unsubVoiceRoom(); unsubVoiceRoom = null; }
    state.joinedVoiceRoomId = null;
    state.joinedVoiceServerId = null;
    state.joinedVoiceChannelId = null;
    state.joinedVoiceRoomName = "";
    els.voiceStatusBar.classList.add("hidden");
    renderAll();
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
  pc.oniceconnectionstatechange = () => {
    if (pc.iceConnectionState === "failed" || pc.iceConnectionState === "closed") {
      try { pc.close(); } catch {}
      if (peerConnections[peerId] === pc) delete peerConnections[peerId];
      const audio = document.getElementById(`audio-${peerId}`);
      if (audio) { audio.srcObject = null; audio.remove(); }
    }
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
  if (pc.signalingState === "have-local-offer") return; // deterministic tie-break prevents glare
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
  if (unsubVoiceRoom) { unsubVoiceRoom(); unsubVoiceRoom = null; }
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
function channelTranscriptReset() {
  state.messages = [];
  if (els.messagesContainer) els.messagesContainer.innerHTML = "";
}

function subscribeMessages(channelId) {
  if (!db || !fbFns || !channelId) return;
  if (unsubMessages) { unsubMessages(); unsubMessages = null; }
  state.scrollToBottomOnNextRender = true;
  channelTranscriptReset();
  const q = fbFns.query(fbFns.collection(db, "messages", channelId, "items"), fbFns.orderBy("created_at", "asc"));
  unsubMessages = fbFns.onSnapshot(q, { includeMetadataChanges: true }, (snap) => {
    const pendingClientIds = new Set(
      state.pendingMessages.filter((p) => p.channel_id === channelId).map((p) => p.client_id)
    );
    const visible = [];
    const confirmedClientIds = new Set();
    snap.docs.forEach((d) => {
      const data = d.data() || {};
      const hasPendingWrites = Boolean(d.metadata && d.metadata.hasPendingWrites);
      // The optimistic entry already represents our own un-acknowledged writes.
      if (data.client_id && pendingClientIds.has(data.client_id)) {
        if (hasPendingWrites) return; // hide the local echo until the server confirms it
        confirmedClientIds.add(data.client_id);
      }
      visible.push({ id: d.id, ...data });
    });

    if (confirmedClientIds.size) {
      const removed = [];
      state.pendingMessages = state.pendingMessages.filter((p) => {
        const done = p.channel_id === channelId && confirmedClientIds.has(p.client_id);
        if (done) removed.push(p);
        return !done;
      });
      removed.forEach(cleanupPendingEntry);
    }

    const prevIds = new Set(state.messages.map((x) => x.id));
    const hadLoadedBefore = state.messages.length > 0;
    state.messages = visible;
    if (hadLoadedBefore && document.hidden) {
      const newestIncoming = visible.find((x) => !prevIds.has(x.id) && x.author_id !== state.profile.id);
      if (newestIncoming) {
        const mentioned = messageMentionsMe(newestIncoming);
        playNotificationSound(mentioned);
        sendDesktopNotification(newestIncoming.author || "Ruzcord", newestIncoming.content || "أرسل مرفقاً");
      }
    }
    if (channelId === state.activeChannelId) renderMessages();
  }, (err) => notifyRulesError(err));
}

async function loadCloudData() {
  if (!db || !fbFns) return;

  // Presence heartbeats update users docs every few seconds; only re-render when
  // something we actually display changed (avoids pointless list churn).
  let lastMembersSig = "";
  fbFns.onSnapshot(fbFns.collection(db, "users"), (snap) => {
    state.members = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    const sig = state.members.map((m) => {
      const shownPresence = m.id === state.profile.id ? ownPresence(m) : livePresence(m);
      return [m.id, m.display_name, m.username, m.avatar_color, m.avatar_url, m.custom_status, m.bio, m.banner_color, m.created_at, shownPresence].join("~");
    }).join("|");
    if (sig === lastMembersSig) return;
    lastMembersSig = sig;
    renderRightPanel();
    if (state.mode === "friends") renderFriendsMain();
    if (state.mode === "dm" || state.mode === "friends") renderSidebar();
  }, (err) => notifyRulesError(err));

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
          playNotificationSound(true);
          sendDesktopNotification("طلب صداقة جديد", `@${req.username}`);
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
  }, (err) => notifyRulesError(err));

  fbFns.onSnapshot(fbFns.collection(db, "friendRequests", state.profile.id, "outgoing"), (snap) => {
    state.outgoingRequests = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (state.mode === "friends" && state.friendsTab === "pending") renderFriendsMain();
  }, (err) => notifyRulesError(err));

  fbFns.onSnapshot(fbFns.collection(db, "dmThreads", state.profile.id, "list"), (snap) => {
    state.dmThreads = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    state.dmThreads.sort((a, b) => (b.last_message_at || 0) - (a.last_message_at || 0));
    saveLocalDmThreads();
    if (state.mode === "friends" || state.mode === "dm") renderSidebar();
  });

  // Friend-only groups: only groups where I'm a member are ever fetched.
  fbFns.onSnapshot(
    fbFns.query(fbFns.collection(db, "groups"), fbFns.where("member_ids", "array-contains", state.profile.id)),
    async (snap) => {
      const base = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const list = [];
      for (const g of base) {
        let channels = [];
        try {
          const chSnap = await fbFns.getDocs(fbFns.query(fbFns.collection(db, "groups", g.id, "channels"), fbFns.orderBy("created_at", "asc")));
          channels = chSnap.docs.map((c) => ({ id: c.id, ...c.data() }));
        } catch (err) {
          console.warn("Group channels load failed:", err);
        }
        list.push({ ...g, channels });
      }
      list.sort((a, b) => toMillis(a.created_at) - toMillis(b.created_at));
      state.groups = list;

      if (state.mode === "group") {
        const active = list.find((g) => g.id === state.activeGroupId);
        if (!active) {
          if (state.joinedVoiceServerId && !list.some((g) => g.id === state.joinedVoiceServerId)) leaveVoiceRoom();
          resetToHomeAfterGroupLoss();
        } else if (state.activeChannelId && !(active.channels || []).some((c) => c.id === state.activeChannelId)) {
          const first = (active.channels || [])[0];
          onChannelChanged();
          if (first) {
            state.activeChannelId = first.id;
            state.activeChannelKind = first.kind || "text";
            if (first.kind === "voice") {
              state.messages = [];
              subscribeVoiceRoomParticipants(voiceRoomIdFor(active.id, first.id));
            } else {
              subscribeMessages(first.id);
            }
          } else {
            state.activeChannelId = null;
            state.activeChannelKind = "text";
            state.messages = [];
            if (unsubMessages) { unsubMessages(); unsubMessages = null; }
          }
        }
      }
      renderAll();
    },
    (err) => notifyRulesError(err)
  );
}

async function initFirebaseIfConfigured() {
  if (!isFirebaseConfigured) return;
  try {
    const appMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js");
    const authMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js");
    const fsMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");
    const stMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js");

    const app = appMod.initializeApp(fbConfig);
    auth = authMod.getAuth(app);
    db = fsMod.getFirestore(app);
    try { fbStorage = stMod.getStorage(app); } catch (e) { fbStorage = null; }
    fbFns = { ...authMod, ...fsMod, ...stMod };

    els.signOutBtn.classList.remove("hidden");
    els.accountStatusText.textContent = "Connected to Firebase Cloud (24/7 Free Tier).";

    authMod.onAuthStateChanged(auth, async (user) => {
      if (!user) {
        stopPresence();
        els.authScreen.classList.remove("hidden");
        return;
      }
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
          avatar_color: "#5865f2", banner_color: "#5865f2", avatar_url: user.photoURL || null,
          bio: "", custom_status: "", presence: "online", email: user.email || "",
          created_at: Date.now(), last_seen: Date.now(),
        };
        await fsMod.setDoc(uref, state.profile);
      }
      renderAll();
      await loadCloudData();
      startPresence();
    });
  } catch (err) {
    console.error("Firebase init failed:", err);
    els.authScreen.classList.remove("hidden");
    els.authFeedback.textContent = "Firebase init failed: " + (err?.message || err);
  }
}

/* ---------- Chat Attachments (Images & Videos) ---------- */
const MAX_ATTACHMENT_MB = 25;
const MAX_ATTACHMENTS_PER_MESSAGE = 5;
const MAX_INLINE_ATTACHMENT_BYTES = 700000;
const MAX_CHUNKED_MB = 15;
const CHUNK_RAW_BYTES = 700000;

function formatBytes(n) {
  if (n === undefined || n === null) return "";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function tAtt(key) {
  const ar = state.lang === "ar";
  const map = {
    only_media: ar ? "يمكن إرسال الصور والفيديو فقط." : "Only images and videos can be sent.",
    too_big: ar ? `حجم الملف أكبر من ${MAX_ATTACHMENT_MB} ميجابايت.` : `File is larger than ${MAX_ATTACHMENT_MB} MB.`,
    too_many: ar ? `يمكن إرفاق ${MAX_ATTACHMENTS_PER_MESSAGE} ملفات كحد أقصى في الرسالة.` : `You can attach up to ${MAX_ATTACHMENTS_PER_MESSAGE} files per message.`,
    storage_needed: ar ? "تعذر رفع الملف. تأكد من الاتصال ومن نشر firestore.rules ثم أعد المحاولة." : "Upload failed. Check your connection and make sure firestore.rules is published, then try again.",
    chunk_too_big: ar ? `حجم الفيديو أكبر من ${MAX_CHUNKED_MB} ميجابايت. قصّره أو اضغطه، أو فعّل Firebase Storage (خطة Blaze) لإرسال ملفات أكبر.` : `Video is larger than ${MAX_CHUNKED_MB} MB. Trim/shorten it, or enable Firebase Storage (Blaze plan) for bigger files.`,
    uploading: ar ? "جارٍ الرفع..." : "Uploading...",
    not_connected: ar ? "غير متصل بالسحابة. أعد تحميل الصفحة." : "Not connected to the cloud. Reload the page.",
    send_failed: ar ? "فشل إرسال الرسالة: " : "Message failed: ",
  };
  return map[key] || key;
}

function blobToDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error || new Error("read failed"));
    reader.readAsDataURL(blob);
  });
}

function compressImage(file, maxDim = 1920, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const scale = Math.min(1, maxDim / Math.max(w, h || 1));
        const cw = Math.max(1, Math.round(w * scale));
        const ch = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement("canvas");
        canvas.width = cw;
        canvas.height = ch;
        canvas.getContext("2d").drawImage(img, 0, 0, cw, ch);
        canvas.toBlob((blob) => {
          URL.revokeObjectURL(url);
          if (!blob) { reject(new Error("compress failed")); return; }
          resolve({ blob, width: cw, height: ch });
        }, "image/jpeg", quality);
      } catch (e) {
        URL.revokeObjectURL(url);
        reject(e);
      }
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("image load failed")); };
    img.src = url;
  });
}

async function uploadAttachment(file, channelId) {
  const type = file.type || "";
  const isImage = type.startsWith("image/");
  const isVideo = type.startsWith("video/");
  if (!isImage && !isVideo) {
    const err = new Error(tAtt("only_media"));
    err.userMessage = err.message;
    throw err;
  }
  if (file.size > MAX_ATTACHMENT_MB * 1024 * 1024) {
    const err = new Error(tAtt("too_big"));
    err.userMessage = err.message;
    throw err;
  }

  const att = {
    name: file.name || (isImage ? "image" : "video"),
    type,
    size: file.size,
    kind: isImage ? "image" : "video",
    width: null,
    height: null,
  };
  let blob = file;

  // Compress large photos before uploading (GIFs are kept untouched to preserve animation).
  if (isImage && type !== "image/gif") {
    try {
      const out = await compressImage(file, 1920, 0.85);
      att.width = out.width;
      att.height = out.height;
      if (out.blob && out.blob.size < file.size) {
        blob = out.blob;
        att.type = "image/jpeg";
        att.size = out.blob.size;
      }
    } catch (e) {
      console.warn("Image compression skipped:", e);
    }
  }

  // 1) Preferred path: Firebase Storage (only when the bucket exists).
  if (!storageUnavailable && fbStorage && fbFns?.ref && fbFns?.uploadBytes && fbFns?.getDownloadURL && auth?.currentUser) {
    try {
      const safe = (att.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-60)) || "file";
      const path = `attachments/${channelId}/${state.profile.id}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}_${safe}`;
      const sref = fbFns.ref(fbStorage, path);
      await fbFns.uploadBytes(sref, blob, { contentType: att.type || "application/octet-stream" });
      const url = await fbFns.getDownloadURL(sref);
      return { ...att, url, path };
    } catch (err) {
      // Storage requires the paid Blaze plan on this project, so skip it for the
      // rest of the session and use the Firestore-chunk / inline fallback instead.
      storageUnavailable = true;
      console.warn("Storage unavailable, using Firestore fallback:", err?.code || err?.message || err);
    }
  }

  // 2) Fallback: embed small images/clips directly in the message (Firestore doc limit is 1 MiB).
  const MAX_INLINE_RAW_BYTES = 520000; // base64 of 520 KB ≈ 693 KB chars + metadata < 1 MiB
  if (isImage && type !== "image/gif") {
    for (const [dim, quality] of [[1280, 0.78], [1024, 0.72], [860, 0.64], [700, 0.55]]) {
      try {
        const smaller = await compressImage(file, dim, quality);
        if (!smaller.blob || smaller.blob.size > MAX_INLINE_RAW_BYTES) continue;
        const dataUrl = await blobToDataURL(smaller.blob);
        if (dataUrl.length <= MAX_INLINE_ATTACHMENT_BYTES) {
          return { ...att, url: dataUrl, path: null, type: "image/jpeg", size: smaller.blob.size, width: smaller.width, height: smaller.height };
        }
      } catch (e) {
        console.warn("Inline image fallback attempt failed:", e);
      }
    }
  }
  if (file.size <= MAX_INLINE_RAW_BYTES) {
    try {
      const dataUrl = await blobToDataURL(blob);
      if (dataUrl.length <= MAX_INLINE_ATTACHMENT_BYTES) {
        return { ...att, url: dataUrl, path: null };
      }
    } catch (e) { /* ignore */ }
  }

  // 3) Works without Firebase Storage (free Spark plan): split the file into
  //    <1 MiB Firestore chunks under `mediaChunks` and rebuild a Blob in the browser.
  if (db && fbFns?.addDoc && fbFns?.collection && auth?.currentUser) {
    if (blob.size > MAX_CHUNKED_MB * 1024 * 1024) {
      const tooBig = new Error(tAtt("chunk_too_big"));
      tooBig.userMessage = tooBig.message;
      throw tooBig;
    }
    try {
      const mid = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      const total = Math.ceil(blob.size / CHUNK_RAW_BYTES) || 1;
      for (let idx = 0; idx < total; idx++) {
        const slice = blob.slice(idx * CHUNK_RAW_BYTES, (idx + 1) * CHUNK_RAW_BYTES);
        const dataUrl = await blobToDataURL(slice);
        const b64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
        await fbFns.addDoc(fbFns.collection(db, "mediaChunks"), {
          mid, idx, total, owner: state.profile.id, created_at: Date.now(), data: b64,
        });
      }
      return { ...att, url: null, path: null, mid, chunked: true, size: blob.size };
    } catch (err) {
      console.warn("Chunked upload failed:", err);
      const msg = err?.code === "permission-denied"
        ? (state.lang === "ar" ? "تم رفض الإذن من Firestore — انشر firestore.rules المحدّث." : "Permission denied by Firestore — publish the updated firestore.rules.")
        : tAtt("storage_needed");
      const e2 = new Error(msg);
      e2.userMessage = msg;
      throw e2;
    }
  }

  const err = new Error(tAtt("storage_needed"));
  err.userMessage = err.message;
  throw err;
}

/* Chunked media helpers (videos / large photos sent without Firebase Storage) */
const chunkedMediaUrls = {};
const chunkedMediaPromises = {};

async function resolveAttachmentUrl(att) {
  if (att?.url) return att.url;
  if (!att?.chunked || !att?.mid) throw new Error("missing attachment url");
  if (chunkedMediaUrls[att.mid]) return chunkedMediaUrls[att.mid];
  if (!db || !fbFns) throw new Error("not connected");
  if (!chunkedMediaPromises[att.mid]) {
    chunkedMediaPromises[att.mid] = (async () => {
      const snap = await fbFns.getDocs(fbFns.query(fbFns.collection(db, "mediaChunks"), fbFns.where("mid", "==", att.mid)));
      const parts = snap.docs
        .map((d) => ({ idx: d.data().idx, data: d.data().data }))
        .filter((p) => typeof p.data === "string")
        .sort((a, b) => a.idx - b.idx);
      if (!parts.length) throw new Error("chunks not found");
      const binParts = parts.map((p) => atob(p.data));
      const totalLen = binParts.reduce((n, s) => n + s.length, 0);
      const bytes = new Uint8Array(totalLen);
      let off = 0;
      for (const s of binParts) {
        for (let i = 0; i < s.length; i++) bytes[off++] = s.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: att.type || "application/octet-stream" });
      chunkedMediaUrls[att.mid] = URL.createObjectURL(blob);
      return chunkedMediaUrls[att.mid];
    })();
    chunkedMediaPromises[att.mid].catch(() => { delete chunkedMediaPromises[att.mid]; });
  }
  return chunkedMediaPromises[att.mid];
}

async function deleteChunkedMedia(mid) {
  if (!mid || !db || !fbFns?.getDocs) return;
  try {
    const snap = await fbFns.getDocs(fbFns.query(fbFns.collection(db, "mediaChunks"), fbFns.where("mid", "==", mid)));
    await Promise.all(snap.docs.map((d) => fbFns.deleteDoc(d.ref || fbFns.doc(db, "mediaChunks", d.id)).catch(() => {})));
  } catch (err) {
    console.warn("Chunk cleanup failed:", err);
  }
}

function clearPendingFiles() {
  (state.pendingFiles || []).forEach((it) => { try { if (it.previewUrl) URL.revokeObjectURL(it.previewUrl); } catch {} });
  state.pendingFiles = [];
  renderPendingAttachments();
}

function renderPendingAttachments() {
  const wrap = els.attachmentPreview;
  if (!wrap) return;
  const files = state.pendingFiles || [];
  wrap.innerHTML = "";
  wrap.classList.toggle("hidden", files.length === 0);
  files.forEach((item, idx) => {
    const chip = document.createElement("div");
    chip.className = "att-chip" + (item.uploading ? " uploading" : "");
    const thumb = document.createElement("div");
    thumb.className = "att-chip-thumb";
    if (item.isImage && item.previewUrl) {
      const img = document.createElement("img");
      img.src = item.previewUrl;
      img.alt = item.file.name || "image";
      thumb.appendChild(img);
    } else {
      thumb.textContent = "▶";
    }
    const meta = document.createElement("div");
    meta.className = "att-chip-meta";
    const nm = document.createElement("div");
    nm.className = "att-chip-name";
    nm.textContent = item.uploading ? tAtt("uploading") : (item.file.name || (item.isImage ? "image" : "video"));
    const sz = document.createElement("div");
    sz.className = "att-chip-size";
    sz.textContent = formatBytes(item.file.size);
    meta.append(nm, sz);
    const rm = document.createElement("button");
    rm.type = "button";
    rm.className = "att-chip-remove";
    rm.dataset.removeAtt = String(idx);
    rm.disabled = state.uploading;
    rm.setAttribute("aria-label", "Remove");
    rm.textContent = "×";
    chip.append(thumb, meta, rm);
    wrap.appendChild(chip);
  });
}

function openMediaViewer(att) {
  if (!att?.url || !els.mediaViewer) return;
  els.mediaViewerBody.innerHTML = "";
  if (att.kind === "image") {
    const img = document.createElement("img");
    img.src = att.url;
    img.alt = att.name || "image";
    els.mediaViewerBody.appendChild(img);
  } else {
    const v = document.createElement("video");
    v.src = att.url;
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    els.mediaViewerBody.appendChild(v);
  }
  if (!els.mediaViewer.open) els.mediaViewer.showModal();
}

function closeMediaViewer() {
  if (!els.mediaViewer) return;
  els.mediaViewerBody.innerHTML = "";
  if (els.mediaViewer.open) els.mediaViewer.close();
}

function buildAttachmentNode(att) {
  if (!att || (!att.url && !(att.chunked && att.mid))) return null;
  const type = String(att.type || "");
  const isImage = att.kind === "image" || type.startsWith("image/");
  const isVideo = att.kind === "video" || type.startsWith("video/");

  const wireMedia = (el, ph) => {
    if (att.url) {
      el.src = att.url;
      if (ph) ph.remove();
      return;
    }
    resolveAttachmentUrl(att)
      .then((url) => { el.src = url; if (ph) ph.remove(); })
      .catch((err) => {
        console.warn("Resolve attachment failed:", err);
        if (ph) ph.textContent = state.lang === "ar" ? "تعذر تحميل الملف" : "Could not load media";
      });
  };

  if (isImage) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "msg-media msg-image";
    btn.title = att.name || "image";
    const img = document.createElement("img");
    img.alt = att.name || "image";
    img.loading = "lazy";
    img.decoding = "async";
    let ph = null;
    if (!att.url) {
      ph = document.createElement("span");
      ph.className = "msg-media-loading";
      ph.textContent = state.lang === "ar" ? "جارٍ التحميل..." : "Loading...";
      btn.appendChild(ph);
    }
    btn.appendChild(img);
    wireMedia(img, ph);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      resolveAttachmentUrl(att)
        .then((url) => openMediaViewer({ ...att, url, kind: "image" }))
        .catch((err) => console.warn("Open media failed:", err));
    });
    return btn;
  }
  if (isVideo) {
    const wrap = document.createElement("div");
    wrap.className = "msg-media msg-video";
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    let ph = null;
    if (!att.url) {
      ph = document.createElement("span");
      ph.className = "msg-media-loading";
      ph.textContent = state.lang === "ar" ? "جارٍ تحميل الفيديو..." : "Loading video...";
      wrap.appendChild(ph);
    }
    wrap.appendChild(video);
    wireMedia(video, ph);
    return wrap;
  }
  const link = document.createElement("a");
  if (att.url) link.href = att.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.className = "msg-file";
  link.textContent = att.name || "file";
  return link;
}

/* ---------- Events ---------- */
els.authGoogleBtn.addEventListener("click", async () => {
  if (!auth || !fbFns) return;
  try { await fbFns.signInWithPopup(auth, new fbFns.GoogleAuthProvider()); }
  catch (e) { els.authFeedback.textContent = authErrText(e); }
});

els.authEmailForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!auth || !fbFns) return;
  els.authFeedback.textContent = "";
  try { await fbFns.signInWithEmailAndPassword(auth, els.authEmailInput.value.trim(), els.authPasswordInput.value); }
  catch (err) { els.authFeedback.textContent = authErrText(err); }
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
      username: uname, display_name: rawInput || uname, avatar_color: "#5865f2", banner_color: "#5865f2", avatar_url: null,
      bio: "", custom_status: "", presence: "online", email: cred.user.email || "", created_at: Date.now(), last_seen: Date.now(),
    });
  } catch (err) { els.authFeedback.textContent = authErrText(err); }
});

els.signOutBtn.addEventListener("click", async () => {
  if (state.joinedVoiceRoomId) await leaveVoiceRoom();
  if (auth && fbFns) {
    els.settingsDialog.close();
    await writePresence(0);
    stopPresence();
    await fbFns.signOut(auth);
  }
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
  renderGroupFriendPicker();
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
  const grp = currentGroup();
  const ch = grp?.channels?.find((c) => c.id === state.activeChannelId);
  if (grp && ch) joinVoiceRoom(grp.id, ch.id, ch.name);
});

els.popMessageBtn.addEventListener("click", () => {
  els.profileCardDialog.close();
  if (state.popUser) openDm(state.popUser);
});

els.popEditBtn?.addEventListener("click", () => {
  els.profileCardDialog.close();
  openSettings();
});

els.popCopyBtn?.addEventListener("click", async () => {
  const handle = state.popUser?.username || "";
  if (!handle) return;
  try { await navigator.clipboard.writeText(handle); } catch {}
  showToast(L("Copied", "تم النسخ"), `@${handle}`);
});

els.groupAddFriendsBtn?.addEventListener("click", () => openGroupAddFriendsDialog());
els.leaveGroupBtn?.addEventListener("click", () => leaveGroup(currentGroup()));
els.deleteGroupBtn?.addEventListener("click", () => deleteGroup(currentGroup()));
els.replyCancelBtn?.addEventListener("click", clearReplyTarget);

els.emojiSearch?.addEventListener("input", () => {
  emojiPickerQuery = els.emojiSearch.value || "";
  renderEmojiGrid();
});
document.addEventListener("click", (e) => {
  if (!els.emojiPicker || els.emojiPicker.classList.contains("hidden")) return;
  if (els.emojiPicker.contains(e.target)) return;
  if (e.target.closest && e.target.closest(".add-reaction")) return;
  closeEmojiPicker();
});
document.addEventListener("scroll", (e) => {
  if (!els.emojiPicker || els.emojiPicker.classList.contains("hidden")) return;
  if (e.target instanceof Node && els.emojiPicker.contains(e.target)) return;
  closeEmojiPicker();
}, true);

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
  els.addFriendFeedback.textContent = "";
  if (target === cleanUsername(state.profile.username)) {
    els.addFriendFeedback.className = "feedback err";
    els.addFriendFeedback.textContent = state.lang === "ar" ? "لا يمكنك إضافة نفسك." : "You can't add yourself.";
    return;
  }
  if (!(db && fbFns && auth?.currentUser && state.profile?.id)) {
    els.addFriendFeedback.className = "feedback err";
    els.addFriendFeedback.textContent = state.lang === "ar" ? "الاتصال غير جاهز. جرّب مرة أخرى." : "Connection not ready. Try again.";
    return;
  }
  try {
    const snap = await fbFns.getDocs(fbFns.query(fbFns.collection(db, "users"), fbFns.where("username", "==", target)));
    if (snap.empty) {
      els.addFriendFeedback.className = "feedback err";
      els.addFriendFeedback.textContent = state.lang === "ar" ? `لم يتم العثور على مستخدم باسم @${target}.` : `No user found with username @${target}.`;
      return;
    }
    const fdoc = snap.docs[0];
    const fdata = { id: fdoc.id, ...fdoc.data() };
    if (fdata.id === state.profile.id) {
      els.addFriendFeedback.className = "feedback err";
      els.addFriendFeedback.textContent = state.lang === "ar" ? "لا يمكنك إضافة نفسك." : "You can't add yourself.";
      return;
    }
    if (state.friends.some((f) => f.id === fdata.id)) {
      els.addFriendFeedback.className = "feedback err";
      els.addFriendFeedback.textContent = state.lang === "ar" ? `أنتما أصدقاء بالفعل مع @${target}!` : `You are already friends with @${target}!`;
      return;
    }
    // If they already sent us a request, accept it automatically.
    if (state.incomingRequests.some((r) => r.id === fdata.id)) {
      await acceptFriendRequest(fdata);
      els.addFriendFeedback.textContent = state.lang === "ar" ? `تم قبول طلب @${target} — أصبحتما أصدقاء!` : `Accepted @${target}'s request — you are now friends!`;
      els.friendTargetInput.value = "";
      return;
    }
    if (state.outgoingRequests.some((r) => r.id === fdata.id)) {
      els.addFriendFeedback.className = "feedback err";
      els.addFriendFeedback.textContent = state.lang === "ar" ? `لقد أرسلت طلب صداقة بالفعل إلى @${target}.` : `Friend request already sent to @${target}.`;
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
    await fbFns.setDoc(fbFns.doc(db, "friendRequests", state.profile.id, "outgoing", fdata.id), {
      id: fdata.id,
      username: fdata.username || target,
      display_name: fdata.display_name || fdata.username || target,
      avatar_color: fdata.avatar_color || "#5865f2",
      avatar_url: fdata.avatar_url || null,
      presence: fdata.presence || "offline",
      custom_status: fdata.custom_status || "",
      created_at: Date.now(),
    });
    els.addFriendFeedback.textContent = state.lang === "ar"
      ? `تم إرسال طلب الصداقة إلى @${fdata.username || target}!`
      : `Friend request sent to @${fdata.username || target}!`;
    els.friendTargetInput.value = "";
  } catch (err) {
    console.error("Add friend failed:", err);
    els.addFriendFeedback.className = "feedback err";
    const msg = err?.code === "permission-denied"
      ? (state.lang === "ar" ? "تم رفض الإذن من Firestore. تأكد من نشر قواعد firestore.rules الجديدة." : "Permission denied by Firestore. Deploy the updated firestore.rules.")
      : (err?.message || String(err));
    els.addFriendFeedback.textContent = (state.lang === "ar" ? "فشل إرسال الطلب: " : "Failed to send request: ") + msg;
  }
});

function autoResizeComposer() {
  const el = els.messageInput;
  if (!el) return;
  el.style.height = "auto";
  el.style.height = Math.min(el.scrollHeight, 160) + "px";
}
els.messageInput.addEventListener("input", () => { autoResizeComposer(); updateMentionPopup(); });
els.messageInput.addEventListener("blur", () => {
  setTimeout(() => { if (document.activeElement !== els.messageInput) closeMentionPopup(); }, 120);
});
els.messageInput.addEventListener("keydown", (e) => {
  const popupOpen = els.mentionPopup && !els.mentionPopup.classList.contains("hidden") && mentionItems.length > 0;
  if (popupOpen) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      mentionIndex = (mentionIndex + 1) % mentionItems.length;
      renderMentionPopup(mentionItems, mentionIndex);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      mentionIndex = (mentionIndex - 1 + mentionItems.length) % mentionItems.length;
      renderMentionPopup(mentionItems, mentionIndex);
      return;
    }
    if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault();
      const pick = mentionItems[mentionIndex];
      if (pick) selectMention(pick.username);
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      closeMentionPopup();
      return;
    }
  }
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    els.messageForm.requestSubmit();
    return;
  }
  if (e.key === "Escape" && state.replyTarget) {
    e.preventDefault();
    clearReplyTarget();
  }
});
els.emojiSearch?.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { e.preventDefault(); closeEmojiPicker(); }
});

els.messageForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = els.messageInput.value.trim();
  const files = [...(state.pendingFiles || [])];
  if (!text && !files.length) return;
  if (!state.activeChannelId) return;
  els.attachmentFeedback.className = "feedback";
  els.attachmentFeedback.textContent = "";
  if (state.mode === "dm" && state.activeDmUser && !canMessageUser(state.activeDmUser)) {
    showPrivacyBlockedToast(state.activeDmUser);
    return;
  }
  if (!db || !fbFns || !auth?.currentUser) {
    els.attachmentFeedback.className = "feedback err";
    els.attachmentFeedback.textContent = tAtt("not_connected");
    return;
  }

  const channelId = state.activeChannelId;
  const mode = state.mode;
  const dmUser = mode === "dm" && state.activeDmUser ? { ...state.activeDmUser } : null;
  const replyTarget = state.replyTarget;
  const previewFiles = files.map((it) => it.file);
  let previewUrls = [];
  try {
    previewUrls = previewFiles.map((file) => URL.createObjectURL(file));
  } catch {
    previewUrls = previewFiles.map(() => "");
  }

  const entry = {
    client_id: makeClientId(),
    channel_id: channelId,
    mode,
    dmUser,
    author_id: state.profile.id,
    author: state.profile.display_name || state.profile.username,
    author_username: state.profile.username,
    avatar_color: state.profile.avatar_color || "#5865f2",
    avatar_url: state.profile.avatar_url || null,
    content: text,
    created_at: Date.now(),
    reply_to: replyPayloadFor(replyTarget),
    attachments: previewFiles.map((file, idx) => {
      const isImage = (file.type || "").startsWith("image/");
      return {
        name: file.name || (isImage ? "image" : "video"),
        type: file.type || "",
        size: file.size,
        kind: isImage ? "image" : "video",
        url: previewUrls[idx] || "",
      };
    }),
    _files: previewFiles,
    _uploadedAtts: [],
    _previewUrls: previewUrls,
    _status: "pending",
    sending: false,
  };

  state.pendingMessages.push(entry);
  els.messageInput.value = "";
  autoResizeComposer();
  clearReplyTarget();
  closeMentionPopup();
  clearPendingFiles();
  state.scrollToBottomOnNextRender = true;
  renderMessages();
  sendPendingMessage(entry);
});

/* Attachment picker, previews & media viewer */
els.attachBtn?.addEventListener("click", () => {
  if (!state.uploading) els.attachmentInput.click();
});
els.attachmentInput?.addEventListener("change", () => {
  els.attachmentFeedback.className = "feedback";
  els.attachmentFeedback.textContent = "";
  const picked = Array.from(els.attachmentInput.files || []);
  els.attachmentInput.value = "";
  for (const file of picked) {
    const isImage = (file.type || "").startsWith("image/");
    const isVideo = (file.type || "").startsWith("video/");
    if (!isImage && !isVideo) {
      els.attachmentFeedback.className = "feedback err";
      els.attachmentFeedback.textContent = tAtt("only_media");
      continue;
    }
    if (file.size > MAX_ATTACHMENT_MB * 1024 * 1024) {
      els.attachmentFeedback.className = "feedback err";
      els.attachmentFeedback.textContent = `${file.name}: ${tAtt("too_big")}`;
      continue;
    }
    if (state.pendingFiles.length >= MAX_ATTACHMENTS_PER_MESSAGE) {
      els.attachmentFeedback.className = "feedback err";
      els.attachmentFeedback.textContent = tAtt("too_many");
      break;
    }
    state.pendingFiles.push({
      file,
      isImage,
      isVideo,
      previewUrl: isImage ? URL.createObjectURL(file) : "",
      uploading: false,
    });
  }
  renderPendingAttachments();
});
els.attachmentPreview?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-remove-att]");
  if (!btn || state.uploading) return;
  const idx = Number(btn.dataset.removeAtt);
  const [removed] = state.pendingFiles.splice(idx, 1);
  if (removed?.previewUrl) { try { URL.revokeObjectURL(removed.previewUrl); } catch {} }
  renderPendingAttachments();
});
els.mediaViewerClose?.addEventListener("click", closeMediaViewer);
els.mediaViewer?.addEventListener("click", (e) => { if (e.target === els.mediaViewer) closeMediaViewer(); });
els.mediaViewer?.addEventListener("close", () => { if (els.mediaViewerBody) els.mediaViewerBody.innerHTML = ""; });

/* Settings */
function openSettings() {
  state.pendingAvatarUrl = undefined;
  els.accountFeedback.textContent = "";
  els.displayNameInput.value = state.profile.display_name || state.profile.username;
  els.usernameInput.value = state.profile.username;
  els.emailInput.value = state.profile.email || "";
  els.newPasswordInput.value = "";
  els.avatarColorInput.value = state.profile.avatar_color || "#5865f2";
  if (els.bannerColorInput) els.bannerColorInput.value = state.profile.banner_color || state.profile.avatar_color || "#5865f2";
  els.statusInput.value = state.profile.custom_status || "";
  els.presenceInput.value = state.profile.presence || "online";
  els.bioInput.value = state.profile.bio || "";
  els.languageSelect.value = state.lang;
  els.privacyDmToggle.checked = Boolean(state.profile.require_friend_to_dm);
  updatePreview();
  els.settingsDialog.showModal();
}
els.settingsBtn.addEventListener("click", openSettings);
els.selfProfileBtn.addEventListener("click", () => openProfileCard(state.profile));

els.popCopyIdBtn?.addEventListener("click", async () => {
  const id = state.profile?.id || "";
  if (!id) return;
  try { await navigator.clipboard.writeText(id); } catch {}
  showToast(L("Copied", "تم النسخ"), L("User ID copied", "تم نسخ معرّف المستخدم"));
});

/* Presence lifecycle: heartbeat while visible, offline when the tab/app closes. */
document.addEventListener("visibilitychange", () => {
  if (!isPresenceConnected()) return;
  if (document.visibilityState === "visible") {
    writePresence(Date.now());
    refreshPresenceUI();
  } else {
    // One last heartbeat on hide; if the tab stays hidden/closed we time out to offline.
    writePresence(Date.now());
  }
});
window.addEventListener("pagehide", () => {
  if (!isPresenceConnected()) return;
  stopPresence();
  writePresence(0);
});
window.addEventListener("pageshow", () => {
  if (isPresenceConnected() && !presenceTimer) startPresence();
});
window.addEventListener("online", () => {
  if (isPresenceConnected()) writePresence(Date.now());
});
setInterval(() => {
  if (document.visibilityState === "visible" && state.profile?.id) refreshPresenceUI();
}, 10000);

function updatePreview() {
  const dn = els.displayNameInput.value.trim() || els.usernameInput.value.trim() || "User";
  const un = cleanUsername(els.usernameInput.value) || "user";
  const col = els.avatarColorInput.value || "#5865f2";
  const bannerCol = (els.bannerColorInput && els.bannerColorInput.value) || col;
  const url = state.pendingAvatarUrl === undefined ? state.profile.avatar_url : state.pendingAvatarUrl;
  els.avatarColorHex.textContent = col;
  if (els.bannerColorHex) els.bannerColorHex.textContent = bannerCol;
  els.previewBanner.style.background = bannerStyleFor({ banner_color: bannerCol });
  paintAvatar(els.previewAvatar, dn, col, url);
  els.previewDot.className = `presence-dot ${els.presenceInput.value || "online"}`;
  els.previewDisplayName.textContent = dn;
  els.previewUsername.textContent = `@${un}`;
  els.previewBio.textContent = els.bioInput.value.trim() || t("no_bio");
}
[els.displayNameInput, els.usernameInput, els.bioInput, els.avatarColorInput, els.presenceInput, els.bannerColorInput].filter(Boolean).forEach((el) => el.addEventListener("input", updatePreview));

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
  state.profile.banner_color = (els.bannerColorInput && els.bannerColorInput.value) || state.profile.avatar_color;
  if (state.pendingAvatarUrl !== undefined) state.profile.avatar_url = state.pendingAvatarUrl;
  state.lang = els.languageSelect.value === "ar" ? "ar" : "en";
  state.profile.require_friend_to_dm = Boolean(els.privacyDmToggle.checked);
  localStorage.setItem("ruzcord_lang", state.lang);
  localStorage.setItem("ruzcord_web_profile", JSON.stringify(state.profile));

  if (db && fbFns && auth?.currentUser) {
    state.profile.last_seen = Date.now();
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
  const icon = (document.getElementById("newServerIcon").value.trim() || name.charAt(0).toUpperCase()).slice(0, 2).toUpperCase();
  if (!name) return;
  if (!db || !fbFns || !auth?.currentUser) {
    showToast(L("Not connected", "غير متصل"), tAtt("not_connected"));
    return;
  }
  const picked = Array.from(els.groupFriendPicker.querySelectorAll('input[type="checkbox"]:checked'))
    .map((cb) => cb.value)
    .filter((id) => state.friends.some((f) => f.id === id));
  const member_ids = Array.from(new Set([state.profile.id, ...picked]));
  if (Date.now() - (els.serverForm._last || 0) < 3000) return;
  els.serverForm._last = Date.now();
  try {
    const gref = await fbFns.addDoc(fbFns.collection(db, "groups"), {
      name,
      icon,
      owner_id: state.profile.id,
      member_ids,
      created_at: Date.now(),
    });
    const now = Date.now();
    await fbFns.setDoc(fbFns.doc(db, "groups", gref.id, "channels", "general"), { name: "general", kind: "text", created_at: now });
    await fbFns.setDoc(fbFns.doc(db, "groups", gref.id, "channels", "voice"), { name: "Voice Lounge", kind: "voice", created_at: now + 1 });
    els.serverDialog.close();
    state.groups = state.groups.filter((g) => g.id !== gref.id);
    state.groups.push({
      id: gref.id, name, icon, owner_id: state.profile.id, member_ids, created_at: now,
      channels: [
        { id: "general", name: "general", kind: "text", created_at: now },
        { id: "voice", name: "Voice Lounge", kind: "voice", created_at: now + 1 },
      ],
    });
    enterGroup(gref.id);
  } catch (err) {
    console.error("Create group failed:", err);
    showToast(
      L("Could not create group", "تعذر إنشاء المجموعة"),
      err?.code === "permission-denied"
        ? L("Publish the updated firestore.rules (groups rules).", "انشر ملف firestore.rules المحدّث (قواعد المجموعات).")
        : (err?.message || String(err))
    );
  }
});

els.channelForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const grp = currentGroup();
  if (!grp) return;
  const name = document.getElementById("newChannelName").value.trim();
  const kind = els.newChannelKind.value || "text";
  if (!name) return;
  if (db && fbFns) {
    try {
      const ref = await fbFns.addDoc(fbFns.collection(db, "groups", grp.id, "channels"), { name, kind, created_at: Date.now() });
      grp.channels = [...(grp.channels || []), { id: ref.id, name, kind, created_at: Date.now() }];
      grp.channels.sort((a, b) => toMillis(a.created_at) - toMillis(b.created_at));
      renderSidebar();
      renderMain();
    } catch (err) {
      console.error("Create channel failed:", err);
      showToast(
        L("Could not create channel", "تعذر إنشاء الروم"),
        err?.code === "permission-denied"
          ? L("Only the group owner can create channels. Publish the updated firestore.rules.", "فقط مالك المجموعة يمكنه إنشاء الرومات. انشر ملف firestore.rules المحدّث.")
          : (err?.message || String(err))
      );
      return;
    }
  }
  els.channelDialog.close();
});



function hideGroupContextMenu() {
  els.groupContextMenu?.classList.add("hidden");
  state.ctxGroup = null;
}

function openGroupContextMenu(x, y, grp) {
  if (!els.groupContextMenu || !grp) return;
  hideContextMenu();
  state.ctxGroup = grp;
  const isOwner = grp.owner_id === state.profile.id;

  els.gctxEditBtn.textContent = L("Edit Group", "تعديل المجموعة");
  els.gctxAddFriendsBtn.textContent = L("Add Friends", "إضافة أصدقاء");
  els.gctxLeaveBtn.textContent = L("Leave Group", "مغادرة المجموعة");
  els.gctxDeleteBtn.textContent = L("Delete Group", "حذف المجموعة");

  els.gctxEditBtn.classList.toggle("hidden", !isOwner);
  els.gctxAddFriendsBtn.classList.toggle("hidden", !isOwner);
  els.gctxDeleteBtn.classList.toggle("hidden", !isOwner);
  els.gctxLeaveBtn.classList.toggle("hidden", isOwner);

  els.groupContextMenu.classList.remove("hidden");
  const mw = 196, mh = 150;
  const left = Math.min(Math.max(8, x), window.innerWidth - mw - 8);
  const top = Math.min(Math.max(8, y), window.innerHeight - mh - 8);
  els.groupContextMenu.style.left = `${left}px`;
  els.groupContextMenu.style.top = `${top}px`;
}

els.groupContextMenu?.querySelectorAll(".ctx-item").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const grp = state.ctxGroup;
    const action = btn.dataset.gctx;
    hideGroupContextMenu();
    if (!grp) return;
    if (action === "edit") {
      els.editGroupTitle.textContent = L("Edit Group", "تعديل المجموعة");
      els.editGroupName.value = grp.name || "";
      els.editGroupIcon.value = grp.icon || "";
      els.editGroupForm.dataset.groupId = grp.id;
      els.editGroupDialog.showModal();
    } else if (action === "add_friends") {
      if (state.mode !== "group" || state.activeGroupId !== grp.id) enterGroup(grp.id);
      openGroupAddFriendsDialog();
    } else if (action === "leave") {
      await leaveGroup(grp);
    } else if (action === "delete") {
      await deleteGroup(grp);
    }
  });
});

els.editGroupForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const gid = e.currentTarget.dataset.groupId;
  const name = els.editGroupName.value.trim();
  const icon = (els.editGroupIcon.value.trim() || name.charAt(0).toUpperCase()).slice(0, 2).toUpperCase();
  if (!gid || !name) return;
  if (!db || !fbFns || !auth?.currentUser) return;
  try {
    await fbFns.updateDoc(fbFns.doc(db, "groups", gid), { name, icon });
    const g = state.groups.find((x) => x.id === gid);
    if (g) { g.name = name; g.icon = icon; }
    renderAll();
    els.editGroupDialog.close();
  } catch (err) {
    console.error("Edit group failed:", err);
    showToast(
      L("Could not edit group", "تعذر تعديل المجموعة"),
      err?.code === "permission-denied"
        ? L("Publish the updated firestore.rules.", "انشر ملف firestore.rules المحدّث.")
        : (err?.message || String(err))
    );
  }
});

/* Context menu handlers */
document.addEventListener("click", (e) => {
  if (!els.userContextMenu.contains(e.target)) hideContextMenu();
  if (els.groupContextMenu && !els.groupContextMenu.contains(e.target)) hideGroupContextMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { hideContextMenu(); hideGroupContextMenu(); }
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


/* ---------- v13: Notification Sound & Desktop Notifications ---------- */
const NOTIF_SOUND_KEY = "ruzcord_notif_sound";
const NOTIF_VOL_KEY = "ruzcord_notif_volume";
const DESKTOP_NOTIF_KEY = "ruzcord_desktop_notif";
let audioCtxNotif = null;

function isNotifSoundEnabled() {
  return localStorage.getItem(NOTIF_SOUND_KEY) !== "0";
}
function getNotifVolume() {
  const v = Number(localStorage.getItem(NOTIF_VOL_KEY));
  if (!Number.isFinite(v) || v <= 0) return 1.0;
  return Math.min(1, Math.max(0.1, v / 100));
}
function isDesktopNotifEnabled() {
  return localStorage.getItem(DESKTOP_NOTIF_KEY) === "1";
}

function playNotificationSound(isMention = false) {
  if (!isNotifSoundEnabled()) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxNotif) audioCtxNotif = new AudioCtx();
    if (audioCtxNotif.state === "suspended") audioCtxNotif.resume().catch(() => {});
    const now = audioCtxNotif.currentTime;
    const vol = getNotifVolume();
    const playTone = (freq, start, dur, gainVal, type = "triangle") => {
      const osc = audioCtxNotif.createOscillator();
      const gain = audioCtxNotif.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(gainVal * vol, now + start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      osc.connect(gain);
      gain.connect(audioCtxNotif.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.03);
    };
    if (isMention) {
      playTone(698.46, 0, 0.16, 0.52, "triangle");
      playTone(1046.5, 0.11, 0.22, 0.56, "triangle");
      playTone(1046.5, 0.11, 0.22, 0.24, "sine");
    } else {
      playTone(587.33, 0, 0.14, 0.45, "triangle");
      playTone(880.0, 0.09, 0.20, 0.48, "triangle");
    }
  } catch {}
}

function sendDesktopNotification(title, body) {
  if (!isDesktopNotifEnabled()) return;
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  try {
    const n = new Notification(title, {
      body: String(body || "").slice(0, 120),
      icon: "icons/icon-192.png",
      tag: "ruzcord-msg",
    });
    n.onclick = () => { window.focus(); n.close(); };
  } catch {}
}

/* ---------- v13: Theme Customization ---------- */
const THEME_KEY = "ruzcord_theme";
const THEME_PRESETS = {
  default: { rail: "#0c0e13", sidebar: "#11141b", main: "#151923", panel: "#1b202c", card: "#1d2331", accent: "#6675ff" },
  oled:    { rail: "#000000", sidebar: "#050608", main: "#090a0d", panel: "#101218", card: "#14171f", accent: "#6675ff" },
  ash:     { rail: "#1e1f22", sidebar: "#2b2d31", main: "#313338", panel: "#232428", card: "#232428", accent: "#5865f2" },
  warm:    { rail: "#12100f", sidebar: "#181513", main: "#1f1b18", panel: "#27221e", card: "#2d2621", accent: "#e07a5f" },
};

function hexToRgbTuple(hex) {
  const clean = String(hex || "#6675ff").replace("#", "");
  if (clean.length !== 6) return "102, 117, 255";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function loadThemeSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(THEME_KEY) || "null");
    if (raw && typeof raw === "object") return raw;
  } catch {}
  return { preset: "default", accent: "#6675ff", fontSize: "14.5" };
}

function applyThemeSettings(cfg) {
  const p = THEME_PRESETS[cfg.preset] || THEME_PRESETS.default;
  const root = document.documentElement.style;
  const accent = cfg.accent || p.accent;
  root.setProperty("--bg-rail", p.rail);
  root.setProperty("--bg-sidebar", p.sidebar);
  root.setProperty("--bg-main", p.main);
  root.setProperty("--bg-panel", p.panel);
  root.setProperty("--bg-card", p.card);
  root.setProperty("--accent", accent);
  root.setProperty("--accent-hover", shadeHex(accent, 14));
  root.setProperty("--accent-soft", `rgba(${hexToRgbTuple(accent)}, 0.18)`);
  root.setProperty("--chat-font-size", `${cfg.fontSize || "14.5"}px`);

  if (els.themeAccentInput) els.themeAccentInput.value = accent;
  if (els.themeAccentHex) els.themeAccentHex.textContent = accent;
  if (els.themeFontSizeSelect) els.themeFontSizeSelect.value = String(cfg.fontSize || "14.5");
  document.querySelectorAll(".theme-preset-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.theme === (cfg.preset || "default"));
  });
}

function saveThemeSettings(cfg) {
  localStorage.setItem(THEME_KEY, JSON.stringify(cfg));
  applyThemeSettings(cfg);
}

applyThemeSettings(loadThemeSettings());

els.themePresets?.addEventListener("click", (e) => {
  const btn = e.target.closest(".theme-preset-btn");
  if (!btn) return;
  const preset = btn.dataset.theme;
  const cur = loadThemeSettings();
  saveThemeSettings({ ...cur, preset, accent: THEME_PRESETS[preset]?.accent || cur.accent });
});
els.themeAccentInput?.addEventListener("input", () => {
  const cur = loadThemeSettings();
  saveThemeSettings({ ...cur, accent: els.themeAccentInput.value });
});
els.themeFontSizeSelect?.addEventListener("change", () => {
  const cur = loadThemeSettings();
  saveThemeSettings({ ...cur, fontSize: els.themeFontSizeSelect.value });
});
els.themeResetBtn?.addEventListener("click", () => {
  saveThemeSettings({ preset: "default", accent: "#6675ff", fontSize: "14.5" });
});

/* ---------- v13: Notification toggles ---------- */
if (els.notifSoundToggle) {
  els.notifSoundToggle.checked = isNotifSoundEnabled();
  els.notifSoundToggle.addEventListener("change", () => {
    localStorage.setItem(NOTIF_SOUND_KEY, els.notifSoundToggle.checked ? "1" : "0");
    if (els.notifSoundToggle.checked) playNotificationSound(false);
  });
}
const notifVolSlider = document.getElementById("notifVolumeSlider");
const notifVolLabel = document.getElementById("notifVolumeLabel");
const notifTestBtn = document.getElementById("notifTestBtn");
if (notifVolSlider && notifVolLabel) {
  const savedVol = Math.round(getNotifVolume() * 100);
  notifVolSlider.value = String(savedVol);
  notifVolLabel.textContent = `${savedVol}%`;
  notifVolSlider.addEventListener("input", () => {
    notifVolLabel.textContent = `${notifVolSlider.value}%`;
    localStorage.setItem(NOTIF_VOL_KEY, notifVolSlider.value);
  });
}
notifTestBtn?.addEventListener("click", () => playNotificationSound(true));
if (els.desktopNotifToggle) {
  els.desktopNotifToggle.checked = isDesktopNotifEnabled();
  els.desktopNotifToggle.addEventListener("change", async () => {
    if (els.desktopNotifToggle.checked && "Notification" in window && Notification.permission === "default") {
      try {
        const perm = await Notification.requestPermission();
        if (perm !== "granted") {
          els.desktopNotifToggle.checked = false;
          localStorage.setItem(DESKTOP_NOTIF_KEY, "0");
          showToast("تم رفض الإشعارات", "فعّل صلاحية الإشعارات من إعدادات المتصفح.");
          return;
        }
      } catch {}
    }
    localStorage.setItem(DESKTOP_NOTIF_KEY, els.desktopNotifToggle.checked ? "1" : "0");
  });
}

/* ---------- v13: GIF Picker ---------- */
function closeGifPicker() {
  els.gifPicker?.classList.add("hidden");
}
function toggleGifPicker() {
  if (!els.gifPicker) return;
  closeEmojiPicker();
  els.gifPicker.classList.toggle("hidden");
}
els.gifBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleGifPicker();
});
els.gifCloseBtn?.addEventListener("click", closeGifPicker);
document.addEventListener("click", (e) => {
  if (!els.gifPicker || els.gifPicker.classList.contains("hidden")) return;
  if (els.gifPicker.contains(e.target) || els.gifBtn?.contains(e.target)) return;
  closeGifPicker();
});
document.querySelectorAll(".gif-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".gif-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const target = tab.dataset.gtab;
    document.getElementById("gifPanelUrl")?.classList.toggle("active", target === "url");
    document.getElementById("gifPanelUpload")?.classList.toggle("active", target === "upload");
    document.getElementById("gifPanelSearch")?.classList.toggle("active", target === "search");
  });
});

function sendGifUrl(rawUrl) {
  const url = String(rawUrl || "").trim();
  if (!/^https?:\/\//i.test(url)) {
    showToast("رابط غير صالح", "الصق رابط GIF يبدأ بـ https://");
    return;
  }
  if (!state.activeChannelId) return;
  els.messageInput.value = url;
  closeGifPicker();
  if (els.gifUrlInput) els.gifUrlInput.value = "";
  if (els.gifUrlPreview) { els.gifUrlPreview.innerHTML = ""; els.gifUrlPreview.classList.add("hidden"); }
  els.messageForm.requestSubmit();
}

els.gifUrlInput?.addEventListener("input", () => {
  const url = els.gifUrlInput.value.trim();
  if (!els.gifUrlPreview) return;
  if (/^https?:\/\//i.test(url)) {
    els.gifUrlPreview.innerHTML = "";
    const img = document.createElement("img");
    img.src = url;
    img.alt = "GIF preview";
    els.gifUrlPreview.appendChild(img);
    els.gifUrlPreview.classList.remove("hidden");
  } else {
    els.gifUrlPreview.innerHTML = "";
    els.gifUrlPreview.classList.add("hidden");
  }
});
els.gifSendUrlBtn?.addEventListener("click", () => sendGifUrl(els.gifUrlInput?.value));

els.gifPickFileBtn?.addEventListener("click", () => els.gifFileInput?.click());
els.gifFileInput?.addEventListener("change", () => {
  const file = els.gifFileInput.files?.[0];
  els.gifFileInput.value = "";
  if (!file) return;
  state.pendingFiles.push({
    file,
    isImage: true,
    isVideo: false,
    previewUrl: URL.createObjectURL(file),
    uploading: false,
  });
  renderPendingAttachments();
  closeGifPicker();
  els.messageForm.requestSubmit();
});

els.gifSearchForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const q = els.gifSearchInput?.value.trim();
  if (!q || !els.gifSearchGrid || !els.gifSearchStatus) return;
  els.gifSearchGrid.innerHTML = "";
  const klipyKey = window.RUZCORD_KLIPY_KEY || "";
  const giphyKey = window.RUZCORD_GIPHY_KEY || "";
  const tenorKey = window.RUZCORD_TENOR_KEY || "";
  if (!klipyKey && !giphyKey && !tenorKey) {
    els.gifSearchStatus.textContent = "لتفعيل البحث المباشر، أضف مفتاح KLIPY أو GIPHY المجاني داخل config.js — أو استخدم تبويب رابط GIF أو رفع من الجهاز.";
    return;
  }
  els.gifSearchStatus.textContent = "جارٍ البحث...";
  try {
    let urls = [];
    if (klipyKey) {
      const r = await fetch(`https://api.klipy.com/v2/search?key=${encodeURIComponent(klipyKey)}&q=${encodeURIComponent(q)}&limit=12&media_filter=gif,tinygif`);
      const data = await r.json();
      urls = (data.results || []).map((it) => ({
        preview: it.media_formats?.tinygif?.url || it.media_formats?.gif?.url,
        full: it.media_formats?.gif?.url || it.media_formats?.tinygif?.url,
      })).filter((x) => x.full);
    } else if (tenorKey) {
      const r = await fetch(`https://tenor.googleapis.com/v2/search?q=${encodeURIComponent(q)}&key=${encodeURIComponent(tenorKey)}&limit=12&media_filter=gif,tinygif`);
      const data = await r.json();
      urls = (data.results || []).map((it) => ({
        preview: it.media_formats?.tinygif?.url || it.media_formats?.gif?.url,
        full: it.media_formats?.gif?.url || it.media_formats?.tinygif?.url,
      })).filter((x) => x.full);
    } else if (giphyKey) {
      const r = await fetch(`https://api.giphy.com/v1/gifs/search?api_key=${encodeURIComponent(giphyKey)}&q=${encodeURIComponent(q)}&limit=12&rating=pg-13`);
      const data = await r.json();
      urls = (data.data || []).map((it) => ({
        preview: it.images?.fixed_width_small?.url || it.images?.downsized?.url,
        full: it.images?.downsized?.url || it.images?.original?.url,
      })).filter((x) => x.full);
    }
    els.gifSearchStatus.textContent = urls.length ? "" : "لا توجد نتائج.";
    urls.forEach(({ preview, full }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gif-result-item";
      const img = document.createElement("img");
      img.src = preview;
      img.loading = "lazy";
      btn.appendChild(img);
      btn.addEventListener("click", () => sendGifUrl(full));
      els.gifSearchGrid.appendChild(btn);
    });
  } catch (err) {
    els.gifSearchStatus.textContent = "تعذر البحث: " + (err?.message || err);
  }
});

/* Boot */
applyLanguage();
renderAll();
if (!isFirebaseConfigured) {
  console.warn("Firebase config missing: running in local preview mode. Add config.js to enable accounts, friend requests, messages and voice.");
  els.authScreen.classList.remove("hidden");
  els.authFeedback.textContent = state.lang === "ar"
    ? "إعدادات Firebase (config.js) غير موجودة، لذا التطبيق في الوضع المحلي فقط ولن تعمل الطلبات أو الصوت."
    : "Firebase config (config.js) is missing, so the app is in local preview mode — friend requests, messages and voice will not sync.";
}
initFirebaseIfConfigured();
if ("serviceWorker" in navigator) {
  let ruzcordReloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (ruzcordReloaded) return;
    ruzcordReloaded = true;
    window.location.reload();
  });
  navigator.serviceWorker.register("sw.js?v=14").then((reg) => reg.update()).catch(() => {});
}

function positionProfileCard(isSelf) {
  const d = els.profileCardDialog;
  d.removeAttribute("style");
  d.classList.remove("at-self");
  const r = els.selfAvatar.getBoundingClientRect();
  if (!isSelf || !r.width) return;
  const width = Math.min(300, window.innerWidth - 16);
  const rtl = document.documentElement.dir === "rtl";
  const left = rtl ? r.right + 16 - width : r.left - 16;
  const bottom = window.innerHeight - r.top + 20;
  d.classList.add("at-self");
  Object.assign(d.style, {
    position: "fixed", inset: "auto", margin: "0", padding: "0",
    width: width + "px",
    left: Math.max(8, Math.min(left, window.innerWidth - width - 8)) + "px",
    bottom: bottom + "px",
    maxHeight: (window.innerHeight - bottom - 8) + "px",
    overflowY: "auto",
  });
}
