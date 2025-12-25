"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Menu, X, Brain, MessageCircle, Activity, ArrowRight, Quote, Instagram, Linkedin, ArrowUp, Zap, Eye, Crown, Star, Youtube } from 'lucide-react';
import Logo from '../components/logo';
import { useIsMobile } from '@/hooks/use-mobile';
import { Section } from '@/lib/types';
import { METHODOLOGY, TESTIMONIALS } from '@/lib/data';
import { getImageUrl } from '@/lib/placeholder-images';
import { decodeUserSymptom, type DecodeUserSymptomOutput } from '@/ai/flows/decode-user-symptom';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const HomePage = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef });
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const isMobile = useIsMobile();
  const [activeSection, setActiveSection] = useState<string>(Section.HERO);

  const [conflicto, setConflicto] = useState('');
  const [isDecoding, setIsDecoding] = useState(false);
  const [decoderResult, setDecoderResult] = useState<DecodeUserSymptomOutput | null>(null);
  
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      if(scrollRef.current) {
        setShowScrollTop(scrollRef.current.scrollTop > 300);
      }
    };
    
    const currentScrollRef = scrollRef.current;
    if (currentScrollRef) {
      currentScrollRef.addEventListener('scroll', handleScroll, { passive: true });
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
        }
      });
    };
    const observerOptions = { root: scrollRef.current, rootMargin: '-20% 0px -50% 0px', threshold: 0 };
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    Object.values(Section).forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
    });
    
    return () => {
      if (currentScrollRef) {
        currentScrollRef.removeEventListener('scroll', handleScroll);
      }
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element && scrollRef.current) {
      scrollRef.current.scrollTo({
        top: element.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  };

  const handleDecode = async () => {
    if (!conflicto.trim()) return;
    setIsDecoding(true);
    setDecoderResult(null);
    try {
      const result = await decodeUserSymptom({ conflicto });
      setDecoderResult(result);
    } catch(error) {
      console.error("Error decoding symptom:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo analizar el conflicto. Por favor, inténtalo de nuevo.",
      });
    } finally {
      setIsDecoding(false);
    }
  };

  const renderIcon = (name: string) => {
    switch(name) {
      case 'Eye': return <Eye className="w-8 h-8 md:w-10 md:h-10 text-primary" />;
      case 'Crown': return <Crown className="w-8 h-8 md:w-10 md:h-10 text-primary" />;
      case 'Power': return <Zap className="w-8 h-8 md:w-10 md:h-10 text-primary" />;
      default: return <Activity className="w-8 h-8 md:w-10 md:h-10 text-primary" />;
    }
  };

  const WHATSAPP_MESSAGE = encodeURIComponent("Hola Pepe, estoy listo para asumir mi responsabilidad y transformar mi realidad. Solicito disponibilidad para sesión.");

  return (
    <div className="bg-background text-foreground selection:bg-cyan-500/30 selection:text-cyan-900 grain">
      <Image
        src={getImageUrl("hero-background")}
        alt="Cinematic background"
        fill
        className="fixed inset-0 w-full h-full object-cover z-0 opacity-80"
        priority
      />
      <div className="fixed inset-0 bg-black/20 z-0"></div>

      <div ref={scrollRef} className="relative h-screen w-screen overflow-y-auto overflow-x-hidden !scroll-smooth">

        <nav className="fixed top-0 left-0 right-0 z-[100] h-24 md:h-28 flex items-center transition-all duration-500">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-xl border-b border-white/10">
            <motion.div
              className="absolute bottom-0 left-0 h-[2px] bg-primary text-glow"
              style={{ scaleX }}
            />
          </div>
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="flex items-center justify-between relative">
              <div className="flex-1 hidden md:flex items-center gap-10 text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                {[
                  { label: 'Espejo', id: Section.DECODIFICADOR },
                  { label: 'Metodología', id: Section.METODOLOGIA },
                ].map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button 
                      key={item.label} 
                      onClick={() => scrollToSection(item.id)}
                      className="relative py-3 group"
                    >
                      <span className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-primary' : 'group-hover:text-white'}`}>
                        {item.label}
                      </span>
                      <AnimatePresence>
                      {isActive && (
                        <motion.span 
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-0 w-full h-[2px] bg-primary"
                          initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}
                        ></motion.span>
                      )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>

              <div className="absolute left-1/2 -translate-x-1/2 logo-glow">
                  <div 
                      className="group cursor-pointer"
                      onClick={() => scrollRef.current?.scrollTo({top: 0, behavior: 'smooth'})}
                  >
                      <Logo className="h-28 md:h-40 transition-transform duration-500 group-hover:scale-105" />
                  </div>
              </div>

               <button 
                className="md:hidden text-muted-foreground z-50 p-2 rounded-full transition-all"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Menú"
              >
               {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
              
              <div className="flex-1 hidden md:flex items-center justify-end gap-10 text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                 {[
                  { label: 'Testimonios', id: Section.TESTIMONIOS },
                  { label: 'Sobre Mí', id: Section.SOBRE_MI },
                ].map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button 
                      key={item.label} 
                      onClick={() => scrollToSection(item.id)}
                      className="relative py-3 group"
                    >
                      <span className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-primary' : 'group-hover:text-white'}`}>
                        {item.label}
                      </span>
                       <AnimatePresence>
                      {isActive && (
                        <motion.span 
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-0 w-full h-[2px] bg-primary"
                          initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}
                        ></motion.span>
                      )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
              
            </div>
          </div>
        </nav>
        
        <div className="relative z-10">
          <header id={Section.HERO} className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
            <div className="relative z-20 flex flex-col items-center px-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                </div>
                <span className="text-cyan-400 font-mono text-xs uppercase tracking-[0.3em] font-bold">
                  Acompañamiento Emocional
                </span>
              </motion.div>

              <h1 className="flex flex-col text-white leading-none mb-8 select-none">
                <motion.span 
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  className="font-headline font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tighter uppercase"
                >
                  TRANSFORMAR
                </motion.span>
                
                <motion.span 
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                  className="font-headline font-medium italic text-4xl sm:text-5xl lg:text-6xl text-primary -mt-1 sm:-mt-2 text-glow"
                >
                  tu realidad.
                </motion.span>
              </h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="text-base md:text-lg font-light text-slate-300 max-w-3xl leading-relaxed mb-12"
              >
                Tu paz comienza cuando cambia tu forma de ver el mundo. Acompañamiento de Alto Nivel en Bioneuroemoción® para desactivar conflictos y recuperar tu paz.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center w-full sm:w-auto px-4 sm:px-0"
              >
                <motion.button 
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.open(`https://wa.me/523331155895?text=${WHATSAPP_MESSAGE}`, '_blank')}
                  className="w-full sm:w-auto bg-primary text-primary-foreground px-6 py-4 sm:px-8 sm:py-4 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase hover:bg-accent transition-all flex items-center justify-center gap-3 group cta-ultra-glow"
                >
                  SOLICITAR ACOMPAÑAMIENTO
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </motion.button>
                
                <motion.button 
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection(Section.DECODIFICADOR)}
                  className="w-full sm:w-auto group px-6 py-4 sm:px-8 sm:py-4 rounded-full glass-card text-white text-xs sm:text-sm font-bold tracking-wider uppercase hover:border-primary hover:text-white transition-all"
                >
                  ESPEJO EMOCIONAL
                </motion.button>
              </motion.div>
            </div>
          </header>

          <main className="relative z-20">
            <section id={Section.DECODIFICADOR} className="py-20 md:py-40 flex items-center justify-center overflow-hidden">
              <div className="max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-center mb-12 md:mb-20"
                >
                  <div className="inline-flex items-center gap-3 py-2 px-4 rounded-full border border-primary/30 glass-card mb-6">
                    <span className="w-3 h-3 bg-primary rounded-full animate-pulse-slow"></span>
                    <span className="text-cyan-400 text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase">Tecnología de Consciencia</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-headline font-extrabold mb-4 text-white tracking-tighter leading-tight uppercase">
                    Espejo <span className="font-headline font-medium italic text-primary lowercase">Emocional</span>
                  </h2>
                  <p className="text-slate-300 text-base md:text-lg font-light max-w-2xl mx-auto leading-relaxed">
                    Todo conflicto es un mensaje. Decodifícalo aquí.
                  </p>
                </motion.div>

                <div className="relative mx-auto max-w-4xl">
                  <div className="glass-card glass-card-edge p-6 md:p-12 rounded-3xl shadow-2xl bg-glow relative overflow-hidden">
                    <AnimatePresence mode="wait">
                      {!decoderResult ? (
                        <motion.div key="input" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-xl mx-auto text-center">
                          <textarea 
                            value={conflicto}
                            onChange={(e) => setConflicto(e.target.value)}
                            placeholder="Escribe un conflicto o emoción..."
                            className="w-full bg-transparent border-0 border-b-2 border-slate-300/20 p-4 text-base sm:text-lg md:text-xl text-center text-white placeholder-muted-foreground focus:outline-none focus:ring-0 focus:border-primary transition-all font-headline font-semibold uppercase tracking-wide caret-primary resize-none h-24"
                          />
                          <motion.button 
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={handleDecode}
                            disabled={isDecoding || !conflicto}
                            className={cn(`mt-8 w-full py-4 rounded-xl font-bold text-sm uppercase tracking-[0.2em] transition-all relative overflow-hidden shadow-lg`,
                              isDecoding || !conflicto ? 'bg-muted text-muted-foreground cursor-not-allowed' : 'bg-primary text-primary-foreground hover:bg-accent'
                            )}
                          >
                            {isDecoding ? 'ANALIZANDO...' : 'REVELAR MENSAJE'}
                          </motion.button>
                        </motion.div>
                      ) : (
                        <motion.div key="result" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                          <div className="mb-6 inline-flex items-center gap-3 p-3 rounded-xl glass-card border-cyan-500/30">
                             <Brain size={20} className="text-cyan-400" />
                             <div className="text-left border-l-2 border-cyan-500/20 pl-3">
                               <p className="text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em]">Diagnóstico IA</p>
                               <p className="text-white text-sm font-bold uppercase tracking-wider">{decoderResult.badge}</p>
                             </div>
                          </div>
                          <h4 className="text-2xl md:text-4xl text-white font-headline font-extrabold tracking-tight mb-4 leading-tight uppercase">{decoderResult.title}</h4>
                          <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed mb-8 max-w-3xl mx-auto">{decoderResult.core}</p>
                          <div className="glass-card p-6 md:p-8 rounded-2xl border-cyan-500/20 mb-8">
                             <p className="text-cyan-400 text-base md:text-xl font-headline italic leading-relaxed">"{decoderResult.hook}"</p>
                          </div>
                          <div className="flex flex-col sm:flex-row gap-4 justify-center">
                             <button onClick={() => window.open(decoderResult.whatsappUrl, '_blank')} className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-3 shadow-lg hover:scale-105 transition-transform hover:bg-accent">
                              <Zap className="w-5 h-5" /> INICIAR PROTOCOLO
                            </button>
                            <button onClick={() => { setDecoderResult(null); setConflicto(''); }} className="px-6 py-3 text-muted-foreground hover:text-white transition-colors uppercase text-xs font-bold tracking-widest">Nuevo Análisis</button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </section>

            <section id={Section.METODOLOGIA} className="py-20 md:py-32 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              <div className="text-center mb-12 md:mb-20">
                  <div className="inline-flex items-center gap-3">
                    <span className="h-[2px] w-8 bg-primary"></span>
                    <span className="text-primary font-mono text-xs uppercase tracking-[0.3em] font-bold">El Algoritmo del Cambio</span>
                    <span className="h-[2px] w-8 bg-primary"></span>
                  </div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline font-extrabold text-white tracking-tighter leading-tight uppercase mt-4">
                    Metodo<span className="text-primary">logía</span>
                  </h2>
                   <p className="max-w-2xl mx-auto mt-4 text-slate-300 font-light text-base md:text-lg leading-relaxed">
                    Un sistema de 3 fases diseñado para desmantelar el conflicto biológico y reconstruir la coherencia emocional desde la raíz.
                  </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {METHODOLOGY.map((step, index) => (
                  <motion.div 
                    key={step.id} 
                    initial={{ opacity: 0, y: 40 }} 
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }} 
                    viewport={{ once: true, amount: 0.5 }} 
                    className="relative glass-card p-6 md:p-8 rounded-3xl group transition-all duration-300 hover:border-primary/50"
                  >
                    <span className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 text-7xl md:text-8xl font-headline font-black text-white/5 group-hover:text-primary/10 transition-colors z-0 pointer-events-none">0{index + 1}</span>
                    <div className="relative z-10">
                      <div className="w-14 h-14 bg-background/50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                        <div className="text-primary transition-colors">{renderIcon(step.iconName)}</div>
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-xl md:text-2xl font-headline font-bold text-white group-hover:text-primary transition-colors uppercase leading-tight">{step.title}</h3>
                        <p className="text-sm md:text-base text-slate-300 font-light leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            <section id={Section.TESTIMONIOS} className="py-20 md:py-32 bg-transparent relative overflow-hidden">
              <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-12 md:mb-20">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <Star className="w-5 h-5 text-primary fill-current" />
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">CASOS DE ÉXITO VERIFICADOS</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline font-extrabold text-white tracking-tighter leading-none uppercase">
                    Historias <span className="font-headline italic font-light text-primary lowercase">Reales</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {TESTIMONIALS.map((t, idx) => (
                    <motion.div 
                      key={t.id}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: idx * 0.1, duration: 0.5 }}
                      className="group relative glass-card p-6 md:p-8 rounded-3xl flex flex-col justify-between cinematic-glow"
                    >
                      <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Quote size={28} className="text-primary md:w-[40px] md:h-[40px]" />
                      </div>
                      
                      <div className="relative z-10 space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="relative flex-shrink-0">
                            <Image src={t.image} alt={t.name} width={56} height={56} className="relative w-12 h-12 rounded-full object-cover border-2 border-primary/50 shadow-lg" />
                          </div>
                          <div>
                            <h4 className="font-bold text-white text-base tracking-tight uppercase leading-none">{t.name}</h4>
                            <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">{t.role}</p>
                          </div>
                        </div>
                        
                        <p className="text-slate-300 font-light italic leading-relaxed text-sm md:text-base">
                          "{t.quote}"
                        </p>
                      </div>

                      <div className="relative z-10 mt-6 pt-6 border-t-2 border-white/10 flex items-center justify-between">
                         <div className="flex items-center gap-3">
                           <div className="w-3 h-3 rounded-full bg-primary animate-pulse-slow"></div>
                           <span className="text-xs font-bold tracking-widest uppercase text-primary">{t.impact}</span>
                         </div>
                         <div className="flex gap-1">
                            {[1,2,3,4,5].map(s => <Star key={s} size={14} className="text-cyan-400 fill-current" />)}
                         </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            <motion.section 
              id={Section.SOBRE_MI} 
              className="py-20 md:py-32 bg-transparent relative overflow-hidden"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-10%" }}
            >
              <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                <div className="space-y-6 md:space-y-8">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline font-extrabold text-white leading-tight tracking-tighter uppercase">
                    <span className="text-2xl md:text-3xl">Acompañante en</span> <br/>
                    <span className="font-headline font-medium italic text-primary lowercase">Bioneuroemoción</span>
                  </h2>
                  <div className="space-y-6 text-base md:text-lg text-slate-300 font-light leading-relaxed max-w-2xl">
                    <p>
                      Soy <strong className="text-white font-semibold">Pepe Pérez</strong>. A lo largo de mi vida, he confirmado que detrás de cada estrés, conflicto o síntoma, hay una historia que espera ser escuchada y una verdad no comprendida.
                    </p>
                    <p>
                      Mi propósito es acompañar a las personas en ese proceso de toma de conciencia que transforma el dolor en comprensión, la confusion en claridad y la experiencia en crecimiento; devolviéndote el poder absoluto sobre tu vida.
                    </p>
                  </div>
                </div>
                <motion.div 
                  className="relative group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8 }}
                >
                   <div className="absolute -inset-2 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                   <div className="relative aspect-[3/4] glass-card rounded-3xl overflow-hidden shadow-2xl">
                     <Image 
                      src={getImageUrl("pepe-perez-portrait")} 
                      alt="Pepe Pérez Portrait"
                      fill
                      className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className="absolute inset-0 flex items-end p-6 md:p-8">
                      <div className="glass-card rounded-2xl p-4 md:p-6 w-full">
                         <Quote className="text-primary mb-4 w-6 h-6 md:w-8 md:h-8" />
                         <p className="font-headline italic text-base md:text-lg text-white leading-tight drop-shadow-lg">
                          "Todo lo que nos irrita de los demás nos puede llevar a un entendimiento de nosotros mismos."
                         </p>
                         <div className="flex items-center gap-3 mt-4">
                            <div className="w-10 h-[2px] bg-primary"></div>
                            <p className="text-sm font-bold tracking-widest uppercase text-primary">Carl G. Jung</p>
                         </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.section>

            <footer id={Section.CONTACTO} className="relative pt-20 pb-12 md:pt-32 md:pb-16 rounded-t-[2rem] md:rounded-t-[4rem] mt-20 md:mt-24 overflow-hidden glass-card border-t-0 border-l-0 border-r-0">
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-5"
                style={{ backgroundImage: `url("${getImageUrl("footer-background")}")` }}
                data-ai-hint="abstract pattern"
              />
              <div className="absolute inset-0 z-10 bg-black/30" />
              
              <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 md:gap-16 relative z-20">
                <div className="space-y-6 md:space-y-8">
                  <Logo className="h-14 md:h-16" />
                  <p className="text-slate-300 max-w-lg text-base md:text-lg font-light leading-relaxed">
                    Si cambias tu percepción, cambias tu realidad. Agenda tu sesión y comienza el cambio consciente hacia tu plenitud hoy mismo.
                  </p>
                  <div className="flex gap-4">
                     <a href="#" aria-label="Instagram" className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all text-muted-foreground hover:scale-110"><Instagram /></a>
                     <a href="#" aria-label="LinkedIn" className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center hover:bg-cyan-600 hover:text-primary-foreground transition-all text-muted-foreground hover:scale-110"><Linkedin /></a>
                     <a href="#" aria-label="YouTube" className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all text-muted-foreground hover:scale-110"><Youtube /></a>
                  </div>
                </div>

                <div className="relative glass-card glass-card-edge p-6 md:p-10 rounded-3xl">
                  <div className="relative z-10 space-y-6 md:space-y-8">
                    <div className="flex items-center gap-4 md:gap-6">
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-primary to-cyan-700 flex items-center justify-center shadow-lg flex-shrink-0">
                        <Zap className="w-7 h-7 md:w-8 md:h-8 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl md:text-2xl font-headline font-bold text-white tracking-tight uppercase leading-none">Canal Privado</h4>
                        <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest">ACOMPAÑAMIENTO DIRECTO</p>
                      </div>
                    </div>
                    <div className="space-y-4 text-lg text-white font-semibold">
                      <a href="mailto:asesoria@pepeperez.mx" className="block hover:text-primary transition-colors border-b border-white/10 pb-4 leading-none text-base md:text-lg">asesoria@pepeperez.mx</a>
                      <div className="block hover:text-primary transition-colors border-b border-white/10 pb-4 leading-none text-base md:text-lg">+52 333 115 5895</div>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.03 }} 
                      whileTap={{ scale: 0.97 }} 
                      onClick={() => window.open('https://wa.me/523331155895', '_blank')} 
                      className="mt-6 w-full rounded-2xl bg-primary text-primary-foreground font-bold py-4 md:py-5 uppercase tracking-widest text-sm shadow-lg shadow-primary/20 transition-all"
                    >
                      INICIAR PROTOCOLO
                    </motion.button>
                  </div>
                </div>
              </div>
              
              <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between text-xs text-muted-foreground uppercase tracking-widest font-semibold gap-6 relative z-20">
                <p className="text-center md:text-left">© 2025 PEPE PÉREZ. TODOS LOS DERECHOS RESERVADOS.</p>
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center">
                  <p className="hover:text-white transition-colors cursor-pointer">BIONEUROEMOCIÓN® CERTIFIED</p>
                  <p className="hover:text-white transition-colors cursor-pointer">POLÍTICA DE PRIVACidad</p>
                </div>
              </div>
            </footer>
          </main>
        </div>
        
        <motion.a 
          href={`https://wa.me/523331155895?text=${WHATSAPP_MESSAGE}`}
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[70] bg-[#25D366] text-white p-4 rounded-full shadow-[0_15px_40px_rgba(37,211,102,0.4)] flex items-center justify-center group"
        >
          <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-50"></div>
          <MessageCircle className="w-6 h-6 fill-current relative z-10" />
        </motion.a>

        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              whileHover={{ scale: 1.1, y: -2 }}
              onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Volver arriba"
              className="fixed bottom-6 left-6 md:bottom-10 md:left-10 z-[70] glass-card text-white p-3 rounded-full shadow-lg hover:bg-primary hover:text-primary-foreground transition-all"
            >
              <ArrowUp className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[120] bg-background/95 backdrop-blur-lg flex flex-col p-6"
            >
              <div className="flex justify-between items-center mb-16">
                 <Logo className="h-16" />
                 <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-muted-foreground hover:text-white"><X size={32} /></button>
              </div>
              <div className="flex flex-col gap-6 text-center">
                {[
                  { label: 'Espejo Emocional', id: Section.DECODIFICADOR },
                  { label: 'Metodología', id: Section.METODOLOGIA },
                  { label: 'Testimonios', id: Section.TESTIMONIOS },
                  { label: 'Sobre Mí', id: Section.SOBRE_MI },
                  { label: 'Contacto', id: Section.CONTACTO },
                ].map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                    onClick={() => scrollToSection(item.id)}
                    className="text-3xl font-headline font-bold text-white hover:text-primary tracking-tighter uppercase"
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
              <div className="mt-auto pt-16">
                 <button 
                    onClick={() => window.open('https://wa.me/523331155895', '_blank')}
                    className="w-full bg-primary text-primary-foreground py-5 rounded-xl font-bold uppercase tracking-wider text-base shadow-lg"
                 >
                   SOLICITAR SESIÓN
                 </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HomePage;
