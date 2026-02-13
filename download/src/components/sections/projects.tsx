import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollAnimation } from '@/components/scroll-animation';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const projects = [
  {
    title: 'Library Management System',
    description: 'A comprehensive system to manage books, borrowers, and lending records within a library. Built with a focus on efficient data handling.',
    tech: ['C'],
    image: PlaceHolderImages.find(p => p.id === 'project-1'),
  },
  {
    title: 'Hospital Patient Management',
    description: 'Developed using Linked Lists and Queues to manage patient records and appointment scheduling, demonstrating core data structure concepts.',
    tech: ['C', 'Data Structures'],
    image: PlaceHolderImages.find(p => p.id === 'project-2'),
  },
  {
    title: 'Bank Queue Management System',
    description: 'A simulation of a bank queue system to manage customer flow and service times, built to understand and implement queueing algorithms.',
    tech: ['C', 'Algorithms'],
    image: PlaceHolderImages.find(p => p.id === 'project-3'),
  },
];

export function Projects() {
  return (
    <section id="projects" className="w-full py-20 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollAnimation className="flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            My Projects
          </h2>
          <p className="mt-4 max-w-xl text-foreground/80 md:text-lg">
            Here are some of the projects I've worked on during my studies.
          </p>
        </ScrollAnimation>
        <div className="mt-12 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ScrollAnimation key={project.title} delay={index * 150}>
              <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-2">
                {project.image && (
                  <Image
                    src={project.image.imageUrl}
                    alt={project.image.description}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                    data-ai-hint={project.image.imageHint}
                  />
                )}
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary">{t}</Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{project.description}</CardDescription>
                </CardContent>
              </Card>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
