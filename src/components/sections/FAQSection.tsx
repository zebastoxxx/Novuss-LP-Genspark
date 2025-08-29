'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, HelpCircle } from 'lucide-react'

export default function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0)

  const faqs = [
    {
      question: "¿Cuántas conversaciones incluye el plan?",
      answer: "Todos nuestros planes incluyen conversaciones ilimitadas. No importa si son 10 o 10,000 conversaciones por mes, no hay restricciones. Tu agente AUTOMATE puede manejar múltiples conversaciones simultáneamente sin costo adicional.",
      category: "Características"
    },
    {
      question: "¿Necesito conocimientos técnicos para usarlo?",
      answer: "No, absolutamente no. AUTOMATE viene completamente instalado y configurado por nuestro equipo especializado. Tú solo tienes que empezar a usarlo. Incluimos una capacitación de 1 hora donde te enseñamos todo lo que necesitas saber para aprovechar al máximo la plataforma.",
      category: "Facilidad de uso"
    },
    {
      question: "¿Puedo integrarlo con mi CRM o Google Sheets?",
      answer: "Sí, completamente. AUTOMATE incluye integración nativa con Chatwoot CRM y Google Sheets en todos los planes. En el plan Corporativo también ofrecemos integraciones personalizadas con ERPs, otros CRMs y herramientas específicas de tu empresa.",
      category: "Integraciones"
    },
    {
      question: "¿Qué pasa si no me funciona?",
      answer: "Tienes garantía de satisfacción 100%. Si en los primeros 30 días AUTOMATE no cumple con lo prometido (aumentar ventas, ahorrar tiempo, mejorar atención), te devolvemos tu dinero completo sin preguntas. Tu inversión está completamente protegida.",
      category: "Garantía"
    },
    {
      question: "¿Cuánto tarda la instalación?",
      answer: "La instalación completa toma entre 3 a 5 días hábiles. El proceso incluye: configuración de canales, personalización de flujos, integración con CRM, configuración de reportes y capacitación. Al finalizar, tu agente estará 100% operativo y listo para generar ventas automáticamente.",
      category: "Implementación"
    },
    {
      question: "¿Funciona con mi tipo de negocio específico?",
      answer: "AUTOMATE es altamente personalizable y funciona para prácticamente cualquier tipo de negocio: restaurantes, tiendas, servicios, consultoría, e-commerce, salud, educación, inmobiliario, etc. Personalizamos los flujos de conversación específicamente para tu industria y forma de vender.",
      category: "Compatibilidad"
    },
    {
      question: "¿Qué diferencia a AUTOMATE de otros chatbots?",
      answer: "AUTOMATE no es solo un chatbot, es un agente omnicanal completo que incluye: 4 canales integrados, CRM incluido, reportes avanzados, workflows personalizados, soporte dedicado y garantía de resultados. Además, nos enfocamos en generar ventas reales, no solo responder mensajes.",
      category: "Diferenciación"
    },
    {
      question: "¿Puedo cancelar cuando quiera?",
      answer: "Sí, no hay permanencia mínima después del primer mes. Puedes cancelar cuando desees con 30 días de anticipación. Sin embargo, el 95% de nuestros clientes renuevan porque ven resultados tangibles en sus ventas y ahorro de tiempo desde la primera semana.",
      category: "Flexibilidad"
    },
    {
      question: "¿Cómo miden los resultados?",
      answer: "AUTOMATE incluye un dashboard completo con métricas en tiempo real: número de conversaciones, tasa de respuesta, conversiones a venta, tiempo de respuesta promedio, horarios de mayor actividad, y ROI calculado. Recibes reportes semanales automatizados por email.",
      category: "Métricas"
    },
    {
      question: "¿Qué soporte recibo después de la instalación?",
      answer: "Incluimos soporte completo durante la primera semana para garantizar que todo funcione perfectamente. Después, según tu plan: Esencial (soporte básico), Profesional (soporte prioritario por WhatsApp), Corporativo (soporte 24/7 con gerente de cuenta dedicado).",
      category: "Soporte"
    }
  ]

  return (
    <section id="faq" className="section-padding bg-white">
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
            <HelpCircle className="w-4 h-4" />
            <span>Preguntas frecuentes</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Resolvemos todas tus{' '}
            <span className="text-gradient">dudas</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Las respuestas a las preguntas más comunes sobre AUTOMATE. 
            Si tienes alguna duda adicional, contáctanos directamente.
          </p>
        </motion.div>

        {/* FAQ Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full text-left p-6 lg:p-8 flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-xs font-medium">
                        {faq.category}
                      </span>
                    </div>
                    <h3 className="text-lg lg:text-xl font-bold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                  </div>
                  
                  <div className="flex-shrink-0">
                    {openFAQ === index ? (
                      <Minus className="w-6 h-6 text-primary-600" />
                    ) : (
                      <Plus className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {openFAQ === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 lg:px-8 pb-6 lg:pb-8">
                        <div className="border-t border-gray-200 pt-6">
                          <p className="text-gray-700 leading-relaxed text-base lg:text-lg">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQ Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16 mb-16"
        >
          <img
            src="/images/faq-soporte.jpg"
            alt="Soporte personalizado y FAQ de AUTOMATE"
            className="w-full max-w-2xl mx-auto rounded-2xl shadow-lg"
            loading="lazy"
          />
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 lg:p-12 text-white max-w-4xl mx-auto">
            <HelpCircle className="w-12 h-12 mx-auto mb-6" />
            
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              ¿Tienes más preguntas?
            </h3>
            
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Nuestro equipo está listo para resolver cualquier duda específica sobre tu negocio. 
              Te respondemos en menos de 2 horas.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <a
                href="https://wa.link/os6956"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white py-4 px-8 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-flex items-center justify-center space-x-2"
              >
                <span>💬 WhatsApp Directo</span>
              </a>

              <a
                href="https://calendly.com/novuss-info/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-primary-700 py-4 px-8 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-flex items-center justify-center space-x-2 hover:bg-primary-50"
              >
                <span>📅 Agendar Consulta</span>
              </a>
            </div>

            <p className="text-sm text-primary-200 mt-6">
              📞 También puedes llamarnos: <strong>+57 301 779 5922</strong>
            </p>
          </div>
        </motion.div>

        {/* Additional Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          <div className="text-center p-6 bg-green-50 rounded-xl border border-green-200">
            <div className="text-3xl font-bold text-green-600 mb-2">94%</div>
            <p className="text-gray-700">Satisfacción del cliente</p>
          </div>

          <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-200">
            <div className="text-3xl font-bold text-blue-600 mb-2">&lt; 2h</div>
            <p className="text-gray-700">Tiempo de respuesta promedio</p>
          </div>

          <div className="text-center p-6 bg-purple-50 rounded-xl border border-purple-200">
            <div className="text-3xl font-bold text-purple-600 mb-2">500+</div>
            <p className="text-gray-700">Empresas atendidas</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}