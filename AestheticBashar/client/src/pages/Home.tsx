import HeroSection from "@/components/HeroSection";
import IntroductionSection from "@/components/IntroductionSection";
import TopicsIndex from "@/components/TopicsIndex";
import FiveLaws from "@/components/FiveLaws";
import FormulaSection from "@/components/FormulaSection";
import FreeWillSection from "@/components/FreeWillSection";
import VibrationSection from "@/components/VibrationSection";
import ReceivingSection from "@/components/ReceivingSection";
import BeliefsSection from "@/components/BeliefsSection";
import ExcitementSection from "@/components/ExcitementSection";
import AdditionalSections from "@/components/AdditionalSections";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <IntroductionSection />
      <TopicsIndex />
      <FiveLaws />
      <FormulaSection />
      <FreeWillSection />
      <VibrationSection />
      <ReceivingSection />
      <BeliefsSection />
      <ExcitementSection />
      <AdditionalSections />
      
      <footer className="py-12 px-6 bg-muted/30 text-center">
        <p className="text-muted-foreground">
          This is an informal, unofficial summary of Bashar's core concepts by Iasos
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Bashar is channeled through Darryl Anka
        </p>
      </footer>
    </div>
  );
}
