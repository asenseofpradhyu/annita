import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MiddleSection from "@/components/MiddleSection";
import NavHeader from "@/components/NavHeader";

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <NavHeader />
      <main>
        <HeroSection />
        <MiddleSection />
        <Footer />
      </main>
    </div>
  );
}
