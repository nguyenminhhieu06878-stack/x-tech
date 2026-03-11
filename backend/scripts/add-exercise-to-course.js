/**
 * Script tạo bài tập cho khóa học 24
 */
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Exercise = require('../src/models/Exercise');
const Lesson = require('../src/models/Lesson');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/xtech';

async function addExercise() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  const courseId = '69b109fc253041ee31c99ebc'; // Khóa 24
  const lessonId = '69b109fc253041ee31c99fd4'; // Bài 1 - Khóa 24

  // Tạo bài tập quiz mới
  const exercise = await Exercise.create({
    courseId: courseId,
    lessonId: lessonId,
    title: "Quiz: Kiểm tra kiến thức React cơ bản",
    type: "quiz",
    questions: [
      {
        question: "React là gì?",
        options: ["Thư viện JavaScript để xây dựng UI", "Framework backend", "Hệ quản trị CSDL"],
        correctAnswer: "Thư viện JavaScript để xây dựng UI",
        points: 1
      },
      {
        question: "Virtual DOM giúp gì?",
        options: ["Tăng tốc độ render", "Lưu trữ dữ liệu", "Kết nối mạng"],
        correctAnswer: "Tăng tốc độ render",
        points: 1
      },
      {
        question: "JSX là gì?",
        options: ["JavaScript XML - cú pháp mở rộng của JavaScript", "Java Syntax Extension", "JSON Extra"],
        correctAnswer: "JavaScript XML - cú pháp mở rộng của JavaScript",
        points: 1
      },
      {
        question: "Hook nào dùng để quản lý state trong React?",
        options: ["useState", "useEffect", "useContext"],
        correctAnswer: "useState",
        points: 1
      },
      {
        question: "Props trong React là gì?",
        options: ["Dữ liệu truyền từ component cha sang con", "State nội bộ của component", "API endpoint"],
        correctAnswer: "Dữ liệu truyền từ component cha sang con",
        points: 1
      },
      {
        question: "useEffect hook được dùng để làm gì?",
        options: ["Xử lý side effects (gọi API, subscribe, timer...)", "Tạo state", "Render component"],
        correctAnswer: "Xử lý side effects (gọi API, subscribe, timer...)",
        points: 1
      },
      {
        question: "Component trong React có thể là gì?",
        options: ["Function component hoặc Class component", "Chỉ Function component", "Chỉ Class component"],
        correctAnswer: "Function component hoặc Class component",
        points: 1
      },
      {
        question: "Key prop trong React dùng để làm gì?",
        options: ["Giúp React identify các element trong list", "Mã hóa dữ liệu", "Tạo animation"],
        correctAnswer: "Giúp React identify các element trong list",
        points: 1
      },
      {
        question: "React Router dùng để làm gì?",
        options: ["Điều hướng giữa các trang trong SPA", "Quản lý state toàn cục", "Gọi API"],
        correctAnswer: "Điều hướng giữa các trang trong SPA",
        points: 1
      },
      {
        question: "Context API trong React giúp gì?",
        options: ["Chia sẻ data giữa các component mà không cần props drilling", "Tạo animation", "Xử lý form validation"],
        correctAnswer: "Chia sẻ data giữa các component mà không cần props drilling",
        points: 1
      }
    ],
    deadline: null
  });

  console.log(`✓ Đã tạo bài tập mới: ${exercise.title}`);
  console.log(`✓ ID bài tập: ${exercise._id}`);
  console.log(`✓ Số câu hỏi: ${exercise.questions.length}`);
  console.log(`\n📝 URL để làm bài:`);
  console.log(`http://localhost:3001/courses/${courseId}/exercise/${exercise._id}`);
  
  await mongoose.disconnect();
}

addExercise().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
