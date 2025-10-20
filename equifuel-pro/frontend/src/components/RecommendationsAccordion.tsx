import React from "react";
import { Accordion, AccordionItem } from "./ui/Accordion";
import Button from "./ui/Button";

interface Recommendation {
  title: string;
  why: string;
  how_to_apply: string;
  risk_notes?: string;
  discipline_tag?: string;
}

interface RecommendationsAccordionProps {
  recommendations: Recommendation[];
  onApply?: (recommendation: Recommendation) => Promise<void>;
}

const getRecommendationIcon = (title: string) => {
  const lowerTitle = title.toLowerCase();
  
  if (lowerTitle.includes("energy") || lowerTitle.includes("starch") || lowerTitle.includes("grain")) {
    return (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    );
  } else if (lowerTitle.includes("salt") || lowerTitle.includes("electrolyte") || lowerTitle.includes("sodium") || lowerTitle.includes("chloride")) {
    return (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    );
  } else if (lowerTitle.includes("safe") || lowerTitle.includes("limit") || lowerTitle.includes("toxic") || lowerTitle.includes("ul")) {
    return (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v2m0 4h.01" />
      </svg>
    );
  } else if (lowerTitle.includes("vitamin") || lowerTitle.includes("mineral") || lowerTitle.includes("calcium") || lowerTitle.includes("phosphorus")) {
    return (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    );
  }
  
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
};

const RecommendationsAccordion: React.FC<RecommendationsAccordionProps> = ({
  recommendations,
  onApply,
}) => {
  const [applyingIndex, setApplyingIndex] = React.useState<number | null>(null);

  const handleApply = async (recommendation: Recommendation, index: number) => {
    if (!onApply) return;
    
    setApplyingIndex(index);
    try {
      await onApply(recommendation);
    } finally {
      setApplyingIndex(null);
    }
  };

  return (
    <Accordion>
      {recommendations.map((rec, index) => (
        <AccordionItem
          key={index}
          title={rec.title}
          icon={getRecommendationIcon(rec.title)}
        >
          <div className="space-y-4">
            {rec.discipline_tag && (
              <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                {rec.discipline_tag}
              </div>
            )}
            
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">Why:</h4>
              <p className="text-sm text-slate-700">{rec.why}</p>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">How to Apply:</h4>
              <p className="text-sm text-slate-700">{rec.how_to_apply}</p>
            </div>
            
            {rec.risk_notes && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <div className="flex items-start">
                  <svg className="h-5 w-5 text-amber-500 mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="text-sm font-medium text-amber-800">Risk Notes:</h4>
                    <p className="text-xs text-amber-700 mt-1">{rec.risk_notes}</p>
                  </div>
                </div>
              </div>
            )}
            
            {onApply && (
              <Button
                onClick={() => handleApply(rec, index)}
                disabled={applyingIndex !== null}
                loading={applyingIndex === index}
                size="sm"
                variant="secondary"
                className="w-full"
                aria-label={`Apply recommendation: ${rec.title}`}
              >
                {applyingIndex === index ? "Applying..." : "Apply This Recommendation"}
              </Button>
            )}
          </div>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default RecommendationsAccordion;
