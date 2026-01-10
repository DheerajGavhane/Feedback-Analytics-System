import React from "react";
import Hero from "./Hero";
import Navbar from "./Navbar";
import Footer from "./Footer";
import About from "./About";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Login from "./Login";
import First from "./First";
import TeacherProfile from "./TeacherProfile";
import AdminProfile from "./AdminProfile";
import AdminPanel from "./AdminPanel";
import Form from "./Form";
import StudentProfile from "./StudentProfile";
import StudentForm from "./StudentForm";
import FeedbackAnalysis from "./FeedbackAnalysis"; // ✅ Import FeedbackAnalysis

function App() {
  return (
    <Router>
      <MainContent />
    </Router>
  );
}

function MainContent() {
  const location = useLocation(); // Get current route

  return (
    <div className="overflow-x-hidden font-suse">
      {/* ✅ Show Navbar only on the homepage ("/") */}
      {location.pathname === "/" && <Navbar />}

      <Routes>
        <Route path="/" element={<> <Hero /> <About /> <Footer /> </>} />
        <Route path="/login" element={<Login />} />
        <Route path="/teacher_profile" element={<TeacherProfile />} />
        <Route path="/admin_profile" element={<AdminProfile />} />
        <Route path="/admin_panel" element={<AdminPanel />} />
        <Route path="/form/:id" element={<Form />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="/student/form/:id" element={<StudentForm />} />
        <Route path="/feedback-analysis/:formId" element={<FeedbackAnalysis />} />
      </Routes>
    </div>
  );
}

export default App;
