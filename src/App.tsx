import { Routes, Route, Link, useParams } from 'react-router-dom';
import { projects } from './data/projects';
import { personal } from './data/personal';
import { experience } from './data/experience';
import { education } from './data/education';
import { certifications } from './data/certifications';
import { skills } from './data/skills';
import Navbar from './components/Navbar';
import Footer from './components/Footer';


const Home = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-[85vh] flex items-center">
        <div className="max-w-6xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <p className="text-orange-500 font-medium mb-4">Hey, I’m</p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Destiny Obinna<br />
              Ukachukwu
            </h1>

            <p className="mt-4 text-xl text-zinc-400">
              Frontend Developer · Technical Support Specialist · Creator
            </p>

            <p className="mt-6 text-zinc-400 text-lg max-w-2xl leading-relaxed">
              I build clean, user-focused interfaces and solve real technical problems.
              Currently working on frontend development and running DrexHub.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
              >
                View My Work
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 border border-zinc-700 hover:border-zinc-500 text-white font-medium rounded-lg transition-colors"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-24 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold">Featured Projects</h2>
              <p className="text-zinc-400 mt-2">Some of the work I’ve been building</p>
            </div>
            <Link
              to="/projects"
              className="text-orange-500 hover:text-orange-400 text-sm font-medium hidden sm:block"
            >
              View all →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project) => (
              <Link
                key={project.id}
                to="/projects"
                className="group border border-zinc-800 rounded-xl p-6 hover:border-zinc-600 transition-all"
              >
                <h3 className="text-xl font-semibold group-hover:text-orange-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-zinc-400 mt-3 text-sm leading-relaxed line-clamp-3">
                  {project.shortDescription}
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-500"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Snapshot */}
      <section className="py-24 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-4">What I Work With</h2>
          <p className="text-zinc-400 mb-12 max-w-2xl">
            A mix of frontend development, design tools, and technical support skills.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((group) => (
              <div key={group.category} className="border border-zinc-800 rounded-xl p-6">
                <h3 className="font-medium mb-4 text-orange-500">{group.category}</h3>
                <ul className="space-y-2 text-zinc-400 text-sm">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const About = () => {
  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6">About Me</h1>
        <p className="text-zinc-400 text-lg max-w-3xl leading-relaxed mb-16">
          {personal.bio}
        </p>

        {/* Experience */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold mb-8 text-orange-500">Experience</h2>
          <div className="space-y-10">
            {experience.map((job, index) => (
              <div key={index} className="border-l-2 border-zinc-800 pl-6">
                <h3 className="text-xl font-medium">{job.role}</h3>
                <p className="text-zinc-400 mt-1">
                  {job.company} · {job.period}
                </p>
                <ul className="mt-4 space-y-2 text-zinc-400">
                  {job.description.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-orange-500">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold mb-8 text-orange-500">Education</h2>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index}>
                <h3 className="text-xl font-medium">{edu.degree}</h3>
                <p className="text-zinc-400 mt-1">
                  {edu.institution} · {edu.period}
                </p>
                <p className="text-zinc-500 mt-2">{edu.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold mb-8 text-orange-500">Certifications</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
                <h3 className="font-medium">{cert.name}</h3>
                <p className="text-zinc-400 text-sm mt-1">{cert.issuer}</p>
                <p className="text-zinc-500 text-sm mt-1">{cert.date}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-2xl font-semibold mb-8 text-orange-500">Skills</h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {skills.map((skillGroup, index) => (
              <div key={index}>
                <h3 className="font-medium mb-3">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-sm bg-zinc-900 border border-zinc-800 rounded-full text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

import { useState } from 'react';

const Projects = () => {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const toggleProject = (id: string) => {
    setActiveProject(activeProject === id ? null : id);
  };

  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Projects</h1>
        <p className="text-zinc-400 text-lg mb-16 max-w-2xl">
          A selection of projects I’ve worked on. Click “View Details” to expand and see a live preview.
        </p>

        <div className="space-y-6">
          {projects.map((project) => {
            const isOpen = activeProject === project.id;

            return (
              <div
                key={project.id}
                className={`border rounded-xl overflow-hidden transition-all duration-300 ${
                  isOpen ? "border-orange-500/50" : "border-zinc-800 hover:border-zinc-600"
                }`}
              >
                {/* Card Header */}
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-semibold">{project.title}</h2>
                      <p className="text-zinc-400 mt-2 max-w-2xl">
                        {project.shortDescription}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-4">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => toggleProject(project.id)}
                      className="px-5 py-2.5 text-sm border border-zinc-700 hover:border-orange-500 hover:text-orange-500 rounded-lg transition-colors whitespace-nowrap"
                    >
                      {isOpen ? "Close" : "View Details"}
                    </button>
                  </div>
                </div>

                {/* Expanded Content */}
                {isOpen && (
                  <div className="border-t border-zinc-800 px-6 pb-6">
                    <div className="pt-6 grid lg:grid-cols-2 gap-8">
                      {/* Description */}
                      <div>
                        <h3 className="font-medium mb-3 text-orange-500">About the project</h3>
                        <p className="text-zinc-400 leading-relaxed mb-6">
                          {project.description}
                        </p>

                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors"
                        >
                          Visit Live Site 
                        </a>
                      </div>

                      {/* Live Preview */}
                      <div>
                        <h3 className="font-medium mb-3 text-orange-500">Live Preview</h3>
                        <div className="aspect-video bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
                          <iframe
                            src={project.liveUrl}
                            title={project.title}
                            className="w-full h-full"
                            loading="lazy"
                          />
                        </div>
                        <p className="text-xs text-zinc-500 mt-2">
                          Note: Some websites may block being embedded.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
const Contact = () => {
  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
        <p className="text-zinc-400 text-lg mb-12">
          Have a project in mind or an opportunity to discuss? I'd love to hear from you.
        </p>

        {/* Contact Form */}
        <form className="space-y-6 mb-16">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg focus:outline-none focus:border-orange-500 transition-colors resize-none"
              placeholder="Tell me about your project or opportunity..."
            />
          </div>

          <button
            type="submit"
            className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
          >
            Send Message
          </button>
        </form>

        {/* Contact Info */}
        <div className="border-t border-zinc-800 pt-10">
          <h2 className="text-xl font-semibold mb-6">Other ways to reach me</h2>
          
          <div className="space-y-4 text-zinc-400">
            <p>
              <span className="text-white font-medium">Email:</span>{" "}
              <a href="mailto:destinyvin07@gmail.com" className="hover:text-orange-500 transition-colors">
                destinyvin07@gmail.com
              </a>
            </p>
            <p>
              <span className="text-white font-medium">LinkedIn:</span>{" "}
              <a
                href="https://www.linkedin.com/in/destiny-ukachukwu-4361863a9"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-500 transition-colors"
              >
                destiny-ukachukwu
              </a>
            </p>
            <p>
              <span className="text-white font-medium">Location:</span> Aba, Abia, Nigeria
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="pt-32 px-6 max-w-6xl mx-auto text-center">
        <h1 className="text-3xl font-bold">Project not found</h1>
        <Link to="/projects" className="text-orange-500 mt-4 inline-block">
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/projects"
          className="text-zinc-400 hover:text-orange-500 transition-colors text-sm"
        >
          ← Back to Projects
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
          {project.title}
        </h1>

        <p className="text-zinc-400 text-lg leading-relaxed mb-8">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-10">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-sm bg-zinc-900 border border-zinc-800 rounded-full text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
        >
          Visit Live Site →
        </a>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;