import { motion } from 'framer-motion';
import { Globe, User, Send } from 'lucide-react';
import { skills } from '../data/projects';

export const Footer = () => {
  return (
    <footer id="关于" className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            <span className="text-white">关于</span>
            <span className="text-gradient-cyan"> 我</span>
          </h2>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
            热衷于将复杂的技术转化为创新的解决方案。从医疗设备到智能系统，
            <br className="hidden md:block" />
            每一个项目都是对技术边界的探索与突破。
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-4 py-2 rounded-full bg-glass border border-cyan-500/30 text-cyan-400 text-sm hover:border-cyan-500 transition-colors"
              >
                {skill}
              </motion.span>
            ))}
          </div>

          <div className="flex justify-center gap-4 mb-12">
            {[
              { icon: Globe, href: '#', label: 'GitHub' },
              { icon: Send, href: '#', label: 'LinkedIn' },
              { icon: User, href: '#', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="w-14 h-14 rounded-xl bg-glass border border-gray-700 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
              >
                <Icon size={24} />
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="pt-8 border-t border-gray-800"
          >
            <p className="text-gray-500 text-sm">
              © 2024 Portfolio. 用 ❤️ 和代码构建
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};
