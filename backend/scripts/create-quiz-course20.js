/**
 * Tạo bài quiz cho khóa học 20
 */
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Exercise = require('../src/models/Exercise');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/xtech';

async function createQuiz() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  const courseId = '69b109fc253041ee31c99eb4'; // Khóa 20
  const lessonId = '69b109fc253041ee31c99fb8'; // Bài 1 - Khóa 20

  const exercise = await Exercise.create({
    courseId: courseId,
    lessonId: lessonId,
    title: "Quiz: Kiểm tra kiến thức React & Next.js",
    type: "quiz",
    questions: [
      {
        question: "React là gì?",
        options: [
          "Thư viện JavaScript để xây dựng giao diện người dùng", 
          "Framework backend", 
          "Hệ quản trị cơ sở dữ liệu"
        ],
        correctAnswer: "Thư viện JavaScript để xây dựng giao diện người dùng",
        points: 1
      },
      {
        question: "Next.js là gì?",
        options: [
          "Framework React với SSR và SSG", 
          "Thư viện quản lý state", 
          "CSS framework"
        ],
        correctAnswer: "Framework React với SSR và SSG",
        points: 1
      },
      {
        question: "Virtual DOM trong React có tác dụng gì?",
        options: [
          "Tăng tốc độ render bằng cách chỉ cập nhật phần thay đổi", 
          "Lưu trữ dữ liệu", 
          "Kết nối database"
        ],
        correctAnswer: "Tăng tốc độ render bằng cách chỉ cập nhật phần thay đổi",
        points: 1
      },
      {
        question: "JSX là gì?",
        options: [
          "JavaScript XML - cú pháp mở rộng của JavaScript", 
          "Java Syntax Extension", 
          "JSON Extra"
        ],
        correctAnswer: "JavaScript XML - cú pháp mở rộng của JavaScript",
        points: 1
      },
      {
        question: "Hook useState dùng để làm gì?",
        options: [
          "Quản lý state trong functional component", 
          "Gọi API", 
          "Tạo routing"
        ],
        correctAnswer: "Quản lý state trong functional component",
        points: 1
      },
      {
        question: "Props trong React là gì?",
        options: [
          "Dữ liệu truyền từ component cha sang con", 
          "State nội bộ", 
          "API endpoint"
        ],
        correctAnswer: "Dữ liệu truyền từ component cha sang con",
        points: 1
      },
      {
        question: "useEffect hook được dùng để làm gì?",
        options: [
          "Xử lý side effects như gọi API, subscribe", 
          "Tạo state", 
          "Render component"
        ],
        correctAnswer: "Xử lý side effects như gọi API, subscribe",
        points: 1
      },
      {
        question: "Component trong React có thể là?",
        options: [
          "Function hoặc Class component", 
          "Chỉ Function", 
          "Chỉ Class"
        ],
        correctAnswer: "Function hoặc Class component",
        points: 1
      },
      {
        question: "Key prop trong React dùng khi nào?",
        options: [
          "Khi render list để React identify từng item", 
          "Khi mã hóa dữ liệu", 
          "Khi tạo animation"
        ],
        correctAnswer: "Khi render list để React identify từng item",
        points: 1
      },
      {
        question: "SSR trong Next.js là gì?",
        options: [
          "Server-Side Rendering - render HTML trên server", 
          "Static Site Rendering", 
          "Single Source Rendering"
        ],
        correctAnswer: "Server-Side Rendering - render HTML trên server",
        points: 1
      },
      {
        question: "SSG trong Next.js là gì?",
        options: [
          "Static Site Generation - tạo HTML tại build time", 
          "Server-Side Generation", 
          "Single Site Generator"
        ],
        correctAnswer: "Static Site Generation - tạo HTML tại build time",
        points: 1
      },
      {
        question: "getServerSideProps trong Next.js dùng để?",
        options: [
          "Fetch dữ liệu trên server mỗi request", 
          "Fetch dữ liệu trên client", 
          "Tạo static pages"
        ],
        correctAnswer: "Fetch dữ liệu trên server mỗi request",
        points: 1
      },
      {
        question: "getStaticProps trong Next.js dùng để?",
        options: [
          "Fetch dữ liệu tại build time cho static pages", 
          "Fetch dữ liệu mỗi request", 
          "Fetch dữ liệu trên client"
        ],
        correctAnswer: "Fetch dữ liệu tại build time cho static pages",
        points: 1
      },
      {
        question: "App Router trong Next.js 13+ nằm ở đâu?",
        options: [
          "Thư mục app/", 
          "Thư mục pages/", 
          "Thư mục src/"
        ],
        correctAnswer: "Thư mục app/",
        points: 1
      },
      {
        question: "React Router dùng để làm gì?",
        options: [
          "Điều hướng giữa các trang trong SPA", 
          "Quản lý state", 
          "Gọi API"
        ],
        correctAnswer: "Điều hướng giữa các trang trong SPA",
        points: 1
      }
    ],
    deadline: null
  });

  console.log(`✅ Đã tạo bài quiz thành công!`);
  console.log(`📝 Tên: ${exercise.title}`);
  console.log(`🆔 ID: ${exercise._id}`);
  console.log(`❓ Số câu: ${exercise.questions.length} câu`);
  console.log(`\n🌐 URL làm bài:`);
  console.log(`http://localhost:3001/courses/${courseId}/exercise/${exercise._id}`);
  console.log(`\n📚 Trang học:`);
  console.log(`http://localhost:3001/courses/${courseId}/learn`);
  
  await mongoose.disconnect();
}

createQuiz().catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});
