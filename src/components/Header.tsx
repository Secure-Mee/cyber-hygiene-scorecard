import React from 'react';
import { SiteBar } from './DesignBits';

interface HeaderProps {
  onReset?: () => void;
  currentStepTitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="w-full px-2.5 sm:px-5 pt-2.5 sm:pt-5 select-none relative z-10">
      <div className="w-full max-w-[1880px] mx-auto">
        <SiteBar onReset={onReset} />
      </div>
    </header>
  );
};
