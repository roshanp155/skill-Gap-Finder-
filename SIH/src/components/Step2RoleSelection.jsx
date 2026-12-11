import React, { useMemo } from 'react';
import { TrendingUp, CheckCircle2 } from 'lucide-react';

/**
 * Robust Degree-to-Role Mapping Configuration
 * Uses a strict priority order to prevent keyword collision (e.g. B.Com with Statistics in the title)
 */
export const DEGREE_ROLE_RECOMMENDATIONS = {
  // PRIORITY 1: Commerce & Business
  commerce: [
    {
      id: "financial_analyst",
      title: "Financial Analyst",
      category: "Finance & Banking",
      demand: "96% Market Demand",
      demandScore: "96% Market Demand",
      demandPercentage: 96,
      trending: "Financial Modeling, Risk Analysis, Power BI",
      badge: "Corporate Cadre",
      badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
      skills: ["Excel", "Financial Math", "Valuation", "Accounting"],
      requiredSkills: ["Excel", "Financial Math", "Valuation", "Accounting"]
    },
    {
      id: "business_auditor",
      title: "Business Auditor",
      category: "Finance & Compliance",
      demand: "92% Market Demand",
      demandScore: "92% Market Demand",
      demandPercentage: 92,
      trending: "Compliance, GAAP, Internal Controls",
      badge: "Statutory Standards",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      skills: ["Auditing", "Risk Assessment", "Taxation", "ERP"],
      requiredSkills: ["Auditing", "Risk Assessment", "Taxation", "ERP"]
    },
    {
      id: "fintech_pm",
      title: "Fintech Product Manager",
      category: "Product & Management",
      demand: "94% High Growth",
      demandScore: "94% High Growth",
      demandPercentage: 94,
      trending: "Agile, Payment Gateways, Product Strategy",
      badge: "Digital Banking",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      skills: ["Product Management", "API Design", "Agile", "UX"],
      requiredSkills: ["Product Management", "API Design", "Agile", "UX"]
    },
    {
      id: "operations_manager",
      title: "Operations Manager",
      category: "Operations & Supply Chain",
      demand: "90% Steady Demand",
      demandScore: "90% Steady Demand",
      demandPercentage: 90,
      trending: "Supply Chain, Process Optimization",
      badge: "Strategy & Execution",
      badgeColor: "bg-yellow-50 text-yellow-800 border-yellow-200",
      skills: ["Six Sigma", "Operations", "Logistics", "Lean"],
      requiredSkills: ["Six Sigma", "Operations", "Logistics", "Lean"]
    }
  ],

  // PRIORITY 2: Tech & Engineering
  engineering: [
    {
      id: "fullstack",
      title: "Full Stack Web Developer",
      category: "Software Engineering",
      demand: "95% Market Demand",
      demandScore: "95% Market Demand",
      demandPercentage: 95,
      trending: "React 19, TypeScript, Cloud Native, Next.js",
      badge: "Top Industry Demand",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      skills: ["React", "Node.js", "TypeScript", "Tailwind CSS", "RESTful APIs", "Docker", "PostgreSQL", "Git"],
      requiredSkills: ["React", "Node.js", "TypeScript", "Tailwind CSS", "RESTful APIs", "Docker", "PostgreSQL", "Git"]
    },
    {
      id: "ai_engineer",
      title: "AI / ML Solutions Engineer",
      category: "Artificial Intelligence",
      demand: "96% High Growth",
      demandScore: "96% High Growth",
      demandPercentage: 96,
      trending: "LLMs, Vector Databases, RAG, PyTorch",
      badge: "Exponential Growth",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
      skills: ["Python", "PyTorch / TensorFlow", "Vector Databases", "LangChain / LLM APIs", "Model Deployment", "Docker"],
      requiredSkills: ["Python", "PyTorch / TensorFlow", "Vector Databases", "LangChain / LLM APIs", "Model Deployment", "Docker"]
    },
    {
      id: "cloud_devops",
      title: "Cloud & DevOps Architect",
      category: "Cloud & Infrastructure",
      demand: "94% Market Demand",
      demandScore: "94% Market Demand",
      demandPercentage: 94,
      trending: "Kubernetes, Terraform, AWS, Microservices",
      badge: "Enterprise Standard",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
      skills: ["Linux Admin", "Docker", "Kubernetes", "AWS / NIC Meghraj Cloud", "Terraform", "CI/CD Pipelines"],
      requiredSkills: ["Linux Admin", "Docker", "Kubernetes", "AWS / NIC Meghraj Cloud", "Terraform", "CI/CD Pipelines"]
    },
    {
      id: "mobile_dev",
      title: "Mobile App Developer",
      category: "Software Engineering",
      demand: "92% Mobile Demand",
      demandScore: "92% Mobile Demand",
      demandPercentage: 92,
      trending: "Flutter 3, React Native, Cross-Platform UI",
      badge: "High Consumer Demand",
      badgeColor: "bg-teal-50 text-teal-700 border-teal-200",
      skills: ["React Native", "Flutter", "TypeScript / Dart", "Mobile UI Design", "REST APIs", "State Management"],
      requiredSkills: ["React Native", "Flutter", "TypeScript / Dart", "Mobile UI Design", "REST APIs", "State Management"]
    }
  ],

  // PRIORITY 3: Pure Science / Math / Stats (MoSPI Core Cadres)
  statistics: [
    {
      id: "data_analyst",
      title: "MoSPI Statistical Data Analyst",
      category: "Public Sector & Governance",
      demand: "98% Government Priority",
      demandScore: "98% Government Priority",
      demandPercentage: 98,
      trending: "NSSO Surveys, National Indicator Framework, R, Python",
      badge: "National Priority",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      skills: ["Python", "R Programming", "Statistical Inference", "National Sampling (NSSO)", "SQL", "Tableau / PowerBI"],
      requiredSkills: ["Python", "R Programming", "Statistical Inference", "National Sampling (NSSO)", "SQL", "Tableau / PowerBI"]
    },
    {
      id: "data_scientist",
      title: "Data Scientist",
      category: "Data & AI",
      demand: "97% Market Demand",
      demandScore: "97% Market Demand",
      demandPercentage: 97,
      trending: "Predictive Modeling, Scikit-Learn, Deep Learning",
      badge: "High Growth",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
      skills: ["Python", "Machine Learning", "Statistical Modeling", "Pandas", "Scikit-Learn", "SQL", "Deep Learning"],
      requiredSkills: ["Python", "Machine Learning", "Statistical Modeling", "Pandas", "Scikit-Learn", "SQL", "Deep Learning"]
    },
    {
      id: "quant_analyst",
      title: "Quantitative Analyst",
      category: "Finance & Analytics",
      demand: "94% High Demand",
      demandScore: "94% High Demand",
      demandPercentage: 94,
      trending: "Algorithmic Risk, Econometrics, Time Series",
      badge: "Specialized Cadre",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      skills: ["Probability & Statistics", "Python / R", "Mathematical Modeling", "Financial Econometrics", "SQL"],
      requiredSkills: ["Probability & Statistics", "Python / R", "Mathematical Modeling", "Financial Econometrics", "SQL"]
    },
    {
      id: "bi_developer",
      title: "BI Developer",
      category: "Data & AI",
      demand: "93% Industry Demand",
      demandScore: "93% Industry Demand",
      demandPercentage: 93,
      trending: "Power BI DAX, Enterprise Data Warehouses, Tableau",
      badge: "Enterprise Standard",
      badgeColor: "bg-sky-50 text-sky-700 border-sky-200",
      skills: ["Power BI", "Tableau", "SQL Data Warehousing", "ETL Pipelines", "DAX", "Data Modeling"],
      requiredSkills: ["Power BI", "Tableau", "SQL Data Warehousing", "ETL Pipelines", "DAX", "Data Modeling"]
    }
  ]
};

