import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <Section className="pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden">
            <Container className="flex flex-col items-center text-center">
                <div className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-sm font-medium text-muted-foreground mb-8">
                    <span className="flex h-2 w-2 rounded-full bg-primary mr-2" />
                    v2.0 is now live
                </div>

                <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-foreground sm:text-7xl mb-6">
                    Draft your next big idea with confidence.
                </h1>

                <p className="max-w-2xl text-lg text-muted-foreground mb-10 leading-relaxed">
                    The ultimate starting point for your next SaaS project.
                    Clean, minimal, and optimized for conversion.
                    Built with the latest tech stack.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-16">
                    <Button size="lg" className="rounded-full px-8">
                        Get Started <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="lg" className="rounded-full px-8">
                        View Live Demo
                    </Button>
                </div>

                {/* Hero Image Placeholder */}
                <div className="relative w-full max-w-5xl aspect-video rounded-xl border border-border bg-muted/20 shadow-2xl overflow-hidden p-2">
                    <div className="w-full h-full bg-background rounded-lg border border-border flex items-center justify-center text-muted-foreground/20">
                        {/* Replace with actual dashboard screenshot */}
                        <div className="text-4xl font-bold">App Dashboard UI</div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
