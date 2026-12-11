import React, { useState } from 'react';
import {
  Building2,
  Download,
  Users,
  AlertTriangle,
  TrendingUp,
  Award,
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileSpreadsheet,
  ArrowUpRight,
  Filter,
  BarChart3,
  ShieldAlert,
  GraduationCap,
  Sparkles,
  RefreshCw,
  Clock,
  Layers,
  Search
} from 'lucide-react';

// Default Institutional Benchmark Dataset
const DEFAULT_UNIVERSITY_DATA = {
  institution: {
    name: "Indian Institute of Engineering & Technology (IIET)",
    code: "UNIV-DEL-2026-904",
    accreditation: "NAAC A++ | NBA Accredited",
    location: "New Delhi, India",
    department: "Computer Science & Information Technology",
    lastSynced: "Today at 09:40 AM"
  },
  kpis: {
    totalEvaluated: 1245,
    evaluatedGrowth: "+14.8% vs last cycle",
    avgReadiness: 42,
    readinessBenchmark: 65, // National benchmark
    readinessStatus: "High Risk Deficit",
    mostTargetedRole: "Full Stack Web Developer",
    targetedRoleShare: "38% of cohort (473 candidates)",
    criticalDeficit: "Cloud & Docker",
    criticalDeficitUrgency: "Immediate Action Required"
  },
  departments: ["All Departments", "Computer Science (CSE)", "Information Tech (IT)", "Electronics & Comm (ECE)", "Data Science & AI"],
  batches: ["Class of 2026 (Final Year)", "Class of 2027 (Pre-Final Year)", "Class of 2028"],
  acquiredSkills: [
    { name: "HTML5 / CSS3 & Core UI", mastery: 95, studentCount: 1182, category: "Frontend Foundations" },
    { name: "C++ / Object-Oriented Programming", mastery: 88, studentCount: 1095, category: "Core CS" },
    { name: "Data Structures & Algorithms", mastery: 82, studentCount: 1020, category: "Core CS" },
    { name: "Git & Version Control", mastery: 78, studentCount: 971, category: "Dev Tools" },
    { name: "Relational SQL & Schema Design", mastery: 75, studentCount: 933, category: "Databases" },
    { name: "Core JavaScript (ES6+)", mastery: 71, studentCount: 883, category: "Frontend" }
  ],
  deficitSkills: [
    { 
      name: "Docker & Containerization", 
      gap: 85, 
      affectedStudents: 412, 
      industryDemand: "Very High (89% roles)",
      recommendation: "Curriculum Update Recommended",
      urgency: "critical"
    },
    { 
      name: "CI/CD & Cloud Deployments (AWS/GCP)", 
      gap: 80, 
      affectedStudents: 388, 
      industryDemand: "Very High (84% roles)",
      recommendation: "Curriculum Update Recommended",
      urgency: "critical"
    },
    { 
      name: "Next.js / Modern SSR Architectures", 
      gap: 70, 
      affectedStudents: 340, 
      industryDemand: "High (76% roles)",
      recommendation: "Curriculum Update Recommended",
      urgency: "high"
    },
    { 
      name: "Microservices & Distributed Systems", 
      gap: 68, 
      affectedStudents: 329, 
      industryDemand: "High (72% roles)",
      recommendation: "Lab Module Outdated",
      urgency: "high"
    },
    { 
      name: "REST API Security & OAuth2 Protocols", 
      gap: 64, 
      affectedStudents: 310, 
      industryDemand: "Medium-High (68% roles)",
      recommendation: "Hands-on Workshop Needed",
      urgency: "moderate"
    }
  ],
  interventions: [
    {
      id: "int-1",
      title: "Host a 3-Day Docker & Containerization Bootcamp",
      description: "400+ students in CSE/IT currently lack industry baseline containerization skills required by Tier-1 hiring partners.",
      impact: "Reduces Docker deficit by ~65%",
      targetGroup: "412 Final & Pre-Final Students",
      timeline: "Recommended: Next Weekend",
      badge: "High Impact",
      badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
      ctaText: "Schedule Bootcamp"
    },
    {
      id: "int-2",
      title: "Align Syllabus with MoSPI Data & NASSCOM QF Standards",
      description: "Map semester VI Cloud Computing elective directly to the National Skill Qualification Framework (NSQF Level 7).",
      impact: "Institutional Compliance +40%",
      targetGroup: "Academic Board & HOD Committee",
      timeline: "Target: Upcoming Senate Meeting",
      badge: "Policy Alignment",
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      ctaText: "Download Syllabus Patch"
    },
    {
      id: "int-3",
      title: "Launch Mandatory CI/CD Capstone Verification in Labs",
      description: "Enforce automated GitHub Actions and cloud deployment pipeline submissions for 8th-semester final year projects.",
      impact: "+55% in Real-World Employability",
      targetGroup: "All 1,245 Registered Students",
      timeline: "Immediate Implementation",
      badge: "Curriculum Fix",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      ctaText: "Deploy Lab Rubric"
    }
  ]
};

