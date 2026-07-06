import React from 'react';
import { motion } from 'framer-motion';
import { MapPinIcon } from 'lucide-react';
const areas = [
'Widnes',
'Runcorn',
'Warrington',
'Liverpool',
'St Helens',
'Chester',
'Manchester',
'All over the UK'];

export function ServiceAreas() {
  return (
    <section id="areas" className="py-16 bg-[#050505] border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}>
            
            <h2 className="text-amber-500 text-sm font-bold tracking-widest uppercase mb-4">
              Service Areas
            </h2>
            <h3 className="text-4xl md:text-5xl font-light text-white mb-8 leading-tight">
              Based in Widnes, Covering the Whole UK
            </h3>
            <p className="text-zinc-400 leading-relaxed mb-10">
              We&apos;re proudly based in Widnes and deliver our balloon décor
              and event styling across the North West and the wider UK. Wherever
              your celebration is, we&apos;ll bring it to life.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {areas.map((area) =>
              <div key={area} className="flex items-center space-x-3">
                  <MapPinIcon
                  size={16}
                  className="text-amber-500 flex-shrink-0" />
                
                  <span className="text-zinc-300">{area}</span>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
            className="relative h-[480px] rounded-2xl overflow-hidden">
            
            <img
              src="/images/gallery/image2.jpg"
              alt="Event venue decorated with balloons"
              className="w-full h-full object-cover" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>);

}