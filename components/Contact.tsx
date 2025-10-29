import React from 'react';
import Section from './Section';

const Contact: React.FC = () => {
  return (
    <Section id="contact" title="Get In Touch">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-lg text-text-muted mb-8">
          I'm currently open to new opportunities and collaborations. If you have a project in mind or just want to say hello, feel free to reach out. Let's build something amazing together!
        </p>
        <a
          href="mailto:sriharshakuncham@gmail.com"
          className="bg-highlight text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-indigo-500 transition-transform transform hover:scale-105 inline-block"
        >
          Say Hello
        </a>
        <div className="mt-8 text-text-muted">
            <p>Or call me at:</p>
            <a href="tel:+919885914738" className="text-highlight font-medium text-lg hover:underline">
                +91 9885914738
            </a>
        </div>
      </div>
    </Section>
  );
};

export default Contact;