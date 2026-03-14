import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import TestDetail from "./pages/TestDetail";
import SubmissionDetail from "./pages/SubmissionDetail";
import PrivateRoute from "./components/PrivateRoute";
import CreateTest from "./pages/CreateTest";
import TestSimilarity from "./pages/TestSimilarity";
import Assessment from "./pages/Assessment";
import CompareDetail from "./pages/CompareDetail"; // <-- Added Import

function App() {
  return (
    /* Changed bg-gray-100 to our dark baseline to prevent white-flashing during page loads. Added a custom selection color for highlighted text. */
    <div className="min-h-screen bg-[#030014] text-slate-200 selection:bg-indigo-500/30">
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        
        {/* Public Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Public Candidate Route - Protected by the TestCode parameter rather than an Admin session */}
        <Route path="/assessment/:testCode" element={<Assessment />} />

        {/* Protected Administrator Routes */}
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/tests/:id"
          element={
            <PrivateRoute>
              <TestDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/submissions/:id"
          element={
            <PrivateRoute>
              <SubmissionDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/create-test"
          element={
            <PrivateRoute>
              <CreateTest />
            </PrivateRoute>
          }
        />
        <Route
          path="/test-similarity"
          element={
            <PrivateRoute>
              <TestSimilarity />
            </PrivateRoute>
          }
        />
        {/* <-- Added CompareDetail Route --> */}
        <Route
          path="/compare/:idA/:idB"
          element={
            <PrivateRoute>
              <CompareDetail />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;