'use client'

import { motion } from 'framer-motion'
import { Settings, Zap, Rocket, CheckCircle2, Clock, Users, Target, MessageSquare } from 'lucide-react'

export default function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: Settings,
      title: "Instalamos AUTOMATE en tus canales digitales",
      description: "Conectamos WhatsApp, Instagram, Facebook y tu web en una sola plataforma centralizada.",
      details: "Sin complicaciones técnicas. Nuestro equipo se encarga de toda la configuración.",
      color: "text-blue-600 bg-blue-100"
    },
    {
      number: "02", 
      icon: Target,
      title: "Personalizamos flujos de atención y ventas según tu negocio",
      description: "Creamos conversaciones automáticas que reflejan el tono y estilo de tu marca.",
      details: "Cada respuesta se adapta a tu industria y forma de comunicarte con clientes.",
      color: "text-purple-600 bg-purple-100"
    },
    {
      number: "03",
      icon: Rocket,
      title: "Empiezas a vender más en automático, sin esfuerzo adicional",
      description: "Tu agente omnicanal queda listo para vender y atender 24/7 desde el primer día.",
      details: "Todo centralizado en un CRM. Resultados medibles desde la primera semana.",
      color: "text-green-600 bg-green-100"
    }
  ]

  const implementationSteps = [
    {
      icon: MessageSquare,
      title: "Diagnóstico inicial (gratis)",
      description: "Agendamos una cita para conocer tu negocio, tus canales digitales y tu forma actual de vender.",
      duration: "30 min",
      color: "text-indigo-600 bg-indigo-100"
    },
    {
      icon: Settings,
      title: "Instalación y configuración",
      description: "En 3 a 5 días hábiles instalamos AUTOMATE en WhatsApp, Instagram, Facebook y tu web, y lo conectamos a Chatwoot CRM.",
      duration: "3-5 días",
      color: "text-blue-600 bg-blue-100"
    },
    {
      icon: Target,
      title: "Personalización de flujos",
      description: "Creamos un flujo inicial de atención y ventas adaptado a tu negocio (bono incluido).",
      duration: "1-2 días",
      color: "text-purple-600 bg-purple-100"
    },
    {
      icon: Users,
      title: "Capacitación express",
      description: "En una sesión de 1 hora te enseñamos a usar la plataforma para que tengas control total.",
      duration: "1 hora",
      color: "text-orange-600 bg-orange-100"
    },
    {
      icon: Rocket,
      title: "Lanzamiento en vivo",
      description: "Tu agente omnicanal queda listo para vender y atender 24/7.",
      duration: "Inmediato",
      color: "text-green-600 bg-green-100"
    }
  ]

  return (
    <section id="como-funciona" className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            <span>Proceso simple y rápido</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            ¿Cómo funciona{' '}
            <span className="text-gradient">AUTOMATE</span>?
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Transformamos tu negocio en solo 3 pasos simples. Sin complicaciones técnicas, sin contratar personal adicional.
          </p>
        </motion.div>

        {/* Main Steps */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-20">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-24 left-full w-full h-0.5 bg-gradient-to-r from-primary-600 to-primary-300 z-10 transform translate-x-6" />
              )}

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 relative z-20">
                {/* Step Number */}
                <div className="text-6xl font-bold text-primary-600/20 mb-4">
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl ${step.color} flex items-center justify-center mb-6`}>
                  <step.icon className="w-8 h-8" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">
                  {step.title}
                </h3>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {step.description}
                </p>

                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-700 font-medium">
                    💡 {step.details}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Implementation Process */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl border border-gray-200 mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Proceso de Implementación Detallado
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Te acompañamos paso a paso para garantizar que AUTOMATE funcione perfectamente en tu negocio
            </p>
          </div>

          <div className="space-y-6">
            {implementationSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start space-x-6 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300"
              >
                {/* Icon */}
                <div className={`p-3 rounded-lg ${step.color} flex-shrink-0`}>
                  <step.icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h4 className="text-lg font-bold text-gray-900">{step.title}</h4>
                    <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-gray-600">{step.description}</p>
                </div>

                {/* Step Number */}
                <div className="text-2xl font-bold text-primary-600/30">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Guarantee */}
          <div className="mt-8 bg-gradient-to-r from-green-100 to-blue-100 rounded-xl p-6">
            <div className="flex items-center space-x-4">
              <CheckCircle2 className="w-8 h-8 text-green-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">
                  ✅ Garantía de acompañamiento completo
                </h4>
                <p className="text-gray-700">
                  No te preocupes: te acompañamos durante la primera semana de uso para garantizar 
                  que todo funcione al 100%. Tu éxito es nuestro éxito.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Process Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <img
            src="/images/proceso-3-pasos.jpg"
            alt="Infografía del proceso de implementación en 3 pasos"
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg"
            loading="lazy"
          />
        </motion.div>

        {/* Timeline Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            De la consulta a los resultados en menos de 2 semanas
          </h3>

          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <Clock className="w-8 h-8 mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">Día 1</div>
                <p className="text-primary-100">Consulta gratuita</p>
              </div>

              <div className="text-center">
                <Settings className="w-8 h-8 mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">Días 2-6</div>
                <p className="text-primary-100">Instalación y setup</p>
              </div>

              <div className="text-center">
                <Users className="w-8 h-8 mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">Día 7</div>
                <p className="text-primary-100">Capacitación</p>
              </div>

              <div className="text-center">
                <Rocket className="w-8 h-8 mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">Día 8+</div>
                <p className="text-primary-100">¡Ventas automáticas!</p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-white/10 rounded-xl backdrop-blur-sm">
              <p className="text-lg font-medium">
                🚀 <strong>En menos de 10 días</strong> tu negocio estará vendiendo 24/7 sin tu intervención directa
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}