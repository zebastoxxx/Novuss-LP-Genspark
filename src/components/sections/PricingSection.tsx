'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Star, Zap, Crown, Building2, ArrowRight, AlertTriangle } from 'lucide-react'

export default function PricingSection() {
  const plans = [
    {
      name: "Esencial",
      subtitle: "Para emprendedores",
      setup: 599900,
      monthly: 199000,
      originalSetup: 997000,
      popular: false,
      icon: Zap,
      features: [
        "Conexión a WhatsApp, Facebook, Instagram y chat web",
        "Conversaciones ilimitadas 24/7",
        "1 workflow gratis (automatización de citas en Google Sheets)",
        "Soporte básico por chat y email",
        "Dashboard básico con métricas principales",
        "Configuración inicial incluida"
      ],
      color: "border-gray-200 hover:border-blue-300",
      buttonColor: "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800",
      ideal: "Ideal para: Pequeños negocios, freelancers, emprendedores"
    },
    {
      name: "Profesional",
      subtitle: "Más vendido",
      setup: 599900,
      monthly: 399000,
      originalSetup: 997000,
      popular: true,
      icon: Star,
      features: [
        "Todo del Plan Esencial, más:",
        "Integración completa con Chatwoot CRM",
        "Reportes avanzados de ventas y métricas",
        "2 workflows gratis personalizados",
        "Soporte prioritario (WhatsApp directo)",
        "Análisis de conversiones y embudo de ventas",
        "Personalización de mensajes por segmento",
        "Backup automático de conversaciones"
      ],
      color: "border-primary-600 ring-4 ring-primary-600/20",
      buttonColor: "bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800",
      ideal: "Ideal para: PYMEs establecidas, equipos de ventas, e-commerce"
    },
    {
      name: "Corporativo", 
      subtitle: "Para empresas",
      setup: 599900,
      monthly: 699000,
      originalSetup: 997000,
      popular: false,
      icon: Crown,
      features: [
        "Todo del Plan Profesional, más:",
        "Integraciones adicionales (Google Sheets, ERPs, CRMs externos)",
        "Automatización de múltiples departamentos (ventas, soporte, reservas)",
        "Workflows ilimitados personalizados",
        "Acompañamiento estratégico mensual",
        "API personalizada para integraciones avanzadas",
        "Soporte 24/7 con gerente de cuenta dedicado",
        "Capacitación avanzada para equipos"
      ],
      color: "border-purple-600 hover:border-purple-300",
      buttonColor: "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800",
      ideal: "Ideal para: Empresas grandes, múltiples sucursales, equipos extensos"
    }
  ]

  const handlePlanClick = (planName: string) => {
    // Track conversion
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'click', {
        event_category: 'conversion',
        event_label: `pricing_${planName.toLowerCase()}`
      })
    }
    
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'InitiateCheckout', {
        value: plans.find(p => p.name === planName)?.setup,
        currency: 'COP'
      })
    }

    // Scroll to contact section or open MercadoPago checkout
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="precios" className="section-padding bg-gradient-to-br from-gray-50 via-white to-primary-50/30">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <AlertTriangle className="w-4 h-4" />
            <span>Oferta especial: Solo primeros 10 clientes</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Planes y <span className="text-gradient">Precios</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Normalmente, la instalación de AUTOMATE cuesta <strong>$997.000 COP</strong>
          </p>

          {/* Plans Visual */}
          <div className="mb-8">
            <img
              src="/images/planes-precios.jpg"
              alt="Planes Esencial, Profesional y Corporativo de AUTOMATE"
              className="w-full max-w-2xl mx-auto rounded-2xl shadow-lg"
              loading="lazy"
            />
          </div>

          {/* Special Offer Banner */}
          <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              🔥 Hoy, por lanzamiento, los primeros 10 clientes obtienen un 50% de descuento en la instalación
            </h3>
            <div className="text-5xl font-bold">
              <span className="line-through opacity-60">$997.000</span>
              <br />
              <span className="text-yellow-300">$599.900 COP</span>
            </div>
            <p className="text-orange-100 mt-4">
              ⏰ Esta oferta vence cuando completemos los 10 primeros clientes
            </p>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-white rounded-3xl p-8 shadow-xl border-2 ${plan.color} hover:shadow-2xl transition-all duration-300 ${
                plan.popular ? 'transform scale-105' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-2 rounded-full text-sm font-bold">
                    🏆 Más vendido
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <plan.icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.subtitle}</p>

                {/* Pricing */}
                <div className="space-y-2">
                  <div>
                    <span className="text-sm text-gray-600">Instalación:</span>
                    <div className="flex items-center justify-center space-x-2">
                      <span className="text-lg line-through text-gray-400">
                        ${plan.originalSetup.toLocaleString('es-CO')}
                      </span>
                      <span className="text-3xl font-bold text-primary-600">
                        ${plan.setup.toLocaleString('es-CO')} COP
                      </span>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-gray-600">Mensualidad:</span>
                    <div className="text-2xl font-bold text-gray-900">
                      ${plan.monthly.toLocaleString('es-CO')} COP
                    </div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className={`text-gray-700 ${feature.startsWith('Todo del') ? 'font-semibold' : ''}`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Ideal For */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 font-medium">{plan.ideal}</p>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => handlePlanClick(plan.name)}
                className={`w-full ${plan.buttonColor} text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center space-x-2`}
              >
                <span>Elegir {plan.name}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                💡 Sin compromiso • Garantía de satisfacción • Soporte incluido
              </p>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200 mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Comparación detallada de planes
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-4 font-semibold text-gray-900">Características</th>
                  <th className="text-center py-4 font-semibold text-gray-900">Esencial</th>
                  <th className="text-center py-4 font-semibold text-primary-600">Profesional</th>
                  <th className="text-center py-4 font-semibold text-gray-900">Corporativo</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-4 text-gray-700">Canales incluidos</td>
                  <td className="text-center py-4">4 canales</td>
                  <td className="text-center py-4 font-semibold">4 canales</td>
                  <td className="text-center py-4">4+ canales</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 text-gray-700">Conversaciones mensuales</td>
                  <td className="text-center py-4">Ilimitadas</td>
                  <td className="text-center py-4 font-semibold">Ilimitadas</td>
                  <td className="text-center py-4">Ilimitadas</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 text-gray-700">Workflows incluidos</td>
                  <td className="text-center py-4">1</td>
                  <td className="text-center py-4 font-semibold">2</td>
                  <td className="text-center py-4">Ilimitados</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 text-gray-700">Soporte</td>
                  <td className="text-center py-4">Básico</td>
                  <td className="text-center py-4 font-semibold">Prioritario</td>
                  <td className="text-center py-4">24/7 Dedicado</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 text-gray-700">Integraciones avanzadas</td>
                  <td className="text-center py-4">❌</td>
                  <td className="text-center py-4 font-semibold">✅</td>
                  <td className="text-center py-4">✅ Personalizadas</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Guarantee Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-8 lg:p-12 max-w-4xl mx-auto">
            <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-6" />
            
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
              ✅ Garantía de satisfacción 100%
            </h3>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-2">30 días de garantía</h4>
                <p className="text-gray-700">Si no funciona como prometemos, te devolvemos tu dinero completo</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">Instalación garantizada</h4>
                <p className="text-gray-700">Nos hacemos responsables de que todo funcione perfectamente</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">Soporte incluido</h4>
                <p className="text-gray-700">Acompañamiento completo durante la primera semana</p>
              </div>
            </div>

            <p className="text-lg text-gray-700">
              <strong>💰 Tu inversión está protegida:</strong> Si AUTOMATE no aumenta tus ventas o ahorra tiempo como prometemos, 
              no pagas ni un peso. Sin letra pequeña, sin excusas.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}