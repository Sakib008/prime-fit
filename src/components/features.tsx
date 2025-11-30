"use client";

import { Activity, Heart, Trophy, Zap } from "lucide-react";
import { useState } from "react";

const features = [
    {
        icon: Activity,
        title: "Track Progress",
        description: "Real-time analytics to monitor your growth and achievements every step of the way.",
        stats: "10k+ users tracking daily",
        color: "from-blue-500 to-cyan-500",
    },
    {
        icon: Zap,
        title: "High Intensity",
        description: "Workouts designed to push your limits and maximize calorie burn in minimum time.",
        stats: "500+ HIIT workouts",
        color: "from-orange-500 to-yellow-500",
    },
    {
        icon: Heart,
        title: "Health Monitoring",
        description: "Integrated health metrics to ensure you're training safely and effectively.",
        stats: "24/7 health tracking",
        color: "from-pink-500 to-rose-500",
    },
    {
        icon: Trophy,
        title: "Expert Awards",
        description: "Earn badges and rewards as you hit milestones and complete challenges.",
        stats: "100+ achievements",
        color: "from-purple-500 to-indigo-500",
    },
];

export function Features() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section id="features" className="py-24 bg-secondary/30 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-block mb-4">
                        <span className="text-primary text-sm font-bold uppercase tracking-wider">Features</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                        Why Choose Prime Fit?
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        We provide everything you need to transform your body and mind. Experience the difference of professional-grade tools.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={index}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                className="group relative"
                            >
                                {/* Glow effect on hover */}
                                <div
                                    className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color} rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500`}
                                />

                                <div className="relative p-6 rounded-2xl bg-background border border-white/5 hover:border-white/20 transition-all duration-300 h-full flex flex-col">
                                    {/* Icon container with animated gradient */}
                                    <div className="mb-4 relative">
                                        <div className={`p-3 rounded-xl bg-gradient-to-br ${feature.color} w-fit transition-transform duration-300 ${hoveredIndex === index ? 'scale-110 rotate-3' : ''}`}>
                                            <Icon className="size-10 text-white" />
                                        </div>
                                        {hoveredIndex === index && (
                                            <div className="absolute -top-1 -right-1">
                                                <span className="relative flex h-3 w-3">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-muted-foreground mb-4 flex-1">
                                        {feature.description}
                                    </p>

                                    {/* Stats badge */}
                                    <div className="mt-auto">
                                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${feature.color} bg-opacity-10 border border-white/10`}>
                                            <span className="text-xs font-semibold text-foreground/80">
                                                {feature.stats}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Additional CTA section */}
                <div className="mt-16 text-center">
                    <p className="text-muted-foreground mb-4">
                        Join thousands of members already transforming their lives
                    </p>
                    <div className="flex items-center justify-center gap-2">
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-600 border-2 border-background flex items-center justify-center text-xs font-bold"
                                >
                                    {String.fromCharCode(64 + i)}
                                </div>
                            ))}
                        </div>
                        <span className="text-sm text-muted-foreground ml-2">
                            +10,000 active members
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
