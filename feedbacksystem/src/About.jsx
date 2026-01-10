import React from 'react'

function About() {
  return (
    <div className='h-[60vh] w-screen flex justify-center items-center' id='about'>
      <div className='h-[60vh] w-screen flex justify-around items-center px-4 md:px-0'>
        <div className='h-[60vh] w-full md:w-[80%] flex flex-col justify-around'>
          <div className='h-auto md:h-[50vh] w-full flex flex-col md:flex-row justify-around items-center rounded-lg bg-slate-50 border-t-2 border-b-2 border-slate-400 p-4 '>
            <h1 className='text-[6vw] md:text-[2.2vw] font-bold font-mono bg-slate-800 text-white rounded-full h-[20vh] md:h-[30vh] w-[50vw] md:w-[17vw] flex flex-col justify-center items-left pl-4 md:pl-[1.7vw] text-center md:text-left  '>
              <span>Why</span> <span >report.ai ??</span>
            </h1>
            <p className='text-xl mt-10 md:text-[1.4vw] w-full md:w-[70%] drop-shadow-lg text-center md:text-left'>
              This project is a feedback system for educational institutions that collects and analyzes feedback to give organizers or teachers useful insights. It helps identify strengths and areas for improvement, making the process more effective. By structuring feedback in a clear, data-driven way, it ensures a better learning experience for students.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About