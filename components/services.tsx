import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const services = [
  {
    title: "Design services",
    description:
      "We're the leading consulting partner to the private equity industry and its key stakeholders. We advise investors across the entire investment life cycle.",
    image: "/chip-design-services-circuit-board.jpg",
  },
  {
    title: "Verification services",
    description:
      "We're the leading consulting partner to the private equity industry and its key stakeholders. We advise investors across the entire investment life cycle.",
    image: "/verification-testing-semiconductor.jpg",
  },
  {
    title: "FPGA/Emulation service",
    description:
      "We're the leading consulting partner to the private equity industry and its key stakeholders. We advise investors across the entire investment life cycle.",
    image: "/fpga-emulation-hardware.jpg",
  },
  {
    title: "Backend services",
    description:
      "We're the leading consulting partner to the private equity industry and its key stakeholders. We advise investors across the entire investment life cycle.",
    image: "/backend-chip-design-layout.jpg",
  },
  {
    title: "Staff augmentation",
    description:
      "We're the leading consulting partner to the private equity industry and its key stakeholders. We advise investors across the entire investment life cycle.",
    image: "/team-collaboration-tech-professionals.jpg",
  },
  {
    title: "Training services",
    description:
      "We're the leading consulting partner to the private equity industry and its key stakeholders. We advise investors across the entire investment life cycle.",
    image: "/training-education-technology.jpg",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-[#1a1a2e]">OUR SERVICES</h2>
        <div className="w-20 h-1 bg-[#0f4c75] mx-auto mb-12" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-[#1a1a2e]">{service.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{service.description}</p>
                <Link href="#" className="inline-flex items-center text-[#0f4c75] hover:text-[#0d3e5f] font-semibold">
                  Read More <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
