'use client';

import { motion } from 'framer-motion';
import TiltCard from './TiltCard';
import styles from './About.module.css'; // Re-using the timeline styles

const education = [
  {
    date: '2017 - 2021',
    title: "Bachelor's in Computer Science",
    institution: 'Lovely Professional University',
    score: 'Cum GPA: 8.4/10',
    desc: 'Strongly focused on Full-Stack Development and core software engineering principles.',
  },
  {
    date: '2015 - 2017',
    title: 'XII - BIEAP Board',
    institution: 'Sri Chaitanya Junior College',
    score: 'Cum GPA: 9.1/10',
    desc: 'Pre-University College education specializing in Mathematics, Physics, and Chemistry.',
  },
  {
    date: '2013 - 2015',
    title: 'X - SSC Board',
    institution: 'Sri Chaitanya Techno School',
    score: 'Cum GPA: 8.7/10',
    desc: 'Secondary School Certification focusing on fundamental science and mathematics.',
  },
];

export default function Education() {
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
        <h2>Education</h2>
      </div>

      <div className="hud-scrollable">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={styles.aboutContent}
        >
          <div className={styles.timelinesGrid}>
            {/* Education timeline */}
            <motion.div variants={itemVariants} className={styles.timelineBlock}>
              <h3 className={styles.timelineMainTitle}>Academic Journey</h3>
              <div className={styles.timelineTrack}>
                {education.map((edu, index) => (
                  <motion.div 
                    key={index} 
                    className={styles.timelineItem}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  >
                    <div className={styles.timelineDot} />
                    <TiltCard className={styles.timelineCard}>
                      <span className={styles.timelineDate}>{edu.date}</span>
                      <h4 className={styles.timelineTitle}>{edu.title}</h4>
                      <h5 className={styles.timelineSubtitle}>{edu.institution}</h5>
                      <span className={styles.timelineScore}>{edu.score}</span>
                      <p className={styles.timelineText}>{edu.desc}</p>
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
