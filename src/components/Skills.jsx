import React from 'react';
import { 
  SiHtml5, 
  SiCss3, 
  SiBootstrap, 
  SiJavascript, 
  SiTypescript, 
  SiTailwindcss,
  SiDotnet,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiFlask,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiGit,
  SiDocker,
  SiVercel,
  SiNetlify,
  SiNginx
} from 'react-icons/si';
import { FaAngular, FaCodeBranch, FaAws, FaHtml5 as FaHtml, FaCss3Alt, FaJsSquare, FaNodeJs, FaGitAlt } from 'react-icons/fa';

const Skills = () => {
  const skillCategories = [
    {
      title: "Front-end",
      skills: [
        { name: "Angular", icon: FaAngular, color: "text-red-500" },
        { name: "HTML", icon: FaHtml, color: "text-orange-500" },
        { name: "CSS", icon: FaCss3Alt, color: "text-blue-500" },
        { name: "Bootstrap", icon: SiBootstrap, color: "text-purple-500" },
        { name: "JavaScript", icon: FaJsSquare, color: "text-yellow-500" },
        { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
        { name: "Tailwind", icon: SiTailwindcss, color: "text-blue-500" }
      ]
    },
    {
      title: "Back-end",
      skills: [
        { name: ".Net", icon: SiDotnet, color: "text-purple-500" },
        { name: "Python", icon: SiPython, color: "text-blue-500" },
        { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
        { name: "Express.js", icon: SiExpress, color: "text-gray-800" },
        { name: "Flask", icon: SiFlask, color: "text-gray-800" }
      ]
    },
    {
      title: "Database",
      skills: [
        { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
        { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-500" },
        { name: "MySQL", icon: SiMysql, color: "text-blue-500" }
      ]
    },
    {
      title: "Ops",
      skills: [
        { name: "Git", icon: FaGitAlt, color: "text-orange-500" },
        { name: "Docker", icon: SiDocker, color: "text-blue-500" },
        { name: "AWS", icon: FaAws, color: "text-orange-500" },
        { name: "Vercel", icon: SiVercel, color: "text-white" },
        { name: "Netlify", icon: SiNetlify, color: "text-green-500" },
        { name: "CI/CD", icon: FaCodeBranch, color: "text-blue-500" },
        { name: "Nginx", icon: SiNginx, color: "text-green-500" }
      ]
    }
  ];

  // Flatten all skills from all categories into a single array
  const allSkills = skillCategories.flatMap(category => category.skills);

  return (
    <section className="py-16 bg-black text-white px-18">
        
      <div className="mx-auto max-w-6xl px-6 py-20">
         <h2 className="text-[#49de80] font-bold text-3xl md:text-4xl mb-8">
             Skills
          </h2>
        <div className="bg-black rounded-lg p-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {allSkills.map((skill, skillIndex) => {
              const IconComponent = skill.icon;
              return (
                <div 
                  key={skillIndex} 
                  className="flex flex-col items-center p-4 rounded-lg bg-gray-800 hover:bg-gray-600 transition-colors duration-200"
                >
                  <IconComponent 
                    className={`text-3xl mb-3 ${skill.color}`} 
                  />
                  <span className="text-sm text-center text-gray-300">
                    {skill.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
