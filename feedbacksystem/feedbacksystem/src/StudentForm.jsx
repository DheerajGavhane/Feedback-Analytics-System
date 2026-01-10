
//feedbacksystem/src/StudentForm.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; // ✅ Import useNavigate

const StudentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // ✅ Define navigate
  const [questions, setQuestions] = useState([]);
  const [responses, setResponses] = useState({});
  const [loading, setLoading] = useState(true);

  const options = [
    { value: 5, label: "5 - Excellent" },
    { value: 4, label: "4 - Very Good" },
    { value: 3, label: "3 - Good" },
    { value: 2, label: "2 - Fair" },
    { value: 1, label: "1 - Poor" },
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
        })
        .catch((error) => console.error("Error fetching questions:", error));
    }
  }, [id]);

  const handleMCQChange = (questionId, value) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: {
        mcq_answer: value,
        text_answer: prev[questionId]?.text_answer || "",
      },
    }));
  };

  const handleTextOrCommentChange = (questionId, value, questionType) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: questionType === "Comment Only"
        ? { comment: value }
        : { text_answer: value, mcq_answer: prev[questionId]?.mcq_answer || null },
    }));
  };

  const handleSubmit = () => {
    const formattedResponses = questions.map((q) => ({
      question_id: q.id,
      feedback_id: id,
      mcq_answer: q.question_type === "MCQ" ? responses[q.id]?.mcq_answer || null : null,
      text_answer: q.question_type === "MCQ" ? responses[q.id]?.text_answer || null
                  : q.question_type === "Text" ? responses[q.id]?.text_answer || null
                  : null,
      comment: q.question_type === "Comment Only" ? responses[q.id]?.comment || null : null,
    }));

    fetch(`http://127.0.0.1:8000/api/student/forms/${id}/submit-feedback/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ responses: formattedResponses }),
    })
      .then((response) => response.json())
      .then(() => {
        alert("Feedback submitted successfully!");
        navigate("/student/profile"); // ✅ Corrected navigation
      })
      .catch((error) => console.error("Error submitting feedback:", error));
  };

  return (
    <div className="bg-gray-100 w-screen min-h-screen flex flex-col items-center overflow-x-hidden pt-[10vh]">
      <nav className="fixed top-0 w-screen h-[8vh] flex justify-between items-center bg-white shadow-md z-10">
        <h1 className="text-2xl font-bold ml-[2vw]">Student Feedback</h1>
      </nav>

      {loading ? (
        <p className="text-xl mt-10">Loading feedback form...</p>
      ) : (
        questions.map((q) => (
          <div key={q.id} className="bg-white p-4 rounded shadow-md w-1/2 mb-4">
            <p className="text-[1.4vw]">{q.text}</p>

            {q.question_type === "MCQ" ? (
              <div className="mt-2 text-[1.2vw]">
                {options.map((option) => (
                  <label key={option.value} className="flex items-center mb-2">
                    <input
                      type="radio"
                      name={`question-${q.id}`}
                      value={option.value}
                      onChange={() => handleMCQChange(q.id, option.value)}
                      className="mr-2"
                    />
                    {option.label}
                  </label>
                ))}
                <textarea
                  value={responses[q.id]?.text_answer || ""}
                  onChange={(e) => handleTextOrCommentChange(q.id, e.target.value, "Text")}
                  placeholder="Add a comment (optional)"
                  className="border p-2 w-full mt-2"
                />
              </div>
            ) : (
              <textarea
                value={responses[q.id]?.comment || ""}
                onChange={(e) => handleTextOrCommentChange(q.id, e.target.value, q.question_type)}
                placeholder="Enter your feedback..."
                className="border p-2 w-full mt-2"
              />
            )}
          </div>
        ))
      )}

      {!loading && (
        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded-md shadow-md hover:scale-[1.03] transition-transform mt-4 mb-6"
        >
          Submit
        </button>
      )}
    </div>
  );
};

export default StudentForm;
