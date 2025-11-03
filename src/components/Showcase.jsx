import React from "react";
import bgImage from "../assets/img/mountain.png"; // fon rasmi

const Showcase = () => {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex flex-col text-white max-w-[1550px]  mx-auto my-10 "
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 mt-auto mb-[22vh] px-6 md:px-0 text-center md:text-left max-w-5xl mx-auto">
        <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold leading-snug tracking-wide drop-shadow-lg">
          НАСЛАДИСЬ ПРОГУЛКОЙ В ГОРАХ
        </h1>
        <h2 className="text-xl md:text-3xl lg:text-4xl font-semibold mt-1 drop-shadow-md">
          С КОМАНДОЙ ЕДИНОМЫШЛЕННИКОВ
        </h2>
      </div>

      {/* Search Box */}
      <div className="relative z-10 mb-[10vh] w-full flex justify-center">
        <div className="bg-white/20 backdrop-blur-md rounded-xl shadow-lg flex flex-col md:flex-row gap-2 md:gap-4 p-4 md:p-5 w-[90%] md:w-[80%] lg:w-[70%]">
          {/* Location */}
          <div className="bg-white/20 rounded-md px-4 py-3 w-full md:w-1/4">
            <select
              className="bg-transparent text-white text-sm md:text-base outline-none w-full"
              defaultValue=""
            >
              <option value="" disabled>
                выберите из списка
              </option>
              <option value="alps">Альпы</option>
              <option value="ural">Урал</option>
              <option value="caucasus">Кавказ</option>
            </select>
          </div>

          {/* Date */}
          <div className="bg-white/20 rounded-md px-4 py-3 w-full md:w-1/4">
            <input
              type="text"
              placeholder="укажите диапазон"
              className="bg-transparent text-white placeholder-white text-sm md:text-base outline-none w-full"
            />
          </div>

          {/* Participants */}
          <div className="bg-white/20 rounded-md px-4 py-3 w-full md:w-1/4">
            <select
              className="bg-transparent text-white text-sm md:text-base outline-none w-full"
              defaultValue=""
            >
              <option value="" disabled>
                минимум 4 человека
              </option>
              <option value="4">4 человека</option>
              <option value="6">6 человек</option>
              <option value="10">10 человек</option>
            </select>
          </div>

          {/* Button */}
          <button className="bg-white text-gray-900 font-semibold rounded-md px-8 py-3 text-sm md:text-base hover:bg-gray-100 transition w-full md:w-auto">
            Найти программу
          </button>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
