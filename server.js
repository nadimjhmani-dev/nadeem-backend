const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const crypto = require("crypto");

// مثال middleware للأمان والخصوصية داخل server.js
function applySecurityMiddleware(app) {
  app.disable("x-powered-by");

  app.use(
    helmet({
      contentSecurityPolicy: false, // اضبطها حسب أصول الصور/الخطوط لديك
      crossOriginEmbedderPolicy: false,
    })
  );

  // حد عام للطلبات
  app.use(
    "/api/",
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 200,
      standardHeaders: true,
      legacyHeaders: false,
      message: { error: "تم تجاوز الحد المسموح من الطلبات، حاول لاحقاً." },
    })
  );

  // حد صارم لمحاولات تسجيل الدخول وإنشاء الحساب (حماية Brute Force)
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "محاولات كثيرة، تم إيقاف المصادقة مؤقتاً لمدة 15 دقيقة." },
  });

  app.use("/api/auth/login", authLimiter);
  app.use("/api/auth/register", authLimiter);
}

// دالة مساعدة لتسجيل حساب جديد مع منع تكرار البريد الإلكتروني
async function registerUserSafe(req, res, { findUserByEmail, createUser, signToken, hashPassword }) {
  const rawEmail = String(req.body?.email || "");
  const email = rawEmail.trim().toLowerCase();
  const password = String(req.body?.password || "");
  const name = String(req.body?.name || "").trim();
  const handle = String(req.body?.handle || "").trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "صيغة البريد الإلكتروني غير صحيحة." });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: "كلمة المرور يجب أن تكون 8 أحرف على الأقل." });
  }
  if (!name) {
    return res.status(400).json({ error: "الاسم مطلوب." });
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    return res.status(409).json({ error: "هذا البريد الإلكتروني مسجل بالفعل." });
  }

  try {
    const passwordHash = await hashPassword(password);
    const user = await createUser({
      id: "u_" + crypto.randomUUID(),
      email,
      name,
      handle: handle || "@" + email.split("@")[0],
      tokenVersion: 1,
      passwordHash,
      createdAt: new Date().toISOString(),
    });

    const token = signToken({ sub: user.id, tv: user.tokenVersion });
    return res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        handle: user.handle,
      },
    });
  } catch (err) {
    // التقاط قيد UNIQUE من قاعدة البيانات (Postgres / SQLite / Mongo)
    if (err && (err.code === "23505" || err.code === 11000 || /unique/i.test(String(err.message)))) {
      return res.status(409).json({ error: "هذا البريد الإلكتروني مسجل بالفعل." });
    }
    return res.status(500).json({ error: "تعذر إنشاء الحساب." });
  }
}

module.exports = { applySecurityMiddleware, registerUserSafe };
