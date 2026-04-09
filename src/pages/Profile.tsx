import React, { useEffect } from 'react';
import { User, BookOpen, Award, Settings, LogOut, ChevronRight } from 'lucide-react';
import { useStore } from '../store';

const Profile: React.FC = () => {
  const { user, signOut, loadUser } = useStore();

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  // Sample learning history
  const learningHistory = [
    {
      id: 1,
      course: 'Python基础',
      progress: 80,
      lastAccessed: '2024-01-15',
    },
    {
      id: 2,
      course: '数据分析基础',
      progress: 50,
      lastAccessed: '2024-01-10',
    },
    {
      id: 3,
      course: '数据可视化',
      progress: 30,
      lastAccessed: '2024-01-05',
    },
  ];

  // Sample achievements
  const userAchievements = [
    {
      id: 1,
      name: 'Python新手',
      description: '完成Python基础课程',
      date: '2024-01-10',
    },
    {
      id: 2,
      name: '练习达人',
      description: '完成10个练习',
      date: '2024-01-12',
    },
  ];

  if (!user) {
    return <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">加载中...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">个人资料</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <User size={48} className="text-blue-500" />
                </div>
                <h2 className="text-xl font-semibold mb-1">{user.name || user.email}</h2>
                <p className="text-gray-500 mb-4">{user.email}</p>
                <div className="w-full flex justify-center">
                  <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center">
                    编辑资料
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">账户设置</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-center">
                    <Settings size={18} className="text-gray-500 mr-3" />
                    <span>账号设置</span>
                  </div>
                  <ChevronRight size={16} className="text-gray-400" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-center">
                    <BookOpen size={18} className="text-gray-500 mr-3" />
                    <span>学习设置</span>
                  </div>
                  <ChevronRight size={16} className="text-gray-400" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-center">
                    <Award size={18} className="text-gray-500 mr-3" />
                    <span>成就设置</span>
                  </div>
                  <ChevronRight size={16} className="text-gray-400" />
                </div>
                <div 
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-red-50 transition-colors cursor-pointer text-red-600"
                  onClick={() => signOut()}
                >
                  <div className="flex items-center">
                    <LogOut size={18} className="mr-3" />
                    <span>退出登录</span>
                  </div>
                  <ChevronRight size={16} />
                </div>
              </div>
            </div>
          </div>

          {/* Learning History */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <BookOpen size={18} className="mr-2" />
                学习历史
              </h3>
              <div className="space-y-4">
                {learningHistory.map((item) => (
                  <div key={item.id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">{item.course}</h4>
                      <span className="text-sm text-gray-500">{item.lastAccessed}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">{item.progress}% 完成</span>
                      <button className="text-blue-500 text-sm font-medium hover:underline">
                        继续学习
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Award size={18} className="mr-2" />
                我的成就
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userAchievements.map((achievement) => (
                  <div key={achievement.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{achievement.name}</h4>
                      <span className="text-xs text-gray-500">{achievement.date}</span>
                    </div>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
