const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.static(__dirname, { index: false }));

// بيانات تجريبية في الذاكرة (للتجربة والتطوير)
const DEMO_USER_ID = "11111111-1111-4111-8111-111111111111";
const PEER_USER_ID = "22222222-2222-4222-8222-222222222222";

const db = {
  users: [
    {
      id: DEMO_USER_ID,
      name: "نديم",
      username: "@nadeem",
      email: "nadeem@nadeem.app",
      password: "password123",
      bio: "حساب تجريبي لتطبيق نديم"
    },
    {
      id: PEER_USER_ID,
      name: "صديق نديم",
      username: "@friend",
      email: "friend@nadeem.app",
      password: "password123",
      bio: "حساب تجريبي ثاني"
    }
  ],
  posts: [
    {
      id: crypto.randomUUID(),
      authorId: DEMO_USER_ID,
      authorName: "نديم",
      category: "tech",
      audience: "public",
      feeling: "متحمس 🚀",
      text: "أهلاً بكم في خادم نديم التجريبي",
      createdAt: new Date().toISOString(),
      updatedAt: null,
      reactions: {},
      comments: []
    }
  ],
  messages: [],
  groups: [],
  reports: [],
  syncSnapshots: {},
  notifications: [
    {
      id: crypto.randomUUID(),
      text: "مرحباً بك في شبكة نديم",
      read: false,
      createdAt: new Date().toISOString()
    }
  ],
  blockedUsers: []
};

function createToken(userId) {
  const payload = Buffer.from(JSON.stringify({ userId, iat: Date.now() })).toString("base64url");
  return `demo.${payload}.sig`;
}

function getAuthUser(req) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const parsed = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    return db.users.find((u) => u.id === parsed.userId) || null;
  } catch {
    return null;
  }
}

function requireAuth(req, res, next) {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ ok: false, error: "UNAUTHORIZED", message: "يرجى تسجيل الدخول أولاً" });
  }
  req.user = user;
  next();
}

function purgeExpiredMessages() {
  const now = Date.now();
  db.messages = db.messages.filter((m) => !m.expiresAt || new Date(m.expiresAt).getTime() > now);
}

// الصفحة الرئيسية (واجهة نديم)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// فحص صحة الخادم
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "nadeem-api",
    time: new Date().toISOString()
  });
});

// مزامنة البيانات (Push / Pull)
app.post("/api/sync/push", (req, res) => {
  const payload = req.body || {};
  const userId = String(payload.userId || "u_me");
  const snapshot = {
    userId,
    updatedAt: payload.updatedAt || new Date().toISOString(),
    posts: Array.isArray(payload.posts) ? payload.posts : [],
    groups: Array.isArray(payload.groups) ? payload.groups : [],
    profile: payload.profile || null
  };
  db.syncSnapshots[userId] = snapshot;
  res.json({ ok: true, snapshot });
});

app.get("/api/sync/pull", (req, res) => {
  const userId = String(req.query.userId || "u_me");
  const snapshot = db.syncSnapshots[userId] || null;
  res.json({ ok: true, snapshot });
});

// البلاغات
app.post("/api/reports", (req, res) => {
  const { postId = "", reason = "user_report", reporterId = "u_me" } = req.body || {};
  const report = {
    id: crypto.randomUUID(),
    postId,
    reason,
    reporterId,
    createdAt: new Date().toISOString()
  };
  db.reports.unshift(report);
  res.status(201).json({ ok: true, data: { report } });
});

// المصادقة
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  const user = db.users.find(
    (u) => u.email.toLowerCase() === String(email || "").toLowerCase() && u.password === password
  );
  if (!user) {
    return res.status(401).json({ ok: false, error: "INVALID_CREDENTIALS", message: "بيانات الدخول غير صحيحة" });
  }
  const token = createToken(user.id);
  const { password: _, ...safeUser } = user;
  res.json({ ok: true, data: { token, user: safeUser } });
});

app.get("/api/auth/me", requireAuth, (req, res) => {
  const { password: _, ...safeUser } = req.user;
  res.json({ ok: true, data: { user: safeUser } });
});

// المنشورات
app.get("/api/posts", (req, res) => {
  const category = (req.query.category || "all").toString();
  const posts =
    category === "all" ? db.posts : db.posts.filter((p) => p.category === category);
  res.json({ ok: true, data: { posts } });
});

