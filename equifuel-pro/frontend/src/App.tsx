import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import DietBuilder from "./pages/DietBuilder";
import Results from "./pages/Results";
import Library from "./pages/Library";
import ForageLots from "./pages/ForageLots";
import About from "./pages/About";
import { ToastContainer } from "./components/ui/Toast";
import { ToastProvider, useToastContext } from "./contexts/ToastContext";

function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}

function AppContent() {
  const { toasts, removeToast } = useToastContext();

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/diet" element={<DietBuilder />} />
            <Route path="/results" element={<Results />} />
            <Route path="/library" element={<Library />} />
            <Route path="/forage-lots" element={<ForageLots />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </div>
    </Router>
  );
}

export default App;
