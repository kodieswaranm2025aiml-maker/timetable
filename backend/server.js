import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import staff from "./data/staff.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/api/staff", (_req, res) => {
  res.json(staff.map(({ id, name, department, role }) => ({ id, name, department, role })));
});

app.get("/api/staff/:id/timetable", (req, res) => {
  const member = staff.find((person) => person.id === req.params.id);
  if (!member) return res.status(404).json({ message: "Staff member not found" });
  res.json(member);
});

app.listen(PORT, () => console.log(`Staff Timetable app running at http://localhost:${PORT}`));
