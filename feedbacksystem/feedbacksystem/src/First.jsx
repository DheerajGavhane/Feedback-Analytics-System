import React, { useState } from "react";
import { addTile } from "./Script"; 

const TeacherPerformanceAnalytics = () => {
  const [tiles, setTiles] = useState([]); 
  const [isInputVisible, setIsInputVisible] = useState(false);
  const [subjectName, setSubjectName] = useState(""); 


  const handleAddTile = () => {
    setIsInputVisible(true); 
  };

  // Handle input submission
  const handleSubmit = () => {
    if (subjectName) {
      addTile(subjectName, tiles, setTiles); 
      setSubjectName(""); 
      setIsInputVisible(false); 
    }
  };

  // Function to delete a tile
  const handleDeleteTile = (index) => {
    setTiles(tiles.filter((_, i) => i !== index)); // Remove the tile at the specified index
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Navbar */}
      <nav className="p-4 flex justify-between items-center border-b-2">
        <h1 className="text-lg font-bold">TFA</h1>
        <h1 className="text-3xl font-bold">Feedbacks</h1>
        <button onClick={handleAddTile} className="px-4 py-2 rounded hover:bg-black hover:text-white transition text-[1.6vw]">
          <i className="ri-add-circle-fill"></i>
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex justify-center items-center bg-white p-6">
        <div className="grid grid-cols-3 gap-[1vw] gap-x-[3vw] place-items-center">
          {tiles.map((tile, index) => (
            <div key={index} className="h-[40vh] w-[22vw] text-[3vw] rounded-[3vw] shadow-md border-2 flex flex-col items-center justify-around p-[1vw] text-center bg-slate-50">
              {tile}
              <div className="w-full h-1/3 flex justify-center items-end gap-[2vw]">
                {/* Feedback Button */}
                <button className="p-[0.5vw] rounded-lg mt-2 text-[2.5vw] hover:bg-blue-100 hover:text-black transform transition duration-300">
                  <i className="ri-feedback-line"></i></button>
                {/* Analytics Button */}
                <button className="p-[0.5vw] rounded-lg mt-2 text-[2.5vw] hover:bg-green-100 hover:text-black transform transition duration-300">
                  <i className="ri-line-chart-fill"></i></button>
                {/* Delete Button */}
                <button onClick={() => handleDeleteTile(index)} className="p-[0.5vw] rounded-lg mt-2 text-[2.5vw] hover:bg-red-100 hover:text-black transform transition duration-300">
                  <i className="ri-delete-bin-line"></i></button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Custom Input */}
      {isInputVisible && (
        <div className="fixed top-0 left-0 w-full h-full bg-gray-500 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6  rounded-[3vw] h-[40vh] w-[22vw] flex flex-col justify-around items-center">
            <h3 className="text-[1.7vw] font-bold mb-4">Enter Feedback Name</h3>
            <input
              type="text"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              className="border p-2 rounded mb-[4vh] text-[1.2vw] "
              placeholder="Name"/>
            <div className="flex gap-2">
              <button
                onClick={handleSubmit}
                className="bg-blue-500 text-white p-2 rounded text-[1.2vw]">Add </button>
              <button
                onClick={() => setIsInputVisible(false)}
                className="bg-red-500 text-white p-2 rounded text-[1.2vw]">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherPerformanceAnalytics;
