import { CheckCircle2 } from "lucide-react"

const services = ["Design Services", "Verification Services", "FPGA/Emulation Service", "Backend Services"]

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-[#1a1a2e]">About us</h2>
        <div className="w-20 h-1 bg-[#0f4c75] mx-auto mb-12" />

        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Reclk semiconductors is a ASIC IP and Design services company was founded by a group of committed and
            experienced semiconductor industry professionals with a goal to provide end to end design and engineering
            services.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            We are driven to use the power of our global network to connect businesses with the right people, and people
            with the right businesses without bias. It is a leading service provider in VLSI by exceeding expectations
            on delivery, meeting stringent schedules, demonstrating integrity and intelligence in all our engagements.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            We offer a spectrum of design and verification services, which includes defining specification, logic
            partitioning, micro-architecture, RTL coding, synthesis, developing custom and standard VIPs and
            verification environment development using latest methodologies(UVM/OVM).
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            {services.map((service, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#0f4c75] flex-shrink-0" />
                <span className="text-lg font-semibold text-[#1a1a2e]">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
