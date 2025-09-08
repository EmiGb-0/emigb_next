import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          My Portfolio
        </Link>
        <div className="space-x-4">
          <Link href="/sobre-mi" className="hover:text-gray-300">
            About Me
          </Link>
          <Link href="/proyectos" className="hover:text-gray-300">
            Projects
          </Link>
          <Link href="/skills" className="hover:text-gray-300">
            Skills
          </Link>
          <Link href="/contacto" className="hover:text-gray-300">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
