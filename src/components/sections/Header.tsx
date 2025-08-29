'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Phone, MessageCircle } from 'lucide-react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleCTAClick = () => {
    // Track conversion
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'click', {
        event_category: 'engagement',
        event_label: 'header_cta_demo'
      })
    }
    
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'Lead')
    }
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
          : 'bg-transparent'
      }`}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                <span className="text-gradient">Novuss</span> AI
              </h1>
              <p className="text-xs text-gray-600 leading-none">AUTOMATE</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <a
              href="#como-funciona"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              ¿Cómo funciona?
            </a>
            <a
              href="#precios"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Precios
            </a>
            <a
              href="#casos-exito"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Casos de Éxito
            </a>
            <a
              href="#faq"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              FAQ
            </a>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://wa.link/os6956"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            
            <motion.a
              href="https://calendly.com/novuss-info/30min"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCTAClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary inline-flex items-center space-x-2 text-sm py-3 px-6"
            >
              <Phone className="w-4 h-4" />
              <span>Agendar Demo</span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-primary-600 transition-colors"
            aria-label="Menú"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isMobileMenuOpen ? 'auto' : 0,
            opacity: isMobileMenuOpen ? 1 : 0
          }}
          className="lg:hidden overflow-hidden bg-white border-t border-gray-200"
        >
          <div className="py-4 space-y-4">
            <a
              href="#como-funciona"
              className="block text-gray-700 hover:text-primary-600 font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              ¿Cómo funciona?
            </a>
            <a
              href="#precios"
              className="block text-gray-700 hover:text-primary-600 font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Precios
            </a>
            <a
              href="#casos-exito"
              className="block text-gray-700 hover:text-primary-600 font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Casos de Éxito
            </a>
            <a
              href="#faq"
              className="block text-gray-700 hover:text-primary-600 font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              FAQ
            </a>
            
            <div className="pt-4 border-t border-gray-200 space-y-3">
              <a
                href="https://wa.link/os6956"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: +57 3017795922</span>
              </a>
              
              <a
                href="https://calendly.com/novuss-info/30min"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCTAClick}
                className="btn-primary inline-flex items-center space-x-2 w-full justify-center"
              >
                <Phone className="w-4 h-4" />
                <span>Agendar Demo Gratuita</span>
              </a>
            </div>
          </div>
        </motion.div>
      </nav>
    </motion.header>
  )
}