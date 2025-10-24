import { Project } from '../types';

export const projects: Project[] = [
    { id: 1, year: 2023, title: 'The Horizon Villa', category: 'Residential', location: 'Hillside, USA', imageUrls: [
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop'
    ], description: 'A contemporary hillside home featuring panoramic glazing and seamless indoor-outdoor living spaces.', materials: ['Reinforced Concrete', 'Glazed Glass', 'Oak Wood'], concept: 'To create a floating living space that captures the horizon and maximizes natural light.' },
    { id: 2, year: 2022, title: 'Urban Edge Office', category: 'Commercial', location: 'Metropolis, USA', imageUrls: [
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1573496773905-f5b17e76b254?q=80&w=1200&auto=format&fit=crop'
    ], description: 'A smart workplace designed for collaboration, featuring modular interiors and integrated technology.', materials: ['Steel Frame', 'Recycled Brick', 'Polished Concrete'], concept: 'A flexible, dynamic environment that adapts to the future of work.' },
    { id: 3, year: 2023, title: 'Eco Courtyard Residence', category: 'Residential', location: 'Suburbia, USA', imageUrls: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1591725533385-b1b014383144?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=1200&auto=format&fit=crop'
    ], description: 'A home designed with passive cooling principles, centered around a lush courtyard for natural ventilation.', materials: ['Rammed Earth', 'Bamboo', 'Low-E Glass'], concept: 'Harmonizing modern living with ecological responsibility through passive design.' },
    { id: 4, year: 2021, title: 'Serene Sanctuary Spa', category: 'Interiors', location: 'Downtown, USA', imageUrls: [
        'https://img.freepik.com/premium-photo/tranquil-spa-setting-with-massage-table-towels-peaceful-ambiance_207634-13138.jpg',
        'https://content.jdmagicbox.com/v2/comp/service_catalogue/spas-attr-only-male-masseurs-available-spa13334-4.jpg',
        'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?q=80&w=1200&auto=format&fit=crop'
    ], description: 'An interior renovation creating a tranquil urban retreat with natural materials and soft lighting.', materials: ['Limestone', 'Teak Wood', 'Brass Fixtures'], concept: 'Crafting a sensory experience of peace and rejuvenation within the bustling city.' },
    { id: 5, year: 2022, title: 'Verdant Corporate Park', category: 'Landscape', location: 'Business District, USA', imageUrls: [
        'https://aasspass.in/wp-content/uploads/classified-listing/2025/04/IMG-20250425-WA0038-657x493.jpg',
        'https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1200&auto=format&fit=crop'
    ], description: 'A corporate campus landscape designed to promote well-being with native plants and recreational zones.', materials: ['Local Stone', 'Native Grasses', 'Permeable Paving'], concept: 'Integrating nature into the corporate environment to foster creativity and reduce stress.' },
    { id: 6, year: 2024, title: 'Vivid Tower Visualization', category: 'Visualization', location: 'Virtual', imageUrls: [
        'https://img.freepik.com/free-vector/metropolis-night-skyline-neon-color-cartoon-vector_1441-3162.jpg?semt=ais_hybrid&w=740&q=80',
        'https://img.freepik.com/premium-photo/futuristic-cityscape-with-digital-financial-graph-overlay-investment-data-technology-urban-growth_875722-28251.jpg',
        'https://img.freepik.com/free-photo/8-bit-graphics-pixels-scene-with-city-sunset_23-2151120912.jpg?semt=ais_hybrid&w=740&q=80'
    ], description: 'A photorealistic 3D rendering of a proposed skyscraper, used for marketing and design validation.', materials: ['Digital Pixels'], concept: 'To realistically portray the architectural vision and its impact on the city skyline.' },
    { id: 7, year: 2020, title: 'Historic Loft Conversion', category: 'Renovation', location: 'Old Town, USA', imageUrls: [
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1571055152331-5033d17d5a57?q=80&w=1200&auto=format&fit=crop'
    ], description: 'The adaptive reuse of a historic warehouse into modern residential lofts, preserving industrial character.', materials: ['Exposed Brick', 'Reclaimed Wood', 'Blackened Steel'], concept: 'Bridging the past and present by respecting historical context while introducing modern amenities.' },
    { id: 8, year: 2023, title: 'Coastal Retreat', category: 'Residential', location: 'Seaside, USA', imageUrls: [
        'https://res.klook.com/klook-hotel/image/upload/fl_lossy.progressive,c_fill,f_auto,w_750,q_85/travelapi/26000000/25190000/25188900/25188861/fd91160d_z.jpg',
        'https://images.unsplash.com/photo-1598228723793-52759bba239c?q=80&w=1200&auto=format&fit=crop',
        'https://cf.bstatic.com/xdata/images/hotel/max1024x768/149941721.jpg?k=759aa300006774d3daa4e0e394a54073929e449695569825e52bb220c8a8755b&o=&hp=1'
    ], description: 'A durable and elegant home designed to withstand coastal conditions while offering stunning ocean views.', materials: ['Weather-resistant Siding', 'Impact Glass', 'Ipe Decking'], concept: 'Creating a resilient and serene sanctuary that embraces its coastal setting.' },
];