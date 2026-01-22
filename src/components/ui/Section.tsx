import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    spacing?: "sm" | "md" | "lg";
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
    ({ className, spacing = "lg", ...props }, ref) => {
        return (
            <section
                ref={ref}
                className={cn(
                    "w-full",
                    {
                        "py-12": spacing === "sm",
                        "py-16 md:py-24": spacing === "md",
                        "py-24 md:py-32": spacing === "lg",
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Section.displayName = "Section";

export { Section };
