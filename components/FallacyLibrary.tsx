
import React, { useState, useEffect, useRef } from 'react';
import { commonFallacies } from '../data/fallacies';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

interface FallacyLibraryProps {
  highlightedFallacy: string | null;
}

export const FallacyLibrary: React.FC<FallacyLibraryProps> = ({ highlightedFallacy }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const fallacyRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (highlightedFallacy) {
      const index = commonFallacies.findIndex(f => f.name.toLowerCase() === highlightedFallacy.toLowerCase());
      if (index !== -1) {
        setActiveIndex(index);
        // Scroll to the highlighted fallacy after a short delay for better UX
        setTimeout(() => {
          fallacyRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
      }
    } else {
        // Optionally collapse all when a new analysis starts without a fallacy
        // setActiveIndex(null);
    }
  }, [highlightedFallacy]);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full mt-12">
      <h2 className="text-2xl font-bold text-center text-slate-700 dark:text-slate-200 mb-6">
        Kamus Kesalahan Berpikir
      </h2>
      <div className="space-y-3">
        {commonFallacies.map((fallacy, index) => {
          const isActive = activeIndex === index;
          const isHighlighted = fallacy.name.toLowerCase() === highlightedFallacy?.toLowerCase();

          return (
            <div
              key={fallacy.name}
              ref={el => (fallacyRefs.current[index] = el)}
              className={`border rounded-lg transition-all duration-300 ${
                isHighlighted 
                ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 ring-2 ring-indigo-300' 
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800'
              }`}
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex justify-between items-center p-4 text-left font-semibold text-slate-800 dark:text-slate-100"
                aria-expanded={isActive}
              >
                <span>{fallacy.name}</span>
                <ChevronDownIcon
                  className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isActive ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="p-4 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-slate-600 dark:text-slate-400">{fallacy.description}</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 italic">{fallacy.simpleExample}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
