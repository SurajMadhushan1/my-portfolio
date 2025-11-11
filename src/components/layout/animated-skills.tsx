"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { skills } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

export function AnimatedSkills() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsMounted(true), 200);
    return () => clearTimeout(timeout);
  }, []);

  const radius = 220;
  const numIcons = skills.length;

  return (
    <div className="absolute w-full h-full flex items-center justify-center">
      {skills.map((skill, index) => {
        const angle = (index / numIcons) * 2 * Math.PI;
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);

        return (
          <Card
            key={skill.name}
            className={cn(
              "absolute transition-all duration-1000 ease-in-out flex items-center justify-center p-3 shadow-lg",
              isMounted ? 'opacity-100' : 'opacity-0'
            )}
            style={{
              transform: isMounted ? `translate(${x}px, ${y}px)` : 'translate(0,0) scale(0.5)',
              transitionDelay: `${index * 100}ms`
            }}
          >
            <Image
              src={skill.icon}
              alt={skill.name}
              width={32}
              height={32}
              className="h-8 w-8"
            />
          </Card>
        );
      })}
    </div>
  );
}
