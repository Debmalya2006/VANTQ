import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Search, Layout, Target, TrendingUp, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const FrameworkSection = ({ 
  number, 
  title, 
  description, 
  items, 
  outcome, 
  image,
  icon: Icon
}: { 
  number: string, 
  title: string, 
  description: string, 
  items: string[], 
  outcome: string,
  image: string,
  icon: any,
  key?: number
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="grid grid-cols-1 lg:grid-cols-2 gap-16 py-24 border-b border-white/5 last:border-0"
  >
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <span className="text-4xl font-mono font-bold text-brand-purple/40">{number}</span>
        <div className="p-3 bg-brand-purple/10 rounded-xl">
          <Icon className="text-brand-purple" size={24} />
        </div>
      </div>
      
      <div>
        <h2 className="text-3xl md:text-4xl font-bold mb-6">{title}</h2>
        <p className="text-xl text-white/70 leading-relaxed mb-8">{description}</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-widest text-white/40">Key Focus Areas</h4>
        <ul className="space-y-3">
          {items.map((item, i) => (
            <li key={i} className="flex items-start text-white/60">
              <CheckCircle2 className="text-brand-purple mr-3 mt-1 shrink-0" size={18} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
        <h4 className="text-xs font-bold uppercase tracking-widest text-brand-purple mb-2">Primary Outcome</h4>
        <p className="text-white font-medium">{outcome}</p>
      </div>
    </div>

    <div className="relative group">
      <div className="aspect-square rounded-2xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 border border-white/10">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-60" />
    </div>
  </motion.div>
);

const Framework = () => {
  const sections = [
    {
      number: "01",
      title: "Strategic Brand Audit",
      icon: Search,
      description: "A comprehensive evaluation of your brand’s current position across identity, communication, market perception, and digital execution.",
      items: [
        "Visual coherence & brand consistency → ensures your audience instantly recognizes and trusts your brand.",
        "Messaging clarity & value articulation → makes your value crystal clear to customers.",
        "Audience alignment & positioning gaps → identifies who you truly serve and where you’re missing.",
        "Competitive landscape & differentiation → finds your unique edge in the market.",
        "Digital presence performance → measures impact, engagement, and reach."
      ],
      outcome: "A structured diagnostic report identifying weaknesses, leverage points, and actionable growth opportunities.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    {
      number: "02",
      title: "Identity Architecture",
      icon: Layout,
      description: "We rebuild your brand from its foundation — aligning visuals, tone, structure, and strategic intent into one cohesive system.",
      items: [
        "Refined brand positioning statement",
        "Visual direction & aesthetic system",
        "Messaging framework & tone alignment",
        "Brand guidelines to ensure consistency across all touchpoints"
      ],
      outcome: "A cohesive, premium identity built for scalability — not just short-term appeal.",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800"
    },
    {
      number: "03",
      title: "Market Repositioning",
      icon: Target,
      description: "We redefine how your brand is perceived — shifting it from ordinary to intentional.",
      items: [
        "Audience refinement & targeting precision → ensures your campaigns reach the right people.",
        "Value proposition restructuring → communicates why customers should choose you.",
        "Authority positioning → builds trust and credibility in your industry.",
        "Strategic differentiation → makes your brand stand out in a crowded market."
      ],
      outcome: "Clear market relevance and a compelling reason for customers to choose you.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
    },
    {
      number: "04",
      title: "Growth Integration",
      icon: TrendingUp,
      description: "A brand without growth systems is mere decoration. We align your brand identity with structured growth channels and scalable marketing infrastructure.",
      items: [
        "Content ecosystem strategy",
        "Funnel alignment",
        "Conversion optimization",
        "Platform prioritization",
        "Long-term growth roadmap"
      ],
      outcome: "A brand that doesn’t just look premium — it performs and grows consistently.",
      image: "https://picsum.photos/seed/growth/800/800"
    },
    {
      number: "05",
      title: "Ongoing Brand Management",
      icon: ShieldCheck,
      description: "Brands evolve. We ensure yours does — intentionally and strategically.",
      items: [
        "Strategic oversight → keeping your brand aligned with goals",
        "Performance evaluation → measuring impact and optimizing continuously",
        "Adaptive positioning → responding to market shifts without losing identity",
        "Long-term brand continuity → maintaining authority and consistency"
      ],
      outcome: "Sustained authority, structured growth, and disciplined brand evolution.",
      image: "https://picsum.photos/seed/management/800/800"
    }
  ];

  return (
    <div className="min-h-screen bg-brand-dark pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <Link to="/" className="inline-flex items-center text-white/40 hover:text-white transition-colors mb-12 group">
          <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
          Back to Home
        </Link>
        
        <div className="max-w-4xl mb-24">
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 text-gradient">The VANTQ Framework</h1>
          <p className="text-xl md:text-2xl text-white/50 leading-relaxed">
            A disciplined approach to brand evolution. We don't just design; we architect systems of presence and performance.
          </p>
        </div>

        <div className="space-y-12">
          {sections.map((section, index) => (
            <FrameworkSection key={index} {...section} />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 bg-brand-purple rounded-3xl text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Ready to evolve?</h2>
          <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto">
            Let's apply the VANTQ system to your brand and build a presence that lasts.
          </p>
          <Link to="/#contact" className="inline-block px-10 py-5 bg-white text-black rounded-full font-bold hover:bg-black hover:text-white transition-all">
            Initiate Contact
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Framework;
