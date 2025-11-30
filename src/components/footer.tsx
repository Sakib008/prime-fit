"use client";

import { Dumbbell, Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const footerLinks = {
    product: [
        { label: "Features", href: "/#features" },
        { label: "Pricing", href: "/#programs" },
        { label: "Testimonials", href: "/#testimonials" },
        { label: "FAQ", href: "#" },
    ],
    company: [
        { label: "About Us", href: "/about" },
        { label: "Careers", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Contact", href: "/contact" },
    ],
    legal: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Cookie Policy", href: "#" },
    ],
};

const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram", gradient: "from-purple-500 to-pink-500" },
    { icon: Twitter, href: "#", label: "Twitter", gradient: "from-blue-400 to-cyan-400" },
    { icon: Facebook, href: "#", label: "Facebook", gradient: "from-blue-600 to-blue-400" },
];

export function Footer() {
    const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);

    return (
        <footer className="bg-background border-t border-white/10 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-secondary/20 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                {/* Main footer content */}
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 py-12">
                    {/* Brand section */}
                    <div className="lg:col-span-2 space-y-4">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary group">
                            <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                <Dumbbell className="size-6" />
                            </div>
                            <span>PRIME FIT</span>
                        </Link>
                        <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
                            Empowering you to reach your peak physical and mental potential through expert-led fitness programs and community support.
                        </p>

                        {/* Contact info */}
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                                <Mail className="size-4" />
                                <span>support@primefit.com</span>
                            </div>
                            <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                                <Phone className="size-4" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                                <MapPin className="size-4" />
                                <span>San Francisco, CA</span>
                            </div>
                        </div>
                    </div>

                    {/* Product links */}
                    <div>
                        <h4 className="font-bold mb-4 text-foreground">Product</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            {footerLinks.product.map((link, index) => (
                                <li key={index}>
                                    <Link href={link.href} className="hover:text-primary transition-colors inline-flex items-center group">
                                        <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company links */}
                    <div>
                        <h4 className="font-bold mb-4 text-foreground">Company</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            {footerLinks.company.map((link, index) => (
                                <li key={index}>
                                    <Link href={link.href} className="hover:text-primary transition-colors inline-flex items-center group">
                                        <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal links */}
                    <div>
                        <h4 className="font-bold mb-4 text-foreground">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            {footerLinks.legal.map((link, index) => (
                                <li key={index}>
                                    <Link href={link.href} className="hover:text-primary transition-colors inline-flex items-center group">
                                        <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom section */}
                <div className="py-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} Prime Fit. All rights reserved.
                    </p>

                    {/* Social links */}
                    <div className="flex gap-3">
                        {socialLinks.map((social, index) => {
                            const Icon = social.icon;
                            return (
                                <Link
                                    key={index}
                                    href={social.href}
                                    aria-label={social.label}
                                    onMouseEnter={() => setHoveredSocial(index)}
                                    onMouseLeave={() => setHoveredSocial(null)}
                                    className="relative group"
                                >
                                    {/* Glow effect */}
                                    <div className={`absolute -inset-1 bg-gradient-to-r ${social.gradient} rounded-full opacity-0 group-hover:opacity-50 blur transition-opacity`} />

                                    <div className={`relative p-2 rounded-full bg-secondary transition-all ${hoveredSocial === index
                                            ? `bg-gradient-to-r ${social.gradient} scale-110`
                                            : 'hover:bg-primary/20'
                                        }`}>
                                        <Icon className="size-5 text-foreground group-hover:text-white transition-colors" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </footer>
    );
}
