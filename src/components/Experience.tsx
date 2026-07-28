'use client';

import { motion } from 'framer-motion';
import TiltCard from './TiltCard';
import styles from './About.module.css'; // Re-using the timeline styles

const experience = [
  {
    date: 'July 2026 - Present',
    title: 'Sr. Full Stack Developer - ServiceNow',
    company: 'Arctic Wolf',
    desc: 'Upcoming responsibilities.',
  },
  {
    date: 'April 2025 - July 2026',
    title: 'Senior ServiceNow Developer',
    company: 'Unisys India PVT LTD',
    desc: 'Delivered enterprise-scale ServiceNow solutions across ITSM and integrations using JavaScript and Glide APIs. Integrated ServiceNow with enterprise platforms (Azure AD, external systems) using REST/SOAP APIs. Led development of complex Service Catalog solutions and workflow automations, reducing manual effort by 40%.',
  },
  {
    date: 'May 2021 - April 2025',
    title: 'Software Engineer',
    company: 'InMorphis',
    desc: 'Developing integrations with 3rd party tools and ServiceNow using scripted & OOB RestAPI/SOAP Web services. Customize business processes through Business Rules, Client Scripts, ACLs, UI Policies, Portal, and UI Pages. Working with HTML5, JavaScript, CSS, Angular, and AJAX.',
  },
  {
    date: 'Nov 2020 - May 2021',
    title: 'Full-Stack Intern',
    company: 'Sony Research India',
    desc: 'Wrote clean, functional code on the front- and back-end. Integrated and deployed machine learning models with a Python backend on AWS. Implemented and evaluated DL algorithms on Sony’s Neural Network Libraries framework.',
  },
];

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 25, stiffness: 120 },
    },
  };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="section-title">
        <h2>Work Experience</h2>
      </div>

      <div className="hud-scrollable">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={styles.aboutContent}
        >
          {/* Timelines: Ed & Exp */}
          <div className={styles.timelinesGrid}>
            {/* Experience timeline */}
            <motion.div variants={itemVariants} className={styles.timelineBlock}>
              <h3 className={styles.timelineMainTitle}>Work Experience</h3>
              <div className={styles.timelineTrack}>
                {experience.map((exp, index) => (
                  <motion.div 
                    key={index} 
                    className={styles.timelineItem}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  >
                    <div className={styles.timelineDot} />
                    <TiltCard className={styles.timelineCard}>
                      <span className={styles.timelineDate}>{exp.date}</span>
                      <h4 className={styles.timelineTitle}>{exp.title}</h4>
                      <h5 className={styles.timelineSubtitle}>{exp.company}</h5>
                      <p className={styles.timelineText}>{exp.desc}</p>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
