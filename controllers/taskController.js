const Task = require('../models/Task');

const populateTask = {
  path: 'assignedTo createdBy',
  select: 'name email role',
};

const getTasks = async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { assignedTo: req.user._id };
    const tasks = await Task.find(query).populate(populateTask).sort({ createdAt: -1 });
    return res.json(tasks);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch tasks' });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, status, priority, dueDate, progressNote } = req.body;
    if (!title || !description || !assignedTo) {
      return res.status(400).json({ message: 'Title, description, and assigned user are required' });
    }

    const task = await Task.create({
      title,
      description,
      assignedTo,
      createdBy: req.user._id,
      status: status || 'Pending',
      priority: priority || 'Medium',
      dueDate: dueDate || null,
      progressNote: progressNote || '',
    });

    const populatedTask = await Task.findById(task._id).populate(populateTask);
    return res.status(201).json(populatedTask);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create task' });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (req.user.role !== 'admin' && task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden: You can only update your assigned tasks' });
    }

    if (req.user.role === 'admin') {
      Object.assign(task, req.body);
    } else {
      const { status, progressNote } = req.body;
      if (status) {
        task.status = status;
      }
      task.progressNote = typeof progressNote === 'string' ? progressNote : task.progressNote;
    }

    await task.save();
    const populatedTask = await Task.findById(task._id).populate(populateTask);
    return res.json(populatedTask);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update task' });
  }
};

const deleteTask = async (req, res) => {
  try {
    const deleted = await Task.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Task not found' });
    }
    return res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete task' });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
