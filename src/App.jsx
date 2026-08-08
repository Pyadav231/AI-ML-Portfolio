import './App.css';

function App() {
  const projects = [
    {
  title: "Adaptive RAG System",
  description:
    "An intelligent RAG system that dynamically selects retrieval strategies to improve answer relevance and reduce hallucinations.",
  tech: "Python • LangChain • FAISS • LLM • RAG",
  github: "https://github.com/Pyadav231/Adaptive-Rag",
  demo: "",
    },
    {
      title: "AI Research Agent",
      description:
        "An AI-powered research agent that uses LLMs and external APIs to gather, process and summarize information.",
      tech: "Python • LLM • APIs • Generative AI",
      github: "https://github.com/Pyadav231/AI-Research_Agent",
      demo: "",
    },
    {
      title: "Personal Knowledge Assistant",
      description:
        "A RAG-based assistant that allows users to interact with their own documents using natural language.",
      tech: "Python • RAG • LangChain • FAISS",
      github: "https://github.com/Pyadav231/Personal-knowledge-assistant",
      demo: "",
    },
    {
      title: "MindMirror – Multimodal AI",
      description:
        "A multimodal AI application combining emotion analysis, NLP and an interactive user interface.",
      tech: "Python • NLP • AI • Multimodal AI",
      github: "https://github.com/Pyadav231/MindMirror-AI-Mediator",
      demo: "",
    },
    {
      title: "Reddit Automation API",
      description:
        "An automation system integrating Selenium with FastAPI for automated Reddit workflows.",
      tech: "Python • Selenium • FastAPI • Streamlit",
      github: "https://github.com/Pyadav231/Reddit-Automation-API",
      demo: "",
    },
    {
  title: "AI Video Generator",
  description:
    "An AI-powered video generation and automation system that automatically creates videos from a topic using LLM-generated scripts, text-to-speech, images and automated video processing.",
  tech: "Python • Groq LLM • FastAPI • MoviePy • gTTS • Pillow",
  github: "https://github.com/Pyadav231/AI-Video-Generator",
  demo: "",
    },
  ];

  return (
    <div>
      {/* Navbar */}
      <nav>
        <h2>Pawan Yadav</h2>

        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a
             href="/Resume.pdf"
             target="_blank"
             rel="noreferrer"
          >
            Resume ↗
        </a>
      </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <p className="intro">Hello, I'm</p>

        <h1>Pawan Kumar Yadav</h1>

        <h2>AI/ML Engineer</h2>

        <p>
          I build intelligent applications using Machine Learning,
          Generative AI, RAG and Python.
        </p>

        <div className="buttons">
          <a href="#projects">View Projects</a>
          <a href="#contact">Contact Me</a>
        </div>
      </section>

      {/* About */}
      <section id="about">
        <h2>About Me</h2>

        <p>
          I am a Computer Science student passionate about Artificial
          Intelligence, Machine Learning and Generative AI. I enjoy
          building practical AI applications using Python, LLMs, RAG
          and modern AI frameworks.
        </p>
      </section>

      {/* Skills */}
      <section id="skills">
        <h2>Skills</h2>

        <div className="skills">
          <span>Python</span>
          <span>Machine Learning</span>
          <span>Deep Learning</span>
          <span>TensorFlow</span>
          <span>PyTorch</span>
          <span>Generative AI</span>
          <span>RAG</span>
          <span>LangChain</span>
          <span>NLP</span>
          <span>FAISS</span>
          <span>FastAPI</span>
          <span>SQL</span>
          <span>MongoDB</span>
          <span>Git & GitHub</span>
        </div>
      </section>

      {/* Projects */}
      <section id="projects">
        <h2>Featured Projects</h2>

        <div className="projects">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-number">
                0{index + 1}
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech}
              </div>

              <div className="project-buttons">
  <a
    href={project.github}
    target="_blank"
    rel="noreferrer"
  >
    GitHub ↗
  </a>

  {project.demo && (
    <a
      href={project.demo}
      target="_blank"
      rel="noreferrer"
    >
      Live Demo ↗
    </a>
  )}
</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
      <h2>Let's Connect</h2>

    <p>
    Interested in AI, Machine Learning and Generative AI?
    Let's connect.
    </p>

    <div className="contact-links">

    <a href="mailto:yadavpawan3167@gmail.com">
      📧 Email Me
    </a>

    <a href="tel:+917307162565">
      📱 Call Me
    </a>

    <a
      href="https://www.linkedin.com/in/pawankumaryadav23/"
      target="_blank"
      rel="noreferrer"
    >
      💼 LinkedIn
    </a>

    <a
      href="https://github.com/Pyadav231"
      target="_blank"
      rel="noreferrer"
    >
      💻 GitHub
    </a>

  </div>
</section>

      {/* Footer */}
      <footer>
        <p>© 2026 Pawan Kumar Yadav. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;