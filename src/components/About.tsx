import React, { memo } from 'react';
import { motion } from 'framer-motion';
export function About() {
  return (
    <section id="about" className="py-16 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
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
            About Us
          </h2>
          <h3 className="text-4xl md:text-5xl font-light text-white mb-8 leading-tight">
            Creative Balloon Styling for Every Celebration
          </h3>
          <div className="space-y-6 text-zinc-400 leading-relaxed">
            <p>
              Cloud Nine Balloons and Events is passionate about transforming
              venues with beautiful balloon decorations and bespoke event
              styling. We believe every celebration deserves a unique and
              memorable atmosphere, which is why we work closely with our
              clients to design displays that perfectly match their vision.
            </p>
            <p>
              Whether you're celebrating a birthday, welcoming a new baby,
              planning a wedding, or organising a corporate event, we provide
              high-quality balloon décor and professional styling that brings
              your ideas to life.
            </p>
            <p>
              From elegant balloon garlands to impressive balloon walls and
              personalised displays, our attention to detail ensures every event
              looks exceptional from start to finish.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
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
          className="relative h-[600px] rounded-2xl overflow-hidden">
          
          <img
            src="/images/gallery/image1.jpg"
            alt="Elegant balloon setup"
            className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
        </motion.div>
      </div>
    </section>);

}