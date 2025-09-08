import { motion } from 'framer-motion';

const timelineData = [
  {
    year: '2020',
    title: 'Started my Journey',
    description: 'Began my programming journey with a passion for building things for the web.',
  },
  {
    year: '2021',
    title: 'First Freelance Project',
    description: 'Landed my first freelance project, building a small business website from scratch.',
  },
  {
    year: '2022',
    title: 'Dived into React & Next.js',
    description: 'Fell in love with the component-based architecture of React and the power of Next.js.',
  },
  {
    year: '2023',
    title: 'Joined a Startup',
    description: 'Joined a fast-paced startup and contributed to a large-scale web application.',
  },
];

const InteractiveTimeline = () => {
  return (
    <div className="relative border-l-4 border-gray-200">
      {timelineData.map((item, index) => (
        <motion.div
          key={index}
          className="mb-8 ml-4"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className="absolute w-3 h-3 bg-gray-400 rounded-full -left-1.5 mt-1.5"></div>
          <p className="text-sm text-gray-500">{item.year}</p>
          <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
          <p className="text-base font-normal text-gray-600">{item.description}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default InteractiveTimeline;
