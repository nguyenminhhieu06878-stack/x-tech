/**
 * Script thêm câu hỏi vào bài tập quiz
 */
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Exercise = require('../src/models/Exercise');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/xtech';

async function addQuestions() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  const exerciseId = '69b109fc253041ee31c99fd6';
  
  const newQuestions = [
    {
      question: "Hook nào dùng để quản lý state trong React?",
      options: ["useState", "useEffect", "useContext"],
      correctAnswer: "useState",
      points: 1
    },
    {
      question: "Props trong React là gì?",
      options: ["Dữ liệu truyền từ component cha sang con", "State nội bộ", "API endpoint"],
      correctAnswer: "Dữ liệu truyền từ component cha sang con",
      points: 1
    },
    {
      question: "useEffect hook được dùng để làm gì?",
      options: ["Xử lý side effects", "Tạo state", "Render component"],
      correctAnswer: "Xử lý side effects",
      points: 1
    },
    {
      question: "Component trong React có thể là gì?",
      options: ["Function hoặc Class", "Chỉ Function", "Chỉ Class"],
      correctAnswer: "Function hoặc Class",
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
      options: ["Điều hướng giữa các trang", "Quản lý state", "Gọi API"],
      correctAnswer: "Điều hướng giữa các trang",
      points: 1
    },
    {
      question: "Context API trong React giúp gì?",
      options: ["Chia sẻ data giữa các component", "Tạo animation", "Xử lý form"],
      correctAnswer: "Chia sẻ data giữa các component",
      points: 1
    },
    {
      question: "Lifecycle method nào chạy sau khi component được mount?",
      options: ["componentDidMount", "componentWillMount", "componentDidUpdate"],
      correctAnswer: "componentDidMount",
      points: 1
    }
  ];

  const exercise = await Exercise.findById(exerciseId);
  
  if (!exercise) {
    console.log('Không tìm thấy bài tập!');
    process.exit(1);
  }

  // Thêm câu hỏi mới vào mảng questions hiện có
  exercise.questions.push(...newQuestions);
  await exercise.save();

  console.log(`✓ Đã thêm ${newQuestions.length} câu hỏi vào bài tập`);
  console.log(`✓ Tổng số câu hỏi hiện tại: ${exercise.questions.length}`);
  
  await mongoose.disconnect();
}

addQuestions().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
