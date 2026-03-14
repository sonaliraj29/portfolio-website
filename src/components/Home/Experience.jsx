import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { personalInfo } from "../../data/portfolioData";
import { Briefcase } from "lucide-react";

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" className="bg-white dark:bg-gray-900">
      <div className="section-container">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          Experience
        </motion.h2>

        <div className="max-w-4xl mx-auto">
          {personalInfo.experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-8 pb-12 last:pb-0"
            >
              {/* Timeline line */}
              {index < personalInfo.experience.length - 1 && (
                <div className="absolute left-3 top-6 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700"></div>
              )}

              {/* Timeline dot */}
              <div className="absolute left-0 top-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <Briefcase size={12} className="text-white" />
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg ml-6">
                <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                <p className="text-primary font-semibold mb-2">{exp.company}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  {exp.period}
                </p>
                <ul className="space-y-2">
                  {exp.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="text-gray-700 dark:text-gray-300 flex items-start"
                    >
                      <span className="text-primary mr-2">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
