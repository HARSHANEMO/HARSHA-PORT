import React from 'react';
import { socialLinks } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-secondary py-20 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-primary opacity-50 z-0"></div>
        <div className="absolute inset-0 z-0">
             <div className="absolute top-0 right-0 -mr-48 -mt-48 w-96 h-96 bg-highlight/10 rounded-full"></div>
             <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-80 h-80 bg-highlight/10 rounded-full"></div>
        </div>

      <div className="container mx-auto px-4 relative z-10 animate-fade-in-up">
        <img
          src="https://picsum.photos/seed/avatar/160/160"
          alt="Kuncham Sriharsha"
          className="w-40 h-40 rounded-full mx-auto mb-6 border-4 border-accent shadow-lg"
        />
        <h1 className="text-4xl md:text-6xl font-extrabold text-text-primary">
          Kuncham Sriharsha
        </h1>
        <p className="text-lg md:text-xl text-highlight mt-2 font-medium">
          Business Analytics Graduate
        </p>
        <p className="max-w-2xl mx-auto mt-4 text-text-muted">
          Motivated and detail-oriented Business Analytics graduate with strong analytical and problem-solving skills. Passionate about transforming data into actionable insights to support business decisions. Experienced in analyzing sales trends and generating meaningful reports.
        </p>
        <div className="mt-8 flex justify-center space-x-6">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-highlight transition-colors duration-300"
              aria-label={link.name}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
