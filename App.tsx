
import React, { useState, useEffect, useRef } from 'react';
import { personalInfo, experiences, projects, skills, education, awards, navLinks, LinkedInIcon, GithubIcon, MailIcon, ExternalLinkIcon } from './constants';
import { Experience, Project, Skill, Education, Award } from './types';

// Helper component for consistent section layout
const Section: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
    <section id={id} className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-4xl mx-auto w-full">
            <h2 className="text-3xl font-bold text-slate-100 mb-2 relative inline-block">
                {title}
                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-toasted-caramel-500"></span>
            </h2>
            <div className="mt-12">{children}</div>
        </div>
    </section>
);

const Header: React.FC<{ activeSection: string }> = ({ activeSection }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-sm shadow-md">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <a href="#" className="text-2xl font-bold font-mono text-toasted-caramel-400 hover:text-toasted-caramel-300 transition-colors">VP</a>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                        activeSection === link.href.substring(1)
                                            ? 'bg-toasted-caramel-500 text-white'
                                            : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                                    }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="bg-slate-800 inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white">
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </nav>
            {isOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                         {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                                        activeSection === link.href.substring(1)
                                            ? 'bg-toasted-caramel-500 text-white'
                                            : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                                    }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                    </div>
                </div>
            )}
        </header>
    );
};

const Hero: React.FC = () => {
    const [typedText, setTypedText] = useState('');
    const textToType = personalInfo.title;

    useEffect(() => {
        let i = 0;
        const typingInterval = setInterval(() => {
            if (i < textToType.length) {
                setTypedText(prev => prev + textToType.charAt(i));
                i++;
            } else {
                clearInterval(typingInterval);
            }
        }, 100);

        return () => clearInterval(typingInterval);
    }, [textToType]);
    
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center text-center px-4">
            <div className="max-w-4xl mx-auto">
                <img src="https://picsum.photos/seed/vujjini/200/200" alt="Vujjini Poojitha" className="w-40 h-40 rounded-full mx-auto mb-6 border-4 border-toasted-caramel-500 shadow-lg"/>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">{personalInfo.name}</h1>
                <p className="text-xl md:text-2xl text-toasted-caramel-400 font-mono h-8">{typedText}<span className="animate-ping">|</span></p>
                <div className="mt-8 flex justify-center space-x-4">
                    <a href={personalInfo.resumeUrl} download className="bg-toasted-caramel-500 text-white font-semibold px-6 py-3 rounded-md hover:bg-toasted-caramel-600 transition-transform transform hover:scale-105">Download Resume</a>
                    <a href="#contact" className="bg-slate-700 text-white font-semibold px-6 py-3 rounded-md hover:bg-slate-600 transition-transform transform hover:scale-105">Contact Me</a>
                </div>
            </div>
        </section>
    );
};

const About: React.FC = () => (
    <Section id="about" title="About Me">
        <p className="text-lg text-slate-400 leading-relaxed">{personalInfo.objective}</p>
    </Section>
);

const ExperienceSection: React.FC = () => (
    <Section id="experience" title="Experience">
        <div className="space-y-12">
            {experiences.map((exp, index) => (
                <div key={index} className="relative pl-8 border-l-2 border-slate-700">
                    <div className="absolute -left-[11px] top-1 w-5 h-5 bg-toasted-caramel-500 rounded-full border-4 border-slate-900"></div>
                    <p className="text-sm font-semibold text-toasted-caramel-400">{exp.period}</p>
                    <h3 className="text-xl font-bold text-white mt-1">{exp.role}</h3>
                    <p className="text-md text-slate-400">{exp.company}</p>
                    <ul className="mt-4 space-y-2 list-disc list-inside text-slate-400">
                        {exp.description.map((desc, i) => <li key={i}>{desc}</li>)}
                    </ul>
                </div>
            ))}
        </div>
    </Section>
);

