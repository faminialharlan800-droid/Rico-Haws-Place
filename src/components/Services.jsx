import React from 'react'
import { motion } from 'framer-motion'
import { Waves, Music, Sun, Calendar, ShieldCheck, Camera, Utensils, Palmtree, Wifi, Sprout, Coffee, Map } from 'lucide-react'

const Services = () => {
  return (
    <section className="space-y-24">
      {/* Services Hero Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative h-[500px] rounded-[60px] overflow-hidden flex items-center justify-center text-center px-8"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/3.jpg.jpg" 
            alt="River background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-river-dark/70 backdrop-blur-[2px]"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-8 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, tracking: "0.1em" }}
            animate={{ opacity: 1, tracking: "0.4em" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-river-gold font-black text-[11px] uppercase"
          >
            Curated Amenities
          </motion.p>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white text-6xl lg:text-[100px] font-serif italic font-bold leading-tight"
          >
            Elevated <br />
            River Services
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-white/60 italic font-serif text-xl lg:text-2xl max-w-2xl mx-auto leading-relaxed"
          >
            "Experience more than just a stay—a holistic retreat for the mind, body, and soul by the water."
          </motion.p>
        </div>
      </motion.div>

      {/* Experience Grid Section */}
      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8">
        {/* Large Experience Card */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative h-[650px] rounded-[60px] overflow-hidden p-12 flex flex-col justify-end"
        >
          <img 
            src="/5.jpg.jpg" 
            alt="The River Experience" 
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-river-dark/90 via-river-dark/40 to-transparent z-10"></div>
          
          <div className="relative z-20 space-y-6">
            
            <h3 className="text-white text-5xl lg:text-6xl font-serif italic font-bold">The River Experience</h3>
            <p className="text-white/70 max-w-md text-lg leading-relaxed">
              Our signature riverside area offers a seamless blend with the horizon, perfect for golden hour relaxation. 
              Experience the natural rhythm of the water in our curated pools.
            </p>
            <div className="flex gap-3">
              <span className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-2 rounded-full text-[10px] font-black tracking-widest uppercase">Natural Pools</span>
              <span className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-2 rounded-full text-[10px] font-black tracking-widest uppercase">Golden Hour</span>
            </div>
          </div>
        </motion.div>

        {/* Small Cards Grid */}
        <div className="grid grid-cols-2 gap-6">
          {/* River Pass */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-[48px] flex flex-col items-center text-center justify-between border border-gray-100"
          >
            <div className="space-y-4">
              <h4 className="text-2xl font-serif text-river-dark italic font-bold">River Pass</h4>
              <p className="text-gray-400 text-sm leading-relaxed">Full day access to our natural pools, riverside trails, and all-day sanctuary amenities from 8AM to 5PM.</p>
            </div>
            <span className="mt-8 bg-river-bg text-river-gold px-6 py-2 rounded-full text-[9px] font-black tracking-widest uppercase">All-Day Access</span>
          </motion.div>

          {/* River Moonlight */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-river-dark p-10 rounded-[48px] flex flex-col items-center text-center justify-between text-white"
          >
            <div className="space-y-4">
              <h4 className="text-2xl font-serif text-white italic font-bold">River Moonlight</h4>
              <p className="text-white/50 text-sm leading-relaxed">Exclusive evening swim with ambient lighting, riverside firepits, and acoustic serenity from 6PM to Midnight.</p>
            </div>
            <span className="mt-8 bg-white/10 text-river-gold px-6 py-2 rounded-full text-[9px] font-black tracking-widest uppercase">Evening Magic</span>
          </motion.div>

          {/* Private Chef */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-river-gold p-10 rounded-[48px] flex flex-col items-center text-center justify-between group hover:shadow-2xl hover:shadow-river-gold/20 transition-all duration-500"
          >
            <div className="flex flex-col items-center gap-6">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-river-dark/5 group-hover:scale-110 transition-transform duration-500">
                <Utensils className="w-7 h-7 text-river-dark" />
              </div>
              <h4 className="text-2xl font-serif text-river-dark italic font-bold">Private Chef</h4>
              <p className="text-river-dark/70 text-sm leading-relaxed max-w-[200px]">
                A bespoke riverside dining experience with a curated menu tailored specifically to your personal palate.
              </p>
            </div>
            <span className="mt-8 bg-river-dark/10 text-river-dark px-6 py-2 rounded-full text-[9px] font-black tracking-widest uppercase">Gourmet Escape</span>
          </motion.div>

          {/* Memories */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white p-10 rounded-[48px] flex flex-col items-center text-center justify-between group border border-gray-100 hover:shadow-2xl hover:shadow-river-dark/5 transition-all duration-500"
          >
            <div className="flex flex-col items-center gap-6">
              <div className="w-16 h-16 bg-river-bg rounded-2xl flex items-center justify-center shadow-lg shadow-river-dark/5 group-hover:scale-110 transition-transform duration-500">
                <Camera className="w-7 h-7 text-river-gold" />
              </div>
              <h4 className="text-2xl font-serif text-river-dark italic font-bold">Memories</h4>
              <p className="text-gray-400 text-sm leading-relaxed max-w-[200px]">
                Capture your sanctuary moments with professional photography sessions and curated riverfront photo spots.
              </p>
            </div>
            <span className="mt-8 bg-[#FAF8F2] text-river-gold px-6 py-2 rounded-full text-[9px] font-black tracking-widest uppercase">Photo Sessions</span>
          </motion.div>
        </div>
      </div>


      <div className="bg-white rounded-[60px] p-12 lg:p-24 border border-gray-100">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-32">
          {/* River Sanctuary Column */}
          <div className="space-y-12">
            
            
            <div className="space-y-12">
              {[
                { icon: <Palmtree />, title: "RIVERSIDE KUBO", desc: "Private sanctuaries designed for ultimate relaxation by the water.", titleStyle: "text-2xl font-serif text-river-dark italic font-black uppercase tracking-tight" },
                { icon: <Wifi />, title: "Digital Detox", desc: "High-speed connectivity when you need it, peace when you don't.", titleStyle: "text-2xl font-serif text-river-dark italic font-bold" },
                { icon: <Sprout />, title: "Spa Services", desc: "Rejuvenating treatments inspired by the natural flow of the river.", titleStyle: "text-2xl font-serif text-river-dark italic font-bold" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-8 group"
                >
                  <div className="w-16 h-16 rounded-full bg-river-bg flex items-center justify-center flex-shrink-0 group-hover:bg-river-gold transition-all duration-500">
                    {React.cloneElement(item.icon, { className: "w-6 h-6 text-river-dark group-hover:text-white" })}
                  </div>
                  <div className="space-y-2">
                    <h4 className={`${item.titleStyle || 'text-2xl font-serif text-river-dark italic font-bold'} group-hover:text-river-gold transition-colors`}>{item.title}</h4>
                    <p className="text-gray-400 text-lg leading-relaxed max-w-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Culinary Arts Column */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h3 className="text-river-gold font-black tracking-[0.4em] text-[11px] uppercase">Culinary Arts</h3>
              <div className="w-full h-[1px] bg-gray-100"></div>
            </div>

            <div className="space-y-12">
              {[
                { icon: <Utensils />, title: "The River Grill", desc: "Al fresco dining featuring fresh, local ingredients by the stream." },
                { icon: <Coffee />, title: "Sunset Lounge", desc: "The perfect spot for afternoon tea or evening cocktails overlooking the water." },
                { icon: <Map />, title: "Riverbank Picnics", desc: "Curated picnic experiences in our most secluded riverside spots." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-8 group"
                >
                  <div className="w-16 h-16 rounded-full bg-river-bg flex items-center justify-center flex-shrink-0 group-hover:bg-river-gold transition-all duration-500">
                    {React.cloneElement(item.icon, { className: "w-6 h-6 text-river-dark group-hover:text-white" })}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-serif text-river-dark italic font-bold group-hover:text-river-gold transition-colors">{item.title}</h4>
                    <p className="text-gray-400 text-lg leading-relaxed max-w-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Services Lists with Dark Theme */}
      <div className="bg-river-dark rounded-[60px] p-12 lg:p-24">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-32">
          {/* River Adventures Column */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h3 className="text-river-gold font-black tracking-[0.4em] text-[11px] uppercase">River Adventures</h3>
              <div className="w-16 h-0.5 bg-river-gold/20"></div>
            </div>
            
            <div className="space-y-12">
              {[
                { icon: <Waves />, title: "Riverside Pools", desc: "Pristine waters with a panoramic view of the flowing river landscape." },
                { icon: <Music />, title: "River Moonlight", desc: "Exclusive night access with ambient lighting and the sound of the stream." },
                { icon: <Sun />, title: "River Play Area", desc: "Safe and fun water playground for the little ones." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-8 group"
                >
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center flex-shrink-0 group-hover:bg-river-gold transition-all duration-500">
                    {React.cloneElement(item.icon, { className: "w-6 h-6 text-river-dark group-hover:text-white" })}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-serif text-white italic font-bold group-hover:text-river-gold transition-colors">{item.title}</h4>
                    <p className="text-white/60 text-lg leading-relaxed max-w-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* River Events Column */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h3 className="text-river-gold font-black tracking-[0.4em] text-[11px] uppercase">River Events</h3>
              <div className="w-16 h-0.5 bg-river-gold/20"></div>
            </div>

            <div className="space-y-12">
              {[
                { icon: <Calendar />, title: "Riverside Weddings", desc: "Exchange vows in a breathtaking riverfront setting." },
                { icon: <ShieldCheck />, title: "Private Events", desc: "Tailored spaces for intimate celebrations and grand reunions." },
                { icon: <Camera />, title: "Photo Shoots", desc: "Breathtaking backdrops for your pre-nuptial or professional shoots." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-8 group"
                >
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center flex-shrink-0 group-hover:bg-river-gold transition-all duration-500">
                    {React.cloneElement(item.icon, { className: "w-6 h-6 text-river-dark group-hover:text-white" })}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-serif text-white italic font-bold group-hover:text-river-gold transition-colors">{item.title}</h4>
                    <p className="text-white/60 text-lg leading-relaxed max-w-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
