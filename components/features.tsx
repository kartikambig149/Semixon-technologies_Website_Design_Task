import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const features = [
  {
    title: "Strategy and Planning",
    description: "Defining a verification strategy with adequate planning",
    icon: "/strategy-planning-icon-blue.jpg",
  },
  {
    title: "Reliability",
    description: "Reliable verification estimations and schedules.",
    icon: "/reliability-icon-blue.jpg",
  },
  {
    title: "In-depth Understanding",
    description: "Strong understanding of architecture and verification requirements",
    icon: "/understanding-icon-blue.jpg",
  },
  {
    title: "Reusability",
    description: "Reuse of the core components.",
    icon: "/reusability-icon-blue.jpg",
  },
  {
    title: "Scalability",
    description: "Predicting and planning scalability",
    icon: "/scalability-icon-blue.jpg",
  },
  {
    title: "Tracking",
    description: "Smart tracking of verification milestones from onset",
    icon: "/tracking-icon-blue.jpg",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-[#1a1a2e]">OUR FEATURES</h2>
        <div className="w-20 h-1 bg-[#0f4c75] mx-auto mb-12" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-lg transition-shadow border-2 hover:border-[#0f4c75]/20"
            >
              <CardContent className="p-8">
                <div className="mb-6 flex justify-center">
                  <img src={feature.icon || "/placeholder.svg"} alt={feature.title} className="w-16 h-16" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#1a1a2e]">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <Link href="#" className="text-[#0f4c75] hover:text-[#0d3e5f] font-semibold">
                  Read More
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
