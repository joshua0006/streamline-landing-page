import { Brain, Cloud, Cog, Target, Users, TrendingUp } from "lucide-react"

const services = [
  {
    name: "AI & Automation Deployment",
    description: "Transform your business operations with intelligent automation systems that save time and reduce manual work by up to 40 hours per week.",
    icon: Brain,
    highlights: ["Process Automation", "AI Integration", "Workflow Optimization"]
  },
  {
    name: "Cloud Infrastructure",
    description: "Build scalable, secure cloud solutions using Google Cloud Platform, Firebase, and modern DevOps practices for reliable business operations.",
    icon: Cloud,
    highlights: ["Google Cloud Platform", "Firebase Solutions", "DevOps Implementation"]
  },
  {
    name: "Business Optimization",
    description: "Strategic analysis and implementation of systems that make your business more efficient, effective, and profitable through technology.",
    icon: Target,
    highlights: ["Process Analysis", "System Integration", "Performance Metrics"]
  },
  {
    name: "Technical Leadership",
    description: "Product management and technical guidance to bridge the gap between business requirements and successful technology implementation.",
    icon: Users,
    highlights: ["Product Management", "Team Leadership", "Strategic Planning"]
  },
  {
    name: "Custom Development",
    description: "Build tailored solutions using modern frameworks like FastAPI, Python, and web technologies that fit your specific business needs.",
    icon: Cog,
    highlights: ["FastAPI Development", "Database Design", "API Integration"]
  },
  {
    name: "Growth Strategy",
    description: "Data-driven approaches to scaling your business through technology adoption, process improvement, and strategic automation.",
    icon: TrendingUp,
    highlights: ["Growth Analytics", "Technology Roadmaps", "ROI Optimization"]
  },
]

export default function Services() {
  return (
    <section className="container space-y-16 py-24 md:py-32">
      <div className="mx-auto max-w-[58rem] text-center">
        <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl">My Services</h2>
        <p className="mt-4 text-muted-foreground sm:text-lg">
          Comprehensive technology solutions to help your business become more efficient, effective, and profitable.
        </p>
      </div>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div key={service.name} className="relative overflow-hidden rounded-lg border bg-background/50 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg">{service.name}</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              {service.description}
            </p>
            <div className="space-y-2">
              {service.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-xs text-muted-foreground">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
