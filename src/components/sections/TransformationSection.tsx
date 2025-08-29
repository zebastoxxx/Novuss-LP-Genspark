'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Clock, DollarSign, TrendingUp, Zap, Users, Target } from 'lucide-react'

export default function TransformationSection() {
  const transformations = [
    {
      icon: DollarSign,
      title: "Aumentas tus ventas porque respondes al instante y nunca pierdes un cliente",
      description: "Respuesta automática inmediata significa más conversaciones convertidas en ventas reales.",
      beforeAfter: {
        before: "40% de mensajes sin respuesta",
        after: "100% de mensajes respondidos al instante"
      },
      color: "text-green-600 bg-green-100"
    },
    {
      icon: Clock,
      title: "Ahorras tiempo valioso, liberándote de horas de atención manual",
      description: "Recupera hasta 8 horas diarias para enfocarte en estrategias de crecimiento.",
      beforeAfter: {
        before: "5+ horas diarias en chats",
        after: "15 minutos de supervisión"
      },
      color: "text-blue-600 bg-blue-100"
    },
    {
      icon: Zap,
      title: "Atiendes 24/7 sin límite de conversaciones, incluso mientras duermes",
      description: "Tu negocio nunca se detiene. Capturas oportunidades las 24 horas del día.",
      beforeAfter: {
        before: "Solo horario comercial",
        after: "Atención 24/7 automatizada"
      },
      color: "text-purple-600 bg-purple-100"
    },
    {
      icon: Users,
      title: "Optimizas tu equipo, reduciendo costos de personal en atención",
      description: "Un agente AI hace el trabajo de 3-4 personas, a una fracción del costo.",
      beforeAfter: {
        before: "$2M+ COP mensual en salarios",
        after: "$399K COP plan completo"
      },
      color: "text-orange-600 bg-orange-100"
    },
    {
      icon: TrendingUp,
      title: "Escalas tu negocio, con un sistema que crece contigo",
      description: "Sin límites de capacidad. Atiende 10 o 10,000 conversaciones simultáneas.",
      beforeAfter: {
        before: "Capacidad limitada",
        after: "Escalabilidad infinita"
      },
      color: "text-indigo-600 bg-indigo-100"
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-white via-primary-50/30 to-purple-50/50">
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
            <CheckCircle2 className="w-4 h-4" />
            <span>Tu transformación con AUTOMATE</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Con <span className="text-gradient">AUTOMATE</span>:
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Transforma completamente la forma en que tu negocio maneja las conversaciones y genera ventas
          </p>

          {/* Main Value Proposition */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              En otras palabras:
            </h3>
            <div className="text-3xl font-bold">
              💰 Más dinero en tu bolsillo
              <br />
              + ⏰ Más tiempo libre para ti
            </div>
          </div>
        </motion.div>

        {/* Transformations Grid */}
        <div className="space-y-8 mb-16">
          {transformations.map((transformation, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 ${
                index % 2 === 0 ? 'lg:ml-8' : 'lg:mr-8'
              }`}
            >
              <div className="grid lg:grid-cols-3 gap-6 items-center">
                {/* Icon & Title */}
                <div className="lg:col-span-2">
                  <div className="flex items-start space-x-6">
                    <div className={`p-4 rounded-xl ${transformation.color} flex-shrink-0`}>
                      <transformation.icon className="w-8 h-8" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                        {transformation.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {transformation.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Before/After Comparison */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4 text-center">Antes vs Después</h4>
                  
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-sm text-red-600 font-medium mb-1">❌ Antes</div>
                      <div className="text-sm text-gray-700">{transformation.beforeAfter.before}</div>
                    </div>
                    
                    <div className="flex justify-center">
                      <ArrowRight className="w-5 h-5 text-primary-600" />
                    </div>
                    
                    <div className="text-center">
                      <div className="text-sm text-green-600 font-medium mb-1">✅ Después</div>
                      <div className="text-sm font-semibold text-gray-900">{transformation.beforeAfter.after}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Success Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden mb-16"
        >
          <img
            src="/images/empresario-exitoso.jpg"
            alt="Empresario exitoso y relajado viendo métricas de crecimiento"
            className="w-full h-96 object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/70 to-primary-900/70"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-6">
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                Tu futuro con AUTOMATE
              </h3>
              <p className="text-xl text-green-100">
                Relajado, próspero y con tiempo para lo que realmente importa
              </p>
            </div>
          </div>
        </motion.div>

        {/* ROI Calculator Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl border border-gray-200"
        >
          <div className="text-center mb-8">
            <Target className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Calcula tu ROI con AUTOMATE
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Empresas similares a la tuya han visto estos resultados en los primeros 90 días:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-10 h-10 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">+187%</div>
              <p className="text-gray-700 font-medium">Aumento promedio en ventas</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-10 h-10 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">8.5h</div>
              <p className="text-gray-700 font-medium">Tiempo ahorrado diario</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-10 h-10 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">ROI 420%</div>
              <p className="text-gray-700 font-medium">Retorno de inversión promedio</p>
            </div>
          </div>

          {/* Case Study Teaser */}
          <div className="bg-gradient-to-r from-gray-50 to-primary-50 rounded-xl p-6">
            <h4 className="font-bold text-gray-900 mb-2">📊 Caso de Estudio: InterGo</h4>
            <p className="text-gray-700 mb-4">
              <strong>Antes:</strong> 3 personas respondiendo chats 8h/día, 60% de mensajes sin respuesta.
              <br />
              <strong>Después:</strong> AUTOMATE + 1 supervisor 30min/día, 100% de respuesta, +150% en ventas.
            </p>
            <p className="text-sm text-primary-700 font-medium">
              → Ahorro anual: $24M COP | Aumento de ingresos: $45M COP
            </p>
          </div>
        </motion.div>

        {/* CTA Transition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-800 px-6 py-3 rounded-full">
            <span className="text-lg font-semibold">👇 Conoce cómo otros lo han logrado</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}