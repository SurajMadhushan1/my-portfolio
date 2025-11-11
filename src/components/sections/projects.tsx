import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { projects } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Github, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function ProjectsSection() {
  const projectImages = PlaceHolderImages.filter(img => projects.some(p => p.image.id === img.id));
  
  return (
    <section id="projects" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="max-w-xl mx-auto text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Featured Projects</h2>
          <p className="text-muted-foreground mt-4">
            Here are some of the projects I'm proud to have worked on.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const image = projectImages.find(img => img.id === project.image.id);
            return (
              <Card key={index} className="flex flex-col bg-card/50 backdrop-blur-sm border-border hover:border-primary transition-all duration-300 hover:shadow-primary/20 hover:shadow-2xl">
                <CardHeader>
                  {image && (
                     <Image
                        src={image.imageUrl}
                        alt={project.title}
                        width={600}
                        height={400}
                        className="rounded-t-lg aspect-video object-cover"
                        data-ai-hint={image.imageHint}
                      />
                  )}
                  <CardTitle className="pt-4 font-headline">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <Badge variant="secondary" key={tag}>{tag}</Badge>
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm">{project.description}</p>
                </CardContent>
                <CardFooter className="space-x-4">
                  <Button asChild variant="outline">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                  {project.playStoreUrl && (
                    <Button asChild>
                      <a href={project.playStoreUrl} target="_blank" rel="noopener noreferrer">
                        <PlayCircle className="mr-2 h-4 w-4" />
                        Play Store
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
