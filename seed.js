const mongoose = require('mongoose');
const dotenv = require('dotenv');

const User = require('./models/User');
const Task = require('./models/Task');

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Promise.all([User.deleteMany({}), Task.deleteMany({})]);

    const users = await User.create([
      { name: 'Admin User', email: 'admin@demo.com', password: 'Admin@123', role: 'admin' },
      { name: 'User One', email: 'user1@demo.com', password: 'User@123', role: 'user' },
      { name: 'User Two', email: 'user2@demo.com', password: 'User@123', role: 'user' },
      { name: 'User Three', email: 'user3@demo.com', password: 'User@123', role: 'user' },
    ]);

    const admin = users.find((u) => u.role === 'admin');
    const regularUsers = users.filter((u) => u.role === 'user');

    await Task.insertMany([
      {
        title: 'Create onboarding checklist',
        description: 'Prepare onboarding tasks for new hires.',
        assignedTo: regularUsers[0]._id,
        createdBy: admin._id,
        status: 'Pending',
        priority: 'High',
        dueDate: new Date(Date.now() + 2 * 86400000),
      },
      {
        title: 'Weekly sprint planning',
        description: 'Plan next sprint backlog and priorities.',
        assignedTo: regularUsers[1]._id,
        createdBy: admin._id,
        status: 'In Progress',
        priority: 'Medium',
        progressNote: 'Initial backlog draft ready.',
      },
      {
        title: 'Fix login UI bugs',
        description: 'Resolve responsive alignment issues on mobile.',
        assignedTo: regularUsers[2]._id,
        createdBy: admin._id,
        status: 'Completed',
        priority: 'High',
        progressNote: 'Patched and verified.',
      },
      {
        title: 'Prepare client demo',
        description: 'Create demo slides and talking points.',
        assignedTo: regularUsers[0]._id,
        createdBy: admin._id,
        status: 'In Progress',
        priority: 'Low',
      },
      {
        title: 'Database index review',
        description: 'Review and optimize slow task queries.',
        assignedTo: regularUsers[1]._id,
        createdBy: admin._id,
        status: 'Pending',
        priority: 'Medium',
      },
      {
        title: 'Release notes draft',
        description: 'Compile release notes for version 1.0',
        assignedTo: regularUsers[2]._id,
        createdBy: admin._id,
        status: 'Completed',
        priority: 'Low',
      },
    ]);

    // eslint-disable-next-line no-console
    console.log('Seed completed successfully');
    process.exit(0);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

seed();
