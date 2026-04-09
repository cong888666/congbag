import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, BarChart3, PieChart, DollarSign, Award, ChevronRight } from 'lucide-react';
import { useStore } from '../store';

const Home: React.FC = () => {
  const { courses, loadCourses } = useStore();

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  // Course categories
  const categories = [
    { id: 1, name: '编程基础', icon: <BookOpen size={24} />, color: 'bg-blue-500' },
    { id: 2, name: '数据分析', icon: <BarChart3 size={24} />, color: 'bg-green-500' },
    { id: 3, name: '数据可视化', icon: <PieChart size={24} />, color: 'bg-purple-500' },
    { id: 4, name: '商务分析', icon: <DollarSign size={24} />, color: 'bg-amber-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-20 pt-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              掌握Python数据分析技能，开启商务分析之旅
            </h1>
            <p className="text-xl mb-8 opacity-90">
              专为商务数据分析与应用专业学生设计的在线教育平台，提供完整的课程体系和互动学习体验
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/courses" className="bg-white text-blue-600 font-medium px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors text-center">
                浏览课程
              </Link>
              <Link to="/register" className="bg-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors text-center">
                免费注册
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">课程分类</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to="/courses"
                className="flex flex-col items-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className={`${category.color} text-white p-4 rounded-full mb-4`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{category.name}</h3>
                <div className="flex items-center text-blue-500">
                  <span className="text-sm">浏览课程</span>
                  <ChevronRight size={16} className="ml-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">精选课程</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.slice(0, 4).map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400">课程封面</span>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-800 rounded">
                      {course.level}
                    </span>
                    <span className="text-xs text-gray-500">{course.category}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {course.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      100+ 学生已报名
                    </span>
                    <div className="flex items-center">
                      <span className="text-yellow-500">★</span>
                      <span className="text-sm font-medium ml-1">4.8</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex justify-center mt-12">
            <Link
              to="/courses"
              className="bg-blue-500 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center"
            >
              查看全部课程
              <ChevronRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Achievement Showcase */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">成就系统</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="bg-amber-100 text-amber-500 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">徽章系统</h3>
              <p className="text-gray-600">
                完成课程和练习获得徽章，展示你的技能和成就
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="bg-green-100 text-green-500 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <BarChart3 size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">进度追踪</h3>
              <p className="text-gray-600">
                实时跟踪学习进度，了解自己的成长轨迹
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="bg-blue-100 text-blue-500 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <DollarSign size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">职业提升</h3>
              <p className="text-gray-600">
                掌握数据分析技能，提升职场竞争力
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">开始你的数据分析之旅</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            注册免费账户，立即访问基础课程和练习模块
          </p>
          <Link
            to="/register"
            className="bg-white text-blue-600 font-medium px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors inline-block"
          >
            免费注册
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
