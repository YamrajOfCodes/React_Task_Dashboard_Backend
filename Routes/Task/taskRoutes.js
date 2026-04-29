import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getInsights
} from "../../Controller/Task/taskController.js";

const router = express.Router();

router.post("/createTask", createTask);
router.get("/getallTasks", getTasks);
router.put("/updateTask/:id", updateTask);
router.delete("/deleteTask/:id", deleteTask);
router.get("/insights", getInsights);

export default router;