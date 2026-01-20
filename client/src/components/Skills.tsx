import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { 
  SiReact, SiNodedotjs, SiTypescript, SiPython, 
  SiDocker, SiPostgresql, SiTailwindcss, SiNextdotjs,
  SiJavascript, SiHtml5, SiCss3, SiGit
} from "react-icons/si";

const skills = [
  { name: "Node.js", level: 95, icon: SiNodedotjs, color: "text-green-500" },
  { name: "TypeScript", level: 85, icon: SiTypescript, color: "text-blue-600" },
  { name: "Python", level: 80, icon: SiPython, color: "text-yellow-400" },
  { name: "Next.js", level: 85, icon: SiNextdotjs, color: "text-white" },
  { name: "Tailwind CSS", level: 90, icon: SiTailwindcss, color: "text-cyan-400" },
  { name: "JavaScript", level: 95, icon: SiJavascript, color: "text-yellow-300" },
  { name: "HTML5", level: 98, icon: SiHtml5, color: "text-orange-500" },
  { name: "CSS3", level: 95, icon: SiCss3, color: "text-blue-500" },
  { name: "Git", level: 85, icon: SiGit, color: "text-red-500" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Minhas <span className="text-primary">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Tecnologias que domino e utilizo para criar soluções de alto impacto.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-background/50 ${skill.color} group-hover:scale-110 transition-transform duration-300`}>
                        <skill.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-semibold text-lg">{skill.name}</h3>
                    </div>
                    <span className="text-sm font-mono text-muted-foreground">{skill.level}%</span>
                  </div>
                  
                  <div className="relative h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-purple-400 rounded-full"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
