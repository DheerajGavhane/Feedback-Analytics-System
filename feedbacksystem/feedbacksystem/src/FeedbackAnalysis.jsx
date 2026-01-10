import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const FeedbackAnalysis = () => {
  const { formId } = useParams();
  const [analysisData, setAnalysisData] = useState(null);

  useEffect(() => {
    if (!formId) {
      console.error("No formId found. Skipping API request.");
      return;
    }
  
    const fetchAnalysis = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No auth token found. Redirecting to login...");
        return;
      }
  
      try {
        const response = await axios.get(`http://localhost:8000/api/teacher/feedback_analysis/${formId}/`, {
          headers: { Authorization: `Token ${token}` },
        });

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

  // Define category colors
  const categoryColors = {
    "Teaching Methodology": "bg-purple-200 text-purple-800",
    "Course Content": "bg-blue-200 text-blue-800",
    "Infrastructure Issues": "bg-orange-200 text-orange-800",
    "General Inquiry": "bg-gray-200 text-gray-800"
  };

  return (
    <div className="pt-0 h-screen flex ">
      {/* Left Section (Scrollable MCQ Analysis) */}
      <div className="w-[40%] grid grid-cols-1 gap-y-4 place-items-center overflow-y-auto h-full ">
        <h2 className="text-3xl font-bold text-center mb-6 h-14 bg-slate-100 w-full border-y-2 shadow-lg flex items-center justify-center sticky top-0">
        {analysisData.form_title} - Feedback Analysis
        </h2>
    {analysisData.analysis.map((item, index) => (
      item.question_type === "MCQ" && (
        <div key={index} className="bg-[#f4d35e] shadow-lg p-4 rounded-xl  h-[27vh] w-[30vw] flex items-center justify-around">
          <h3 className="text-[18px] font-semibold text-center">{item.question}</h3>
          <p className="text-[40px] w-[50%] h-[50%] bg-slate-200 rounded-3xl flex justify-center items-center font-bold">
            {item.average_rating ? item.average_rating.toFixed(2) : "N/A"}
          </p>
        </div>
      )
    ))}
  </div>

  {/* Right Section (Fixed Summary) */}
  <div className=" w-[60%] p-6 pt-0 overflow-y-auto h-full">
    <h3 className="text-[1.8vw] font-bold mb-2 text-center h-14 flex items-center justify-center"><strong className="underline">Summary</strong></h3>
    {analysisData.analysis.map((item, index) => (
      item.comments.length > 0 && (
        <div key={index} className="mb-6">
          <h4 className="font-semibold text-[1.3vw] p-4 pl-0">{item.question}</h4>

          <div className="flex justify-between items-center w-full">
            {item.category && (
              <div className={`text-[1.3vw] p-2 h-[10vh] w-[20vw] flex items-center justify-center rounded-md mb-2 font-semibold  ${categoryColors[item.category] || "bg-gray-200 text-gray-800"}`}>
                <strong>Category : </strong> {item.category}
              </div>
            )}
            {item.sentiment && (
              <div className={`text-[1.3vw] flex items-center justify-center p-2 h-[10vh] w-[20vw] rounded-md mb-2 font-semibold ${
                item.sentiment.label === "POSITIVE" ? "bg-green-200 text-green-800" :
                item.sentiment.label === "NEGATIVE" ? "bg-red-200 text-red-800" :
                "bg-yellow-200 text-yellow-800"
              }`}>
                <strong>Sentiment :</strong> {item.sentiment.label} ({(item.sentiment.score * 100).toFixed(1)}%)
              </div>
            )}
          </div>

          {item.summary && (
            <div className="bg-[#f8ae9da8] rounded-md mb-4 p-6 min-h-[30vh] text-[1.2vw]">
              <strong className="text-[1.4vw]">Summarized Feedback: <br /></strong> {item.summary}
            </div>
          )}

          <div className="text-[1.2vw] min-h-[30vh] bg-gray-100 p-4 rounded-md">
            <h2 className="font-bold text-[1.4vw]"><strong>Comments : </strong></h2>
            <div className="space-y-2">
            {item.comments.map((comment, i) => (
            <div key={i} className=" p-2 rounded-md">{comment}</div>
          ))}
          </div>
          </div>
        </div>
      )
    ))}
  </div>
</div>

  );
};

export default FeedbackAnalysis;
