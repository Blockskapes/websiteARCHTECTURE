import React from 'react';
import AnimatedSection from './AnimatedSection';

interface PageHeaderProps {
  title: string;
  subtitle: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle }) => {
  return (
    <header className="py-20 bg-slate-50 dark:bg-slate-950/50">
      <AnimatedSection className="container mx-auto px-6 text-center">
        <h1 className="font-poppins text-4xl md:text-6xl font-extrabold text-slate-800 dark:text-white">{title}</h1>
        <p className="font-lora text-xl md:text-2xl max-w-3xl mx-auto mt-6">{subtitle}</p>
      </AnimatedSection>
    </header>
  );
};

export default PageHeader;
