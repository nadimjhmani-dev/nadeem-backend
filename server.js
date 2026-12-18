import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import crypto from "crypto";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString("hex");

// تخزين مؤقت في الذاكرة (استبدله بقاعدة بيانات دائمة في الإنتاج)
const usersByEmail = new Map();
const usersById = new Map();
const posts = [];
const reports = [];
const snapshots = new Map();

const b64Encode = (s) => Buffer.from(s).toString("base64url");
const b64Decode = (s) => Buffer.from(s, "base64url").toString("utf8");

function signToken(payload) {
  const header = b64Encode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = b64Encode(
    JSON.stringify({ ...payload, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })
  );
  const sig = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(`${header}.${body}`)
    .digest("base64url");
  return `${header}.${body}.${sig}`;
}

function verifyToken(token) {
  try {
    const parts = String(token || "").split(".");
    if (parts.length !== 3) return null;
    const [header, body, sig] = parts;
    const expected = crypto
      .createHmac("sha256", JWT_SECRET)
      .update(`${header}.${body}`)
      .digest("base64url");
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    const payload = JSON.parse(b64Decode(body));
    if (!payload?.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPassword(password, stored) {
  const [salt, key] = String(stored || "").split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(String(password), salt, 64);
  const keyBuf = Buffer.from(key, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function authMiddleware(req, res, next) {
  const header = String(req.headers.authorization || "");
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  const payload = verifyToken(token);
  if (!payload) return res.status(401).json({ error: "غير مصرح لك بالدخول." });
  const user = usersById.get(payload.sub);
  if (!user) return res.status(401).json({ error: "المستخدم غير موجود." });
  req.user = user;
  next();
}

const app = express();
app.disable("x-powered-by");
app.use(cors({ origin: true, credentials: true }));
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(express.json({ limit: "8mb" }));

app.use(
  "/api/",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "تم تجاوز الحد المسموح من الطلبات، حاول لاحقاً." },
  })
);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "محاولات كثيرة، تم إيقاف المصادقة مؤقتاً لمدة 15 دقيقة." },
});

app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.post("/api/auth/register", (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");
  const name = String(req.body?.name || "").trim();
  const handle = String(req.body?.handle || "").trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "صيغة البريد الإلكتروني غير صحيحة." });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "كلمة المرور يجب أن تكون 6 أحرف على الأقل." });
  }
  if (!name) return res.status(400).json({ error: "الاسم مطلوب." });
  if (usersByEmail.has(email)) {
    return res.status(409).json({ error: "هذا البريد الإلكتروني مسجل بالفعل." });
  }

  const user = {
    id: "u_" + crypto.randomUUID(),
    email,
    name,
    handle: handle.startsWith("@") ? handle : `@${handle || email.split("@")[0]}`,
    passwordHash: hashPassword(password),
    profile: {},
    createdAt: new Date().toISOString(),
  };

  usersByEmail.set(email, user);
  usersById.set(user.id, user);

  const token = signToken({ sub: user.id });
  return res.status(201).json({
    token,
    user: { id: user.id, email: user.email, name: user.name, handle: user.handle, profile: user.profile },
  });
});

app.post("/api/auth/login", (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");
  const user = usersByEmail.get(email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: "بيانات الدخول غير صحيحة." });
  }
  const token = signToken({ sub: user.id });
  return res.json({
    token,
    user: { id: user.id, email: user.email, name: user.name, handle: user.handle, profile: user.profile },
  });
});

app.get("/api/auth/me", authMiddleware, (req, res) => {
  const u = req.user;
  res.json({ user: { id: u.id, email: u.email, name: u.name, handle: u.handle, profile: u.profile } });
});

app.put("/api/auth/profile", authMiddleware, (req, res) => {
  const u = req.user;
  if (req.body?.name) u.name = String(req.body.name).trim();
  if (req.body?.handle) u.handle = String(req.body.handle).trim();
  if (req.body?.profile && typeof req.body.profile === "object") {
    u.profile = { ...u.profile, ...req.body.profile };
  }
  res.json({ user: { id: u.id, email: u.email, name: u.name, handle: u.handle, profile: u.profile } });
});

app.get("/api/posts", (req, res) => res.json({ posts }));

app.post("/api/posts", authMiddleware, (req, res) => {
  const post = {
    ...req.body,
    id: req.body?.id || "p_" + crypto.randomUUID(),
    authorId: req.user.id,
    createdAt: new Date().toISOString(),
  };
  posts.unshift(post);
  res.status(201).json({ post });
});

app.post("/api/reports", authMiddleware, (req, res) => {
  const report = {
    id: "r_" + crypto.randomUUID(),
    reporterId: req.user.id,
    postId: req.body?.postId || "",
    reason: String(req.body?.reason || ""),
    createdAt: new Date().toISOString(),
  };
  reports.push(report);
  res.status(201).json({ ok: true, report });
});

app.post("/api/sync/push", authMiddleware, (req, res) => {
  snapshots.set(req.user.id, { snapshot: req.body || {}, updatedAt: new Date().toISOString() });
  res.json({ ok: true });
});

app.get("/api/sync/pull", authMiddleware, (req, res) => {
  const record = snapshots.get(req.user.id) || null;
  res.json({ snapshot: record ? record.snapshot : null });
});

// خدمة الواجهة الأمامية الثابتة إن وُجدت في نفس المستودع
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`Nadeem server listening on port ${PORT}`);
});
