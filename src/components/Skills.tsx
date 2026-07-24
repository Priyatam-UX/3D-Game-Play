'use client';

import { motion } from 'framer-motion';
import styles from './Skills.module.css';

const serviceNowSkills = [
  'SERVICENOW', 'ITSM', 'CMDB', 'FLOW DESIGNER', 'SERVICE PORTAL', 'SERVICE CATALOG', 'BUSINESS RULES',
  'CLIENT SCRIPTS', 'SCRIPT INCLUDES', 'GLIDEAJAX', 'ACLS', 'KNOWLEDGE MANAGEMENT'
];

const fullStackSkills = [
  { name: 'HTML5', color: '#E34F26', text: '5' },
  { name: 'CSS3', color: '#1572B6', text: '3' },
  { name: 'JavaScript', color: '#F7DF1E', text: 'JS', textCol: '#000' },
  { name: 'TypeScript', color: '#3178C6', text: 'TS' },
  { name: 'Angular', color: '#DD0031', text: 'A' },
  { name: 'Node.js', color: '#339933', text: 'JS' },
  { name: 'Express', color: '#000000', text: 'ex', border: true },
  { name: 'Java', color: '#007396', text: '☕' },
  { name: 'Python', color: '#3776AB', text: '🐍' },
  { name: 'MySQL', color: '#4479A1', text: '🐬' },
  { name: 'PostgreSQL', color: '#336791', text: '🐘' },
  { name: 'Git', color: '#F05032', text: 'VCS' },
  { name: 'GitHub', color: '#181717', text: 'GH' },
  { name: 'Jenkins', color: '#D24939', text: 'CI' },
  { name: 'Google Cloud', color: '#4285F4', text: '☁️' }
];

const integrationSkills = [
  'REST API', 'SCRIPTED REST API', 'SOAP API', 'INTEGRATIONHUB', 'MID SERVER', 'JSON', 'XML'
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="section-title">
        <h2>Technical Arsenal</h2>
      </div>

      <motion.div 
        className="hud-scrollable" 
        style={{ paddingRight: '15px' }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* ServiceNow Section */}
        <motion.div variants={itemVariants} className={styles.categoryBlock}>
          <h3 className={styles.categoryTitle}>
            <span style={{ color: '#ff6b00', marginRight: '10px' }}>⚡</span>
            ServiceNow Expertise
          </h3>
          <div className={styles.skillFlex}>
            {serviceNowSkills.map(skill => (
              <span key={skill} className={`${styles.badge} ${styles.badgeGreen}`}>
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Full Stack Section */}
        <motion.div variants={itemVariants} className={styles.categoryBlock}>
          <h3 className={styles.categoryTitle}>
            <span style={{ color: '#06b6d4', marginRight: '10px' }}>💻</span>
            Full Stack Technology Stack
          </h3>
          <div className={styles.skillFlex}>
            {fullStackSkills.map(skill => (
              <div 
                key={skill.name} 
                className={styles.iconBadge} 
                style={{ 
                  backgroundColor: skill.color, 
                  color: skill.textCol || '#fff',
                  border: skill.border ? '1px solid #fff' : 'none'
                }}
                title={skill.name}
              >
                {skill.text}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Integrations Section */}
        <motion.div variants={itemVariants} className={styles.categoryBlock}>
          <h3 className={styles.categoryTitle}>
            <span style={{ color: '#8a2be2', marginRight: '10px' }}>🔗</span>
            Integrations & APIs
          </h3>
          <div className={styles.skillFlex}>
            {integrationSkills.map(skill => (
              <span key={skill} className={`${styles.badge} ${styles.badgeOrange}`}>
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
