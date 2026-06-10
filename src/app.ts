import cors from "cors";
import express from "express";
import routes from "./routes";
import { initSession } from "./auth/session";

const app = express();

initSession();

app.use(cors({
  origin: [
    "http://localhost:4321",
    "https://portfolio.zwuiix.dev"
  ],
  methods: ["GET"]
}));

app.use(express.json());

app.get("/health", (_, res) => res.json({ ok: true }));
app.use("/api", routes);

export default app;