export default function UniversityDashboard({
  collegeName = "Indian Institute of Engineering & Technology (IIET)",
  customData = null
}) {
  const data = customData || DEFAULT_UNIVERSITY_DATA;

  // Filter States
  const [selectedDept, setSelectedDept] = useState("All Departments");
  const [selectedBatch, setSelectedBatch] = useState("Class of 2026 (Final Year)");
  const [isExporting, setIsExporting] = useState(false);
  const [exportNotice, setExportNotice] = useState(null);
  const [activeIntervention, setActiveIntervention] = useState(null);
  const [feedbackToast, setFeedbackToast] = useState(null);

  const showToast = (message) => {
    setFeedbackToast(message);
    setTimeout(() => {
      setFeedbackToast(null);
    }, 3500);
  };

  const handleExportMoSPI = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      showToast("MoSPI Skill Gap Compliance Report (PDF/XLS) generated successfully!");
    }, 1200);
  };

  const handleExecuteIntervention = (intervention) => {
    setActiveIntervention(intervention);
    showToast(`Action initiated: "${intervention.title}"`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 p-4 md:p-8">
      {/* Feedback Toast Notification */}
      {feedbackToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 border border-emerald-500/40 text-emerald-300 px-5 py-3.5 rounded-xl shadow-2xl backdrop-blur-md animate-bounce-short">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium text-slate-100">{feedbackToast}</span>
        </div>
      )}

      {/* Main Container */}
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* ========================================================= */}
        {/* 1. HEADER SECTION (Institutional Command Center)           */}
        {/* ========================================================= */}
        <header className="relative bg-gradient-to-r from-slate-900 via-slate-900/95 to-blue-950/80 border border-slate-800/80 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-xl overflow-hidden">
          {/* Subtle Institutional Background Glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-900/40 text-blue-300 border border-blue-700/50">
                  <Building2 className="w-3.5 h-3.5 text-blue-400" />
                  Institutional Command Center
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-800/50">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  MoSPI Analytics Active
                </span>
                <span className="text-xs text-slate-400 hidden sm:inline-block">
                  Synced: {data.institution.lastSynced}
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                Macro-Level Competency Analytics
              </h1>
              <p className="text-sm md:text-base text-slate-300 font-medium flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>for <strong className="text-white font-semibold">{collegeName || data.institution.name}</strong></span>
              </p>
            </div>

            {/* Header Right Actions: Export MoSPI Report */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleExportMoSPI}
                disabled={isExporting}
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-sm font-semibold shadow-lg shadow-emerald-900/40 border border-emerald-400/30 transition-all duration-200 active:scale-[0.98] disabled:opacity-75 cursor-pointer"
              >
                {isExporting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>Compiling MoSPI Audit...</span>
                  </>
                ) : (
                  <>
                    <FileSpreadsheet className="w-4 h-4 text-emerald-100 group-hover:scale-110 transition-transform" />
                    <span>Export MoSPI Report</span>
                    <Download className="w-4 h-4 text-emerald-200 opacity-70 group-hover:opacity-100 transition-opacity" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Institutional Filter Sub-Bar */}
          <div className="relative z-10 mt-6 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs md:text-sm">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 text-slate-400 font-medium">
                <Filter className="w-4 h-4 text-slate-500" />
                <span>Filters:</span>
              </div>

              {/* Department Selector */}
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="bg-slate-800/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs font-medium cursor-pointer"
              >
                {data.departments.map((dept, idx) => (
                  <option key={idx} value={dept} className="bg-slate-900 text-slate-200">
                    {dept}
                  </option>
                ))}
              </select>

              {/* Batch Selector */}
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="bg-slate-800/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs font-medium cursor-pointer"
              >
                {data.batches.map((batch, idx) => (
                  <option key={idx} value={batch} className="bg-slate-900 text-slate-200">
                    {batch}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-slate-400 text-xs flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-blue-400"></span>
              Cohort Size: <strong className="text-slate-200">{data.kpis.totalEvaluated} Undergraduates</strong>
            </div>
          </div>
        </header>

        {/* ========================================================= */}
        {/* 2. TOP KPI CARDS (4 High-Level Metric Grid)                */}
        {/* ========================================================= */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          
          {/* Card 1: Total Candidates Evaluated */}
          <div className="bg-slate-900/90 hover:bg-slate-900 border border-slate-800/90 hover:border-slate-700 rounded-2xl p-5 shadow-lg transition-all duration-200 group">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Total Evaluated
              </span>
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-105 transition-transform">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-white tracking-tight">
                {data.kpis.totalEvaluated.toLocaleString()}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{data.kpis.evaluatedGrowth}</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
              Verified across 4 engineering departments
            </div>
          </div>

          {/* Card 2: Average Industry Readiness */}
          <div className="bg-slate-900/90 hover:bg-slate-900 border border-slate-800/90 hover:border-amber-500/30 rounded-2xl p-5 shadow-lg transition-all duration-200 group">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Avg Industry Readiness
              </span>
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 group-hover:scale-105 transition-transform">
                <AlertTriangle className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-amber-400 tracking-tight">
                  {data.kpis.avgReadiness}%
                </span>
                <span className="text-xs text-slate-400 font-normal">
                  / 100% Target
                </span>
              </div>
              {/* Warning Indicator Badge */}
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                <span>{data.kpis.readinessStatus}</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex justify-between">
              <span>National Benchmark: {data.kpis.readinessBenchmark}%</span>
              <span className="text-rose-400 font-medium">-{data.kpis.readinessBenchmark - data.kpis.avgReadiness}% Gap</span>
            </div>
          </div>

          {/* Card 3: Most Targeted Role */}
          <div className="bg-slate-900/90 hover:bg-slate-900 border border-slate-800/90 hover:border-slate-700 rounded-2xl p-5 shadow-lg transition-all duration-200 group">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Most Targeted Role
              </span>
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 group-hover:scale-105 transition-transform">
                <Award className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xl font-extrabold text-white tracking-tight line-clamp-1">
                {data.kpis.mostTargetedRole}
              </div>
              <p className="text-xs font-medium text-indigo-300">
                {data.kpis.targetedRoleShare}
              </p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Runner-up: Data Analyst (27%)</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
            </div>
          </div>

          {/* Card 4: Most Critical Skill Deficit */}
          <div className="bg-slate-900/90 hover:bg-slate-900 border border-slate-800/90 hover:border-rose-500/30 rounded-2xl p-5 shadow-lg transition-all duration-200 group">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Critical Deficit
              </span>
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 group-hover:scale-105 transition-transform">
                <ShieldAlert className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xl font-extrabold text-rose-400 tracking-tight line-clamp-1">
                {data.kpis.criticalDeficit}
              </div>
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping"></span>
                <span>{data.kpis.criticalDeficitUrgency}</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
              85% candidate failure rate in live dev testing
            </div>
          </div>

        </section>

        {/* ========================================================= */}
        {/* 3. CORE ANALYTICS: GAP ANALYSIS (Two-Column Section)      */}
        {/* ========================================================= */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
                <BarChart3 className="w-6 h-6 text-emerald-400" />
                Institutional Competency & Gap Analysis
              </h2>
              <p className="text-xs md:text-sm text-slate-400">
                Comparing strong university foundations against live market deficits
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-500"></span>
                <span className="text-slate-300">Syllabus Strength (Acquired)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-rose-500"></span>
                <span className="text-slate-300">Industry Deficit (Gap)</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* COLUMN A: Top Acquired Skills */}
            <div className="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg font-bold text-white">
                        Top Acquired Skills
                      </h3>
                      <p className="text-xs text-slate-400">
                        What your curriculum teaches effectively
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950 text-emerald-300 border border-emerald-700/50">
                    High Proficiency
                  </span>
                </div>

                {/* Acquired Skills Progress Bars */}
                <div className="space-y-4">
                  {data.acquiredSkills.map((skill, index) => (
                    <div key={index} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs md:text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-200">{skill.name}</span>
                          <span className="text-[11px] text-slate-400 px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700">
                            {skill.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 font-mono">
                          <span className="text-xs text-slate-400">({skill.studentCount} students)</span>
                          <span className="font-bold text-emerald-400">{skill.mastery}%</span>
                        </div>
                      </div>

                      {/* Progress Bar with Emerald Glow */}
                      <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden p-0.5">
                        <div
                          className="bg-gradient-to-r from-emerald-600 to-teal-400 h-full rounded-full transition-all duration-700 ease-out shadow-sm"
                          style={{ width: `${skill.mastery}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span>Evaluated across code submissions & semester lab exams</span>
                <span className="text-emerald-400 font-medium">92% Baseline Pass</span>
              </div>
            </div>

            {/* COLUMN B: Highest Skill Deficits */}
            <div className="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400">
                      <AlertCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg font-bold text-white">
                        Highest Skill Deficits
                      </h3>
                      <p className="text-xs text-slate-400">
                        Critical industry gaps identified in student assessments
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-950 text-rose-300 border border-rose-700/50">
                    Action Required
                  </span>
                </div>

                {/* Deficit Skills Progress Bars */}
                <div className="space-y-4">
                  {data.deficitSkills.map((skill, index) => (
                    <div key={index} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs md:text-sm">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-slate-200">{skill.name}</span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-600/40">
                            <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                            {skill.recommendation}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 font-mono">
                          <span className="text-xs text-slate-400">({skill.affectedStudents} fail)</span>
                          <span className="font-bold text-rose-400">{skill.gap}% gap</span>
                        </div>
                      </div>

                      {/* Progress Bar with Red/Orange Gradient */}
                      <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden p-0.5">
                        <div
                          className="bg-gradient-to-r from-amber-500 via-rose-500 to-red-600 h-full rounded-full transition-all duration-700 ease-out shadow-sm"
                          style={{ width: `${skill.gap}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="text-rose-400 font-medium">Top bottleneck for placement hiring rate</span>
                <span>MoSPI Benchmark Gap: High</span>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. ACTIONABLE INSIGHTS & INTERVENTIONS                    */}
        {/* ========================================================= */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
                <Sparkles className="w-6 h-6 text-amber-400" />
                Recommended Institutional Interventions
              </h2>
              <p className="text-xs md:text-sm text-slate-400">
                AI-synthesized remedial action plans for HODs, Deans, and Placement Officers
              </p>
            </div>
            <span className="text-xs text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              3 High-Priority Directives
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.interventions.map((item) => (
              <div
                key={item.id}
                className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 shadow-xl flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="space-y-4">
                  {/* Top Badge & Target Group */}
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      {item.timeline}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Impact & Target Metrics */}
                  <div className="space-y-2 bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Projected Outcome:</span>
                      <span className="font-semibold text-emerald-400">{item.impact}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Target Cohort:</span>
                      <span className="text-slate-200 font-medium">{item.targetGroup}</span>
                    </div>
                  </div>
                </div>

                {/* Action CTA Button */}
                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <button
                    onClick={() => handleExecuteIntervention(item)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <span>{item.ctaText}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-300 transition-colors" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. FOOTER & COMPLIANCE METADATA                           */}
        {/* ========================================================= */}
        <footer className="border-t border-slate-800/80 pt-6 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-slate-400" />
            <span>Institutional ID: <strong className="text-slate-300">{data.institution.code}</strong></span>
            <span className="hidden sm:inline">•</span>
            <span>{data.institution.accreditation}</span>
          </div>
          <div className="flex items-center gap-3">
            <span>MoSPI Smart India Hackathon 2026</span>
            <span>•</span>
            <span className="text-emerald-400 font-medium">Compliance Node Active</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
