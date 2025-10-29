
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, children }) => {
  return (
    <section id={id} className="py-20 sm:py-24 animate-fade-in-up" style={{ animationFillMode: 'backwards' }}>
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-text-secondary">
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Section;
