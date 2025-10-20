import React, { useState } from "react";
import { clsx } from "clsx";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  onToggle?: (isOpen: boolean) => void;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  children,
  icon,
  defaultOpen = false,
  onToggle,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const handleToggle = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    onToggle?.(newState);
  };

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden bg-white transition-all duration-200 hover:border-brand-teal">
      <button
        onClick={handleToggle}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
        aria-expanded={isOpen}
        aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${title}`}
      >
        <div className="flex items-center space-x-3 flex-1">
          {icon && (
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-brand-50 text-brand-teal flex items-center justify-center">
              {icon}
            </div>
          )}
          <span className="font-semibold text-slate-900">{title}</span>
        </div>
        <svg
          className={clsx(
            "w-5 h-5 text-slate-500 transition-transform duration-200",
            isOpen && "transform rotate-180"
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      
      <div
        className={clsx(
          "transition-all duration-200 ease-in-out overflow-hidden",
          isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="p-4 pt-0 border-t border-slate-100">
          {children}
        </div>
      </div>
    </div>
  );
};

interface AccordionProps {
  children: React.ReactNode;
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ children, allowMultiple = false }) => {
  return (
    <div className="space-y-3">
      {children}
    </div>
  );
};

export default Accordion;
