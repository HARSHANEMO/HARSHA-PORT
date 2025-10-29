import React from 'react';
import { Project, SkillCategory } from './types';
import { MailIcon, PhoneIcon } from './components/Icons';

export const socialLinks = [
  { 
    name: 'LinkedIn', 
    url: 'https://www.linkedin.com/in/sri-harsha-kuncham-93a198265', 
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ) 
  },
  {
    name: 'Email',
    url: 'mailto:sriharshakuncham@gmail.com',
    icon: <MailIcon className="w-6 h-6" />
  },
  {
    name: 'Phone',
    url: 'tel:+919885914738',
    icon: <PhoneIcon className="w-6 h-6" />
  }
];

export const PROJECTS: Project[] = [
  {
    title: 'Netflix Sales Data Analysis',
    description: 'Conducted a detailed analysis of over 3000 Netflix sales records to identify trends, improve forecasting, and provide actionable business insights. Built interactive dashboards to track performance and delivered a data-driven report on key growth opportunities.',
    imageUrl: 'https://picsum.photos/seed/netflix/600/400',
    tags: ['Data Analysis', 'Excel', 'Power BI', 'Data Visualization', 'Business Intelligence'],
    liveUrl: '#',
    sourceUrl: '#',
  },
];

export const SKILLS: SkillCategory[] = [
    {
      title: 'Data Analysis & Viz',
      skills: ['Excel', 'Power BI', 'Trend Identification', 'Forecasting', 'Reporting'],
    },
    {
      title: 'Technical',
      skills: ['Basic SQL', 'Data Modeling', 'Dashboard Creation'],
    },
    {
      title: 'Analytical',
      skills: ['Critical Thinking', 'Problem-Solving', 'Actionable Insights', 'Data Interpretation'],
    },
    {
      title: 'Professional',
      skills: ['Communication', 'Teamwork', 'Time Management', 'Adaptability', 'Leadership'],
    },
];