"use strict";

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jwt = require("jsonwebtoken");
const { Pool } = require("pg");

const app = express();

const PORT = Number(process.env.PORT || 10000);
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString("hex");
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("Missing DATABASE_URL environment variable (Neon connection string).");
  process.exit(1);
}

const ADMIN_EMAILS = String(process.env.ADMIN_EMAILS || "nadeem@example.com")
  .split(",")
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

const ALLOWED_ORIGINS = String(process.env.CORS_ORIGIN || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

app.set("trust proxy", 1);

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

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

app.use(
  "/api/",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.use(express.json({ limit: "8mb" }));

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      role TEXT NOT NULL DEFAULT 'user',
      name TEXT NOT NULL,
      handle TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      password_hash TEXT NOT NULL,
      profile JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS posts (
      id TEXT PRIMARY KEY,
      author_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      data JSONB NOT NULL,
      created_at BIGINT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reports (
      id TEXT PRIMARY KEY,
      target_type TEXT NOT NULL,
      target_id TEXT NOT NULL,
      target_label TEXT NOT NULL,
      reason TEXT NOT NULL,
      details TEXT NOT NULL,
      reporter_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      reporter_name TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'open',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS snapshots (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      snapshot JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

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

function sanitizeUser(row) {
  return {
    id: row.id,
    role: row.role,
    name: row.name,
    handle: row.handle,
    email: row.email,
    phone: row.phone || "",
    profile: row.profile && typeof row.profile === "object" ? row.profile : {}
  };
}

function normalizeHandle(raw, fallback) {
  const cleaned = String(raw || "").trim().replace(/^@+/, "");
  return `@${cleaned || fallback}`;
}

async function requireAuth(req, res, next) {
  try {
    const header = String(req.headers.authorization || "");
    const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
    if (!token) {
      return res.status(401).json({ error: "Unauthorized: missing Bearer token" });
    }
    const payload = jwt.verify(token, JWT_SECRET);
    const { rows } = await pool.query("SELECT * FROM users WHERE id = $1 LIMIT 1", [payload.sub]);
    if (!rows.length) {
      return res.status(401).json({ error: "Unauthorized: user not found" });
    }
    req.authUser = rows[0];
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

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    return res.json({ status: "ok", db: "neon", time: new Date().toISOString() });
  } catch (_) {
    return res.status(500).json({ status: "error", db: "unreachable" });
  }
});

app.post("/api/auth/register", async (req, res, next) => {
  try {
    const name = String(req.body?.name || "").trim();
    const handle = String(req.body?.handle || "").trim();
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");
    const phone = String(req.body?.phone || "").trim();

    if (!name || !email || password.length < 6) {
      return res.status(400).json({ error: "Name, valid email, and password (6+) are required" });
    }

    const existing = await pool.query("SELECT id FROM users WHERE email = $1 LIMIT 1", [email]);
    if (existing.rows.length) {
      return res.status(409).json({ error: "Email already registered" });
    }

    const role = ADMIN_EMAILS.includes(email) ? "admin" : "user";
    const id = `u_${crypto.randomBytes(6).toString("hex")}`;
    const normHandle = normalizeHandle(handle, email.split("@")[0]);
    const passwordHash = hashPassword(password);

    const { rows } = await pool.query(
      `INSERT INTO users (id, role, name, handle, email, phone, password_hash, profile)
       VALUES ($1, $2, $3, $4, $5, $6, $7, '{}'::jsonb)
       RETURNING *`,
      [id, role, name, normHandle, email, phone, passwordHash]
    );

    const userRow = rows[0];
    const token = signToken(userRow);
    return res.status(201).json({ token, user: sanitizeUser(userRow) });
  } catch (err) {
    return next(err);
  }
});

app.post("/api/auth/login", async (req, res, next) => {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const phone = String(req.body?.phone || "").trim();
    const password = String(req.body?.password || "");

    const { rows } = await pool.query(
      "SELECT * FROM users WHERE ($1 <> '' AND email = $1) OR ($2 <> '' AND phone = $2) LIMIT 1",
      [email, phone]
    );
    let userRow = rows[0];
    if (!userRow || !verifyPassword(password, userRow.password_hash)) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    if (ADMIN_EMAILS.includes(userRow.email) && userRow.role !== "admin") {
      const updated = await pool.query(
        "UPDATE users SET role = 'admin' WHERE id = $1 RETURNING *",
        [userRow.id]
      );
      userRow = updated.rows[0];
    }

    const token = signToken(userRow);
    return res.json({ token, user: sanitizeUser(userRow) });
  } catch (err) {
    return next(err);
  }
});

app.get("/api/auth/me", requireAuth, (req, res) => {
  return res.json({ user: sanitizeUser(req.authUser) });
});

app.put("/api/auth/profile", requireAuth, async (req, res, next) => {
  try {
    const nextName = req.body?.name ? String(req.body.name).trim() : req.authUser.name;
    const fallback = req.authUser.email ? req.authUser.email.split("@")[0] : req.authUser.id;
    const nextHandle = req.body?.handle ? normalizeHandle(req.body.handle, fallback) : req.authUser.handle;

    const safeProfile = Object.assign({}, req.authUser.profile || {});
    if (req.body?.profile && typeof req.body.profile === "object") {
      const allowedKeys = [
        "avatarUrl", "coverUrl", "bioAr", "bioEn", "cityAr", "cityEn",
        "workAr", "workEn", "educationAr", "educationEn", "website"
      ];
      for (const k of allowedKeys) {
        if (k in req.body.profile) safeProfile[k] = req.body.profile[k];
      }
    }

    const { rows } = await pool.query(
      "UPDATE users SET name = $1, handle = $2, profile = $3::jsonb WHERE id = $4 RETURNING *",
      [nextName, nextHandle, JSON.stringify(safeProfile), req.authUser.id]
    );
    return res.json({ user: sanitizeUser(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

app.get("/api/posts", async (req, res, next) => {
  try {
    const { rows } = await pool.query("SELECT data FROM posts ORDER BY created_at DESC LIMIT 500");
    return res.json({ posts: rows.map((r) => r.data) });
  } catch (err) {
    return next(err);
  }
});

app.post("/api/posts", requireAuth, async (req, res, next) => {
  try {
    const incoming = req.body || {};
    const createdAt = Number(incoming.createdAt) || Date.now();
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
      createdAt,
      pendingSync: false,
      comments: []
    };

    await pool.query(
      `INSERT INTO posts (id, author_id, data, created_at)
       VALUES ($1, $2, $3::jsonb, $4)
       ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data`,
      [post.id, req.authUser.id, JSON.stringify(post), createdAt]
    );
    return res.status(201).json({ post });
  } catch (err) {
    return next(err);
  }
});

app.post("/api/reports", requireAuth, async (req, res, next) => {
  try {
    const targetType = req.body?.targetType === "profile" ? "profile" : "post";
    const targetId = String(req.body?.targetId || "").trim();
    if (!targetId) {
      return res.status(400).json({ error: "targetId is required" });
    }

    const id = `rep_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`;
    const targetLabel = String(req.body?.targetLabel || targetId).slice(0, 120);
    const reason = String(req.body?.reason || "other").slice(0, 60);
    const details = String(req.body?.details || "").slice(0, 1000);

    await pool.query(
      `INSERT INTO reports (id, target_type, target_id, target_label, reason, details, reporter_id, reporter_name, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'open')`,
      [id, targetType, targetId, targetLabel, reason, details, req.authUser.id, req.authUser.name]
    );

    return res.status(201).json({ ok: true, reportId: id });
  } catch (err) {
    return next(err);
  }
});

app.get("/api/reports", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, target_type AS "targetType", target_id AS "targetId", target_label AS "targetLabel",
              reason, details, reporter_id AS "reporterId", reporter_name AS "reporterName",
              status, created_at AS "createdAt"
       FROM reports
       ORDER BY created_at DESC`
    );
    return res.json({ reports: rows });
  } catch (err) {
    return next(err);
  }
});

app.patch("/api/reports/:id", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const status = String(req.body?.status || "");
    if (!["open", "resolved", "dismissed"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }
    const { rows } = await pool.query(
      `UPDATE reports SET status = $1 WHERE id = $2
       RETURNING id, target_type AS "targetType", target_id AS "targetId", target_label AS "targetLabel",
                 reason, details, reporter_id AS "reporterId", reporter_name AS "reporterName",
                 status, created_at AS "createdAt"`,
      [status, req.params.id]
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Report not found" });
    }
    return res.json({ ok: true, report: rows[0] });
  } catch (err) {
    return next(err);
  }
});

app.post("/api/sync/push", requireAuth, async (req, res, next) => {
  try {
    const snapshot = {
      updatedAt: new Date().toISOString(),
      posts: Array.isArray(req.body?.posts) ? req.body.posts.slice(0, 200) : [],
      groups: Array.isArray(req.body?.groups) ? req.body.groups.slice(0, 100) : []
    };
    await pool.query(
      `INSERT INTO snapshots (user_id, snapshot, updated_at)
       VALUES ($1, $2::jsonb, NOW())
       ON CONFLICT (user_id) DO UPDATE SET snapshot = EXCLUDED.snapshot, updated_at = NOW()`,
      [req.authUser.id, JSON.stringify(snapshot)]
    );
    return res.json({ ok: true });
  } catch (err) {
    return next(err);
  }
});

app.get("/api/sync/pull", requireAuth, async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      "SELECT snapshot FROM snapshots WHERE user_id = $1 LIMIT 1",
      [req.authUser.id]
    );
    return res.json({ snapshot: rows.length ? rows[0].snapshot : null });
  } catch (err) {
    return next(err);
  }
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

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Nadeem backend (Neon) listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to initialize Neon database:", err);
    process.exit(1);
  });
