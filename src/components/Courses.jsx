import React from 'react';

const Courses = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Курс 1 */}
          <div className="border border-gray-200 rounded-lg p-8 flex flex-col h-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Python-разработчик
            </h3>
            
            <p className="text-gray-700 mb-8 leading-relaxed flex-grow">
              Освойте востребованный язык программирования и станьте разработчиком за 8 месяцев. 
              Курс подойдёт как новичкам, так и тем, кто хочет систематизировать знания.
            </p>
            
            <div className="mb-8">
              <div className="flex items-baseline mb-2">
                <span className="text-3xl font-bold text-gray-900">5555P</span>
                <span className="text-gray-600 ml-2">/ мос.</span>
              </div>
              <div className="text-gray-700">
                Рассрочка на 12 месяцев
              </div>
            </div>
            
            <button className="mt-auto w-full bg-gray-900 hover:bg-black text-white py-3.5 rounded font-medium transition-colors duration-200">
              Оформить
            </button>
          </div>
          
          {/* Курс 2 */}
          <div className="border border-gray-200 rounded-lg p-8 flex flex-col h-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Графический дизайнер
            </h3>
            
            <p className="text-gray-700 mb-8 leading-relaxed flex-grow">
              Освойте профессию веб-дизайнера за 8 месяцев и начните создавать стильные, удобные 
              и функциональные цифровые продукты. Курс подходит как для новичков, так и для тех, 
              кто хочет систематизировать знания.
            </p>
            
            <div className="mb-8">
              <div className="flex items-baseline mb-2">
                <span className="text-3xl font-bold text-gray-900">5555P</span>
                <span className="text-gray-600 ml-2">/ мос.</span>
              </div>
              <div className="text-gray-700">
                Рассрочка на 12 месяцев
              </div>
            </div>
            
            <button className="mt-auto w-full bg-gray-900 hover:bg-black text-white py-3.5 rounded font-medium transition-colors duration-200">
              Оформить
            </button>
          </div>
        </div>
        
        {/* Кнопка "Больше" */}
        <div className="text-center mt-16">
          <button className="text-gray-800 hover:text-black py-3 px-14 border border-gray-300 hover:border-gray-400 rounded font-medium transition-colors duration-200">
            Больше
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;