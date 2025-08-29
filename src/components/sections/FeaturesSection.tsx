'use client'

import { motion } from 'framer-motion'
import { MessageSquare, Facebook, Instagram, Globe, BarChart3, Settings, Shield, Headphones, Infinity, Zap } from 'lucide-react'

export default function FeaturesSection() {
  const features = [
    {
      icon: MessageSquare,
      title: "Atención omnicanal",
      description: "WhatsApp, Instagram, Facebook y web",
      details: "Todos tus canales de comunicación centralizados en una sola plataforma. No más saltar entre aplicaciones.",
      color: "text-green-600 bg-green-100"
    },
    {
      icon: Infinity,
      title: "Respuestas automáticas sin límite",
      description: "Conversaciones ilimitadas",
      details: "Atiende simultáneamente a todos tus clientes sin restricciones de cantidad o tiempo.",
      color: "text-blue-600 bg-blue-100"
    },
    {
      icon: BarChart3,
      title: "Integración con CRM (Chatwoot)",
      description: "Para centralizar todo",
      details: "Historial completo de conversaciones, métricas en tiempo real y seguimiento de leads automático.",
      color: "text-purple-600 bg-purple-100"
    },
    {
      icon: BarChart3,
      title: "Reportes claros de interacciones y ventas",
      description: "Métricas transparentes y accionables",
      details: "Dashboards intuitivos para entender qué funciona y optimizar tus estrategias de venta.",
      color: "text-indigo-600 bg-indigo-100"
    },
    {
      icon: Settings,
      title: "Workflow gratis de regalo",
      description: "Automatización de citas en Google Sheets",
      details: "Bonus exclusivo: automatizamos tu proceso de agendamiento y lo sincronizamos con tus herramientas favoritas.",
      color: "text-orange-600 bg-orange-100"
    },
    {
      icon: Headphones,
      title: "Soporte y garantía de satisfacción 100%",
      description: "Acompañamiento completo garantizado",
      details: "Equipo dedicado para resolver cualquier duda o problema. Si no funciona como prometemos, no pagas.",
      color: "text-red-600 bg-red-100"
    }
  ]

  const channels = [
    {
      icon: MessageSquare,
      name: "WhatsApp",
      description: "El canal preferido por el 89% de los colombianos para contactar empresas",
      color: "text-green-600 bg-green-50 border-green-200"
    },
    {
      icon: Facebook,
      name: "Facebook Messenger", 
      description: "Alcanza a más de 30 millones de usuarios activos en Colombia",
      color: "text-blue-600 bg-blue-50 border-blue-200"
    },
    {
      icon: Instagram,
      name: "Instagram Direct",
      description: "Conecta con audiencias jóvenes donde se toman el 60% de decisiones de compra",
      color: "text-pink-600 bg-pink-50 border-pink-200"
    },
    {
      icon: Globe,
      name: "Chat Web",
      description: "Captura leads directamente desde tu sitio web sin perder oportunidades",
      color: "text-gray-600 bg-gray-50 border-gray-200"
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            <span>Todo incluido en AUTOMATE</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            ¿Qué recibes con{' '}
            <span className="text-gradient">AUTOMATE</span>?
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Una solución completa que incluye todo lo que necesitas para transformar tu atención al cliente y multiplicar tus ventas
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start space-x-6">
                {/* Icon */}
                <div className={`p-4 rounded-xl ${feature.color} flex-shrink-0`}>
                  <feature.icon className="w-8 h-8" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-primary-700 font-semibold mb-3">
                    {feature.description}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.details}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Channels Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary-50 to-purple-50 rounded-3xl p-8 lg:p-12 mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Todos tus canales en una sola plataforma
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              AUTOMATE se integra perfectamente con los canales de comunicación más importantes para tu negocio
            </p>
            
            {/* Channels Visual */}
            <div className="mb-8">
              <img
                src="/images/canales-integrados.jpg"
                alt="WhatsApp, Instagram, Facebook y chat web integrados en AUTOMATE"
                className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg"
                loading="lazy"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {channels.map((channel, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-6 border-2 ${channel.color} text-center hover:shadow-lg transition-all duration-300`}
              >
                <channel.icon className="w-12 h-12 mx-auto mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-3">
                  {channel.name}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {channel.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <div className="bg-white rounded-xl p-6 shadow-lg max-w-2xl mx-auto">
              <Shield className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 mb-2">
                💼 Integración empresarial completa
              </h4>
              <p className="text-gray-600">
                Todas las integraciones están incluidas sin costo adicional. 
                Tu equipo puede seguir usando las herramientas que ya conoce.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Technical Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl border border-gray-200"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Ventajas técnicas que marcan la diferencia
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Infinity className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Escalabilidad ilimitada</h4>
              <p className="text-gray-600 text-sm">
                Atiende 1 o 10,000 conversaciones simultáneas sin degradación del servicio
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Respuesta instantánea</h4>
              <p className="text-gray-600 text-sm">
                Tiempo de respuesta menor a 2 segundos en todos los canales
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">99.9% disponibilidad</h4>
              <p className="text-gray-600 text-sm">
                Infraestructura robusta que garantiza operación continua
              </p>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-primary-100 to-purple-100 rounded-xl p-6">
            <div className="text-center">
              <h4 className="font-bold text-gray-900 mb-2">
                🎁 Bonus exclusivo para los primeros 10 clientes
              </h4>
              <p className="text-gray-700">
                Configuración personalizada de workflows adicionales por valor de $500.000 COP 
                <strong> completamente gratis</strong>. ¡Solo por tiempo limitado!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}