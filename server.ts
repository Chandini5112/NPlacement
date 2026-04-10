import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { createServer as createViteServer } from "vite";
import authRoutes from "./server/src/routes/auth.routes";
import adminRoutes from "./server/src/routes/admin.routes";
import tpoRoutes from "./server/src/routes/tpo.routes";
import studentRoutes from "./server/src/routes/student.routes";
import jobRoutes from "./server/src/routes/job.routes";
import applicationRoutes from "./server/src/routes/application.routes";
import reportRoutes from "./server/src/routes/report.routes";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json());
  app.use(cookieParser());

  // API Routes
  app.use("/api/auth", authRoutes);
  app.use("/api/admin", adminRoutes);
  app.use("/api/tpo", tpoRoutes);
  app.use("/api/students", studentRoutes);
  app.use("/api/jobs", jobRoutes);
  app.use("/api/applications", applicationRoutes);
  app.use("/api/reports", reportRoutes);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
