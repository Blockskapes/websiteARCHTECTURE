import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Service } from '../types';
import PageHeader from '../components/PageHeader';

const services: Service[] = [
    { id: 1, title: 'Interior & Exterior Design', description: 'Crafting balanced and functional environments.', details: 'We design cohesive spaces that flow seamlessly from inside to out, focusing on material harmony, lighting, and user experience. Our goal is to create environments that are both beautiful and livable, reflecting the unique identity of our clients.', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop' },
    { id: 2, title: '3D Visualization & Rendering', description: 'Bringing ideas to life through photorealistic imagery.', details: 'Our state-of-the-art rendering techniques provide clients with a vivid preview of their project, allowing for informed decisions and design refinement before construction begins. We create compelling visuals that tell the story of the space.', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlEPTDF4PFhRwYE0UyPlvlBcXB2jV3_cOvKA&s' },
    { id: 3, title: 'Architectural Drawing & Documentation', description: 'Technical precision from sketches to blueprints.', details: 'We produce comprehensive drawing sets, including plans, elevations, and construction details, ensuring accuracy and regulatory compliance. Our meticulous documentation is the backbone of a successful build.', imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1920&auto=format&fit=crop' },
    { id: 4, title: 'Renovation & Remodeling', description: 'Transforming spaces with fresh, modern perspectives.', details: 'We breathe new life into existing structures, modernizing layouts, improving functionality, and upgrading materials for a contemporary feel. We respect the building\'s history while adapting it for the future.', imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1920&auto=format&fit=crop' },
    { id: 5, title: 'Project Consultation', description: 'Professional guidance for every design stage.', details: 'From feasibility studies to contractor selection, we provide expert advice to navigate the complexities of any architectural project. We act as your trusted partner, ensuring your vision is realized on time and on budget.', imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1920&auto=format&fit=crop' },
    { id: 6, title: 'Sustainable & Green Building', description: 'Designing eco-friendly, energy-efficient architecture.', details: 'We integrate passive design strategies, renewable energy systems, and sustainable materials to create buildings that are healthy for people and the planet. Our commitment is to a greener future, one building at a time.', imageUrl: 'https://media.licdn.com/dms/image/v2/D5612AQHsrtZhkyTpsg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1697042341624?e=2147483647&v=beta&t=_2iVrhchc5Vlw5k_FC3y9tn2SLB4OKjqOpXbkWxdif8' },
];

const ServicesPage = () => {
    return (
        <div className="pt-24 text-slate-700 dark:text-slate-300">
            <PageHeader
                title="Our Expertise"
                subtitle="At BLOCK-SKAPE STUDIO, we offer comprehensive design solutions from concept to completion — blending artistry with technical excellence."
            />

            <div className="bg-white dark:bg-slate-900">
                {services.map((service, index) => (
                    <AnimatedSection key={service.id}>
                        <div className="container mx-auto px-6 py-16">
                            <div className="grid md:grid-cols-2 gap-16 items-center">
                                <div className={` ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                                    <img 
                                        src={service.imageUrl} 
                                        alt={service.title} 
                                        className="w-full h-auto max-h-[500px] object-cover rounded-lg shadow-xl" 
                                        loading="lazy"
                                    />
                                </div>
                                <div className={`text-slate-700 dark:text-slate-300 ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                                    <h2 className="font-poppins text-4xl font-extrabold mb-4 text-slate-900 dark:text-white">{service.title}</h2>
                                    <p className="font-lora text-2xl mb-6 italic text-slate-500 dark:text-slate-400">{service.description}</p>
                                    <p className="font-inter text-lg leading-relaxed text-slate-600 dark:text-slate-300">{service.details}</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                ))}
            </div>
        </div>
    );
};

export default ServicesPage;