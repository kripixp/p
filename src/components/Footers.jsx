import React from 'react';

const Footers = () => {
  return (
<footer className="bg-black text-white p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Контакты в строку на десктопе */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div className="space-y-2">
            <div className="text-2xl font-bold">8 (800) 600-78-47</div>
            <div className="text-gray-400 text-sm">
              Выпросы по покупке, оплате и содержанию курсов
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-2xl font-bold">HELLO@PODDE.RU</div>
            <div className="text-gray-400 text-sm">
              Выпросы по учебному процессу, если вы уже проходите курс
            </div>
          </div>
        </div>

        {/* Куки уведомление */}
        <div className="mb-6">
          <p className="text-gray-500 text-sm leading-relaxed border-l-4 border-gray-700 pl-4 py-2">
            Мы используем файлы сюжет, для первоначальной сервисной и повышения удобства пользования сайтом. 
            Если вы не согласны на их использование, поменяйте настройки бархара.
          </p>
        </div>

        {/* Копирайт */}
        <div className="border-t border-gray-800 pt-4">
          <div className="text-gray-600 text-center text-sm">
            ©Код Успеха, 2025
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footers;