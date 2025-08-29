'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, Clock, DollarSign, MessageSquare, TrendingDown, Users } from 'lucide-react'

export default function ProblemSection() {
  const problems = [
    {
      icon: MessageSquare,
      title: "Pierdes clientes porque no alcanzas a responder todos los mensajes a tiempo",
      description: "Cada mensaje sin respuesta es una venta perdida. En el mundo digital actual, los clientes esperan respuestas inmediatas.",
      color: "text-red-600 bg-red-100"
    },
    {
      icon: Clock,
      title: "Pasas horas al día pegado al celular respondiendo chats en lugar de crecer tu negocio",
      description: "Tu tiempo es valioso, pero lo desperdicias en tareas repetitivas que podrían automatizarse completamente.",
      color: "text-orange-600 bg-orange-100"
    },
    {
      icon: DollarSign,
      title: "Gastas en personal adicional, pero aun así los mensajes se acumulan",
      description: "Contratar más personal es costoso y no garantiza una atención 24/7. Los costos se disparan sin resultados proporcionales.",
      color: "text-yellow-600 bg-yellow-100"
    },
    {
      icon: Users,
      title: "No tienes un sistema centralizado para WhatsApp, Instagram, Facebook y web",
      description: "Saltas entre diferentes aplicaciones, pierdes contexto de conversaciones y duplicas esfuerzos innecesariamente.",
      color: "text-purple-600 bg-purple-100"
    },
    {
      icon: TrendingDown,
      title: "No sabes cuántas ventas pierdes cada semana por falta de respuesta o seguimiento",
      description: "Sin métricas claras, navegas a ciegas. No puedes optimizar lo que no puedes medir.",
      color: "text-blue-600 bg-blue-100"
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <AlertTriangle className="w-4 h-4" />
            <span>Problemas reales que enfrentan las PYMEs</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            ¿Te pasa esto en tu negocio?
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Si alguna de estas situaciones te resulta familiar, AUTOMATE es la solución que has estado buscando.
          </p>
        </motion.div>

        {/* Problems Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start space-x-6">
                {/* Icon */}
                <div className={`p-4 rounded-xl ${problem.color} flex-shrink-0`}>
                  <problem.icon className="w-8 h-8" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">
                    {problem.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual Impact with Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden mb-16"
        >
          <img
            src="/images/empresario-estresado.jpg"
            alt="Empresario estresado por múltiples chats sin responder"
            className="w-full h-96 object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-900/80 to-red-700/80"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-6">
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                ¿Te sientes identificado?
              </h3>
              <p className="text-xl text-red-100">
                Miles de empresarios viven este estrés diariamente
              </p>
            </div>
          </div>
        </motion.div>

        {/* Pain Point Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 lg:p-12 text-white text-center"
        >
          <h3 className="text-2xl lg:text-3xl font-bold mb-6">
            La realidad de las PYMEs en Colombia
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">73%</div>
              <p className="text-red-100">
                de las PYMEs pierden clientes por respuestas lentas en redes sociales
              </p>
            </div>

            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">5.2h</div>
              <p className="text-red-100">
                diarias promedio que los dueños dedican solo a responder mensajes
              </p>
            </div>

            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">40%</div>
              <p className="text-red-100">
                de las conversaciones nunca reciben respuesta o seguimiento
              </p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-white/10 rounded-xl backdrop-blur-sm">
            <p className="text-lg font-medium">
              💡 <strong>¿Te reconoces en estas estadísticas?</strong> No eres el único. 
              Miles de empresarios enfrentan exactamente los mismos desafíos cada día.
            </p>
          </div>
        </motion.div>

        {/* Transition to Solution */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Pero... ¿y si hubiera una manera mejor?
            </h3>
            <p className="text-xl text-primary-100 mb-6">
              Imagína un mundo donde todos estos problemas desaparecen automáticamente...
            </p>
            
            <div className="inline-flex items-center space-x-2 bg-white/20 px-6 py-3 rounded-full">
              <span className="text-lg font-semibold">👇 Descubre la transformación</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}