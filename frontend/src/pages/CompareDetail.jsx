import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api/axios";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function CompareDetail() {
  const { idA, idB } = useParams();

  const [subA, setSubA] = useState(null);
  const [subB, setSubB] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const resA = await api.get(`/submissions/detail/${idA}`);
        const resB = await api.get(`/submissions/detail/${idB}`);
        setSubA(resA.data);
        setSubB(resB.data);

        // Call the Python ML Microservice
        const compareRes = await axios.post(
          "http://localhost:5001/compare",
          {
            code1: resA.data.code,
            code2: resB.data.code,
          }
        );

        setMetrics(compareRes.data);
      } catch (err) {
        console.error("Error loading comparison", err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [idA, idB]);

  if (loading || !subA || !subB || !metrics) {
    return (
      <div className="min-h-screen bg-[#030014] flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
          <p className="text-indigo-400 font-mono text-sm animate-pulse">Running Deep Learning Comparison...</p>
        </div>
      </div>
    );
  }

  const isPlagiarised = metrics.ml_prediction === 1;
  const finalScoreColor = metrics.final_score >= 85 ? "text-rose-400" : "text-amber-400";

  return (
    <div className="min-h-screen bg-[#030014] relative overflow-x-hidden flex flex-col font-sans text-slate-200">
      
      {/* Premium Grid Texture Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="relative z-20 border-b border-white/5 bg-black/20 backdrop-blur-md">
        <Navbar />
      </div>

      <div className="relative z-10 flex-grow w-full max-w-7xl mx-auto p-6 md:p-8">
        
        {/* Header & Back Button */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <Link to={`/tests/${subA.testId?._id || subA.testId}`} className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-4 transition-colors group">
              <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="font-medium text-sm tracking-wide">Return to Test Details</span>
            </Link>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
              Forensic Comparison Report
            </h1>
          </div>
          
          {/* Status Badge */}
          <div className={`px-6 py-3 rounded-xl border flex items-center gap-3 backdrop-blur-sm ${
            isPlagiarised ? 'bg-rose-500/10 border-rose-500/30' : 'bg-emerald-500/10 border-emerald-500/30'
          }`}>
            <span className={`w-3 h-3 rounded-full ${isPlagiarised ? 'bg-rose-500' : 'bg-emerald-500'} animate-pulse`}></span>
            <span className={`font-bold tracking-widest uppercase text-sm ${isPlagiarised ? 'text-rose-400' : 'text-emerald-400'}`}>
              {isPlagiarised ? 'Plagiarism Detected' : 'No Plagiarism Detected'}
            </span>
          </div>
        </div>

        {/* Code Comparison Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          
          {/* Code Box A */}
          <div className="flex flex-col border border-white/10 rounded-2xl bg-[#09090b]/80 backdrop-blur-xl overflow-hidden shadow-2xl">
            <div className="bg-[#161b22] px-6 py-3 border-b border-white/5 flex items-center justify-between">
              <span className="font-semibold text-slate-200">{subA.userName || "Submission A"}</span>
              <span className="text-xs uppercase tracking-widest text-slate-500">Candidate Alpha</span>
            </div>
            <div className="flex-1 p-0 overflow-auto custom-scrollbar">
              <pre className="p-6 text-[13px] font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
                {subA.code}
              </pre>
            </div>
          </div>

          {/* Code Box B */}
          <div className="flex flex-col border border-white/10 rounded-2xl bg-[#09090b]/80 backdrop-blur-xl overflow-hidden shadow-2xl">
            <div className="bg-[#161b22] px-6 py-3 border-b border-white/5 flex items-center justify-between">
              <span className="font-semibold text-slate-200">{subB.userName || "Submission B"}</span>
              <span className="text-xs uppercase tracking-widest text-slate-500">Candidate Beta</span>
            </div>
            <div className="flex-1 p-0 overflow-auto custom-scrollbar">
              <pre className="p-6 text-[13px] font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
                {subB.code}
              </pre>
            </div>
          </div>

        </div>

        {/* AI Metrics Table */}
        <div className="max-w-3xl mx-auto border border-white/10 rounded-2xl bg-[#09090b]/80 backdrop-blur-xl p-8 shadow-2xl">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Machine Learning Similarity Metrics
          </h2>

          <div className="overflow-hidden rounded-xl border border-white/5 bg-black/40">
            <table className="w-full text-sm text-left">
              <tbody className="divide-y divide-white/5 text-slate-300">
                {[
                  ["Abstract Syntax Tree (Structure)", metrics.metrics.AST],
                  ["Cosine CountVectorizer (Vocabulary)", metrics.metrics.Cosine],
                  ["Cosine TF-IDF (Frequency)", metrics.metrics.TFIDF],
                  ["Levenshtein Distance (Edit Distance)", metrics.metrics.Levenshtein],
                  ["Jaccard Index (Intersection)", metrics.metrics.Jaccard],
                ].map(([label, value]) => (
                  <tr key={label} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6 font-medium text-slate-400 w-2/3">
                      {label}
                    </td>
                    <td className="py-4 px-6 font-mono font-semibold text-right">
                      {value.toFixed(1)}%
                    </td>
                  </tr>
                ))}
                
                {/* Final ML Score */}
                <tr className="bg-white/5">
                  <td className="py-5 px-6 font-bold text-white uppercase tracking-widest text-xs">
                    Aggregated AI Score
                  </td>
                  <td className={`py-5 px-6 font-mono font-bold text-lg text-right ${finalScoreColor}`}>
                    {metrics.final_score.toFixed(1)}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Scrollbar CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { height: 8px; width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.2); }
      `}} />
    </div>
  );
}