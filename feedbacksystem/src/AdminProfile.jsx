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
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleDeleteTile = (id) => {
    if (window.confirm("Are you sure you want to delete this form?")) {
      fetch(`http://127.0.0.1:8000/admin_panel/forms/${id}/`, {
        method: "DELETE",
        headers: { Authorization: `Token ${token}` },
      })
        .then(() => setTiles(tiles.filter((tile) => tile.id !== id)))
        .catch((error) => console.error("Error deleting form:", error));
    }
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
        .then((data) => {
          setTiles([...tiles, data]);
          setFeedbackTitle("");
          setFeedbackType("");
          setIsInputVisible(false);
        })
        .catch((error) => alert("Error: Unable to create form."));
    } else {
      alert("Please fill in both title and type fields");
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
      case "Event":
        return "bg-blue-300";
      case "Session":
        return "bg-purple-300";
      case "Custom":
        return "bg-pink-300";
      default:
        return "bg-gray-300";
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="w-full h-16 bg-white shadow-sm fixed top-0 z-10 flex items-center justify-between px-4 md:px-8">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">Admin Dashboard</h1>
        <button
          onClick={handleAddTile}
          className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-md"
          aria-label="Add new form"
        >
          <i className="ri-add-fill text-xl"></i>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-20 pb-8 px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tiles.map((tile) => (
            <div
              key={tile.id}
              className="h-[290px] w-[250px] max-w-xs mx-auto rounded-xl shadow-md border border-gray-200 flex flex-col items-center justify-between text-center bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Color-coded header */}
              <div
                className={`w-full py-3 rounded-t-xl flex items-center justify-center ${getColorForType(tile.form_type)}`}
              >
                <h3 className="text-lg font-semibold text-gray-800">{tile.form_type}</h3>
              </div>

              {/* Title */}
              <div className="px-4 py-2 text-gray-700 font-medium flex-1 flex items-center justify-center">
                {tile.title}
              </div>

              {/* Action buttons */}
              <div className="w-full py-3 px-4 bg-gray-50 rounded-b-xl flex justify-around items-center">
                <button
                  onClick={() => navigate(`/form/${tile.id}`)}
                  className="p-2 rounded-full hover:bg-blue-100 transition-colors"
                  aria-label="Edit form"
                >
                  <img src="/public/new form.png" alt="Edit" className="h-6 w-6" />
                </button>
                
                <button
                  onClick={() => navigate(`/feedback-analysis/${tile.id}`)}
                  className="p-2 rounded-full hover:bg-blue-100 transition-colors"
                  aria-label="View analytics"
                >
                  <img src="/public/analytics.png" alt="Analytics" className="h-6 w-6" />
                </button>
                
                <button
                  onClick={() => handleDeleteTile(tile.id)}
                  className="p-2 rounded-full hover:bg-red-100 transition-colors"
                  aria-label="Delete form"
                >
                  <img src="/public/delete icon.png" alt="Delete" className="h-6 w-6" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Add Form Modal */}
      {isInputVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h3 className="text-xl font-semibold mb-4">Create New Feedback Form</h3>
            
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Feedback Title:</label>
              <input
                ref={inputRef}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                type="text"
                value={feedbackTitle}
                onChange={(e) => setFeedbackTitle(e.target.value)}
                placeholder="Enter form title"
              />
            </div>

            <div className="mb-8">
              <label className="block text-gray-700 mb-2">Type of Feedback:</label>
              <select
                value={feedbackType}
                onChange={(e) => setFeedbackType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="" disabled>Select feedback type</option>
                <option value="Class">Class feedback</option>
                <option value="Course">Course feedback</option>
                <option value="Teacher">Teacher feedback</option>
                <option value="Event">Event feedback</option>
                <option value="Session">Session feedback</option>
                <option value="Custom">Custom feedback</option>
              </select>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsInputVisible(false)}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create Form
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProfile;