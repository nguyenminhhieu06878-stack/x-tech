/**
 * Script đăng ký student1 vào khóa học 1
 */
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Course = require('../src/models/Course');
const Enrollment = require('../src/models/Enrollment');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/xtech';

async function enrollStudent() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  // Tìm student1
  const student = await User.findOne({ email: 'student1@xtech.vn' });
  if (!student) {
    console.log('❌ Không tìm thấy student1@xtech.vn');
    process.exit(1);
  }

  const courseId = '69b109fc253041ee31c99e8e'; // Khóa 1
  
  // Kiểm tra đã đăng ký chưa
  const existingEnrollment = await Enrollment.findOne({
    userId: student._id,
    courseId: courseId
  });

  if (existingEnrollment) {
    console.log('✓ Student1 đã đăng ký khóa học 1 rồi');
    await mongoose.disconnect();
    return;
  }

  // Tạo enrollment mới
  const enrollment = await Enrollment.create({
    userId: student._id,
    courseId: courseId,
    progress: 0,
    completedLessons: [],
    lessonWatchStats: []
  });

  console.log('✅ Đã đăng ký student1 vào khóa học 1 thành công!');
  console.log(`📝 Enrollment ID: ${enrollment._id}`);
  console.log(`👤 Student: ${student.email}`);
  console.log(`📚 Course ID: ${courseId}`);
  
  await mongoose.disconnect();
}

enrollStudent().catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});
