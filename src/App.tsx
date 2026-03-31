import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { Home, Calendar, Phone, MessageCircle, Star, CheckCircle2, ChevronRight, Menu, X, Scissors, Sparkles, Eye, User, Droplet, MapPin, Clock, Mail, ArrowUp, ArrowRight, Play } from "lucide-react";
import { ReactCompareSlider, ReactCompareSliderImage, ReactCompareSliderHandle } from "react-compare-slider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { BlurFade } from "@/components/ui/blur-fade";
import { Particles } from "@/components/ui/particles";
import { Marquee } from "@/components/ui/marquee";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MagneticWrapper = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = e.currentTarget.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      className={className}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ ease: "easeOut", duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

const TiltCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    setRotateX(yPct * 15); // max 7.5 deg
    setRotateY(xPct * -15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ ease: "easeOut", duration: 0.4 }}
      style={{ perspective: 1000, transformStyle: "preserve-3d" }}
      className={`h-full w-full ${className}`}
    >
      <motion.div style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }} className="h-full w-full">
        {children}
      </motion.div>
    </motion.div>
  );
};

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'a' || 
        target.tagName.toLowerCase() === 'button' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-primary-600 rounded-full pointer-events-none z-[100] mix-blend-multiply hidden md:block"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
          scale: isHovering ? 2.5 : 1,
          opacity: mousePosition.x === 0 && mousePosition.y === 0 ? 0 : 0.8,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-primary-400 rounded-full pointer-events-none z-[99] hidden md:block"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0 : (mousePosition.x === 0 && mousePosition.y === 0 ? 0 : 0.5),
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20, mass: 0.8 }}
      />
    </>
  );
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ ease: "easeOut", duration: 0.3 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 hover:shadow-xl transition-all duration-300 group"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform duration-300" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Navbar = ({ onBookClick }: { onBookClick: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/results', label: 'Results' },
    { path: '/reviews', label: 'Reviews' },
  ];

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4">
      <nav className={`relative flex items-center gap-1 sm:gap-2 px-2 py-1.5 rounded-full border transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-xl shadow-md border-slate-200/60" : "bg-white/60 backdrop-blur-md shadow-sm border-slate-200/40"}`}>
        
        <Link to="/" className="p-2 text-slate-500 hover:text-primary-600 transition-colors rounded-full hover:bg-slate-100/80 relative">
          <Home className="w-4 h-4 sm:w-5 sm:h-5 relative z-10" />
          {location.pathname === '/' && (
            <motion.div layoutId="nav-indicator" className="absolute inset-0 bg-primary-100 rounded-full z-0" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
          )}
        </Link>

        <div className="w-px h-5 bg-slate-200 mx-1"></div>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path} className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-primary-600 hover:bg-slate-100/80 rounded-full transition-colors relative">
              <span className="relative z-10">{link.label}</span>
              {location.pathname === link.path && (
                <motion.div layoutId="nav-indicator" className="absolute inset-0 bg-primary-100 rounded-full z-0" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden md:block w-px h-5 bg-slate-200 mx-1"></div>

        <button onClick={onBookClick} className="hidden md:flex items-center justify-center p-2 text-slate-500 hover:text-primary-600 hover:bg-slate-100/80 rounded-full transition-colors relative group" title="Book Consultation">
          <Calendar className="w-4 h-4 sm:w-5 sm:h-5 relative z-10" />
        </button>

        <button className="md:hidden p-2 text-slate-500 hover:text-primary-600 hover:bg-slate-100/80 rounded-full transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="md:hidden absolute top-full left-1/2 -translate-x-1/2 mt-4 bg-white/95 backdrop-blur-xl border border-slate-200/60 shadow-2xl rounded-2xl p-2 flex flex-col min-w-[200px]"
            >
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} onClick={() => setMobileMenuOpen(false)} className={`text-sm font-medium p-3 rounded-xl transition-colors text-center ${location.pathname === link.path ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50 hover:text-primary-600'}`}>
                  {link.label}
                </Link>
              ))}
              <div className="h-px bg-slate-100 my-1 mx-2"></div>
              <button onClick={() => { setMobileMenuOpen(false); onBookClick(); }} className="flex items-center justify-center gap-2 text-sm font-medium text-white bg-primary-600 p-3 rounded-xl mt-1 hover:bg-primary-700 transition-colors">
                <Calendar className="w-4 h-4" />
                Book Consult
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
};

