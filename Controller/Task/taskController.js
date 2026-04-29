import Task from "../../Model/Task/taskSchema.js";
import { isOverdue } from "../../Utils/isOverDue.js";


export const createTask = async (req, res) => {
  try {
    const { title, priority, dueDate } = req.body;

    if (!title || !dueDate) {
      return res.status(400).json({ message: "title and dueDate are required" });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);

    if (due < today) {
      return res.status(400).json({ message: "Due date cannot be in the past" });
    }

    const task = await Task.create({ title, priority, dueDate });

    return res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });

    const data = tasks.map((task) => ({
      ...task._doc,
      isOverdue: isOverdue(task)
    }));

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const updateTask = async (req, res) => {
  try {
    const updated = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "task not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



export const deleteTask = async (req, res) => {
  try {
    const deleted = await Task.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "task not found" });
    }

    res.json({ message: "task deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getInsights = async (req, res) => {
  try {
    const tasks = await Task.find();

    const insights = {
      totalTasks: tasks.length,
      completedTasks: tasks.filter(task => task.status === "completed").length,
      pendingTasks: tasks.filter(task => task.status === "pending").length,
      overdueTasks: tasks.filter(task => isOverdue(task)).length,
      highPriorityTasks: tasks.filter(task => task.priority === "high").length
    };

   return res.json(insights);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};