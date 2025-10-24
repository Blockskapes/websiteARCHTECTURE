import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import Card from '../components/Card';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';

const services: { title: string; icon: React.ReactNode }[] = [
    { title: 'Interior & Exterior Design', icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg> },
    { title: '3D Visualization', icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg> },
    { title: 'Architectural Drawing', icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg> },
    { title: 'Renovation & Remodeling', icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 2v6h6M21.5 22v-6h-6"/><path d="M22 11.5A10 10 0 0 0 3.5 12.5"/><path d="M2 12.5a10 10 0 0 0 18.5-1"/></svg> },
    { title: 'Project Consultation', icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg> },
    { title: 'Sustainable Building', icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"></path><path d="M12 7l-1 4h2l-1 4"></path></svg> },
];

const featuredProjects = projects.slice(0, 4);

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1920&auto=format&fit=crop',
    title: 'Sustainable Futures by Design.',
    subtitle: 'Our commitment to green building principles ensures a better tomorrow, today.',
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1920&auto=format&fit=crop',
    title: 'Spaces That Inspire Living.',
    subtitle: 'Designing residential havens that are functional, beautiful, and uniquely yours.',
  },
  {
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1920&auto=format&fit=crop',
    title: 'Innovation in Every Detail.',
    subtitle: 'We craft architecture that blends cutting-edge technology with timeless aesthetics.',
  },
];

const HeroSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 7000); // Change slide every 7 seconds
        return () => clearInterval(interval);
    }, []);

    const goToSlide = (index: number) => {
        setActiveIndex(index);
    };

    return (
        <div className="relative h-screen text-white text-center overflow-hidden">
            <div className="absolute inset-0">
                <AnimatePresence initial={false}>
                    <motion.img
                        key={activeIndex}
                        src={slides[activeIndex].image}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: 'easeInOut' }}
                        className="w-full h-full object-cover ken-burns"
                        alt="Hero background"
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
            </div>
            
            <div className="relative z-20 flex flex-col items-center justify-center h-full p-6">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.8, ease: 'easeInOut' }}
                        className="flex flex-col items-center"
                    >
                        <h1 className="font-poppins text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight">
                            {slides[activeIndex].title}
                        </h1>
                        <p className="font-lora text-xl md:text-2xl max-w-4xl mx-auto mt-8">
                            {slides[activeIndex].subtitle}
                        </p>
                    </motion.div>
                </AnimatePresence>
                
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <Link to="/portfolio" className="bg-emerald-500 text-white font-montserrat uppercase tracking-wider text-base font-bold py-4 px-10 rounded-full hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                        View Our Work
                    </Link>
                    <Link to="/contact" className="bg-transparent border-2 border-white text-white font-montserrat uppercase tracking-wider text-base font-bold py-4 px-10 rounded-full hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105">
                        Book a Consultation
                    </Link>
                </motion.div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-3 h-3 rounded-full transition-colors duration-300 ${activeIndex === index ? 'bg-white' : 'bg-white/50 hover:bg-white/75'}`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

const PhilosophySection = () => {
    const principles = [
        {
            title: "Innovation & Creativity",
            description: "Every project is a unique canvas. We push creative boundaries to deliver bespoke designs that are both inspiring and timeless.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2v4"></path><path d="m16.2 3.8 2.8-2.8"></path><path d="M18 12h4"></path><path d="m16.2 20.2 2.8 2.8"></path><path d="M12 18v4"></path><path d="m7.8 20.2-2.8 2.8"></path><path d="M6 12H2"></path><path d="m7.8 3.8-2.8-2.8"></path></svg>
        },
        {
            title: "Sustainable Design",
            description: "We are committed to eco-friendly practices, creating energy-efficient and environmentally responsible architecture for a greener future.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M9.5 16s.5-2.5 3-4.5c2.5-2 3-4.5 3-4.5s-.5 2.5-3 4.5c-2.5 2-3 4.5-3 4.5z"></path></svg>
        },
        {
            title: "Precision in Execution",
            description: "From initial sketches to final construction, our meticulous attention to detail ensures flawless execution and enduring quality.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
        }
    ];

    return (
        <AnimatedSection className="py-24">
            <div className="container mx-auto px-6">
                <h2 className="font-poppins text-5xl font-extrabold text-center mb-20 text-slate-800 dark:text-white">Our Design Philosophy</h2>
                <div className="grid md:grid-cols-3 gap-12 text-center">
                    {principles.map((principle) => (
                        <div key={principle.title} className="flex flex-col items-center">
                            <div className="flex items-center justify-center h-20 w-20 mx-auto mb-6 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full">
                                {principle.icon}
                            </div>
                            <h3 className="font-montserrat text-2xl font-bold text-slate-800 dark:text-white mb-3">{principle.title}</h3>
                            <p className="font-lora text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                                {principle.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </AnimatedSection>
    );
};

const HomePage = () => {
    return (
        <div className="text-slate-800 dark:text-slate-200">
            <HeroSection />

            <AnimatedSection className="py-24 bg-slate-50 dark:bg-slate-950/50">
                <div className="container mx-auto px-6 text-center">
                    <p className="font-lora text-3xl md:text-4xl max-w-5xl mx-auto leading-relaxed text-slate-700 dark:text-slate-300">
                        “We create spaces that are meaningful, functional, and beautiful — merging creativity with construction precision.”
                    </p>
                    <Link to="/about" className="mt-10 inline-block font-montserrat text-emerald-500 dark:text-emerald-400 font-bold tracking-wider hover:underline text-lg">
                        Learn More →
                    </Link>
                </div>
            </AnimatedSection>
            
            <AnimatedSection className="py-24">
                <div className="container mx-auto px-6">
                    <h2 className="font-poppins text-5xl font-extrabold text-center mb-16">Our Services</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="text-center p-6 bg-slate-50 dark:bg-slate-800/50 rounded-lg group transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                                <div className="flex items-center justify-center h-16 w-16 mx-auto mb-4 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full transition-all duration-300 group-hover:scale-110">
                                    {service.icon}
                                </div>
                                <h3 className="font-montserrat text-xl font-bold text-slate-700 dark:text-slate-200">{service.title}</h3>
                            </div>
                        ))}
                    </div>
                     <div className="text-center mt-16">
                        <Link to="/services" className="bg-emerald-500 text-white font-montserrat uppercase tracking-wider text-sm font-bold py-4 px-10 rounded-full hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105">
                            Explore All Services
                        </Link>
                    </div>
                </div>
            </AnimatedSection>

            <AnimatedSection className="py-24 bg-slate-50 dark:bg-slate-950/50">
                <div className="container mx-auto px-6">
                    <h2 className="font-poppins text-5xl font-extrabold text-center mb-16">Featured Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProjects.map((project) => (
                            <Card
                                key={project.id}
                                link={`/portfolio/${project.id}`}
                                imageUrl={project.imageUrls[0]}
                                title={project.title}
                                subtitle={project.category}
                                actionText="View Project"
                                imageHeightClass="h-80"
                            />
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            <div className="py-32 bg-fixed bg-cover bg-center text-white text-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1593224552458-3914a5a52648?q=80&w=1920&auto=format&fit=crop')"}}>
                 <div className="bg-black/60 py-20">
                    <AnimatedSection>
                        <div className="container mx-auto px-6">
                            <p className="font-lora text-5xl max-w-5xl mx-auto leading-relaxed">
                                “The future of design is sustainable. Every project we undertake respects nature, energy, and people.”
                            </p>
                        </div>
                    </AnimatedSection>
                 </div>
            </div>

            <PhilosophySection />
            
            <AnimatedSection className="py-24 bg-emerald-600 text-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="font-poppins text-5xl font-extrabold mb-8">Let’s Build Something Extraordinary.</h2>
                    <Link to="/contact" className="bg-white text-emerald-600 font-montserrat uppercase tracking-wider text-base font-bold py-4 px-10 rounded-full hover:bg-slate-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                        Book Consultation
                    </Link>
                </div>
            </AnimatedSection>
        </div>
    );
};

export default HomePage;