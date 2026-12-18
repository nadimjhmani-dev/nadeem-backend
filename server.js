import express from "express";
import pg from "pg";

const { Pool } = pg;
const app = express();

app.use(express.json());

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("Missing DATABASE_URL environment variable");
  process.exit(1);
}

const isRenderInternal =
  databaseUrl.includes(".internal") ||
  databaseUrl.includes("dpg-") && !databaseUrl.includes("onrender.com");

const useSsl =
  process.env.PGSSL === "true" ||
  databaseUrl.includes("sslmode=require") ||
  (process.env.NODE_ENV === "production" && !isRenderInternal);

const pool = new Pool({
  connectionString: databaseUrl,
  ssl: useSsl ? { rejectUnauthorized: false } : false,
});

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS records (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      payload JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

app.get("/", (_req, res) => {
  res.json({
    ok: true,
    service: "nadeem-backend",
    endpoints: ["/health", "/records"],
  });
});

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true, db: "connected" });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get("/records", async (_req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, title, payload, created_at FROM records ORDER BY id DESC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/records", async (req, res) => {
  const { title, payload = {} } = req.body || {};
  if (!title || typeof title !== "string") {
    return res.status(400).json({ error: "title is required" });
  }
  try {
    const { rows } = await pool.query(
      "INSERT INTO records (title, payload) VALUES ($1, $2::jsonb) RETURNING *",
      [title, JSON.stringify(payload)]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

const port = Number(process.env.PORT) || 3000;

initDb()
  .then(() => {
    app.listen(port, "0.0.0.0", () => {
      console.log(`Server listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to initialize database:", err);
    process.exit(1);
  });
