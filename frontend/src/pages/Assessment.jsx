import { useRef, useState, useEffect, useCallback } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import Webcam from "react-webcam";
import api from "../api/axios";
import useProctoring from "../hooks/useProctoring";

// New CodeMirror Imports
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';

export default function Assessment() {
  const { testCode } = useParams();
  const [searchParams] = useSearchParams();
  const candidateName = searchParams.get("name") || "Candidate";
  const navigate = useNavigate();

  // Reference for the Webcam
  const webcamRef = useRef(null);
  
  // NEW: Track when the camera is officially powered on
  const [isCameraReady, setIsCameraReady] = useState(false); 
  
  // Pass that new state into our hook!
  const telemetry = useProctoring(webcamRef, isCameraReady);

  // Test State
  const [testData, setTestData] = useState(null);
  const [code, setCode] = useState("# Write your Python solution here...\n");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  
  // Telemetry State
  const [timeLeft, setTimeLeft] = useState(3600); // Default 60 mins
  const [pasteCount, setPasteCount] = useState(0);
  const [tabSwitchCount, setTabSwitchCount] = useState(0); // <-- NEW: Tab switch state

  // 1. Fetch the Test Data from Backend
  useEffect(() => {
    const fetchTest = async () => {
      try {
        const res = await api.get(`/tests/code/${testCode}`);
        setTestData(res.data);
        if (res.data.durationMinutes) {
          setTimeLeft(res.data.durationMinutes * 60);
        }
      } catch (err) {
        alert("Invalid Test Code or Test not found.");
        navigate("/login");
      }
    };
    fetchTest();
  }, [testCode, navigate]);

  // 2. Timer Logic
  useEffect(() => {
    if (timeLeft <= 0) {
      handleFinalSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // 3. Telemetry: Paste Tracking
  useEffect(() => {
    const handlePaste = () => {
      setPasteCount((prev) => prev + 1);
    };
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, []);

  // 3.5 Telemetry: Tab Switching Tracking (NEW)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitchCount((prev) => prev + 1);
        // Fire a strict warning popup the moment they leave
        alert("SECURITY WARNING: You have navigated away from the assessment window. This action has been logged.");
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // 4. Run Code via Backend
  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput("Executing algorithm securely...");
    try {
      const res = await api.post("/tests/execute", { code, language: "python" });
      setOutput(res.data.output || "Execution finished with no output.");
    } catch (err) {
      setOutput(err.response?.data?.error || "Error executing code on server.");
    } finally {
      setIsRunning(false);
    }
  };

  // 5. Final Submit to Backend
  const handleFinalSubmit = async () => {
    try {
      await api.post("/submissions", {
        testCode: testCode,
        userName: candidateName,
        code: code,
        pasteCount: pasteCount,
        tabSwitchCount: tabSwitchCount, // <-- NEW: Send tab switches to backend
        multiFaceCount: telemetry.multiFaceCount || 0, 
        absenceCount: telemetry.absenceCount || 0,
      });
      alert("Test submitted securely. You may now close this window.");
      navigate("/login");
    } catch (err) {
      alert("Failed to submit test. Please contact administrator.");
    }
  };

  // Format Timer
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  if (!testData) {
    return (
      <div className="min-h-screen bg-[#030014] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030014] flex flex-col font-sans text-slate-200 h-screen overflow-hidden">
      
      {/* Top HUD (Heads Up Display) */}
      <header className="h-16 bg-[#09090b] border-b border-white/10 flex items-center justify-between px-6 shrink-0 z-20">
        <div className="flex items-center gap-4">
          <div className="px-3 py-1 bg-white/5 border border-white/10 rounded text-sm font-mono text-emerald-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            ENV: {testCode}
          </div>
          <h1 className="text-lg font-bold text-white tracking-wide">{testData.title}</h1>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-xs text-slate-400 uppercase tracking-widest">Candidate</p>
            <p className="font-semibold">{candidateName}</p>
          </div>
          
          {/* Critical Timer */}
          <div className={`px-4 py-2 rounded-lg font-mono text-xl font-bold border ${timeLeft < 300 ? 'bg-rose-500/10 text-rose-400 border-rose-500/30' : 'bg-white/5 text-slate-200 border-white/10'}`}>
            {formatTime(timeLeft)}
          </div>

          <button 
            onClick={handleFinalSubmit}
            className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)]"
          >
            End Test
          </button>
        </div>
      </header>

      {/* Main Split Layout */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* LEFT PANEL: Problem & Camera */}
        <div className="w-[400px] flex flex-col border-r border-white/10 bg-[#09090b]/50 shrink-0">
          
          {/* Camera Feed Container */}
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Security Feed</span>
              <span className="text-xs bg-rose-500/20 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse"></span>
                REC
              </span>
            </div>
            <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black aspect-video flex items-center justify-center shadow-inner">
              <Webcam 
                audio={false} 
                ref={webcamRef} 
                className="absolute inset-0 w-full h-full object-cover"
                mirrored={true}
                onUserMedia={() => setIsCameraReady(true)} // <-- NEW: Tells the app the video is live!
              />
              {/* Scanline overlay effect */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50"></div>
            </div>
            
            {/* Live Telemetry Data Display */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="bg-white/5 border border-white/5 rounded-lg p-2 flex flex-col">
                <span className="text-[10px] text-slate-500 uppercase">Clipboard Events</span>
                <span className={`font-mono text-sm ${pasteCount > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {pasteCount}
                </span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-lg p-2 flex flex-col">
                <span className="text-[10px] text-slate-500 uppercase">Face Tracking</span>
                <span className={`font-mono text-sm ${telemetry?.multiFaceCount > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {telemetry?.multiFaceCount > 0 ? `${telemetry.multiFaceCount} Flags` : 'Locked'}
                </span>
              </div>
            </div>

            {/* AI Status Badge */}
            <div className="mt-2 py-1 px-2 rounded bg-black/40 border border-white/5 text-[10px] text-slate-400 uppercase tracking-widest text-center">
              AI Status: <span className={telemetry?.status?.includes('Warning') ? 'text-rose-400' : 'text-emerald-400'}>{telemetry?.status || 'Booting...'}</span>
            </div>
          </div>

          {/* Problem Statement */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            <h2 className="text-xl font-bold text-white mb-4">Problem Statement</h2>
            <div className="prose prose-invert prose-sm">
              <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                {testData.problemStatement}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Code Editor & Terminal */}
        <div className="flex-1 flex flex-col bg-[#0d1117] relative">
          
          {/* CodeMirror Editor Wrapper */}
          <div className="flex-1 relative pt-2 overflow-auto">
            <CodeMirror
              value={code}
              height="100%"
              theme={vscodeDark}
              extensions={[python()]}
              onChange={(val) => setCode(val)}
              className="h-full text-[15px] font-mono"
              basicSetup={{
                lineNumbers: true,
                highlightActiveLineGutter: true,
                foldGutter: true,
                dropCursor: true,
                allowMultipleSelections: true,
                indentOnInput: true,
              }}
            />
          </div>

          {/* Terminal / Output Console */}
          <div className="h-64 border-t border-white/10 bg-[#09090b] flex flex-col shrink-0">
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-[#161b22]">
              <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Execution Output</span>
              <button 
                onClick={handleRunCode}
                disabled={isRunning}
                className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium rounded transition-colors flex items-center gap-2"
              >
                {isRunning ? (
                  <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4l12 6-12 6z" /></svg>
                )}
                Run Code
              </button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto font-mono text-sm text-slate-300 whitespace-pre-wrap custom-scrollbar">
              {output || "> Ready for execution..."}
            </div>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { height: 8px; width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.2); }
      `}} />
    </div>
  );
}