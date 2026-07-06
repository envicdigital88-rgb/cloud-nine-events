import React from 'react';
import { CircularTestimonials } from './CircularTestimonials';

const reviews = [
  {
    name: 'Sarah M.',
    designation: 'Baby Shower',
    quote:
      'Absolutely stunning balloon garland for my baby shower! Cloud Nine captured exactly the vision I had and the whole room looked magical. Everyone was blown away.',
    src: '/images/gallery/image1.jpg',
  },
  {
    name: 'James & Priya',
    designation: 'Wedding',
    quote:
      'The balloon backdrop behind our top table was the talking point of the wedding. Professional, punctual and so creative. Cannot recommend enough.',
    src: '/images/gallery/image2.jpg',
  },
  {
    name: 'Emma T.',
    designation: "Child's Birthday",
    quote:
      "From the number balloons to the arch, everything was perfect for my daughter's 5th birthday. Such friendly service and incredible attention to detail.",
    src: '/images/gallery/image3.jpg',
  },
  {
    name: 'Daniel R.',
    designation: 'Corporate Event',
    quote:
      'We used Cloud Nine for a shop opening and the display drew a real crowd. Elegant, on-brand and delivered exactly on time. A brilliant experience.',
    src: '/images/gallery/image4.jpg',
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-16 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-amber-500 text-sm font-bold tracking-widest uppercase mb-4">
            Reviews &amp; Testimonials
          </h2>
          <h3 className="text-4xl md:text-5xl font-light text-white">
            Loved by Our Clients
          </h3>
        </div>

        <CircularTestimonials
          testimonials={reviews}
          autoplay={true}
          colors={{
            name: '#ffffff',
            designation: '#d1d5db',
            testimony: '#e5e7eb',
            arrowBackground: '#8b5cf6',
            arrowForeground: '#ffffff',
            arrowHoverBackground: '#7c3aed',
          }}
          fontSizes={{
            name: '1.75rem',
            designation: '1rem',
            quote: '1.125rem',
          }}
        />
      </div>
    </section>
  );
}