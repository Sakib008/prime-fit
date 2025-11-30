import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Programs } from "@/components/programs";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />
            <Hero />
            <Features />
            <Programs />
            <Testimonials />
            <Footer />
        </main>
    );
}
