import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import AppShell from "./components/AppShell";
import Dashboard from "./pages/Dashboard";
import DietBuilder from "./pages/DietBuilder";
import Results from "./pages/Results";
import Library from "./pages/Library";
import ForageLots from "./pages/ForageLots";
import About from "./pages/About";
import StyleGuide from "./pages/StyleGuide";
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
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Dashboard />} />
          <Route path="/diet" element={<DietBuilder />} />
          <Route path="/results" element={<Results />} />
          <Route path="/library" element={<Library />} />
          <Route path="/forage-lots" element={<ForageLots />} />
          <Route path="/about" element={<About />} />
          <Route path="/style" element={<StyleGuide />} />
        </Routes>
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </AppShell>
    </Router>
  );
}

export default App;
