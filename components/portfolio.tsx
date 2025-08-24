import { ExternalLink, Github, Calendar, Users, TrendingUp, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "AI-Powered Business Analytics Dashboard",
    description: "Comprehensive analytics platform that processes business data in real-time, providing actionable insights through machine learning algorithms. Reduced reporting time by 75% and increased decision-making speed.",
    image: "/placeholder.svg",
    tech: ["Python", "FastAPI", "Google Cloud", "Vertex AI", "React"],
    metrics: {
      timeSaved: "40+ hours/week",
      improvement: "75% faster reporting",
      roi: "300% ROI in first year"
    },
    category: "AI & Analytics",
    year: "2024",
    status: "Live"
  },
  {
    title: "Multi-Platform Automation System",
    description: "Integrated automation solution connecting CRM, inventory management, and customer communication systems. Eliminated manual data entry and reduced processing errors by 90%.",
    image: "/placeholder.svg",
    tech: ["Python", "Firebase", "APIs", "Webhooks", "SQLite"],
    metrics: {
      timeSaved: "30+ hours/week",
      improvement: "90% error reduction",
      roi: "250% ROI"
    },
    category: "Process Automation",
    year: "2024",
    status: "Live"
  },
  {
    title: "Cloud Infrastructure Migration",
    description: "Complete migration of legacy systems to Google Cloud Platform with improved scalability, security, and performance. Implemented CI/CD pipelines and monitoring systems.",
    image: "/placeholder.svg",
    tech: ["Google Cloud", "Docker", "Kubernetes", "GitHub Actions", "Terraform"],
    metrics: {
      timeSaved: "25+ hours/week",
      improvement: "99.9% uptime",
      roi: "180% cost savings"
    },
    category: "Cloud Infrastructure",
    year: "2023",
    status: "Live"
  },
  {
    title: "Customer Portal & API Platform",
    description: "Self-service customer portal with robust API backend, enabling clients to access services, view analytics, and manage accounts independently. Improved customer satisfaction by 85%.",
    image: "/placeholder.svg",
    tech: ["FastAPI", "Vue.js", "PostgreSQL", "Docker", "Vercel"],
    metrics: {
      timeSaved: "20+ hours/week",
      improvement: "85% satisfaction increase",
      roi: "200% efficiency gain"
    },
    category: "Web Development",
    year: "2023",
    status: "Live"
  },
  {
    title: "Intelligent Document Processing",
    description: "AI-driven system for automatically processing, categorizing, and extracting data from various document types. Integrated with existing business workflows for seamless operation.",
    image: "/placeholder.svg",
    tech: ["Python", "Google AI", "OCR", "FastAPI", "Cloud Storage"],
    metrics: {
      timeSaved: "35+ hours/week",
      improvement: "95% accuracy",
      roi: "400% processing speed"
    },
    category: "AI & Automation",
    year: "2024",
    status: "Live"
  },
  {
    title: "Real-time Collaboration Platform",
    description: "Custom collaboration tool designed for remote teams, featuring real-time communication, project management, and integrated analytics. Built with modern web technologies.",
    image: "/placeholder.svg",
    tech: ["React", "Node.js", "Socket.io", "MongoDB", "AWS"],
    metrics: {
      timeSaved: "15+ hours/week",
      improvement: "60% productivity boost",
      roi: "150% team efficiency"
    },
    category: "Team Collaboration",
    year: "2023",
    status: "Live"
  }
]

const categories = ["All", "AI & Analytics", "Process Automation", "Cloud Infrastructure", "Web Development", "Team Collaboration"]

export default function Portfolio() {
  return (
    <section className="container space-y-16 py-24 md:py-32">
      <div className="mx-auto max-w-[58rem] text-center">
        <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl">Sample Works</h2>
        <p className="mt-4 text-muted-foreground sm:text-lg">
          Real projects that have transformed businesses through strategic technology implementation
        </p>
      </div>

      {/* Project Grid */}
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-xl border bg-background/50 hover:shadow-xl transition-all duration-300">
              {/* Project Image */}
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center relative overflow-hidden">
                <div className="text-4xl opacity-20">💼</div>
                <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-medium">
                  {project.status}
                </div>
                <div className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm px-2 py-1 rounded-md text-xs">
                  {project.year}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-1 gap-2 py-3 border-y border-border/50">
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="h-3 w-3 text-green-500" />
                    <span className="text-muted-foreground">Saved:</span>
                    <span className="font-medium text-green-500">{project.metrics.timeSaved}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <TrendingUp className="h-3 w-3 text-blue-500" />
                    <span className="text-muted-foreground">Impact:</span>
                    <span className="font-medium text-blue-500">{project.metrics.improvement}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Users className="h-3 w-3 text-purple-500" />
                    <span className="text-muted-foreground">ROI:</span>
                    <span className="font-medium text-purple-500">{project.metrics.roi}</span>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="text-xs px-2 py-1 bg-muted rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" className="flex-1 text-xs">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Case Study
                  </Button>
                  <Button size="sm" variant="ghost" className="px-3">
                    <Github className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="mx-auto max-w-2xl text-center">
        <div className="rounded-2xl border bg-background/50 p-8">
          <h3 className="text-xl font-semibold mb-3">Ready to Transform Your Business?</h3>
          <p className="text-muted-foreground mb-6">
            Let's discuss how we can implement similar solutions for your organization. 
            Every project is tailored to deliver maximum value and measurable results.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg">
              Schedule a Consultation
              <Calendar className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg">
              Download Case Studies
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}