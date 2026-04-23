require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('./config/database');
const User = require('./models/User');
const Student = require('./models/Student');
const Group = require('./models/Group');
const Project = require('./models/Project');

async function clean() {
  await connectDB();
  const emails = ['student1a@spms.com', 'student1b@spms.com', 'student1c@spms.com', 'student1d@spms.com', 'student1e@spms.com', 'student2a@spms.com', 'student2b@spms.com', 'student2c@spms.com', 'student2d@spms.com', 'student2e@spms.com', 'student3a@spms.com', 'student3b@spms.com', 'student3c@spms.com', 'student3d@spms.com', 'student3e@spms.com'];
  const users = await User.find({ email: { $in: emails } });
  const userIds = users.map(u => u._id);
  await Student.deleteMany({ user: { $in: userIds } });
  await User.deleteMany({ _id: { $in: userIds } });
  
  await Group.deleteMany({ name: { $regex: 'Test Group' } });
  await Project.deleteMany({ title: { $in: ['Smart Traffic Management System', 'AI-Based Medical Diagnosis Tool', 'Blockchain Supply Chain Tracker'] } });
  
  console.log('Cleaned up partially created students');
  process.exit(0);
}
clean();
