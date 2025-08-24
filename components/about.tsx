import { MapPin, Globe, Users, Target } from "lucide-react"

const highlights = [
  {
    icon: MapPin,
    label: "Based in Newcastle, Australia",
    value: "Sydney Timezone"
  },
  {
    icon: Globe,
    label: "Focus Areas",
    value: "AI & Automation Deployment"
  },
  {
    icon: Users,
    label: "Company",
    value: "CEO of Jezweb"
  },
  {
    icon: Target,
    label: "Mission",
    value: "Business Efficiency & Profitability"
  }
]

export default function About() {
  return (
    <section className="container space-y-16 py-24 md:py-32">
      <div className="mx-auto max-w-[58rem] text-center">
        <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl">About Me</h2>
        <p className="mt-4 text-muted-foreground sm:text-lg">
          Product Manager with technical skills, passionate about transforming businesses through technology
        </p>
      </div>
      
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-12 md:grid-cols-2 items-center">
          <div className="space-y-6">
            <div className="aspect-square max-w-sm mx-auto md:mx-0 bg-gradient-to-br from-pink-500/10 to-rose-500/10 rounded-2xl flex items-center justify-center">
              <div className="text-6xl">👋</div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="prose prose-muted-foreground max-w-none">
              <p className="text-lg leading-relaxed">
                I'm Jeremy (Jez) Dawes, CEO of Jezweb and a passionate advocate for leveraging technology 
                to transform how businesses operate. With a unique blend of product management expertise 
                and technical skills, I help organizations unlock their potential through AI and automation.
              </p>
              
              <p className="leading-relaxed">
                My focus is on creating useful, time-saving systems that make staff and clients more 
                productive. I believe in open source solutions, cloud infrastructure excellence, and 
                the power of modern tools like Google Cloud, Firebase, Vertex AI, and GitHub to 
                revolutionize business operations.
              </p>
              
              <p className="leading-relaxed">
                Based in Newcastle, Australia, I work with businesses globally to implement AI-driven 
                solutions that deliver real, measurable results. My approach combines strategic thinking 
                with hands-on technical implementation to ensure sustainable growth and efficiency.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {highlights.map((item) => (
                <div key={item.label} className="flex items-start gap-3 p-4 rounded-lg border bg-background/50">
                  <item.icon className="h-5 w-5 mt-0.5 text-primary" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-none">{item.label}</p>
                    <p className="text-sm text-muted-foreground mt-1">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}