import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Award, Heart, Target, Users } from "lucide-react";

export default function AboutPage() {
    const values = [
        {
            icon: Target,
            title: "Mission Driven",
            description: "We're committed to helping people achieve their fitness goals through science-backed training and nutrition.",
            gradient: "from-blue-500 to-cyan-500",
        },
        {
            icon: Heart,
            title: "Community First",
            description: "Building a supportive community where everyone feels welcome, regardless of their fitness level.",
            gradient: "from-pink-500 to-rose-500",
        },
        {
            icon: Award,
            title: "Excellence",
            description: "We partner with certified trainers and nutritionists to deliver the highest quality programs.",
            gradient: "from-purple-500 to-indigo-500",
        },
        {
            icon: Users,
            title: "Inclusive",
            description: "Fitness is for everyone. We create programs that adapt to your unique needs and goals.",
            gradient: "from-orange-500 to-yellow-500",
        },
    ];

    const team = [
        { name: "Sarah Johnson", role: "Founder & CEO", initials: "SJ", gradient: "from-blue-500 to-cyan-500" },
        { name: "Michael Chen", role: "Head of Training", initials: "MC", gradient: "from-purple-500 to-pink-500" },
        { name: "Emma Davis", role: "Lead Nutritionist", initials: "ED", gradient: "from-orange-500 to-yellow-500" },
        { name: "James Wilson", role: "Community Manager", initials: "JW", gradient: "from-green-500 to-emerald-500" },
    ];

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-24 pb-16 relative overflow-hidden">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-block mb-4">
                            <span className="text-primary text-sm font-bold uppercase tracking-wider">About Us</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
                            Empowering Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Fitness Journey</span>
                        </h1>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Founded in 2020, Prime Fit has helped over 10,000 people transform their lives through personalized fitness programs, expert coaching, and a supportive community.
                        </p>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-16 bg-secondary/30">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Our Story</h2>
                        <div className="space-y-6 text-muted-foreground leading-relaxed">
                            <p>
                                Prime Fit was born from a simple observation: traditional fitness programs often fail because they don't account for individual differences. Everyone's body, goals, and lifestyle are unique, yet most programs offer a one-size-fits-all approach.
                            </p>
                            <p>
                                Our founders, a team of certified trainers and nutritionists, set out to change that. They created a platform that combines cutting-edge fitness science with personalized coaching to deliver results that last.
                            </p>
                            <p>
                                Today, Prime Fit serves thousands of members worldwide, from beginners taking their first steps toward better health to elite athletes pushing their limits. What unites them all is a commitment to progress, not perfection.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
                        <p className="text-muted-foreground">
                            These principles guide everything we do at Prime Fit.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        {values.map((value, index) => {
                            const Icon = value.icon;
                            return (
                                <div
                                    key={index}
                                    className="p-6 rounded-2xl bg-background border border-white/10 hover:border-white/20 transition-all group"
                                >
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${value.gradient} w-fit mb-4 group-hover:scale-110 transition-transform`}>
                                        <Icon className="size-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                                    <p className="text-muted-foreground text-sm">{value.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-16 bg-secondary/30">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
                        <p className="text-muted-foreground">
                            Passionate experts dedicated to your success.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
                        {team.map((member, index) => (
                            <div
                                key={index}
                                className="text-center group"
                            >
                                <div className={`w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-3xl font-bold group-hover:scale-110 transition-transform`}>
                                    {member.initials}
                                </div>
                                <h3 className="font-bold text-lg">{member.name}</h3>
                                <p className="text-muted-foreground text-sm">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                        {[
                            { value: "10k+", label: "Active Members" },
                            { value: "500+", label: "Workout Programs" },
                            { value: "50+", label: "Expert Trainers" },
                            { value: "4.9", label: "Average Rating" },
                        ].map((stat, index) => (
                            <div key={index} className="text-center p-6 rounded-2xl bg-background border border-white/10">
                                <div className="text-4xl font-extrabold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent mb-2">
                                    {stat.value}
                                </div>
                                <p className="text-muted-foreground">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
