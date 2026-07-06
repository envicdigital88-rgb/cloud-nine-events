import React from 'react';
export function Footer() {
  return (
    <footer className="bg-[#050505] py-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
          <img 
            src="/images/gallery/logojpg.jpg" 
            alt="Cloud Nine Balloons Logo" 
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="text-xl font-semibold tracking-wide text-white">
            CLOUD NINE
          </span>
        </div>
        <p className="text-zinc-500 text-sm text-center md:text-left">
          © {new Date().getFullYear()} Cloud Nine Balloons And Events. All
          rights reserved.
        </p>
        <div className="mt-4 md:mt-0 flex space-x-6">
          <a
            href="https://web.facebook.com/cloudnineballoonsandevents/"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-400 hover:text-amber-500 transition-colors">
            
            Facebook
          </a>
        </div>
      </div>
    </footer>);

}