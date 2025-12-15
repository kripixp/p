import React from 'react';

const ContactForm = () => {
  return (
<div className="min-h-screen bg-white p-6 flex items-center justify-center">
      <div className="max-w-lg w-full space-y-8">
        {/* Заголовок и описание */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-gray-900 leading-tight">
            Поможем решить все вопросы
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed">
            Если хотите больше узнать о нашей школе или не знаете, какую программу обучения выбрать, 
            оставьте заявку - и мы перезвоним
          </p>
        </div>

        {/* Разделительная линия */}
        <hr className="border-gray-300" />

        {/* Форма */}
        <div className="space-y-6">
          {/* Поле телефона */}
          <div>
            <div className="text-gray-900 font-medium mb-2">Телёфон</div>
            <input
              type="tel"
              className="w-full p-3 border-b border-gray-400 focus:border-black outline-none bg-transparent"
              placeholder="+7 (___) ___-__-__"
            />
          </div>

          {/* Поле email */}
          <div>
            <div className="text-gray-900 font-medium mb-2">Электронная почта</div>
            <input
              type="email"
              className="w-full p-3 border-b border-gray-400 focus:border-black outline-none bg-transparent"
              placeholder="example@mail.com"
            />
          </div>

          {/* Чекбокс */}
          <div className="flex items-start pt-2">
            <input
              type="checkbox"
              id="privacy"
              className="mt-1 h-5 w-5 text-black border-gray-400 rounded"
            />
            <label htmlFor="privacy" className="ml-3 text-gray-700">
              Я соглашаюсь на обработку персональных данных
            </label>
          </div>

          {/* Кнопка отправки */}
          <div className="pt-4">
            <button className="w-full bg-black hover:bg-gray-800 text-white font-medium py-4 rounded-md transition">
              Отправить
            </button>
            <p className="text-center text-gray-500 text-sm mt-3">
              Нажимая на кнопку я соглашаюсь с правилами платформы
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;