const ProjectsSection: React.FC = () => (
    <Section id="projects" title="Projects">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
                <div key={index} className="bg-slate-800 rounded-lg shadow-lg p-6 flex flex-col hover:transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="flex-grow">
                        <div className="flex justify-between items-start">
                             <h3 className="text-xl font-bold text-white">{project.title}</h3>
                             <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-toasted-caramel-400">
                                 <ExternalLinkIcon className="w-6 h-6"/>
                             </a>
                        </div>
                        <p className="text-sm text-toasted-caramel-400 mt-1">{project.category}</p>
                        <ul className="mt-4 space-y-2 text-slate-400 text-sm list-disc list-inside">
                           {project.description.map((desc, i) => <li key={i}>{desc}</li>)}
                        </ul>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-700">
                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((t, i) => <span key={i} className="bg-slate-700 text-toasted-caramel-300 text-xs font-mono px-2 py-1 rounded">{t}</span>)}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </Section>
);

const SkillsSection: React.FC = () => (
    <Section id="skills" title="Technical Skills">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skillGroup, index) => (
                <div key={index} className="bg-slate-800 p-6 rounded-lg">
                    <h3 className="text-xl font-bold text-toasted-caramel-400 mb-4">{skillGroup.category}</h3>
                    <div className="flex flex-wrap gap-2">
                        {skillGroup.items.map((skill, i) => (
                             <span key={i} className="bg-slate-700 text-slate-300 text-sm font-medium px-3 py-1 rounded-full">{skill}</span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </Section>
);

const EducationAndAwardsSection: React.FC = () => (
    <Section id="education" title="Education & Awards">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h3 className="text-2xl font-bold text-slate-100 mb-8 relative inline-block">Education</h3>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-slate-700">
                <div className="absolute -left-2 top-1.5 w-3 h-3 bg-toasted-caramel-500 rounded-full"></div>
                <p className="text-sm font-semibold text-toasted-caramel-400">{edu.period}</p>
                <h4 className="text-lg font-bold text-white mt-1">{edu.degree}</h4>
                <p className="text-md text-slate-400">{edu.institution}</p>
                <p className="text-sm text-slate-500 mt-1">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-100 mb-8 relative inline-block">Awards</h3>
          <div className="space-y-6">
            {awards.map((award, index) => (
              <div key={index} className="bg-slate-800 p-4 rounded-lg">
                  <p className="font-bold text-white">{award.title} <span className="text-xs font-mono text-toasted-caramel-400 ml-2">{award.date}</span></p>
                  <p className="text-sm text-slate-400">{award.issuer}</p>
                  <p className="text-sm text-slate-500 mt-2">{award.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
);


const Contact: React.FC = () => (
    <Section id="contact" title="Get In Touch">
        <div className="text-center">
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                I'm currently seeking new opportunities and would love to hear from you. Whether you have a question or just want to say hi, feel free to reach out. Let's create something amazing together!
            </p>
            <a href={`mailto:${personalInfo.email}`} className="mt-8 inline-block bg-toasted-caramel-500 text-white font-bold text-lg px-8 py-4 rounded-lg hover:bg-toasted-caramel-600 transition-transform transform hover:scale-105">
                Say Hello
            </a>
        </div>
    </Section>
);


const Footer: React.FC = () => (
    <footer className="bg-slate-900 border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
            <div className="flex justify-center space-x-6 mb-4">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-toasted-caramel-400 transition-colors"><GithubIcon className="w-6 h-6"/></a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-toasted-caramel-400 transition-colors"><LinkedInIcon className="w-6 h-6"/></a>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-toasted-caramel-400 transition-colors"><MailIcon className="w-6 h-6"/></a>
            </div>
            <p>&copy; {new Date().getFullYear()} Vujjini Poojitha. All rights reserved.</p>
            <p className="text-sm text-slate-500 mt-2">Built with React & Tailwind CSS.</p>
        </div>
    </footer>
);

export default function App() {
    const [activeSection, setActiveSection] = useState('hero');
    const observer = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        observer.current = new IntersectionObserver(
            (entries) => {
                const visibleSection = entries.find((entry) => entry.isIntersecting)?.target;
                if (visibleSection) {
                    setActiveSection(visibleSection.id);
                }
            },
            { threshold: 0.5 }
        );

        const sections = document.querySelectorAll('section');
        sections.forEach((section) => {
            observer.current?.observe(section);
        });

        return () => {
            sections.forEach((section) => {
                observer.current?.unobserve(section);
            });
        };
    }, []);

    return (
        <div className="bg-slate-900">
            <Header activeSection={activeSection} />
            <main>
                <Hero />
                <About />
                <ExperienceSection />
                <ProjectsSection />
                <SkillsSection />
                <EducationAndAwardsSection />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}
