import React, { useEffect, useState } from "react";
import { clsx } from "clsx";
import Card from "./Card";

interface AnimatedCardProps extends React.ComponentProps<typeof Card> {
  delay?: number;
  children: React.ReactNode;
}

const AnimatedCard = React.forwardRef<HTMLDivElement, AnimatedCardProps>(
  ({ delay = 0, children, className, ...props }, ref) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, delay);

      return () => clearTimeout(timer);
    }, [delay]);

    return (
      <Card
        ref={ref}
        className={clsx(
          "transition-all duration-500",
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4",
          "motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
          className
        )}
        {...props}
      >
        {children}
      </Card>
    );
  }
);

AnimatedCard.displayName = "AnimatedCard";

export default AnimatedCard;
