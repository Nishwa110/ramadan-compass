import HeroSection from "@/components/HeroSection";
import CountdownTimer from "@/components/CountdownTimer";
import TimetableSection from "@/components/TimetableSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <CountdownTimer />
      <TimetableSection />
      <Footer />
    </div>
  );
};

export default Index;
