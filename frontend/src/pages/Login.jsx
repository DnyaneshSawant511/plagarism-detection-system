import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  // Toggle state
  const [activeTab, setActiveTab] = useState("admin"); // 'admin' or 'candidate'

  // Admin State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Candidate State
  const [candidateName, setCandidateName] = useState("");
  const [testCode, setTestCode] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/home");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  const handleCandidateSubmit = (e) => {
    e.preventDefault();
    if (!candidateName.trim() || !testCode.trim()) return;
    
    // Pass the name and code to your test environment route
    // Example: /assessment/XYZ-123?name=JohnDoe
    const params = new URLSearchParams({ name: candidateName });
    navigate(`/assessment/${testCode}?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#030014] relative overflow-hidden flex items-center justify-center font-sans text-slate-200 px-4">
      
      {/* Premium Grid Texture Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* Ambient Lighting Orbs */}
      <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Login Card Wrapper */}
      <div className="relative group w-full max-w-md z-10">
        
        {/* Animated Gradient Glow under the card */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2rem] blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

        {/* The Glass Card */}
        <div className="relative backdrop-blur-2xl bg-[#09090b]/90 border border-white/10 rounded-[2rem] p-8 sm:p-10 shadow-2xl">
          
          <div className="text-center mb-6">
            <h2 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 mb-2">
              System Access
            </h2>
            <p className="text-slate-400 text-sm tracking-wide">
              Select your authorization level below.
            </p>
          </div>

          {/* Premium Segmented Control */}
          <div className="relative flex p-1 bg-white/5 border border-white/10 rounded-xl mb-8">
            <button 
              type="button"
              onClick={() => setActiveTab('admin')}
              className={`flex-1 py-2.5 text-sm font-semibold z-10 transition-colors duration-300 ${activeTab === 'admin' ? 'text-white' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Administrator
            </button>
            <button 
              type="button"
              onClick={() => setActiveTab('candidate')}
              className={`flex-1 py-2.5 text-sm font-semibold z-10 transition-colors duration-300 ${activeTab === 'candidate' ? 'text-white' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Candidate
            </button>
            {/* Sliding Active Pill */}
            <div 
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white/10 rounded-lg shadow-sm border border-white/10 transition-transform duration-300 ease-in-out ${activeTab === 'candidate' ? 'translate-x-full' : 'translate-x-0'}`}
            ></div>
          </div>

          {/* ---------------- ADMIN FORM ---------------- */}
          {activeTab === 'admin' && (
            <form onSubmit={handleAdminSubmit} className="space-y-5 animate-fade-in-up">
              <div>
                <input
                  type="email"
                  placeholder="Admin Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:bg-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300 outline-none shadow-inner"
                  required
                />
              </div>
              
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:bg-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300 outline-none shadow-inner"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full mt-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium text-lg py-4 rounded-xl hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Secure Login
              </button>

              <p className="mt-6 text-sm text-center text-slate-400">
                Authorized personnel only.{" "}
                <a href="/register" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors underline-offset-4 hover:underline">
                  Request access
                </a>
              </p>
            </form>
          )}

          {/* ---------------- CANDIDATE FORM ---------------- */}
          {activeTab === 'candidate' && (
            <form onSubmit={handleCandidateSubmit} className="space-y-5 animate-fade-in-up">
              <div>
                <input
                  type="text"
                  placeholder="Full Name (as registered)"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:bg-white/10 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-300 outline-none shadow-inner"
                  required
                />
              </div>
              
              <div>
                <input
                  type="text"
                  placeholder="Environment Access Code (e.g. XYZ-123)"
                  value={testCode}
                  onChange={(e) => setTestCode(e.target.value)}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white font-mono placeholder-slate-500 focus:bg-white/10 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-300 outline-none shadow-inner tracking-wide uppercase"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full mt-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium text-lg py-4 rounded-xl hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex justify-center items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                Initialize Environment
              </button>

              <div className="mt-6 flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-200/80 text-xs leading-relaxed">
                <svg className="w-5 h-5 shrink-0 text-amber-500/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p>This session will request camera permissions and monitor clipboard activity. Ensure your workspace is well-lit.</p>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}