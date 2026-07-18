import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import MockInterview from "./pages/MockInterview";
import History from "./pages/History";
import AIChat from "./pages/AIChat";
import Assessment from "./pages/Assessment";
import GoogleSuccess from "./pages/GoogleSuccess";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-black">
        
        <Navbar />

        <div className="flex items-center justify-center">
          <Routes>
            <Route path="/" element={<Login />} />

            <Route path="/signup" element={<Signup />} />

            <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/resume"
  element={
    <ProtectedRoute>
      <ResumeAnalyzer />
    </ProtectedRoute>
  }
/>

<Route
  path="/interview"
  element={
    <ProtectedRoute>
      <MockInterview />
    </ProtectedRoute>
  }
/>

<Route
  path="/history"
  element={
    <ProtectedRoute>
      <History />
    </ProtectedRoute>
  }
/>


<Route
  path="/chat"
  element={<AIChat />}
/>

<Route
  path="/assessment"
  element={<Assessment />}
/>

<Route
  path="/google-success"
  element={
    <GoogleSuccess />
  }
/>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;