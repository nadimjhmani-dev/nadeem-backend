import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || "change_me_in_render_env";
const DATA_FILE = path.join(process.cwd(), "nadeem-data.json");

app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use(express.json({ limit: "8mb" }));
app.use(express.static(process.cwd()));

function loadStore() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
      return {
        users: Array.isArray(parsed.users) ? parsed.users : [],
        posts: Array.isArray(parsed.posts) ? parsed.posts : [],
        reports: Array.isArray(parsed.reports) ? parsed.reports : [],
        snapshots: parsed.snapshots && typeof parsed.snapshots === "object" ? parsed.snapshots : {}
      };
    }
  } catch (_) {}
  return { users: [], posts: [], reports: [], snapshots: {} };
}

function saveStore(store) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2));
  } catch (_) {}
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    handle: user.handle,
    email: user.email || "",
    phone: user.phone || "",
    profile: user.profile || {}
  };
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!token) {
    return res.status(401).json({ error: "غير مصرح بالدخول" });
  }
  try {
    req.auth = jwt.verify(token, JWT_SECRET);
    next();
  } catch (_) {
    return res.status(401).json({ error: "جلسة الدخول غير صالحة أو منتهية" });
  }
}

app.get("/api/health", (req, res) => {
  res.json({ status: "online", time: new Date().toISOString() });
});

app.post("/api/auth/register", async (req, res) => {
  const { name, handle, email, phone, password } = req.body || {};
  if (!password || String(password).length < 6) {
    return res.status(400).json({ error: "كلمة المرور يجب أن تكون 6 أحرف على الأقل" });
  }
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPhone = String(phone || "").trim();
  if (!cleanEmail && !cleanPhone) {
    return res.status(400).json({ error: "أدخل البريد الإلكتروني أو رقم الهاتف" });
  }

  const store = loadStore();
  const exists = store.users.find(
    (u) => (cleanEmail && u.email === cleanEmail) || (cleanPhone && u.phone === cleanPhone)
  );
  if (exists) {
    return res.status(409).json({ error: "الحساب موجود مسبقاً" });
  }

  const passwordHash = await bcrypt.hash(String(password), 10);
  const cleanHandle = String(handle || "@user").trim();
  const normalizedHandle = cleanHandle.startsWith("@") ? cleanHandle : `@${cleanHandle}`;

  const user = {
    id: "u_" + Date.now(),
    name: String(name || "مستخدم نديم").trim(),
    handle: normalizedHandle,
    email: cleanEmail,
    phone: cleanPhone,
    passwordHash,
    profile: {}
  };
  store.users.push(user);
  saveStore(store);

  const token = jwt.sign({ sub: user.id }, JWT_SECRET, { expiresIn: "7d" });
  res.status(201).json({ token, user: sanitizeUser(user) });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, phone, password } = req.body || {};
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPhone = String(phone || "").trim();
  const store = loadStore();
  const user = store.users.find(
    (u) => (cleanEmail && u.email === cleanEmail) || (cleanPhone && u.phone === cleanPhone)
  );
  if (!user || !(await bcrypt.compare(String(password || ""), user.passwordHash))) {
    return res.status(401).json({ error: "بيانات الدخول غير صحيحة" });
  }
  const token = jwt.sign({ sub: user.id }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, user: sanitizeUser(user) });
});

app.get("/api/auth/me", authMiddleware, (req, res) => {
  const store = loadStore();
  const user = store.users.find((u) => u.id === req.auth.sub);
  if (!user) return res.status(404).json({ error: "المستخدم غير موجود" });
  res.json({ user: sanitizeUser(user) });
});

app.put("/api/auth/profile", authMiddleware, (req, res) => {
  const store = loadStore();
  const user = store.users.find((u) => u.id === req.auth.sub);
  if (!user) return res.status(404).json({ error: "المستخدم غير موجود" });

  const body = req.body || {};
  if (typeof body.name === "string" && body.name.trim()) user.name = body.name.trim();
  if (typeof body.handle === "string" && body.handle.trim()) {
    const h = body.handle.trim();
    user.handle = h.startsWith("@") ? h : `@${h}`;
  }
  user.profile = Object.assign({}, user.profile || {}, body.profile || body);
  saveStore(store);
  res.json({ ok: true, user: sanitizeUser(user) });
});

app.get("/api/posts", (req, res) => {
  const store = loadStore();
  res.json({ posts: store.posts || [] });
});

app.post("/api/posts", authMiddleware, (req, res) => {
  const store = loadStore();
  const body = req.body || {};
  const post = Object.assign({}, body, {
    id: body.id || "p_" + Date.now(),
    authorId: req.auth.sub,
    createdAt: new Date().toISOString()
  });
  store.posts.unshift(post);
  saveStore(store);
  res.status(201).json({ post });
});

app.post("/api/reports", authMiddleware, (req, res) => {
  const store = loadStore();
  store.reports.push(
    Object.assign({}, req.body || {}, {
      id: "r_" + Date.now(),
      reporterId: req.auth.sub,
      createdAt: new Date().toISOString()
    })
  );
  saveStore(store);
  res.status(201).json({ ok: true });
});

app.post("/api/sync/push", authMiddleware, (req, res) => {
  const { posts, groups, profile } = req.body || {};
  const store = loadStore();
  const key = req.auth.sub;
  store.snapshots[key] = {
    posts: Array.isArray(posts) ? posts : [],
    groups: Array.isArray(groups) ? groups : [],
    profile: profile && typeof profile === "object" ? profile : {},
    updatedAt: new Date().toISOString()
  };
  saveStore(store);
  res.json({ ok: true });
});

app.get("/api/sync/pull", authMiddleware, (req, res) => {
  const store = loadStore();
  const key = req.auth.sub;
  res.json({ snapshot: store.snapshots[key] || null });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(process.cwd(), "index.html"));
});

app.listen(PORT, () => {
  console.log("Nadeem backend running on port", PORT);
});
