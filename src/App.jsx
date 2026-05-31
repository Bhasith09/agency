import React, { useState, useEffect, useRef } from 'react';
import { 
  Layers, ArrowRight, Monitor, Database, Bot, 
  Zap, Tag, Headphones, Mail, MessageCircle 
} from 'lucide-react';

// Reusable Scroll-Reveal Wrapper Component
function AnimatedSection({ children, className = "", delay = "delay-0" }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        // Trigger animation when section enters 10% of the viewport
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(domRef.current); // Animate once, don't repeat on scroll up
        }
      });
    }, { threshold: 0.1 });

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);
    
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${delay} ${
        isVisible 
          ? 'opacity-100 translate-y-0 blur-none scale-100' 
          : 'opacity-0 translate-y-16 blur-sm scale-[0.98]'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Trigger entrance animations right after mounting
    const timer = setTimeout(() => setLoaded(true), 100);
    
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="antialiased selection:bg-purple-500 selection:text-white relative min-h-screen font-sans bg-[#050505] text-white overflow-x-hidden">
      
      {/* Background Ambient Glows with subtle pulse scaling */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[#8b5cf6] blur-[120px] opacity-25 pointer-events-none animate-pulse duration-[8s]" />
      <div className="absolute top-[40%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#3b82f6] blur-[120px] opacity-15 pointer-events-none animate-pulse duration-[10s]" />
      <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] rounded-full bg-[#8b5cf6] blur-[120px] opacity-20 pointer-events-none" />

      {/* Navbar Layout */}
      <nav className={`fixed w-full z-50 transition-all duration-500 py-4 ${isScrolled ? 'bg-[#0a0a0a]/90 border-b border-white/5 backdrop-blur-md shadow-lg shadow-black/50' : 'bg-transparent border-b border-transparent'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold tracking-tighter flex items-center gap-2 text-white group">
            <Layers className="text-[#3b82f6] group-hover:rotate-180 transition-transform duration-500" />
            Nexus<span className="text-white/60 group-hover:text-white transition-colors">Tech</span>
          </a>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-white/70">
            <a href="#services" className="hover:text-white relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-white after:transition-all transition-colors py-1">Services</a>
            <a href="#why-us" className="hover:text-white relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-white after:transition-all transition-colors py-1">Why Us</a>
            <a href="#portfolio" className="hover:text-white relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-white after:transition-all transition-colors py-1">Portfolio</a>
            <a href="#pricing" className="hover:text-white relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-white after:transition-all transition-colors py-1">Pricing</a>
          </div>
          <a href="#contact" className="hidden md:inline-block bg-white text-black px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-gray-200 hover:scale-105 active:scale-95 transition-all">
            Get Consultation
          </a>
        </div>
      </nav>

      {/* Hero Section (Staggered On-Load Animations) */}
      <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32 px-6 flex flex-col items-center text-center">
        {/* Tagline Badge Reveal */}
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-white/10 text-sm font-medium text-[#8b5cf6] mb-8 transition-all duration-700 transform ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8b5cf6] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8b5cf6]"></span>
          </span>
          Accepting New Global Clients
        </div>
        
        {/* Main Heading Reveal */}
        <h1 className={`text-4xl md:text-7xl font-extrabold tracking-tight max-w-5xl leading-[1.1] mb-6 text-white transition-all duration-1000 delay-200 transform ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 blur-sm'}`}>
          We Build Websites, Software & <br className="hidden md:block"/>
          <span className="text-gradient">AI Systems That Grow Your Business</span>
        </h1>
        
        {/* Subtitle Paragraph Reveal */}
        <p className={`text-base md:text-xl text-white/60 max-w-2xl mb-10 transition-all duration-1000 delay-400 transform ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Helping small and medium businesses go digital with cutting-edge automation, AI assistants, and bespoke software solutions.
        </p>
        
        {/* Interactive CTA Buttons Reveal */}
        <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-600 transform ${loaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'}`}>
          <a href="#contact" className="bg-gradient-primary hover:opacity-90 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 shadow-[0_0_30px_-5px_rgba(139,92,246,0.5)] hover:shadow-[0_0_35px_0px_rgba(139,92,246,0.7)] hover:scale-105 active:scale-95 transition-all duration-300">
            Get Free Consultation <ArrowRight className="w-4 h-4 animate-bounce-horizontal" />
          </a>
          <a href="#portfolio" className="glass hover:bg-white/10 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all duration-300">
            View Our Work
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 relative z-10">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Our Expertise</h2>
            <p className="text-white/60">Comprehensive digital solutions engineered for growth.</p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <AnimatedSection delay="delay-100" className="glass-card p-8 rounded-2xl group hover:-translate-y-2 hover:border-blue-500/30 hover:bg-white/[0.04] transition-all duration-500">
              <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-500">
                <Monitor className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Website Development</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">High-performance, SEO-optimized websites for restaurants, clinics, retail shops, and service providers tailored to convert visitors into customers.</p>
              <a href="#contact" className="text-blue-400 text-sm font-semibold hover:text-blue-300 flex items-center gap-2 group-hover:translate-x-1 transition-transform">Learn more <ArrowRight className="w-4 h-4" /></a>
            </AnimatedSection>

            {/* Card 2 */}
            <AnimatedSection delay="delay-200" className="glass-card p-8 rounded-2xl group hover:-translate-y-2 hover:border-purple-500/30 hover:bg-white/[0.04] transition-all duration-500">
              <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6 border border-purple-500/20 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-500">
                <Database className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Software Solutions</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">Custom billing systems, inventory management, CRM tools, and real-time dashboards designed specifically for your operational workflows.</p>
              <a href="#contact" className="text-purple-400 text-sm font-semibold hover:text-purple-300 flex items-center gap-2 group-hover:translate-x-1 transition-transform">Learn more <ArrowRight className="w-4 h-4" /></a>
            </AnimatedSection>

            {/* Card 3 */}
            <AnimatedSection delay="delay-300" className="glass-card p-8 rounded-2xl group hover:-translate-y-2 hover:border-emerald-500/30 hover:bg-white/[0.04] transition-all duration-500">
              <div className="w-14 h-14 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 border border-emerald-500/20 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-500">
                <Bot className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">AI Automation Systems</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">Intelligent chatbots, AI business assistants, and automated workflow triggers that save you hundreds of hours and reduce manual errors.</p>
              <a href="#contact" className="text-emerald-400 text-sm font-semibold hover:text-emerald-300 flex items-center gap-2 group-hover:translate-x-1 transition-transform">Learn more <ArrowRight className="w-4 h-4" /></a>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-24 px-6 border-y border-white/5 bg-[#080808]">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-16">
          <AnimatedSection className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Why Partner With Us?</h2>
            <p className="text-white/60 mb-10 text-lg">We don't just write code; we build scalable digital infrastructure for modern businesses. Here is why industry leaders trust us.</p>
            
            <ul className="space-y-6">
              {[
                { icon: <Zap className="w-4 h-4" />, title: "Fast Delivery", desc: "Rapid prototyping and agile development to get you to market faster." },
                { icon: <Tag className="w-4 h-4" />, title: "Affordable Pricing", desc: "Enterprise-grade technology scaled and priced for SMBs." },
                { icon: <Bot className="w-4 h-4" />, title: "AI-Powered Solutions", desc: "Future-proofing your business with the latest in machine learning." },
                { icon: <Headphones className="w-4 h-4" />, title: "24/7 Support", desc: "We provide continuous maintenance and round-the-clock assistance." }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 group">
                  <div className="mt-1 w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 text-[#8b5cf6] group-hover:bg-[#8b5cf6] group-hover:text-white transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-white group-hover:text-purple-400 transition-colors">{item.title}</h4>
                    <p className="text-white/50 text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </AnimatedSection>
          
          <AnimatedSection delay="delay-300" className="w-full lg:w-1/2 relative">
             <div className="glass p-6 rounded-2xl relative z-10 border border-white/10 shadow-2xl bg-[#0a0a0a]/50 hover:scale-[1.02] transition-transform duration-500">
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="text-xs text-white/40 font-mono">dashboard.ai</div>
                </div>
                <div className="space-y-4">
                    <div className="h-8 bg-white/5 rounded w-1/3 animate-pulse"></div>
                    <div className="flex gap-4">
                        <div className="h-24 bg-purple-500/10 border border-purple-500/20 rounded w-1/2 animate-pulse"></div>
                        <div className="h-24 bg-blue-500/10 border border-blue-500/20 rounded w-1/2 animate-pulse delay-75"></div>
                    </div>
                    <div className="h-32 bg-white/5 rounded w-full mt-4 animate-pulse delay-150"></div>
                </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 px-6 relative z-10">
        <div className="container mx-auto">
          <AnimatedSection className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Featured Projects</h2>
            <p className="text-white/60">A glimpse into systems we've deployed for our clients.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project 1 */}
            <AnimatedSection delay="delay-100" className="group relative overflow-hidden rounded-2xl glass-card hover:border-white/20 transition-all duration-500">
              <div className="h-48 bg-[#111] p-6 flex items-end justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-transparent group-hover:scale-110 transition-transform duration-700"></div>
                <div className="w-full h-full bg-[#161616] rounded-t-xl border border-white/10 p-4 transition-transform duration-500 group-hover:translate-y-2">
                  <div className="h-3 bg-white/20 rounded w-1/4 mb-2"></div>
                  <div className="h-2 bg-white/10 rounded w-full mb-1"></div>
                  <div className="h-2 bg-white/10 rounded w-5/6"></div>
                </div>
              </div>
              <div className="p-6 relative z-10 bg-[#050505]/80 backdrop-blur-sm">
                <p className="text-xs text-blue-400 font-bold tracking-wider uppercase mb-2">Retail & Hospitality</p>
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">Restaurant Billing System</h3>
                <p className="text-sm text-white/50">Cloud-based POS and table management software with real-time inventory deduction.</p>
              </div>
            </AnimatedSection>

            {/* Project 2 */}
            <AnimatedSection delay="delay-200" className="group relative overflow-hidden rounded-2xl glass-card hover:border-white/20 transition-all duration-500">
              <div className="h-48 bg-[#111] p-6 flex items-end justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-transparent group-hover:scale-110 transition-transform duration-700"></div>
                <div className="w-full h-full bg-[#161616] rounded-t-xl border border-white/10 p-4 flex flex-col justify-end transition-transform duration-500 group-hover:translate-y-2">
                  <div className="self-end bg-purple-500/20 text-purple-300 text-[11px] px-3 py-1 rounded-lg mb-2 animate-bounce">Hello! How can I assist your business today?</div>
                </div>
              </div>
              <div className="p-6 relative z-10 bg-[#050505]/80 backdrop-blur-sm">
                <p className="text-xs text-purple-400 font-bold tracking-wider uppercase mb-2">AI Solutions</p>
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-purple-400 transition-colors">AI Chatbot Assistant</h3>
                <p className="text-sm text-white/50">GPT-powered customer support bot trained on client data for automated 24/7 bookings.</p>
              </div>
            </AnimatedSection>

            {/* Project 3 */}
            <AnimatedSection delay="delay-100" className="group relative overflow-hidden rounded-2xl glass-card hover:border-white/20 transition-all duration-500">
              <div className="h-48 bg-[#111] p-6 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-transparent group-hover:scale-110 transition-transform duration-700"></div>
                <div className="grid grid-cols-3 gap-2 w-full px-4 transition-transform duration-500 group-hover:scale-105">
                  <div className="h-12 bg-white/5 rounded border border-white/10"></div>
                  <div className="h-12 bg-white/5 rounded border border-white/10 col-span-2"></div>
                </div>
              </div>
              <div className="p-6 relative z-10 bg-[#050505]/80 backdrop-blur-sm">
                <p className="text-xs text-blue-400 font-bold tracking-wider uppercase mb-2">Enterprise Software</p>
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">Business Management Dashboard</h3>
                <p className="text-sm text-white/50">Centralized analytics hub combining data from sales, marketing, and operations.</p>
              </div>
            </AnimatedSection>

            {/* Project 4 */}
            <AnimatedSection delay="delay-200" className="group relative overflow-hidden rounded-2xl glass-card hover:border-white/20 transition-all duration-500">
              <div className="h-48 bg-[#111] p-6 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-transparent group-hover:scale-110 transition-transform duration-700"></div>
                <div className="w-full flex items-end gap-2 h-16 px-4">
                  <div className="w-1/4 bg-purple-500/20 border border-purple-500/30 h-1/2 rounded-t transition-all duration-500 group-hover:h-full"></div>
                  <div className="w-1/4 bg-purple-500/40 border border-purple-500/40 h-3/4 rounded-t transition-all duration-500 group-hover:h-1/2"></div>
                  <div className="w-1/4 bg-purple-500/60 border border-purple-500/50 h-full rounded-t transition-all duration-500 group-hover:h-2/3"></div>
                </div>
              </div>
              <div className="p-6 relative z-10 bg-[#050505]/80 backdrop-blur-sm">
                <p className="text-xs text-purple-400 font-bold tracking-wider uppercase mb-2">Logistics</p>
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-purple-400 transition-colors">Smart Inventory System</h3>
                <p className="text-sm text-white/50">Predictive inventory tracking with automated alert triggers for stock restock requests.</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 border-y border-white/5 bg-[#080808]">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Transparent Pricing</h2>
            <p className="text-white/60">Start scaling your business with predictable monthly costs.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Plan 1 */}
            <AnimatedSection delay="delay-100" className="glass-card rounded-2xl p-8 flex flex-col hover:border-white/20 transition-all duration-500">
              <h3 className="text-lg font-medium text-white/80 mb-2">Basic</h3>
              <div className="text-4xl font-bold mb-6 text-white">₹499<span className="text-sm text-white/40 font-normal">/month</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                {["5-Page Static Website", "Mobile Responsive Design", "Basic SEO Optimization", "Standard Support (Email)"].map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-white/70">
                    <svg className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="w-full block text-center py-3 rounded-lg border border-white/20 hover:bg-white/5 transition-colors font-semibold text-sm text-white">Get Started</a>
            </AnimatedSection>

            {/* Plan 2 */}
            <AnimatedSection delay="delay-200" className="glass-card rounded-2xl p-8 flex flex-col relative border-purple-500/50 shadow-[0_0_30px_-10px_rgba(139,92,246,0.3)] md:-translate-y-4 bg-white/[0.04] hover:scale-[1.02] transition-all duration-500">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-primary text-xs font-bold px-3 py-1 rounded-full text-white tracking-wide">MOST POPULAR</div>
              <h3 className="text-lg font-medium text-white/80 mb-2">Standard</h3>
              <div className="text-4xl font-bold mb-6 text-white">₹999<span className="text-sm text-white/40 font-normal">/month</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                {["Dynamic CMS Website", "Simple CRM/Billing Integration", "Basic AI Chatbot Setup", "Advanced SEO & Analytics", "Priority WhatsApp Support"].map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-white/70">
                    <svg className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="w-full block text-center py-3 rounded-lg bg-gradient-primary hover:opacity-90 transition-opacity font-semibold text-sm text-white shadow-lg shadow-purple-600/20">Get Started</a>
            </AnimatedSection>

            {/* Plan 3 */}
            <AnimatedSection delay="delay-300" className="glass-card rounded-2xl p-8 flex flex-col hover:border-white/20 transition-all duration-500">
              <h3 className="text-lg font-medium text-white/80 mb-2">Premium</h3>
              <div className="text-4xl font-bold mb-6 text-white">₹1999<span className="text-sm text-white/40 font-normal">/month</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                {["Custom Web Application", "Full Automation Workflows", "Custom Trained AI Assistant", "Custom Business Dashboard", "24/7 Dedicated Support"].map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-white/70">
                    <svg className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="w-full block text-center py-3 rounded-lg border border-white/20 hover:bg-white/5 transition-colors font-semibold text-sm text-white">Contact Sales</a>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-24 px-6 relative z-10">
        <div className="container mx-auto max-w-5xl">
          <AnimatedSection className="glass-card rounded-3xl p-1 overflow-hidden shadow-2xl shadow-purple-900/10">
            <div className="grid grid-cols-1 lg:grid-cols-2 bg-[#0a0a0a] rounded-[22px] overflow-hidden">
              <div className="p-10 lg:p-12 bg-gradient-to-br from-white/5 to-transparent border-r border-white/5">
                <h2 className="text-3xl font-bold mb-2 text-white">Let's Build Together.</h2>
                <p className="text-white/60 mb-10 text-sm">Fill out the form and our team will get back to you within 24 hours.</p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all"><Mail className="w-5 h-5"/></div>
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-wider">Email Us</p>
                      <p className="font-medium text-sm text-white">hello@nexustech.agency</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-green-400 group-hover:scale-110 group-hover:bg-green-500/20 transition-all"><MessageCircle className="w-5 h-5"/></div>
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-wider">WhatsApp</p>
                      <p className="font-medium text-sm text-white">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-10 lg:p-12">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-1">Full Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#8b5cf6] focus:bg-white/[0.08] transition-all text-white" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-1">Email Address</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#8b5cf6] focus:bg-white/[0.08] transition-all text-white" placeholder="john@company.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-1">How can we help?</label>
                    <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#8b5cf6] focus:bg-white/[0.08] transition-all resize-none text-white" placeholder="Tell us about your project..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-white text-black font-semibold rounded-lg px-4 py-3 hover:bg-gray-200 active:scale-98 transition-all mt-2 text-sm shadow-xl">Send Message</button>
                </form>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer Element */}
      <footer className="py-8 border-t border-white/5 text-center text-sm text-white/40 relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-bold text-white/80">
            <Layers className="w-5 h-5 text-[#3b82f6]" /> NexusTech
          </div>
          <p>&copy; 2026 NexusTech Agency. All rights reserved.</p>
          <div className="flex gap-4 text-white/50">
            <a href="#" className="hover:text-white hover:scale-110 transition-all">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" className="hover:text-white hover:scale-110 transition-all">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg>
            </a>
            <a href="#" className="hover:text-white hover:scale-110 transition-all">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.48,0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.024A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.293 2.747-1.024 2.747-1.024.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" /></svg>
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Action WhatsApp */}
      <a href="https://wa.me/15551234567" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-[0_4px_20px_rgba(34,197,94,0.4)] hover:scale-110 active:scale-90 transition-all z-50 animate-bounce delay-1000">
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}