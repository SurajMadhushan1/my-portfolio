"use client";

import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { projects } from "@/lib/data";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { Github, PlayCircle, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects[0]) | null>(null);

  const getProjectImages = (project: typeof projects[0]): ImagePlaceholder[] => {
    return project.images
      .map(imgRef => PlaceHolderImages.find(img => img.id === imgRef.id))
      .filter((img): img is ImagePlaceholder => !!img);
  };
  
  return (
    <section id="projects" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="max-w-xl mx-auto text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Featured Projects</h2>
          <p className="text-muted-foreground mt-4">
            Here are some of the projects I'm proud to have worked on.
          </p>
        </div>

        <Dialog>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const projectImages = getProjectImages(project);
              const coverImage = projectImages[0];
              return (
                <Card key={index} className="flex flex-col bg-card/50 backdrop-blur-sm border-border hover:border-primary transition-all duration-300 hover:shadow-primary/20 hover:shadow-2xl">
                  <CardHeader>
                    {coverImage && (
                      <DialogTrigger asChild onClick={() => setSelectedProject(project)}>
                         <div className="relative cursor-pointer group h-[250px] bg-muted/20 rounded-t-lg overflow-hidden flex items-center justify-center">
                            <Image
                              src={coverImage.imageUrl}
                              alt={project.title}
                              fill
                              className="object-contain p-4"
                              data-ai-hint={coverImage.imageHint}
                            />
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <Eye className="text-white h-10 w-10" />
                            </div>
                        </div>
                      </DialogTrigger>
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

          <DialogContent className="max-w-3xl">
            {selectedProject && (
              <>
                <DialogHeader>
                    <DialogTitle>{selectedProject.title}</DialogTitle>
                </DialogHeader>
                <Carousel>
                    <CarouselContent>
                        {getProjectImages(selectedProject).map((image, idx) => (
                             <CarouselItem key={idx}>
                                <Image
                                  src={image.imageUrl}
                                  alt={image.description}
                                  width={1200}
                                  height={800}
                                  className="rounded-lg aspect-video object-contain"
                                />
                             </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
