import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroStorySection } from './components/HeroStorySection';
import { AboutCrimsonSection } from './components/AboutCrimsonSection';
import { CraftGoldSection } from './components/CraftGoldSection';
import { LineupShowcaseSection } from './components/LineupShowcaseSection';
import { MorningRoutineBand } from './components/MorningRoutineBand';
import { CobaltFaqSection } from './components/CobaltFaqSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { ItemDetailModal, NutritionModal } from './components/Modals';
import type { ShowcaseCardItem } from './data/brandData';

export default function App() {
  const [isNutritionOpen, setIsNutritionOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ShowcaseCardItem | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#3A251B]">
      <Navbar />
      <main>
        <HeroStorySection onOpenNutrition={() => setIsNutritionOpen(true)} />
        <AboutCrimsonSection />
        <CraftGoldSection />
        <LineupShowcaseSection onSelectItem={(item) => setSelectedItem(item)} />
        <MorningRoutineBand />
        <CobaltFaqSection />
        <ContactFooterSection />
      </main>

      <NutritionModal
        isOpen={isNutritionOpen}
        onClose={() => setIsNutritionOpen(false)}
      />
      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onOpenNutrition={() => setIsNutritionOpen(true)}
      />
    </div>
  );
}
