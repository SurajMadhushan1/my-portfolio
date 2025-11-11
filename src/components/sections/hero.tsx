import { Button } from "@/components/ui/button";
import { ArrowDown, Download } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { AnimatedSkills } from "@/components/layout/animated-skills";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 animated-gradient -z-10"></div>
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 text-left animate-fade-in">
                <p className="text-lg md:text-xl text-primary font-medium">Hello, I'm</p>
                <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-foreground">
                    Suraj Madhushan
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground">
                    A Passionate Flutter Developer Crafting Beautiful and Performant Mobile Apps.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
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
            <div className="relative flex items-center justify-center h-[400px] md:h-[500px]">
                <AnimatedSkills />
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl shadow-primary/20">
                    <Image
                        src="https://picsum.photos/seed/dev/400/400"
                        alt="Suraj Madhushan"
                        fill
                        className="object-cover"
                        data-ai-hint="developer portrait"
                    />
                </div>
            </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-primary/50 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
