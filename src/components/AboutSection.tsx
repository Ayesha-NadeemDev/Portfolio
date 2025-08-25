import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

const AboutSection = () => {
  const { ref: textRef, isVisible: textVisible } = useIntersectionObserver();
  const { ref: imageRef, isVisible: imageVisible } = useIntersectionObserver();

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-emerald-400 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            ref={textRef}
            className={`transition-all duration-800 ${
              textVisible ? 'opacity-100 animate-slideInLeft' : 'opacity-0'
            }`}
          >
            <h3 
              className={`text-2xl font-semibold mb-6 text-blue-400 ${
                textVisible ? 'animate-fadeInStagger' : 'opacity-0'
              }`}
              style={{ animationDelay: '0.2s' }}
            >
              Passionate Full Stack Developer
            </h3>
            <p 
              className={`text-slate-300 text-lg leading-relaxed mb-6 ${
                textVisible ? 'animate-fadeInStagger' : 'opacity-0'
              }`}
              style={{ animationDelay: '0.4s' }}
            >
              Hello! I'm Ayesha Nadeem, a passionate and detail-oriented Web Developer with a strong focus on creating clean, responsive, and modern websites. I specialize in both frontend and backend development, with experience in building user-friendly interfaces and scalable web applications.
            </p>
            <p 
              className={`text-slate-300 text-lg leading-relaxed mb-6 ${
                textVisible ? 'animate-fadeInStagger' : 'opacity-0'
              }`}
              style={{ animationDelay: '0.6s' }}
            >
              I take pride in understanding each client's unique needs and delivering high-quality, customized solutions that meet expectations. Whether it's a personal site, business platform, or full-stack web app, I ensure clear communication, timely delivery, and professional results.
            </p>
            <p 
              className={`text-slate-300 text-lg leading-relaxed mb-8 ${
                textVisible ? 'animate-fadeInStagger' : 'opacity-0'
              }`}
              style={{ animationDelay: '0.8s' }}
            >
              Let's bring your ideas to life — I'm here to build something great for you!
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div 
                className={`text-center p-4 bg-slate-800 rounded-lg transform hover:scale-105 transition-all duration-300 ${
                  textVisible ? 'animate-fadeInStagger' : 'opacity-0'
                }`}
                style={{ animationDelay: '1s' }}
              >
                <div className="text-3xl font-bold text-emerald-400">2+</div>
                <div className="text-slate-400">Years Experience</div>
              </div>
              <div 
                className={`text-center p-4 bg-slate-800 rounded-lg transform hover:scale-105 transition-all duration-300 ${
                  textVisible ? 'animate-fadeInStagger' : 'opacity-0'
                }`}
                style={{ animationDelay: '1.2s' }}
              >
                <div className="text-3xl font-bold text-blue-400">20+</div>
                <div className="text-slate-400">Projects Completed</div>
              </div>
            </div>
          </div>

          <div
            ref={imageRef}
            className={`flex justify-center transition-all duration-800 ${
              imageVisible ? 'opacity-100 animate-slideInRight' : 'opacity-0'
            }`}
          >
            <img
              src="https://i.postimg.cc/WzWD2rg3/Snapchat-264755108-2.jpg"
              alt="Professional developer workspace"
              className="rounded-xl shadow-2xl w-full max-w-md transform hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
