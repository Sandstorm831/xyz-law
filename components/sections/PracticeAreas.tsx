"use client";

import { useState } from "react";
import { expertiseAreas, ExpertiseAreaType } from "@/config/practiceAreasInfo";
import { useWindowWidth } from "@/hooks/useWindowWidth";
import { ChevronRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { GiClassicalKnowledge } from "react-icons/gi";

// Accordion Item Component for mobile
const AccordionItem = ({
  item,
  isOpen,
  onClick,
}: {
  item: ExpertiseAreaType;
  isOpen: boolean;
  onClick: () => void;
}) => {
  return (
    <div className="border-b border-[#0B3754]">
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between py-5 text-left text-lg font-medium text-[#FDC384]"
      >
        <span className="flex items-center gap-3">
          <span className="text-2xl">{item.icon}</span>
          <span>{item.title}</span>
        </span>
        <ChevronRightIcon
          className={cn("h-6 w-6 shrink-0 transition-transform duration-200", {
            "rotate-90": isOpen,
          })}
        />
      </button>
      {isOpen && (
        <div className="overflow-hidden transition-all duration-300 ease-in-out">
          <div className="pt-2 pb-6">
            <p className="mb-4 text-[#E4B077]">{item.description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

// Main Component
export default function PracticeAreas() {
  const [activeArea, setActiveArea] = useState<ExpertiseAreaType>(
    expertiseAreas[0]
  );
  const [openAccordion, setOpenAccordion] = useState<string | null>(
    expertiseAreas[0].id
  );
  const windowWidth = useWindowWidth();
  const isMobile = windowWidth ? windowWidth < 768 : false; // md breakpoint from tailwind

  const handleAreaClick = (area: ExpertiseAreaType) => {
    setActiveArea(area);
  };

  const handleAccordionClick = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  if (isMobile) {
    return (
      <div className="bg-[#0B3754] w-full py-12 md:py-20" id="practiceareas">
        <div className=" mx-auto px-4">
          <div className="mb-8 text-center text-3xl font-bold text-[#FDC384] md:text-4xl lg:text-5xl">
            Practice Areas
          </div>
          <div className="mx-auto max-w-3xl">
            {expertiseAreas.map((area) => (
              <AccordionItem
                key={area.id}
                item={area}
                isOpen={openAccordion === area.id}
                onClick={() => handleAccordionClick(area.id)}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0B3754] w-full py-16 md:py-24" id="practiceareas">
      <div className=" mx-auto px-4">
        <div className="mb-12 text-center text-4xl font-bold text-[#FDC384] lg:text-5xl">
          Practice Areas
        </div>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3 border-t border-t-[#E4B077] pt-2">
          {/* Left: Navigation */}
          <div className="md:col-span-1">
            <ul className="space-y-1">
              {expertiseAreas.map((area) => (
                <li key={area.id}>
                  <button
                    onClick={() => handleAreaClick(area)}
                    className={cn(
                      "w-full rounded-lg p-4 text-left text-base font-medium duration-200 transition-all cursor-pointer",
                      {
                        "bg-[#FDC384] text-[#0B3754] shadow-md":
                          activeArea.id === area.id,
                        "text-[#FDC384] hover:bg-[#234b65] hover:scale-[1.02]":
                          activeArea.id !== area.id,
                      }
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-2xl">{area.icon}</span>
                      <span>{area.title}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Content */}
          <div className="md:col-span-2">
            <div className="px-8 transition-all duration-300 border-l border-l-[#FDC384]">
              <div className="text-5xl mb-4 text-[#FDC384]">
                {activeArea.icon}
              </div>
              <h3 className="mb-4 text-3xl font-bold text-[#FDC384]">
                {activeArea.title}
              </h3>
              <p className="mb-6 text-base text-[#E4B077]">
                {activeArea.description}
              </p>
              <div className="mb-4 text-[#FDC384] w-full flex justify-center">
                <GiClassicalKnowledge size={800} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
