import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, LogIn, BookOpen, Trophy, UserPlus } from 'lucide-react';
import { useStore } from '../store';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { user, signOut, loadUser } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-blue-500 text-white p-2 rounded-lg">
              <BookOpen size={24} />
            </div>
            <span className="text-xl font-bold text-gray-800">DataLearn</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-500 transition-colors">首页</Link>
            <Link to="/courses" className="text-gray-700 hover:text-blue-500 transition-colors">课程</Link>
            <Link to="/practice" className="text-gray-700 hover:text-blue-500 transition-colors">练习</Link>
            <Link to="/achievements" className="text-gray-700 hover:text-blue-500 transition-colors">成就</Link>
            
            {/* User Menu */}
            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 text-gray-700 hover:text-blue-500 transition-colors">
                  <User size={20} />
                  <span>{user.name || user.email}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 z-50 hidden group-hover:block">
                  <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 transition-colors">个人资料</Link>
                  <button onClick={handleSignOut} className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 transition-colors flex items-center space-x-2">
                    <LogOut size={16} />
                    <span>退出登录</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-blue-500 transition-colors flex items-center space-x-1">
                  <LogIn size={16} />
                  <span>登录</span>
                </Link>
                <Link to="/register" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-1">
                  <UserPlus size={16} />
                  <span>注册</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-700" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-700 hover:text-blue-500 transition-colors" onClick={() => setIsOpen(false)}>首页</Link>
              <Link to="/courses" className="text-gray-700 hover:text-blue-500 transition-colors" onClick={() => setIsOpen(false)}>课程</Link>
              <Link to="/practice" className="text-gray-700 hover:text-blue-500 transition-colors" onClick={() => setIsOpen(false)}>练习</Link>
              <Link to="/achievements" className="text-gray-700 hover:text-blue-500 transition-colors" onClick={() => setIsOpen(false)}>成就</Link>
              
              {user ? (
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2 mb-4">
                    <User size={20} />
                    <span>{user.name || user.email}</span>
                  </div>
                  <Link to="/profile" className="block py-2 text-gray-700 hover:text-blue-500 transition-colors" onClick={() => setIsOpen(false)}>个人资料</Link>
                  <button onClick={async () => {
                    await handleSignOut();
                    setIsOpen(false);
                  }} className="w-full text-left py-2 text-gray-700 hover:text-blue-500 transition-colors flex items-center space-x-2">
                    <LogOut size={16} />
                    <span>退出登录</span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                  <Link to="/login" className="text-gray-700 hover:text-blue-500 transition-colors flex items-center space-x-1" onClick={() => setIsOpen(false)}>
                    <LogIn size={16} />
                    <span>登录</span>
                  </Link>
                  <Link to="/register" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-1" onClick={() => setIsOpen(false)}>
                    <UserPlus size={16} />
                    <span>注册</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
