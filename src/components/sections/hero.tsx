import { Button } from "@/components/ui/button";
import { ArrowDown, Download } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 animated-gradient -z-10"></div>
      <div className="container px-4 md:px-6">
        <div className="space-y-6 max-w-3xl mx-auto animate-fade-in">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-6xl md:text-7xl text-primary-foreground/90">
            Suraj
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/80">
            A Passionate Flutter Developer Crafting Beautiful and Performant Mobile Apps.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="#projects">
                View My Work <ArrowDown className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="/suraj-cv.pdf" download>
                Download CV <Download className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-primary-foreground/50 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
