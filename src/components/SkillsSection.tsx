import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

const SkillsSection = () => {
  const { ref, isVisible } = useIntersectionObserver();

  const skills = [
    { name: 'Python', icon: '🐍', color: 'text-blue-400' },
    { name: 'Full Stack', icon: '📚', color: 'text-emerald-500' },
    { name: 'HTML', icon: '🌐', color: 'text-orange-500' },
    { name: 'CSS', icon: '🎨', color: 'text-blue-500' },
    { name: 'JavaScript', icon: '⚡', color: 'text-yellow-500' },
    { name: 'Django', icon: '🔧', color: 'text-green-500' },
    { name: 'Tailwind CSS', icon: '💨', color: 'text-cyan-400' },
    { name: 'Bootstrap', icon: '📱', color: 'text-purple-500' },
    { name: 'React.js', icon: '⚛️', color: 'text-cyan-400' },
    { name: 'Next.js', icon: '🚀', color: 'text-white' },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Skills & Technologies</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-emerald-400 mx-auto"></div>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 transition-all duration-800 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`bg-slate-800 p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-300 hover:bg-slate-700 cursor-pointer group ${
                isVisible ? 'animate-fadeInUp' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`text-4xl mb-4 group-hover:animate-bounce ${skill.color}`}>
                {skill.icon}
              </div>
              <h3 className="font-semibold text-white">{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
