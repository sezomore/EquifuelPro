import React from "react";

interface LoadingBarProps {
  isLoading: boolean;
}

const LoadingBar: React.FC<LoadingBarProps> = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gradient-to-r from-brand-teal via-brand-600 to-brand-teal animate-pulse">
      <div className="h-full bg-brand-teal animate-loading-bar" />
    </div>
  );
};

export default LoadingBar;
