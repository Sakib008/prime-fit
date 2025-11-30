"use client";

import { Star, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Marketing Director",
        content: "Prime Fit completely changed my perspective on fitness. The workouts are intense but manageable, and the community support is incredible. I've lost 25 lbs in 3 months!",
        rating: 5,
        image: "SJ",
        gradient: "from-pink-500 to-rose-500",
    },
    {
        name: "Michael Chen",
        role: "Software Engineer",
        content: "I've tried dozens of apps, but this is the only one that stuck. The gamification elements make working out actually fun. Best investment I've made this year.",
        rating: 5,
        image: "MC",
        gradient: "from-blue-500 to-cyan-500",
    },
    {
        name: "Emma Davis",
        role: "Yoga Instructor",
        content: "As a professional, I appreciate the attention to form and safety. The variety of workouts keeps things fresh. Highly recommended for all skill levels!",
        rating: 5,
        image: "ED",
        gradient: "from-purple-500 to-indigo-500",
    },
];

export function Testimonials() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section id="testimonials" className="py-24 bg-secondary/30 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-block mb-4">
                        <span className="text-primary text-sm font-bold uppercase tracking-wider">Testimonials</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Success Stories</h2>
                    <p className="text-muted-foreground text-lg">
                        Join thousands of satisfied members who have transformed their lives with Prime Fit.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className="group relative"
                        >
                            {/* Glow effect */}
                            <div
                                className={`absolute -inset-0.5 bg-gradient-to-r ${testimonial.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500`}
                            />

                            <div className="relative p-8 rounded-2xl bg-background border border-white/5 hover:border-white/20 transition-all duration-300 h-full flex flex-col">
                                {/* Quote icon */}
                                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Quote className="size-12 text-primary" />
                                </div>

                                {/* Rating stars */}
                                <div className="flex gap-1 mb-4 relative z-10">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`size-5 fill-primary text-primary transition-transform duration-300 ${hoveredIndex === index ? 'scale-110' : ''
                                                }`}
                                            style={{ transitionDelay: `${i * 50}ms` }}
                                        />
                                    ))}
                                </div>

                                {/* Content */}
                                <p className="text-lg mb-6 flex-1 relative z-10 leading-relaxed">
                                    "{testimonial.content}"
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-4 relative z-10">
                                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold text-lg transition-transform duration-300 ${hoveredIndex === index ? 'scale-110 rotate-6' : ''
                                        }`}>
                                        {testimonial.image}
                                    </div>
                                    <div>
                                        <p className="font-bold">{testimonial.name}</p>
                                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Social proof */}
                <div className="mt-16 text-center">
                    <div className="inline-flex flex-col items-center gap-4 p-6 rounded-2xl bg-background/50 border border-white/10">
                        <div className="flex items-center gap-2">
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="size-6 fill-primary text-primary" />
                                ))}
                            </div>
                            <span className="text-2xl font-bold">4.9/5</span>
                        </div>
                        <p className="text-muted-foreground">
                            Based on <span className="text-foreground font-semibold">2,500+</span> reviews
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
