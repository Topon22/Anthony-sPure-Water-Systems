'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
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
    desc: 'Not sure what\'s in your water? Our experts test and analyze your water supply and recommend the perfect solution.',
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
    text: 'Anthony\'s installed a whole-home filtration system and the difference is incredible. Our water tastes amazing and our skin feels so much better. Highly recommend!',
    service: 'Home Water Filtration',
  },
  {
    name: 'David R.',
    location: 'Newport Beach, CA',
    rating: 5,
    text: 'Professional, knowledgeable, and honest. They didn\'t try to upsell us — just recommended exactly what we needed. Our RO system is fantastic.',
    service: 'Reverse Osmosis',
  },
  {
    name: 'Maria L.',
    location: 'Huntington Beach, CA',
    rating: 5,
    text: 'We run a restaurant and water quality is critical. Anthony\'s commercial system has been flawless. Great service and support whenever we need it.',
    service: 'Commercial Systems',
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
    a: 'If you notice bad taste, odor, cloudiness, or hard water spots, you likely need filtration. We offer free water quality testing to determine exactly what\'s in your water and recommend the best solution.',
  },
  {
    q: 'What\'s the difference between water softening and water filtration?',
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

function FadeInWhenVisible({ children, delay = 0, direction = 'up' }: { children: React.ReactNode; delay?: number; direction?: 'up' | 'down' | 'left' | 'right' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const dirMap = {
    up: { y: 30, x: 0 },
    down: { y: -30, x: 0 },
    left: { y: 0, x: 30 },
    right: { y: 0, x: -30 },
  };
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...dirMap[direction] }}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function CountUpNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const stepTime = Math.max(Math.floor(duration / target), 20);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-aqua to-teal flex items-center justify-center">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-montserrat)] font-bold text-lg leading-tight text-ocean">
                Anthony&apos;s
              </span>
              <span className="font-[family-name:var(--font-montserrat)] text-xs text-cool-grey leading-tight">
                Pure Water Systems
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-slate hover:text-ocean hover:bg-mist'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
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
              <Button className="bg-teal hover:bg-teal-light text-white font-semibold rounded-full px-6">
                Get Free Quote
              </Button>
            </a>
          </div>

          {/* Mobile hamburger */}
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

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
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
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-water.png"
          alt="Crystal clear water flowing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean/85 via-ocean/70 to-ocean/50" />
      </div>

      {/* Decorative wave SVG */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 60L48 54C96 48 192 36 288 42C384 48 480 72 576 78C672 84 768 72 864 60C960 48 1056 36 1152 36C1248 36 1344 48 1392 54L1440 60V120H0V60Z"
            fill="#F7FBFD"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Badge className="mb-6 bg-aqua/20 text-aqua-light border-aqua/30 px-4 py-1.5 text-sm">
            <Droplets className="w-3.5 h-3.5 mr-1.5" />
            Orange County&apos;s Trusted Water Experts
          </Badge>
        </motion.div>

        <motion.h1
          className="font-[family-name:var(--font-montserrat)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          Cleaner Water for{' '}
          <span className="text-aqua-light">Costa Mesa Families</span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        >
          Expert installation of home &amp; commercial water filtration, reverse
          osmosis systems &amp; water softeners. Pure water, pure peace of mind.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
        >
          <a href="#quote">
            <Button
              size="lg"
              className="bg-teal hover:bg-teal-light text-white font-bold rounded-full px-8 py-6 text-lg shadow-lg shadow-teal/30"
            >
              Get Free Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
          <a href="tel:9496503212">
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg"
            >
              <Phone className="w-5 h-5 mr-2" />
              (949) 650-3212
            </Button>
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {[
            { icon: Shield, text: 'Licensed & Insured' },
            { icon: CheckCircle2, text: '99.9% Pure Water' },
            { icon: Award, text: 'BBB Accredited' },
            { icon: Heart, text: 'Family Owned' },
          ].map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-1.5 text-white/75 text-sm"
            >
              <item.icon className="w-4 h-4 text-aqua-light" />
              {item.text}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────── trust bar ──────────── */

function TrustBar() {
  return (
    <section className="bg-white py-6 border-b border-mist">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-cool-grey">
          {[
            'BBB Accredited Business',
            'Licensed & Insured',
            "Orange County's Trusted Choice",
            'Family-Owned & Operated',
            'Free Water Testing',
          ].map((text) => (
            <span key={text} className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal" />
              {text}
            </span>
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
            <FadeInWhenVisible key={s.title} delay={i * 0.1}>
              <Card className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white h-full">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ocean/60 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <s.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-ocean mb-2">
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
                      className="text-teal hover:text-teal-light p-0 h-auto font-semibold text-sm"
                    >
                      Learn More <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── how it works ──────────── */

function HowItWorks() {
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
    <section id="how-it-works" className="py-20 sm:py-28 bg-white">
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
              <div className="relative text-center">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-aqua/40 to-aqua/10" />
                )}
                <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-br from-aqua/10 to-teal/10 flex items-center justify-center mx-auto mb-5">
                  <step.icon className="w-8 h-8 text-aqua" />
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

        {/* RO Explainer */}
        <FadeInWhenVisible delay={0.3}>
          <div className="mt-20 bg-gradient-to-r from-ocean to-ocean-light rounded-2xl p-8 sm:p-12 text-white">
            <div className="text-center mb-10">
              <h3 className="font-[family-name:var(--font-montserrat)] text-2xl sm:text-3xl font-bold mb-3">
                How Reverse Osmosis Works
              </h3>
              <p className="text-white/70 max-w-xl mx-auto">
                Our multi-stage RO system removes up to 99.9% of contaminants,
                delivering bottle-quality water from your tap.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-2">
              {[
                { label: 'Tap Water', sub: 'Unfiltered', color: 'bg-amber/80' },
                { label: 'Pre-Filter', sub: 'Sediment removed', color: 'bg-aqua/80' },
                { label: 'RO Membrane', sub: 'Dissolved solids blocked', color: 'bg-aqua' },
                { label: 'Post-Filter', sub: 'Polishing stage', color: 'bg-teal/80' },
                { label: 'Pure Water', sub: 'Crystal clean', color: 'bg-teal' },
              ].map((stage, i) => (
                <div key={stage.label} className="flex items-center gap-2 sm:gap-3">
                  <div className="text-center min-w-[100px]">
                    <div
                      className={`${stage.color} rounded-xl px-4 py-3 mb-1`}
                    >
                      <span className="text-sm font-bold">{stage.label}</span>
                    </div>
                    <span className="text-xs text-white/60">{stage.sub}</span>
                  </div>
                  {i < 4 && (
                    <ArrowRight className="w-5 h-5 text-white/40 hidden sm:block flex-shrink-0" />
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
  const stats = [
    { value: 99.9, suffix: '%', label: 'Contaminants Removed', icon: Shield },
    { value: 500, suffix: '+', label: 'Homes Served in OC', icon: HomeIcon },
    { value: 30, suffix: '+', label: 'Years Combined Expertise', icon: Award },
    { value: 100, suffix: '%', label: 'Satisfaction Guarantee', icon: Heart },
  ];

  return (
    <section className="py-20 sm:py-24 bg-ocean relative overflow-hidden">
      {/* Decorative water pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 400 400">
          <circle cx="50" cy="50" r="40" fill="white" />
          <circle cx="200" cy="100" r="60" fill="white" />
          <circle cx="350" cy="50" r="30" fill="white" />
          <circle cx="100" cy="250" r="50" fill="white" />
          <circle cx="300" cy="300" r="70" fill="white" />
          <circle cx="50" cy="350" r="40" fill="white" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <FadeInWhenVisible key={s.label} delay={i * 0.1}>
              <div className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                  <s.icon className="w-7 h-7 text-aqua-light" />
                </div>
                <div className="font-[family-name:var(--font-montserrat)] text-4xl sm:text-5xl font-extrabold text-white mb-2">
                  <CountUpNumber target={s.value} suffix={s.suffix} />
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
              We don&apos;t just sell systems — we solve water problems. Here&apos;s
              why hundreds of Orange County families trust us.
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <FadeInWhenVisible key={r.title} delay={i * 0.1}>
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 rounded-xl bg-aqua/10 flex items-center justify-center mb-4 group-hover:bg-aqua/20 transition-colors">
                  <r.icon className="w-6 h-6 text-aqua" />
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

/* ──────────── testimonials ──────────── */

function Testimonials() {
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeInWhenVisible key={t.name} delay={i * 0.15}>
              <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-white h-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star
                        key={j}
                        className="w-4 h-4 text-amber fill-amber"
                      />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-mist mb-2" />
                  <p className="text-slate text-sm leading-relaxed mb-4 italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-mist">
                    <div className="w-10 h-10 rounded-full bg-aqua/10 flex items-center justify-center">
                      <span className="text-aqua font-bold text-sm">
                        {t.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-ocean text-sm">
                        {t.name}
                      </p>
                      <p className="text-cool-grey text-xs flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {t.location}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── quote form ──────────── */

function QuoteForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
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
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-teal" />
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

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    step >= s
                      ? 'bg-teal text-white'
                      : 'bg-mist text-cool-grey'
                  }`}
                >
                  {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                </div>
                <span
                  className={`hidden sm:block text-xs ${
                    step >= s ? 'text-teal font-semibold' : 'text-cool-grey'
                  }`}
                >
                  {s === 1
                    ? 'Property'
                    : s === 2
                    ? 'Water Needs'
                    : 'Contact Info'}
                </span>
                {s < 3 && (
                  <div
                    className={`hidden sm:block w-16 h-0.5 ${
                      step > s ? 'bg-teal' : 'bg-mist'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <Card className="border-0 shadow-xl bg-white">
          <CardContent className="p-6 sm:p-10">
            {/* Step 1: Property type */}
            {step === 1 && (
              <div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-ocean mb-6">
                  What type of property?
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    {
                      icon: HomeIcon,
                      label: 'Home',
                      value: 'home',
                    },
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
                    {
                      icon: Building2,
                      label: 'Other',
                      value: 'other',
                    },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          propertyType: opt.value,
                        }))
                      }
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                        form.propertyType === opt.value
                          ? 'border-teal bg-teal/5'
                          : 'border-mist hover:border-aqua/30'
                      }`}
                    >
                      <opt.icon
                        className={`w-6 h-6 ${
                          form.propertyType === opt.value
                            ? 'text-teal'
                            : 'text-cool-grey'
                        }`}
                      />
                      <span
                        className={`text-sm font-medium ${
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
              </div>
            )}

            {/* Step 2: Water concerns & services */}
            {step === 2 && (
              <div>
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
                      className={`text-left px-3 py-2.5 rounded-lg border text-sm transition-all ${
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
                      className={`text-left px-3 py-2.5 rounded-lg border text-sm transition-all ${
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
                      form.concerns.length === 0 && form.services.length === 0
                    }
                    className="bg-teal hover:bg-teal-light text-white rounded-full px-8"
                  >
                    Next Step <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Contact info */}
            {step === 3 && (
              <div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-ocean mb-6">
                  Your Contact Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <Label htmlFor="name" className="text-ocean font-medium">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="mt-1 border-mist focus:border-teal"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-ocean font-medium">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      className="mt-1 border-mist focus:border-teal"
                      placeholder="(949) 555-0123"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <Label htmlFor="email" className="text-ocean font-medium">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="mt-1 border-mist focus:border-teal"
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
                      className="mt-1 border-mist focus:border-teal"
                      placeholder="Costa Mesa, CA"
                    />
                  </div>
                </div>
                <div className="mb-6">
                  <Label htmlFor="message" className="text-ocean font-medium">
                    Additional Notes
                  </Label>
                  <Textarea
                    id="message"
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="mt-1 border-mist focus:border-teal"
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
                    className="bg-teal hover:bg-teal-light text-white rounded-full px-8"
                  >
                    {loading ? 'Sending...' : 'Submit Request'}
                    {!loading && <ArrowRight className="w-4 h-4 ml-2" />}
                  </Button>
                </div>
              </div>
            )}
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
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-glacier rounded-xl px-6 border-0"
            >
              <AccordionTrigger className="text-ocean font-semibold text-left hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-cool-grey leading-relaxed pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ──────────── service areas ──────────── */

function ServiceAreas() {
  return (
    <section className="py-20 sm:py-28 bg-glacier">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <FadeInWhenVisible delay={0.2}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {serviceAreas.map((area) => (
              <div
                key={area}
                className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <MapPin className="w-5 h-5 text-aqua mx-auto mb-2" />
                <span className="text-ocean font-semibold text-sm">
                  {area}
                </span>
              </div>
            ))}
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}

/* ──────────── CTA band ──────────── */

function CTABand() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-r from-teal to-aqua relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 400 200">
          <circle cx="50" cy="100" r="80" fill="white" />
          <circle cx="200" cy="50" r="100" fill="white" />
          <circle cx="350" cy="150" r="70" fill="white" />
        </svg>
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-[family-name:var(--font-montserrat)] text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready for Cleaner Water?
        </h2>
        <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto">
          Get your free water consultation today. Join 500+ Orange County
          families with cleaner, safer water.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#quote">
            <Button
              size="lg"
              className="bg-white text-teal hover:bg-white/90 font-bold rounded-full px-8 py-6 text-lg shadow-lg"
            >
              Get Free Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
          <a href="tel:9496503212">
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg"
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
  return (
    <footer className="bg-ocean text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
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
            <div className="flex items-center gap-2 text-aqua-light text-sm">
              <Shield className="w-4 h-4" />
              Licensed & Insured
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
                    className="text-white/60 hover:text-aqua-light text-sm transition-colors"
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
                { label: 'Service Areas', href: '#services' },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-white/60 hover:text-aqua-light text-sm transition-colors"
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
                className="flex items-center gap-2 text-white/60 hover:text-aqua-light text-sm transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                (949) 650-3212
              </a>
              <a
                href="mailto:info@anthonyspurewater.com"
                className="flex items-center gap-2 text-white/60 hover:text-aqua-light text-sm transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                info@anthonyspurewater.com
              </a>
              <div className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>
                  2668 Newport Blvd
                  <br />
                  Costa Mesa, CA 92627
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Clock className="w-4 h-4 flex-shrink-0" />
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
  return (
    <div className="min-h-screen flex flex-col">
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
    </div>
  );
}
