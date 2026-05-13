import React from 'react'
import { motion } from 'framer-motion'
import { Waves, Home, Utensils } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: <Waves className="w-7 h-7 text-river-gold" />,
      title: "River Currents",
      description: "Immerse yourself in the gentle flow of the river, where nature provides the perfect rhythm.",
      titleStyle: "text-2xl font-serif text-river-dark italic font-bold"
    },
    {
      icon: <Home className="w-7 h-7 text-river-gold" />,
      title: "RIVERSIDE KUBO",
      description: "Retreat to our meticulously designed kubos that offer panoramic views of the water.",
      titleStyle: "text-2xl font-serif text-river-dark italic font-black uppercase tracking-tight"
    },
    {
      icon: <Utensils className="w-7 h-7 text-river-gold" />,
      title: "Riverfront Dining",
      description: "Savor organic, locally-sourced ingredients while listening to the soothing sounds of the stream.",
      titleStyle: "text-2xl font-serif text-river-dark italic font-bold"
    }
  ]

  return (
    <section id="services" className="max-w-7xl mx-auto px-8 py-24 scroll-mt-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
        <motion.h2 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-6xl lg:text-[85px] font-serif text-river-dark italic font-bold leading-[0.9]"
        >
          Handcrafted <br /> 
          <span className="not-italic">Riverfront Luxury</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-500 max-w-[320px] text-right font-medium leading-relaxed text-sm lg:text-base"
        >
          Every detail at Rico Haw's Place is designed to evoke a sense of peace, from our handcrafted cabins to our lush, riverfront gardens.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="bg-white p-12 rounded-[48px] shadow-sm hover:shadow-2xl hover:shadow-river-dark/5 transition-all duration-500 border border-gray-50 group flex flex-col items-start"
          >
            <div className="w-16 h-16 bg-[#FAF8F2] rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 group-hover:bg-river-gold/10 transition-all duration-500">
              {feature.icon}
            </div>
            <h3 className={`${feature.titleStyle} mb-6 group-hover:text-river-gold transition-colors duration-500`}>
              {feature.title}
            </h3>
            <p className="text-gray-500 leading-relaxed font-medium">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Features
