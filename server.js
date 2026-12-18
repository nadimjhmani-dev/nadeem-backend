"use strict";

const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jwt = require("jsonwebtoken");

const app = express();

const PORT = Number(process.env.PORT || 10000);
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString("hex");
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, "nadeem-data.json");
const ADMIN_EMAILS = String(process.env.ADMIN_EMAILS || "nadeem@example.com")
  .split(",")
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

const ALLOWED_ORIGINS = String(process.env.CORS_ORIGIN || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, cb) {
      if (!origin || !ALLOWED_ORIGINS.length || ALLOWED_ORIGINS.includes(origin)) {
        return cb(null, true);
      }
      const err = new Error("CORS not allowed");
      err.statusCode = 403;
      return cb(err);
    },
    credentials: true
  })
);
app.use(express.json({ limit: "8mb" }));

function loadDb() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return { users: [], posts: [], reports: [], snapshots: {} };
    }
    const raw = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    return {
      users: Array.isArray(raw.users) ? raw.users : [],
      posts: Array.isArray(raw.posts) ? raw.posts : [],
      reports: Array.isArray(raw.reports) ? raw.reports : [],
      snapshots: raw.snapshots && typeof raw.snapshots === "object" ? raw.snapshots : {}
    };
  } catch (_) {
    return { users: [], posts: [], reports: [], snapshots: {} };
  }
}

function saveDb(db) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  const tmp = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmp, DATA_FILE);
}

let db = loadDb();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  const parts = String(storedHash || "").split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derived = crypto.scryptSync(String(password), salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "30d" }
  );
}

function sanitizeUser(user) {
  return {
    id: user.id,
    role: user.role,
    name: user.name,
    handle: user.handle,
    email: user.email,
    phone: user.phone || "",
    profile: user.profile || {}
  };
}

function normalizeHandle(raw, fallback) {
  const cleaned = String(raw || "").trim().replace(/^@+/, "");
  return `@${cleaned || fallback}`;
}

function requireAuth(req, res, next) {
  const header = String(req.headers.authorization || "");
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) {
    return res.status(401).json({ error: "Unauthorized: missing Bearer token" });
  }
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = db.users.find((u) => u.id === payload.sub);
    if (!user) {
      return res.status(401).json({ error: "Unauthorized: user not found" });
    }
    req.authUser = user;
    return next();
  } catch (_) {
    return res.status(401).json({ error: "Unauthorized: invalid or expired token" });
  }
}

