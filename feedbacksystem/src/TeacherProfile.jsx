import React, { useState } from 'react';

const FeedbackForm = () => {
  const [averageFeedback] = useState(Array(10).fill(0.00));

  return (
    <div className="p-4 h-full pl-[10%] pr-[10%]">
      <div className="grid grid-cols-4 gap-y-4 place-items-center">
        {averageFeedback.map((avg, index) => (
          <div key={index} className="bg-slate-100 pl-2 pr-2 rounded-3xl shadow h-[270px] w-[250px] flex flex-col items-center justify-around">
            <h3 className="text-[25px] font-semibold flex">Question {index + 1}</h3>
            <p className="text-[40px] w-[98%] h-[70%] bg-slate-200 rounded-3xl flex justify-center items-center font-bold">
              {avg.toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedbackForm;