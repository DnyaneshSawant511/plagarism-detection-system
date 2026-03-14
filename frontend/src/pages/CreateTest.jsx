import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import api from "../api/axios";

export default function CreateTest() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [problem, setProblem] = useState("");
  const [testCode, setTestCode] = useState(null);
  const { token } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(
        "/tests",
        { title, description, problemStatement: problem },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTestCode(res.data.testCode);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create test");
    }
  };

  return (
    /* Deep Midnight Background with hidden overflow */
    <div className="min-h-screen bg-[#030014] relative overflow-hidden flex flex-col font-sans text-slate-200">
      
      {/* Premium Grid Texture Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* Deep Glowing Orbs for ambient lighting */}
      <div className="absolute top-[-20%] left-[20%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[20%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Navbar Wrapper - Note: You may need to update your Navbar component to use white text! */}
      <div className="relative z-20 border-b border-white/5 bg-black/20 backdrop-blur-md">
        <Navbar />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-grow flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          
          {/* High-End Typography */}
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 mb-3">
              Initialize Test
            </h2>
            <p className="text-slate-400 text-sm md:text-base tracking-wide">
              Configure parameters for the plagiarism detection engine.
            </p>
          </div>

          {/* The Card - Uses a glowing shadow hack for a premium feel */}
          <div className="relative group">
            {/* Animated Gradient Glow under the card */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

            {/* Actual Form Card */}
            <div className="relative backdrop-blur-2xl bg-[#09090b]/90 border border-white/10 rounded-[2rem] p-8 sm:p-10 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Custom Dark Inputs */}
                <div>
                  <input
                    type="text"
                    placeholder="Enter Test Title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:bg-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300 outline-none shadow-inner"
                    required
                  />
                </div>
                
                <div>
                  <textarea
                    placeholder="Provide a detailed description of the testing parameters..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:bg-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300 outline-none shadow-inner min-h-[120px] resize-y"
                    required
                  />
                </div>
                
                <div>
                  <textarea
                    placeholder="Define the exact problem statement..."
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:bg-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300 outline-none shadow-inner min-h-[120px] resize-y"
                    required
                  />
                </div>
                
                {/* Premium Button with Hover Glow */}
                <button
                  type="submit"
                  className="w-full mt-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium text-lg py-4 rounded-xl hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Generate Plagiarism Test
                </button>
              </form>

              {/* Success Badge - Styled for Dark Mode */}
              {testCode && (
                <div className="mt-8 transform transition-all animate-fade-in-up">
                  <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center shadow-lg backdrop-blur-md">
                    <span className="text-emerald-400 font-medium text-sm tracking-widest uppercase block mb-3">
                      Test Generated Successfully
                    </span>
                    <div className="text-slate-300 flex flex-col sm:flex-row items-center justify-center gap-4">
                      <span>Unique Access Code:</span>
                      <span className="px-6 py-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-mono font-bold text-xl rounded-lg tracking-widest">
                        {testCode}
                      </span>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