const Hero = ({ onBookClick }: { onBookClick: () => void }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <Particles
          className="absolute inset-0 z-0"
          quantity={100}
          ease={80}
          color="#0ea5e9"
          refresh
        />
      </motion.div>
      <div className="absolute inset-0 bg-noise pointer-events-none mix-blend-overlay z-0"></div>
      {/* Background Elements */}
      <motion.div style={{ y: y2 }} className="absolute top-0 right-0 -z-10 w-[800px] h-[800px] bg-primary-50 rounded-full blur-3xl opacity-50 translate-x-1/3 -translate-y-1/4"></motion.div>
      <motion.div style={{ y: y1 }} className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-50 -translate-x-1/3 translate-y-1/4"></motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="max-w-2xl">
            <BlurFade inView>
              <Badge variant="secondary" className="mb-6 px-3 py-1 bg-primary-50 text-primary-700 hover:bg-primary-100 border-primary-100/50">
                <Star className="w-3.5 h-3.5 fill-accent-gold text-accent-gold mr-1.5" />
                Board Certified Surgeon
              </Badge>
            </BlurFade>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-slate-900 leading-[1.15] mb-6 tracking-tight flex flex-wrap gap-x-3">
              {["Trusted", "Cosmetic", "&"].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: "easeOut" }}
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
                className="text-primary-600"
              >
                Hair Transplant
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
              >
                Expert
              </motion.span>
            </h1>
            
            <BlurFade inView delay={0.2}>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
                Restoring confidence with natural-looking results, advanced surgical techniques, and a commitment to patient safety and comfort.
              </p>
            </BlurFade>
            
            <BlurFade inView delay={0.3} className="flex flex-col sm:flex-row gap-4">
              <MagneticWrapper>
                <Button onClick={onBookClick} size="lg" className="rounded-full w-full sm:w-auto text-base h-12 px-8 shadow-lg shadow-primary/20 group">
                  Book Consultation
                  <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </MagneticWrapper>
              <MagneticWrapper>
                <Link to="/services">
                  <Button variant="outline" size="lg" className="rounded-full w-full sm:w-auto text-base h-12 px-8">
                    View Services
                  </Button>
                </Link>
              </MagneticWrapper>
            </BlurFade>

            <BlurFade inView delay={0.4} className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
              <div>
                <div className="text-3xl font-heading font-bold text-primary-900 mb-1">15+</div>
                <div className="text-sm text-slate-500 font-medium">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-heading font-bold text-primary-900 mb-1">10k+</div>
                <div className="text-sm text-slate-500 font-medium">Patients Treated</div>
              </div>
              <div>
                <div className="text-3xl font-heading font-bold text-primary-900 mb-1">4.9</div>
                <div className="text-sm text-slate-500 font-medium flex items-center gap-1">
                  <Star className="w-3 h-3 fill-accent-gold text-accent-gold" /> Rating
                </div>
              </div>
            </BlurFade>
          </div>

          <BlurFade inView delay={0.2} className="relative lg:ml-auto">
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 aspect-[4/5] max-w-md mx-auto lg:mx-0 group"
            >
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop" 
                alt="Dr. Vaibhav Shah" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="font-heading font-semibold text-xl tracking-tight">Dr. Vaibhav Shah</div>
                <div className="text-white/80 text-sm font-medium">M.S., M.Ch. (Plastic Surgery)</div>
              </div>
            </motion.div>
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
              transition={{ 
                opacity: { delay: 0.6, duration: 0.5 },
                scale: { delay: 0.6, duration: 0.5 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }
              }}
              className="absolute -bottom-6 -left-6 bg-background/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-border flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-accent-green" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">100% Natural</div>
                <div className="text-xs text-slate-500">Looking Results</div>
              </div>
            </motion.div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
};

