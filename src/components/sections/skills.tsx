import Image from 'next/image';
import { skills } from "@/lib/data";
import { Card } from "@/components/ui/card";

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 md:py-24 bg-card/30">
      <div className="container">
        <div className="max-w-xl mx-auto text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Technical Skills</h2>
          <p className="text-muted-foreground mt-4">
            My toolkit for building modern, efficient, and beautiful applications.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 text-center">
          {skills.map((skill) => (
            <Card key={skill.name} className="bg-card/50 backdrop-blur-sm p-6 flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:bg-card hover:-translate-y-2">
              <Image
                src={skill.icon}
                alt={skill.name}
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <p className="font-semibold text-sm">{skill.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
