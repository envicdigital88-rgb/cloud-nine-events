import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
export function Contact() {
  return (
    <section
      id="contact"
      className="py-16 bg-[#0A0A0A] border-t border-zinc-900">
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}>
            
            <h2 className="text-amber-500 text-sm font-bold tracking-widest uppercase mb-4">
              Get in Touch
            </h2>
            <h3 className="text-4xl md:text-5xl font-light text-white mb-8">
              Let's Plan Your Event
            </h3>
            <p className="text-zinc-400 mb-12 leading-relaxed">
              Ready to transform your venue? Contact us today to discuss your
              vision, request a quote, or book our services. We cover Widnes and
              all over the UK.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center flex-shrink-0 text-amber-500">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Call Us</h4>
                  <p className="text-zinc-400">+44 7553460862</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center flex-shrink-0 text-amber-500">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">WhatsApp</h4>
                  <p className="text-zinc-400">+44 7553460862</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center flex-shrink-0 text-amber-500">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Service Area</h4>
                  <p className="text-zinc-400">Widnes & All over UK</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center flex-shrink-0 text-amber-500">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">
                    Operating Hours
                  </h4>
                  <p className="text-zinc-400">Always Open</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8,
              delay: 0.2
            }}
            className="bg-[#050505] p-8 rounded-2xl border border-zinc-800">
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full bg-[#050505] border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="Your name" />
                
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full bg-[#050505] border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="your@email.com" />
                
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Event Type & Details
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-[#050505] border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="Tell us about your event...">
                </textarea>
              </div>
              <button className="w-full bg-amber-500 text-black font-medium py-4 rounded-lg hover:bg-amber-400 transition-colors">
                Send Request
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>);

}