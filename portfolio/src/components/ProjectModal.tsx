import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { X } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  const IconComponent = (Icons as any)[project.icon] || Icons.Box;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-10 lg:inset-20 bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl z-50 overflow-hidden border border-gray-700/50"
          >
            <div className="h-full overflow-y-auto">
              <div className={`relative ${project.bgGradient}`}>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/90" />
                
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-gray-800/80 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
                >
                  <X size={20} />
                </button>

                <div className="relative p-6 md:p-10 lg:p-12">
                  <div className="flex items-center gap-6 mb-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring' }}
                      className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br ${project.gradient} p-1`}
                    >
                      <div className="w-full h-full rounded-xl bg-gray-900 flex items-center justify-center">
                        <IconComponent className="w-12 h-12 md:w-14 md:h-14 text-white" />
                      </div>
                    </motion.div>
                    
                    <div>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-800/80 text-gray-400 border border-gray-700">
                        {project.category}
                      </span>
                      <h2 className="text-3xl md:text-4xl font-display font-bold text-white mt-3">
                        {project.title}
                      </h2>
                    </div>
                  </div>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed"
                  >
                    {project.description}
                  </motion.p>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <h3 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                          <Icons.Lightbulb className="w-5 h-5 text-white" />
                        </div>
                        技术亮点
                      </h3>
                      <div className="space-y-4">
                        {project.highlights.map((highlight, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            className="flex items-start gap-4 p-4 rounded-xl bg-gray-800/50 border border-gray-700/50"
                          >
                            <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${project.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                              <span className="text-xs font-bold text-white">{index + 1}</span>
                            </div>
                            <p className="text-gray-300 text-sm leading-relaxed">{highlight}</p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <h3 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                          <Icons.Trophy className="w-5 h-5 text-white" />
                        </div>
                        项目成果
                      </h3>
                      <div className="space-y-4 mb-10">
                        {project.achievements.map((achievement, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-green-900/20 to-green-800/10 border border-green-500/20"
                          >
                            <Icons.CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                            <p className="text-gray-300 text-sm leading-relaxed">{achievement}</p>
                          </motion.div>
                        ))}
                      </div>

                      <h3 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                          <Icons.Code className="w-5 h-5 text-white" />
                        </div>
                        技术栈
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, index) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 + index * 0.05 }}
                            className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-800/60 text-gray-300 border border-gray-700/50 hover:border-cyan-500/50 transition-colors"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
