'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  useInView,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  Droplets,
  Home as HomeIcon,
  Building2,
  Filter,
  TestTube2,
  ShoppingCart,
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Award,
  Users,
  CheckCircle2,
  Star,
  Menu,
  X,
  ArrowRight,
  Waves,
  Heart,
  Wrench,
  Leaf,
  Zap,
  Quote,
  ChevronDown,
  ChevronUp,
  Facebook,
  Instagram,
  Youtube,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

/* ──────────── data ──────────── */

const services = [
  {
    icon: HomeIcon,
    title: 'Home Water Filtration',
    desc: 'Whole-house filtration systems that deliver clean, safe water from every tap in your home. Protect your family from contaminants.',
    image: '/images/home-filtration.png',
    features: ['Whole-house systems', 'Under-sink filters', 'Custom solutions'],
  },
  {
    icon: Building2,
    title: 'Commercial Systems',
    desc: 'Industrial-grade water purification for restaurants, offices, and commercial properties. Meet health codes and protect your business.',
    image: '/images/commercial-systems.png',
    features: ['Restaurant systems', 'Office buildings', 'Custom commercial'],
  },
  {
    icon: Waves,
    title: 'Water Softeners',
    desc: 'Eliminate hard water problems. Protect your pipes, appliances, and skin with professionally installed water softening systems.',
    image: '/images/water-softener.png',
    features: ['Salt-based systems', 'Salt-free options', 'Whole-home softening'],
  },
  {
    icon: Filter,
    title: 'Reverse Osmosis',
    desc: 'The gold standard in water purification. Remove up to 99.9% of contaminants for bottle-quality water right from your tap.',
    image: '/images/reverse-osmosis.png',
    features: ['99.9% contaminant removal', 'Multi-stage filtration', 'Under-sink installation'],
  },
  {
    icon: TestTube2,
    title: 'Water Quality Consulting',
    desc: "Not sure what's in your water? Our experts test and analyze your water supply and recommend the perfect solution.",
    image: '/images/consulting.png',
    features: ['Free water testing', 'Custom recommendations', 'Ongoing support'],
  },
  {
    icon: ShoppingCart,
    title: 'Equipment Sales',
    desc: 'Quality water filtration equipment and replacement filters from trusted brands. Sales, service, and maintenance.',
    image: '/images/equipment-sales.png',
    features: ['Top brand equipment', 'Replacement filters', 'Expert guidance'],
  },
];

const testimonials = [
  {
    name: 'Sarah M.',
    location: 'Costa Mesa, CA',
    rating: 5,
    text: "Anthony's installed a whole-home filtration system and the difference is incredible. Our water tastes amazing and our skin feels so much better. Highly recommend!",
    service: 'Home Water Filtration',
  },
  {
    name: 'David R.',
    location: 'Newport Beach, CA',
    rating: 5,
    text: "Professional, knowledgeable, and honest. They didn't try to upsell us — just recommended exactly what we needed. Our RO system is fantastic.",
    service: 'Reverse Osmosis',
  },
  {
    name: 'Maria L.',
    location: 'Huntington Beach, CA',
    rating: 5,
    text: "We run a restaurant and water quality is critical. Anthony's commercial system has been flawless. Great service and support whenever we need it.",
    service: 'Commercial Systems',
  },
  {
    name: 'Tom W.',
    location: 'Irvine, CA',
    rating: 5,
    text: "After years of buying bottled water, we finally got an RO system from Anthony's. The water quality is outstanding and we're saving money every month.",
    service: 'Reverse Osmosis',
  },
  {
    name: 'Jennifer K.',
    location: 'Fountain Valley, CA',
    rating: 5,
    text: "From the free water test to the final installation, every step was professional. They truly care about their customers. Our water softener works perfectly.",
    service: 'Water Softeners',
  },
];

const serviceAreas = [
  'Costa Mesa',
  'Newport Beach',
  'Huntington Beach',
  'Irvine',
  'Santa Ana',
  'Fountain Valley',
  'Tustin',
  'Orange',
  'Anaheim',
  'Seal Beach',
];

const faqs = [
  {
    q: 'How do I know if I need a water filtration system?',
    a: "If you notice bad taste, odor, cloudiness, or hard water spots, you likely need filtration. We offer free water quality testing to determine exactly what's in your water and recommend the best solution.",
  },
  {
    q: "What's the difference between water softening and water filtration?",
    a: 'Water softeners specifically remove calcium and magnesium (hard water minerals). Filtration systems remove contaminants like chlorine, lead, bacteria, and other impurities. Many homes benefit from both systems working together.',
  },
  {
    q: 'How often do filters need to be replaced?',
    a: 'It depends on the system and your water usage. Typically, sediment filters need replacement every 6-12 months, carbon filters every 6-12 months, and RO membranes every 2-3 years. We offer maintenance plans to keep your system running optimally.',
  },
  {
    q: 'Do you offer free consultations?',
    a: 'Yes! We offer free water quality testing and consultations for both residential and commercial properties. Our experts will assess your needs and provide an honest, no-pressure recommendation.',
  },
  {
    q: 'How long does installation take?',
    a: 'Most residential installations are completed in 2-4 hours. Commercial installations vary based on system complexity. We always ensure minimal disruption to your home or business.',
  },
  {
    q: 'Are your systems warrantied?',
    a: 'Absolutely. All our systems come with manufacturer warranties, and we stand behind our work with a satisfaction guarantee. We also offer ongoing maintenance and support.',
  },
];

