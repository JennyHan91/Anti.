import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const testimonials = [
    {
        quote: "Draftr allowed us to launch our MVP in record time. The design is stunning and the code is clean.",
        author: "Sarah Johnson",
        role: "CTO at TechFlow",
        avatar: "S",
    },
    {
        quote: "I've tried many templates before, but this one stands out. It's the perfect balance of aesthetics and functionality.",
        author: "Michael Chen",
        role: "Founder at StartupX",
        avatar: "M",
    },
    {
        quote: "The attention to detail in the design system is incredible. It made customization a breeze.",
        author: "Jessica Williams",
        role: "Product Designer",
        avatar: "J",
    },
];

export function Testimonials() {
    return (
        <Section id="testimonials">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                        Loved by builders.
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        See what others are saying about using Draftr for their projects.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="flex flex-col p-8 rounded-2xl bg-muted/30 border border-border">
                            <div className="flex-1 mb-6">
                                <p className="text-lg text-foreground italic leading-relaxed">
                                    &ldquo;{t.quote}&rdquo;
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="font-semibold text-foreground">{t.author}</div>
                                    <div className="text-sm text-muted-foreground">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
