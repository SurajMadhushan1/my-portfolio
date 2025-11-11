"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

const Timeline = React.forwardRef<
  HTMLOListElement,
  React.ComponentProps<"ol">
>(({ className, ...props }, ref) => (
  <ol ref={ref} className={cn("flex flex-col", className)} {...props} />
))
Timeline.displayName = "Timeline"

const TimelineItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("relative flex gap-4 pb-8", className)} {...props} />
))
TimelineItem.displayName = "TimelineItem"

const TimelineDot = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex items-center",
        className
      )}
      {...props}
    >
      {children || <div className="size-3 rounded-full bg-primary" />}
    </div>
  )
)
TimelineDot.displayName = "TimelineDot"

const TimelineConnector = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "absolute left-[5.5px] top-2 h-full w-0.5 bg-border -z-10",
      className
    )}
    {...props}
  />
))
TimelineConnector.displayName = "TimelineConnector"


const TimelineContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col gap-1", className)} {...props} />
))
TimelineContent.displayName = "TimelineContent"

const TimelineTitle = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentProps<"h3">
>(({ className, ...props }, ref) => (
  <h3 ref={ref} className={cn("font-headline font-semibold text-lg", className)} {...props} />
))
TimelineTitle.displayName = "TimelineTitle"


const TimelineDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentProps<"p">
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
))
TimelineDescription.displayName = "TimelineDescription"

const TimelineDate = React.forwardRef<
  HTMLSpanElement,
  React.ComponentProps<"span">
>(({ className, ...props }, ref) => (
  <span ref={ref} className={cn("text-xs text-muted-foreground", className)} {...props} />
))
TimelineDate.displayName = "TimelineDate"

const TimelineHeading = React.forwardRef<
    HTMLDivElement,
    React.PropsWithChildren<{icon: LucideIcon}>
>(({ className, children, icon: Icon, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center gap-4 mb-4", className)} {...props}>
        <Icon className="size-6 text-primary" />
        <h3 className="font-headline text-2xl font-bold">{children}</h3>
    </div>
))
TimelineHeading.displayName = "TimelineHeading"

export {
  Timeline,
  TimelineItem,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
  TimelineTitle,
  TimelineDescription,
  TimelineDate,
  TimelineHeading
}
