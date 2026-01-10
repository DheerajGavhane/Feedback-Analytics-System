import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminProfile = () => {
  const [tiles, setTiles] = useState([]);
  const navigate = useNavigate();
  const [isInputVisible, setIsInputVisible] = useState(false);
  const [feedbackTitle, setFeedbackTitle] = useState("");
  const [feedbackType, setFeedbackType] = useState("");
  const inputRef = useRef(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      alert("Unauthorized: Please log in again.");
      return;
    }

    fetch("http://127.0.0.1:8000/admin_panel/forms/", {
      headers: { Authorization: `Token ${token}` },
    })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        return response.json();
      })
      .then((data) => setTiles(data))
      .catch((error) => alert("Error fetching forms. Please check authentication."));
  }, []);

  const handleAddTile = () => {
    setIsInputVisible(true);
  };

  const handleDeleteTile = (id) => {
    fetch(`http://127.0.0.1:8000/admin_panel/forms/${id}/`, {
      method: "DELETE",
      headers: { Authorization: `Token ${token}` },
    })
      .then(() => setTiles(tiles.filter((tile) => tile.id !== id)))
      .catch((error) => console.error("Error deleting form:", error));
  };

  const handleSubmit = () => {
    if (!token) {
      alert("Unauthorized: Please log in again.");
      return;
    }

    if (feedbackTitle && feedbackType) {
      fetch("http://127.0.0.1:8000/admin_panel/forms/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({ title: feedbackTitle, form_type: feedbackType }),
      })
        .then((response) => {
          if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
          return response.json();
        })
        .then((data) => setTiles([...tiles, data]))
        .catch((error) => alert("Error: Unable to create form."));

      setFeedbackTitle("");
      setFeedbackType("");
      setIsInputVisible(false);
    }
  };

  const getColorForType = (type) => {
    switch (type) {
      case "Class":
        return "bg-orange-300"; 
      case "Course":
        return "bg-green-300"; 
      case "Teacher":
        return "bg-yellow-300"; 
      default:
        return "bg-gray-300"; 
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-x-hidden bg-gray-100">
      <nav className="w-screen h-[8vh] flex justify-between items-center bg-white shadow-md fixed z-10">
        <h1 className="text-2xl font-bold pl-10">Admin Dashboard</h1>
        <button
          onClick={handleAddTile}
          className="text-[2vw] transform hover:scale-[1.03] hover:border px-1 border-black rounded-md transition-transform duration-300 mr-[2vw]"
        >
          <i className="ri-add-fill" ></i>
        </button>
      </nav>

      <main className="flex justify-center items-center p-6 mt-[10vh]">
        <div className="grid grid-cols-4 gap-[3vw] gap-x-[3vw] place-items-center">
          {tiles.map((tile) => (
            <div
              key={tile.id}
              className="h-[37vh] w-[16vw] text-[1.5vw] rounded-[1vw] shadow-md border-2 flex flex-col items-center justify-between text-center bg-slate-50 transform hover:scale-[1.03] transition-transform duration-300 "
            >
              {/* Color-coordinated top section */}
              <div
                className={`text-[1.5vw] text-black font-bold rounded-tl-md rounded-tr-md w-full h-1/4 flex items-center justify-center ${getColorForType(tile.form_type)}`}
              >
                {tile.form_type}
              </div>

              <div>{tile.title}</div>

              <div className="w-full h-1/4 flex justify-center items-center gap-[2vw] rounded-bl-md rounded-br-md bg-slate-100">
                <button
                  className="p-[0.7vw] rounded-lg mt-2 text-[1.8vw] hover:bg-blue-100 hover:text-black transform transition duration-300"
                  onClick={() => navigate(`/form/${tile.id}`)}><img src="/public/new form.png" alt="" className="h-[1.7vw] "/>
                </button>
                
                  <button className="p-[0.7vw] rounded-lg mt-2 text-[1.8vw] hover:bg-blue-100 hover:text-black transform transition duration-300"
                  onClick={() => navigate(`/feedback-analysis/${tile.id}`)}>
                    <img src="/public/analytics.png" alt="" className="h-[1.7vw]" />
                  </button>
                <button
                  onClick={() => handleDeleteTile(tile.id)}
                  className="p-[0.7vw] rounded-lg mt-2 text-[1.8vw] hover:bg-red-100 hover:text-black transform transition duration-300"><img src="/public/delete icon.png" alt="" className="h-[1.7vw] "/></button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {isInputVisible && (
        <div className="fixed top-0 left-0 w-full h-full bg-gray-500 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-[1vw] h-[50vh] w-[25vw] flex flex-col justify-around">
            <h3 className="text-[1.4vw] font-semibold mb-2">Enter Feedback Title:</h3>
            <input
              ref={inputRef}
              className="border p-2 rounded mb-[4vh] text-[1vw] break-words"
              type="text"
              value={feedbackTitle}
              onChange={(e) => setFeedbackTitle(e.target.value)}
              placeholder="Name"
            />

            <div className="flex flex-col mb-[4vh] w-full">
              <label className="mb-2 text-[1.4vw] font-semibold">Type of Feedback:</label>
              <select
                value={feedbackType}
                onChange={(e) => setFeedbackType(e.target.value)}
                className="border p-2 rounded text-[1vw] "
              >
                <option value="" disabled>Select type</option>
                <option value="Class">Class feedback</option>
                <option value="Course">Course feedback</option>
                <option value="Teacher">Teacher feedback</option>
              </select>
            </div>

            <div className="flex gap-2 justify-center">
              <button
                onClick={handleSubmit}
                className="bg-blue-500 w-[5vw] text-white p-2 rounded text-[1.2vw] transform hover:scale-[1.03] transition-transform duration-300"
              >
                Add
              </button>
              <button
                onClick={() => setIsInputVisible(false)}
                className="bg-red-500 w-[5vw] text-white p-2 rounded text-[1.2vw] transform hover:scale-[1.03] transition-transform duration-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProfile;