// PRIORITY 4: Generic Fallback
DEGREE_ROLE_RECOMMENDATIONS.default = [
  DEGREE_ROLE_RECOMMENDATIONS.engineering[0], // Full Stack Web Developer
  DEGREE_ROLE_RECOMMENDATIONS.statistics[0],  // MoSPI Statistical Data Analyst
  DEGREE_ROLE_RECOMMENDATIONS.commerce[0],    // Financial Analyst
  DEGREE_ROLE_RECOMMENDATIONS.engineering[1]  // AI / ML Solutions Engineer
];

/**
 * Strict Priority-Based Substring Matching Function
 * 1. Commerce & Business (Checks first to catch "B.Com" even if it contains "Statistics" in the name)
 * 2. Tech & Engineering
 * 3. Pure Science / Math / Stats (Will only trigger if B.Com or B.Tech was NOT in the string)
 * 4. Generic Fallback
 */
export const getRecommendedRoles = (degree) => {
  const lowerDegree = degree?.toLowerCase() || "";

  // PRIORITY 1: Commerce & Business (Catches B.Com even if it has "Statistics" in the name)
  if (
    lowerDegree.includes("b.com") || 
    lowerDegree.includes("commerce") || 
    lowerDegree.includes("bba") || 
    lowerDegree.includes("mba") ||
    lowerDegree.includes("finance") ||
    lowerDegree.includes("accounting") ||
    lowerDegree.includes("banking")
  ) {
    return DEGREE_ROLE_RECOMMENDATIONS.commerce;
  }

  // PRIORITY 2: Tech & Engineering
  if (
    lowerDegree.includes("b.tech") || 
    lowerDegree.includes("b.e") || 
    lowerDegree.includes("bca") || 
    lowerDegree.includes("mca") || 
    lowerDegree.includes("computer") || 
    lowerDegree.includes("software") || 
    lowerDegree.includes("it") ||
    lowerDegree.includes("information technology")
  ) {
    return DEGREE_ROLE_RECOMMENDATIONS.engineering;
  }

  // PRIORITY 3: Pure Science / Math / Stats (Will only hit if B.Com/B.Tech wasn't found)
  if (
    lowerDegree.includes("b.sc") || 
    lowerDegree.includes("statistics") || 
    lowerDegree.includes("mathematics") ||
    lowerDegree.includes("data analytics") ||
    lowerDegree.includes("data science") ||
    lowerDegree.includes("quantitative") ||
    lowerDegree.includes("actuarial")
  ) {
    return DEGREE_ROLE_RECOMMENDATIONS.statistics;
  }

  // PRIORITY 4: Generic Fallback
  return DEGREE_ROLE_RECOMMENDATIONS.default;
};

