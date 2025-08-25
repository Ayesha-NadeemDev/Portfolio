import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Description } from '@radix-ui/react-toast';

const ProjectsSection = () => {
  const { ref, isVisible } = useIntersectionObserver();

  const projects = [
    {
      title: 'Crud',
      description: ' A simple CRUD app to manage residence details like city, address, and housing type.Users can add, view, edit, or delete entries — all stored  in browser memory without using any database.',
      image: 'https://i.postimg.cc/3NfMrj1d/Leonardo-Phoenix-10-A-sleek-animatedstyle-dashboard-UI-represe-2.jpg',
      tech: ['React', 'Tailwind CSS', 'Local Storage'],
      colors: ['bg-blue-500/20 text-blue-400', 'bg-cyan-500/20 text-cyan-400', 'bg-green-500/20 text-green-400']
    },
    {
      title: 'Blue Peak Tech Engineering',
      description:"Blue Tech Engineering – delivering innovative and reliable engineering solutions powered by technology.",
      image: 'https://i.postimg.cc/kgzLy1q2/pexels-cottonbro-6153740.jpg',
      tech: ['React', 'Django REST', 'WebSocket'],
      colors: ['bg-cyan-500/20 text-cyan-400', 'bg-blue-500/20 text-blue-400', 'bg-purple-500/20 text-purple-400']
    },
    {
      title: 'Appointment Booking Platform',
      description:"A smart and seamless platform to schedule, manage, and track appointments with ease.",
      image: 'https://i.postimg.cc/D0cKjq5t/pexels-pavel-danilyuk-6809657.jpg',
      tech: ['Next.js', 'Python', 'SQLite'],
      colors: ['bg-yellow-500/20 text-yellow-400', 'bg-blue-500/20 text-blue-400', 'bg-red-500/20 text-red-400']
    },
    {
      title: 'Innotechguru(Blogs/News)',
      description: 'Innotechguru – your go-to hub for the latest blogs and news in innovation and technology.',
      image: 'https://i.postimg.cc/rmrVJ0Bk/pexels-pixabay-415078-1.jpg',
      tech: ['React', 'Django', 'Maps API'],
      colors: ['bg-cyan-500/20 text-cyan-400', 'bg-blue-500/20 text-blue-400', 'bg-green-500/20 text-green-400']
    },
    {
      title: 'Abdullah Traders',
      description:"“Abdullah Traders – your trusted partner for quality trading and business solutions.”",
      image: "https://i.postimg.cc/6pgfPF7N/Leonardo-Phoenix-10-A-modern-and-professional-an-image-for-Abd-3.jpg",
      tech: ['React', 'Django', 'Maps API'],
      colors: ['bg-cyan-500/20 text-cyan-400', 'bg-blue-500/20 text-blue-400', 'bg-green-500/20 text-green-400']
    },
    {
      title: 'Real Estate Platform',
      description: 'Modern real estate platform with advanced search filters, virtual tours, and integrated mapping functionality for property listings.',
      image: 'https://i.postimg.cc/kg0Ws8ZJ/pexels-khwanchai-4161619.jpg',
      tech: ['React', 'Django', 'Database'],
      colors: ['bg-cyan-500/20 text-cyan-400', 'bg-blue-500/20 text-blue-400', 'bg-green-500/20 text-green-400']
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-emerald-400 mx-auto"></div>
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-800 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`bg-slate-800 rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-2xl group ${
                isVisible ? 'animate-fadeInUp' : ''
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-white">{project.title}</h3>
                <p className="text-slate-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-full text-sm ${project.colors[techIndex]}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-blue-400 hover:text-blue-300 p-0"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-emerald-400 hover:text-emerald-300 p-0"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
