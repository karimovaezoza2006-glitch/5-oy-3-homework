import React from "react";
import guideIcon from "../assets/img/icon1.png";   // 1-icon
import safeIcon from "../assets/img/icon2.png";    // 2-icon
import priceIcon from "../assets/img/icon3.png";   // 3-icon
import img1 from "../assets/img/photo1.png";       
import img2 from "../assets/img/photo2.png";       
import img3 from "../assets/img/photo3.png";       
import img4 from "../assets/img/photo4.png";       

const ProgramSection = () => {
  return (
    <section className="bg-[#f5f8f6] py-16">
      <div className="max-w-[1200px] w-[90%] mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Chap tarafdagi matnlar */}
        <div>
          <p className="text-[#d4a449] uppercase tracking-wide mb-2">
            наше предложение
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1d1d1d] mb-4">
            Лучшие программы для тебя
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Его корни уходят в один фрагмент классической латыни 45 года н.э.,
            то есть более двух тысячелетий назад. Ричард МакКлинток, профессор
            латыни из колледжа.
          </p>

          {/* Uchta afzallik */}
          <div className="space-y-6 mb-8">
            <div className="flex items-start space-x-4">
              <img src={guideIcon} alt="guide" className="w-10 h-10" />
              <div>
                <h4 className="font-semibold text-[#1d1d1d]">Опытный гид</h4>
                <p className="text-gray-600 text-sm">
                  Для современного мира базовый вектор развития предполагает независимые способы реализации.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <img src={safeIcon} alt="safe" className="w-10 h-10" />
              <div>
                <h4 className="font-semibold text-[#1d1d1d]">Безопасный поход</h4>
                <p className="text-gray-600 text-sm">
                  Для современного мира базовый вектор развития предполагает независимые способы реализации.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <img src={priceIcon} alt="price" className="w-10 h-10" />
              <div>
                <h4 className="font-semibold text-[#1d1d1d]">Лояльные цены</h4>
                <p className="text-gray-600 text-sm">
                  Для современного мира базовый вектор развития предполагает независимые способы реализации.
                </p>
              </div>
            </div>
          </div>

          <button className="bg-[#1d4b47] text-white px-6 py-3 rounded-md hover:bg-[#153733] transition">
            Стоимость программ
          </button>
        </div>

        {/* O‘ng tarafdagi 4 ta rasm */}
        <div className="grid grid-cols-2 gap-4">
          <img src={img1} alt="program1" className="rounded-xl w-full h-full object-cover" />
          <img src={img2} alt="program2" className="rounded-xl w-full h-full object-cover" />
          <img src={img3} alt="program3" className="rounded-xl w-full h-full object-cover" />
          <img src={img4} alt="program4" className="rounded-xl w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
};

export default ProgramSection;
