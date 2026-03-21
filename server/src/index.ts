import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import { prisma } from "./prisma.js"; // ✅ IMPORTANT

const app = express();

app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req: Request, res: Response) => {
  res.send("Server is running 🚀");
});

// Create Task
app.post("/task", async (req: Request, res: Response) => {
  const { title } = req.body;

  const task = await prisma.task.create({
    data: {
      title,
    },
  });

  res.json(task);
});

// Get all tasks
app.get("/tasks", async (req: Request, res: Response) => {
  const tasks = await prisma.task.findMany();
  res.json(tasks);
});

// Assign task by email
app.post("/assign", async (req: Request, res: Response) => {
  const { email, taskId } = req.body;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const task = await prisma.task.update({
    where: { id: taskId },
    data: {
      assignedTo: user.id,
    },
  });

  res.json(task);
});

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});