import { getProjectsData } from '../proyectos';
import Image from 'next/image';
import Link from 'next/link';

const ProjectDetailPage = ({ project }) => {
  if (!project) {
    return <div>Project not found.</div>;
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative h-96">
        <Image
          src={project.imageUrl}
          alt={project.title}
          layout="fill"
          objectFit="cover"
          className="rounded-lg"
        />
        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
          <h1 className="text-4xl font-bold text-white sm:text-6xl">{project.title}</h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column (Details) */}
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Project Details</h2>
            <h3 className="font-semibold mb-2">Technologies Used:</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="bg-gray-200 text-gray-800 px-2 py-1 rounded-md text-sm">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 space-y-4">
              {project.liveUrl && (
                <Link href={project.liveUrl} className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    View Live Project
                </Link>
              )}
              {project.repoUrl && (
                <Link href={project.repoUrl} className="block w-full text-center px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900">
                    View Code
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Right Column (Description) */}
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold">About this project</h2>
          <p className="mt-4 text-lg text-gray-600">{project.longDescription}</p>

          <h3 className="text-2xl font-bold mt-8">My Contribution</h3>
          <p className="mt-4 text-lg text-gray-600">
            [Placeholder for personal contribution. This is where you would describe your specific role and the challenges you solved in this project.]
          </p>
        </div>
      </section>
    </div>
  );
};

export async function getStaticPaths() {
  const projects = getProjectsData();
  const paths = projects.map((project) => ({
    params: { slug: project.slug },
  }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const projects = getProjectsData();
  const project = projects.find((p) => p.slug === params.slug);

  return {
    props: {
      project,
    },
  };
}

export default ProjectDetailPage;
