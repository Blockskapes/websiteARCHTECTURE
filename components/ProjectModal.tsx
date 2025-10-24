import React from 'react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-slate-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          {/* FIX: Property 'imageUrl' does not exist on type 'Project'. Changed to use 'imageUrls[0]' as per the type definition. */}
          <img src={project.imageUrls[0]} alt={project.title} className="w-full h-96 object-cover rounded-t-lg" loading="lazy" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/50 dark:bg-black/50 p-2 rounded-full text-slate-800 dark:text-white hover:bg-white/80 dark:hover:bg-black/80 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="p-8">
          <h2 className="font-poppins text-3xl font-bold text-slate-800 dark:text-white mb-2">{project.title}</h2>
          <p className="text-sm text-emerald-600 dark:text-emerald-400 font-montserrat uppercase tracking-wider mb-4">{project.category} - {project.location}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-lora text-slate-600 dark:text-slate-300">
            <div className="md:col-span-2">
              <h3 className="font-montserrat text-lg font-bold text-slate-700 dark:text-slate-100 mb-2">Design Concept</h3>
              <p className="mb-6">{project.concept}</p>
              
              <h3 className="font-montserrat text-lg font-bold text-slate-700 dark:text-slate-100 mb-2">Description</h3>
              <p>{project.description}</p>
            </div>
            <div>
              <h3 className="font-montserrat text-lg font-bold text-slate-700 dark:text-slate-100 mb-2">Materials</h3>
              <ul className="list-disc list-inside space-y-1">
                {project.materials.map((material, index) => (
                  <li key={index}>{material}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;