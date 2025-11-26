import express from 'express';
import Task from '../models/Task.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// Create task
router.post('/', authenticate, async (req, res, next) => {
  try {
    const { title, description, dateTime, deadline, priority, completed } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const task = new Task({
      userId: req.user._id,
      title,
      description,
      dateTime,
      deadline,
      priority,
      completed,
    });

    await task.save();

    res.status(201).json({
      message: 'Task created successfully',
      task,
    });
  } catch (error) {
    next(error);
  }
});

// Get all tasks for user
router.get('/', authenticate, async (req, res, next) => {
  try {
    const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1 });

    res.json({
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    next(error);
  }
});

// Update task
router.put('/:id', authenticate, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, dateTime, deadline, priority, completed } = req.body;

    const task = await Task.findOne({ _id: id, userId: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (dateTime !== undefined) task.dateTime = dateTime;
    if (deadline !== undefined) task.deadline = deadline;
    if (priority !== undefined) task.priority = priority;
    if (completed !== undefined) task.completed = completed;

    await task.save();

    res.json({
      message: 'Task updated successfully',
      task,
    });
  } catch (error) {
    next(error);
  }
});

// Delete task
router.delete('/:id', authenticate, async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await Task.findOneAndDelete({ _id: id, userId: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({
      message: 'Task deleted successfully',
      task,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
