import React, { useEffect } from 'react';
import { Award, Trophy, BarChart3, Users, Star } from 'lucide-react';
import { useStore } from '../store';

const Achievements: React.FC = () => {
  const { achievements, badges, loadAchievements, loadBadges } = useStore();

  useEffect(() => {
    loadAchievements();
    loadBadges();
  }, [loadAchievements, loadBadges]);

  // Sample leaderboard data
  const leaderboard = [
    { rank: 1, name: '张三', points: 1200, badges: 8 },
    { rank: 2, name: '李四', points: 950, badges: 6 },
    { rank: 3, name: '王五', points: 820, badges: 5 },
    { rank: 4, name: '赵六', points: 780, badges: 4 },
    { rank: 5, name: '钱七', points: 650, badges: 3 },
  ];

  // Sample progress data
  const progress = [
    { course: 'Python基础', completed: 80 },
    { course: '数据分析基础', completed: 50 },
    { course: '数据可视化', completed: 30 },
    { course: '商务数据分析', completed: 10 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">成就系统</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Badges */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-semibold mb-6 flex items-center">
                <Award size={20} className="mr-2" />
                我的徽章
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {badges.map((badge) => (
                  <div key={badge.id} className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-2">
                      <Award size={32} className="text-amber-500" />
                    </div>
                    <span className="text-sm font-medium text-center">{badge.name}</span>
                    <span className="text-xs text-gray-500 text-center">{badge.description}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center">
                <BarChart3 size={20} className="mr-2" />
                学习进度
              </h2>
              <div className="space-y-4">
                {progress.map((item) => (
                  <div key={item.course}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{item.course}</span>
                      <span className="text-sm text-gray-500">{item.completed}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${item.completed}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center">
                <Trophy size={20} className="mr-2" />
                排行榜
              </h2>
              <div className="space-y-4">
                {leaderboard.map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${index < 3 ? 'bg-amber-100 text-amber-600 font-bold' : 'bg-gray-100 text-gray-600'}`}>
                        {user.rank}
                      </div>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-xs text-gray-500 flex items-center">
                          <Star size={12} className="text-yellow-500 mr-1" />
                          {user.points} 积分
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Award size={16} className="text-amber-500 mr-1" />
                      <span className="text-sm">{user.badges}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center mr-3">
                      6
                    </div>
                    <div>
                      <div className="font-medium">你</div>
                      <div className="text-xs text-gray-500 flex items-center">
                        <Star size={12} className="text-yellow-500 mr-1" />
                        520 积分
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Award size={16} className="text-amber-500 mr-1" />
                    <span className="text-sm">2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;
