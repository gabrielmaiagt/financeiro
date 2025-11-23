'use client';

import React, { createContext, useState, useCallback, ReactNode, useContext, useEffect } from 'react';

interface PrivacyContextType {
  isBlurred: boolean;
  toggleBlur: () => void;
}

export const PrivacyContext = createContext<PrivacyContextType | undefined>(undefined);

interface PrivacyProviderProps {
  children: ReactNode;
}

export const PrivacyProvider = ({ children }: PrivacyProviderProps) => {
  const [isBlurred, setIsBlurred] = useState(false);

  const toggleBlur = useCallback(() => {
    setIsBlurred(prev => !prev);
  }, []);

  useEffect(() => {
    if (isBlurred) {
      document.body.classList.add('data-blurred');
    } else {
      document.body.classList.remove('data-blurred');
    }
  }, [isBlurred]);

  const value = { isBlurred, toggleBlur };

  return (
    <PrivacyContext.Provider value={value}>
      {children}
    </PrivacyContext.Provider>
  );
};

export const usePrivacy = () => {
    const context = useContext(PrivacyContext);
    if (context === undefined) {
        throw new Error('usePrivacy must be used within a PrivacyProvider');
    }
    return context;
};
