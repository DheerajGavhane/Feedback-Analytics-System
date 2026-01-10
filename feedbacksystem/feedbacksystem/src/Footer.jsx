import React from 'react'

function Footer() {
  return (
    <div className='h-[30vh] w-screen  flex justify-between items-center bg-[#1b263b] text-white ] '>
        <div className='h-[30vh] w-[30%] flex justify-center items-center flex-col '>
            <h1 className='text-[2vw]'>Team</h1>
            <h1 className='text-[3vw]'>tech_minds</h1>
        </div>

        <div className='h-[30vh] w-[60%]  flex justify-center items-center  '>
            <div>
                {/* <h1 className='text-[2.5vw] font-bold font-poppins'>PS : T2K25B7</h1> */}
                {/* <p className='text-[1.4vw] w-[70%] '>  Design a system that collects and analyzes feedback on teachers from students and provides insights into performance and areas for improvement.</p> */}
                <h2 className='mt-[2vh] text-[1.4vw]'>Github :- link goes here</h2>
            </div>

        </div>

       
    </div>
  )
}

export default Footer