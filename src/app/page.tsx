import MatchaCanvas from "@/components/MatchaCanvas";
import ProcessSection from "@/components/ProcessSection";
import IngredientsSection from "@/components/IngredientsSection";
import CtaFooter from "@/components/CtaFooter";
import LifestyleMarquee from "@/components/LifestyleMarquee";
import TastingNotesSection from "@/components/TastingNotesSection";
import PreparationRitual from "@/components/PreparationRitual";

export default function Home() {
  return (
    <main className="bg-[#050505] min-h-screen text-white flex flex-col">
      <MatchaCanvas />
      
      <LifestyleMarquee />
      
      <ProcessSection />
      
      <TastingNotesSection />
      
      <PreparationRitual />
      
      <IngredientsSection />
      
      <div className="mt-16">
        <LifestyleMarquee />
      </div>

      <CtaFooter />
    </main>
  );
}
