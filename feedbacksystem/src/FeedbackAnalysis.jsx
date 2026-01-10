import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const FeedbackAnalysis = () => {
  const { formId } = useParams();
  const [analysisData, setAnalysisData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const reportRef = useRef();

  useEffect(() => {
    if (!formId) {
      setError("No form ID provided");
      setIsLoading(false);
      return;
    }

    const fetchAnalysis = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Authentication required");
        setIsLoading(false);
        window.location.href = "/login";
        return;
      }

      try {
        setIsLoading(true);
        const response = await axios.get(
          `http://localhost:8000/api/teacher/feedback_analysis/${formId}/`,
          {
            headers: { Authorization: `Token ${token}` },
          }
        );
        setAnalysisData(response.data);
      } catch (error) {
        console.error("Error fetching feedback analysis:", error);
        setError(error.response?.data?.error || "Failed to load feedback analysis");
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalysis();
  }, [formId]);

  const downloadPDF = async () => {
    if (!reportRef.current) return;
    
    try {
      const input = reportRef.current;
      const canvas = await html2canvas(input, {
        scale: 2,
        useCORS: true,
        logging: false,
        windowWidth: document.documentElement.offsetWidth,
        width: input.offsetWidth,
        height: input.offsetHeight,
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 190;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 10;

      pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight - 20;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`Feedback_Analysis_${analysisData?.form_title || 'Report'}.pdf`);
    } catch (err) {
      console.error("Error generating PDF:", err);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  const getSentimentColor = (sentiment) => {
    if (!sentiment) return "bg-gray-200 text-gray-800";
    const score = sentiment.score || 0;
    if (sentiment.label === "POSITIVE") return "bg-green-100 text-green-800";
    if (sentiment.label === "NEGATIVE") return "bg-red-100 text-red-800";
    if (score > 0.6) return "bg-green-100 text-green-800";
    if (score > 0.3) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  const categoryColors = {
    "Teaching Methodology": "bg-purple-100 text-purple-800 border-purple-300",
    "Course Content": "bg-blue-100 text-blue-800 border-blue-300",
    "Infrastructure": "bg-orange-100 text-orange-800 border-orange-300",
    "General": "bg-gray-100 text-gray-800 border-gray-300",
    "Faculty": "bg-indigo-100 text-indigo-800 border-indigo-300",
    default: "bg-gray-100 text-gray-800 border-gray-300"
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="inline-flex items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            <span className="ml-4 text-xl font-medium text-gray-700">Analyzing feedback...</span>
          </div>
          <p className="mt-4 text-gray-500 max-w-md mx-auto">
            We're processing the feedback data to provide you with meaningful insights.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-md w-full bg-white p-6 rounded-xl shadow-lg border border-red-200">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-10 w-10 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Error loading feedback</h3>
              <div className="mt-2 text-sm text-gray-600">
                <p>{error}</p>
              </div>
              <div className="mt-6">
                <button
                  onClick={() => window.location.href = "/"}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!analysisData) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center bg-white p-8 rounded-xl shadow-md max-w-md w-full">
          <svg className="h-16 w-16 text-gray-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-4 text-xl font-medium text-gray-900">No feedback data available</h3>
          <p className="mt-2 text-gray-600">There are no feedback responses to analyze for this form yet.</p>
          <div className="mt-6">
            <button
              onClick={() => window.location.href = "/"}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
            >
              <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white shadow-md">
        <div className="px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-gray-800">Feedback Analysis</h1>
            <p className="text-xs text-gray-500">{analysisData.form_title}</p>
          </div>
          <button
            onClick={downloadPDF}
            className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm flex items-center"
            aria-label="Download PDF"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            <span className="ml-1 text-sm font-medium hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Panel - MCQ Ratings */}
          <div className="w-full lg:w-2/5">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden sticky top-6 border border-gray-100">
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 text-white">
                <h2 className="text-xl font-bold text-center">MCQ Ratings</h2>
                <p className="text-xs text-blue-100 text-center mt-1">
                  Average ratings for each question
                </p>
              </div>

              <div className="p-4 space-y-4">
                {analysisData.analysis
                  .filter((item) => item.question_type === "MCQ")
                  .map((item, index) => (
                    <div
                      key={`mcq-${index}`}
                      className="bg-white rounded-lg border border-gray-200 hover:border-blue-300 p-4 shadow-sm hover:shadow-md transition-all duration-200"
                    >
                      <h3 className="font-semibold text-gray-800 mb-3">{item.question}</h3>
                      <div className="flex flex-col items-center">
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 shadow-inner flex items-center justify-center">
                          <span className="text-2xl sm:text-3xl font-bold text-blue-600">
                            {item.average_rating ? item.average_rating.toFixed(1) : "N/A"}
                          </span>
                          <div className="absolute -bottom-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                            /5
                          </div>
                        </div>
                        <div className="mt-4 flex items-center text-sm text-gray-500">
                          <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span>{item.responses_count} responses</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Detailed Analysis */}
          <div className="w-full lg:w-3/5" ref={reportRef}>
            {/* Desktop Header */}
            <div className="hidden lg:flex justify-between items-center mb-6 bg-white p-5 rounded-xl shadow-lg sticky top-6 z-10 border border-gray-100">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Detailed Feedback Analysis</h2>
                <p className="text-sm text-gray-500">{analysisData.form_title}</p>
              </div>
              <button
                onClick={downloadPDF}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md flex items-center transition-all duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                Export as PDF
              </button>
            </div>

            <div className="space-y-6">
              {analysisData.analysis
                .filter((item) => 
                  item.question_type !== "MCQ" && 
                  (item.comments?.length > 0 || item.summary)
                )
                .map((item, index) => (
                  <div
                    key={`detail-${index}`}
                    className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:border-blue-200 transition-all duration-200"
                  >
                    <div className="p-5 sm:p-6">
                      <div className="flex items-start justify-between">
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">
                          {item.question}
                        </h3>
                        <div className="flex-shrink-0">
                          <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                          </svg>
                        </div>
                      </div>

                      {/* Category and Sentiment Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                        {item.category && (
                          <div
                            className={`p-3 rounded-lg text-sm sm:text-base border ${
                              categoryColors[item.category] || categoryColors.default
                            }`}
                          >
                            <div className="flex items-center">
                              <svg className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                              </svg>
                              <span className="font-medium">Category:</span> {item.category}
                            </div>
                          </div>
                        )}
                        {item.sentiment && (
                          <div
                            className={`p-3 rounded-lg text-sm sm:text-base border ${getSentimentColor(item.sentiment)}`}
                          >
                            <div className="flex items-center">
                              <svg className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-.464 5.535a1 1 0 10-1.415-1.414 3 3 0 01-4.242 0 1 1 0 00-1.415 1.414 5 5 0 007.072 0z" clipRule="evenodd" />
                              </svg>
                              <span className="font-medium">Sentiment:</span>{" "}
                              {item.sentiment.label || "Neutral"} (
                              {((item.sentiment.score || 0) * 100).toFixed(1)}%)
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Summary Section */}
                      {item.summary && (
                        <div className="mb-6 bg-blue-50 rounded-lg p-4 sm:p-5 border border-blue-200">
                          <div className="flex items-center mb-2">
                            <svg className="h-5 w-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                            <h4 className="font-medium text-blue-800">Key Insights</h4>
                          </div>
                          <p className="text-gray-700 text-sm sm:text-base">{item.summary}</p>
                        </div>
                      )}

                      {/* Comments Section */}
                      {item.comments?.length > 0 && (
                        <div>
                          <div className="flex items-center justify-between mb-3 sm:mb-4">
                            <h4 className="font-medium text-gray-700 flex items-center">
                              <svg className="h-5 w-5 text-gray-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                              </svg>
                              Student Comments ({item.comments.length})
                            </h4>
                            <span className="text-xs text-gray-500">Most recent first</span>
                          </div>
                          <div className="space-y-3">
                            {item.comments.map((comment, i) => (
                              <div
                                key={`comment-${i}`}
                                className="bg-gray-50 p-3 sm:p-4 rounded-lg border border-gray-200 text-sm sm:text-base relative"
                              >
                                <div className="absolute top-3 right-3 text-gray-400">
                                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                  </svg>
                                </div>
                                <p className="text-gray-700 italic">"{comment}"</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackAnalysis;