import { projects } from './projects';
import { dawEntryId } from './trajectory';

interface Technology {
  id: string;
  name: string;
  color: string;
  icon?: string;
}

const catalog: Technology[] = [
  { id: 'html', name: 'HTML', color: '#e34f26', icon: 'html.svg' },
  { id: 'css', name: 'CSS', color: '#663399', icon: 'css.svg' },
  { id: 'javascript', name: 'JavaScript', color: '#f7df1e', icon: 'javascript.svg' },
  { id: 'java', name: 'Java', color: '#e46e0a' },
  { id: 'php', name: 'PHP', color: '#777bb4', icon: 'php.svg' },
  { id: 'sql', name: 'SQL', color: '#4d79a5' },
  { id: 'bootstrap', name: 'Bootstrap', color: '#7952b3', icon: 'bootstrap.svg' },
  { id: 'tailwind', name: 'Tailwind CSS', color: '#38bdf8', icon: 'tailwind.svg' },
  { id: 'spring-boot', name: 'Spring Boot', color: '#6db33f' },
  { id: 'laravel', name: 'Laravel', color: '#ff2d20', icon: 'laravel.svg' },
  { id: 'docker', name: 'Docker', color: '#2496ed' },
  { id: 'git', name: 'Git', color: '#f03c2e', icon: 'git.svg' },
  { id: 'wordpress', name: 'WordPress', color: '#21759b', icon: 'wordpress.svg' },
];

export const technologies = catalog.map((technology) => {
  const projectIds = projects
    .filter(({ technologies, relatedTechnologies }) =>
      technologies.includes(technology.name) || relatedTechnologies?.includes(technology.name)
    )
    .map(({ id }) => id);

  const target = projectIds.length > 1
    ? `proyectos-${technology.id}`
    : (projectIds[0] ?? dawEntryId);

  return { ...technology, target, projectIds };
});

export const projectFilters = technologies.filter(({ projectIds }) => projectIds.length > 1);
