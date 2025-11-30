"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { useState } from "react";

export default function JoinPage() {
    const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords don't match!");
            return;
        }

        // Simulate registration
        await new Promise(resolve => setTimeout(resolve, 1500));
        alert(`Welcome to Prime Fit! You've selected the ${selectedPlan || 'Starter'} plan.`);
    };

    const plans = [
        {
            id: "starter",
            title: "Starter",
            price: "Free",
            description: "Perfect for beginners",
            features: ["Basic workouts", "Community support", "Progress tracking"],
            gradient: "from-slate-500 to-slate-700",
        },
        {
            id: "pro",
            title: "Pro Athlete",
            price: "$29/mo",
            description: "For dedicated individuals",
            features: ["All Starter features", "Nutrition plans", "1-on-1 coaching"],
            gradient: "from-blue-500 to-cyan-500",
            popular: true,
        },
        {
            id: "elite",
            title: "Elite",
            price: "$99/mo",
            description: "Ultimate transformation",
            features: ["All Pro features", "Daily check-ins", "Meal prep delivery"],
            gradient: "from-purple-500 to-pink-500",
        },
    ];

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <section className="pt-24 pb-16 relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    {/* Header */}
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <div className="inline-block mb-4">
                            <span className="text-primary text-sm font-bold uppercase tracking-wider">Start Your Journey</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
                            Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Prime Fit</span>
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Choose your plan and create your account to start transforming your fitness journey today.
                        </p>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        {/* Plan Selection */}
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold mb-6 text-center">Select Your Plan</h2>
                            <div className="grid md:grid-cols-3 gap-6">
                                {plans.map((plan) => (
                                    <div
                                        key={plan.id}
                                        onClick={() => setSelectedPlan(plan.id)}
                                        className={`relative p-6 rounded-2xl border cursor-pointer transition-all ${selectedPlan === plan.id
                                                ? `border-primary bg-primary/10 scale-105`
                                                : `border-white/10 bg-background hover:border-white/30`
                                            }`}
                                    >
                                        {plan.popular && (
                                            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                                <div className={`flex items-center gap-1 px-3 py-1 bg-gradient-to-r ${plan.gradient} text-white text-xs font-bold rounded-full`}>
                                                    <Sparkles className="size-3" />
                                                    Popular
                                                </div>
                                            </div>
                                        )}

                                        <div className="text-center mb-4">
                                            <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
                                            <div className="text-3xl font-extrabold mb-1">{plan.price}</div>
                                            <p className="text-sm text-muted-foreground">{plan.description}</p>
                                        </div>

                                        <ul className="space-y-2 mb-4">
                                            {plan.features.map((feature, i) => (
                                                <li key={i} className="flex items-center gap-2 text-sm">
                                                    <Check className="size-4 text-primary" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>

                                        {selectedPlan === plan.id && (
                                            <div className="absolute top-4 right-4">
                                                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                                                    <Check className="size-4 text-white" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Registration Form */}
                        <div className="max-w-2xl mx-auto">
                            <div className="p-8 rounded-2xl bg-background border border-white/10">
                                <h2 className="text-2xl font-bold mb-6">Create Your Account</h2>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                                                First Name *
                                            </label>
                                            <input
                                                type="text"
                                                id="firstName"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-lg bg-secondary border border-white/10 focus:border-primary focus:outline-none transition-colors"
                                                placeholder="John"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                                                Last Name *
                                            </label>
                                            <input
                                                type="text"
                                                id="lastName"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-lg bg-secondary border border-white/10 focus:border-primary focus:outline-none transition-colors"
                                                placeholder="Doe"
                                            />
                                        </div>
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

                                    <div>
                                        <label htmlFor="password" className="block text-sm font-medium mb-2">
                                            Password *
                                        </label>
                                        <input
                                            type="password"
                                            id="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                            minLength={8}
                                            className="w-full px-4 py-3 rounded-lg bg-secondary border border-white/10 focus:border-primary focus:outline-none transition-colors"
                                            placeholder="Min. 8 characters"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
                                            Confirm Password *
                                        </label>
                                        <input
                                            type="password"
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            required
                                            minLength={8}
                                            className="w-full px-4 py-3 rounded-lg bg-secondary border border-white/10 focus:border-primary focus:outline-none transition-colors"
                                            placeholder="Re-enter password"
                                        />
                                    </div>

                                    <div className="flex items-start gap-2">
                                        <input
                                            type="checkbox"
                                            id="terms"
                                            required
                                            className="mt-1"
                                        />
                                        <label htmlFor="terms" className="text-sm text-muted-foreground">
                                            I agree to the Terms of Service and Privacy Policy
                                        </label>
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full bg-gradient-to-r from-primary to-blue-500 hover:opacity-90"
                                    >
                                        Create Account & Start Training
                                    </Button>
                                </form>

                                <p className="text-center text-sm text-muted-foreground mt-6">
                                    Already have an account?{" "}
                                    <a href="#" className="text-primary hover:underline">
                                        Sign in
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
