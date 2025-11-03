import React from 'react'
import photo1 from '../assets/img/card1.png'
import photo2 from '../assets/img/card2.png'
import photo3 from '../assets/img/card3.png'
import photo4 from '../assets/img/card4.png'
import photo5 from '../assets/img/card5.png'
import photo6 from '../assets/img/card6.png'
const Photo = () => {
  return (
    <div>
        <section className='bg-[#fdfdfd] py-2'>
            <div className="max-w-[1200px] w-[90%] mx-auto my-10 ">
            <p className='font-normal text-2xl leading-[0.83333] text-[#f2be22] text-center'>фото-отчет</p>
            <h2 className='font-extrabold text-[32px] leading-[1.2] text-center text-[#18121e] py-[15px]'>Делимся впечатлениями</h2>
            <div className="flex items-center justify-between">
                <img src={photo1} alt="photo1" />
                <img src={photo2} alt="photo2" />
                <img src={photo3} alt="photo3" />
            </div>
            <div className="flex items-center justify-between gap-8 py-[15px]">
                <img src={photo4} alt="photo4" />
                <img src={photo5} alt="photo5" />
                <img src={photo6} alt="photo6" />
            </div>
           <button className="rounded w-[200px] bg-[#1a3e3e] h-[52px] px-9 block mx-auto py-4 hover:bg-[#e5ac12]  text-white font-semibold transition-all duration-300">
            Наш pinterest
          </button>
        </div>
        </section>
    </div>
  )
}

export default Photo