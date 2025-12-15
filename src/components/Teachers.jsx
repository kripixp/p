import React from 'react';
import ekaterinaPhoto from '../assets/rr.svg';
import dmitriPhoto from '../assets/tp.svg';
import sergPhoto from '../assets/tt.svg';

const Teachers = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        
        {/* Первый преподаватель */}
        <div className="max-w-3xl mx-auto mb-14 flex items-start gap-6">
          <div className="flex-shrink-0 w-24 h-24 rounded-full overflow-hidden bg-gray-100">
            <img 
              src={ekaterinaPhoto} 
              alt="Екатерина Волкова"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-black mb-4">
              Екатерина Волкова
            </h3>
            
            <div className="flex">
              <span className="text-gray-800 mr-3 text-lg">-</span>
              <p className="text-gray-800 text-lg">
                Верно, что дизайн — это язык, на котором говорит будущее
              </p>
            </div>
          </div>
        </div>
        
        {/* Второй преподаватель */}
        <div className="max-w-3xl mx-auto mb-14 flex items-start gap-6">
          <div className="flex-shrink-0 w-24 h-24 rounded-full overflow-hidden bg-gray-100">
            <img 
              src={dmitriPhoto} 
              alt="Дмитрий Карпов"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-black mb-4">
              Дмитрий Карпов
            </h3>
            
            <div className="flex">
              <span className="text-gray-800 mr-3 text-lg">-</span>
              <p className="text-gray-800 text-lg">
                Обучил 300+ студентов основам фронтенда — 85% нашли работу в первый год
              </p>
            </div>
          </div>
        </div>
        
        {/* Третий преподаватель */}
        <div className="max-w-3xl mx-auto mb-14 flex items-start gap-6">
          <div className="flex-shrink-0 w-24 h-24 rounded-full overflow-hidden bg-gray-100">
            <img 
              src={sergPhoto} 
              alt="Сергей Громов"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-black mb-4">
              Сергей Громов
            </h3>
            
            <div className="flex">
              <span className="text-gray-800 mr-3 text-lg">-</span>
              <p className="text-gray-800 text-lg">
                Эксперт по Python и Data Science, 500+ часов менторства
              </p>
            </div>
          </div>
        </div>
        
        {/* Кнопка "Больше" */}
        <div className="text-center mt-8">
          <button className="text-gray-800 hover:text-black border border-gray-300 hover:border-gray-500 py-3 px-16 rounded font-medium transition-colors duration-200">
            Больше
          </button>
        </div>
        
      </div>
    </section>
  );
};

export default Teachers;