// Backward-compatible alias
export const getRecommendedRolesForDegree = getRecommendedRoles;

export default function Step2RoleSelection({
  selectedRole,
  selectedDegree,
  onSelectRole,
  roleDemandMap = {},
  onBack,
  onNext
}) {
  // Strict priority-based contextual resolution
  const contextualQuickRoles = useMemo(() => {
    return getRecommendedRoles(selectedDegree);
  }, [selectedDegree]);

  const cleanDegreeTitle = selectedDegree 
    ? selectedDegree.split('/')[0].split('(')[0].trim() 
    : null;

  return (
    <div className="max-w-3xl mx-auto space-y-7">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-emerald-50 text-emerald-800 border border-emerald-200">
            MoSPI Statistical Cadres & Industry Benchmark
          </span>
          <span className="text-[11px] font-semibold text-slate-400">&bull; 500+ National Job Profiles</span>
        </div>
        <h3 className="text-2xl font-bold font-display text-slate-900">
          Step 2: Select Your Target Career Role
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Pick your target position to compute competency gaps against official MoSPI cadres and high-growth benchmarks.
        </p>
      </div>

      {/* Dynamic Contextual 4 Quick Select Cards */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span>
              {cleanDegreeTitle ? `Recommended Roles for ${cleanDegreeTitle}` : "Top In-Demand Career Roles"}
            </span>
          </label>
          <span className="text-[11px] text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full font-bold border border-blue-200">
            {cleanDegreeTitle ? "Contextual AI Mapping" : "1-Click Shortcut"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contextualQuickRoles.map((role) => {
            const isSelected = selectedRole?.id === role.id;
            const dynamicDemand = roleDemandMap[role.id];

            return (
              <div
                key={role.id || role.title}
                onClick={() => onSelectRole(role)}
                className={`group relative p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'border-blue-900 bg-blue-50/70 shadow-md ring-2 ring-blue-900/10 scale-[1.01]'
                    : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50/80 hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${role.badgeColor || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                      {role.category || 'Career Track'}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="w-5 h-5 text-blue-900" />
                    )}
                  </div>

                  <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition-colors mb-1.5">
                    {role.title}
                  </h4>

                  {/* Market Demand Stat & Trending */}
                  <div className="mb-3.5">
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>{dynamicDemand?.demand_score || role.demandScore || role.demand}</span>
                    </span>
                    {(dynamicDemand?.trending_skills || role.trending) && (
                      <div className="flex items-center gap-1 text-[10px] text-slate-500 mt-1">
                        <span className="font-bold text-slate-600">Trending:</span>
                        <span className="truncate">{role.trending || (dynamicDemand?.trending_skills && dynamicDemand.trending_skills.slice(0, 3).join(", "))}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <p className="text-[11px] text-slate-500 mb-1.5 font-medium">Core Required Competencies:</p>
                  <div className="flex flex-wrap gap-1">
                    {(role.requiredSkills || role.skills || []).slice(0, 4).map((skill, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-md border border-slate-200">
                        {skill}
                      </span>
                    ))}
                    {(role.requiredSkills || role.skills || []).length > 4 && (
                      <span className="text-[10px] text-slate-400 font-bold self-center">
                        +{(role.requiredSkills || role.skills).length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="pt-4 flex items-center justify-between border-t border-slate-100">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs"
        >
          &larr; Back to Degree
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!selectedRole}
          className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 disabled:opacity-50 text-white font-bold text-xs shadow-md"
        >
          Next: Known Skills &rarr;
        </button>
      </div>
    </div>
  );
}
