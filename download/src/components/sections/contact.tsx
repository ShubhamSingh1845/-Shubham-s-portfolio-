import { Button } from '@/components/ui/button';
import { ScrollAnimation } from '@/components/scroll-animation';
import { Download, Linkedin, Mail, Phone } from 'lucide-react';
import Link from 'next/link';

const contactInfo = [
  { icon: <Mail className="h-6 w-6" />, text: 'shubham@example.com', href: 'mailto:shubham@example.com' },
  { icon: <Phone className="h-6 w-6" />, text: '+91 12345 67890', href: 'tel:+911234567890' },
  { icon: <Linkedin className="h-6 w-6" />, text: 'linkedin.com/in/shubham', href: '#' },
];

export function Contact() {
  return (
    <section id="contact" className="w-full py-20 lg:py-32 bg-accent/5">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollAnimation className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Get in Touch
          </h2>
          <p className="mt-4 text-foreground/80 md:text-lg">
            Feel free to reach out for collaborations or just a friendly chat.
          </p>
        </ScrollAnimation>

        <ScrollAnimation delay={200}>
          <div className="mt-12 max-w-sm mx-auto grid gap-6">
            {contactInfo.map((info) => (
              <a
                key={info.text}
                href={info.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg transition-colors hover:bg-accent/20"
              >
                <span className="text-accent">{info.icon}</span>
                <span>{info.text}</span>
              </a>
            ))}
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={400} className="mt-16 text-center">
           <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/shubham_kumar_resume.pdf" target="_blank">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Link>
           </Button>
        </ScrollAnimation>
      </div>
    </section>
  );
}
