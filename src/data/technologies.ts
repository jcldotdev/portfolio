/// <reference types="vite/client" />

import javaIcon from '../assets/technologies/java-duke.svg?url&no-inline';
import sqlIcon from '../assets/technologies/sql.svg?url&no-inline';
import { projects } from './projects';
import { dawEntryId } from './trajectory';

interface Technology {
  id: string;
  name: string;
  color: string;
  icon?: string;
  keyLabel?: string;
  fallbackTarget?: string;
}

const publicIcons = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/icons/technologies/`;

const catalog: Technology[] = [
  { id: 'html', name: 'HTML', color: '#e34f26', icon: `${publicIcons}html.svg` },
  { id: 'css', name: 'CSS', color: '#663399', icon: `${publicIcons}css.svg` },
  { id: 'javascript', name: 'JavaScript', color: '#f7df1e', icon: `${publicIcons}javascript.svg` },
  { id: 'java', name: 'Java', color: '#e46e0a', icon: javaIcon },
  { id: 'php', name: 'PHP', color: '#777bb4', icon: `${publicIcons}php.svg` },
  { id: 'sql', name: 'SQL', color: '#4d79a5', icon: sqlIcon },
  { id: 'bootstrap', name: 'Bootstrap', color: '#7952b3', icon: `${publicIcons}bootstrap.svg` },
  { id: 'tailwind', name: 'Tailwind CSS', color: '#38bdf8', icon: `${publicIcons}tailwind.svg` },
  { id: 'spring-boot', name: 'Spring Boot', color: '#6db33f' },
  { id: 'laravel', name: 'Laravel', color: '#ff2d20', icon: `${publicIcons}laravel.svg` },
  { id: 'docker', name: 'Docker', color: '#2496ed' },
  { id: 'git', name: 'Git', color: '#f03c2e', icon: `${publicIcons}git.svg` },
  { id: 'wordpress', name: 'WordPress', color: '#21759b', icon: `${publicIcons}wordpress.svg` },
  { id: 'react', name: 'React', color: '#149eca' },
  { id: 'typescript', name: 'TypeScript', color: '#3178c6', keyLabel: 'TS' },
  { id: 'astro', name: 'Astro', color: '#f54b8a', fallbackTarget: 'tecnologia-portfolio' },
];

export const technologies = catalog.map((technology) => {
  const projectIds = projects
    .filter(({ technologies, relatedTechnologies }) =>
      technologies.includes(technology.name) || relatedTechnologies?.includes(technology.name)
    )
    .map(({ id }) => id);

  const target = projectIds.length > 1
    ? `proyectos-${technology.id}`
    : (projectIds[0] ?? technology.fallbackTarget ?? dawEntryId);

  return { ...technology, target, projectIds };
});

export const projectFilters = technologies.filter(({ projectIds }) => projectIds.length > 1);
