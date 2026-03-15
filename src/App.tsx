/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ChevronRight, 
  Globe, 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  Mail, 
  Linkedin, 
  Twitter, 
  Instagram,
  Menu, 
  X 
} from 'lucide-react';

import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Framework from './pages/Framework';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const NavLinks = () => (
    <>
      {isHome ? (
        <>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#system" className="hover:text-white transition-colors">System</a>
          <a href="#why-us" className="hover:text-white transition-colors">Why Us</a>
        </>
      ) : (
        <>
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
        </>
      )}
      <Link to="/framework" className="hover:text-white transition-colors">Framework</Link>
      <a href="#contact" className="px-5 py-2 bg-white text-black rounded-full hover:bg-white/90 transition-all">Get Started</a>
    </>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-tighter">VANTQ</Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-white/60">
          <NavLinks />
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-brand-dark border-b border-white/10 px-6 py-8 flex flex-col space-y-6"
          >
            {isHome ? (
              <>
                <a href="#services" onClick={() => setIsOpen(false)} className="text-xl font-medium">Services</a>
                <a href="#system" onClick={() => setIsOpen(false)} className="text-xl font-medium">System</a>
                <a href="#why-us" onClick={() => setIsOpen(false)} className="text-xl font-medium">Why Us</a>
              </>
            ) : (
              <Link to="/" onClick={() => setIsOpen(false)} className="text-xl font-medium">Home</Link>
            )}
            <Link to="/framework" onClick={() => setIsOpen(false)} className="text-xl font-medium">Framework</Link>
            <a href="#contact" onClick={() => setIsOpen(false)} className="text-xl font-medium text-brand-purple">Contact</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-xs font-semibold tracking-widest uppercase mb-6 text-brand-purple-light">
          Ideas with Intent
        </span>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.9] text-gradient">
          Building Brands, Architecting Futures.
        </h1>
        <p className="text-xl md:text-2xl text-white/50 mb-10 leading-relaxed max-w-2xl">
          VANTQ is a strategic brand management firm helping emerging businesses evolve into structured, growth-ready brands. We combine aesthetic precision with disciplined execution to build presence that lasts.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#contact" className="px-8 py-4 bg-white text-black rounded-full font-semibold flex items-center justify-center group hover:bg-brand-purple hover:text-white transition-all">
            Book a session
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </a>
          <a href="#services" className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-semibold flex items-center justify-center hover:bg-white/10 transition-colors">
            Our Expertise
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      icon: <Globe size={32} className="text-brand-purple" />,
      title: "Brand Architecture",
      description: "Crafting cohesive identities that resonate across global markets and digital landscapes."
    },
    {
      icon: <BarChart3 size={32} className="text-brand-purple" />,
      title: "Strategic Growth",
      description: "Data-driven roadmaps designed to scale your initiative with purpose and precision."
    },
    {
      icon: <ShieldCheck size={32} className="text-brand-purple" />,
      title: "Identity Management",
      description: "Protecting and evolving your brand's reputation in an ever-shifting cultural climate."
    },
    {
      icon: <Zap size={32} className="text-brand-purple" />,
      title: "Digital Evolution",
      description: "Integrating next-gen technology to ensure your brand remains at the cutting edge."
    }
  ];

  return (
    <section id="services" className="py-24 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">The Initiative</h2>
          <div className="h-1 w-20 bg-brand-purple" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, borderColor: 'rgba(139, 92, 246, 0.3)' }}
              className="glass-card p-8 hover:bg-white/10 transition-all duration-300 border-white/5"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-white/50 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VantqSystem = () => {
  const steps = [
    {
      number: "01",
      title: "Strategic Audit",
      description: "Deep brand evaluation across positioning, perception, and digital presence."
    },
    {
      number: "02",
      title: "Identity Architecture",
      description: "Visual, tonal, and structural refinement."
    },
    {
      number: "03",
      title: "Market Repositioning",
      description: "Clarifying who you are and why you matter."
    },
    {
      number: "04",
      title: "Growth Integration",
      description: "Aligning brand with scalable marketing systems."
    },
    {
      number: "05",
      title: "Ongoing Management",
      description: "Ensuring continuity, evolution, and long-term brand power."
    }
  ];

  return (
    <section id="system" className="py-24 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">The VANTQ System</h2>
          <div className="h-1 w-20 bg-brand-purple" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, borderColor: 'rgba(139, 92, 246, 0.3)' }}
              className="glass-card p-8 hover:bg-white/10 transition-all duration-300 border-white/5"
            >
              <div className="text-3xl font-bold text-brand-purple/40 mb-6 font-mono">{step.number}</div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-white/50 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link 
            to="/framework" 
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-semibold flex items-center hover:bg-white/10 transition-all group"
          >
            Explore the Full Framework
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="about" className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
            <img 
              src="https://picsum.photos/seed/founder/800/1000" 
              alt="Founder" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 glass-card p-8 max-w-xs border-brand-purple/20">
            <p className="italic font-serif text-lg mb-2">"Power isn't about being loud. It's about being undeniable."</p>
            <p className="text-sm font-bold uppercase tracking-widest text-white/60">— Debmalya Sen</p>
          </div>
        </div>
        
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">The Visionary</h2>
          <p className="text-xl text-white/70 mb-6 leading-relaxed">
            VANTQ is driven by a commitment to aesthetic precision and strategic clarity. I focus on transforming brand identities, ensuring they possess the professional edge required to command attention in a crowded marketplace.
          </p>
          <p className="text-lg text-white/50 mb-8 leading-relaxed">
            As a founder, my focus is on directing brands toward their most refined and undeniable form. We specialize in elevating presence through intentional design and disciplined brand management.
          </p>
          <div className="flex space-x-4">
            <a 
              href="https://www.linkedin.com/in/debmalya-sen-018ab4242/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-white/5 rounded-full hover:bg-brand-purple hover:text-white transition-all"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="https://x.com/DebmalyaSen2000" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-white/5 rounded-full hover:bg-brand-purple hover:text-white transition-all"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const WhyUs = () => (
  <section id="why-us" className="py-24 bg-white text-black">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Why VANTQ?</h2>
        <p className="text-xl text-black/60">A philosophy of precision and presence.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4 uppercase tracking-widest text-brand-purple">Intent First</h3>
          <p className="text-black/60 text-lg leading-relaxed">
            Every engagement begins with clarity. We don’t execute before understanding direction, context, and long-term intent.
          </p>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4 uppercase tracking-widest text-brand-purple">Selective by Design</h3>
          <p className="text-black/60 text-lg leading-relaxed">
            We work with fewer projects at a time to ensure focus, depth, and consistency across everything we touch.
          </p>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4 uppercase tracking-widest text-brand-purple">Built for Continuity</h3>
          <p className="text-black/60 text-lg leading-relaxed">
            The work is designed to evolve, not to peak quickly and disappear. We build for the long game.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => {
  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: <Linkedin size={24} />,
      url: 'https://www.linkedin.com/in/debmalya-sen-018ab4242/',
      color: 'hover:bg-[#0077b5]'
    },
    {
      name: 'X (Twitter)',
      icon: <Twitter size={24} />,
      url: 'https://x.com/DebmalyaSen2000',
      color: 'hover:bg-black'
    },
    {
      name: 'Instagram',
      icon: <Instagram size={24} />,
      url: 'https://www.instagram.com/vantq.co/?utm_source=ig_web_button_share_sheet',
      color: 'hover:bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]'
    },
    {
      name: 'Email',
      icon: <Mail size={24} />,
      url: 'mailto:debmalya2806@gmail.com',
      color: 'hover:bg-brand-purple'
    }
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Initiate Contact</h2>
          <p className="text-xl text-white/50">Connect with VANTQ through our official channels.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {socialLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center justify-between p-8 rounded-2xl bg-white/5 border border-white/10 transition-all duration-300 group ${link.color}`}
            >
              <div className="flex items-center space-x-6">
                <div className="p-4 bg-white/5 rounded-xl group-hover:bg-white/20 transition-colors">
                  {link.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{link.name}</h3>
                  <p className="text-sm text-white/40 group-hover:text-white/70 transition-colors">Connect with us</p>
                </div>
              </div>
              <ChevronRight className="text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all" size={24} />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
      <div className="text-2xl font-bold tracking-tighter mb-6 md:mb-0">VANTQ</div>
      <div className="flex space-x-8 text-sm text-white/40">
        <Link to="/framework" className="hover:text-white transition-colors">Framework</Link>
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
      </div>
      <div className="mt-6 md:mt-0 text-sm text-white/20">
        © 2026 VANTQ Consulting Group. All rights reserved.
      </div>
    </div>
  </footer>
);

const Home = () => (
  <main>
    <Hero />
    <Services />
    <VantqSystem />
    <WhyUs />
    <About />
    <Contact />
  </main>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen selection:bg-white selection:text-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/framework" element={<Framework />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
