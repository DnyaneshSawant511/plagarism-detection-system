import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function SubmissionDetail() {
  const { id } = useParams();
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const res = await api.get(`/submissions/detail/${id}`);
        setSubmission(res.data);
      } catch (err) {
        console.error("Error fetching submission details", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubmission();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030014] flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!submission) return <div className="text-white p-10">Submission not found</div>;

  // Extract raw telemetry
  const pastes = submission.pasteCount || 0;
  const multiFaces = submission.multiFaceCount || 0;
  const absenceEvents = submission.absenceCount || 0;
  const tabSwitches = submission.tabSwitchCount || 0;

  // ⏱️ SMART TIME CALCULATION
  // Since our AI logs 1 absence event every 5 seconds, we multiply to get real time!
  const absenceSeconds = absenceEvents * 5;

  const formatAbsenceTime = (secs) => {
    if (secs === 0) return "0s";
    if (secs < 60) return `${secs}s`;
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}m ${s}s`;
  };

  // ⚖️ FAIR-PLAY THRESHOLDS
  // Tune these limits to decide what triggers a red flag on the dashboard
  const THRESHOLDS = {
    paste: 15,         // Allow up to 15 copy/pastes for normal workflow
    tabSwitch: 3,      // Allow up to 3 accidental tab switches
    absenceSecs: 90,   // Allow 1.5 minutes total for washroom/water breaks
    multiFace: 0       // ZERO tolerance for a second person in the frame
  };

  // Check which specific metrics crossed the line
  const flagPaste = pastes > THRESHOLDS.paste;
  const flagTab = tabSwitches > THRESHOLDS.tabSwitch;
  const flagAbsence = absenceSeconds > THRESHOLDS.absenceSecs;
  const flagMultiFace = multiFaces > THRESHOLDS.multiFace;

  // Determine Overall Status
  const isFlagged = flagPaste || flagTab || flagAbsence || flagMultiFace;
  const statusText = isFlagged ? "Flagged for Review" : "Clear";
  const statusColor = isFlagged 
    ? "text-rose-400 border-rose-500/30 bg-rose-500/10" 
    : "text-emerald-400 border-emerald-500/30 bg-emerald-500/10";

  return (
    <div className="min-h-screen bg-[#030014] relative overflow-x-hidden flex flex-col font-sans text-slate-200">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <div className="relative z-20 border-b border-white/5 bg-black/20 backdrop-blur-md">
        <Navbar />
      </div>

      <div className="relative z-10 flex-grow w-full max-w-7xl mx-auto p-6 md:p-12">
        
        {/* Navigation */}
        <Link to={`/tests/${submission.testId?._id || submission.testId}`} className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group">
          <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="font-medium text-sm tracking-wide">Return to Test Dashboard</span>
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-4xl font-light text-slate-400 mb-2">
              Candidate: <span className="font-extrabold text-white">{submission.userName}</span>
            </h1>
            <div className="flex items-center gap-2 text-sm text-slate-500 font-mono">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {new Date(submission.submittedAt).toLocaleString()}
            </div>
          </div>

          <div className={`px-5 py-2.5 rounded-lg border backdrop-blur-sm flex items-center gap-2 ${statusColor}`}>
            <span className="font-bold tracking-widest uppercase text-sm">Status: {statusText}</span>
          </div>
        </div>

        {/* 4-CARD TELEMETRY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          
          {/* Card 1: Clipboard */}
          <div className={`p-5 rounded-2xl border bg-black/40 backdrop-blur-md flex items-center justify-between transition-colors ${flagPaste ? 'border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'border-white/5'}`}>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-semibold text-slate-500 mb-1">Clipboard Events</p>
              <p className={`text-3xl font-mono font-bold ${flagPaste ? 'text-amber-400' : 'text-slate-300'}`}>{pastes}</p>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${flagPaste ? 'bg-amber-500/10 text-amber-400' : 'bg-white/5 text-slate-500'}`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            </div>
          </div>

          {/* Card 2: Multiple Faces */}
          <div className={`p-5 rounded-2xl border bg-black/40 backdrop-blur-md flex items-center justify-between transition-colors ${flagMultiFace ? 'border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.1)]' : 'border-white/5'}`}>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-semibold text-slate-500 mb-1">Multiple Faces</p>
              <p className={`text-3xl font-mono font-bold ${flagMultiFace ? 'text-rose-400' : 'text-slate-300'}`}>{multiFaces}</p>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${flagMultiFace ? 'bg-rose-500/10 text-rose-400' : 'bg-white/5 text-slate-500'}`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            </div>
          </div>

          {/* Card 3: Subject Absences (Time-based!) */}
          <div className={`p-5 rounded-2xl border bg-black/40 backdrop-blur-md flex items-center justify-between transition-colors ${flagAbsence ? 'border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'border-white/5'}`}>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-semibold text-slate-500 mb-1">Time Absent</p>
              <p className={`text-3xl font-mono font-bold ${flagAbsence ? 'text-amber-400' : 'text-slate-300'}`}>
                {formatAbsenceTime(absenceSeconds)}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${flagAbsence ? 'bg-amber-500/10 text-amber-400' : 'bg-white/5 text-slate-500'}`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
            </div>
          </div>

          {/* Card 4: Tab Switches */}
          <div className={`p-5 rounded-2xl border bg-black/40 backdrop-blur-md flex items-center justify-between transition-colors ${flagTab ? 'border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'border-white/5'}`}>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-semibold text-slate-500 mb-1">Tab Switches</p>
              <p className={`text-3xl font-mono font-bold ${flagTab ? 'text-amber-400' : 'text-slate-300'}`}>{tabSwitches}</p>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${flagTab ? 'bg-amber-500/10 text-amber-400' : 'bg-white/5 text-slate-500'}`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            </div>
          </div>

        </div>

        {/* Code Box */}
        <div className="bg-[#0d1117] rounded-xl border border-white/10 overflow-hidden shadow-2xl">
          <div className="bg-[#161b22] px-4 py-3 flex items-center gap-2 border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
            <span className="ml-2 text-xs font-mono text-slate-500">source_code.py</span>
          </div>
          <pre className="p-6 text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed overflow-x-auto">
            {submission.code}
          </pre>
        </div>

      </div>
    </div>
  );
}