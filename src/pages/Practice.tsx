import React, { useState } from 'react';
import { Code, FileText, Brain, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';

const Practice: React.FC = () => {
  const [activeTab, setActiveTab] = useState('exercises');
  const [currentExercise, setCurrentExercise] = useState(0);
  const [code, setCode] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [passed, setPassed] = useState(false);

  // Sample exercises
  const exercises = [
    {
      id: 1,
      title: 'Python基础 - 变量和数据类型',
      description: '创建变量并输出不同数据类型的值',
      difficulty: '初级',
      category: '编程基础',
    },
    {
      id: 2,
      title: '数据分析 - 数据读取',
      description: '使用pandas读取CSV文件并显示前5行',
      difficulty: '中级',
      category: '数据分析',
    },
    {
      id: 3,
      title: '数据可视化 - 柱状图',
      description: '使用matplotlib创建柱状图',
      difficulty: '中级',
      category: '数据可视化',
    },
  ];

  // Sample quizzes
  const quizzes = [
    {
      id: 1,
      title: 'Python基础概念',
      questions: 10,
      difficulty: '初级',
      category: '编程基础',
    },
    {
      id: 2,
      title: '数据分析工具',
      questions: 8,
      difficulty: '中级',
      category: '数据分析',
    },
  ];

  // Sample challenges
  const challenges = [
    {
      id: 1,
      title: '销售数据分析',
      description: '分析销售数据并生成可视化报告',
      difficulty: '高级',
      category: '商务分析',
    },
    {
      id: 2,
      title: '客户细分',
      description: '使用聚类算法对客户进行细分',
      difficulty: '高级',
      category: '数据分析',
    },
  ];

  const handleSubmit = () => {
    // In a real app, this would send code to a server for execution
    setSubmitted(true);
    setPassed(true); // Simulate a successful submission
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">练习与测评</h1>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-md mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('exercises')}
              className={`flex-1 py-4 px-6 font-medium transition-colors ${activeTab === 'exercises' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <div className="flex items-center justify-center">
                <Code size={18} className="mr-2" />
                互动练习
              </div>
            </button>
            <button
              onClick={() => setActiveTab('quizzes')}
              className={`flex-1 py-4 px-6 font-medium transition-colors ${activeTab === 'quizzes' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <div className="flex items-center justify-center">
                <FileText size={18} className="mr-2" />
                测验
              </div>
            </button>
            <button
              onClick={() => setActiveTab('challenges')}
              className={`flex-1 py-4 px-6 font-medium transition-colors ${activeTab === 'challenges' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <div className="flex items-center justify-center">
                <Brain size={18} className="mr-2" />
                编码挑战
              </div>
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'exercises' && (
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Exercise List */}
                <div className="lg:w-1/3">
                  <div className="space-y-2">
                    {exercises.map((exercise, index) => (
                      <div
                        key={exercise.id}
                        onClick={() => setCurrentExercise(index)}
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${currentExercise === index ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                      >
                        <h3 className="font-medium mb-1">{exercise.title}</h3>
                        <p className="text-sm text-gray-600 mb-2 line-clamp-1">{exercise.description}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-800 rounded">
                            {exercise.difficulty}
                          </span>
                          <span className="text-xs text-gray-500">{exercise.category}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Code Editor */}
                <div className="lg:w-2/3">
                  <div className="bg-white border rounded-lg overflow-hidden">
                    <div className="bg-gray-50 border-b border-gray-200 p-4">
                      <h3 className="font-medium">{exercises[currentExercise].title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{exercises[currentExercise].description}</p>
                    </div>
                    <div className="p-4">
                      <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="在此编写代码..."
                        className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                      />
                      <div className="mt-4 flex justify-end">
                        <button
                          onClick={handleSubmit}
                          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center"
                        >
                          提交代码
                        </button>
                      </div>
                    </div>
                    {submitted && (
                      <div className={`p-4 border-t border-gray-200 ${passed ? 'bg-green-50' : 'bg-red-50'}`}>
                        <div className="flex items-start">
                          {passed ? (
                            <CheckCircle size={20} className="text-green-500 mr-2 mt-0.5" />
                          ) : (
                            <AlertCircle size={20} className="text-red-500 mr-2 mt-0.5" />
                          )}
                          <div>
                            <h4 className={`font-medium ${passed ? 'text-green-700' : 'text-red-700'}`}>
                              {passed ? '代码执行成功！' : '代码执行失败'}
                            </h4>
                            <p className={`text-sm ${passed ? 'text-green-600' : 'text-red-600'}`}>
                              {passed ? '所有测试用例通过！' : '请检查你的代码并重新尝试。'}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'quizzes' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {quizzes.map((quiz) => (
                  <div key={quiz.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="font-medium mb-2">{quiz.title}</h3>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-800 rounded">
                        {quiz.difficulty}
                      </span>
                      <span className="text-sm text-gray-500">{quiz.questions} 道题</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{quiz.category}</p>
                    <div className="flex justify-end">
                      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center">
                        开始测验
                        <ChevronRight size={16} className="ml-1" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'challenges' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {challenges.map((challenge) => (
                  <div key={challenge.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="font-medium mb-2">{challenge.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{challenge.description}</p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-medium px-2 py-1 bg-amber-100 text-amber-800 rounded">
                        {challenge.difficulty}
                      </span>
                      <span className="text-sm text-gray-500">{challenge.category}</span>
                    </div>
                    <div className="flex justify-end">
                      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center">
                        开始挑战
                        <ChevronRight size={16} className="ml-1" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Practice;
