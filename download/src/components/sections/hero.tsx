import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ScrollAnimation } from '@/components/scroll-animation';

export function Hero() {
  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[500px] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 z-0 h-full w-full bg-background bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute inset-0 z-1 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_20%,hsl(var(--background)))]"></div>
      
      <div className="z-10 px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Shubham Kumar
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            A passionate Bachelor of Computer Applications student specializing in building efficient and scalable software solutions.
          </p>
          <div className="mt-10 flex justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="#projects">View Projects</Link>
            </Button>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
