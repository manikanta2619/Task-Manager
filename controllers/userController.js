const User = require('../models/User');
const Task = require('../models/Task');

const listUsers = async (_req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 }).lean();
    const taskCounts = await Task.aggregate([
      { $group: { _id: '$assignedTo', count: { $sum: 1 } } },
    ]);
    const countsMap = taskCounts.reduce((acc, item) => {
      acc[item._id.toString()] = item.count;
      return acc;
    }, {});

    const payload = users.map((user) => ({
      ...user,
      taskCount: countsMap[user._id.toString()] || 0,
    }));

    return res.json(payload);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch users' });
  }
};

const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({ message: 'User already exists' });
    }
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      role: role === 'admin' ? 'admin' : 'user',
    });
    return res.status(201).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      taskCount: 0,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create user' });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.id === id) {
      return res.status(400).json({ message: 'Admin cannot delete self' });
    }

    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'User not found' });
    }

    await Task.deleteMany({ assignedTo: id });

    return res.json({ message: 'User deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete user' });
  }
};

module.exports = { listUsers, createUser, deleteUser };
