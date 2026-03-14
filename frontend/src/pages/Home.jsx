import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/axios";

export default function Home() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await api.get("/tests");
        setTests(res.data);
      } catch (err) {
        console.error("Error fetching tests", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTests();
  }, []);

  return (
    /* Deep Midnight Background Wrapper */
    <div className="min-h-screen bg-[#030014] relative overflow-x-hidden flex flex-col font-sans text-slate-200">
      
      {/* Premium Grid Texture Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* Ambient Lighting Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Navbar */}
      <div className="relative z-20 border-b border-white/5 bg-black/20 backdrop-blur-md">
        <Navbar />
      </div>

      {/* Main Dashboard Content */}
      <div className="relative z-10 flex-grow w-full max-w-7xl mx-auto p-6 md:p-12">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-6">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-2">
              Your Tests
            </h2>
            <p className="text-slate-400 text-sm md:text-base tracking-wide">
              Manage and monitor your active plagiarism detection models.
            </p>
          </div>
          <Link 
            to="/create-test" 
            className="mt-6 md:mt-0 inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 hover:border-indigo-500/50 transition-all duration-300 backdrop-blur-md"
          >
            + New Test
          </Link>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="w-8 h-8 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
          </div>
        ) : tests.length === 0 ? (
          /* Empty State Design */
          <div className="text-center py-20 px-6 backdrop-blur-xl bg-white/5 border border-dashed border-white/20 rounded-3xl">
            <div className="w-16 h-16 mx-auto bg-indigo-500/10 rounded-full flex items-center justify-center mb-4 border border-indigo-500/20">
              <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No tests created yet</h3>
            <p className="text-slate-400 mb-6 max-w-md mx-auto">Get started by initializing your first plagiarism detection environment.</p>
            <Link to="/create-test" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
              Initialize a test →
            </Link>
          </div>
        ) : (
          /* Test Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tests.map((test) => (
              <Link
                key={test._id}
                to={`/tests/${test._id}`}
                className="group relative backdrop-blur-xl bg-[#09090b]/80 border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-[0_8px_30px_rgba(99,102,241,0.15)] flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle gradient glow inside card on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    {/* Fake Status Badge */}
                    <span className="px-3 py-1 text-xs font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full">
                      Active
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-slate-100 group-hover:text-white transition-colors line-clamp-1 mb-2">
                    {test.title}
                  </h3>
                  
                  {/* Shows a tiny snippet of the description if you have it in your data, otherwise falls back smoothly */}
                  {test.description && (
                    <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                      {test.description}
                    </p>
                  )}
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-sm">
                  <span className="text-slate-500">Created on</span>
                  <span className="text-slate-300 font-medium bg-white/5 px-2 py-1 rounded-md border border-white/5">
                    {new Date(test.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}