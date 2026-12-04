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
    <section className="min-h-screen flex items-center pt-16">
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
            Frontend Developer & Technical Support Specialist passionate about building clean user experiences and solving real technical problems.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/projects"
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
            >
              View My Work
            </a>
            <a
              href="/contact"
              className="px-6 py-3 border border-zinc-700 hover:border-zinc-500 text-white font-medium rounded-lg transition-colors"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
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


const Projects = () => {
  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Projects</h1>
        <p className="text-zinc-400 text-lg mb-16 max-w-2xl">
          A selection of projects I’ve worked on, from business websites to social platforms.
        </p>

        <div className="space-y-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group border border-zinc-800 rounded-xl p-6 hover:border-zinc-600 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold group-hover:text-orange-500 transition-colors">
                    {project.title}
                  </h2>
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

                <div className="flex gap-3">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="px-5 py-2.5 text-sm border border-zinc-700 hover:border-orange-500 hover:text-orange-500 rounded-lg transition-colors"
                  >
                    View Details
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 text-sm bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors"
                  >
                    Live Site
                  </a>
                </div>
              </div>
            </div>
          ))}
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