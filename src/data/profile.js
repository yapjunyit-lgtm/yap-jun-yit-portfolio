import { assetPath } from '../lib/asset'

export const profile = {
  name: "Yap Jun Yit",
  roleTitle: "Full-Stack & Applied AI Engineer",
  availability: "Open to Software Engineering & Applied AI roles",
  email: "yapjunyit@gmail.com",
  phone: "+60 11-27322148",
  github: "https://github.com/yapjunyit-lgtm",
  linkedin: "https://www.linkedin.com/in/yap-junyit-98b42a37a",
  resumeUrl: assetPath('/resume.pdf'),
  location: "Kuala Lumpur, MY",
  experience: [
    {
      role: "AI Engineer Intern",
      context: "TDC Automobile Sdn Bhd",
      period: "14 Sep 2026 – 8 Jan 2027",
      summary: "Main contributor across five internal and B2B platforms (AI Architect, D&Z CRM, WillyDo, WMS, Dr Vision) spanning Next.js, TypeScript, Supabase/PostgreSQL, Python, grounded AI assistants, and computer vision pipelines.",
    },
    {
      role: "24 Festive Drums Coach",
      context: "Catholic High School Drum Team",
      period: "Jan 2023 – Present",
      summary: "Coach student percussionists and co-organized the Drums of Resonance Concert (20 Jun 2026), building custom Firebase QR check-in and Python bulk confirmation email tools for event operations.",
    },
  ],
  education: {
    school: "Taylor's University",
    degree: "BSc Computer Science (Honours)",
    focus: "Data Science + Cybersecurity · WCGPA 3.69",
    years: "2024 – 2027",
    secondary: {
      credential: "SPM · 10A's",
      school: "Catholic High School Petaling Jaya",
      years: "2018 – 2022",
    },
  },
  capabilities: [
    {
      group: "Frontend & Product UI",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Responsive & Accessible UI"],
    },
    {
      group: "Backend & Data Integrity",
      items: ["Python", "FastAPI / Flask", "PostgreSQL", "Supabase & RLS", "Prisma"],
    },
    {
      group: "Applied AI & Vision",
      items: ["Grounded LLM Assistants", "RAG / pgvector", "TensorFlow", "YOLOv8", "Grad-CAM"],
    },
    {
      group: "Systems & Operations",
      items: ["Redis / Celery", "Optimistic Locking", "Multi-Tenant Auth", "AutoCount Sync", "Playwright E2E"],
    },
  ],
}
