import React from 'react';
import {
  Lock,
  Play,
  BookOpen,
  CheckCircle,
  ExternalLink,
  Sparkles
} from 'lucide-react';

const DEFAULT_STEPS = [
  {
    stepNumber: 1,
    title: "Step 1: Frontend Basics",
    skills: ["HTML5", "CSS3", "React.js"],
    isCurrent: true,
    isLocked: false,
    youtubeUrl: "https://www.youtube.com/results?search_query=React+JS+Frontend+Full+Course",
    docsUrl: "https://developer.mozilla.org/en-US/docs/Learn/Front-end_web_developer",
    docsLabel: "Read MDN Docs"
  },
  {
    stepNumber: 2,
    title: "Step 2: Backend & APIs",
    skills: ["Node.js", "Express", "PostgreSQL"],
    isCurrent: false,
    isLocked: true,
    youtubeUrl: "https://www.youtube.com/results?search_query=Node+Express+PostgreSQL+Backend+API+Masterclass",
    docsUrl: "https://nodejs.org/en/docs",
    docsLabel: "Node.js RFC Docs"
  },
  {
    stepNumber: 3,
    title: "Step 3: Cloud & Deployment",
    skills: ["Docker", "CI/CD", "AWS"],
    isCurrent: false,
    isLocked: true,
    youtubeUrl: "https://www.youtube.com/results?search_query=Docker+Kubernetes+AWS+Deployment+Masterclass",
    docsUrl: "https://docs.docker.com/get-started/",
    docsLabel: "Docker & Cloud Docs"
  }
];

export default function Roadmap({
  steps = DEFAULT_STEPS,
  title = "Your Learning Path"
}) {
  const handleOpen = (url) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-6 px-4">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          <span className="text-xs text-slate-500 font-medium">Curated zero-cost pathways</span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
          <Sparkles className="w-3.5 h-3.5 text-blue-500" />
          <span>Dual Pathways Active</span>
        </div>
      </div>

      {/* Vertical Tracker Layout */}
      <div className="relative pl-6 space-y-7 before:absolute before:left-[17px] before:top-3 before:bottom-3 before:w-[2px] before:bg-slate-200">
        {steps.map((step, idx) => {
          const isCompleted = step.isCompleted;
          const isCurrent = step.isCurrent ?? (!step.isLocked && idx === 0);
          const isLocked = step.isLocked ?? !isCurrent;

          return (
            <div key={step.stepNumber || idx} className="relative flex items-start gap-4">
              
              {/* Vertical Tracker Node Indicator */}
              <div
                className={`relative z-10 flex items-center justify-center w-9 h-9 rounded-full border-2 transition-all shrink-0 ${
                  isCurrent
                    ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/25"
                    : isCompleted
                    ? "bg-emerald-600 border-emerald-600 text-white"
                    : "bg-slate-100 border-slate-300 text-slate-400"
                }`}
              >
                {isCompleted ? (
                  <CheckCircle className="w-4 h-4" />
                ) : isLocked ? (
                  <Lock className="w-3.5 h-3.5" />
                ) : (
                  <span className="text-xs font-bold">{step.stepNumber || idx + 1}</span>
                )}
              </div>

              {/* Step Card */}
              <div
                className={`flex-1 rounded-2xl border p-4 sm:p-5 transition-all space-y-4 ${
                  isCurrent
                    ? "bg-white border-blue-200 shadow-sm"
                    : "bg-slate-50/70 border-slate-200/80 opacity-60"
                }`}
              >
                {/* Step Title & Skill Tags */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm font-bold ${
                        isCurrent ? "text-slate-900" : "text-slate-500"
                      }`}
                    >
                      {step.title}
                    </span>
                    {isCurrent && (
                      <span className="text-[10px] uppercase font-bold tracking-wide px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-200">
                        In Progress
                      </span>
                    )}
                  </div>

                  {/* Skill Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {step.skills?.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className={`text-xs px-2 py-0.5 rounded-md font-medium ${
                          isCurrent
                            ? "bg-slate-100 text-slate-700 border border-slate-200"
                            : "bg-slate-200/70 text-slate-500"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Dual Learning Pathway Actions */}
                {isCurrent ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {/* Pathway 1: YouTube Masterclass */}
                    <button
                      onClick={() => handleOpen(step.youtubeUrl)}
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 hover:text-rose-800 text-xs font-semibold border border-rose-200/80 transition-all active:scale-[0.98] cursor-pointer group"
                    >
                      <div className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-2.5 h-2.5 fill-white translate-x-[0.5px]" />
                      </div>
                      <span>YouTube Masterclass</span>
                    </button>

                    {/* Pathway 2: Official Documentation */}
                    <button
                      onClick={() => handleOpen(step.docsUrl)}
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 text-xs font-semibold border border-slate-200 transition-all active:scale-[0.98] cursor-pointer group"
                    >
                      <BookOpen className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
                      <span>{step.docsLabel || "Read Official Docs"}</span>
                      <ExternalLink className="w-3 h-3 text-slate-400 opacity-60 group-hover:opacity-100" />
                    </button>
                  </div>
                ) : (
                  /* Locked State */
                  <div className="flex items-center justify-between bg-slate-100/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Dual pathways locked</span>
                    </div>
                    <span className="text-[11px] font-medium text-slate-400">Complete previous step first</span>
                  </div>
                )}

              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
