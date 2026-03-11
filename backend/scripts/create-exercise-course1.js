/**
 * Script tạo bài tập cho khóa học 1
 */
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Exercise = require('../src/models/Exercise');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/xtech';

async function createExercise() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  const courseId = '69b109fc253041ee31c99e8e'; // Khóa 1
  const lessonId = '69b109fc253041ee31c99eca'; // Bài 1 - Khóa 1

  // Tạo bài tập quiz
  const exercise = await Exercise.create({
    courseId: courseId,
    lessonId: lessonId,
    title: "Quiz: Kiểm tra kiến thức React cơ bản",
    type: "quiz",
    questions: [
      {
        question: "React là gì?",
        options: [
          "Thư viện JavaScript để xây dựng giao diện người dùng", 
          "Framework backend cho Node.js", 
          "Hệ quản trị cơ sở dữ liệu"
        ],
        correctAnswer: "Thư viện JavaScript để xây dựng giao diện người dùng",
        points: 1
      },
      {
        question: "Virtual DOM trong React có tác dụng gì?",
        options: [
          "Tăng tốc độ render bằng cách chỉ cập nhật phần thay đổi", 
          "Lưu trữ dữ liệu người dùng", 
          "Kết nối với database"
        ],
        correctAnswer: "Tăng tốc độ render bằng cách chỉ cập nhật phần thay đổi",
        points: 1
      },
      {
        question: "JSX là gì?",
        options: [
          "JavaScript XML - cú pháp mở rộng của JavaScript", 
          "Java Syntax Extension", 
          "JSON Extra Syntax"
        ],
        correctAnswer: "JavaScript XML - cú pháp mở rộng của JavaScript",
        points: 1
      },
      {
        question: "Hook useState dùng để làm gì?",
        options: [
          "Quản lý state trong functional component", 
          "Gọi API từ server", 
          "Tạo routing cho ứng dụng"
        ],
        correctAnswer: "Quản lý state trong functional component",
        points: 1
      },
      {
        question: "Props trong React là gì?",
        options: [
          "Dữ liệu được truyền từ component cha sang component con", 
          "State nội bộ của component", 
          "Phương thức để gọi API"
        ],
        correctAnswer: "Dữ liệu được truyền từ component cha sang component con",
        points: 1
      },
      {
        question: "useEffect hook được sử dụng để làm gì?",
        options: [
          "Xử lý side effects như gọi API, subscribe events", 
          "Tạo state mới", 
          "Render component"
        ],
        correctAnswer: "Xử lý side effects như gọi API, subscribe events",
        points: 1
      },
      {
        question: "Component trong React có thể được viết dưới dạng nào?",
        options: [
          "Function component hoặc Class component", 
          "Chỉ Function component", 
          "Chỉ Class component"
        ],
        correctAnswer: "Function component hoặc Class component",
        points: 1
      },
      {
        question: "Key prop trong React được sử dụng khi nào?",
        options: [
          "Khi render danh sách các element để React có thể identify từng item", 
          "Khi cần mã hóa dữ liệu", 
          "Khi tạo animation"
        ],
        correctAnswer: "Khi render danh sách các element để React có thể identify từng item",
        points: 1
      },
      {
        question: "React Router dùng để làm gì?",
        options: [
          "Điều hướng giữa các trang trong Single Page Application", 
          "Quản lý state toàn cục", 
          "Gọi API từ backend"
        ],
        correctAnswer: "Điều hướng giữa các trang trong Single Page Application",
        points: 1
      },
      {
        question: "Context API trong React giúp giải quyết vấn đề gì?",
        options: [
          "Chia sẻ dữ liệu giữa các component mà không cần props drilling", 
          "Tạo animation cho component", 
          "Validate form input"
        ],
        correctAnswer: "Chia sẻ dữ liệu giữa các component mà không cần props drilling",
        points: 1
      },
      {
        question: "Lifecycle method componentDidMount tương đương với hook nào?",
        options: [
          "useEffect với dependency array rỗng []", 
          "useState", 
          "useContext"
        ],
        correctAnswer: "useEffect với dependency array rỗng []",
        points: 1
      },
      {
        question: "Để tối ưu performance, React cung cấp hook nào?",
        options: [
          "useMemo và useCallback", 
          "useState và useEffect", 
          "useContext và useReducer"
        ],
        correctAnswer: "useMemo và useCallback",
        points: 1
      }
    ],
    deadline: null
  });

  console.log(`✅ Đã tạo bài tập thành công!`);
  console.log(`📝 Tên bài tập: ${exercise.title}`);
  console.log(`🆔 ID bài tập: ${exercise._id}`);
  console.log(`❓ Số câu hỏi: ${exercise.questions.length} câu`);
  console.log(`\n🌐 URL để làm bài tập:`);
  console.log(`http://localhost:3001/courses/${courseId}/exercise/${exercise._id}`);
  console.log(`\n📚 Hoặc vào trang học:`);
  console.log(`http://localhost:3001/courses/${courseId}/learn`);
  
  await mongoose.disconnect();
}

createExercise().catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});
