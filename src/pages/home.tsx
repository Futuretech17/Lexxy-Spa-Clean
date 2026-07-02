import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Clock, ArrowRight, Menu, X } from "lucide-react";

// WhatsApp Link
const WA_LINK = "https://wa.me/254740000555";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-[100dvh] w-full flex flex-col overflow-x-hidden selection:bg-primary/20">
      
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? "bg-background/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="font-serif text-2xl tracking-widest text-foreground uppercase">Lexxy</a>
          
          <div className="hidden md:flex gap-10 items-center">
            <a href="#services" className="text-sm uppercase tracking-widest hover:text-primary transition-colors">Services</a>
            <a href="#ambiance" className="text-sm uppercase tracking-widest hover:text-primary transition-colors">Ambiance</a>
            <a href="#contact" className="text-sm uppercase tracking-widest hover:text-primary transition-colors">Contact</a>
            <a 
              href={WA_LINK} 
              target="_blank" 
              rel="noreferrer"
              className="px-6 py-3 border border-foreground/20 hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-300 text-sm uppercase tracking-widest"
            >
              Book Now
            </a>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col justify-center items-center"
          >
            <button 
              className="absolute top-6 right-6"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col gap-8 text-center">
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="font-serif text-3xl">Services</a>
              <a href="#ambiance" onClick={() => setMobileMenuOpen(false)} className="font-serif text-3xl">Ambiance</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="font-serif text-3xl">Contact</a>
              <a 
                href={WA_LINK} 
                target="_blank" 
                rel="noreferrer"
                className="mt-8 px-8 py-4 bg-foreground text-background uppercase tracking-widest text-sm"
              >
                Book Your Session
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-spa.jpg`}
            alt="Luxury Spa Room" 
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-primary font-semibold tracking-[0.3em] uppercase text-xs md:text-sm mb-6"
          >
            Westlands, Nairobi
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground max-w-4xl leading-tight mb-8"
          >
            A Sanctuary of <br/><span className="italic font-light">Serenity</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-foreground/80 max-w-lg mb-12 text-lg font-light leading-relaxed"
          >
            Step into Lexxy Luxury Massage Spa & Grooming Lounge. Where silence is a luxury and every touch is intentional.
          </motion.p>
          <motion.a 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 bg-primary text-primary-foreground px-8 py-4 hover:bg-foreground hover:text-background transition-all duration-500 uppercase tracking-widest text-sm"
          >
            Book a Session
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
          </motion.a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-background relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            
            <div className="md:w-1/3 sticky top-32">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="font-serif text-4xl md:text-5xl mb-6">Our Treatments</h2>
                <p className="text-foreground/70 font-light mb-8 leading-relaxed">
                  Discover our curated selection of therapeutic massages, designed to melt away tension and restore your natural harmony.
                </p>
                <div className="hidden md:block w-px h-32 bg-primary/30 ml-4"></div>
              </motion.div>
            </div>

            <div className="md:w-2/3 flex flex-col gap-10">
              {[
                { name: "Swedish Massage", price: "3,000", desc: "Gentle flowing strokes to ease muscle tension and improve circulation." },
                { name: "Deep Tissue Massage", price: "4,000", desc: "Firm pressure targeting deeper layers of muscle and connective tissue." },
                { name: "Hot Stone Massage", price: "5,000", desc: "Smooth, heated stones melt away tension and calm the nervous system." },
                { name: "Sports Massage", price: "5,000", desc: "Tailored for active individuals to enhance flexibility and prevent injury." },
                { name: "Aromatherapy Massage", price: "6,000", desc: "Therapeutic essential oils combined with expert touch for holistic healing." },
                { name: "Couples Massage", price: "8,000", desc: "Share a tranquil experience side-by-side in our dedicated couples suite." },
              ].map((service, index) => (
                <motion.div 
                  key={service.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group cursor-pointer border-b border-border pb-8"
                >
                  <div className="flex justify-between items-end mb-2">
                    <h3 className="font-serif text-2xl group-hover:text-primary transition-colors">{service.name}</h3>
                    <span className="font-light tracking-widest text-sm">KES {service.price}</span>
                  </div>
                  <p className="text-foreground/60 font-light text-sm max-w-md">{service.desc}</p>
                </motion.div>
              ))}

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mt-8 p-8 bg-secondary/30 border border-secondary"
              >
                <h4 className="font-serif text-xl mb-2">Also Available</h4>
                <p className="text-foreground/70 font-light text-sm">
                  Complete your experience with our premium grooming services, including bespoke haircuts and rejuvenating body treatments.
                </p>
                <a 
                  href={WA_LINK} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-block mt-6 text-sm uppercase tracking-widest border-b border-foreground pb-1 hover:text-primary hover:border-primary transition-colors"
                >
                  Inquire via WhatsApp
                </a>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Ambiance Section */}
      <section id="ambiance" className="py-32 bg-secondary/20 relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="md:w-1/2 relative aspect-[4/5] w-full max-w-md mx-auto"
            >
              <img 
                src={`${import.meta.env.BASE_URL}images/spa-ambiance.jpg`}
                alt="Spa Ambiance" 
                className="w-full h-full object-cover"
              />
              <div className="absolute -bottom-8 -right-8 w-48 h-64 bg-primary/10 -z-10 hidden md:block"></div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2"
            >
              <span className="text-primary tracking-[0.3em] uppercase text-xs font-semibold mb-4 block">The Experience</span>
              <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">Unhurried. Refined. <br/>Utterly Calming.</h2>
              <p className="text-foreground/80 font-light mb-6 leading-relaxed">
                Lexxy is designed to be an oasis amidst the vibrant energy of Nairobi. From the moment you arrive, the scent of warm oils, the glow of candlelight, and the soothing palette of our interiors signal that it is time to let go.
              </p>
              <p className="text-foreground/80 font-light mb-10 leading-relaxed">
                Our expert therapists are dedicated to providing a bespoke experience, tailoring every treatment to your specific needs.
              </p>
              <a 
                href={WA_LINK} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 border border-foreground hover:bg-foreground hover:text-background transition-all uppercase tracking-widest text-sm"
              >
                Experience Lexxy
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image break */}
      <section className="h-[60vh] w-full relative">
        <motion.img 
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5 }}
          src={`${import.meta.env.BASE_URL}images/massage-detail.jpg`}
          alt="Massage Detail" 
          className="w-full h-full object-cover"
        />
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-foreground text-background relative">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-serif text-4xl md:text-6xl mb-16 text-card">Visit Our Sanctuary</h2>
            
            <div className="grid md:grid-cols-3 gap-12 text-card/80">
              <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 mb-4 text-primary" strokeWidth={1.5} />
                <h3 className="font-serif text-xl mb-2 text-card">Location</h3>
                <p className="font-light text-sm">Azure, Pride Inn<br/>Lantana Rd, Westlands<br/>Nairobi, Kenya</p>
              </div>
              
              <div className="flex flex-col items-center">
                <Phone className="w-8 h-8 mb-4 text-primary" strokeWidth={1.5} />
                <h3 className="font-serif text-xl mb-2 text-card">Contact</h3>
                <p className="font-light text-sm mb-4">0740 000555</p>
                <a 
                  href={WA_LINK} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-primary hover:text-card transition-colors text-sm uppercase tracking-widest border-b border-primary/30 pb-1 hover:border-card"
                >
                  WhatsApp Us
                </a>
              </div>
              
              <div className="flex flex-col items-center">
                <Clock className="w-8 h-8 mb-4 text-primary" strokeWidth={1.5} />
                <h3 className="font-serif text-xl mb-2 text-card">Hours</h3>
                <p className="font-light text-sm">Open 24 Hours<br/>Monday to Sunday</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-12 border-t border-border">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-2xl tracking-widest text-foreground uppercase">Lexxy</div>
          <p className="text-foreground/50 text-sm font-light">
            © {new Date().getFullYear()} Lexxy Luxury Massage Spa & Grooming Lounge. All rights reserved.
          </p>
          <div className="flex gap-6">
             <a href="#services" className="text-xs uppercase tracking-widest text-foreground/50 hover:text-primary transition-colors">Services</a>
             <a href="#contact" className="text-xs uppercase tracking-widest text-foreground/50 hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
