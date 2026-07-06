import React, { useEffect, useMemo, useState, useRef } from 'react';
import { motion, useTransform, useSpring, useScroll } from 'framer-motion';
import { PhoneIcon, MessageCircleIcon } from 'lucide-react';
export type AnimationPhase = 'scatter' | 'line' | 'circle' | 'bottom-strip';
interface FlipCardProps {
  src: string;
  index: number;
  total: number;
  phase: AnimationPhase;
  target: {
    x: number;
    y: number;
    rotation: number;
    scale: number;
    opacity: number;
  };
}
const IMG_WIDTH = 60;
const IMG_HEIGHT = 85;
function FlipCard({ src, index, total, phase, target }: FlipCardProps) {
  return (
    <motion.div
      animate={{
        x: target.x,
        y: target.y,
        rotate: target.rotation,
        scale: target.scale,
        opacity: target.opacity
      }}
      transition={{
        type: 'spring',
        stiffness: 60,
        damping: 20,
        mass: 0.5
      }}
      style={{
        position: 'absolute',
        width: IMG_WIDTH,
        height: IMG_HEIGHT,
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
      className="cursor-pointer group">
      
      <motion.div
        className="relative h-full w-full"
        style={{
          transformStyle: 'preserve-3d'
        }}
        transition={{
          duration: 0.6,
          type: 'spring',
          stiffness: 260,
          damping: 20
        }}
        whileHover={{
          rotateY: 180
        }}>
        
        <div
          className="absolute inset-0 h-full w-full overflow-hidden rounded-xl shadow-lg bg-zinc-800"
          style={{
            backfaceVisibility: 'hidden'
          }}>
          
          <img
            src={src}
            alt={`hero-${index}`}
            className="h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
          
          <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-transparent" />
        </div>
        <div
          className="absolute inset-0 h-full w-full overflow-hidden rounded-xl shadow-lg bg-zinc-900 flex flex-col items-center justify-center p-4 border border-zinc-700"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}>
          
          <div className="text-center">
            <p className="text-[8px] font-bold text-amber-500 uppercase tracking-widest mb-1">
              View
            </p>
            <p className="text-xs font-medium text-white">Details</p>
          </div>
        </div>
      </motion.div>
    </motion.div>);

}
const TOTAL_IMAGES = 10;
const IMAGES = [
'/images/gallery/image1.jpg',
'/images/gallery/image2.jpg',
'/images/gallery/image3.jpg',
'/images/gallery/image4.jpg',
'/images/gallery/image5.jpg',
'/images/gallery/image6.jpg',
'/images/gallery/image7.jpg',
'/images/gallery/image8.jpg',
'/images/gallery/image9.jpg',
'/images/gallery/logojpg.jpg'];

const lerp = (start: number, end: number, t: number) =>
start * (1 - t) + end * t;
export function Hero() {
  const [introPhase, setIntroPhase] = useState<AnimationPhase>('scatter');
  const [containerSize, setContainerSize] = useState({
    width: 0,
    height: 0
  });
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!stickyRef.current) return;
    const handleResize = (entries: ResizeObserverEntry[]) => {
      for (const entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height
        });
      }
    };
    const observer = new ResizeObserver(handleResize);
    observer.observe(stickyRef.current);
    setContainerSize({
      width: stickyRef.current.offsetWidth,
      height: stickyRef.current.offsetHeight
    });
    return () => observer.disconnect();
  }, []);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });
  const morphProgress = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
  const smoothMorph = useSpring(morphProgress, {
    stiffness: 60,
    damping: 25,
    mass: 0.5
  });
  const scrollRotate = useTransform(scrollYProgress, [0.25, 1], [0, 360]);
  const smoothScrollRotate = useSpring(scrollRotate, {
    stiffness: 50,
    damping: 25,
    mass: 0.5
  });
  useEffect(() => {
    const timer1 = setTimeout(() => setIntroPhase('line'), 500);
    const timer2 = setTimeout(() => setIntroPhase('circle'), 2000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);
  const scatterPositions = useMemo(() => {
    return IMAGES.map(() => ({
      x: (Math.random() - 0.5) * 1500,
      y: (Math.random() - 0.5) * 1000,
      rotation: (Math.random() - 0.5) * 180,
      scale: 0.6,
      opacity: 0
    }));
  }, []);
  const [morphValue, setMorphValue] = useState(0);
  const [rotateValue, setRotateValue] = useState(0);
  useEffect(() => {
    const unsubscribeMorph = smoothMorph.on('change', setMorphValue);
    const unsubscribeRotate = smoothScrollRotate.on('change', setRotateValue);
    return () => {
      unsubscribeMorph();
      unsubscribeRotate();
    };
  }, [smoothMorph, smoothScrollRotate]);
  const contentOpacity = useTransform(smoothMorph, [0.8, 1], [0, 1]);
  const contentY = useTransform(smoothMorph, [0.8, 1], [20, 0]);
  return (
    <div
      ref={containerRef}
      className="relative w-full h-[200vh] bg-[#050505]"
      id="home">
      
      {/* Aurora Dream Corner Whispers Background */}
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
      
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center perspective-1000">
        
        <div className="absolute z-0 flex flex-col items-center justify-center text-center pointer-events-none top-1/2 -translate-y-1/2 px-4">
          <motion.h1
            initial={{
              opacity: 0,
              y: 20,
              filter: 'blur(10px)'
            }}
            animate={
            introPhase === 'circle' && morphValue < 0.5 ?
            {
              opacity: 1 - morphValue * 2,
              y: 0,
              filter: 'blur(0px)'
            } :
            {
              opacity: 0,
              filter: 'blur(10px)'
            }
            }
            transition={{
              duration: 1
            }}
            className="text-3xl font-light tracking-tight text-gray-900 md:text-5xl lg:text-6xl max-w-4xl">
            
            Bringing Your Celebrations to Life with Beautiful Balloon Décor
          </motion.h1>
          <motion.p
            initial={{
              opacity: 0
            }}
            animate={
            introPhase === 'circle' && morphValue < 0.5 ?
            {
              opacity: 0.5 - morphValue
            } :
            {
              opacity: 0
            }
            }
            transition={{
              duration: 1,
              delay: 0.2
            }}
            className="mt-6 text-xs font-bold tracking-[0.2em] text-purple-600">
            
            SCROLL TO EXPLORE
          </motion.p>
        </div>

        <motion.div
          style={{
            opacity: contentOpacity,
            y: contentY
          }}
          className="absolute top-[15%] z-10 flex flex-col items-center justify-center text-center pointer-events-none px-4">
          
          <h2 className="text-3xl md:text-5xl font-light text-gray-900 tracking-tight mb-4">
            Cloud Nine Balloons & Events
          </h2>
          <p className="text-sm md:text-base text-gray-700 max-w-2xl leading-relaxed">
            Creating Memorable Moments, One Balloon at a Time.
            <br className="hidden md:block" />✓ Bespoke Displays ✓ Event Styling
            ✓ Personalised Creations
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 pointer-events-auto">
            <a
              href="tel:+447553460862"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-700 transition-colors shadow-lg">
              
              <PhoneIcon size={16} />
              Call Now
            </a>
            <a
              href="https://wa.me/447553460862"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-purple-600 text-purple-600 text-sm font-medium rounded-full hover:bg-purple-50 transition-colors">
              
              <MessageCircleIcon size={16} />
              Request a Quote
            </a>
          </div>
        </motion.div>

        <div className="relative flex items-center justify-center w-full h-full">
          {IMAGES.slice(0, TOTAL_IMAGES).map((src, i) => {
            let target = {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1
            };
            if (introPhase === 'scatter') {
              target = scatterPositions[i];
            } else if (introPhase === 'line') {
              const lineSpacing = 70;
              const lineTotalWidth = TOTAL_IMAGES * lineSpacing;
              const lineX = i * lineSpacing - lineTotalWidth / 2;
              target = {
                x: lineX,
                y: 0,
                rotation: 0,
                scale: 1,
                opacity: 1
              };
            } else {
              const isMobile = containerSize.width < 768;
              const minDimension = Math.min(
                containerSize.width,
                containerSize.height
              );
              const circleRadius = Math.min(minDimension * 0.35, 350);
              const circleAngle = i / TOTAL_IMAGES * 360;
              const circleRad = circleAngle * Math.PI / 180;
              const circlePos = {
                x: Math.cos(circleRad) * circleRadius,
                y: Math.sin(circleRad) * circleRadius,
                rotation: circleAngle + 90
              };
              const baseRadius = Math.min(
                containerSize.width,
                containerSize.height * 1.5
              );
              const arcRadius = baseRadius * (isMobile ? 1.4 : 1.1);
              const arcApexY = containerSize.height * (isMobile ? 0.35 : 0.25);
              const arcCenterY = arcApexY + arcRadius;
              const spreadAngle = isMobile ? 100 : 130;
              const startAngle = -90 - spreadAngle / 2;
              const step = spreadAngle / (TOTAL_IMAGES - 1);
              const scrollProgress = Math.min(Math.max(rotateValue / 360, 0), 1);
              const maxRotation = spreadAngle * 0.8;
              const boundedRotation = -scrollProgress * maxRotation;
              const currentArcAngle = startAngle + i * step + boundedRotation;
              const arcRad = currentArcAngle * Math.PI / 180;
              const arcPos = {
                x: Math.cos(arcRad) * arcRadius,
                y: Math.sin(arcRad) * arcRadius + arcCenterY,
                rotation: currentArcAngle + 90,
                scale: isMobile ? 1.4 : 1.8
              };
              target = {
                x: lerp(circlePos.x, arcPos.x, morphValue),
                y: lerp(circlePos.y, arcPos.y, morphValue),
                rotation: lerp(circlePos.rotation, arcPos.rotation, morphValue),
                scale: lerp(1, arcPos.scale, morphValue),
                opacity: 1
              };
            }
            return (
              <FlipCard
                key={i}
                src={src}
                index={i}
                total={TOTAL_IMAGES}
                phase={introPhase}
                target={target} />);


          })}
        </div>
      </div>
    </div>);

}