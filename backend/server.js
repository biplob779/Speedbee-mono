// Simple SkillBee backend
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Example route
app.get("/", (req, res) => {
  res.json({ message: "SkillBee backend is running!" });
});

// Mock list of skill providers
app.get("/providers", (req, res) => {
  res.json([
    { id: 1, name: "John - Electrician", price: 500 },
    { id: 2, name: "Maya - Math Tutor", price: 800 },
    { id: 3, name: "Ravi - Fitness Trainer", price: 1000 }
  ]);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
