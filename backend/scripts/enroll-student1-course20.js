const mongoose = require('mongoose');
require('dotenv').config();

const Enrollment = require('../src/models/Enrollment');

const STUDENT1_ID = '69b109fc253041ee31c99e9c';
const COURSE20_ID = '69b109fc253041ee31c99eb4';

async function enrollStudent() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/educationXTech');
    console.log('Connected to MongoDB');

    // Check if already enrolled
    const existing = await Enrollment.findOne({
      userId: STUDENT1_ID,
      courseId: COURSE20_ID
    });

    if (existing) {
      console.log('✅ Student1 đã đăng ký Khóa 20 rồi!');
      console.log('🆔 Enrollment ID:', existing._id);
      process.exit(0);
    }

    // Create enrollment
    const enrollment = await Enrollment.create({
      userId: STUDENT1_ID,
      courseId: COURSE20_ID,
      enrolledAt: new Date(),
      progress: 0,
      completedLessons: []
    });

    console.log('✅ Đã đăng ký Student1 vào Khóa 20 thành công!');
    console.log('🆔 Enrollment ID:', enrollment._id);
    console.log('\n🌐 Truy cập khóa học tại:');
    console.log(`http://localhost:3001/courses/${COURSE20_ID}/learn`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi:', error);
    process.exit(1);
  }
}

enrollStudent();
