import { useParams, Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import ForceGraph2D from "react-force-graph-2d";

export default function TestDetail() {
  const { id } = useParams();
  const [submissions, setSubmissions] = useState([]);
  const [test, setTest] = useState(null);
  const [graphData, setGraphData] = useState(null);
  const [clusters, setClusters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialFetchLoading, setInitialFetchLoading] = useState(true);
  const graphRef = useRef();

  // Upgraded: Neon/Dark-mode friendly cluster colors
  const clusterColors = [
    "#60a5fa", // Blue
    "#34d399", // Emerald
    "#fb923c", // Orange
    "#a78bfa", // Purple
    "#f87171", // Red
    "#facc15", // Yellow
    "#2dd4bf", // Teal
    "#94a3b8", // Slate
  ];

  const getSubmissionIdByName = (name) => {
    const sub = submissions.find((s) => s.userName === name);
    return sub ? sub._id : null;
  };

  useEffect(() => {
    const fetchTest = async () => {
      try {
        const res = await api.get(`/tests/${id}`);
        setTest(res.data);
      } catch (err) {
        console.error("Error fetching test", err);
      }
    };
    const fetchSubs = async () => {
      try {
        const res = await api.get(`/submissions/${id}`);
        setSubmissions(res.data);
      } catch (err) {
        console.error("Error fetching submissions", err);
      }
    };
    
    Promise.all([fetchTest(), fetchSubs()]).finally(() => setInitialFetchLoading(false));
  }, [id]);

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/plagiarism/${id}/graph`);

      // Assign cluster IDs and colors to nodes
      const clusterMap = {};
      res.data.clusters.forEach((cluster, idx) => {
        cluster.forEach((n) => {
          clusterMap[n.id] = idx;
        });
      });

      const coloredNodes = res.data.nodes.map((n) => ({
        ...n,
        clusterId: clusterMap[n.id],
        color: clusterColors[clusterMap[n.id] % clusterColors.length],
      }));

      setGraphData({
        nodes: coloredNodes,
        links: res.data.edges.map((e) => ({
          source: e.from,
          target: e.to,
          similarity: e.similarity,
          fromName: e.fromName,
          toName: e.toName,
        })),
      });

      setClusters(res.data.clusters);
    } catch (err) {
      console.error("Error generating report:", err);
      alert("Failed to compile analysis report.");
    } finally {
      setLoading(false);
    }
  };

  const getSubmissionByName = (name) =>
    submissions.find((s) => s.userName === name);

  return (
    <div className="min-h-screen bg-[#030014] relative overflow-x-hidden flex flex-col font-sans text-slate-200">
      
      {/* Premium Grid Texture Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* Ambient Lighting Orbs */}
      <div className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-20 border-b border-white/5 bg-black/20 backdrop-blur-md">
        <Navbar />
      </div>

      <div className="relative z-10 flex-grow w-full max-w-7xl mx-auto p-6 md:p-12">
        
        {/* Back Navigation */}
        <Link to="/home" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group">
          <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="font-medium text-sm tracking-wide">Return to Dashboard</span>
        </Link>

        {initialFetchLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="animate-fade-in-up">
            
            {/* Test Configuration Panel */}
            {test && (
              <div className="mb-12 backdrop-blur-xl bg-[#09090b]/80 border border-white/10 rounded-3xl p-8 relative overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="flex-1">
                    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 mb-4">
                      {test.title}
                    </h2>
                    <p className="text-slate-400 text-base leading-relaxed max-w-2xl mb-4">
                      {test.description}
                    </p>
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl text-sm text-slate-300 font-mono overflow-auto custom-scrollbar">
                      {test.problemStatement}
                    </div>
                  </div>
                  
                  {/* Secure Access Token Display */}
                  <div className="shrink-0 flex flex-col gap-2">
                    <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Environment Token</span>
                    <div className="px-5 py-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center gap-3">
                      <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                      </svg>
                      <span className="font-mono text-xl font-bold text-indigo-300 tracking-wider">{test.testCode}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Submissions Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 pb-4 border-b border-white/10 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Telemetry Logs</h2>
                <p className="text-slate-400 text-sm">Review individual candidate submissions ({submissions.length} total)</p>
              </div>
              
              {/* Premium Processing Button */}
              <button 
                onClick={handleGenerateReport}
                disabled={loading || submissions.length === 0}
                className="group relative inline-flex items-center justify-center px-6 py-2.5 font-medium text-white transition-all duration-300 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
              >
                <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
                {loading ? (
                  <>
                    <span className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    <span className="relative">Compiling Graph Data...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    <span className="relative">Generate Network Graph</span>
                  </>
                )}
              </button>
            </div>
            
            {/* Submissions List */}
            {submissions.length === 0 ? (
              <div className="text-center py-16 backdrop-blur-sm bg-white/5 border border-dashed border-white/10 rounded-2xl mb-12">
                <p className="text-slate-400">No telemetry data recorded yet. Waiting for candidate submissions...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                {submissions.map((sub) => (
                  <Link
                    key={sub._id}
                    to={`/submissions/${sub._id}`}
                    className="group flex flex-col p-5 backdrop-blur-md bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors shrink-0">
                        <span className="font-bold text-sm">{sub.userName.charAt(0).toUpperCase()}</span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-slate-200 group-hover:text-white transition-colors truncate">
                          {sub.userName}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
                          <span className="text-[10px] text-slate-500 uppercase tracking-wider">Logged</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-auto pt-3 border-t border-white/5">
                      <p className="text-xs font-mono text-slate-400">
                        {new Date(sub.submittedAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* --- GRAPH SECTION --- */}
            {graphData && (
              <div className="space-y-8 animate-fade-in-up">
                
                {/* 1. Force Graph UI */}
                <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                      Network Analysis Visualization
                    </h2>
                    <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-widest rounded-full">
                      Live Graph
                    </span>
                  </div>

                  <div 
                    className="mx-auto border border-white/10 rounded-2xl shadow-inner relative"
                    style={{ width: "100%", height: "600px", overflow: "hidden", backgroundColor: "#030014" }}
                  >
                    {/* Grid behind the graph */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
                    
                    <ForceGraph2D
                      ref={graphRef}
                      graphData={graphData}
                      nodeCanvasObject={(node, ctx, globalScale) => {
                        const label = node.label || node.name;
                        const fontSize = 14 / globalScale;
                        
                        // Draw Node Outline (Glow effect)
                        ctx.beginPath();
                        ctx.arc(node.x, node.y, 10, 0, 2 * Math.PI, false);
                        ctx.fillStyle = node.color || "#3182ce";
                        ctx.fill();
                        
                        // Inner Dot
                        ctx.beginPath();
                        ctx.arc(node.x, node.y, 4, 0, 2 * Math.PI, false);
                        ctx.fillStyle = "#ffffff";
                        ctx.fill();

                        // Label Text (White for dark mode)
                        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
                        ctx.textAlign = "center";
                        ctx.textBaseline = "middle";
                        ctx.fillStyle = "#e2e8f0"; 
                        ctx.fillText(label, node.x, node.y - 20);
                      }}
                      linkColor={() => "rgba(255, 255, 255, 0.15)"}
                      linkWidth={(link) => (link.similarity / 20)} // Thicker lines for higher similarity
                      enableNodeDrag={true}
                      cooldownTicks={50}
                      onEngineStop={() => {
                        if (graphRef.current) {
                          graphRef.current.zoomToFit(400, 100);
                        }
                      }}
                    />
                  </div>
                </div>

                {/* 2. CLUSTERS SECTION */}
                <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl">
                  <h3 className="text-xl font-bold mb-6 text-white border-b border-white/10 pb-4">
                    Detected Collaboration Clusters
                  </h3>
                  
                  {clusters.length === 0 ? (
                    <p className="text-slate-400 text-sm">No distinct cheating clusters detected by the algorithm.</p>
                  ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {clusters.map((cluster, idx) => (
                        <div key={idx} className="border border-white/10 rounded-2xl bg-white/5 p-5 relative overflow-hidden group">
                          <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: clusterColors[idx % clusterColors.length] }}></div>
                          
                          <div className="flex items-center mb-4 pl-2">
                            <h4 className="font-semibold text-lg text-white">Cluster Alpha-{idx + 1}</h4>
                            <span className="ml-auto text-xs font-mono text-slate-500 bg-black/30 px-2 py-1 rounded">
                              {cluster.length} Nodes
                            </span>
                          </div>
                          
                          <div className="flex flex-wrap gap-2 pl-2">
                            {cluster.map((c, i) => {
                              const sub = getSubmissionByName(c.name);
                              return sub ? (
                                <Link
                                  key={i}
                                  to={`/submissions/${sub._id}`}
                                  className="px-3 py-1.5 bg-black/40 border border-white/10 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:border-white/30 transition-colors"
                                >
                                  {c.name}
                                </Link>
                              ) : (
                                <span key={i} className="px-3 py-1.5 bg-black/40 border border-rose-500/30 rounded-lg text-sm font-medium text-rose-400">
                                  {c.name} (Missing)
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. EDGES / PAIRWISE TABLE */}
                <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl">
                  <h3 className="text-xl font-bold mb-6 text-white border-b border-white/10 pb-4">
                    High-Risk Pairwise Correlations
                  </h3>
                  <div className="overflow-x-auto custom-scrollbar rounded-xl border border-white/10">
                    <table className="min-w-full text-sm text-left whitespace-nowrap">
                      <thead className="bg-white/5 text-slate-400 uppercase tracking-widest text-[10px]">
                        <tr>
                          <th className="px-6 py-4 font-semibold">Match ID</th>
                          <th className="px-6 py-4 font-semibold">Candidate Alpha</th>
                          <th className="px-6 py-4 font-semibold">Candidate Beta</th>
                          <th className="px-6 py-4 font-semibold text-center">Correlation Index</th>
                          <th className="px-6 py-4 font-semibold text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-300 bg-black/20">
                        {graphData.links.map((link, idx) => {
                          const fromId = getSubmissionIdByName(link.fromName);
                          const toId = getSubmissionIdByName(link.toName);
                          const isHighRisk = link.similarity >= 80;

                          return (
                            <tr key={idx} className="hover:bg-white/5 transition-colors">
                              <td className="px-6 py-4 font-mono text-slate-500">#{String(idx + 1).padStart(3, '0')}</td>
                              <td className="px-6 py-4">
                                {fromId ? (
                                  <Link to={`/submissions/${fromId}`} className="font-medium hover:text-indigo-400 transition-colors">
                                    {link.fromName}
                                  </Link>
                                ) : ( link.fromName )}
                              </td>
                              <td className="px-6 py-4">
                                {toId ? (
                                  <Link to={`/submissions/${toId}`} className="font-medium hover:text-indigo-400 transition-colors">
                                    {link.toName}
                                  </Link>
                                ) : ( link.toName )}
                              </td>
                              <td className="px-6 py-4 text-center">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold font-mono ${
                                  isHighRisk ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                }`}>
                                  {link.similarity.toFixed(1)}%
                                </span>
                              </td>
                              <td className="px-6 py-4 text-center">
                                <Link 
                                  to={`/compare/${fromId}/${toId}`}
                                  className="inline-flex items-center justify-center p-2 rounded-lg bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-colors"
                                  title="Analyze Side-by-Side"
                                >
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 21h7a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v11m0 5l4.879-4.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242z" />
                                  </svg>
                                </Link>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}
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