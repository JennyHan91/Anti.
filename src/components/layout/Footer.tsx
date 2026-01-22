import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Twitter, Instagram, Linkedin, Github } from "lucide-react";

const footerLinks = [
    {
        title: "Product",
        links: ["Features", "Pricing", "Changelog", "Docs"],
    },
    {
        title: "Company",
        links: ["About", "Blog", "Careers", "Contact"],
    },
    {
        title: "Legal",
        links: ["Privacy", "Terms", "Security"],
    },
];

export function Footer() {
    return (
        <footer className="border-t border-border bg-muted/30">
            <Container className="py-12 md:py-16">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
                    <div className="col-span-2 lg:col-span-2">
                        <Link href="/" className="text-xl font-bold tracking-tight text-foreground">
                            Draftr.
                        </Link>
                        <p className="mt-4 max-w-xs text-sm text-muted-foreground">
                            A minimal SaaS website template built with Next.js and Tailwind CSS.
                            Perfect for startups and digital products.
                        </p>
                        <div className="mt-6 flex gap-4">
                            <Link href="#" className="text-muted-foreground hover:text-foreground">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-foreground">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-foreground">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-foreground">
                                <Github className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                    {footerLinks.map((column) => (
                        <div key={column.title}>
                            <h3 className="text-sm font-semibold text-foreground">{column.title}</h3>
                            <ul className="mt-4 space-y-3">
                                {column.links.map((link) => (
                                    <li key={link}>
                                        <Link
                                            href="#"
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {link}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-12 border-t border-border pt-8 text-center md:text-left">
                    <p className="text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} Draftr Clone. All rights reserved.
                    </p>
                </div>
            </Container>
        </footer>
    );
}
