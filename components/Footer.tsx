import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary mt-20">
      <div className="container mx-auto py-6 px-4 text-center text-text-muted">
        <p>&copy; {new Date().getFullYear()} Kuncham Sriharsha. All rights reserved.</p>
        <p className="text-sm mt-1">Built with React, TypeScript, and Tailwind CSS.</p>
      </div>
    </footer>
  );
};

export default Footer;