app.post("/api/posts", requireAuth, (req, res) => {
  const { category = "general", audience = "public", feeling = "", text = "" } = req.body || {};
  if (!String(text).trim()) {
    return res.status(400).json({ ok: false, error: "EMPTY_TEXT", message: "نص المنشور مطلوب" });
  }
  const post = {
    id: crypto.randomUUID(),
    authorId: req.user.id,
    authorName: req.user.name,
    category,
    audience,
    feeling,
    text: String(text).trim(),
    createdAt: new Date().toISOString(),
    updatedAt: null,
    reactions: {},
    comments: []
  };
  db.posts.unshift(post);
  res.status(201).json({ ok: true, data: { post } });
});

app.patch("/api/posts/:id", requireAuth, (req, res) => {
  const post = db.posts.find((p) => p.id === req.params.id);
  if (!post) return res.status(404).json({ ok: false, error: "NOT_FOUND" });
  if (typeof req.body?.text === "string" && req.body.text.trim()) {
    post.text = req.body.text.trim();
    post.updatedAt = new Date().toISOString();
  }
  res.json({ ok: true, data: { post } });
});

app.post("/api/posts/:id/react", requireAuth, (req, res) => {
  const post = db.posts.find((p) => p.id === req.params.id);
  if (!post) return res.status(404).json({ ok: false, error: "NOT_FOUND" });
  const type = req.body?.reaction || "like";
  post.reactions[req.user.id] = type;
  res.json({ ok: true, data: { post } });
});

app.post("/api/posts/:id/comment", requireAuth, (req, res) => {
  const post = db.posts.find((p) => p.id === req.params.id);
  if (!post) return res.status(404).json({ ok: false, error: "NOT_FOUND" });
  const text = String(req.body?.text || "").trim();
  if (!text) return res.status(400).json({ ok: false, error: "EMPTY_COMMENT" });
  const comment = {
    id: crypto.randomUUID(),
    authorId: req.user.id,
    authorName: req.user.name,
    text,
    createdAt: new Date().toISOString()
  };
  post.comments.push(comment);
  res.status(201).json({ ok: true, data: { comment, post } });
});

app.delete("/api/posts/:id", requireAuth, (req, res) => {
  const idx = db.posts.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ ok: false, error: "NOT_FOUND" });
  db.posts.splice(idx, 1);
  res.json({ ok: true, data: { deleted: true } });
});

// الرسائل ذاتية الاختفاء
app.get("/api/messages/:peerId", requireAuth, (req, res) => {
  purgeExpiredMessages();
  const { peerId } = req.params;
  const msgs = db.messages.filter(
    (m) =>
      (m.senderId === req.user.id && m.receiverId === peerId) ||
      (m.senderId === peerId && m.receiverId === req.user.id)
  );
  res.json({ ok: true, data: { messages: msgs } });
});

app.post("/api/messages/:peerId", requireAuth, (req, res) => {
  purgeExpiredMessages();
  const { peerId } = req.params;
  const { type = "text", text = "", expiresInSeconds = null } = req.body || {};
  const expiresAt =
    typeof expiresInSeconds === "number" && expiresInSeconds > 0
      ? new Date(Date.now() + expiresInSeconds * 1000).toISOString()
      : null;

  const message = {
    id: crypto.randomUUID(),
    senderId: req.user.id,
    receiverId: peerId,
    type,
    text: String(text),
    expiresAt,
    createdAt: new Date().toISOString()
  };
  db.messages.push(message);
  res.status(201).json({ ok: true, data: { message } });
});

// المجموعات والإشعارات والحظر
app.post("/api/social/groups", requireAuth, (req, res) => {
  const name = String(req.body?.name || "").trim();
  if (!name) return res.status(400).json({ ok: false, error: "GROUP_NAME_REQUIRED" });
  const group = {
    id: crypto.randomUUID(),
    name,
    ownerId: req.user.id,
    createdAt: new Date().toISOString()
  };
  db.groups.push(group);
  res.status(201).json({ ok: true, data: { group } });
});

app.get("/api/social/notifications", requireAuth, (req, res) => {
  res.json({ ok: true, data: { notifications: db.notifications } });
});

app.post("/api/social/notifications/read", requireAuth, (req, res) => {
  db.notifications.forEach((n) => {
    n.read = true;
  });
  res.json({ ok: true, data: { ok: true } });
});

app.post("/api/social/block/:targetId", requireAuth, (req, res) => {
  const { targetId } = req.params;
  const idx = db.blockedUsers.indexOf(targetId);
  let blocked = false;
  if (idx === -1) {
    db.blockedUsers.push(targetId);
    blocked = true;
  } else {
    db.blockedUsers.splice(idx, 1);
    blocked = false;
  }
  res.json({ ok: true, data: { targetId, blocked } });
});

app.listen(PORT, () => {
  console.log(`Nadeem API server running on port ${PORT}`);
});
