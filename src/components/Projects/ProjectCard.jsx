import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const ProjectCard = ({ project, index, inView }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
    >
      <div className="p-6">
        <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
          {project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {project.description}
        </p>

        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <ul className="space-y-2 mb-6">
          {project.points.map((point, idx) => (
            <li
              key={idx}
              className="text-sm text-gray-600 dark:text-gray-400 flex items-start"
            >
              <span className="text-primary mr-2">•</span>
              {point}
            </li>
          ))}
        </ul>

        <div className="flex space-x-4">
          {/* <motion.a
            href="#"
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={20} />
            <span>Code</span>
          </motion.a>
          <motion.a
            href="#"
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ExternalLink size={20} />
            <span>Live Demo</span>
          </motion.a> */}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
