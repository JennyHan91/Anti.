import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function CTA() {
    return (
        <Section className="py-24 md:py-32 border-t border-border">
            <Container>
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
                        Ready to build your next project?
                    </h2>
                    <p className="text-xl text-muted-foreground mb-10 max-w-2xl">
                        Get started with Draftr today and launch your website in minutes, not days.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <Button size="lg" className="px-8 rounded-full w-full sm:w-auto">
                            Get Started Now
                        </Button>
                        <Button variant="outline" size="lg" className="px-8 rounded-full w-full sm:w-auto">
                            View Documentation
                        </Button>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