function requireAdmin(req, res, next) {
  if (!req.authUser || req.authUser.role !== "admin") {
    return res.status(403).json({ error: "Forbidden: admin access only" });
  }
  return next();
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.post("/api/auth/register", (req, res) => {
  const name = String(req.body?.name || "").trim();
  const handle = String(req.body?.handle || "").trim();
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");

  if (!name || !email || password.length < 6) {
    return res.status(400).json({ error: "Name, valid email, and password (6+) are required" });
  }
  if (db.users.some((u) => u.email === email)) {
    return res.status(409).json({ error: "Email already registered" });
  }

  const role = ADMIN_EMAILS.includes(email) ? "admin" : "user";
  const user = {
    id: `u_${crypto.randomBytes(6).toString("hex")}`,
    role,
    name,
    handle: normalizeHandle(handle, email.split("@")[0]),
    email,
    phone: String(req.body?.phone || "").trim(),
    passwordHash: hashPassword(password),
    profile: {}
  };

  db.users.push(user);
  saveDb(db);

  const token = signToken(user);
  return res.status(201).json({ token, user: sanitizeUser(user) });
});

app.post("/api/auth/login", (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const phone = String(req.body?.phone || "").trim();
  const password = String(req.body?.password || "");

  const user = db.users.find((u) => (email && u.email === email) || (phone && u.phone === phone));
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  if (ADMIN_EMAILS.includes(user.email) && user.role !== "admin") {
    user.role = "admin";
    saveDb(db);
  }

  const token = signToken(user);
  return res.json({ token, user: sanitizeUser(user) });
});

app.get("/api/auth/me", requireAuth, (req, res) => {
  return res.json({ user: sanitizeUser(req.authUser) });
});

app.put("/api/auth/profile", requireAuth, (req, res) => {
  if (req.body?.name) req.authUser.name = String(req.body.name).trim();
  if (req.body?.handle) {
    const fallback = req.authUser.email ? req.authUser.email.split("@")[0] : req.authUser.id;
    req.authUser.handle = normalizeHandle(req.body.handle, fallback);
  }
  if (req.body?.profile && typeof req.body.profile === "object") {
    const safeProfile = Object.assign({}, req.authUser.profile || {});
    const allowedKeys = [
      "avatarUrl", "coverUrl", "bioAr", "bioEn", "cityAr", "cityEn",
      "workAr", "workEn", "educationAr", "educationEn", "website"
    ];
    for (const k of allowedKeys) {
      if (k in req.body.profile) safeProfile[k] = req.body.profile[k];
    }
    req.authUser.profile = safeProfile;
  }
  saveDb(db);
  return res.json({ user: sanitizeUser(req.authUser) });
});

app.get("/api/posts", (req, res) => {
  return res.json({ posts: db.posts });
});

app.post("/api/posts", requireAuth, (req, res) => {
  const incoming = req.body || {};
  const post = {
    id: String(incoming.id || `p_${Date.now()}`),
    authorId: req.authUser.id,
    category: String(incoming.category || "general"),
    audience: String(incoming.audience || "public"),
    feeling: String(incoming.feeling || ""),
    textAr: String(incoming.textAr || incoming.text || ""),
    textEn: String(incoming.textEn || incoming.text || ""),
    mediaType: incoming.mediaType === "video" || incoming.mediaType === "image" ? incoming.mediaType : "none",
    mediaUrl: String(incoming.mediaUrl || ""),
    likes: 0,
    liked: false,
    userReaction: null,
    reactions: { like: 0, love: 0, haha: 0, wow: 0 },
    trending: false,
    time: String(incoming.time || "الآن"),
    createdAt: Number(incoming.createdAt) || Date.now(),
    pendingSync: false,
    comments: []
  };
  db.posts.unshift(post);
  db.posts = db.posts.slice(0, 500);
  saveDb(db);
  return res.status(201).json({ post });
});

app.post("/api/reports", requireAuth, (req, res) => {
  const targetType = req.body?.targetType === "profile" ? "profile" : "post";
  const targetId = String(req.body?.targetId || "").trim();
  if (!targetId) {
    return res.status(400).json({ error: "targetId is required" });
  }

  const report = {
    id: `rep_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`,
    targetType,
    targetId,
    targetLabel: String(req.body?.targetLabel || targetId).slice(0, 120),
    reason: String(req.body?.reason || "other").slice(0, 60),
    details: String(req.body?.details || "").slice(0, 1000),
    reporterId: req.authUser.id,
    reporterName: req.authUser.name,
    status: "open",
    createdAt: new Date().toISOString()
  };

  db.reports.unshift(report);
  saveDb(db);
  return res.status(201).json({ ok: true, reportId: report.id });
});

app.get("/api/reports", requireAuth, requireAdmin, (req, res) => {
  return res.json({ reports: db.reports });
});

app.patch("/api/reports/:id", requireAuth, requireAdmin, (req, res) => {
  const status = String(req.body?.status || "");
  if (!["open", "resolved", "dismissed"].includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  const rep = db.reports.find((r) => r.id === req.params.id);
  if (!rep) {
    return res.status(404).json({ error: "Report not found" });
  }
  rep.status = status;
  saveDb(db);
  return res.json({ ok: true, report: rep });
});

app.post("/api/sync/push", requireAuth, (req, res) => {
  const key = req.authUser.id;
  db.snapshots[key] = {
    updatedAt: new Date().toISOString(),
    posts: Array.isArray(req.body?.posts) ? req.body.posts.slice(0, 200) : [],
    groups: Array.isArray(req.body?.groups) ? req.body.groups.slice(0, 100) : []
  };
  saveDb(db);
  return res.json({ ok: true });
});

app.get("/api/sync/pull", requireAuth, (req, res) => {
  const snap = db.snapshots[req.authUser.id] || null;
  return res.json({ snapshot: snap });
});

// خدمة الملفات الثابتة وindex.html لتفادي Cannot GET /
app.use(express.static(__dirname, { index: false }));
app.get("/", (req, res) => {
  const indexPath = path.join(__dirname, "index.html");
  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }
  return res.status(404).json({ error: "index.html not found" });
});

// معالج أخطاء موحد (يشمل رفض CORS)
app.use((err, req, res, next) => {
  const status = Number(err?.statusCode || err?.status || 500);
  return res.status(status).json({
    error: err?.message || "Internal server error"
  });
});

app.listen(PORT, () => {
  console.log(`Nadeem backend listening on port ${PORT}`);
});
