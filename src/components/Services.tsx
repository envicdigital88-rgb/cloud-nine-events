import React from 'react';
import { motion } from 'framer-motion';
const services = [
'Balloon arches',
'Balloon garlands',
'Balloon columns',
'Balloon walls & backdrops',
'Helium balloon bouquets',
'Number & letter balloons',
'Personalised balloons',
'Birthday party decorations',
'Baby shower decorations',
'Gender reveal decorations',
'Christening & baptism décor',
'Wedding balloon styling',
'Anniversary decorations',
'Corporate event displays',
'Shop opening décor',
'Event styling & venue decoration'];

export function Services() {
  return (
    <section id="services" className="py-16 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-amber-500 text-sm font-bold tracking-widest uppercase mb-4">
            Our Services
          </h2>
          <h3 className="text-4xl md:text-5xl font-light text-white">
            Bespoke Event Styling
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            // Create different entrance directions for visual interest
            const directions = [
              { x: -100, y: -50, rotate: -15 },  // from top-left
              { x: 100, y: -50, rotate: 15 },    // from top-right
              { x: -100, y: 50, rotate: -15 },   // from bottom-left
              { x: 100, y: 50, rotate: 15 },     // from bottom-right
            ];
            const direction = directions[index % 4];
            
            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: direction.x,
                  y: direction.y,
                  rotate: direction.rotate,
                  scale: 0.5
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  rotate: 0,
                  scale: 1
                }}
                viewport={{
                  once: true,
                  amount: 0.3
                }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  rotate: [0, -2, 2, 0],
                  transition: { 
                    duration: 0.3,
                    rotate: {
                      repeat: Infinity,
                      duration: 0.5
                    }
                  }
                }}
                className="p-6 rounded-xl border border-purple-300/30 hover:border-purple-400/50 hover:shadow-xl transition-all group cursor-pointer relative overflow-hidden">
                
                  {/* Aurora gradient background on each card */}
                  <div
                    className="absolute inset-0 z-0"
                    style={{
                      background: `radial-gradient(ellipse 85% 65% at 8% 8%, rgba(175, 109, 255, 0.42), transparent 60%),
                        radial-gradient(ellipse 75% 60% at 75% 35%, rgba(255, 235, 170, 0.55), transparent 62%),
                        radial-gradient(ellipse 70% 60% at 15% 80%, rgba(255, 100, 180, 0.40), transparent 62%),
                        radial-gradient(ellipse 70% 60% at 92% 92%, rgba(120, 190, 255, 0.45), transparent 62%),
                        linear-gradient(180deg, #f7eaff 0%, #fde2ea 100%)`
                    }}
                  />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <motion.div 
                      className="w-2 h-2 bg-purple-600 rounded-full mb-4"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 0.3 }}
                      whileHover={{ scale: 1.5 }}
                    />
                    <h4 className="text-gray-900 font-medium">{service}</h4>
                  </div>
                </motion.div>
            );
          })}
        </div>
      </div>
    </section>);

}