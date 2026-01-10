import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const FeedbackAnalysis = () => {
  const { formId } = useParams();
  const [analysisData, setAnalysisData] = useState(null);

  useEffect(() => {
    console.log("Form ID:", formId); // Debugging log
    if (!formId) {
      console.error("No formId found. Skipping API request.");
      return; // Prevent API call if formId is missing
    }
  
    const fetchAnalysis = async () => {
      const token = localStorage.getItem("token");
      console.log("Token being used:", token); // Debugging log
  
      if (!token) {
        console.error("No auth token found. Redirecting to login...");
        return;
      }
  
      try {
        console.log(`Fetching data from: http://localhost:8000/api/teacher/feedback_analysis/${formId}/`);
  
        const response = await axios.get(`http://localhost:8000/api/teacher/feedback_analysis/${formId}/`, {
          headers: { Authorization: `Token ${token}` },
        });
  
        console.log("API Response:", response.data);
        setAnalysisData(response.data);
      } catch (error) {
        console.error("Error fetching feedback analysis:", error);
        if (error.response && error.response.status === 401) {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }
      }
    };
  
    fetchAnalysis();
  }, [formId]);
  

  if (!analysisData) {
    return <p className="text-center mt-10">Loading feedback analysis...</p>;
  }

  return (
    <div className="p-4 h-full pl-[10%] pr-[10%]">
      <h2 className="text-2xl font-bold text-center mb-6">{analysisData.form_title} - Feedback Analysis</h2>
      
      {/* Display MCQ Question Analysis */}
      <div className="grid grid-cols-4 gap-y-4 place-items-center">
        {analysisData.analysis.map((item, index) => (
          item.question_type === "MCQ" && (
            <div key={index} className="bg-slate-100 p-4 rounded-3xl shadow h-[270px] w-[250px] flex flex-col items-center justify-around">
              <h3 className="text-[18px] font-semibold text-center">{item.question}</h3>
              <p className="text-[40px] w-[98%] h-[70%] bg-slate-200 rounded-3xl flex justify-center items-center font-bold">
                {item.average_rating.toFixed(2)}
              </p>
            </div>
          )
        ))}
      </div>

      {/* Display Comments for Short/Long Answer Questions */}
      <div className="mt-10">
        <h3 className="text-xl font-bold mb-4">Student Comments</h3>
        {analysisData.analysis.map((item, index) => (
          item.comments.length > 0 && (
            <div key={index} className="mb-6">
              <h4 className="font-semibold">{item.question}</h4>
              <ul className="list-disc ml-6 text-gray-700">
                {item.comments.map((comment, i) => (
                  <li key={i} className="bg-gray-100 p-2 rounded-md my-1">{comment}</li>
                ))}
              </ul>
            </div>
          )
        ))}
      </div>
    </div>
  );
};

export default FeedbackAnalysis;
