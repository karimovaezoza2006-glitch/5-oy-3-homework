import React from "react";
import telegram from "../assets/img/telegram.svg";
import wk from "../assets/img/wk.svg";
import pinterest from "../assets/img/pinterest.svg";
import yoga from "../assets/img/skype.svg";
const Footer = () => {
  return (
    <footer className="bg-[#1d4b47] text-white">
      {/* Yuqori qism */}
      <div className="max-w-[1200px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Kompaniya ma'lumotlari */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Компания «РумиТибет»</h3>
          <p className="text-sm text-gray-300 mb-4 leading-relaxed">
            Его корни уходят в один фрагмент классической латыни 45 года н.э.,
            то есть более двух тысячелетий назад. Ричард МакКлинток, профессор
            латыни из компании Hampden-Sydney.
          </p>
          <p className="text-sm text-gray-300 mb-1">info@domain.com</p>
          <p className="text-sm text-gray-300 mb-4">+7 (123) 456-78-90</p>
          <div className="flex space-x-4 mt-2">
            <img src={telegram}/>
            <img src={wk}/>
            <img src={pinterest}/>
            <img src={yoga}/>
          </div>
        </div>

        {/* Xizmatlar */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Наши услуги</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Туры по горным районам</li>
            <li>Зимние походы в горы</li>
            <li>Посещение храмов в горах</li>
            <li>Экстремальные виды туризма</li>
            <li>Походы в джунглях Амазонии</li>
            <li>Поездки в Африку</li>
          </ul>
        </div>

        {/* Muhim ma'lumotlar */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Важно для путешествий</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Как собраться в дальний поход?</li>
            <li>Жизненно важные предметы для похода</li>
            <li>Медицинская страховка, гарантия безопасности</li>
            <li>Если вы врач — заполните сюда</li>
          </ul>
        </div>
      </div>

      {/* Pastki qism — qora fonli bo‘lim */}
      <div className="bg-[#111c1c] py-4">
        <div className="max-w-[1300px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>ИП Константинополиский К.К., 2023</p>
          <a href="#" className="hover:text-white underline mt-2 md:mt-0">
            Политика обработки персональных данных
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
