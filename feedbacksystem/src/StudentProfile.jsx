import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const feedbackColors = {
  Class: "bg-blue-300",
  Course: "bg-green-300",
  Teacher: "bg-yellow-300",
  Exam: "bg-red-300",
  Assignment: "bg-purple-300",
};

const StudentProfile = () => {
  const [forms, setForms] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/student/forms/", {
      headers: { Authorization: `Token ${token}` },
    })
      .then((response) => response.json())
      .then((data) => setForms(data))
      .catch((error) => console.error("Error fetching forms:", error));
  }, []);

  return (
    <div className="bg-gray-100 w-screen min-h-screen flex flex-col items-center overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-screen h-[8vh] flex justify-between items-center bg-white shadow-md z-10">
        <h1 className="text-2xl font-bold ml-[2vw]">Student Dashboard</h1>
      </nav>

      {/* List of Feedback Forms */}
      <div className="mt-[10vh] w-[80%]">
        <h2 className="text-2xl font-semibold mb-4">Available Feedback Forms</h2>
        {forms.length === 0 ? (
          <p className="text-gray-600">No feedback forms available.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-[3vw] gap-x-[3vw] place-items-center">
            {forms.map((form) => (
              <div
                key={form.id}
                className="h-[290px] w-[250px] text-[2rem] rounded-2xl shadow-md border-2 flex flex-col text-center transform hover:scale-[1.03] transition-transform duration-300"
              >
                {/* Upper 1/4 Part: Color-coded Header */}
                <div
                  className={`text-[1.5rem] text-black font-bold rounded-tl-md rounded-tr-md w-full h-1/4 flex items-center justify-center ${feedbackColors[form.form_type] || "bg-gray-300"}`}
                >
                  {form.form_type}
                </div>
                
                {/* Form Title */}
                <div className="flex-grow flex items-center justify-center text-xl font-semibold p-2 bg-white">
                  {form.title}
                </div>

                {/* Submission Status */}
                <div
                  className={`text-[1rem]    ${
                    form.status === "Submitted"
                      ? "text-green-700 bg-green-200"
                      : "text-red-700 bg-red-200"
                  }`}
                >
                  {form.status}
                </div>

                {/* Button to Fill Feedback */}
                <div className="w-full h-1/4 flex justify-center items-center gap-[1vw] bg-slate-100 rounded-bl-md rounded-br-md">
                  {form.status === "Submitted" ? (
                    <span className="text-gray-500 text-sm font-semibold ">
                      Feedback Submitted
                    </span>
                  ) : (
                    <Link
                      to={`/student/form/${form.id}`}
                      className="p-[0.7vw] rounded-lg mt-2 text-[1.5vw] hover:bg-blue-100 hover:text-black transform transition duration-300"
                    >
                      <img src="/public/fillform.png" alt="Fill Form" className="h-[1.5rem] md:h-[1.7vw]" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentProfile;
