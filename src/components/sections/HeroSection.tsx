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
      {/* Clean Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-700/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10 pt-20 lg:pt-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6"
            >
              <span className="text-gradient">Más ventas.</span>
              <br />
              <span className="text-gradient">Más tiempo libre.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl text-gray-600 mb-12 leading-relaxed max-w-lg"
            >
              Tu agente omnicanal que vende 24/7 mientras tú duermes.
            </motion.p>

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
          <div className="relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              {/* Floating Frame Container */}
              <div className="relative max-w-sm mx-auto">
                {/* Neon Glow Frame */}
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#831e9b]/20 via-[#461155]/20 to-[#260c32]/20 blur-xl"></div>
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-[#831e9b]/30 via-[#461155]/30 to-[#260c32]/30 blur-lg"></div>
                
                {/* Floating Frame */}
                <motion.div
                  animate={{ 
                    y: [-8, 8, -8],
                    rotateY: [-2, 2, -2]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="relative bg-gradient-to-b from-white/90 to-gray-50/90 backdrop-blur-sm p-3 rounded-3xl shadow-2xl border border-white/50"
                  style={{
                    boxShadow: `
                      0 25px 50px -12px rgba(131, 30, 155, 0.25),
                      0 0 30px rgba(131, 30, 155, 0.1),
                      inset 0 1px 0 rgba(255, 255, 255, 0.6)
                    `
                  }}
                >
                  {/* Inner Frame */}
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-gray-900/5 to-gray-900/10 p-1">
                    <img
                      src="/images/smartphone-automate-vertical.jpg"
                      alt="AUTOMATE App - Gestión omnicanal en smartphone"
                      className="w-full h-auto rounded-xl"
                      loading="lazy"
                    />
                    
                    {/* Subtle Inner Neon Glow */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-[#831e9b]/5 via-transparent to-[#461155]/5 pointer-events-none"></div>
                  </div>
                  
                  {/* Floating Neon Lights */}
                  <motion.div
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#831e9b] shadow-lg" style={{ boxShadow: '0 0 20px #831e9b' }}></div>
                    <div className="w-2 h-2 rounded-full bg-[#461155] shadow-lg" style={{ boxShadow: '0 0 20px #461155' }}></div>
                    <div className="w-2 h-2 rounded-full bg-[#260c32] shadow-lg" style={{ boxShadow: '0 0 20px #260c32' }}></div>
                  </motion.div>
                  
                  {/* Ambient Light Particles */}
                  <motion.div
                    animate={{ 
                      y: [-20, -40, -20],
                      opacity: [0.2, 0.6, 0.2]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="absolute -top-8 left-1/4 w-1 h-1 rounded-full bg-[#831e9b]"
                    style={{ boxShadow: '0 0 15px #831e9b' }}
                  ></motion.div>
                  
                  <motion.div
                    animate={{ 
                      y: [-15, -35, -15],
                      opacity: [0.3, 0.7, 0.3]
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -top-6 right-1/3 w-1 h-1 rounded-full bg-[#461155]"
                    style={{ boxShadow: '0 0 12px #461155' }}
                  ></motion.div>
                  
                  <motion.div
                    animate={{ 
                      y: [-25, -45, -25],
                      opacity: [0.1, 0.5, 0.1]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                    className="absolute -top-10 right-1/4 w-1 h-1 rounded-full bg-[#260c32]"
                    style={{ boxShadow: '0 0 18px #260c32' }}
                  ></motion.div>
                </motion.div>
                {/* Floating Stats Cards */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-8 top-1/4 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-gray-200 z-10"
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-green-800">Ventas</span>
                  </div>
                  <p className="text-2xl font-bold text-green-900">+187%</p>
                  <p className="text-xs text-green-700">vs. mes anterior</p>
                </motion.div>

                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-8 top-2/3 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-gray-200 z-10"
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">Tiempo ahorrado</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-900">8.5h</p>
                  <p className="text-xs text-blue-700">por día</p>
                </motion.div>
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