const DoctorProfile = ({ onBookClick }: { onBookClick: () => void }) => {
  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise pointer-events-none mix-blend-overlay z-0"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200/60 p-8 lg:p-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Image Column */}
            <div className="lg:col-span-4 relative">
              <BlurFade inView>
                <div className="relative rounded-t-full overflow-hidden border-4 border-primary-100 shadow-lg aspect-[3/4] max-w-sm mx-auto bg-slate-100">
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent z-10"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                  />
                  <motion.img 
                    initial={{ scale: 1.1 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop" 
                    alt="Dr. Vaibhav Shah" 
                    className="w-full h-full object-cover relative z-0"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex justify-center mt-6 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent-gold text-accent-gold" />
                  ))}
                </div>
                <p className="text-center text-sm text-slate-500 mt-2 font-medium">4.9 on Practo (500+ reviews)</p>
              </BlurFade>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-8">
              <BlurFade inView>
                <Badge variant="secondary" className="mb-4 px-3 py-1 bg-primary-100 text-primary-800 hover:bg-primary-200 border-none uppercase tracking-wider text-xs font-bold">
                  Meet Your Surgeon
                </Badge>
                <h2 className="text-4xl sm:text-5xl font-heading font-bold text-slate-900 mb-2 tracking-tight">Dr. Vaibhav Shah</h2>
                <div className="text-xl text-primary-700 font-medium mb-1">Founder & Celebrity Surgeon</div>
                <div className="text-slate-500 mb-6">M.S., M.Ch. (Plastic Surgery) - Gold Medalist</div>
                
                <div className="border-l-4 border-primary-400 pl-6 py-2 mb-8 bg-primary-50/50 rounded-r-xl">
                  <p className="text-lg text-slate-700 italic leading-relaxed">
                    "Every patient deserves nothing less than excellence. My goal is to ensure transformative results while prioritizing safety and satisfaction."
                  </p>
                </div>

                <div className="space-y-4 mb-10">
                  {[
                    "15+ Years in Advanced Hair Restoration & Cosmetic Surgery",
                    "10,000+ Successful Procedures Performed",
                    "Specialist in Complex & Reconstructive Cases",
                    "Trusted by Celebrities & Business Leaders",
                    "Trained 100s of Doctors in Surgical Techniques"
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-6 h-6 text-primary-600 shrink-0" />
                      <span className="text-slate-700 font-medium">{item}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 mb-10">
                  {["Board Certified", "Gold Medalist", "10+ Clinics", "International Member"].map((badge, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.4 + (i * 0.1) }}
                      viewport={{ once: true }}
                      className="px-4 py-2 rounded-full border border-primary-200 text-primary-700 text-sm font-semibold bg-white shadow-sm"
                    >
                      {badge}
                    </motion.div>
                  ))}
                </div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Button onClick={onBookClick} size="lg" className="rounded-full text-base h-14 px-8 shadow-lg shadow-primary/20 group w-full sm:w-auto">
                    Book Free Consultation with Dr. Shah
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </BlurFade>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Scissors className="w-6 h-6 text-primary-600" />,
      title: "Hair Transplant",
      desc: "Advanced FUE & FUT techniques for dense, natural-looking hair restoration with minimal downtime."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-primary-600" />,
      title: "Facelift (Rhytidectomy)",
      desc: "Comprehensive facial rejuvenation to restore youthful contours and smooth deep wrinkles."
    },
    {
      icon: <Eye className="w-6 h-6 text-primary-600" />,
      title: "Eyelid Surgery",
      desc: "Blepharoplasty to remove excess skin and fat, refreshing tired-looking eyes."
    },
    {
      icon: <User className="w-6 h-6 text-primary-600" />,
      title: "Facial Sculpting",
      desc: "Jawline contouring, chin augmentation, and rhinoplasty for balanced facial harmony."
    },
    {
      icon: <Droplet className="w-6 h-6 text-primary-600" />,
      title: "Non-Surgical Treatments",
      desc: "Premium injectables, dermal fillers, and skin rejuvenation for subtle enhancements."
    }
  ];

  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <BlurFade inView>
            <Badge variant="outline" className="mb-4 text-primary-600 border-primary-200 bg-primary-50/50 uppercase tracking-widest text-xs">Our Expertise</Badge>
            <h3 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 mb-6 tracking-tight">Specialized Treatments</h3>
            <p className="text-lg text-muted-foreground">Focused exclusively on facial aesthetics and hair restoration to provide the highest standard of care and results.</p>
          </BlurFade>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <React.Fragment key={index}>
              <BlurFade inView delay={index * 0.1}>
                <TiltCard>
                  <motion.div 
                    whileHover={{ y: -8, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ ease: "easeOut", duration: 0.4 }}
                    className="h-full"
                  >
                    <Card className="h-full group hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 overflow-hidden relative bg-white/50 backdrop-blur-sm">
                      <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      <CardHeader>
                        <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 relative z-10">
                          {React.cloneElement(service.icon, { className: "w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" })}
                        </div>
                        <CardTitle className="text-xl tracking-tight relative z-10 group-hover:text-primary-700 transition-colors duration-300">{service.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base leading-relaxed relative z-10">{service.desc}</CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                </TiltCard>
              </BlurFade>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

const ResultCard = ({ beforeImg, afterImg, title, subtitle, delay }: any) => {
  return (
    <BlurFade inView delay={delay}>
      <TiltCard>
        <motion.div 
          className="group relative rounded-2xl overflow-hidden bg-slate-800 border border-slate-700 shadow-2xl hover:shadow-primary-500/20 transition-all duration-500"
          initial="initial"
          whileHover="hover"
        >
          <div className="aspect-square w-full overflow-hidden relative">
            <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
              <ReactCompareSlider
                handle={
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.2)] group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300">
                    <div className="flex gap-0.5 opacity-80 group-hover:opacity-100 group-hover:gap-1.5 transition-all duration-300">
                      <ChevronLeft className="w-4 h-4 text-white" />
                      <ChevronRight className="w-4 h-4 text-white" />
                    </div>
                  </div>
                }
                itemOne={
                  <div className="relative w-full h-full">
                    <ReactCompareSliderImage src={beforeImg} alt={`Before ${title}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <motion.div 
                      className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase backdrop-blur-md border border-white/10"
                      variants={{ initial: { opacity: 0.8, x: 0 }, hover: { opacity: 1, x: 5 } }}
                    >
                      Before
                    </motion.div>
                  </div>
                }
                itemTwo={
                  <div className="relative w-full h-full">
                    <ReactCompareSliderImage src={afterImg} alt={`After ${title}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <motion.div 
                      className="absolute top-4 right-4 bg-primary-600/90 text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase backdrop-blur-md border border-primary-400/30 shadow-lg shadow-primary-900/50"
                      variants={{ initial: { opacity: 0.8, x: 0 }, hover: { opacity: 1, x: -5 } }}
                    >
                      After
                    </motion.div>
                  </div>
                }
                className="w-full h-full object-cover rounded-t-2xl"
              />
            </div>
          </div>
          <div className="p-6 relative z-10 bg-slate-800 overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 to-primary-400 origin-left"
              variants={{
                initial: { scaleX: 0, opacity: 0 },
                hover: { scaleX: 1, opacity: 1 }
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
            <motion.h4 
              className="text-xl font-heading font-semibold mb-2 text-white"
              variants={{
                initial: { y: 0 },
                hover: { y: -2 }
              }}
              transition={{ duration: 0.3 }}
            >
              {title}
            </motion.h4>
            <motion.p 
              className="text-slate-400 text-sm flex items-center gap-2"
              variants={{
                initial: { opacity: 0.8, x: 0 },
                hover: { opacity: 1, x: 4 }
              }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(14,165,233,0.8)]" />
              {subtitle}
            </motion.p>
          </div>
        </motion.div>
      </TiltCard>
    </BlurFade>
  );
};

const Results = () => {
  return (
    <section id="results" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-noise pointer-events-none opacity-20 mix-blend-overlay"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <BlurFade inView>
              <Badge variant="outline" className="mb-4 text-primary-400 border-primary-400/30 bg-primary-900/50 uppercase tracking-widest text-xs">Real Results</Badge>
              <h3 className="text-3xl sm:text-4xl font-heading font-bold mb-4 tracking-tight">Transformations That Speak</h3>
              <p className="text-slate-400 text-lg">See the natural, life-changing results achieved through our specialized procedures. Drag the slider to compare.</p>
            </BlurFade>
          </div>
          <BlurFade inView delay={0.2}>
            <Button variant="link" className="text-primary-400 hover:text-primary-300 p-0 h-auto font-medium text-base group">
              View Full Gallery <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Button>
          </BlurFade>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <ResultCard 
            beforeImg="https://images.unsplash.com/photo-1517832606299-7ae9b620a186?q=80&w=800&auto=format&fit=crop"
            afterImg="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop"
            title="FUE Hair Transplant"
            subtitle="3,500 Grafts • 8 Months Post-Op"
            delay={0.1}
          />
          <ResultCard 
            beforeImg="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop"
            afterImg="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
            title="Lower Facelift & Neck Lift"
            subtitle="Natural contour restoration • 3 Months Post-Op"
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Rahul M.",
      procedure: "Hair Transplant",
      text: "I was extremely nervous about getting a hair transplant, but Dr. Shah and his team made the entire process seamless. The results are incredibly natural, and my confidence is back. Best decision I've ever made."
    },
    {
      name: "Anita S.",
      procedure: "Facelift",
      text: "Dr. Shah has magic in his hands. He listened to exactly what I wanted—to look refreshed, not 'done'. The recovery was faster than expected, and I look 10 years younger but still entirely like myself."
    },
    {
      name: "Vikram D.",
      procedure: "Jawline Sculpting",
      text: "The level of professionalism and care at this clinic is unmatched. From the honest initial consultation to the post-op care, everything was premium. The results exceeded my expectations."
    },
    {
      name: "Pooja K.",
      procedure: "Non-Surgical Rejuvenation",
      text: "The clinic environment is incredibly soothing, and Dr. Shah's approach is very gentle. I opted for non-surgical treatments and the results are exactly what I wanted—subtle, fresh, and natural."
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-primary-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <BlurFade inView>
            <Badge variant="outline" className="mb-4 text-primary-600 border-primary-200 bg-primary-50/50 uppercase tracking-widest text-xs">Patient Stories</Badge>
            <h3 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 mb-6 tracking-tight">Trusted by Thousands</h3>
          </BlurFade>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee pauseOnHover className="[--duration:40s]">
            {reviews.map((review, index) => (
              <motion.div key={index} whileHover={{ scale: 1.02, y: -5 }} transition={{ ease: "easeOut", duration: 0.3 }} className="mx-2 h-full">
                <TiltCard>
                  <Card className="w-[300px] sm:w-[350px] h-full flex flex-col bg-white/60 backdrop-blur-sm border-border/50 hover:shadow-xl transition-shadow">
                    <CardHeader className="pb-4">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-accent-gold text-accent-gold" />
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <p className="text-muted-foreground italic mb-6 grow text-sm leading-relaxed">"{review.text}"</p>
                      <div>
                        <div className="font-bold text-foreground text-sm">{review.name}</div>
                        <div className="text-xs text-primary font-medium mt-1">{review.procedure}</div>
                      </div>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-primary-50/50"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-primary-50/50"></div>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    { title: "Honest Consultation", desc: "We only recommend procedures that will genuinely benefit you, setting realistic expectations." },
    { title: "Experienced Surgeon", desc: "Over 15 years of dedicated experience in complex facial and hair restoration surgeries." },
    { title: "Transparent Process", desc: "Clear pricing, detailed procedure explanations, and no hidden surprises." },
    { title: "Natural-Looking Results", desc: "Our hallmark is subtlety—enhancing your features without looking 'operated on'." }
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary-900 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-16 flex flex-col justify-center">
              <BlurFade inView>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-8 tracking-tight">Why Choose Our Clinic?</h2>
                <div className="space-y-8">
                  {reasons.map((reason, index) => (
                    <motion.div 
                      key={index} 
                      className="flex gap-4"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true, margin: "-50px" }}
                    >
                      <div className="w-8 h-8 rounded-full bg-primary-800 flex items-center justify-center shrink-0 mt-1">
                        <CheckCircle2 className="w-5 h-5 text-primary-400" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-2">{reason.title}</h4>
                        <p className="text-primary-100/80 leading-relaxed text-sm">{reason.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </BlurFade>
            </div>
            <div className="relative hidden lg:block overflow-hidden">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1600&auto=format&fit=crop" 
                alt="Clinic Interior" 
                className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-transparent pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTA = ({ onBookClick }: { onBookClick: () => void }) => {
  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise pointer-events-none mix-blend-overlay z-0"></div>
      
      {/* Animated Background Blobs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 -z-10 w-[500px] h-[500px] bg-primary-100/50 rounded-full blur-3xl opacity-60 -translate-x-1/2 -translate-y-1/2"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.5, 1],
          x: [0, -50, 0],
          y: [0, -40, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 right-0 -z-10 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl opacity-60 translate-x-1/3 translate-y-1/3"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <BlurFade inView>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-slate-900 mb-6 tracking-tight">Get Your Consultation Today</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">Take the first step towards a more confident you. Schedule your personalized consultation today.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <MagneticWrapper>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button onClick={onBookClick} size="lg" className="rounded-full w-full sm:w-auto text-base h-14 px-8 shadow-lg shadow-primary/20 relative overflow-hidden group">
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                  <Phone className="w-5 h-5 mr-2 relative z-10" />
                  <span className="relative z-10">Book Consult</span>
                </Button>
              </motion.div>
            </MagneticWrapper>
            <MagneticWrapper>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="rounded-full w-full sm:w-auto text-base h-14 px-8 bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-[#25D366]/20 relative overflow-hidden group">
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                    <MessageCircle className="w-5 h-5 mr-2 relative z-10" />
                    <span className="relative z-10">WhatsApp Us</span>
                  </Button>
                </a>
              </motion.div>
            </MagneticWrapper>
          </div>
        </BlurFade>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"
        >
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary-600 rounded flex items-center justify-center text-white font-heading font-bold">
                VS
              </div>
              <span className="font-heading font-semibold text-xl text-white">Dr. Vaibhav Shah</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Premium cosmetic and hair transplant clinic dedicated to delivering natural, transformative results with utmost safety and care.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {[
                { path: '/about', label: 'About Doctor' },
                { path: '/services', label: 'Our Services' },
                { path: '/results', label: 'Before & After' },
                { path: '/reviews', label: 'Patient Reviews' }
              ].map((link, i) => (
                <motion.li 
                  key={link.path}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * i }}
                  viewport={{ once: true }}
                >
                  <Link to={link.path} className="hover:text-primary-400 transition-colors relative group inline-block">
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary-400 transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-4 text-sm">
              {[
                { icon: <MapPin className="w-5 h-5 text-primary-500 shrink-0" />, text: '123 Premium Medical Hub, Elite Avenue, Mumbai, 400001' },
                { icon: <Phone className="w-5 h-5 text-primary-500 shrink-0" />, text: '+91 98765 43210' },
                { icon: <Mail className="w-5 h-5 text-primary-500 shrink-0" />, text: 'contact@drvaibhavshah.com' }
              ].map((item, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * i }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 group"
                >
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <span className="group-hover:text-white transition-colors duration-300">{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Working Hours</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Mon - Fri</span>
                <span>10:00 AM - 7:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Saturday</span>
                <span>10:00 AM - 4:00 PM</span>
              </li>
              <li className="flex justify-between pb-2 text-slate-500">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p>&copy; {new Date().getFullYear()} Dr. Vaibhav Shah Clinic. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

const BookingModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Book a Consultation</DialogTitle>
          <DialogDescription>
            Fill out the form below and our team will get back to you to confirm your appointment.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="John Doe" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" placeholder="john@example.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" type="tel" placeholder="+91 98765 43210" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="datetime">Preferred Date & Time</Label>
            <Input id="datetime" type="datetime-local" required />
          </div>
          <Button type="submit" className="w-full mt-6">Confirm Booking</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const PageHero = ({ title, subtitle }: { title: string, subtitle: string }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <Particles
          className="absolute inset-0 z-0"
          quantity={100}
          ease={80}
          color="#0ea5e9"
          refresh
        />
      </motion.div>
      <div className="absolute inset-0 bg-noise pointer-events-none mix-blend-overlay z-0"></div>
      <motion.div style={{ y: y2 }} className="absolute top-0 right-0 -z-10 w-[800px] h-[800px] bg-primary-50 rounded-full blur-3xl opacity-50 translate-x-1/3 -translate-y-1/4"></motion.div>
      <motion.div style={{ y: y1 }} className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-50 -translate-x-1/3 translate-y-1/4"></motion.div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-slate-900 leading-[1.15] mb-6 tracking-tight flex flex-wrap justify-center gap-x-3">
          {title.split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        
        <BlurFade inView delay={0.4}>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </BlurFade>
      </div>
    </section>
  );
};

const ComparisonTable = ({ onBookClick }: { onBookClick: () => void }) => {
  const features = [
    { name: "Who performs surgery?", us: "100% Doctors Only", them: "Technicians/Nurses", usHighlight: true, themHighlight: false },
    { name: "Performed By", us: "✓ 15+ Years Exp. Surgeon", them: "X Often Technicians", usHighlight: true, themHighlight: true },
    { name: "Technique", us: "Advanced FUE/FUT", them: "Basic FUE", usHighlight: true, themHighlight: false },
    { name: "Graft Survival Rate", us: "95%+", them: "70-85%", usHighlight: true, themHighlight: false },
    { name: "Session Approach", us: "✓ Phased Sessions (Safer)", them: "X Marathon Single Day", usHighlight: true, themHighlight: true },
    { name: "Hairline Design", us: "Custom by Doctor", them: "Template Based", usHighlight: true, themHighlight: false },
    { name: "Hidden Charges", us: "✓ None", them: "X Common", usHighlight: true, themHighlight: true },
    { name: "Post-Surgery Support", us: "Dedicated Care", them: "Limited/Paid", usHighlight: true, themHighlight: false },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <BlurFade inView>
            <h3 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 mb-6 tracking-tight">Our Clinic vs Other Hair Transplant Clinics</h3>
          </BlurFade>
        </div>

        <BlurFade inView delay={0.2}>
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-white">
            <div className="grid grid-cols-3 bg-slate-900 text-white">
              <div className="p-4 sm:p-6 font-semibold text-sm sm:text-base flex items-center">Feature</div>
              <div className="p-4 sm:p-6 font-bold text-sm sm:text-lg bg-primary-600 text-center flex items-center justify-center">Dr. Vaibhav Shah</div>
              <div className="p-4 sm:p-6 font-semibold text-sm sm:text-base text-center flex items-center justify-center">Other Clinics</div>
            </div>
            
            <div className="divide-y divide-slate-100">
              {features.map((feature, idx) => (
                <div key={idx} className="grid grid-cols-3 hover:bg-slate-50 transition-colors">
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-slate-700 font-medium flex items-center">{feature.name}</div>
                  <div className={`p-4 sm:p-6 text-sm sm:text-base text-center font-bold flex items-center justify-center ${feature.usHighlight && feature.us.startsWith('✓') ? 'text-emerald-600' : 'text-primary-600'}`}>
                    {feature.us}
                  </div>
                  <div className={`p-4 sm:p-6 text-sm sm:text-base text-center flex items-center justify-center ${feature.themHighlight && feature.them.startsWith('X') ? 'text-red-500' : 'text-slate-500'}`}>
                    {feature.them}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <Button onClick={onBookClick} size="lg" className="rounded-full text-base h-14 px-8 shadow-lg shadow-primary/20 group">
              Book Free Consultation
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </BlurFade>
      </div>
    </section>
  );
};

const VideoSpotlight = ({ onBookClick }: { onBookClick: () => void }) => {
  const videos = [
    { id: 1, title: "Hair Transplant Journey | Process & Results", thumb: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop" },
    { id: 2, title: "Exclusive Clinic Visit & Patient Experience", thumb: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop" },
    { id: 3, title: "Did My Life Change After Hair Transplant?", thumb: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <BlurFade inView>
            <h3 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 mb-4 tracking-tight">In the Spotlight: Our YouTube Features</h3>
            <p className="text-lg text-slate-600">Get expert insights from our doctors, walk through real procedures, and learn more about hair transplants.</p>
          </BlurFade>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {videos.map((video, idx) => (
            <BlurFade key={video.id} inView delay={idx * 0.1}>
              <motion.div 
                whileHover={{ y: -5 }}
                className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer aspect-video bg-slate-900"
              >
                <img src={video.thumb} alt={video.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-12 bg-red-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-xl">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h4 className="text-white font-medium text-sm line-clamp-2">{video.title}</h4>
                  <div className="text-white/70 text-xs mt-2 flex items-center">
                    Watch on <span className="font-bold ml-1">YouTube</span>
                  </div>
                </div>
              </motion.div>
            </BlurFade>
          ))}
        </div>

        <div className="text-center">
          <BlurFade inView delay={0.3}>
            <Button onClick={onBookClick} size="lg" className="rounded-full text-base h-12 px-8">
              Book A Consultation <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </BlurFade>
        </div>
      </div>
    </section>
  );
};

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const HomePage = ({ onBookClick }: { onBookClick: () => void }) => (
  <PageWrapper>
    <Hero onBookClick={onBookClick} />
    <DoctorProfile onBookClick={onBookClick} />
    <Services />
    <ComparisonTable onBookClick={onBookClick} />
    <Results />
    <Testimonials />
    <VideoSpotlight onBookClick={onBookClick} />
    <WhyChooseUs />
    <CTA onBookClick={onBookClick} />
  </PageWrapper>
);

const AboutPage = ({ onBookClick }: { onBookClick: () => void }) => (
  <PageWrapper>
    <PageHero title="About Dr. Vaibhav Shah" subtitle="Learn more about our board-certified expert and his commitment to excellence in cosmetic and hair transplant surgery." />
    <DoctorProfile onBookClick={onBookClick} />
    <WhyChooseUs />
    <CTA onBookClick={onBookClick} />
  </PageWrapper>
);

const ServicesPage = ({ onBookClick }: { onBookClick: () => void }) => (
  <PageWrapper>
    <PageHero title="Our Services" subtitle="Explore our comprehensive range of advanced cosmetic and hair transplant procedures designed to restore your confidence." />
    <Services />
    <ComparisonTable onBookClick={onBookClick} />
    <CTA onBookClick={onBookClick} />
  </PageWrapper>
);

const ResultsPage = ({ onBookClick }: { onBookClick: () => void }) => (
  <PageWrapper>
    <PageHero title="Patient Results" subtitle="See the transformative impact of our procedures through real patient before and after comparisons." />
    <Results />
    <CTA onBookClick={onBookClick} />
  </PageWrapper>
);

const ReviewsPage = ({ onBookClick }: { onBookClick: () => void }) => (
  <PageWrapper>
    <PageHero title="Patient Reviews" subtitle="Read what our patients have to say about their experience and results with Dr. Vaibhav Shah." />
    <Testimonials />
    <VideoSpotlight onBookClick={onBookClick} />
    <CTA onBookClick={onBookClick} />
  </PageWrapper>
);

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-primary-600 origin-left z-[100]"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

const AppContent = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-primary-200 selection:text-primary-900 cursor-default">
      <ScrollProgress />
      <ScrollToTop />
      <CustomCursor />
      <Navbar onBookClick={() => setIsBookingModalOpen(true)} />
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage onBookClick={() => setIsBookingModalOpen(true)} />} />
            <Route path="/about" element={<AboutPage onBookClick={() => setIsBookingModalOpen(true)} />} />
            <Route path="/services" element={<ServicesPage onBookClick={() => setIsBookingModalOpen(true)} />} />
            <Route path="/results" element={<ResultsPage onBookClick={() => setIsBookingModalOpen(true)} />} />
            <Route path="/reviews" element={<ReviewsPage onBookClick={() => setIsBookingModalOpen(true)} />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
