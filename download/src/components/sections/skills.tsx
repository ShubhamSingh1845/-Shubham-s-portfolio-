import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollAnimation } from '@/components/scroll-animation';
import { Binary, CodeXml, Coffee, Pilcrow, Terminal, Cpu } from 'lucide-react';

const skills = [
  { name: 'C', icon: <Cpu className="w-10 h-10" /> },
  { name: 'C++', icon: <Binary className="w-10 h-10" /> },
  { name: 'Java', icon: <Coffee className="w-10 h-10" /> },
  { name: 'Python', icon: <Pilcrow className="w-10 h-10" /> },
  { name: 'HTML', icon: <CodeXml className="w-10 h-10" /> },
  { name: 'CSS', icon: <CodeXml className="w-10 h-10" /> },
  { name: 'JavaScript', icon: <Terminal className="w-10 h-10" /> },
];

export function Skills() {
  return (
    <section id="skills" className="w-full py-20 lg:py-32 bg-accent/5">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollAnimation className="flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            My Skills
          </h2>
          <p className="mt-4 max-w-xl text-foreground/80 md:text-lg">
            A look at the technologies and languages I'm proficient in.
          </p>
        </ScrollAnimation>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {skills.map((skill, index) => (
            <ScrollAnimation key={skill.name} delay={index * 100}>
              <Card className="text-center flex flex-col items-center justify-center p-6 h-full transition-all duration-300 hover:bg-accent/20 hover:-translate-y-2 border-transparent hover:border-accent/30">
                <CardHeader className="p-0">
                  <div className="text-accent">{skill.icon}</div>
                </CardHeader>
                <CardContent className="p-0 mt-4">
                  <CardTitle className="text-lg font-semibold">{skill.name}</CardTitle>
                </CardContent>
              </Card>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
