import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Play, CheckCircle, ChevronRight, Award, Clock, Users, Star } from 'lucide-react';
import { useStore } from '../store';

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    currentCourse, 
    lessons, 
    exercises, 
    user, 
    loadCourse, 
    loadLessons, 
    loadExercises, 
    enrollCourse,
    updateProgress
  } = useStore();
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    if (id) {
      loadCourse(id);
      loadLessons(id);
    }
  }, [id, loadCourse, loadLessons]);

  useEffect(() => {
    if (selectedLesson) {
      loadExercises(selectedLesson);
    }
  }, [selectedLesson, loadExercises]);

  const handleEnroll = async () => {
    if (id && user) {
      await enrollCourse(id);
      setIsEnrolled(true);
    } else {
      navigate('/login');
    }
  };

  const handleLessonClick = (lessonId: string) => {
    setSelectedLesson(lessonId);
  };

  if (!currentCourse) {
    return <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">加载中...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Course Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <div className="bg-white p-2 rounded-lg shadow-lg">
                <div className="h-64 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400">课程封面</span>
                </div>
              </div>
            </div>
            <div className="md:w-2/3">
              <h1 className="text-3xl font-bold mb-4">{currentCourse.title}</h1>
              <p className="text-lg mb-6 opacity-90">{currentCourse.description}</p>
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center">
                  <span className="text-xs font-medium px-2 py-1 bg-blue-200 text-blue-800 rounded">
                    {currentCourse.level}
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="text-xs font-medium px-2 py-1 bg-green-200 text-green-800 rounded">
                    {currentCourse.category}
                  </span>
                </div>
                <div className="flex items-center">
                  <Clock size={16} className="mr-1" />
                  <span className="text-sm">10 小时</span>
                </div>
                <div className="flex items-center">
                  <Users size={16} className="mr-1" />
                  <span className="text-sm">100+ 学生</span>
                </div>
                <div className="flex items-center">
                  <Star size={16} className="mr-1 text-yellow-300" />
                  <span className="text-sm">4.8</span>
                </div>
              </div>
              <button
                onClick={handleEnroll}
                className="bg-white text-blue-600 font-medium px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors flex items-center"
              >
                {isEnrolled ? '已报名' : '立即报名'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Lessons Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <BookOpen size={20} className="mr-2" />
                课程章节
              </h2>
              <div className="space-y-2">
                {lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    onClick={() => handleLessonClick(lesson.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${selectedLesson === lesson.id ? 'bg-blue-50 border-l-4 border-blue-500' : 'hover:bg-gray-50'}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">
                          {lesson.order}
                        </div>
                        <span className="font-medium">{lesson.title}</span>
                      </div>
                      <Play size={16} className="text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-xl shadow-md p-6">
              {selectedLesson ? (
                lessons.find(lesson => lesson.id === selectedLesson) ? (
                  <>
                    <h2 className="text-2xl font-bold mb-4">
                      {lessons.find(lesson => lesson.id === selectedLesson)?.title}
                    </h2>
                    <div className="prose max-w-none mb-8">
                      <p>这是课程内容，包含文本、代码示例和互动元素。</p>
                      <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto">
                        <code>print("Hello, World!")</code>
                      </pre>
                    </div>
                    
                    {/* Practice Exercises */}
                    <div className="mt-8">
                      <h3 className="text-xl font-semibold mb-4">练习</h3>
                      {exercises.length > 0 ? (
                        <div className="space-y-4">
                          {exercises.map((exercise) => (
                            <div key={exercise.id} className="border border-gray-200 rounded-lg p-4">
                              <h4 className="font-medium mb-2">{exercise.title}</h4>
                              <p className="text-gray-600 mb-4">{exercise.description}</p>
                              <div className="flex justify-end">
                                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center">
                                  开始练习
                                  <ChevronRight size={16} className="ml-1" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500">本章节暂无练习</p>
                      )}
                    </div>
                    
                    {/* Progress Update */}
                    <div className="mt-8 pt-6 border-t border-gray-200">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">标记为已完成</span>
                        <button
                          onClick={() => updateProgress(currentCourse.id, selectedLesson, true)}
                          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center"
                        >
                          <CheckCircle size={16} className="mr-1" />
                          已完成
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-gray-500">章节不存在</p>
                )
              ) : (
                <div className="text-center py-12">
                  <BookOpen size={48} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">选择一个章节开始学习</h3>
                  <p className="text-gray-500">从左侧列表中选择章节开始你的学习之旅</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
