import React from 'react'
import blog1 from '../assets/img/blog1.png'
import blog2 from '../assets/img/blog2.png'
import blog3 from '../assets/img/blog3.png'
import blog4 from '../assets/img/blog4.png'
const Blog = () => {
  return (
    <div>
        <div className='bg-[#f3f5f4] py-1'>
            <section className="max-w-[1200px] w-[90%] mx-auto my-10 ">
            <p className='font-normal text-2xl leading-[0.83333] text-[#f2be22] text-center'>делимся впечатлениями</p>
            <h3 className='font-extrabold text-[32px] leading-[1.2] text-center text-[#18121e] py-2'>Блог о путешествиях</h3>
            <div className="flex items-center justify-between py-5">
                <div className="flex items-center justify-between bg-[#fdfdfd] w-[580px] h-[312px] p-4 rounded-[10px]">
                    <div>
                        <img src={blog1} alt="blog1" />
                    </div>
                    <div>
                        <h4 className='font-bold text-2xl leading-[1.33333] text-[#18121e] '>Красивая Италия, какая<br></br> она в реальности?</h4>
                        <p className='font-normal text-sm leading-[1.42857] text-[#18121e] w-75 py-9'>Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.</p>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className='font-bold text-sm leading-[1.42857] text-[#f2be22]'>01/04/2023</p>
                            </div>
                            <div>
                                <p className='font-bold text-sm leading-[1.42857] text-[#1a3e3e]'>читать статью</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-between bg-[#fdfdfd] w-[580px] h-[312px] p-4 rounded-[10px]"> 
                    <div>
                        <img src={blog2} alt="blog2" />
                    </div>
                     <div>
                        <h4 className='font-bold text-2xl leading-[1.33333] text-[#18121e] '>Долой сомнения! Весь<br></br> мир открыт для вас!</h4>
                        <p className='font-normal text-sm leading-[1.42857] text-[#18121e] w-75 py-9'>Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих услa</p>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className='font-bold text-sm leading-[1.42857] text-[#f2be22]'>01/04/2023</p>
                            </div>
                            <div>
                                <p className='font-bold text-sm leading-[1.42857] text-[#1a3e3e]'>читать статью</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
             <div className="flex items-center justify-between py-5">
                <div className="flex items-center justify-between bg-[#fdfdfd] w-[580px] h-[312px] p-4 rounded-[10px]">
                    <div>
                        <img src={blog3} alt="blog3" />
                    </div>
                    <div>
                        <h4 className='font-bold text-2xl leading-[1.33333] text-[#18121e] '>Как подготовиться к <br></br>путешествию в<br></br> одиночку? </h4>
                        <p className='font-normal text-sm leading-[1.42857] text-[#18121e] w-75 py-9'>Для современного мира базовый вектор развития предполагает.</p>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className='font-bold text-sm leading-[1.42857] text-[#f2be22]'>01/04/2023</p>
                            </div>
                            <div>
                                <p className='font-bold text-sm leading-[1.42857] text-[#1a3e3e]'>читать статью</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-between bg-[#fdfdfd] w-[580px] h-[312px] p-4 rounded-[10px]"> 
                    <div>
                        <img src={blog4} alt="blog4" />
                    </div>
                     <div>
                        <h4 className='font-bold text-2xl leading-[1.33333] text-[#18121e] '>Индия ... летим?</h4>
                        <p className='font-normal text-sm leading-[1.42857] text-[#18121e] w-75 py-9'>Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих услa</p>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className='font-bold text-sm leading-[1.42857] text-[#f2be22]'>01/04/2023</p>
                            </div>
                            <div>
                                <p className='font-bold text-sm leading-[1.42857] text-[#1a3e3e]'>читать статью</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </div>
    </div>
  )
}

export default Blog