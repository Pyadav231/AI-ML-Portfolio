import { useEffect, useState } from "react";
import "./App.css";

const projects = [

  [
    "01",
    "Adaptive RAG System",
    "An adaptive Retrieval-Augmented Generation system that processes documents, creates embeddings, and retrieves relevant context using vector search to generate accurate and context-aware responses. The system combines adaptive retrieval with LLM-based generation to improve the relevance and quality of responses.",
    ["Python", "LangChain", "LangGraph", "FAISS", "FastAPI", "MongoDB"],
    "https://github.com/Pyadav231/Adaptive-Rag"
  ],

  [
    "02",
    "AI Research Agent",
    "An LLM-powered research agent that uses external APIs and intelligent retrieval to gather, analyze, and summarize information. It automates the research workflow by combining language models, API integration, and retrieval techniques to provide useful AI-assisted research results.",
    ["Python", "LLMs", "APIs", "LangChain", "FastAPI"],
    "https://github.com/Pyadav231/AI-Research_Agent"
  ],

  [
    "03",
    "Personal Knowledge Assistant",
    "A RAG-based personal knowledge assistant that allows users to interact with their own documents and retrieve relevant information through semantic search and LLM-powered responses. Documents are processed, embedded, and retrieved to provide context-aware answers based on the user's knowledge base.",
    ["Python", "LangChain", "RAG", "FastAPI", "FAISS", "MongoDB"],
    "https://github.com/Pyadav231/Personal-knowledge-assistant"
  ],

  [
    "04",
    "AI Video Generator",
    "An AI-powered video generation application designed to automate the content creation workflow by combining AI-generated content with video processing and generation capabilities. The project explores how Generative AI can be used to simplify and automate video creation.",
    ["Python", "AI", "Generative AI"],
    "https://github.com/Pyadav231/AI-Video-Generator"
  ]

];

const skills = {
  "AI / ML":["Machine Learning","Deep Learning","NLP","Generative AI","Prompt Engineering","Feature Engineering"],
  "LLMs & Agents":["Gemini","OpenAI","LangChain","LangGraph"],
  "Programming & Frameworks":["Python","C++","R","Flask","FastAPI","Streamlit","Roboflow","SQL"],
  "Cloud & DevOps":["AWS EC2","AWS Bedrock","AWS Lambda","Google Cloud","BigQuery","DataFlow","Pub/Sub","Docker","GitHub Actions"],
  "Databases & Data":["MySQL","MongoDB","PostgreSQL","FAISS","Apache Airflow","ETL Pipelines","DBT"],
  "Tools & Visualization":["Git","GitHub","Tableau","Power BI","Matplotlib","Seaborn"]
};

