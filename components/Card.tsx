
import React from 'react';
import { Link } from 'react-router-dom';

type CardLayout = 'overlay' | 'stacked';

interface CardProps {
  link: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  excerpt?: string;
  actionText?: string;
  layout?: CardLayout;
  imageHeightClass?: string;
}

const Card: React.FC<CardProps> = ({
  link,
  imageUrl,
  title,
  subtitle,
  excerpt,
  actionText,
  layout = 'overlay',
  imageHeightClass = 'h-64'
}) => {
  if (layout === 'stacked') {
    return (
      <Link to={link} className="block group bg-white dark:bg-slate-900 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col h-full">
        <div className="overflow-hidden">
          <img src={imageUrl} alt={title} className={`w-full ${imageHeightClass} object-cover transform group-hover:scale-105 transition-transform duration-300`} loading="lazy" />
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <p className="font-montserrat text-sm uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">{subtitle}</p>
          <h2 className="font-poppins text-2xl font-bold text-slate-800 dark:text-white mb-3 flex-grow">{title}</h2>
          {excerpt && <p className="font-lora text-slate-600 dark:text-slate-400 text-base mb-4">{excerpt}</p>}
          {actionText && (
            <span className="font-montserrat text-base font-bold text-slate-800 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors mt-auto">
              {actionText} →
            </span>
          )}
        </div>
      </Link>
    );
  }

  // Default to 'overlay' layout
  return (
    <Link to={link} className="block group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <div className="relative">
        <img src={imageUrl} alt={title} className={`w-full ${imageHeightClass} object-cover transform group-hover:scale-105 transition-transform duration-300`} loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 text-white">
          <h3 className="font-montserrat font-bold text-2xl">{title}</h3>
          <p className="text-base opacity-90">{subtitle}</p>
          {actionText && <span className="mt-4 inline-block text-base opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">{actionText} →</span>}
        </div>
        {!actionText && (
           <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <span className="text-white font-montserrat uppercase tracking-widest">View Details</span>
           </div>
        )}
      </div>
    </Link>
  );
};

export default Card;
