import React from 'react';

const Headers = () => {
  return (
    <div className="bg-white text-black py-4">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Логотип */}
          <div className="text-lg">
            <span className="font-bold">Koд</span>
            <span>Успеха</span>
          </div>
          
          {/* Навигация */}
          <div className="hidden md:flex items-center gap-6">
            <span className="text-gray-600 hover:text-black cursor-pointer">Главная</span>
            <span className="text-gray-600 hover:text-black cursor-pointer">Ошибка</span>
            <span className="text-gray-600 hover:text-black cursor-pointer">Каталог Курсов</span>
            <span className="text-gray-600 hover:text-black cursor-pointer">Преподаватель</span>
            <span className="text-gray-600 hover:text-black cursor-pointer">Связь с Нами</span>
          </div>
          
          {/* Кнопка */}
          <button className="text-gray-700 border border-gray-300 hover:border-gray-400 px-4 py-1.5 text-sm rounded">
            Войти
          </button>
        </div>
      </div>
    </div>
  );
};

export default Headers;
