import React from 'react'
import aboutus from '../assets/img/photo.png'

const About_us = () => {
  return (
 <section className='bg-[#fdfdfd] py-2'>
       <div className="max-w-[1200px] w-[90%] mx-auto my-10">
      <div className="flex items-center justify-between gap-8">
        
        <div className="w-full md:w-1/2">
          <img src={aboutus} alt="about us" className="rounded-xl   h-auto object-cover" />
        </div>

        <div className="w-full md:w-1/2 space-y-4">
          <p className="font-normal text-2xl text-[#f2be22]">
            о нашем походе
          </p>

          <h3 className="font-extrabold text-[32px] leading-[1.2] text-[#18121e]">
            Исследуйте все горные массивы<br />мира вместе с нами
          </h3>

          <p className="font-normal text-lg text-[#18121e]">
            Его корни уходят в один фрагмент классической латыни 45 года н.э.,
            то есть более двух тысячелетий назад. Ричард МакКлинток, профессор
            латыни из колледжа Hampden-Sydney, штат Вирджиния, взял одно из самых
            странных слов в Lorem Ipsum — "consectetur" и занялся его поисками в
            классической латинской литературе.
          </p>

          <button className="rounded w-[200px] bg-[#1a3e3e] h-[52px] px-9 py-4 hover:bg-[#e5ac12] text-white font-semibold transition-all duration-300">
            Программа тура
          </button>
        </div>
      </div>
    </div>
 </section>
  )
}

export default About_us
