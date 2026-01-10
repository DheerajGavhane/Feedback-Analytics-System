import React from 'react';
import { useNavigate } from 'react-router-dom';

function Hero() {
  const navigate = useNavigate();

  return (
    <div className='h-[91vh] font-[suse]'>
      
      <div className='w-screen h-screen '>
        <div className='h-[calc(100vh-3.5rem)] w-[90%] ml-[5%] p-2 font-[suse] flex flex-col justify-center items-center'>
          <div className='h-[55vh] w-full flex flex-col justify-center items-center'>
            <h1 className='text-4xl md:text-[3.8rem] md:leading-tight text-center font-bold font-[poppins]  '>
              <p className='drop-shadow-lg '>Your Partner in <br /> Feedback-Driven <span className='bg-gradient-to-r from-black via-purple-500 to-pink-500 bg-clip-text text-transparent'>Excellence</span>.</p>
            </h1>
            <h2 className='text-center text-xl'>
              Enhancing decision-making and <br /> outcomes  with actionable insights from real-time feedback analysis.
            </h2>

            <button
              className='bg-yellow-400 py-3 px-4 rounded-3xl font-bold shadow-md transform hover:scale-95 transition-transform duration-300 mt-[5vh] drop-shadow-lg'
              onClick={() => navigate('/Login')}>Log In</button>
          </div>

          <div className='h-[23vh] w-[27vh] bg-[#fefae0] border-2 rounded-lg shadow-md flex flex-col items-center justify-around absolute top-[20vh] left-[2vw] rotate-[4deg] transform hover:scale-110 transition-transform duration-300 hidden sm:flex'>
            <div className='h-[2.9vw] w-[2.9vw] bg-[url("public/face1.png")] bg-center bg-cover rounded-full'></div>
            <div className='text-center text-sm'>
              <p>This platform made my work so easy!</p>
            </div>
          </div>

          <div className='h-[23vh] w-[27vh] bg-[#809bce62] border-2 rounded-lg shadow-md flex flex-col items-center justify-around absolute top-[44vh] left-[6vw] rotate-[-4deg] transform hover:scale-110 transition-transform duration-300 hidden sm:flex'>
            <div className='h-[2.9vw] w-[2.9vw] bg-[url("public/face2.png")] bg-center bg-cover rounded-full'></div>
            <div className='text-center  text-sm'>
              <p >A game-changer! Simple, fast, and efficient.</p>
            </div>
          </div>

          <div className='h-[23vh] w-[27vh] bg-[#f5cac3] border-2 rounded-lg shadow-md flex flex-col items-center justify-around absolute top-[70vh] left-[3vw] rotate-[3deg] transform hover:scale-110 transition-transform duration-300 hidden sm:flex'>
            <div className='h-[2.9vw] w-[2.9vw] bg-[url("public/face3.png")] bg-center bg-cover rounded-full'></div>
            <div className='text-center  text-sm'>
              <p>Smooth and hassle-free. Exactly what I needed!</p>
            </div>
          </div>

          <div className='h-[23vh] w-[27vh] bg-[#b7e4c7] border-2 rounded-lg shadow-md flex flex-col items-center justify-around absolute top-[20vh] right-[5vw] rotate-[4deg] transform hover:scale-110 transition-transform duration-300 hidden sm:flex'>
            <div className='h-[2.9vw] w-[2.9vw] bg-[url("public/face4.png")] bg-center bg-cover rounded-full'></div>
            <div className='text-center  text-sm'>
              <p>Highly satisfied!</p>
            </div>
          </div>

          <div className='h-[23vh] w-[27vh] bg-[#bad7f2] border-2 rounded-lg shadow-md flex flex-col items-center justify-around absolute top-[55vh] right-[4vw] rotate-[-5deg] transform hover:scale-110 transition-transform duration-300 hidden sm:flex'>
            <div className='h-[2.9vw] w-[2.9vw] bg-[url("public/face5.png")] bg-center bg-cover rounded-full'></div>
            <div className='text-center  text-sm'>
              <p>Good concept, but needs better speed and responsiveness.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;