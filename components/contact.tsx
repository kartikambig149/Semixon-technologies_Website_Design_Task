"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-[#1a1a2e]">Contact Us</h2>
        <div className="w-20 h-1 bg-[#0f4c75] mx-auto mb-4" />
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Please contact us using the information below. For additional information on our management consulting
          section.
        </p>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-6">
            <Card className="border-l-4 border-l-[#0f4c75]">
              <CardContent className="p-6 flex gap-4">
                <MapPin className="w-6 h-6 text-[#0f4c75] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-[#1a1a2e] mb-2">Address</h3>
                  <p className="text-gray-600">
                    1-68/5, Plot no-80, sri sai enclave 1st floor,
                    <br />
                    above federal bank orientation of commerce lane, behind pizza hut,
                    <br />
                    arunodhaya Nagar, Madhapur, Hyderabad, 500081
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#0f4c75]">
              <CardContent className="p-6 flex gap-4">
                <Phone className="w-6 h-6 text-[#0f4c75] flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-[#1a1a2e] mb-2">Phone</h3>
                  <p className="text-gray-600">+918374544086</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#0f4c75]">
              <CardContent className="p-6 flex gap-4">
                <Mail className="w-6 h-6 text-[#0f4c75] flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-[#1a1a2e] mb-2">Email</h3>
                  <p className="text-gray-600">manikantasrinivas@reclksemiconductors.com</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="p-6">
              <form className="space-y-4">
                <div>
                  <Input placeholder="Your Name" className="w-full" />
                </div>
                <div>
                  <Input type="email" placeholder="Your Email" className="w-full" />
                </div>
                <div>
                  <Input placeholder="Subject" className="w-full" />
                </div>
                <div>
                  <Textarea placeholder="Message" rows={6} className="w-full" />
                </div>
                <Button type="submit" className="w-full bg-[#0f4c75] hover:bg-[#0d3e5f]">
                  Submit
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
