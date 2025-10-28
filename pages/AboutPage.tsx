import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { TeamMember } from '../types';
import PageHeader from '../components/PageHeader';

const founders: TeamMember[] = [
    { 
        name: 'Praveen Sharma', 
        role: 'Founder & Lead Architect', 
        bio: `Praveen is a passionate architect registered with the Council of Architecture, India. With over 7 years of experience, he has worked extensively on residential, commercial, and industrial projects, creating spaces that balance creativity, efficiency, and sustainability. He holds a Bachelor’s Degree in Architecture from Maharshi Dayanand University, a Postgraduate Diploma in Urban Planning and Development, and a Master’s in Building Services from Jamia Millia Islamia, New Delhi.`, 
        imageUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=400&auto=format&fit=crop&facepad=2&fit=facearea' 
    },
    { 
        name: 'Rishabh Dev', 
        role: 'Founder & Lead Architect', 
        bio: `Rishabh is dedicated to creating sustainable, efficient, and timeless designs. He holds a Bachelor’s in Architecture from Dr. A.P.J. Abdul Kalam Technical University and a Master’s in Building Services from Jamia Millia Islamia, New Delhi. Rishabh brings valuable international experience from his two years on-site with Brombal, Italy, where he gained exposure to advanced building technologies and European construction standards.`, 
        imageUrl: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?q=80&w=400&auto=format&fit=crop&facepad=2&fit=facearea' 
    },
];

const softwareExpertise = ['AutoCAD', 'SketchUp', 'Revit', 'Lumion', 'Adobe Photoshop'];

const coreValues = [
    { title: 'Creativity', description: 'Every project starts with an original idea and a unique vision.' },
    { title: 'Efficiency', description: 'Smart, practical, and cost-effective design for optimized performance.' },
    { title: 'Sustainability', description: 'A commitment to environmentally responsible design that reduces impact.' },
    { title: 'Client Satisfaction', description: 'Building long-term relationships through trust, excellence, and collaboration.' },
];

const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length === 0) return '';
    const firstInitial = names[0][0] || '';
    const lastInitial = names.length > 1 ? names[names.length - 1][0] || '' : '';
    return `${firstInitial}${lastInitial}`.toUpperCase();
};


const AboutPage = () => {
    return (
        <div className="text-slate-700 dark:text-slate-300 pt-24">
            <PageHeader 
                title="Designing spaces that inspire, function, and endure."
                subtitle="Welcome to BLOCK-SKAPE STUDIO, led by architects Praveen Sharma and Rishabh Dev. We are dedicated to crafting meaningful environments that merge beauty with purpose, blending innovative design with environmental responsibility."
            />

            <AnimatedSection className="py-20">
                <div className="container mx-auto px-6">
                    <h2 className="font-poppins text-4xl font-bold text-center mb-16 text-slate-800 dark:text-white">Meet The Founders</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                        {founders.map((founder, index) => (
                            <div key={founder.name} className="flex flex-col sm:flex-row text-center sm:text-left gap-8">
                                <div className={`w-48 h-48 rounded-full mx-auto sm:mx-0 flex-shrink-0 shadow-lg flex items-center justify-center ${index % 2 === 0 ? 'bg-emerald-500 dark:bg-emerald-600' : 'bg-slate-700 dark:bg-slate-800'}`}>
                                    <span className="text-white text-6xl font-bold font-poppins tracking-wider">{getInitials(founder.name)}</span>
                                </div>
                                <div>
                                    <h3 className="font-poppins text-2xl font-bold text-slate-800 dark:text-white">{founder.name}</h3>
                                    <p className="text-emerald-600 dark:text-emerald-400 font-semibold mb-3">{founder.role}</p>
                                    <p className="font-lora text-base text-slate-600 dark:text-slate-300">{founder.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>
            
            <AnimatedSection className="py-20 bg-slate-50 dark:bg-slate-950/50">
                <div className="container mx-auto px-6 grid md:grid-cols-5 gap-12 items-center">
                    <div className="md:col-span-2">
                        <h2 className="font-poppins text-3xl font-bold text-slate-800 dark:text-white mb-6">Our Vision & Expertise</h2>
                        <p className="font-lora text-xl mb-6">To design beautiful, functional, and sustainable spaces that improve everyday living while respecting the environment.</p>
                        <p className="font-lora text-base text-slate-600 dark:text-slate-400">Our design process emphasizes collaboration, detail, and a deep understanding of spatial behavior, enabling us to bring creative ideas into realistic, functional, and visually engaging architectural solutions.</p>
                    </div>
                    <div className="md:col-span-3">
                        <h3 className="font-montserrat text-xl font-bold text-slate-800 dark:text-white mb-4">Core Values</h3>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                            {coreValues.map(value => (
                                <div key={value.title}>
                                    <h4 className="font-montserrat font-bold text-slate-700 dark:text-slate-200">{value.title}</h4>
                                    <p className="font-lora text-base text-slate-600 dark:text-slate-400">{value.description}</p>
                                </div>
                            ))}
                        </div>
                        <h3 className="font-montserrat text-xl font-bold text-slate-800 dark:text-white mb-4">Software Expertise</h3>
                        <div className="flex flex-wrap gap-3">
                            {softwareExpertise.map(tool => (
                                <span key={tool} className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-base font-medium px-4 py-1 rounded-full">{tool}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </AnimatedSection>
            
             <div className="py-20 bg-slate-800 text-slate-200 text-center">
                <AnimatedSection className="container mx-auto px-6">
                    <p className="font-lora italic text-4xl max-w-4xl mx-auto">“Architecture is the art of shaping experiences — not just spaces.”</p>
                </AnimatedSection>
             </div>
        </div>
    );
};

export default AboutPage;