/* ──────────── reusable animation wrappers ──────────── */

function FadeInWhenVisible({
  children,
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const dirMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 },
  };
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...dirMap[direction] }}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function CountUpNumber({
  target,
  suffix = '',
  decimals = 0,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2200;
    let startTime: number | null = null;
    let raf: number;
    const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutExpo(progress);
      setDisplay(easedProgress * target);
      if (progress < 1) {
        raf = requestAnimationFrame(animate);
      }
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

/* ──────────── typewriter hook ──────────── */

function useTypewriter(text: string, speed = 40, startDelay = 0) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const delayTimer = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(delayTimer);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed, started]);

  return displayed;
}

/* ──────────── scroll progress bar ──────────── */

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="scroll-progress" style={{ width: `${progress}%` }} />
  );
}

/* ──────────── back to top ──────────── */

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const h = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-teal text-white shadow-lg shadow-teal/30 flex items-center justify-center hover:bg-teal-light transition-colors"
          aria-label="Back to top"
        >
          <ChevronUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ──────────── header ──────────── */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'About', href: '#why-us' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-ocean/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-aqua to-teal flex items-center justify-center group-hover:shadow-lg group-hover:shadow-aqua/30 transition-shadow duration-300">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-[family-name:var(--font-montserrat)] font-bold text-lg leading-tight transition-colors ${
                  scrolled ? 'text-ocean' : 'text-white'
                }`}
              >
                Anthony&apos;s
              </span>
              <span
                className={`font-[family-name:var(--font-montserrat)] text-xs leading-tight transition-colors ${
                  scrolled ? 'text-cool-grey' : 'text-white/70'
                }`}
              >
                Pure Water Systems
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`animated-underline px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-slate hover:text-ocean'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:9496503212"
              className={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                scrolled ? 'text-ocean' : 'text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              (949) 650-3212
            </a>
            <a href="#quote">
              <Button className="bg-teal hover:bg-teal-light text-white font-semibold rounded-full px-6 shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/30 transition-all">
                Get Free Quote
              </Button>
            </a>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className={scrolled ? 'text-ocean' : 'text-white'} />
            ) : (
              <Menu className={scrolled ? 'text-ocean' : 'text-white'} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-ocean text-white overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <hr className="border-white/20 my-2" />
              <a
                href="tel:9496503212"
                className="flex items-center gap-2 px-4 py-3 text-sm font-semibold"
              >
                <Phone className="w-4 h-4" />
                (949) 650-3212
              </a>
              <a href="#quote" onClick={() => setMobileOpen(false)}>
                <Button className="w-full bg-teal hover:bg-teal-light text-white font-semibold rounded-full mt-1">
                  Get Free Quote
                </Button>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ──────────── hero ──────────── */

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const subtitle = useTypewriter(
    'Expert installation of home & commercial water filtration, reverse osmosis systems & water softeners. Pure water, pure peace of mind.',
    25,
    800
  );

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax background image */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src="/images/hero-water.png"
          alt="Crystal clear water flowing"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ocean/90 via-ocean/75 to-ocean-light/60" />
      </motion.div>

      {/* Floating water particles (CSS bubbles) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/10 border border-white/20"
            style={{
              width: `${8 + i * 6}px`,
              height: `${8 + i * 6}px`,
              left: `${10 + i * 12}%`,
              bottom: `${5 + (i % 3) * 15}%`,
              animation: `float ${4 + i * 0.8}s ease-in-out infinite ${i * 0.5}s`,
            }}
          />
        ))}
        {[...Array(5)].map((_, i) => (
          <div
            key={`sm-${i}`}
            className="absolute rounded-full bg-aqua-light/15"
            style={{
              width: `${4 + i * 2}px`,
              height: `${4 + i * 2}px`,
              left: `${20 + i * 18}%`,
              bottom: `${10 + (i % 2) * 20}%`,
              animation: `floatSlow ${6 + i}s ease-in-out infinite ${i * 0.7}s`,
            }}
          />
        ))}
      </div>

      {/* Animated wave SVG at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-[2]">
        <svg
          viewBox="0 0 1440 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80L60 74C120 68 240 56 360 62C480 68 600 92 720 98C840 104 960 92 1080 80C1200 68 1320 56 1380 50L1440 44V180H0V80Z"
            fill="#F7FBFD"
            className="animate-wave-1"
          />
          <path
            d="M0 100L60 94C120 88 240 76 360 80C480 84 600 104 720 110C840 116 960 108 1080 98C1200 88 1320 76 1380 70L1440 64V180H0V100Z"
            fill="#F7FBFD"
            opacity="0.6"
            className="animate-wave-2"
          />
        </svg>
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20"
        style={{ y: contentY }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Badge className="mb-6 bg-aqua/20 text-aqua-light border-aqua/30 px-4 py-1.5 text-sm relative overflow-hidden">
            <span className="shimmer absolute inset-0" />
            <Droplets className="w-3.5 h-3.5 mr-1.5 relative z-10" />
            <span className="relative z-10">
              Orange County&apos;s Trusted Water Experts
            </span>
          </Badge>
        </motion.div>

        <motion.h1
          className="font-[family-name:var(--font-montserrat)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          Cleaner Water for{' '}
          <span className="text-gradient-water">Costa Mesa Families</span>
        </motion.h1>

        <motion.div
          className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed min-h-[3.5rem]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        >
          {subtitle}
          <span className="animate-blink text-aqua-light">|</span>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
        >
          <a href="#quote">
            <Button
              size="lg"
              className="glass-card text-white font-bold rounded-full px-8 py-6 text-lg shadow-2xl shadow-teal/30 hover:shadow-teal/50 hover:scale-105 transition-all duration-300"
            >
              Get Free Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
          <a href="tel:9496503212">
            <Button
              size="lg"
              variant="outline"
              className="glass-card text-white border-white/30 hover:bg-white/15 rounded-full px-8 py-6 text-lg backdrop-blur-sm transition-all duration-300"
            >
              <Phone className="w-5 h-5 mr-2" />
              (949) 650-3212
            </Button>
          </a>
        </motion.div>

        {/* Trust badges staggered fade in */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-12">
          {[
            { icon: Shield, text: 'Licensed & Insured' },
            { icon: CheckCircle2, text: '99.9% Pure Water' },
            { icon: Award, text: 'BBB Accredited' },
            { icon: Heart, text: 'Family Owned' },
          ].map((item, i) => (
            <motion.div
              key={item.text}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 + i * 0.15 }}
              className="flex items-center gap-1.5 text-white/75 text-sm"
            >
              <item.icon className="w-4 h-4 text-aqua-light" />
              {item.text}
            </motion.div>
          ))}
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-16"
        >
          <a
            href="#trust-bar"
            className="inline-flex flex-col items-center text-white/50 hover:text-white/80 transition-colors"
          >
            <span className="text-xs mb-2">Scroll Down</span>
            <ChevronDown className="w-5 h-5 animate-bounce-soft" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ──────────── trust bar ──────────── */

function TrustBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });

  const badges = [
    { icon: Shield, text: 'BBB Accredited Business' },
    { icon: CheckCircle2, text: 'Licensed & Insured' },
    { icon: Award, text: "Orange County's Trusted Choice" },
    { icon: Heart, text: 'Family-Owned & Operated' },
    { icon: TestTube2, text: 'Free Water Testing' },
  ];

  return (
    <section
      id="trust-bar"
      ref={ref}
      className="bg-white/80 backdrop-blur-md py-7 border-b border-mist relative z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-cool-grey">
          {badges.map((item, i) => (
            <motion.span
              key={item.text}
              initial={{
                opacity: 0,
                x: i % 2 === 0 ? -30 : 30,
              }}
              animate={
                isInView
                  ? { opacity: 1, x: 0 }
                  : {}
              }
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className="flex items-center gap-1.5 group"
            >
              <item.icon className="w-4 h-4 text-teal group-hover:scale-110 transition-transform duration-300" />
              {item.text}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── services ──────────── */

function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-glacier">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-aqua/10 text-aqua border-aqua/20">
              Our Services
            </Badge>
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean mb-4">
              Complete Water Filtration Solutions
            </h2>
            <p className="text-cool-grey max-w-2xl mx-auto text-lg">
              From residential to commercial, we provide expert water filtration
              and purification services tailored to your specific needs.
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <FadeInWhenVisible key={s.title} delay={i * 0.15}>
              <div className="perspective-1000 h-full">
                <Card className="group overflow-hidden border-0 shadow-md service-card-hover bg-white h-full preserve-3d">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {/* Water-fill overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-aqua/70 via-aqua/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean/50 to-transparent" />
                    {/* Glassmorphism icon overlay */}
                    <div className="absolute bottom-3 left-3">
                      <div className="w-10 h-10 rounded-lg glass-card flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <s.icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-ocean mb-2 group-hover:text-aqua transition-colors duration-300">
                      {s.title}
                    </h3>
                    <p className="text-cool-grey text-sm leading-relaxed mb-4">
                      {s.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {s.features.map((f) => (
                        <span
                          key={f}
                          className="text-xs bg-mist text-ocean px-2 py-1 rounded-full"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                    <a href="#quote">
                      <Button
                        variant="ghost"
                        className="text-teal hover:text-teal-light p-0 h-auto font-semibold text-sm group/btn"
                      >
                        Learn More{' '}
                        <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── how it works ──────────── */

function HowItWorks() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const steps = [
    {
      num: '01',
      title: 'Free Water Test',
      desc: 'We test your water supply to identify contaminants, minerals, and quality issues specific to your area.',
      icon: TestTube2,
    },
    {
      num: '02',
      title: 'Custom Recommendation',
      desc: 'Based on your test results and needs, we recommend the perfect system — no upselling, just honest advice.',
      icon: Wrench,
    },
    {
      num: '03',
      title: 'Professional Installation',
      desc: 'Our certified technicians install your system with precision, ensuring optimal performance and minimal disruption.',
      icon: Zap,
    },
    {
      num: '04',
      title: 'Pure Water, Ongoing Support',
      desc: 'Enjoy cleaner, safer water every day. We provide ongoing maintenance, filter replacements, and support.',
      icon: Heart,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-teal/10 text-teal border-teal/20">
              How It Works
            </Badge>
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean mb-4">
              Your Path to Pure Water
            </h2>
            <p className="text-cool-grey max-w-2xl mx-auto text-lg">
              From testing to installation, we make getting clean water simple
              and stress-free.
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <FadeInWhenVisible key={step.num} delay={i * 0.15}>
              <div className="relative text-center group">
                {/* Progressive connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 overflow-hidden">
                    <div className="h-full bg-mist" />
                    <motion.div
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-aqua to-teal"
                      initial={{ width: '0%' }}
                      animate={isInView ? { width: '100%' } : {}}
                      transition={{
                        duration: 0.8,
                        delay: 0.5 + i * 0.3,
                        ease: 'easeOut',
                      }}
                    />
                  </div>
                )}
                {/* Step icon with breathing glow */}
                <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-br from-aqua/10 to-teal/10 flex items-center justify-center mx-auto mb-5 animate-pulse-glow group-hover:from-aqua/20 group-hover:to-teal/20 transition-colors duration-300">
                  <step.icon className="w-8 h-8 text-aqua group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />
                </div>
                <span className="text-sm font-bold text-teal mb-2 block">
                  Step {step.num}
                </span>
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-ocean mb-2">
                  {step.title}
                </h3>
                <p className="text-cool-grey text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>

        {/* RO Explainer - Animated flow pipeline */}
        <FadeInWhenVisible delay={0.3}>
          <div className="mt-20 bg-gradient-to-r from-ocean to-ocean-light rounded-2xl p-8 sm:p-12 text-white relative overflow-hidden">
            {/* Animated water pattern overlay */}
            <div className="absolute inset-0 opacity-5 animate-caustics">
              <svg className="w-full h-full" viewBox="0 0 400 400">
                <circle cx="50" cy="50" r="40" fill="white" />
                <circle cx="200" cy="100" r="60" fill="white" />
                <circle cx="350" cy="50" r="30" fill="white" />
                <circle cx="100" cy="250" r="50" fill="white" />
                <circle cx="300" cy="300" r="70" fill="white" />
              </svg>
            </div>

            <div className="relative z-10 text-center mb-10">
              <h3 className="font-[family-name:var(--font-montserrat)] text-2xl sm:text-3xl font-bold mb-3">
                How Reverse Osmosis Works
              </h3>
              <p className="text-white/70 max-w-xl mx-auto">
                Our multi-stage RO system removes up to 99.9% of contaminants,
                delivering bottle-quality water from your tap.
              </p>
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-2">
              {[
                {
                  label: 'Tap Water',
                  sub: 'Unfiltered',
                  color: 'bg-amber/80',
                },
                {
                  label: 'Pre-Filter',
                  sub: 'Sediment removed',
                  color: 'bg-aqua/80',
                },
                {
                  label: 'RO Membrane',
                  sub: 'Dissolved solids blocked',
                  color: 'bg-aqua',
                },
                {
                  label: 'Post-Filter',
                  sub: 'Polishing stage',
                  color: 'bg-teal/80',
                },
                {
                  label: 'Pure Water',
                  sub: 'Crystal clean',
                  color: 'bg-teal',
                },
              ].map((stage, i) => (
                <div
                  key={stage.label}
                  className="flex items-center gap-2 sm:gap-3"
                >
                  <div className="text-center min-w-[100px]">
                    <motion.div
                      className={`${stage.color} rounded-xl px-4 py-3 mb-1 relative overflow-hidden`}
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      {/* Pulsing dot inside */}
                      <motion.div
                        className="absolute top-1 right-1 w-2 h-2 rounded-full bg-white/60"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.3,
                        }}
                      />
                      <span className="text-sm font-bold">{stage.label}</span>
                    </motion.div>
                    <span className="text-xs text-white/60">{stage.sub}</span>
                  </div>
                  {i < 4 && (
                    <div className="hidden sm:flex items-center">
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          delay: i * 0.3,
                        }}
                      >
                        <ArrowRight className="w-5 h-5 text-white/40 flex-shrink-0" />
                      </motion.div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}

/* ──────────── stats ──────────── */

function Stats() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const stats = [
    {
      value: 99.9,
      suffix: '%',
      decimals: 1,
      label: 'Contaminants Removed',
      icon: Shield,
      delay: 0,
    },
    {
      value: 500,
      suffix: '+',
      label: 'Homes Served in OC',
      icon: HomeIcon,
      delay: 0.2,
    },
    {
      value: 30,
      suffix: '+',
      label: 'Years Combined Expertise',
      icon: Award,
      delay: 0.4,
    },
    {
      value: 100,
      suffix: '%',
      label: 'Satisfaction Guarantee',
      icon: Heart,
      delay: 0.6,
    },
  ];

  return (
    <section ref={ref} className="py-20 sm:py-24 bg-ocean relative overflow-hidden">
      {/* Parallax water caustics pattern */}
      <motion.div className="absolute inset-0 opacity-5" style={{ y: bgY }}>
        <svg className="w-full h-full" viewBox="0 0 800 400">
          <circle cx="50" cy="50" r="40" fill="white" />
          <circle cx="200" cy="100" r="60" fill="white" />
          <circle cx="350" cy="50" r="30" fill="white" />
          <circle cx="500" cy="150" r="50" fill="white" />
          <circle cx="650" cy="80" r="45" fill="white" />
          <circle cx="100" cy="250" r="50" fill="white" />
          <circle cx="300" cy="300" r="70" fill="white" />
          <circle cx="550" cy="280" r="35" fill="white" />
          <circle cx="700" cy="320" r="55" fill="white" />
          <circle cx="750" cy="50" r="40" fill="white" />
          <circle cx="450" cy="350" r="45" fill="white" />
        </svg>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <FadeInWhenVisible key={s.label} delay={s.delay}>
              <div className="glass-card rounded-2xl p-6 text-center">
                <div
                  className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4"
                  style={{ animation: `float ${4 + s.delay * 5}s ease-in-out infinite ${s.delay}s` }}
                >
                  <s.icon className="w-7 h-7 text-aqua-light" />
                </div>
                <div className="font-[family-name:var(--font-montserrat)] text-4xl sm:text-5xl font-extrabold text-white mb-2">
                  <CountUpNumber
                    target={s.value}
                    suffix={s.suffix}
                    decimals={s.decimals || 0}
                  />
                </div>
                <p className="text-white/70 text-sm">{s.label}</p>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── why choose us ──────────── */

function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: 'Licensed & Certified',
      desc: 'Fully licensed, insured, and certified water treatment professionals. Your home and business are in expert hands.',
    },
    {
      icon: Users,
      title: 'Local & Family-Owned',
      desc: "We're your neighbors. As a family-owned business, we treat every customer like family and stand behind our work.",
    },
    {
      icon: TestTube2,
      title: 'Free Water Testing',
      desc: 'No guesswork. We test your water for free and provide honest, data-driven recommendations with no pressure.',
    },
    {
      icon: Wrench,
      title: 'Expert Installation',
      desc: 'Professional installation by certified technicians. We ensure your system is set up for optimal performance.',
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly Solutions',
      desc: 'Reduce plastic bottle waste and save money. Our systems provide sustainable, long-term water purification.',
    },
    {
      icon: Heart,
      title: 'Ongoing Support',
      desc: "We don't disappear after installation. Count on us for maintenance, filter replacements, and any questions.",
    },
  ];

  return (
    <section id="why-us" className="py-20 sm:py-28 bg-glacier">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-teal/10 text-teal border-teal/20">
              Why Choose Us
            </Badge>
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean mb-4">
              Why Anthony&apos;s?
            </h2>
            <p className="text-cool-grey max-w-2xl mx-auto text-lg">
              We don&apos;t just sell systems — we solve water problems.
              Here&apos;s why hundreds of Orange County families trust us.
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <FadeInWhenVisible
              key={r.title}
              delay={i * 0.1}
              direction={i % 2 === 0 ? 'left' : 'right'}
            >
              <div className="glass-card-light rounded-2xl p-6 group hover:shadow-xl hover:border-aqua/30 transition-all duration-400 cursor-default">
                <div className="w-12 h-12 rounded-xl bg-aqua/10 flex items-center justify-center mb-4 group-hover:bg-aqua group-hover:scale-110 transition-all duration-300">
                  <r.icon className="w-6 h-6 text-aqua group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-ocean mb-2">
                  {r.title}
                </h3>
                <p className="text-cool-grey text-sm leading-relaxed">
                  {r.desc}
                </p>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── testimonials carousel ──────────── */

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber/10 text-amber border-amber/20">
              Testimonials
            </Badge>
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean mb-4">
              What Our Customers Say
            </h2>
            <p className="text-cool-grey max-w-2xl mx-auto text-lg">
              Join hundreds of satisfied families and businesses across Orange
              County.
            </p>
          </div>
        </FadeInWhenVisible>

        {/* Carousel */}
        <FadeInWhenVisible delay={0.2}>
          <div
            className="max-w-2xl mx-auto"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              >
                <Card className="border-0 shadow-lg bg-white">
                  <CardContent className="p-8 sm:p-10 text-center">
                    {/* Water drop quote mark */}
                    <div className="relative inline-block mb-4">
                      <Droplets className="w-10 h-10 text-aqua/20" />
                      <Quote className="w-5 h-5 text-aqua absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>

                    {/* Gold shimmer stars */}
                    <div className="flex items-center justify-center gap-1 mb-6">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star
                          key={j}
                          className="w-5 h-5 text-amber fill-amber shimmer"
                        />
                      ))}
                    </div>

                    <p className="text-slate text-base sm:text-lg leading-relaxed mb-6 italic">
                      &ldquo;{t.text}&rdquo;
                    </p>

                    <div className="flex items-center justify-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-aqua to-teal flex items-center justify-center">
                        <span className="text-white font-bold">
                          {t.name.charAt(0)}
                        </span>
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-ocean">{t.name}</p>
                        <p className="text-cool-grey text-xs flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {t.location}
                        </p>
                      </div>
                      <Badge
                        variant="secondary"
                        className="ml-2 text-xs bg-mist text-ocean"
                      >
                        {t.service}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'bg-teal w-8'
                      : 'bg-mist hover:bg-aqua/30'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}

/* ──────────── quote form ──────────── */

function QuoteForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [form, setForm] = useState({
    propertyType: '',
    concerns: [] as string[],
    services: [] as string[],
    name: '',
    phone: '',
    email: '',
    address: '',
    message: '',
  });

  const concernOptions = [
    'Bad Taste/Odor',
    'Hard Water',
    'Concerned About Contaminants',
    'Low Pressure',
    'Water Softening Needed',
    'Not Sure',
  ];
  const serviceOptions = [
    'Home Filtration',
    'RO System',
    'Water Softener',
    'Commercial System',
    'Consulting',
    'Equipment Sales',
  ];

  const toggleConcern = (c: string) => {
    setForm((prev) => ({
      ...prev,
      concerns: prev.concerns.includes(c)
        ? prev.concerns.filter((x) => x !== c)
        : [...prev.concerns, c],
    }));
  };
  const toggleService = (s: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(s)
        ? prev.services.filter((x) => x !== s)
        : [...prev.services, s],
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setRippleKey((k) => k + 1);
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // handle error silently
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="quote" className="py-20 sm:py-28 bg-glacier">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
          >
            {/* Confetti-like water droplets */}
            <div className="relative inline-block">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-aqua"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0.5],
                    x: [0, (i - 3) * 30],
                    y: [0, -40 - i * 10],
                  }}
                  transition={{ duration: 1.2, delay: i * 0.1 }}
                />
              ))}
              <div className="w-20 h-20 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-teal" />
              </div>
            </div>
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-ocean mb-4">
              Thank You, {form.name}!
            </h2>
            <p className="text-cool-grey text-lg mb-2">
              Anthony&apos;s team will contact you within 1 business day.
            </p>
            <p className="text-cool-grey">
              For urgent needs, call us at{' '}
              <a
                href="tel:9496503212"
                className="text-aqua font-semibold hover:underline"
              >
                (949) 650-3212
              </a>
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="py-20 sm:py-28 bg-glacier">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-teal/10 text-teal border-teal/20">
              Free Quote
            </Badge>
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean mb-4">
              Get Your Free Water Consultation
            </h2>
            <p className="text-cool-grey max-w-xl mx-auto text-lg">
              Tell us about your water needs and we&apos;ll provide a custom
              recommendation — no obligation, no pressure.
            </p>
          </div>
        </FadeInWhenVisible>

        {/* Progress bar with gradient fill */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <motion.div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    step >= s
                      ? 'bg-gradient-to-r from-teal to-aqua text-white'
                      : 'bg-mist text-cool-grey'
                  }`}
                  animate={{ scale: step === s ? 1.1 : 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                </motion.div>
                <span
                  className={`hidden sm:block text-xs transition-colors ${
                    step >= s
                      ? 'text-teal font-semibold'
                      : 'text-cool-grey'
                  }`}
                >
                  {s === 1
                    ? 'Property'
                    : s === 2
                      ? 'Water Needs'
                      : 'Contact Info'}
                </span>
                {s < 3 && (
                  <div className="hidden sm:block w-16 h-1 rounded-full bg-mist overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-teal to-aqua rounded-full"
                      initial={{ width: '0%' }}
                      animate={{ width: step > s ? '100%' : '0%' }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <Card className="border-0 shadow-xl bg-white overflow-hidden">
          <CardContent className="p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {/* Step 1: Property type */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-ocean mb-6">
                    What type of property?
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { icon: HomeIcon, label: 'Home', value: 'home' },
                      {
                        icon: Building2,
                        label: 'Business',
                        value: 'business',
                      },
                      {
                        icon: Leaf,
                        label: 'Restaurant',
                        value: 'restaurant',
                      },
                      { icon: Building2, label: 'Other', value: 'other' },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            propertyType: opt.value,
                          }))
                        }
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-300 relative overflow-hidden ${
                          form.propertyType === opt.value
                            ? 'border-teal bg-teal/5'
                            : 'border-mist hover:border-aqua/30'
                        }`}
                      >
                        {form.propertyType === opt.value && (
                          <motion.div
                            className="absolute inset-0 bg-teal/5"
                            initial={{ scale: 0 }}
                            animate={{ scale: 2.5 }}
                            transition={{ duration: 0.5 }}
                            style={{
                              borderRadius: '50%',
                              originX: 0.5,
                              originY: 0.5,
                            }}
                          />
                        )}
                        <opt.icon
                          className={`w-6 h-6 relative z-10 ${
                            form.propertyType === opt.value
                              ? 'text-teal'
                              : 'text-cool-grey'
                          }`}
                        />
                        <span
                          className={`text-sm font-medium relative z-10 ${
                            form.propertyType === opt.value
                              ? 'text-teal'
                              : 'text-cool-grey'
                          }`}
                        >
                          {opt.label}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-8 flex justify-end">
                    <Button
                      onClick={() => setStep(2)}
                      disabled={!form.propertyType}
                      className="bg-teal hover:bg-teal-light text-white rounded-full px-8"
                    >
                      Next Step <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Water concerns & services */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-ocean mb-2">
                    What are your water concerns?
                  </h3>
                  <p className="text-cool-grey text-sm mb-4">
                    Select all that apply
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
                    {concernOptions.map((c) => (
                      <button
                        key={c}
                        onClick={() => toggleConcern(c)}
                        className={`text-left px-3 py-2.5 rounded-lg border text-sm transition-all duration-300 relative overflow-hidden ${
                          form.concerns.includes(c)
                            ? 'border-teal bg-teal/5 text-teal'
                            : 'border-mist text-cool-grey hover:border-aqua/30'
                        }`}
                      >
                        {form.concerns.includes(c) && (
                          <CheckCircle2 className="w-3.5 h-3.5 inline mr-1.5" />
                        )}
                        {c}
                      </button>
                    ))}
                  </div>

                  <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-ocean mb-2">
                    Which services interest you?
                  </h3>
                  <p className="text-cool-grey text-sm mb-4">
                    Select all that apply
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {serviceOptions.map((s) => (
                      <button
                        key={s}
                        onClick={() => toggleService(s)}
                        className={`text-left px-3 py-2.5 rounded-lg border text-sm transition-all duration-300 ${
                          form.services.includes(s)
                            ? 'border-aqua bg-aqua/5 text-aqua'
                            : 'border-mist text-cool-grey hover:border-aqua/30'
                        }`}
                      >
                        {form.services.includes(s) && (
                          <CheckCircle2 className="w-3.5 h-3.5 inline mr-1.5" />
                        )}
                        {s}
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-between">
                    <Button
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="rounded-full px-6"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setStep(3)}
                      disabled={
                        form.concerns.length === 0 &&
                        form.services.length === 0
                      }
                      className="bg-teal hover:bg-teal-light text-white rounded-full px-8"
                    >
                      Next Step <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Contact info */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-ocean mb-6">
                    Your Contact Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label
                        htmlFor="name"
                        className="text-ocean font-medium"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        className="mt-1 border-mist focus:border-teal focus:ring-teal/20 transition-all"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="phone"
                        className="text-ocean font-medium"
                      >
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        className="mt-1 border-mist focus:border-teal focus:ring-teal/20 transition-all"
                        placeholder="(949) 555-0123"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label
                        htmlFor="email"
                        className="text-ocean font-medium"
                      >
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="mt-1 border-mist focus:border-teal focus:ring-teal/20 transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="address"
                        className="text-ocean font-medium"
                      >
                        City / Address
                      </Label>
                      <Input
                        id="address"
                        value={form.address}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            address: e.target.value,
                          }))
                        }
                        className="mt-1 border-mist focus:border-teal focus:ring-teal/20 transition-all"
                        placeholder="Costa Mesa, CA"
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <Label
                      htmlFor="message"
                      className="text-ocean font-medium"
                    >
                      Additional Notes
                    </Label>
                    <Textarea
                      id="message"
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      className="mt-1 border-mist focus:border-teal focus:ring-teal/20 transition-all"
                      rows={3}
                      placeholder="Tell us more about your water situation..."
                    />
                  </div>

                  <div className="mt-8 flex justify-between">
                    <Button
                      variant="outline"
                      onClick={() => setStep(2)}
                      className="rounded-full px-6"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      disabled={!form.name || !form.phone || loading}
                      className="bg-gradient-to-r from-teal to-aqua hover:from-teal-light hover:to-aqua-light text-white rounded-full px-8 relative overflow-hidden"
                    >
                      <span className="relative z-10">
                        {loading ? 'Sending...' : 'Submit Request'}
                        {!loading && (
                          <ArrowRight className="w-4 h-4 ml-2 inline" />
                        )}
                      </span>
                      {loading && (
                        <motion.div
                          key={rippleKey}
                          className="absolute inset-0 bg-white/20 rounded-full"
                          initial={{ scale: 0, opacity: 1 }}
                          animate={{ scale: 4, opacity: 0 }}
                          transition={{ duration: 0.6 }}
                        />
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

/* ──────────── FAQ ──────────── */

function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-aqua/10 text-aqua border-aqua/20">
              FAQ
            </Badge>
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-cool-grey text-lg">
              Got questions? We&apos;ve got answers.
            </p>
          </div>
        </FadeInWhenVisible>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <FadeInWhenVisible key={i} delay={i * 0.08}>
              <AccordionItem
                value={`faq-${i}`}
                className="bg-glacier rounded-xl px-6 border-0 data-[state=open]:border-aqua/20 data-[state=open]:border data-[state=open]:shadow-md data-[state=open]:bg-white transition-all duration-300"
              >
                <AccordionTrigger className="text-ocean font-semibold text-left hover:no-underline py-5 hover:text-aqua transition-colors [&>svg]:text-aqua [&>svg]:transition-transform [&>svg]:duration-300">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-cool-grey leading-relaxed pb-5 animate-in fade-in slide-in-from-top-2 duration-300">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </FadeInWhenVisible>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ──────────── service areas ──────────── */

function ServiceAreas() {
  return (
    <section id="contact" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Subtle gradient background with water pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-glacier via-white to-glacier" />
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" viewBox="0 0 400 400">
          <circle cx="50" cy="50" r="40" fill="#1A3F6F" />
          <circle cx="200" cy="100" r="60" fill="#1A3F6F" />
          <circle cx="350" cy="50" r="30" fill="#1A3F6F" />
          <circle cx="100" cy="250" r="50" fill="#1A3F6F" />
          <circle cx="300" cy="300" r="70" fill="#1A3F6F" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-aqua/10 text-aqua border-aqua/20">
              Service Areas
            </Badge>
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean mb-4">
              Proudly Serving Orange County
            </h2>
            <p className="text-cool-grey max-w-xl mx-auto text-lg">
              We provide water filtration services throughout Orange County and
              surrounding areas.
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {serviceAreas.map((area, i) => (
            <FadeInWhenVisible key={area} delay={i * 0.08}>
              <div className="glass-card-light rounded-xl p-4 text-center group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default">
                <MapPin className="w-5 h-5 text-aqua mx-auto mb-2 group-hover:scale-125 group-hover:text-teal transition-all duration-300" />
                <span className="text-ocean font-semibold text-sm">
                  {area}
                </span>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── CTA band ──────────── */

function CTABand() {
  return (
    <section className="py-16 sm:py-20 relative overflow-hidden gradient-animate bg-gradient-to-r from-teal via-aqua to-ocean-light">
      {/* Floating water bubbles in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/10 border border-white/20"
            style={{
              width: `${12 + i * 8}px`,
              height: `${12 + i * 8}px`,
              left: `${5 + i * 16}%`,
              bottom: `${10 + (i % 3) * 20}%`,
              animation: `float ${5 + i * 0.6}s ease-in-out infinite ${i * 0.4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          className="font-[family-name:var(--font-montserrat)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          Ready for Cleaner Water?
        </motion.h2>
        <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto">
          Get your free water consultation today. Join 500+ Orange County
          families with cleaner, safer water.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#quote">
            <Button
              size="lg"
              className="glass-card text-white font-bold rounded-full px-8 py-6 text-lg shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all duration-300"
            >
              Get Free Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
          <a href="tel:9496503212">
            <Button
              size="lg"
              variant="outline"
              className="glass-card text-white border-white/30 hover:bg-white/15 rounded-full px-8 py-6 text-lg backdrop-blur-sm transition-all duration-300"
            >
              <Phone className="w-5 h-5 mr-2" />
              (949) 650-3212
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ──────────── footer ──────────── */

function Footer() {
  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
  ];

  return (
    <footer className="bg-ocean text-white mt-auto relative">
      {/* Wave SVG separator */}
      <div className="absolute -top-1 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 30L60 25C120 20 240 10 360 15C480 20 600 40 720 42C840 44 960 28 1080 22C1200 16 1320 20 1380 22L1440 24V60H0V30Z"
            fill="#1A3F6F"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-aqua to-teal flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-montserrat)] font-bold text-lg leading-tight">
                  Anthony&apos;s
                </p>
                <p className="text-xs text-white/60 leading-tight">
                  Pure Water Systems
                </p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Clean water isn&apos;t a luxury — it&apos;s a right. Serving the
              Costa Mesa community with integrity, expertise, and a genuine
              passion for water quality.
            </p>
            <div className="flex items-center gap-2 text-aqua-light text-sm mb-4">
              <Shield className="w-4 h-4" />
              Licensed & Insured
            </div>
            {/* Social media icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-aqua/30 hover:scale-110 transition-all duration-300"
                >
                  <social.icon className="w-4 h-4 text-white/70" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-[family-name:var(--font-montserrat)] font-bold text-sm uppercase tracking-wider mb-4 text-white/80">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.title}>
                  <a
                    href="#services"
                    className="animated-underline text-white/60 hover:text-aqua-light text-sm transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-[family-name:var(--font-montserrat)] font-bold text-sm uppercase tracking-wider mb-4 text-white/80">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'How It Works', href: '#how-it-works' },
                { label: 'Why Choose Us', href: '#why-us' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Get Free Quote', href: '#quote' },
                { label: 'Service Areas', href: '#contact' },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="animated-underline text-white/60 hover:text-aqua-light text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-[family-name:var(--font-montserrat)] font-bold text-sm uppercase tracking-wider mb-4 text-white/80">
              Contact Us
            </h4>
            <div className="space-y-3">
              <a
                href="tel:9496503212"
                className="flex items-center gap-2 text-white/60 hover:text-aqua-light text-sm transition-colors group"
              >
                <Phone className="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
                (949) 650-3212
              </a>
              <a
                href="mailto:info@anthonyspurewater.com"
                className="flex items-center gap-2 text-white/60 hover:text-aqua-light text-sm transition-colors group"
              >
                <Mail className="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
                info@anthonyspurewater.com
              </a>
              <div className="flex items-start gap-2 text-white/60 text-sm group">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span>
                  2668 Newport Blvd
                  <br />
                  Costa Mesa, CA 92627
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm group">
                <Clock className="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>Mon–Fri: 8am–5pm</span>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-white/10 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-xs">
          <p>
            &copy; {new Date().getFullYear()} Anthony&apos;s Pure Water Systems.
            All rights reserved.
          </p>
          <p>
            2668 Newport Blvd, Costa Mesa, CA 92627 | (949) 650-3212
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ──────────── main page ──────────── */

export default function Home() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgressBar />
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Services />
        <HowItWorks />
        <Stats />
        <WhyChooseUs />
        <Testimonials />
        <QuoteForm />
        <FAQ />
        <ServiceAreas />
        <CTABand />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
