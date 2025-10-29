import React, { useState, useCallback } from 'react';
import Section from './Section';
import { generateBio } from '../services/geminiService';
import { SparklesIcon, ClipboardIcon, CheckIcon } from './Icons';

const About: React.FC = () => {
  const [keywords, setKeywords] = useState('');
  const [generatedBio, setGeneratedBio] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  const handleGenerateBio = useCallback(async () => {
    if (!keywords) {
      setError('Please enter some keywords.');
      return;
    }
    setIsLoading(true);
    setError('');
    setGeneratedBio('');
    try {
      const bio = await generateBio(keywords);
      setGeneratedBio(bio);
    } catch (err) {
      setError('Failed to generate bio. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [keywords]);

  const handleCopy = () => {
    if (generatedBio) {
      navigator.clipboard.writeText(generatedBio);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <Section id="about" title="About Me">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        <div className="text-text-muted space-y-4 text-lg text-left">
          <p>
            Hello! I'm a motivated Business Analytics graduate passionate about transforming data into actionable insights to drive business decisions. I have hands-on experience in Excel, Power BI, and SQL.
          </p>
          <p>
            Beyond my technical skills, I am an avid volleyball player and have represented my college in tournaments, which has significantly enhanced my teamwork and leadership abilities.
          </p>
          <p>
            I've also actively participated in my college's IT club, an experience that has sharpened my communication and problem-solving skills. I am an enthusiastic learner, always eager to contribute to a dynamic team and take on new challenges.
          </p>
        </div>

        <div className="bg-secondary p-6 rounded-lg shadow-2xl">
          <h3 className="text-2xl font-bold mb-4 flex items-center text-text-secondary">
            <SparklesIcon className="w-6 h-6 mr-2 text-highlight" />
            AI Bio Generator
          </h3>
          <p className="text-text-muted mb-4">
            Enter a few keywords (e.g., "Data analysis, Power BI, team player") and let AI craft a professional bio for you.
          </p>
          <div className="space-y-4">
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="Enter keywords..."
              className="w-full bg-accent text-text-primary px-4 py-2 rounded-md border border-gray-600 focus:ring-2 focus:ring-highlight focus:outline-none transition"
            />
            <button
              onClick={handleGenerateBio}
              disabled={isLoading}
              className="w-full bg-highlight text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-500 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : (
                'Generate Bio'
              )}
            </button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            {generatedBio && (
              <div className="relative mt-4 bg-accent p-4 rounded-md border border-gray-600">
                 <button onClick={handleCopy} className="absolute top-2 right-2 p-1.5 text-text-muted hover:text-text-primary transition-colors bg-secondary rounded-md">
                    {isCopied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <ClipboardIcon className="w-5 h-5" />}
                 </button>
                <p className="text-text-secondary whitespace-pre-wrap">{generatedBio}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
