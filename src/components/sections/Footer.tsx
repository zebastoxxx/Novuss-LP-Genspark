'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, MessageCircle, Instagram, Facebook, Linkedin, Globe } from 'lucide-react'

export default function Footer() {
  const contactInfo = [
    {
      icon: Globe,
      label: "Sitio web",
      value: "novuss.com.co",
      link: "https://novuss.com.co"
    },
    {
      icon: Mail,
      label: "Correo",
      value: "novuss.info@gmail.com",
      link: "mailto:novuss.info@gmail.com"
    },
    {
      icon: Phone,
      label: "Teléfono",
      value: "+57 301 779 5922",
      link: "tel:+573017795922"
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Contacto directo",
      link: "https://wa.link/os6956"
    }
  ]

  const businessInfo = [
    {
      icon: MapPin,
      label: "Dirección",
      value: "Centro Empresarial Buenavista, Barranquilla, Colombia, piso 6"
    },
    {
      icon: Clock,
      label: "Horario",
      value: "Lunes a viernes: 8:00 a. m. – 6:00 p. m. | Sábados: 8:00 a. m. – 1:00 p. m."
    }
  ]

  const socialLinks = [
    {
      icon: Instagram,
      name: "Instagram",
      url: "https://instagram.com/novuss.ai"
    },
    {
      icon: Facebook,
      name: "Facebook", 
      url: "https://facebook.com/novuss-ai"
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      url: "https://linkedin.com/company/novuss-ai"
    }
  ]

  const quickLinks = [
    { name: "¿Cómo funciona?", href: "#como-funciona" },
    { name: "Precios", href: "#precios" },
    { name: "Casos de Éxito", href: "#casos-exito" },
    { name: "FAQ", href: "#faq" },
    { name: "Agendar Demo", href: "https://calendly.com/novuss-info/30min" }
  ]

  return (
    <footer id="contacto" className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <svg
                  className="w-7 h-7 text-white"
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
                <h3 className="text-2xl font-bold">
                  <span className="text-gradient bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">Novuss</span> AI
                </h3>
                <p className="text-gray-400">AUTOMATE - Agentes de IA para Empresas</p>
              </div>
            </div>

            <p className="text-gray-300 mb-6 leading-relaxed">
              Transformamos la forma en que las empresas se comunican con sus clientes. 
              Con AUTOMATE, multiplicas tus ventas y ahorras tiempo mediante atención 
              automatizada 24/7 en WhatsApp, Instagram, Facebook y web.
            </p>

            <div className="bg-primary-900/50 rounded-xl p-6 border border-primary-700">
              <h4 className="font-bold text-primary-300 mb-3">🚀 Oferta Especial</h4>
              <p className="text-gray-300 text-sm">
                <strong>50% de descuento</strong> en instalación para los primeros 10 clientes. 
                De $997.000 a solo <strong className="text-primary-400">$599.900 COP</strong>.
              </p>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-xl font-bold mb-6">Contacto</h4>
            
            <div className="space-y-4 mb-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <info.icon className="w-5 h-5 text-primary-400 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm">{info.label}</p>
                    {info.link ? (
                      <a
                        href={info.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-primary-400 transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <span className="text-white">{info.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {businessInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <info.icon className="w-5 h-5 text-primary-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-gray-400 text-sm mb-1">{info.label}</p>
                    <p className="text-gray-300 text-sm leading-relaxed">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xl font-bold mb-6">Enlaces rápidos</h4>
            
            <div className="space-y-3 mb-8">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block text-gray-300 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h5 className="font-semibold mb-4">Síguenos</h5>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-all duration-300 transform hover:-translate-y-1"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-primary-600 to-primary-700 py-8"
      >
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div>
              <h3 className="text-xl font-bold mb-2">
                ¿Listo para multiplicar tus ventas con AUTOMATE?
              </h3>
              <p className="text-primary-100">
                Únete a más de 500 empresas que ya transformaron su atención al cliente
              </p>
            </div>

            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <a
                href="https://wa.link/os6956"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-1 inline-flex items-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>

              <a
                href="https://calendly.com/novuss-info/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-primary-700 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-all duration-300 transform hover:-translate-y-1 inline-flex items-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Agendar Demo</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Bar */}
      <div className="bg-gray-950 py-6">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 Novuss AI. Todos los derechos reservados. | AUTOMATE - Agentes omnicanal para empresas.
            </div>

            <div className="flex flex-wrap items-center space-x-6 text-gray-400 text-sm">
              <span>🇨🇴 Hecho en Colombia</span>
              <span>•</span>
              <span>🔒 Datos seguros y protegidos</span>
              <span>•</span>
              <span>✅ Garantía de satisfacción</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}