import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Projects.module.css';
import { projects } from '../data/site';

const GROUPS = [
  { id: 'tokenizer', section: 'Open-Source Libraries', title: 'Tokenizer' },
  { id: 'topic-modeling', title: 'Topic Modeling' },
  { id: 'news', title: 'News Data Analysis' },
  { id: 'study', section: 'Study' },
  // Hidden for now.
  // { id: 'ai', section: 'AI & Agent' },
];

function Projects() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        {GROUPS.map((group) => (
        <React.Fragment key={group.id}>
        {group.section && <h3 className={styles.groupTitle}>{group.section}</h3>}
        {group.title && <h4 className={styles.subTitle}>{group.title}</h4>}
        <ul className={styles.list}>
          {projects.filter((project) => project.group === group.id).map((project) => (
            <li className={styles.row} key={project.slug}>
              <div className={styles.body}>
                <div className={styles.heading}>
                  <h5 className={styles.cardTitle}>
                    <Link href={`/projects/${project.slug}`} className={styles.titleLink}>
                      {project.title}
                    </Link>
                  </h5>
                  {project.role && <span className={styles.role}>{project.role}</span>}
                </div>
                <p className={styles.cardDescription}>{project.description}</p>
                <Link href={`/projects/${project.slug}`} className={styles.detailLink}>
                  Read overview →
                </Link>
              </div>
              <div className={styles.links}>
                {project.links.map((link) => (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={link.href}
                    className={styles.link}
                    aria-label={`${project.title} - ${link.label}`}
                  >
                    <Image height={24} width={24} src={link.icon} alt="" className={styles.icon} unoptimized />
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
        </React.Fragment>
        ))}
      </div>
    </section>
  );
}

export default Projects;
