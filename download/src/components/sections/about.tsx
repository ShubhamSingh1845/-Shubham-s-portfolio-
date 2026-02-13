import { ScrollAnimation } from '@/components/scroll-animation';

export function About() {
  return (
    <section id="about" className="w-full py-20 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollAnimation>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              About Me
            </h2>
            <p className="mt-6 text-foreground/80 md:text-lg">
              I am a dedicated and aspiring software developer currently pursuing a Bachelor of Computer Applications. With a strong foundation in programming languages like C, C++, and Java, and a keen interest in web technologies, I am passionate about creating efficient, user-friendly applications. My academic projects have allowed me to explore data structures and algorithms to solve complex problems. I am eager to apply my skills to real-world challenges and contribute to innovative projects in a professional environment.
            </p>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
