import React from "react";
// import { Star } from "lucide-react";
import lake from "../assets/img/lake.jpg";
import night from "../assets/img/night.jpg";
import yoga from "../assets/img/yoga.jpg";

const Destinations = () => {
  return (
    <section className="max-w-[1200px] w-[90%] mx-auto text-center my-10">
      <p className="text-yellow-500 mb-2">по версии отдыхающих</p>
      <h2 className="text-3xl font-bold mb-10">Популярные направления</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* 1-karta */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg">
          <img
            src={lake}
            alt="Озеро возле гор"
            className="w-full h-[350px] object-cover"
          />
          <div className="absolute top-3 right-3 bg-white bg-opacity-80 text-sm px-2 py-1 rounded-md flex items-center gap-1">
        
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-[#fdfdfd48] bg-opacity-50 text-white text-left p-4 flex justify-between items-end">
            <div>
              <h3 className="text-lg font-semibold">Озеро возле гор</h3>
              <p className="text-sm text-gray-200">романтическое приключение</p>
            </div>
            <span className="bg-[#fdfdfd48] bg-opacity-30 px-3 py-1 rounded-md text-sm">
              480 $
            </span>
          </div>
        </div>

        {/* 2-karta */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg">
          <img
            src={night}
            alt="Ночь в горах"
            className="w-full h-[350px] object-cover"
          />
          <div className="absolute top-3 right-3 bg-white bg-opacity-80 text-sm px-2 py-1 rounded-md flex items-center gap-1">
          
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-[#fdfdfd48] bg-opacity-50 text-white text-left p-4 flex justify-between items-end">
            <div>
              <h3 className="text-lg font-semibold">Ночь в горах</h3>
              <p className="text-sm text-gray-200">в компании друзей</p>
            </div>
            <span className="bg-[#fdfdfd48] bg-opacity-30 px-3 py-1 rounded-md text-sm">
              500 $
            </span>
          </div>
        </div>

        {/* 3-karta */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg">
          <img
            src={yoga}
            alt="Йога в горах"
            className="w-full h-[350px] object-cover"
          />
          <div className="absolute top-3 right-3 bg-white bg-opacity-80 text-sm px-2 py-1 rounded-md flex items-center gap-1">
           
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-[#fdfdfd48] bg-opacity-50 text-white text-left p-4 flex justify-between items-end">
            <div>
              <h3 className="text-lg font-semibold">Йога в горах</h3>
              <p className="text-sm text-gray-200">для тех, кто заботится о себе</p>
            </div>
            <span className="bg-[#fdfdfd48] bg-opacity-30 px-3 py-1 rounded-md text-sm">
              230 $
            </span>
          </div>
        </div>
      </div>

      <button className="mt-10 bg-green-900 text-white px-6 py-3 rounded-md hover:bg-green-800 transition">
        Рейтинг направлений
      </button>
    </section>
  );
};

export default Destinations;
