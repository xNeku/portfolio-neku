"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Gamepad2, Code, Terminal, ExternalLink, Download, ChevronDown, School, Globe, Briefcase, MonitorPlay } from "lucide-react";

// --- DICCIONARIO DE IDIOMAS ---
const TRANSLATIONS = {
  es: {
    role1: "Game Dev",
    role2: "SysAdmin",
    role3: "Software Engineer",
    student: "Estudiante de último año",
    degree: "Ingeniería Informática en Tecnologías de la Información",
    school: "Escuela Politécnica de Ingeniería de Gijón",
    education: "Formación",
    status_work: "TRABAJANDO EN:",
    status_job: "BUSCANDO TRABAJO:",
    status_job_text: "Industria del Videojuego / Dev",
    status_play: "JUGANDO A:",
    projects_title: "Proyectos Destacados",
    download_btn: "Descargar / Ver",
    code_btn: "Ver Código",
    about_me: "Sobre mí",
    about_text: "Apasionado del hardware, la auto-custodia de datos y los RPGs."
  },
  en: {
    role1: "Game Dev",
    role2: "SysAdmin",
    role3: "Software Engineer",
    student: "Final Year Student",
    degree: "Computer Engineering in Information Technology",
    school: "Polytechnic School of Engineering of Gijón",
    education: "Education",
    status_work: "CURRENTLY WORKING ON:",
    status_job: "LOOKING FOR JOB:",
    status_job_text: "Game Industry / Software Dev",
    status_play: "PLAYING:",
    projects_title: "Featured Projects",
    download_btn: "Download / View",
    code_btn: "View Source",
    about_me: "About Me",
    about_text: "Hardware enthusiast, self-hosting advocate & RPG lover."
  }
};

