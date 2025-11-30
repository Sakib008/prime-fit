"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        alert("Thank you for contacting us! We'll get back to you soon.");
        setFormData({ name: "", email: "", phone: "", message: "" });
        setIsSubmitting(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <section className="pt-24 pb-16 relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    {/* Header */}
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <div className="inline-block mb-4">
                            <span className="text-primary text-sm font-bold uppercase tracking-wider">Get In Touch</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Contact Us</h1>
                        <p className="text-muted-foreground text-lg">
                            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Contact Info Cards */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="p-6 rounded-2xl bg-background border border-white/10 hover:border-primary/50 transition-colors">
                                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 w-fit mb-4">
                                    <Mail className="size-6 text-white" />
                                </div>
                                <h3 className="font-bold mb-2">Email Us</h3>
                                <p className="text-muted-foreground text-sm mb-2">Our team is here to help</p>
                                <a href="mailto:support@primefit.com" className="text-primary hover:underline">
                                    support@primefit.com
                                </a>
                            </div>

                            <div className="p-6 rounded-2xl bg-background border border-white/10 hover:border-primary/50 transition-colors">
                                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 w-fit mb-4">
                                    <Phone className="size-6 text-white" />
                                </div>
                                <h3 className="font-bold mb-2">Call Us</h3>
                                <p className="text-muted-foreground text-sm mb-2">Mon-Fri from 8am to 5pm</p>
                                <a href="tel:+15551234567" className="text-primary hover:underline">
                                    +1 (555) 123-4567
                                </a>
                            </div>

                            <div className="p-6 rounded-2xl bg-background border border-white/10 hover:border-primary/50 transition-colors">
                                <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 w-fit mb-4">
                                    <MapPin className="size-6 text-white" />
                                </div>
                                <h3 className="font-bold mb-2">Visit Us</h3>
                                <p className="text-muted-foreground text-sm mb-2">Come say hello</p>
                                <p className="text-foreground">
                                    123 Fitness Street<br />
                                    San Francisco, CA 94102
                                </p>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <div className="p-8 rounded-2xl bg-background border border-white/10">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium mb-2">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-lg bg-secondary border border-white/10 focus:border-primary focus:outline-none transition-colors"
                                                placeholder="John Doe"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium mb-2">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-lg bg-secondary border border-white/10 focus:border-primary focus:outline-none transition-colors"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium mb-2">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-lg bg-secondary border border-white/10 focus:border-primary focus:outline-none transition-colors"
                                            placeholder="+1 (555) 123-4567"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium mb-2">
                                            Message *
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={6}
                                            className="w-full px-4 py-3 rounded-lg bg-secondary border border-white/10 focus:border-primary focus:outline-none transition-colors resize-none"
                                            placeholder="Tell us how we can help you..."
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        disabled={isSubmitting}
                                        className="w-full bg-gradient-to-r from-primary to-blue-500 hover:opacity-90"
                                    >
                                        {isSubmitting ? (
                                            "Sending..."
                                        ) : (
                                            <>
                                                Send Message <Send className="ml-2 size-5" />
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
