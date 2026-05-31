import { Navbar } from "./components/navbar";
import { HeroSection } from "./components/hero-section";
import { AboutSection } from "./components/about-section";
import { WhyJoinSection } from "./components/why-join-section";
import { CircleDiscovery } from "./components/circle-discovery";
import { Footer } from "./components/footer";
import { CursorGlow } from "./components/cursor-glow";

export default function App() {
  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      <CursorGlow />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CircleDiscovery />
      <WhyJoinSection />
      <Footer />
    </div>
  );
}