import React from 'react'

function About() {
  return (
    <div className='h-[60vh] w-screen flex justify-center items-center ' id='about' >
        <div className='h-[60vh] w-screen  flex justify-around items-center '>
          <div className='h-[60vh] w-[80%]  flex flex-col justify-around'>
            
          <div className='h-[50vh] w-full  flex justify-around items-center rounded-lg bg-slate-50 border-t-2 border-b-2 border-slate-400'>
            <h1 className='text-[2.5vw] font-bold font-poppins bg-slate-800 text-white rounded-full h-[30vh] w-[17vw]  flex flex-col justify-center items-left pl-[1.7vw]'><span className='text-left'>Why</span> <span>report.ai ??</span></h1>
            <p className='text-[1.4vw] w-[70%] drop-shadow-lg '>This project is a feedback system for educational institutions that collects and analyzes  feedback to give organizer or teacher useful insights. It helps identify strengths and areas for improvement, making process more effective. By structuring feedback in a clear, data-driven way, it ensures a better learning experience for students.</p>
          </div>
          </div>
          
        </div>

    </div>
  )
}

export default About