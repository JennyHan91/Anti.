import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Zap, Shield, BarChart3, Globe, Layers, Smartphone } from "lucide-react";

const features = [
    {
        title: "Lightning Fast",
        description: "Built with Next.js 14 for optimal performance and SEO ranking.",
        icon: Zap,
    },
    {
        title: "Secure by Design",
        description: "Enterprise-grade security features built-in from the ground up.",
        icon: Shield,
    },
    {
        title: "Analytics Ready",
        description: "Integrated analytics to track user engagement and growth.",
        icon: BarChart3,
    },
    {
        title: "Global Scale",
        description: "Deploy to the edge and reach users anywhere in the world.",
        icon: Globe,
    },
    {
        title: "Modular Components",
        description: "Over 50+ pre-built components to speed up development.",
        icon: Layers,
    },
    {
        title: "Mobile First",
        description: "Responsive design that looks perfect on any device.",
        icon: Smartphone,
    },
];

export function Features() {
    return (
        <Section id="features" className="bg-muted/30">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                        Everything you need to launch.
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        A complete toolkit designed to help you build better products faster.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature) => (
                        <div
                            key={feature.title}
                            className="group p-8 rounded-2xl border border-border bg-background hover:shadow-lg transition-all duration-300"
                        >
                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-semibold text-foreground mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
