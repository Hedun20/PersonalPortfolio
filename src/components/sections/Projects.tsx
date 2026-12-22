import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface ProjectCardProps {
  name: string;
  description: string;
  technologies: string[];
  focus: string;
  color: string;
  index: number;
}

function ProjectCard({ name, description, technologies, focus, color, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="group relative glass-card p-6 sm:p-8 overflow-hidden hover:border-accent-primary/30 transition-all duration-500"
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-40 group-hover:opacity-100 transition-opacity duration-300"
        style={{ backgroundColor: color }}
      />

      <div className="mb-6">
        <h3 className="font-heading text-xl font-semibold text-text-main mb-2 group-hover:text-accent-primary transition-colors duration-300">
          {name}
        </h3>
        <p className="text-xs tracking-wider uppercase" style={{ color: `${color}CC` }}>
          {focus}
        </p>
      </div>

      <p className="text-sm text-text-secondary leading-relaxed mb-6">{description}</p>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2 mb-6">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 text-xs rounded-md bg-white/[0.04] text-text-secondary border border-border-subtle"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Subtle glow on hover */}
      <div
        className="absolute -bottom-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-[0.04] blur-[60px] transition-opacity duration-500 pointer-events-none"
        style={{ backgroundColor: color }}
      />
    </motion.div>
  );
}

const projectsData = [
  {
    name: 'THAI / Bright Mind',
    description: 'Founder and architect of a local-first AI document platform, covering OCR, retrieval, agents and permission-aware workflows. Currently undergoing internal corporate pilot testing with ITCP BV.',
    technologies: ['OCR', 'RAG', 'Local LLMs', 'RBAC', 'TypeScript'],
    focus: 'Founder & Software Architect',
    color: '#38BDF8',
  },
  {
    name: 'ITCP CRM',
    description: 'Independently designed and implemented an internal CRM in six months. Used by at least five staff members, with role-based access, document management and business workflows.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    focus: 'End-to-end Product Development',
    color: '#8B5CF6',
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="projects" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full opacity-[0.015] blur-[150px] bg-accent-secondary pointer-events-none" />

      <div ref={ref} className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <p className="section-label mb-4">Projects</p>
          <h2 className="section-title text-text-main">
            Two products. End-to-end ownership.
          </h2>
        </motion.div>

        {/* Projects grid */}
        <div className="grid gap-6 sm:grid-cols-2 max-w-5xl mx-auto relative z-[1]">
          {projectsData.map((project, i) => (
            <ProjectCard key={project.name} index={i} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
