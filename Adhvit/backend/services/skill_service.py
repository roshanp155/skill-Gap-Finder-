from typing import List, Dict, Tuple
from backend.models.skill import SkillAnalysisRequest, SkillAnalysisResponse, RoleBenchmark
from backend.services.igot_service import igot_service

# Predefined standard role benchmark matrices aligned with MoSPI and National Classification of Occupations (NCO-2015)
ROLE_BENCHMARKS: Dict[str, dict] = {
    "Full Stack Web Developer": {
        "id": "fullstack",
        "title": "Full Stack Web Developer",
        "category": "Software Engineering",
        "demand_score": "95% High Market Demand",
        "required_skills": [
            "HTML/CSS", "JavaScript", "TypeScript", "React", "Node.js", 
            "RESTful APIs", "SQL", "PostgreSQL", "Docker", "Git", "Cloud CI/CD", "System Architecture"
        ]
    },
    "MoSPI Statistical Data Analyst": {
        "id": "data_analyst",
        "title": "MoSPI Statistical Data Analyst",
        "category": "Public Sector & National Governance",
        "demand_score": "98% Government Priority (MoSPI PS-101)",
        "required_skills": [
            "Python", "R Programming", "Statistical Inference", "National Sampling (NSSO)",
            "SQL", "Tableau / PowerBI", "Time Series Forecasting", "Data Cleaning", "Data Governance"
        ]
    },
    "AI / ML Solutions Engineer": {
        "id": "ai_engineer",
        "title": "AI / ML Solutions Engineer",
        "category": "Artificial Intelligence & Automation",
        "demand_score": "96% High Growth Area",
        "required_skills": [
            "Python", "PyTorch / TensorFlow", "Vector Databases", "LangChain / LLM APIs",
            "Data Preprocessing", "Model Deployment", "Docker", "Linear Algebra & Probability"
        ]
    },
    "Cloud & DevOps Specialist": {
        "id": "cloud_devops",
        "title": "Cloud & DevOps Specialist",
        "category": "Infrastructure & Reliability",
        "demand_score": "92% Market Demand",
        "required_skills": [
            "Linux Admin", "Docker", "Kubernetes", "AWS / NIC Meghraj Cloud",
            "Terraform", "CI/CD Pipelines", "Monitoring (Prometheus)", "Networking & Security"
        ]
    }
}

# Skill synonyms dictionary for intelligent normalization
SKILL_ALIASES = {
    "js": "JavaScript",
    "ts": "TypeScript",
    "reactjs": "React",
    "react.js": "React",
    "nodejs": "Node.js",
    "node": "Node.js",
    "py": "Python",
    "postgres": "PostgreSQL",
    "r": "R Programming",
    "k8s": "Kubernetes",
    "ci/cd": "CI/CD Pipelines",
    "cicd": "CI/CD Pipelines",
    "timeseries": "Time Series Forecasting",
    "sampling": "National Sampling (NSSO)",
    "nsso": "National Sampling (NSSO)",
    "statistics": "Statistical Inference"
}

class SkillService:
    def get_all_roles(self) -> List[RoleBenchmark]:
        return [RoleBenchmark(**data) for data in ROLE_BENCHMARKS.values()]

    def normalize_skill(self, skill: str) -> str:
        """Cleans and maps skill string to canonical form using alias dictionary."""
        s = skill.strip().lower()
        if s in SKILL_ALIASES:
            return SKILL_ALIASES[s]
        # Check title casing against benchmarks
        for role_data in ROLE_BENCHMARKS.values():
            for req in role_data["required_skills"]:
                if s == req.lower():
                    return req
        return skill.strip()

    def analyze_skills(
        self, target_role_name: str, current_skills: List[str], degree: str = ""
    ) -> Tuple[float, List[str], List[str], List[str]]:
        """
        Core skill gap matching algorithm:
        1. Normalizes user skills.
        2. Retrieves benchmark required skills for the target role.
        3. Computes intersection (acquired) and set difference (gaps).
        4. Calculates industry readiness score.
        """
        # Find matching role benchmark (fuzzy match if exact name differs slightly)
        matched_role = None
        for role_title, role_data in ROLE_BENCHMARKS.items():
            if target_role_name.lower() in role_title.lower() or role_title.lower() in target_role_name.lower():
                matched_role = role_data
                break

        if not matched_role:
            # Fallback to Full Stack Web Developer if not recognized
            matched_role = ROLE_BENCHMARKS["Full Stack Web Developer"]

        required_skills = matched_role["required_skills"]
        normalized_current = [self.normalize_skill(s) for s in current_skills]
        normalized_current_lower = {s.lower() for s in normalized_current}

        acquired = []
        missing = []

        for req in required_skills:
            if req.lower() in normalized_current_lower:
                acquired.append(req)
            else:
                missing.append(req)

        # Extra skills the user has outside the role
        req_lower_set = {r.lower() for r in required_skills}
        supplementary = [s for s in normalized_current if s.lower() not in req_lower_set]

        # Calculate readiness score (percentage)
        total_req = len(required_skills)
        readiness_score = round((len(acquired) / total_req) * 100, 1) if total_req > 0 else 0.0

        return readiness_score, acquired, missing, supplementary

    async def generate_skill_analysis_response(
        self, request: SkillAnalysisRequest
    ) -> SkillAnalysisResponse:
        role_name = request.target_role or "Full Stack Web Developer"
        skills = request.current_skills or []
        degree = request.degree or "Bachelor of Engineering"

        readiness, acquired, missing, supplementary = self.analyze_skills(
            target_role_name=role_name,
            current_skills=skills,
            degree=degree
        )

        # Retrieve recommended iGOT Karmayogi courses targeting the identified gaps
        recommended_courses = await igot_service.find_courses_for_skills(missing)

        # Synthesize roadmap milestones
        milestones = [
            {
                "milestone": "1. Core Foundation Bridge",
                "focus": missing[0] if len(missing) > 0 else "Foundational Mastery",
                "action": "Address critical prerequisite deficit via interactive exercises."
            },
            {
                "milestone": "2. Applied Industry Frameworks",
                "focus": missing[1] if len(missing) > 1 else "Modern Tooling",
                "action": "Deploy production-grade implementations aligned with MoSPI standards."
            },
            {
                "milestone": "3. Government Capstone & Certification",
                "focus": "MoSPI Industry Readiness Assessment",
                "action": "Complete Bloom's taxonomy AI quiz and receive verified digital badge."
            }
        ]

        return SkillAnalysisResponse(
            target_role=role_name,
            degree=degree,
            readiness_score=readiness,
            acquired_skills=acquired,
            missing_skills=missing,
            supplementary_skills=supplementary,
            recommended_courses=recommended_courses,
            roadmap_steps=milestones
        )

skill_service = SkillService()
