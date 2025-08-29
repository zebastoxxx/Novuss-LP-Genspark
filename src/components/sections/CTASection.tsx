'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Clock, CheckCircle2, Zap, Star } from 'lucide-react'

export default function CTASection() {
  const handleCTAClick = () => {
    // Track final conversion
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'click', {
        event_category: 'conversion',
        event_label: 'final_cta_primeros_10'
      })
    }
    
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'Lead')
    }

    // Scroll to pricing section
    document.getElementById('precios')?.scrollIntoView({ behavior: 'smooth' })
  }

  const urgencyPoints = [
    "Solo quedan pocas plazas disponibles",
    "La oferta vence al completar 10 clientes",
    "Instalación garantizada en 5 días o menos",
    "Empieza a ver resultados desde la primera semana"
  ]

  const benefits = [
    {
      icon: CheckCircle2,
      text: "Más ventas automáticas 24/7",
      color: "text-green-600"
    },
    {
      icon: Clock,
      text: "Ahorra hasta 8 horas diarias",
      color: "text-blue-600"
    },
    {
      icon: Zap,
      text: "ROI promedio de 380% en 90 días",
      color: "text-purple-600"
    },
    {
      icon: Star,
      text: "Garantía de satisfacción 100%",
      color: "text-yellow-600"
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-primary-800 via-primary-700 to-primary-600 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-48 -translate-x-48 blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center text-white">
          {/* Urgency Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="inline-flex items-center space-x-2 bg-orange-500/20 backdrop-blur-sm border border-orange-300/30 text-orange-200 px-6 py-3 rounded-full text-sm font-medium mb-8">
              <Clock className="w-4 h-4" />
              <span>⏰ Tiempo limitado: Solo primeros 10 clientes</span>
            </div>

            <h2 className="text-3xl lg:text-5xl font-bold leading-tight mb-6">
              No pierdas clientes,{' '}
              <br className="hidden lg:block" />
              gana más ventas y tiempo libre{' '}
              <br className="hidden lg:block" />
              con <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">AUTOMATE</span>
            </h2>

            <p className="text-xl lg:text-2xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              Oferta de lanzamiento: instalación a <strong className="text-white">$599.900 COP</strong> 
              (primeros 10 clientes)
            </p>
          </motion.div>

          {/* Benefits Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <benefit.icon className={`w-8 h-8 ${benefit.color} mx-auto mb-3`} />
                <p className="font-semibold">{benefit.text}</p>
              </div>
            ))}
          </motion.div>

          {/* Urgency Points */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-white/20"
          >
            <h3 className="text-xl font-bold mb-6">🔥 Por qué debes actuar ahora:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {urgencyPoints.map((point, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-primary-100">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Main CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <button
              onClick={handleCTAClick}
              className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-12 py-6 rounded-2xl font-bold text-xl lg:text-2xl hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 inline-flex items-center space-x-4 neon-glow"
            >
              <span>🚀 Quiero ser uno de los primeros 10 clientes</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>

            <div className="text-primary-200 space-y-2">
              <p className="text-lg">
                💡 Sin compromiso • Instalación garantizada • Soporte incluido
              </p>
              <p className="text-sm">
                ⚡ Respuesta inmediata por WhatsApp: <strong>+57 301 779 5922</strong>
              </p>
            </div>
          </motion.div>

          {/* Social Proof Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 grid md:grid-cols-4 gap-8"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <p className="text-primary-200">Empresas confían en nosotros</p>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">94%</div>
              <p className="text-primary-200">Satisfacción garantizada</p>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">+187%</div>
              <p className="text-primary-200">Aumento promedio en ventas</p>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <p className="text-primary-200">Atención automatizada</p>
            </div>
          </motion.div>

          {/* Risk Reversal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
          >
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-4">
              ✅ Tu inversión está 100% protegida
            </h3>
            <p className="text-primary-100 max-w-2xl mx-auto">
              Si AUTOMATE no multiplica tus ventas o ahorra el tiempo prometido en los primeros 30 días, 
              te devolvemos tu dinero completo. <strong>Sin preguntas, sin letra pequeña.</strong>
            </p>
          </motion.div>

          {/* Final Urgency */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12"
          >
            <div className="bg-red-500/20 backdrop-blur-sm border border-red-300/30 rounded-xl p-6">
              <p className="text-lg font-semibold text-red-200">
                ⚠️ <strong>Atención:</strong> Esta oferta especial del 50% de descuento 
                vence cuando completemos los primeros 10 clientes. 
                <br />
                <strong>No esperes más, las plazas se están agotando.</strong>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}