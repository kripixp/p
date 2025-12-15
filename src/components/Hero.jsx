import React from 'react';
import schoolImage from '../assets/trt.svg';

const Hero = () => {
    return (
        <div className="bg-white py-16">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    
                    <div className="lg:w-1/2">
                        <h1 className="text-4xl font-semibold text-gray-900 mb-6">
                            О нашей онлайн-школе
                        </h1>
                        
                        <p className="text-gray-700 text-lg mb-10">
                            Мы создаём образование будущего – доступное, практико-ориентированное и вдохновляющее. 
                            Наша миссия – помочь каждому найти свой профессиональный путь и освоить все востребованные 
                            навыки, которые откроют двери к успешной карьере.
                        </p>
                        
                        <button className="text-white bg-gray-800 hover:bg-black px-8 py-3 rounded text-base font-medium transition duration-200">
                            Узнать больше
                        </button>
                    </div>
                    
                    <div className="lg:w-1/2 flex justify-center">
                        <img 
                            src={schoolImage} 
                            alt="Онлайн-школа" 
                            className="max-w-full h-auto max-h-[500px] object-contain"
                        />
                    </div>
                    
                </div>
            </div>
        </div>
    );
};

export default Hero;