import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useState } from 'react';
import type { Project } from '../data/projects';
import { projects } from '../data/projects';
import { ProjectModal } from './ProjectModal';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const IconComponent = (Icons as any)[project.icon] || Icons.Box;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        onClick={() => setIsModalOpen(true)}
        className={`relative group cursor-pointer ${project.bgGradient} rounded-2xl p-6 md:p-8 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:-translate-y-2`}
        style={{
          boxShadow: `0 0 0 0 ${project.color}20`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 0 30px ${project.color}30`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = `0 0 0 0 ${project.color}20`;
        }}
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-6">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className={`w-16 h-16 md:w-20 md:h-20 rounded-xl bg-gradient-to-br ${project.gradient} p-0.5`}
            >
              <div className="w-full h-full rounded-xl bg-gray-900 flex items-center justify-center">
                <IconComponent className="w-8 h-8 md:w-10 md:h-10 text-white" />
              </div>
            </motion.div>
            
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-800/80 text-gray-400 border border-gray-700">
              {project.category}
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-3 group-hover:text-gradient-cyan transition-all">
            {project.title}
          </h3>

          <p className="text-gray-400 text-sm md:text-base mb-6 line-clamp-2 group-hover:text-gray-300 transition-colors">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-800/60 text-gray-300 border border-gray-700/50"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-800/60 text-gray-500">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              查看详情
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            
            <div className="flex gap-2">
              {project.achievements.slice(0, 1).map((achievement, i) => (
                <div key={i} className="flex items-center gap-1 text-green-400 text-xs">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="hidden sm:inline">{achievement.split('，')[0]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute -bottom-1 -right-1 w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </motion.div>

      <ProjectModal
        project={project}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export const ProjectSection = () => {
  return (
    <section id="项目" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            <span className="text-white">项目</span>
            <span className="text-gradient-cyan"> 作品</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            从医疗设备到智能系统，每一次技术突破都是创新的见证
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project: Project, index: number) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