function App(){
  const [dark,setDark]=useState(true),[menu,setMenu]=useState(false);
  useEffect(() => {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}, [dark]);
  useEffect(()=>{
    const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");ob.unobserve(e.target)}}),{threshold:.1});
    document.querySelectorAll(".reveal").forEach(x=>ob.observe(x)); return()=>ob.disconnect();
  },[]);
  const nav=["About","Skills","Projects","Experience","Education","Contact"];
  return <div>
    <nav><a className="logo" href="#home">PKY.</a>
      <div className={"links "+(menu?"open":"")}>{nav.map(x=><a key={x} href={"#"+x.toLowerCase()} onClick={()=>setMenu(false)}>{x}</a>)}</div>
      <div className="actions"><a className="resume" href="/resume.pdf" target="_blank">resume ↗</a><button onClick={()=>setDark(!dark)}>{dark?"☀":"☾"}</button><span className="hamb" onClick={()=>setMenu(!menu)}>☰</span></div>
    </nav>

    <section id="home" className="hero"><div className="glow"/>
      <div className="heroGrid"><div>
        <div className="tag">Available for AI/ML internships & collaborations</div>
        <h1>Pawan Kumar<br/><span>Yadav</span></h1>
        <h3>AI/ML Engineer · Generative AI Engineer · RAG · Python</h3>
        <p>AI/ML Engineer building Python-based Machine Learning and Generative AI applications through academic study and hands-on personal projects.</p>
        <div className="buttons"><a className="primary" href="#projects">View Projects →</a><a className="outline" href="/Resume.pdf" target="_blank">View Resume ↗</a></div>
        <div className="stats">
  <div>
    <b>3+</b>
    <small>AI Projects</small>
  </div>

  <div>
    <b>RAG</b>
    <small>Core Focus</small>
  </div>

  <div>
    <b>2028</b>
    <small>Graduation</small>
  </div>
</div>
      </div><div className="avatar">PKY</div></div>
    </section>

    <section id="about"><label>WHO I AM</label><h2>About Me</h2><i/>
      <div className="about"><div className="card reveal">{[["🎓","Education","B.Tech — CS & IT"],["🏫","University","SAGE University, Indore"],["📅","Graduation","June 2028"],["📍","Location","Indore, India"],["⚡","Focus","GenAI, RAG, AI Applications"]].map(x=><div className="info" key={x[1]}><em>{x[0]}</em><span><small>{x[1]}</small><strong>{x[2]}</strong></span></div>)}</div>
      <div className="aboutText reveal"><p>I am a Computer Science and Information Technology student focused on Artificial Intelligence, Machine Learning and Generative AI.</p><p>My practical work includes RAG systems, LLM-powered workflows, semantic search, embeddings, vector databases and API-based AI applications using Python, LangChain, LangGraph and FastAPI.</p><p>I enjoy turning AI concepts into practical projects and continuously improving my skills through hands-on development and certifications.</p></div></div>
    </section>

    <section id="skills" className="wide"><div className="inner"><label>WHAT I WORK WITH</label><h2>Skills & Technologies</h2><i/><div className="skillGrid">{Object.entries(skills).map(([k,v])=><div className="card reveal" key={k}><h4>{k}</h4><div className="tags">{v.map(s=><span key={s}>{s}</span>)}</div></div>)}</div></div></section>

    <section id="projects"><label>WHAT I'VE BUILT</label><h2>Featured Projects</h2><i/><div className="projectGrid">{projects.map(p=><article className="project card reveal" key={p[1]}><b className="num">{p[0]}</b><div className="tags">{p[3].map(s=><span key={s}>{s}</span>)}</div><h3>{p[1]}</h3><p>{p[2]}</p><a href={p[4]} target="_blank" className="gh">GitHub ↗</a></article>)}</div></section>

    <section id="experience"><label>MY JOURNEY</label><h2>Experience</h2><i/><div className="timeline reveal"><div className="dot">💼</div><div className="card"><div className="expHead"><div><h3>Data Science Intern</h3><b>Afame Technologies, India</b></div><span>02/2026 – 04/2026</span></div><ul><li>Rebuilt sales forecasting with Python ML models trained on 5M+ historical transaction records.</li><li>Improved forecast accuracy by 20% and saved approximately 8 hours of manual work per week.</li><li>Used SQL and Pandas to identify three high-value underserved market segments.</li><li>Cleaned 3+ datasets and created visualizations to identify actionable trends.</li></ul></div></div></section>

    <section id="education"><label>ACADEMIC BACKGROUND</label><h2>Education & Certifications</h2><i/><div className="eduGrid"><div className="card reveal"><h3>🎓 B.Tech — Computer Science and Information Technology</h3><b>SAGE University, Indore</b><p>Expected June 2028 · Current CGPA: 7.6</p></div>{["100 Days of Code: The Complete Python Pro Bootcamp — Udemy","Data Analysis Using Python","Databases and SQL for Data Science with Python"].map(x=><div className="card reveal" key={x}><h3>📜 {x}</h3><p>Certification</p></div>)}</div></section>

    <section id="contact" className="wide"><div className="inner"><label>LET'S CONNECT</label><h2>Get In Touch</h2><i/><div className="contact"><div className="reveal"><p>I am open to AI/ML internships, collaborations and opportunities where I can build practical AI solutions and grow as an engineer.</p><div className="contactLinks">{[["✉️","Email","yadavpawan3167@gmail.com","mailto:yadavpawan3167@gmail.com"],["📞","Phone","+91 7307162565","tel:+917307162565"],["💼","LinkedIn","pawankumaryadav23","https://www.linkedin.com/in/pawankumaryadav23/"],["🐙","GitHub","Pyadav231","https://github.com/Pyadav231"]].map(x=><a href={x[3]} target={x[3].startsWith("http")?"_blank":undefined} key={x[1]}><em>{x[0]}</em><span><small>{x[1]}</small><strong>{x[2]}</strong></span></a>)}</div></div><div className="contactBtns reveal"><a className="primary" href="mailto:yadavpawan3167@gmail.com?subject=AI/ML%20Opportunity">Email Me About an Opportunity →</a><a className="outline" href="https://www.linkedin.com/in/pawankumaryadav23/" target="_blank">Connect on LinkedIn ↗</a></div></div></div></section>
    <footer>Designed & built by <b>Pawan Kumar Yadav</b> · AI/ML Portfolio</footer>
  </div>
}
export default App;
