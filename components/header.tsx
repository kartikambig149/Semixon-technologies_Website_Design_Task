"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-[#1a1a2e] text-white sticky top-0 z-50 border-b border-[#16213e]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-2xl font-bold text-[#0f4c75]">
            Reclk Semiconductors
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#home" className="hover:text-[#0f4c75] transition-colors">
              Home
            </Link>
            <Link href="#services" className="hover:text-[#0f4c75] transition-colors">
              Services
            </Link>
            <Link href="#features" className="hover:text-[#0f4c75] transition-colors">
              Features
            </Link>
            <Link href="#about" className="hover:text-[#0f4c75] transition-colors">
              About
            </Link>
            <Link href="#contact" className="hover:text-[#0f4c75] transition-colors">
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="#home" className="hover:text-[#0f4c75] transition-colors">
              Home
            </Link>
            <Link href="#services" className="hover:text-[#0f4c75] transition-colors">
              Services
            </Link>
            <Link href="#features" className="hover:text-[#0f4c75] transition-colors">
              Features
            </Link>
            <Link href="#about" className="hover:text-[#0f4c75] transition-colors">
              About
            </Link>
            <Link href="#contact" className="hover:text-[#0f4c75] transition-colors">
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
