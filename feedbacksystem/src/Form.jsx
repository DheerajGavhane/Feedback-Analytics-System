
//form.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const defaultOptions = ["5 - Excellent", "4 - Very Good", "3 - Good", "2 - Fair", "1 - Poor"];

const Form = () => {
  const { id } = useParams(); // Get form ID from URL
  const [questions, setQuestions] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");
  const [selectedType, setSelectedType] = useState("MCQ"); // Default type
  const [popup, setPopup] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  
  const token = localStorage.getItem("token");

  // ✅ Function to fetch updated questions
  const fetchQuestions = () => {
    fetch(`http://127.0.0.1:8000/api/admin/questions/?form_id=${id}`, {
      headers: { Authorization: `Token ${token}` },
    })
      .then((response) => response.json())
      .then((data) => setQuestions(data))
      .catch((error) => console.error("Error fetching questions:", error));
  };

  // ✅ Fetch questions when component mounts
  useEffect(() => {
    const token = localStorage.getItem("token");
  
    fetch(`http://127.0.0.1:8000/api/admin/questions/?form_id=${id}`, {  // ✅ Use id instead of formId
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Token ${token}`,
      },
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          setQuestions(data);
        } else {
          console.error("Unexpected API response:", data);
          setQuestions([]);
        }
      })
      .catch(error => {
        console.error("Error fetching questions:", error);
        setQuestions([]);
      });
  }, [id]);  // ✅ Use id in dependency array
  
  

  // ✅ Handle adding/editing a question
  const handleAddQuestion = (e) => {
    e.preventDefault();
    if (newQuestion.trim()) {
      let updatedQuestions = [...questions];

      if (editIndex !== null) {
        // Edit existing question
        updatedQuestions[editIndex] = {
          ...updatedQuestions[editIndex],
          text: newQuestion,
          question_type: selectedType,
        };
      } else {
        // Add new question
        updatedQuestions.push({
          id: null, // Marks as new question
          text: newQuestion,
          question_type: selectedType,
          comment: "",
        });
      }

      setQuestions(updatedQuestions);
      setNewQuestion("");
      setEditIndex(null);
      setPopup(false);
    }
  };

  // ✅ Handle saving questions to the backend
  const handleSave = () => {
    const newQuestions = questions.filter((q) => !q.id);
    const updatedQuestions = questions.filter((q) => q.id);

    // Save new questions (POST request)
    if (newQuestions.length > 0) {
      fetch(`http://127.0.0.1:8000/api/admin/questions/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          form_id: id,
          questions: newQuestions.map((q) => ({
            text: q.text,
            question_type: q.question_type,
            comment: q.comment || "",
          })),
        }),
      })
        .then(() => fetchQuestions()) // ✅ Fetch updated questions after saving
        .catch((error) => console.error("Error saving new questions:", error));
    }

    // Update existing questions (PUT request)
    updatedQuestions.forEach((question) => {
      fetch(`http://127.0.0.1:8000/api/admin/questions/${question.id}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          text: question.text,
          question_type: question.question_type,
          comment: question.comment || "",
        }),
      })
        .then(() => fetchQuestions()) // ✅ Fetch updated questions after updating
        .catch((error) => console.error("Error updating question:", error));
    });

    alert("Questions saved successfully!");
  };

  const handleDeleteQuestion = (questionId) => {
    fetch(`http://127.0.0.1:8000/api/admin/questions/${questionId}/`, {
      method: "DELETE",
      headers: { Authorization: `Token ${token}` },
    })
      .then(() => {
        setQuestions(questions.filter(q => q.id !== questionId));
      })
      .catch((error) => console.error("Error deleting question:", error));
  };

  return (
    <div className="bg-gray-100 bg-cover w-screen min-h-screen flex flex-col items-center overflow-x-hidden pt-[10vh]">
      {/* Navbar */}
      <nav className="fixed top-0 w-screen h-[8vh] flex justify-between items-center bg-white shadow-md z-10">
        <h1 className="text-2xl font-bold ml-[2vw]">Feedback Form</h1>
        <div className="gap-[2vw] flex items-center mr-[2vw]">
          <button
            onClick={() => setPopup(true)}
            className="text-[2rem] transform hover:scale-[1.03] px-1 border-black rounded-md transition-transform"
          >
            <i className="ri-add-fill"></i>
          </button>
          <button
            onClick={handleSave}
            className="bg-blue-500 text-white px-4 py-2 rounded-md shadow-md hover:scale-[1.03] transition-transform"
          >
            Save
          </button>
        </div>
      </nav>

      {/* Display Questions */}
      {questions.map((q, index) => (
        <div key={index} className="bg-white p-4 rounded shadow-md w-[80%]  md:w-1/2 mb-4">
          <h2 className="text-sm   md:text-[1.4vw] font-semibold">{q.text}</h2>

          {/* ✅ Render MCQ options if it's an MCQ question */}
          {q.question_type === "MCQ" ? (
            defaultOptions.map((option, idx) => (
              <label key={idx} className="flex items-center mb-2 text-sm md:text-lg">
                <input type="radio" name={`question-${index}`} value={option} className="mr-2 " />
                {option}
              </label>
            ))
          ) : (
            <textarea
              placeholder="Enter your comment here..."
              className="border p-2 w-full mt-2 text-sm"
            />
          )}

          {/* ✅ Display the comment input only for MCQ questions */}
          {q.question_type === "MCQ" && (
            <textarea
              value={q.comment}
              onChange={(e) => {
                const updatedQuestions = [...questions];
                updatedQuestions[index].comment = e.target.value;
                setQuestions(updatedQuestions);
              }}
              placeholder="Add a comment (optional)"
              className="border p-2 w-full mt-2 text-sm md:text-sm"
            />
          )}

          {/* Edit Button */}
          <button
            onClick={() => {
              setNewQuestion(q.text);
              setSelectedType(q.question_type);
              setEditIndex(index);
              setPopup(true);
            }}
            className="text-white bg-blue-500 mt-2 p-2 rounded-md mr-4 text-sm md:text-lg"
          >
            Edit
          </button>
          <button className="text-white bg-red-500 mt-2 p-2 rounded-md text-sm md:text-lg" 
            onClick={() => handleDeleteQuestion(q.id)}>
            Delete
          </button>
        </div>
      ))}

      {/* Popup for Adding/Editing Questions */}
      {popup && (
        <div className="fixed bottom-[3vh] p-[1.2vw] rounded-[1vw] shadow-2xl md:w-[55%] bg-white">
          <h2 className=" md:text-[1.3vw] mb-[1vh] text-center">
            {editIndex !== null ? "Edit Question" : "Add a New Question"}
          </h2>
          <input
            type="text"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Enter your question"
            className="border p-2 mb-[2vh] w-full"
          />

          {/* Question Type Selection */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="border p-2 mb-[2vh] w-full"
          >
            <option value="MCQ">MCQ</option>
            <option value="Comment Only">Comment Only</option>
          </select>

          <div className="flex justify-end gap-[0.7vw]">
            <button onClick={handleAddQuestion} className="bg-blue-500 text-white px-3 py-1 rounded-md">
              {editIndex !== null ? "Update" : "Add"}
            </button>
            <button onClick={() => { setPopup(false); setEditIndex(null); }} className="bg-red-500 text-white px-3 py-1 rounded-md">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Form;
