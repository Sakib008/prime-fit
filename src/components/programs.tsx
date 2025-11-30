"use client";

import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { useState } from "react";

const programs = [
    {
        title: "Starter",
        price: "Free",
        description: "Perfect for beginners starting their journey.",
        features: ["Access to basic workouts", "Community support", "Basic progress tracking", "Weekly challenges"],
        cta: "Get Started",
        popular: false,
        gradient: "from-slate-500 to-slate-700",
    },
    {
        title: "Pro Athlete",
        price: "$29",
        period: "/mo",
        description: "For dedicated individuals seeking results.",
        features: ["All Starter features", "Personalized nutrition plan", "Advanced analytics", "1-on-1 coaching calls", "Custom workout plans", "Priority support"],
        cta: "Join Pro",
        popular: true,
        gradient: "from-blue-500 to-cyan-500",
    },
    {
        title: "Elite",
        price: "$99",
        period: "/mo",
        description: "The ultimate package for total transformation.",
        features: ["All Pro features", "Daily check-ins", "Custom meal prep delivery", "Exclusive gear access", "Private community", "Lifetime updates"],
        cta: "Go Elite",
        popular: false,
        gradient: "from-purple-500 to-pink-500",
    },
];

export function Programs() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section id="programs" className="py-24 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-block mb-4">
                        <span className="text-primary text-sm font-bold uppercase tracking-wider">Pricing</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Choose Your Program</h2>
                    <p className="text-muted-foreground text-lg">
                        Select the plan that fits your goals and lifestyle. No hidden fees, cancel anytime.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {programs.map((program, index) => (
                        <div
                            key={index}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className={`relative group ${program.popular ? 'md:-mt-4' : ''}`}
                        >
                            {/* Glow effect */}
                            {program.popular && (
                                <div className={`absolute -inset-1 bg-gradient-to-r ${program.gradient} rounded-3xl opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-500`} />
                            )}

                            <div
                                className={`relative p-8 rounded-3xl border backdrop-blur-sm transition-all duration-300 flex flex-col h-full ${program.popular
                                        ? `bg-gradient-to-br ${program.gradient} bg-opacity-10 border-primary shadow-2xl shadow-primary/20 ${hoveredIndex === index ? 'scale-105' : 'scale-100'}`
                                        : `bg-background/50 border-white/10 ${hoveredIndex === index ? 'border-white/30 scale-105' : ''}`
                                    }`}
                            >
                                {program.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                                        <div className={`flex items-center gap-1 px-4 py-1 bg-gradient-to-r ${program.gradient} text-white text-sm font-bold rounded-full shadow-lg`}>
                                            <Sparkles className="size-4" />
                                            Most Popular
                                        </div>
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                                    <div className="flex items-baseline gap-1 mb-2">
                                        <span className="text-5xl font-extrabold">{program.price}</span>
                                        {program.period && <span className="text-muted-foreground">{program.period}</span>}
                                    </div>
                                    <p className="text-muted-foreground">{program.description}</p>
                                </div>

                                <ul className="space-y-4 mb-8 flex-1">
                                    {program.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm">
                                            <div className={`mt-0.5 p-0.5 rounded-full bg-gradient-to-r ${program.gradient}`}>
                                                <Check className="size-4 text-white" />
                                            </div>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    className={`w-full ${program.popular ? `bg-gradient-to-r ${program.gradient} hover:opacity-90` : ''}`}
                                    variant={program.popular ? "default" : "outline"}
                                    size="lg"
                                >
                                    {program.cta}
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Trust badges */}
                <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Check className="size-5 text-primary" />
                        <span>30-day money back</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Check className="size-5 text-primary" />
                        <span>Cancel anytime</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Check className="size-5 text-primary" />
                        <span>Secure payment</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
