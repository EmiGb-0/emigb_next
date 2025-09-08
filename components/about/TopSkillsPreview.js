import { FaReact, FaNodeJs, FaSass } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss } from 'react-icons/si';

const skills = [
  { name: 'React', icon: <FaReact size={48} />, color: 'text-blue-500' },
  { name: 'Next.js', icon: <SiNextdotjs size={48} />, color: 'text-black' },
  { name: 'Node.js', icon: <FaNodeJs size={48} />, color: 'text-green-500' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss size={48} />, color: 'text-teal-500' },
  { name: 'Sass', icon: <FaSass size={48} />, color: 'text-pink-500' },
];

const TopSkillsPreview = () => {
  return (
    <div className="flex justify-center items-center space-x-8">
      {skills.map((skill, index) => (
        <div
          key={index}
          className="flex flex-col items-center space-y-2 transition-transform duration-300 ease-in-out transform hover:scale-110"
        >
          <div className={skill.color}>{skill.icon}</div>
          <p className="font-semibold text-gray-700">{skill.name}</p>
        </div>
      ))}
    </div>
  );
};

export default TopSkillsPreview;
