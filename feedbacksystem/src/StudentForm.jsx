import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

const StudentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [responses, setResponses] = useState({});
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timer, setTimer] = useState(5);
  const [isDisabled, setIsDisabled] = useState(true);
  const [message, setMessage] = useState("");
  const [progress, setProgress] = useState(0);
  const visitedQuestions = useRef(new Set());

  const options = [
    { value: 5, label: "5 - Excellent", emoji: "😊" },
    { value: 4, label: "4 - Very Good", emoji: "🙂" },
    { value: 3, label: "3 - Good", emoji: "😐" },
    { value: 2, label: "2 - Fair", emoji: "😕" },
    { value: 1, label: "1 - Poor", emoji: "😞" },
  ];

  useEffect(() => {
    if (id) {
      fetch(`http://127.0.0.1:8000/api/student/forms/${id}/questions/`, {
        headers: { Authorization: `Token ${localStorage.getItem("token")}` },
      })
        .then((response) => response.json())
        .then((data) => {
          setQuestions(data);
          setLoading(false);
          setProgress(((currentQuestionIndex + 1) / data.length) * 100);
        })
        .catch((error) => console.error("Error fetching questions:", error));
    }
  }, [id]);

  useEffect(() => {
    if (questions.length > 0) {
      setProgress(((currentQuestionIndex + 1) / questions.length) * 100);
    }

    if (questions[currentQuestionIndex]?.question_type === "MCQ") {
      if (!visitedQuestions.current.has(currentQuestionIndex)) {
        setIsDisabled(true);
        setTimer(5);
        setMessage("");
        visitedQuestions.current.add(currentQuestionIndex);
        const countdown = setInterval(() => {
          setTimer((prev) => {
            if (prev === 1) {
              clearInterval(countdown);
              setIsDisabled(false);
              setMessage("You can now select an option");
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
        return () => clearInterval(countdown);
      } else {
        setIsDisabled(false);
        setMessage("You can now select an option");
        setTimer(0);
      }
    } else {
      setIsDisabled(false);
      setMessage("");
      setTimer(0);
    }
  }, [currentQuestionIndex, questions]);

  const handleMCQChange = (questionId, value) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: {
        mcq_answer: value,
        text_answer: prev[questionId]?.text_answer || "",
      },
    }));
  };

  const handleTextOrCommentChange = (questionId, value) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: { text_answer: value },
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    const formattedResponses = questions.map((q) => {
      const response = {
        question_id: q.id,
        feedback_id: id,
      };

      if (q.question_type === "MCQ") {
        response.mcq_answer = responses[q.id]?.mcq_answer || null;
        response.text_answer = responses[q.id]?.text_answer || null;
      } else if (q.question_type === "Text") {
        response.text_answer = responses[q.id]?.text_answer || null;
      } else if (q.question_type === "Comment Only") {
        response.comment = responses[q.id]?.text_answer || null;
      }

      return response;
    });

    console.log("Submitting responses:", formattedResponses);

    fetch(`http://127.0.0.1:8000/api/student/forms/${id}/submit-feedback/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ responses: formattedResponses }),
    })
      .then((response) => {
        if (!response.ok) {
          return response.json().then(err => { throw err; });
        }
        return response.json();
      })
      .then(() => {
        alert("Feedback submitted successfully!");
        navigate("/student/profile");
      })
      .catch((error) => {
        console.error("Error submitting feedback:", error);
        alert(`Submission failed: ${error.message || 'Unknown error'}`);
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center">
      {/* Header */}
      <header className="w-full bg-white shadow-sm py-4 px-6 fixed top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">Course Feedback</h1>
          <div className="text-sm text-gray-600">Form ID: {id}</div>
        </div>
      </header>

      <main className="w-full max-w-4xl mt-20 mb-10 px-4 flex flex-col items-center">
        {/* Progress Bar */}
        {!loading && questions.length > 0 && (
          <div className="w-full mb-8">
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
              <span className="text-sm font-medium text-gray-700">
                {Math.round(progress)}% complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
            <p className="text-gray-600">Loading feedback form...</p>
          </div>
        ) : (
          <div className="w-full bg-white rounded-xl shadow-md overflow-hidden mb-6 transition-all duration-200 hover:shadow-lg">
            {/* Question Card */}
            <div className="p-6 md:p-8 relative">
              {questions[currentQuestionIndex].question_type === "MCQ" && (
                <div className="absolute top-4 right-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    timer > 0 ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"
                  }`}>
                    {timer > 0 ? `Wait ${timer}s` : message}
                  </div>
                </div>
              )}

              <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
                {questions[currentQuestionIndex].text}
              </h2>

              {questions[currentQuestionIndex].question_type === "MCQ" ? (
                <div className="space-y-3">
                  {options.map((option) => (
                    <label
                      key={option.value}
                      className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
                        responses[questions[currentQuestionIndex].id]?.mcq_answer === option.value
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                      } ${
                        isDisabled ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${questions[currentQuestionIndex].id}`}
                        value={option.value}
                        onChange={() => handleMCQChange(questions[currentQuestionIndex].id, option.value)}
                        className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                        disabled={isDisabled}
                        checked={responses[questions[currentQuestionIndex].id]?.mcq_answer === option.value}
                      />
                      <div className="ml-3 flex items-center">
                        <span className="text-xl mr-2">{option.emoji}</span>
                        <span className="text-gray-700">{option.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              ) : (
                <div className="mt-4">
                  <textarea
                    value={responses[questions[currentQuestionIndex].id]?.text_answer || ""}
                    onChange={(e) => handleTextOrCommentChange(questions[currentQuestionIndex].id, e.target.value)}
                    placeholder={
                      questions[currentQuestionIndex].question_type === "Text" 
                        ? "Please provide your detailed feedback..." 
                        : "Enter your comment..."
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-all"
                    rows={4}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        {!loading && questions.length > 0 && (
          <div className="w-full flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                currentQuestionIndex === 0
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Previous
            </button>

            {currentQuestionIndex < questions.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={timer > 0}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  timer > 0
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-all"
              >
                Submit Feedback
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default StudentForm;