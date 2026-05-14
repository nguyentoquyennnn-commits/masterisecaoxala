import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import data from './data/contentData.json';

gsap.registerPlugin(ScrollTrigger);

const ImageBox = ({ src, alt, className = "" }: { src: string, alt: string, className?: string }) => {
  return (
    <div className={`bg-brand-surface relative overflow-hidden group border border-brand-gold/20 rounded-[16px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-brand-gold ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          const parent = e.currentTarget.parentElement;
          if (parent) {
            parent.classList.add('flex', 'items-center', 'justify-center', 'p-8');
            const span = parent.querySelector('span');
            if (span) span.style.display = 'block';
          }
        }}
      />
      <span className="hidden text-brand-gold/50 font-montserrat font-bold text-lg text-center">{alt}</span>
      <div className="absolute inset-0 border border-brand-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" style={{ boxShadow: 'inset 0 0 20px rgba(212, 175, 55, 0.2)' }}></div>
    </div>
  );
};

const SlideHeader = ({ slide }: { slide: any }) => (
  <div className="z-10 mb-8 max-w-2xl">
    <div className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase border border-current mb-3 text-brand-cyan drop-shadow-[0_0_10px_rgba(0,242,255,0.4)]">{slide.primaryTitle}</div>
    <h3 className="text-3xl md:text-5xl font-montserrat font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-gold mb-6">{slide.secondaryTitle}</h3>
    <p className="text-gray-300 font-be-vietnam text-base md:text-lg leading-relaxed mb-8">{slide.bodyContent}</p>
    <div className="space-y-4">
      {slide.keyHighlights.map((highlight: string, idx: number) => (
        <div key={idx} className="flex items-start">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2.5 mr-4 shadow-[0_0_8px_rgba(212,175,55,0.8)]"></div>
          <p className="text-gray-100 font-be-vietnam font-medium text-md">{highlight}</p>
        </div>
      ))}
    </div>
  </div>
);

const HeroLayout = ({ slide, index }: { slide: any, index: number }) => {
  return (
    <section className="slide-section relative w-full h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageBox src={slide.images[0].src} alt={slide.images[0].filename} className="w-full h-full rounded-none border-none opacity-40 group-hover:opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/60 via-brand-bg/40 to-brand-bg"></div>
      </div>
      <div className="z-10 max-w-4xl flex flex-col items-center mt-20 slide-content">
        <div className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase border border-current mb-3 text-brand-cyan drop-shadow-[0_0_10px_rgba(0,242,255,0.4)]">{slide.primaryTitle}</div>
        <h2 className="text-4xl md:text-7xl font-montserrat font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-gold mb-8 leading-tight drop-shadow-2xl">{slide.secondaryTitle}</h2>
        <p className="text-gray-300 font-be-vietnam text-lg md:text-xl leading-relaxed max-w-3xl mb-12">{slide.bodyContent}</p>
        
        {index === 0 && (
          <div className="animate-bounce absolute bottom-10 flex flex-col items-center text-brand-cyan">
             <span className="font-montserrat text-xs tracking-widest uppercase mb-2">Khám phá</span>
             <ChevronDown size={24} />
          </div>
        )}
        
        {slide.images.length > 1 && slide.images[1].position === "BottomRight" && (
           <div className="absolute bottom-10 right-10 w-48 h-48 bg-white p-2 rounded-xl">
              <img src={slide.images[1].src} alt="QR" className="w-full h-full object-cover" />
           </div>
        )}
      </div>
    </section>
  );
};

const SplitDashboard = ({ slide, align }: { slide: any, align: 'left' | 'right' }) => {
  const images = slide.images;
  const isLeftImage = align === 'left';
  
  return (
    <section className="slide-section relative w-full min-h-screen py-24 flex items-center px-6 md:px-16 xl:px-24">
      <div className={`w-full max-w-7xl mx-auto flex flex-col ${isLeftImage ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center slide-content`}>
        <div className="w-full lg:w-3/5 h-[50vh] lg:h-[70vh] relative">
          <ImageBox src={images[0].src} alt={images[0].filename} className="w-full h-full" />
          
          {images.length > 1 && images[1].position !== 'Icon' && (
            <div className="absolute -bottom-8 -right-8 w-1/3 h-1/3 z-20">
              <ImageBox src={images[1].src} alt={images[1].filename} className="w-full h-full border-4 border-brand-bg rounded-lg" />
            </div>
          )}
        </div>
        <div className="w-full lg:w-2/5 flex flex-col justify-center relative">
          {images.find((i:any) => i.position === 'Icon') && (
            <div className="absolute -top-16 left-0 w-12 h-12 opacity-80">
               <img src={images.find((i:any) => i.position === 'Icon').src} alt="Icon" />
            </div>
          )}
          <SlideHeader slide={slide} />
        </div>
      </div>
    </section>
  );
};

const AdaptiveShowcase = ({ slide }: { slide: any }) => {
  return (
    <section className="slide-section relative w-full min-h-screen py-24 flex flex-col justify-center px-6 md:px-16 xl:px-24">
       <div className="w-full max-w-7xl mx-auto flex flex-col gap-12 slide-content">
          <SlideHeader slide={slide} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[50vh] md:h-[60vh]">
             <ImageBox src={slide.images[0].src} alt={slide.images[0].filename} className="w-full h-full" />
             <ImageBox src={slide.images[1].src} alt={slide.images[1].filename} className="w-full h-full" />
          </div>
       </div>
    </section>
  );
}

const BentoGrid = ({ slide }: { slide: any }) => {
  return (
    <section className="slide-section relative w-full min-h-screen py-24 flex items-center px-6 md:px-16 xl:px-24">
       <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 slide-content">
          <div className="lg:col-span-5 flex flex-col justify-center pr-0 lg:pr-8">
             <SlideHeader slide={slide} />
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-2 gap-6 h-[60vh] lg:h-[70vh]">
            <ImageBox src={slide.images[0].src} alt={slide.images[0].filename} className="col-span-2 row-span-2" />
            <ImageBox src={slide.images[1].src} alt={slide.images[1].filename} className="col-span-1 row-span-1" />
            <ImageBox src={slide.images[2].src} alt={slide.images[2].filename} className="col-span-1 row-span-1" />
          </div>
       </div>
    </section>
  )
}


export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.slide-section');
      
      sections.forEach((section: any, i) => {
         ScrollTrigger.create({
           trigger: section,
           start: "top center",
           end: "bottom center",
           onToggle: self => {
             if (self.isActive) setActiveSlide(i);
           }
         });
         
         const content = section.querySelector('.slide-content');
         if (content) {
             gsap.fromTo(content, 
               { y: 50, opacity: 0 },
               {
                 y: 0,
                 opacity: 1,
                 duration: 1,
                 ease: "power3.out",
                 scrollTrigger: {
                   trigger: section,
                   start: "top 80%",
                 }
               }
             );
         }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative bg-brand-bg text-white selection:bg-brand-gold/30">
      
      <header className="fixed top-0 w-full z-50 bg-[#0A0B10]/70 backdrop-blur-[15px] border-b border-[#D4AF37]/20 h-[80px] px-6 md:px-10 flex justify-between items-center transition-all duration-300">
        <div className="text-[20px] font-montserrat font-extrabold tracking-[2px] text-white uppercase"><span className="text-brand-gold">MASTERISE</span> <span className="font-normal opacity-80">HOMES</span></div>
        <div className="text-[12px] font-montserrat tracking-[2px] text-white opacity-60 hidden md:block uppercase">2026 EXCLUSIVE PORTFOLIO — 0{activeSlide + 1} / 0{data.slides.length}</div>
      </header>

      <div className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2.5 py-4">
        {data.slides.map((_, i) => (
          <div 
            key={i} 
            className={`w-1 transition-all duration-500 rounded-[2px] cursor-pointer ${activeSlide === i ? 'h-10 bg-brand-cyan shadow-[0_0_10px_#00F2FF]' : 'h-10 bg-white/10 hover:bg-white/20'}`}
            onClick={() => {
              const sections = document.querySelectorAll('.slide-section');
              sections[i]?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        ))}
      </div>

      <main>
        {data.slides.map((slide, i) => {
          if (slide.layout === 'Hero') return <HeroLayout key={slide.id} slide={slide} index={i} />;
          if (slide.layout === 'SplitDashboard') return <SplitDashboard key={slide.id} slide={slide} align="left" />;
          if (slide.layout === 'SplitDashboardInverted') return <SplitDashboard key={slide.id} slide={slide} align="right" />;
          if (slide.layout === 'AdaptiveShowcase') return <AdaptiveShowcase key={slide.id} slide={slide} />;
          if (slide.layout === 'BentoGrid') return <BentoGrid key={slide.id} slide={slide} />;
          return null;
        })}
      </main>
      
      <footer className="h-[60px] px-[40px] flex items-center justify-between border-t border-white/5 bg-[#0A0B10] text-[11px] opacity-50 uppercase tracking-[1px] relative z-20">
        <div>© 2026 Masterise Homes. All rights reserved.</div>
        <div>233-235 Nguyen Trai, Thanh Xuan, Hanoi</div>
      </footer>

      <div className="fixed inset-0 pointer-events-none z-[-1]">
         <div className="absolute top-[20%] -left-[100px] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,242,255,0.05)_0%,transparent_70%)] rounded-full"></div>
         <div className="absolute bottom-[20%] -right-[100px] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(212,175,55,0.05)_0%,transparent_70%)] rounded-full"></div>
      </div>
    </div>
  );
}

