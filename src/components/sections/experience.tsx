"use client";

import { experience, education, icons } from "@/lib/data";
import { Timeline, TimelineItem, TimelineContent, TimelineDot, TimelineConnector, TimelineTitle, TimelineDescription, TimelineDate, TimelineHeading } from "@/components/ui/timeline";
import { Briefcase, GraduationCap } from "lucide-react";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 md:py-24 bg-card/30">
      <div className="container">
        <div className="max-w-xl mx-auto text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">My Journey</h2>
          <p className="text-muted-foreground mt-4">
            A timeline of my professional experience and education.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
            <div>
                <TimelineHeading icon={Briefcase}>Experience</TimelineHeading>
                <Timeline>
                    {experience.map((item, index) => {
                        const Icon = icons[item.iconName];
                        return (
                        <TimelineItem key={item.title}>
                            <TimelineConnector />
                            <TimelineDot>
                              <Icon className="size-4" />
                            </TimelineDot>
                            <TimelineContent>
                                <TimelineDate>{item.date}</TimelineDate>
                                <TimelineTitle>{item.title}</TimelineTitle>
                                <TimelineDescription>{item.company}</TimelineDescription>
                                <TimelineDescription>{item.description}</TimelineDescription>
                            </TimelineContent>
                        </TimelineItem>
                    )})}
                </Timeline>
            </div>
            <div>
                <TimelineHeading icon={GraduationCap}>Education</TimelineHeading>
                <Timeline>
                    {education.map((item, index) => {
                        const Icon = icons[item.iconName];
                        return (
                        <TimelineItem key={item.degree}>
                            <TimelineConnector />
                             <TimelineDot>
                              <Icon className="size-4" />
                            </TimelineDot>
                            <TimelineContent>
                                <TimelineDate>{item.date}</TimelineDate>
                                <TimelineTitle>{item.degree}</TimelineTitle>
                                <TimelineDescription>{item.institution}</TimelineDescription>
                                <TimelineDescription>{item.description}</TimelineDescription>
                            </TimelineContent>
                        </TimelineItem>
                    )})}
                </Timeline>
            </div>
        </div>
      </div>
    </section>
  );
}