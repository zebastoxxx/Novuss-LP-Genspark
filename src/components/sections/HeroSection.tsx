'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Clock, TrendingUp, Users, Zap, MessageCircle } from 'lucide-react'

export default function HeroSection() {
  const handleCTAClick = () => {
    // Track conversion
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'click', {
        event_category: 'conversion',
        event_label: 'hero_cta_primeros_10'
      })
    }
    
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'Lead')
    }

    // Scroll to pricing section
    document.getElementById('precios')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-purple-50">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-700/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10 pt-20 lg:pt-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center space-x-2 bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Zap className="w-4 h-4" />
              <span>Oferta Especial: Solo primeros 10 clientes</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
            >
              <span className="text-gradient">Más ventas</span> y{' '}
              <span className="text-gradient">más tiempo libre</span>:{' '}
              <br className="hidden lg:block" />
              tu negocio crece incluso{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                mientras duermes
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-600 mb-8 leading-relaxed"
            >
              Con <strong className="text-primary-700">AUTOMATE</strong>, tu agente omnicanal, 
              atiendes WhatsApp, Instagram, Facebook y web de forma automática. 
              Cierras más ventas 24/7, sin límite de conversaciones y sin contratar más personal.
            </motion.p>

            {/* Social Proof Snippet */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 mb-8"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-primary-700" />
                </div>
                <div>
                  <p className="text-gray-700 italic mb-2">
                    "Con AUTOMATE logramos responder a todos nuestros clientes sin contratar más personal. 
                    Hoy cerramos más ventas y nuestro tiempo de gestión se redujo a la mitad."
                  </p>
                  <p className="text-sm font-semibold text-primary-700">
                    — Otto Hernández, CEO de InterGo
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Offer Alert */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-orange-100 to-yellow-100 border-l-4 border-orange-400 p-4 rounded-lg mb-8"
            >
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-5 w-5 text-orange-400" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-orange-700">
                    <strong>🔥 Oferta especial:</strong> Instalación a <strong>$599.900 COP</strong> (precio regular $997.000). 
                    Solo para los primeros 10 clientes.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-4"
            >
              <button
                onClick={handleCTAClick}
                className="group bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full lg:w-auto inline-flex items-center justify-center space-x-2 neon-glow"
              >
                <span>🚀 Quiero ser uno de los primeros 10 clientes</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="text-sm text-gray-500 text-center lg:text-left">
                💡 Sin compromiso • Instalación garantizada • Soporte incluido
              </p>
            </motion.div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              {/* Main Dashboard Mockup */}
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Panel AUTOMATE</h3>
                  <p className="text-gray-600">Gestión centralizada de todos tus canales</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium text-green-800">Ventas</span>
                    </div>
                    <p className="text-2xl font-bold text-green-900">+187%</p>
                    <p className="text-xs text-green-700">vs. mes anterior</p>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">Tiempo ahorrado</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-900">8.5h</p>
                    <p className="text-xs text-blue-700">por día</p>
                  </div>
                </div>

                {/* Channel Status */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">WhatsApp</span>
                    </div>
                    <span className="text-xs text-green-600 font-medium">Activo 24/7</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Instagram</span>
                    </div>
                    <span className="text-xs text-green-600 font-medium">Activo 24/7</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Facebook</span>
                    </div>
                    <span className="text-xs text-green-600 font-medium">Activo 24/7</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Chat Web</span>
                    </div>
                    <span className="text-xs text-green-600 font-medium">Activo 24/7</span>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-green-500 text-white p-3 rounded-full shadow-lg"
              >
                <MessageCircle className="w-6 h-6" />
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 bg-primary-600 text-white p-3 rounded-full shadow-lg"
              >
                <Zap className="w-6 h-6" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}