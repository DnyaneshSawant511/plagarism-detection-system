import { useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

export default function TestSimilarity() {
  const [code1, setCode1] = useState("");
  const [code2, setCode2] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async () => {
    if (!code1.trim() || !code2.trim()) return;
    
    setLoading(true);
    setResult(null);
    try {
      // Replaced localhost with your dynamic api setup if you move to production later
      const res = await axios.post("http://localhost:5001/compare", {
        code1,
        code2,
      });
      setResult(res.data.final_score);
    } catch (err) {
      console.error("Error comparing codes", err);
      setResult("Error");
    } finally {
      setLoading(false);
    }
  };

  // Helper function to color-code the threat level based on the similarity percentage
  const getThreatLevelConfig = (score) => {
    if (score === "Error") return { color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20", label: "Analysis Failed" };
    if (score >= 80) return { color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/30", label: "Critical Match" };
    if (score >= 50) return { color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/30", label: "Suspicious Correlation" };
    return { color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30", label: "Independent Logic" };
  };

  return (
    <div className="min-h-screen bg-[#030014] relative overflow-x-hidden flex flex-col font-sans text-slate-200">
      
      {/* Premium Grid Texture Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* Ambient Lighting Orbs */}
      <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[20%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-20 border-b border-white/5 bg-black/20 backdrop-blur-md">
        <Navbar />
      </div>

      <div className="relative z-10 flex-grow w-full max-w-7xl mx-auto p-6 md:p-12 animate-fade-in-up">
        
        {/* Header Panel */}
        <div className="mb-8 border-b border-white/10 pb-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-2">
            Pairwise Code Analysis
          </h2>
          <p className="text-slate-400 text-base">
            Execute direct algorithmic comparison between two specific code samples.
          </p>
        </div>

        {/* The IDE Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
          
          {/* Editor 1 */}
          <div className="group flex flex-col shadow-2xl rounded-2xl overflow-hidden border border-white/10 focus-within:border-indigo-500/50 focus-within:shadow-[0_0_30px_rgba(99,102,241,0.15)] transition-all duration-300">
            <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-slate-600 group-focus-within:bg-rose-500/80 transition-colors"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-600 group-focus-within:bg-amber-500/80 transition-colors"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-600 group-focus-within:bg-emerald-500/80 transition-colors"></div>
                </div>
                <span className="ml-3 text-xs font-mono text-slate-400 uppercase tracking-widest">Source_A.js</span>
              </div>
            </div>
            <textarea
              className="w-full h-[450px] p-6 bg-[#0d1117] text-slate-300 font-mono text-sm leading-relaxed resize-none focus:outline-none custom-scrollbar"
              placeholder="// Paste target code payload here..."
              value={code1}
              onChange={(e) => setCode1(e.target.value)}
              spellCheck="false"
            />
          </div>

          {/* Editor 2 */}
          <div className="group flex flex-col shadow-2xl rounded-2xl overflow-hidden border border-white/10 focus-within:border-purple-500/50 focus-within:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-300">
            <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-slate-600 group-focus-within:bg-rose-500/80 transition-colors"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-600 group-focus-within:bg-amber-500/80 transition-colors"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-600 group-focus-within:bg-emerald-500/80 transition-colors"></div>
                </div>
                <span className="ml-3 text-xs font-mono text-slate-400 uppercase tracking-widest">Source_B.js</span>
              </div>
            </div>
            <textarea
              className="w-full h-[450px] p-6 bg-[#0d1117] text-slate-300 font-mono text-sm leading-relaxed resize-none focus:outline-none custom-scrollbar"
              placeholder="// Paste comparison code payload here..."
              value={code2}
              onChange={(e) => setCode2(e.target.value)}
              spellCheck="false"
            />
          </div>
        </div>

        {/* Control Panel & Results */}
        <div className="flex flex-col md:flex-row items-center gap-6 p-6 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl">
          
          <button
            onClick={handleCompare}
            disabled={loading || !code1.trim() || !code2.trim()}
            className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 shrink-0"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing Algorithm...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Execute Analysis
              </>
            )}
          </button>

          {/* Dynamic Threat Gauge Result */}
          {result !== null && (
            <div className={`flex-1 w-full p-4 rounded-xl border flex items-center justify-between animate-fade-in-up ${getThreatLevelConfig(result).bg} ${getThreatLevelConfig(result).border}`}>
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1">
                  Algorithmic Verdict
                </span>
                <span className={`text-sm font-medium ${getThreatLevelConfig(result).color}`}>
                  {getThreatLevelConfig(result).label}
                </span>
              </div>
              
              <div className="text-right flex items-end gap-2">
                <span className="text-sm text-slate-400 mb-1">Similarity Index:</span>
                <span className={`text-3xl font-mono font-bold tracking-tighter ${getThreatLevelConfig(result).color}`}>
                  {typeof result === "number" ? result.toFixed(1) + "%" : result}
                </span>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Required CSS for custom scrollbars in the IDE textareas */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          height: 10px;
          width: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0d1117;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}} />
    </div>
  );
}