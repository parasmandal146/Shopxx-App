import express      from "express";
import cors         from "cors";
import cookieParser from "cookie-parser";
import path         from "path";
import { fileURLToPath } from "url";

import authRouter      from "../routes/auth.routes.js";
import ordersRouter    from "../routes/oder.routes.js";
import productRouter   from "../routes/product.routes.js";
import userRouter      from "../routes/user.routes.js";
import errorMiddleware from "../middlewares/error.middle.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath  = path.resolve(__dirname, "../../frontend/dist");

const app = express();

// ── CORS ──────────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      process.env.FRONTEND_URL,
    ].filter(Boolean),
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ── API routes ────────────────────────────────────────────────────────────────
app.use("/api/auth/v1",     authRouter);
app.use("/api/orders/v1",   ordersRouter);
app.use("/api/products/v1", productRouter);
app.use("/api/users/v1",    userRouter);

app.get("/api/health", (_req, res) => res.json({ status: "OK", timestamp: new Date() }));

// ── Serve React build (production) ────────────────────────────────────────────
app.use(express.static(distPath));
app.get("/{*any}", (_req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

// ── Global error handler — must be last ───────────────────────────────────────
app.use(errorMiddleware);

export default app;
