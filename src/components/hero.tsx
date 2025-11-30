"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function Hero() {
    const [isVideoHovered, setIsVideoHovered] = useState(false);

    return (
        <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 z-0">
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/20 z-10" />

                {/* Background image */}
                <div className="absolute inset-0 bg-[url('/hero.png')] bg-cover bg-center opacity-40" />

                {/* Animated gradient orbs */}
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 z-10 opacity-[0.02]" style={{
                backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
                backgroundSize: '40px 40px'
            }} />

            <div className="container mx-auto px-4 relative z-20">
                <div className="max-w-3xl space-y-8">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 backdrop-blur-sm hover:bg-primary/20 transition-colors cursor-pointer">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        New Program Available - Join Now
                    </div>

                    {/* Main heading with gradient */}
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
                        Sculpt Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-400 animate-gradient">
                            Dream Physique
                        </span>
                    </h1>

                    <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                        Join the elite fitness community. Personalized training, expert nutrition plans, and real-time progress tracking to help you reach your peak potential.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link href="/join">
                            <Button size="lg" className="text-lg h-12 px-8 bg-gradient-to-r from-primary to-blue-500 hover:opacity-90 transition-opacity group">
                                Start Your Journey
                                <ArrowRight className="ml-2 size-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button
                                size="lg"
                                variant="outline"
                                className="text-lg h-12 px-8 group"
                                onMouseEnter={() => setIsVideoHovered(true)}
                                onMouseLeave={() => setIsVideoHovered(false)}
                            >
                                <div className={`mr-2 p-1 rounded-full bg-primary/20 transition-all ${isVideoHovered ? 'scale-110 bg-primary' : ''}`}>
                                    <Play className="size-4 fill-current" />
                                </div>
                                Contact Us
                            </Button>
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="pt-8 grid grid-cols-3 gap-4 sm:gap-8">
                        {[
                            { value: "10k+", label: "Active Members" },
                            { value: "500+", label: "Workout Guides" },
                            { value: "4.9", label: "User Rating" }
                        ].map((stat, index) => (
                            <div
                                key={index}
                                className="group cursor-pointer"
                            >
                                <div className="p-4 rounded-xl bg-background/50 border border-white/5 backdrop-blur-sm hover:border-primary/50 transition-all hover:scale-105">
                                    <p className="font-bold text-foreground text-2xl md:text-3xl bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                                        {stat.value}
                                    </p>
                                    <p className="text-xs md:text-sm text-muted-foreground mt-1">{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
                <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
                    <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
                </div>
            </div>
        </section>
    );
}
