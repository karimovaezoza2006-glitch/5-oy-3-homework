import React from "react";
import logo from "../assets/img/logo.svg"; 

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[linear-gradient(to_right,#203A43,#2C5364,#0F2027)] shadow-lg backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between py-4 px-6 lg:px-12">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Rumtibet" className="h-8 md:h-10" />
          <span className="text-gray-100 text-sm md:text-base tracking-widest font-light">
            РУМТИБЕТ
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-gray-200 text-sm lg:text-base font-light">
          <a href="#" className="hover:text-white transition duration-300">
            Главная
          </a>
          <a href="#" className="hover:text-white transition duration-300">
            Про гида
          </a>
          <a href="#" className="hover:text-white transition duration-300">
            Программа тура
          </a>
          <a href="#" className="hover:text-white transition duration-300">
            Стоимость
          </a>
          <a href="#" className="hover:text-white transition duration-300">
            Блог
          </a>
          <a href="#" className="hover:text-white transition duration-300">
            Контакты
          </a>

          {/* Button */}
          <button className="ml-2 bg-white/10 border border-white/20 text-white px-5 py-2 rounded-md hover:bg-white/20 hover:border-white/40 transition duration-300">
            Консультация
          </button>
        </nav>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-white text-2xl cursor-pointer">
          ☰
        </div>
      </div>
    </header>
  );
};

export default Header;
