import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Github, Linkedin, Mail, MessageSquare, Send } from "lucide-react";
import { FaDiscord } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Vamos trabalhar <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                juntos?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Tem um projeto em mente ou quer apenas trocar uma ideia sobre tecnologia? 
              Estou sempre aberto a novos desafios e parcerias.
            </p>

            <div className="flex flex-col gap-6 mb-10">
              <a href="mailto:contato@vitor.dev" className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border hover:border-primary/50 transition-all group">
                <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Email</h3>
                  <p className="text-muted-foreground">miakprofessor@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border hover:border-primary/50 transition-all group">
                <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <FaDiscord className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Discord</h3>
                  <p className="text-muted-foreground">x7godoffear</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" size="icon" className="rounded-full w-12 h-12 hover:text-primary hover:border-primary">
                <Github className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full w-12 h-12 hover:text-primary hover:border-primary">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full w-12 h-12 hover:text-primary hover:border-primary">
                <MessageSquare className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-card/30 backdrop-blur-xl border-primary/10 shadow-2xl shadow-primary/5">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Nome</label>
                      <Input placeholder="Seu nome" className="bg-background/50 border-primary/10 focus:border-primary/50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Email</label>
                      <Input placeholder="seu@email.com" type="email" className="bg-background/50 border-primary/10 focus:border-primary/50" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Assunto</label>
                    <Input placeholder="Sobre o que vamos conversar?" className="bg-background/50 border-primary/10 focus:border-primary/50" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Mensagem</label>
                    <Textarea 
                      placeholder="Conte-me mais sobre seu projeto..." 
                      className="min-h-[150px] bg-background/50 border-primary/10 focus:border-primary/50 resize-none" 
                    />
                  </div>

                  <Button className="w-full h-12 text-lg font-medium bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
                    Enviar Mensagem <Send className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
