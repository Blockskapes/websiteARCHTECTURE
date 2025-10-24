
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';
import AnimatedSection from '../components/AnimatedSection';
import Card from '../components/Card';
import { motion, AnimatePresence } from 'framer-motion';

const ChevronLeftIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>);
const ChevronRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>);

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
  }),
};

const ProjectDetailPage = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const project = projects.find(p => p.id === parseInt(projectId || ''));
    
    const [[imageIndex, direction], setImageIndex] = useState([0, 0]);

    const paginate = (newDirection: number) => {
        if (!project) return;
        let newIndex = imageIndex + newDirection;
        if (newIndex < 0) {
            newIndex = project.imageUrls.length - 1;
        } else if (newIndex >= project.imageUrls.length) {
            newIndex = 0;
        }
        setImageIndex([newIndex, newDirection]);
    };
    
    const jumpToImage = (newIndex: number) => {
        const newDirection = newIndex > imageIndex ? 1 : -1;
        setImageIndex([newIndex, newDirection]);
    };

    if (!project) {
        return (
            <div className="pt-24 min-h-screen flex flex-col items-center justify-center text-center px-6">
                <h1 className="text-4xl font-bold font-poppins text-slate-800 dark:text-white">Project Not Found</h1>
                <p className="mt-4 font-lora text-lg text-slate-600 dark:text-slate-300">Sorry, we couldn't find the project you're looking for.</p>
                <Link to="/portfolio" className="mt-8 bg-emerald-500 text-white font-montserrat uppercase tracking-wider text-sm font-bold py-3 px-8 rounded-full hover:bg-emerald-600 transition-colors">
                    Back to Portfolio
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-24 text-slate-700 dark:text-slate-300">
            <header className="relative w-full bg-black">
                <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
                    <AnimatePresence initial={false} custom={direction}>
                        <motion.img
                            key={imageIndex}
                            src={project.imageUrls[imageIndex]}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: 'spring', stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 },
                            }}
                            alt={`${project.title} - Image ${imageIndex + 1}`}
                            className="absolute w-full h-full object-cover"
                        />
                    </AnimatePresence>
                     <button onClick={() => paginate(-1)} className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60 transition-colors z-10">
                        <ChevronLeftIcon />
                    </button>
                    <button onClick={() => paginate(1)} className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60 transition-colors z-10">
                        <ChevronRightIcon />
                    </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="container mx-auto px-6">
                        <div className="flex space-x-2 overflow-x-auto pb-2">
                             {project.imageUrls.map((url, index) => (
                                <button key={index} onClick={() => jumpToImage(index)} className={`flex-shrink-0 w-24 h-16 rounded-md overflow-hidden transition-all duration-300 ${imageIndex === index ? 'border-2 border-white scale-105' : 'opacity-60 hover:opacity-100'}`}>
                                    <img src={url} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover"/>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </header>
            
            <div className="bg-white dark:bg-slate-900 py-12">
                <AnimatedSection className="container mx-auto px-6 text-center">
                    <span className="font-montserrat uppercase tracking-widest text-base text-emerald-500 dark:text-emerald-400">{project.category} - {project.location}</span>
                    <h1 className="font-poppins text-4xl md:text-6xl font-extrabold mt-2 text-slate-800 dark:text-white">{project.title}</h1>
                </AnimatedSection>
            </div>


            <AnimatedSection className="py-20">
                <div className="container mx-auto px-6">
                    <div className="lg:grid lg:grid-cols-3 lg:gap-16">
                        <div className="lg:col-span-2 font-lora text-xl leading-relaxed">
                            <h2 className="font-poppins text-3xl font-bold text-slate-800 dark:text-white mb-4">Design Concept</h2>
                            <p className="mb-10 text-slate-600 dark:text-slate-300">{project.concept}</p>
                            
                            <h2 className="font-poppins text-3xl font-bold text-slate-800 dark:text-white mb-4">Project Description</h2>
                            <p className="text-slate-600 dark:text-slate-300">{project.description}</p>
                        </div>
                        <div className="lg:col-span-1 mt-12 lg:mt-0">
                             <div className="lg:sticky lg:top-32 space-y-8">
                                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-lg border border-slate-200 dark:border-slate-700/50">
                                    <h3 className="font-montserrat text-xl font-bold text-slate-800 dark:text-white mb-4">Project Details</h3>
                                    <ul className="space-y-3 font-lora text-base text-slate-600 dark:text-slate-300">
                                        <li className="flex justify-between"><strong>Category:</strong> <span>{project.category}</span></li>
                                        <li className="flex justify-between"><strong>Location:</strong> <span>{project.location}</span></li>
                                        <li className="flex justify-between"><strong>Year:</strong> <span>{project.year}</span></li>
                                    </ul>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-lg border border-slate-200 dark:border-slate-700/50">
                                    <h3 className="font-montserrat text-xl font-bold text-slate-800 dark:text-white mb-4">Materials Used</h3>
                                    <ul className="list-disc list-inside space-y-2 font-lora text-base text-slate-600 dark:text-slate-300">
                                        {project.materials.map((material, index) => (
                                            <li key={index}>{material}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-emerald-50 dark:bg-emerald-900/50 p-6 rounded-lg text-center">
                                    <h3 className="font-montserrat text-lg font-bold text-slate-800 dark:text-white mb-2">Interested in a similar project?</h3>
                                    <Link to="/contact" className="mt-4 inline-block w-full text-center bg-emerald-500 text-white font-montserrat uppercase tracking-wider text-sm font-bold py-3 px-6 rounded-full hover:bg-emerald-600 transition-colors">
                                        Book a Consultation
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </AnimatedSection>
            
            <AnimatedSection className="py-20 bg-slate-50 dark:bg-slate-950/50">
                 <div className="container mx-auto px-6">
                     <h2 className="font-poppins text-4xl font-bold text-center mb-12 text-slate-800 dark:text-white">Other Projects</h2>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {projects.filter(p => p.id !== project.id).slice(0, 3).map(p => (
                             <Card
                                key={p.id}
                                link={`/portfolio/${p.id}`}
                                imageUrl={p.imageUrls[0].replace('1200/800', '800/600')}
                                title={p.title}
                                subtitle={p.category}
                            />
                        ))}
                     </div>
                 </div>
            </AnimatedSection>

        </div>
    );
};

export default ProjectDetailPage;