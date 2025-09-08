import Image from 'next/image';
import InteractiveTimeline from '../components/about/InteractiveTimeline';
import TopSkillsPreview from '../components/about/TopSkillsPreview';
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const AboutMePage = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="text-center"
      >
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          About Me
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          A little bit about my journey, my passion, and my skills.
        </p>
      </motion.section>

      {/* Main Content - Two Column Layout */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
      >
        <div className="md:col-span-1">
          <Image
            src="https://via.placeholder.com/500" // Placeholder image
            alt="My Photo"
            width={500}
            height={500}
            className="rounded-lg shadow-lg"
          />
        </div>
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold text-gray-900">My Story</h2>
          <p className="mt-4 text-gray-600">
            This is where the narrative about my journey as a developer will go. It will be a compelling story that highlights my passion for technology and my commitment to creating innovative solutions. From my first "Hello, World!" to my latest project, I'll share the key moments that have shaped my career.
          </p>
          <p className="mt-4 text-gray-600">
            My philosophy is to build things that are not only functional but also beautiful and intuitive. I believe that good design and clean code are two sides of the same coin.
          </p>
        </div>
      </motion.section>

      {/* Interactive Timeline Section */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-3xl font-bold text-center text-gray-900">My Journey</h2>
        <div className="mt-8 max-w-3xl mx-auto">
          <InteractiveTimeline />
        </div>
      </motion.section>

      {/* Top Skills Preview Section */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-3xl font-bold text-center text-gray-900">Top Skills</h2>
        <div className="mt-8">
          <TopSkillsPreview />
        </div>
      </motion.section>
    </div>
  );
};

export default AboutMePage;
