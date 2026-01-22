"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Menu, X } from "lucide-react";

export function Header() {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
            <Container className="flex h-16 items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tight text-foreground">
                    Draftr.
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                        Features
                    </Link>
                    <Link href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                        Testimonials
                    </Link>
                    <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                        Pricing
                    </Link>
                    <Link href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                        FAQ
                    </Link>
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                        Log in
                    </Link>
                    <Button>Get Started</Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-muted-foreground hover:text-foreground"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </Container>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden border-b border-border bg-background">
                    <Container className="flex flex-col py-4 gap-4">
                        <Link
                            href="#features"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground"
                            onClick={() => setIsOpen(false)}
                        >
                            Features
                        </Link>
                        <Link
                            href="#testimonials"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground"
                            onClick={() => setIsOpen(false)}
                        >
                            Testimonials
                        </Link>
                        <Link
                            href="#pricing"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground"
                            onClick={() => setIsOpen(false)}
                        >
                            Pricing
                        </Link>
                        <Link
                            href="#faq"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground"
                            onClick={() => setIsOpen(false)}
                        >
                            FAQ
                        </Link>
                        <hr className="border-border" />
                        <div className="flex flex-col gap-4">
                            <Link
                                href="#"
                                className="text-sm font-medium text-muted-foreground hover:text-foreground"
                                onClick={() => setIsOpen(false)}
                            >
                                Log in
                            </Link>
                            <Button className="w-full">Get Started</Button>
                        </div>
                    </Container>
                </div>
            )}
        </header>
    );
}
