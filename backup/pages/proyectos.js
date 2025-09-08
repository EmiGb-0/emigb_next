import ProjectCard from '../components/projects/ProjectCard';

const projectsData = [
  {
    slug: 'project-one',
    title: 'Creative Agency Website',
    shortDescription: 'A stunning website for a creative agency.',
    imageUrl: 'https://via.placeholder.com/800x600',
    technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    longDescription: 'This project involved building a fully responsive and animated website for a modern creative agency. The goal was to create a visually appealing site that showcases the agency\'s portfolio and services.',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    slug: 'project-two',
    title: 'E-commerce Platform',
    shortDescription: 'A feature-rich e-commerce platform.',
    imageUrl: 'https://via.placeholder.com/800x600',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    longDescription: 'A complete e-commerce solution with features like product management, user authentication, shopping cart, and payment integration. Built with a MERN stack.',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    slug: 'project-three',
    title: 'Portfolio Website',
    shortDescription: 'A personal portfolio to showcase my work.',
    imageUrl: 'https://via.placeholder.com/800x600',
    technologies: ['Next.js', 'Tailwind CSS', 'Vercel'],
    longDescription: 'This is the very portfolio you are looking at right now! It was a fun project to build and a great way to experiment with new technologies.',
    liveUrl: '#',
    repoUrl: '#',
  },
];

const ProjectsPage = () => {
  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          My Projects
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          A selection of my work.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </div>
  );
};

// This function is needed to make the data available to the project detail pages
export function getProjectsData() {
  return projectsData;
}

export default ProjectsPage;
