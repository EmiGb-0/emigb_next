const skillsData = {
  Frontend: [
    { name: 'HTML', proficiency: 95 },
    { name: 'CSS & Sass', proficiency: 90 },
    { name: 'JavaScript (ES6+)', proficiency: 90 },
    { name: 'React', proficiency: 85 },
    { name: 'Next.js', proficiency: 80 },
    { name: 'Tailwind CSS', proficiency: 90 },
  ],
  Backend: [
    { name: 'Node.js', proficiency: 75 },
    { name: 'Express', proficiency: 70 },
    { name: 'PHP', proficiency: 60 },
    { name: 'Laravel', proficiency: 65 },
  ],
  Databases: [
    { name: 'MySQL', proficiency: 70 },
    { name: 'PostgreSQL', proficiency: 65 },
    { name: 'MongoDB', proficiency: 60 },
  ],
  Tools: [
    { name: 'Git & GitHub', proficiency: 85 },
    { name: 'Webpack', proficiency: 60 },
    { name: 'Figma', proficiency: 70 },
  ],
};

const SkillsPage = () => {
  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          My Skills
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          A detailed look at my technical abilities.
        </p>
      </section>

      <div className="space-y-8">
        {Object.entries(skillsData).map(([category, skills]) => (
          <section key={category}>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill) => (
                <div key={skill.name} className="bg-white p-4 rounded-lg shadow-md">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold">{skill.name}</h3>
                    <span className="text-sm font-medium text-gray-500">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full"
                      style={{ width: `${skill.proficiency}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default SkillsPage;
