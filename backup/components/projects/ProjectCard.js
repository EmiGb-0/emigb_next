import Image from 'next/image';
import Link from 'next/link';

const ProjectCard = ({ project }) => {
  return (
    <Link href={`/proyectos/${project.slug}`} className="block group">
      <div className="relative overflow-hidden rounded-lg shadow-lg">
        <Image
          src={project.imageUrl}
          alt={project.title}
          width={800}
          height={600}
          className="w-full h-full object-cover transition-transform duration-500 ease-in-out transform group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="text-center text-white p-4">
            <h3 className="text-xl font-bold">{project.title}</h3>
            <p className="mt-2">{project.shortDescription}</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md">
              View More
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
