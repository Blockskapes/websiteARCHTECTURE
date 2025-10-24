import React, { useState, useMemo } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import Card from '../components/Card';
import { ProjectCategory } from '../types';
import { projects } from '../data/projects';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/PageHeader';


const categories: ProjectCategory[] = ['All', 'Residential', 'Commercial', 'Interiors', 'Landscape', 'Visualization', 'Renovation'];

const PortfolioPage = () => {
    const [filter, setFilter] = useState<ProjectCategory>('All');

    const filteredProjects = useMemo(() => {
        if (filter === 'All') return projects;
        return projects.filter(p => p.category === filter);
    }, [filter]);

    return (
        <div className="pt-24 text-slate-700 dark:text-slate-300">
            <PageHeader
                title="Our Work"
                subtitle="Our work speaks through form, light, and detail — each project telling a unique story."
            />

            <div className="py-20">
                <div className="container mx-auto px-6">
                    <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setFilter(category)}
                                className={`font-montserrat uppercase tracking-wider text-base font-bold py-3 px-6 rounded-full transition-all duration-300 ${filter === category ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'}`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence>
                            {filteredProjects.map(project => (
                                <motion.div
                                    key={project.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                                >
                                    <Card
                                        link={`/portfolio/${project.id}`}
                                        imageUrl={project.imageUrls[0].replace('1200/800', '800/600')}
                                        title={project.title}
                                        subtitle={project.category}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>

            <div className="py-20 bg-slate-800 text-slate-200">
                <AnimatedSection className="container mx-auto px-6 text-center">
                    <p className="font-lora italic text-4xl max-w-4xl mx-auto">“Working with BLOCK-SKAPE STUDIO transformed our vision into reality.”</p>
                    <p className="mt-4 font-montserrat font-bold text-lg">- Client, The Horizon Villa</p>
                </AnimatedSection>
             </div>
        </div>
    );
};

export default PortfolioPage;