// --- DATOS DE PROYECTOS (Con soporte para 2 idiomas) ---
const getProjects = (lang) => [
  {
    id: 1,
    title: "PokeRat",
    category: "Python Tool",
    shortDesc: lang === 'es' ? "Analizador de partidas y asistente." : "Save file analyzer & team assistant.",
    fullDesc: lang === 'es' 
      ? "Una herramienta de escritorio desarrollada en Python que lee archivos de guardado (.sav) de juegos de Pokémon. Analiza tu equipo actual, sugiere mejoras basadas en tipos y estadísticas, y te ayuda a planificar tu estrategia competitiva."
      : "A desktop tool developed in Python that reads Pokemon save files (.sav). It analyzes your current team, suggests improvements based on types/stats, and helps plan your competitive strategy.",
    tech: ["Python", "Tkinter", "Data Analysis"],
    image: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&q=80&w=1000",
    downloadLink: "#",
    videoLink: "#"
  },
  {
    id: 2,
    title: "Project: Stealth",
    category: "Godot Game",
    shortDesc: lang === 'es' ? "Mi primer juego de sigilo en Godot." : "My first stealth game in Godot.",
    fullDesc: lang === 'es'
      ? "Un videojuego top-down de sigilo donde el jugador debe infiltrarse en una base enemiga evitando conos de visión y cámaras de seguridad. Implementa sistemas de IA básica, pathfinding y gestión de estados de alerta."
      : "A top-down stealth game where the player must infiltrate an enemy base avoiding vision cones and security cameras. Implements basic AI, pathfinding, and alert state management.",
    tech: ["Godot 4", "GDScript", "2D Design"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000",
    downloadLink: "#",
    videoLink: "#"
  }
];

export default function Home() {
  const [lang, setLang] = useState('es'); // Estado del idioma ('es' o 'en')
  const t = TRANSLATIONS[lang]; // Texto actual
  const projects = getProjects(lang);
  const [selectedProject, setSelectedProject] = useState(projects[0]);

  const toggleLanguage = () => {
    setLang(prev => prev === 'es' ? 'en' : 'es');
    // Actualizar también el proyecto seleccionado para que se traduzca al vuelo
    const currentId = selectedProject.id;
    const newProjects = getProjects(lang === 'es' ? 'en' : 'es'); // Lógica inversa porque el estado aún no cambió
    setSelectedProject(newProjects.find(p => p.id === currentId));
  };

  const scrollToDetails = (project) => {
    setSelectedProject(project);
    document.getElementById("project-details").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-purple-500/30 relative">
      
      {/* BOTÓN DE IDIOMA FLOTANTE */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleLanguage}
        className="fixed top-6 right-6 z-50 bg-neutral-800/80 backdrop-blur-md border border-neutral-700 p-3 rounded-full text-white shadow-lg flex items-center gap-2 group"
      >
        <Globe size={20} className="text-blue-400 group-hover:rotate-180 transition-transform duration-500" />
        <span className="font-bold text-sm w-6">{lang.toUpperCase()}</span>
      </motion.button>

      {/* =========================================
          SECCIÓN 1: HERO
      ========================================= */}
      <div className="min-h-screen flex flex-col justify-center p-4 md:p-8 max-w-6xl mx-auto">
        
        {/* HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 mt-10 md:mt-0"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 text-transparent bg-clip-text">
            Neku.
          </h1>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-lg md:text-2xl text-neutral-300 font-light items-center">
            <span className="flex items-center gap-2"><Gamepad2 className="text-purple-400" size={24}/> {t.role1}</span>
            <span className="text-neutral-700 hidden md:inline">|</span>
            <span className="flex items-center gap-2"><Terminal className="text-blue-400" size={24}/> {t.role2}</span>
            <span className="text-neutral-700 hidden md:inline">|</span>
            <span className="flex items-center gap-2"><Code className="text-emerald-400" size={24}/> {t.role3}</span>
          </div>
        </motion.div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[500px]">
          
          {/* CAJA 1: FORMACIÓN */}
          <Card className="col-span-1 md:col-span-2 md:row-span-2 bg-neutral-900 border-neutral-800 p-8 flex flex-col justify-between group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <School size={100} />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <School className="text-emerald-400" /> {t.education}
              </h2>
              <p className="text-neutral-400 mt-2 text-lg">{t.student}</p>
              <p className="text-white font-semibold text-lg md:text-xl mt-1 leading-tight">
                {t.degree}
              </p>
              <p className="text-neutral-500 mt-1 text-sm">{t.school}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
               <Tag>Godot</Tag><Tag>Unity</Tag><Tag>C#</Tag><Tag>Python</Tag>
               <Tag>Java</Tag><Tag>React</Tag><Tag>Next.js</Tag><Tag>SQL</Tag>
            </div>
          </Card>

          {/* CAJA 2: GITHUB */}
          <a href="https://github.com/xNeku" target="_blank" rel="noopener noreferrer" className="col-span-1 h-full">
            <Card className="h-full bg-neutral-800 hover:bg-neutral-700 border-neutral-700 flex flex-col items-center justify-center cursor-pointer group transition-colors">
              <Github className="w-12 h-12 text-white mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold">GitHub</span>
            </Card>
          </a>

          {/* CAJA 3: LINKEDIN */}
          <a href="https://www.linkedin.com/in/nicolás-díaz-ulloa-5398b9314/" target="_blank" rel="noopener noreferrer" className="col-span-1 h-full">
            <Card className="h-full bg-blue-950/30 hover:bg-blue-900/40 border-blue-800/50 flex flex-col items-center justify-center cursor-pointer group transition-colors">
              <Linkedin className="w-12 h-12 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-blue-200">LinkedIn</span>
            </Card>
          </a>

           {/* CAJA 4: STATUS (MULTIPLE) */}
           <Card className="col-span-1 md:col-span-2 bg-neutral-900 border-neutral-800 p-6 flex flex-col justify-center gap-4">
              
              {/* Status 1: Working On */}
              <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></div>
                 <div className="font-mono text-xs text-neutral-400">
                    {t.status_work} <span className="text-white font-bold ml-1">STEALTH GAME v0.15</span>
                 </div>
              </div>

              {/* Status 2: Open to Work */}
              <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse shadow-[0_0_8px_#f97316]"></div>
                 <div className="font-mono text-xs text-neutral-400">
                    {t.status_job} <span className="text-orange-200 font-bold ml-1">{t.status_job_text}</span>
                 </div>
              </div>

              {/* Status 3: Playing */}
              <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse shadow-[0_0_8px_#a855f7]"></div>
                 <div className="font-mono text-xs text-neutral-400">
                    {t.status_play} <span className="text-purple-300 font-bold ml-1">ELDEN RING</span>
                 </div>
              </div>

           </Card>
        </div>

        {/* SCROLL DOWN */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-0 right-0 flex justify-center text-neutral-500 pointer-events-none"
        >
          <ChevronDown />
        </motion.div>
      </div>

      {/* =========================================
          SECCIÓN 2: CARRUSEL
      ========================================= */}
      <div className="py-20 bg-neutral-900/50 border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Code className="text-purple-400" /> {t.projects_title}
          </h2>
          
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x scrollbar-hide">
            {projects.map((project) => (
              <motion.div 
                key={project.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => scrollToDetails(project)}
                className={`min-w-[300px] md:min-w-[400px] bg-neutral-800 rounded-2xl overflow-hidden cursor-pointer border-2 snap-center transition-all ${selectedProject.id === project.id ? 'border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.2)]' : 'border-neutral-700'}`}
              >
                <div className="h-48 bg-neutral-700 relative">
                   <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
                   <div className="absolute bottom-2 left-2 px-3 py-1 bg-black/70 rounded-full text-xs font-bold text-white backdrop-blur-sm">
                      {project.category}
                   </div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                  <p className="text-sm text-neutral-400">{project.shortDesc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================
          SECCIÓN 3: DETALLE
      ========================================= */}
      <div id="project-details" className="min-h-screen py-20 px-4 max-w-6xl mx-auto flex items-center">
        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedProject.id + lang} // Clave compuesta para animar si cambia el idioma
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="w-full grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            <div className="rounded-3xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-2xl h-[300px] md:h-[500px] relative">
               <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex items-end p-8 md:hidden">
                  <h2 className="text-3xl font-bold">{selectedProject.title}</h2>
               </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="mb-6">
                 <h2 className="text-4xl md:text-5xl font-bold mb-4 hidden md:block">{selectedProject.title}</h2>
                 <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.tech.map(t => (
                      <span key={t} className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-300 rounded-full text-sm">
                        {t}
                      </span>
                    ))}
                 </div>
                 <p className="text-lg text-neutral-300 leading-relaxed mb-8">
                   {selectedProject.fullDesc}
                 </p>
              </div>

              <div className="flex gap-4">
                <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-neutral-200 transition-colors">
                  <Download size={20} /> {t.download_btn}
                </button>
                <button className="flex items-center gap-2 border border-neutral-700 px-6 py-3 rounded-full font-bold hover:bg-neutral-800 transition-colors">
                  <ExternalLink size={20} /> {t.code_btn}
                </button>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

    </main>
  );
}

// --- COMPONENTES AUXILIARES ---
function Card({ children, className }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`relative rounded-3xl overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Tag({ children }) {
  return (
    <span className="px-2 py-1 bg-black/30 rounded text-xs font-mono text-neutral-400 border border-white/10">
      {children}
    </span>
  );
}