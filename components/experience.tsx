import { Building2, Code, Zap, Users, Target, TrendingUp } from "lucide-react"

const experiences = [
  {
    title: "CEO & Founder",
    company: "Jezweb",
    period: "Current",
    description: "Leading a technology consultancy focused on AI and automation deployment for businesses. Helping organizations transform their operations through strategic technology implementation.",
    achievements: [
      "Developed AI-driven solutions for multiple industry verticals",
      "Built cloud infrastructure systems on Google Cloud Platform",
      "Created automation workflows that save clients 40+ hours per week"
    ],
    icon: Building2,
    color: "from-blue-500/10 to-cyan-500/10"
  },
  {
    title: "Product Manager",
    company: "Technical Leadership",
    period: "Previous Roles",
    description: "Combined product management expertise with hands-on technical skills to bridge the gap between business requirements and technical implementation.",
    achievements: [
      "Led cross-functional teams in agile development environments",
      "Translated complex business needs into technical specifications",
      "Managed product roadmaps for enterprise software solutions"
    ],
    icon: Target,
    color: "from-green-500/10 to-emerald-500/10"
  },
  {
    title: "Technical Specialist",
    company: "Development & Architecture",
    period: "Career Foundation",
    description: "Built strong technical foundation in modern web technologies, cloud platforms, and system architecture. Specialized in scalable, efficient solutions.",
    achievements: [
      "Expertise in Python, FastAPI, and modern web frameworks",
      "Google Cloud Platform and Firebase implementations",
      "Open source contributions and community involvement"
    ],
    icon: Code,
    color: "from-purple-500/10 to-pink-500/10"
  }
]

const skills = [
  { name: "AI & Machine Learning", icon: Zap, level: 95 },
  { name: "Cloud Infrastructure", icon: Building2, level: 90 },
  { name: "Product Management", icon: Target, level: 95 },
  { name: "Team Leadership", icon: Users, level: 85 },
  { name: "Business Strategy", icon: TrendingUp, level: 90 },
  { name: "Technical Architecture", icon: Code, level: 88 }
]

export default function Experience() {
  return (
    <section className="container space-y-16 py-24 md:py-32">
      <div className="mx-auto max-w-[58rem] text-center">
        <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl">My Experience</h2>
        <p className="mt-4 text-muted-foreground sm:text-lg">
          A journey through technology leadership, product management, and business transformation
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="mx-auto max-w-4xl space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="relative">
            <div className="flex gap-6">
              <div className={`flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center`}>
                <exp.icon className="h-8 w-8" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
                  <h3 className="text-xl font-semibold">{exp.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>•</span>
                    <span className="font-medium">{exp.company}</span>
                    <span>•</span>
                    <span>{exp.period}</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {exp.description}
                </p>
                
                <div className="space-y-2">
                  {exp.achievements.map((achievement, achievementIndex) => (
                    <div key={achievementIndex} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{achievement}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {index < experiences.length - 1 && (
              <div className="ml-8 mt-6 h-8 w-px bg-gradient-to-b from-border to-transparent" />
            )}
          </div>
        ))}
      </div>

      {/* Skills Section */}
      <div className="mx-auto max-w-4xl mt-16">
        <h3 className="text-2xl font-semibold text-center mb-8">Core Expertise</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <skill.icon className="h-5 w-5" />
                  <span className="font-medium">{skill.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">{skill.level}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-primary to-primary/80 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}