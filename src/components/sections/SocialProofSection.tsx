'use client'

import { motion } from 'framer-motion'
import { Star, Quote, TrendingUp, Users, CheckCircle2, Building2 } from 'lucide-react'

export default function SocialProofSection() {
  const testimonial = {
    quote: "Con AUTOMATE logramos responder a todos nuestros clientes en múltiples canales sin contratar más personal. Hoy cerramos más ventas y nuestro tiempo de gestión se redujo a la mitad.",
    author: "Otto Hernández",
    position: "CEO",
    company: "InterGo",
    results: {
      salesIncrease: "+150%",
      timeSaved: "6.5h/día",
      responseRate: "100%",
      roi: "380%"
    }
  }

  const companies = [
    "Industrias Cruz",
    "InterGo", 
    "Cacao el Dorado",
    "Synergy Innovations",
    "Agru",
    "Café Kuriaco",
    "Reef Glass",
    "Up & Down Lift"
  ]

  const metrics = [
    {
      value: "500+",
      label: "Empresas atendidas",
      icon: Building2,
      color: "text-blue-600 bg-blue-100"
    },
    {
      value: "2.3M+",
      label: "Mensajes procesados",
      icon: Users,
      color: "text-green-600 bg-green-100"
    },
    {
      value: "94%",
      label: "Satisfacción cliente",
      icon: Star,
      color: "text-yellow-600 bg-yellow-100"
    },
    {
      value: "24/7",
      label: "Disponibilidad garantizada",
      icon: CheckCircle2,
      color: "text-purple-600 bg-purple-100"
    }
  ]

  return (
    <section id="casos-exito" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4" />
            <span>Casos de éxito reales</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Empresas que ya están{' '}
            <span className="text-gradient">multiplicando sus ventas</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            No solo prometemos resultados, los entregamos. Conoce cómo otras empresas han transformado su negocio con AUTOMATE.
          </p>
        </motion.div>

        {/* Featured Testimonial - InterGo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-8 lg:p-12 text-white mb-16 relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full translate-y-48 -translate-x-48" />
          </div>

          <div className="relative z-10">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Testimonial */}
              <div className="lg:col-span-2">
                <Quote className="w-12 h-12 text-primary-200 mb-6" />
                
                <blockquote className="text-2xl lg:text-3xl font-bold mb-8 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div className="flex items-center space-x-4">
                  <img
                    src="/images/ceo-intergo.jpg"
                    alt="Otto Hernández, CEO de InterGo"
                    className="w-16 h-16 rounded-full object-cover border-2 border-white/30"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-xl font-bold">{testimonial.author}</p>
                    <p className="text-primary-200">
                      {testimonial.position} de {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h4 className="text-xl font-bold mb-6 text-center">Resultados en 90 días</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-300">{testimonial.results.salesIncrease}</div>
                    <div className="text-sm text-primary-200">Aumento en ventas</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-300">{testimonial.results.timeSaved}</div>
                    <div className="text-sm text-primary-200">Tiempo ahorrado</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-300">{testimonial.results.responseRate}</div>
                    <div className="text-sm text-primary-200">Tasa de respuesta</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-300">{testimonial.results.roi}</div>
                    <div className="text-sm text-primary-200">ROI obtenido</div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/20">
                  <p className="text-sm text-primary-100 text-center">
                    💡 <strong>Inversión recuperada</strong> en menos de 3 meses
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-full ${metric.color} flex items-center justify-center mx-auto mb-4`}>
                <metric.icon className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{metric.value}</div>
              <p className="text-gray-600 font-medium">{metric.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Companies Logo Wall */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-8">
            Empresas que confían en AUTOMATE
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-8">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 rounded-lg p-4 flex items-center justify-center min-h-[80px] hover:bg-primary-50 hover:shadow-md transition-all duration-300"
              >
                <p className="text-sm font-medium text-gray-700 text-center leading-tight">
                  {company}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Garantía 100%</h4>
                <p className="text-sm text-gray-600">
                  Si no funciona como prometemos, no pagas. Sin letra pequeña.
                </p>
              </div>

              <div>
                <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Resultados Medibles</h4>
                <p className="text-sm text-gray-600">
                  Reportes claros y métricas transparentes desde el día uno.
                </p>
              </div>

              <div>
                <Users className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Soporte Dedicado</h4>
                <p className="text-sm text-gray-600">
                  Equipo especializado para garantizar tu éxito completo.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Additional Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-white rounded-2xl p-8 shadow-lg border border-gray-200"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
            Lo que dicen nuestros clientes
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center space-x-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-4">
                "AUTOMATE nos liberó del caos diario de responder chats. Ahora nos enfocamos en estrategia y el negocio crece solo."
              </p>
              <p className="text-sm font-semibold text-gray-900">— María González, Cacao el Dorado</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center space-x-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-4">
                "La inversión se pagó sola en 6 semanas. Increíble cómo algo tan simple puede transformar tanto un negocio."
              </p>
              <p className="text-sm font-semibold text-gray-900">— Carlos Ruiz, Synergy Innovations</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}