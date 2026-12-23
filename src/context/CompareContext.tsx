"use client";

import React, { createContext, useContext, useState } from "react";

interface CompareContextValue {
  compareSlugs: string[];
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  toggleCompare: (slug: string) => void;
  removeCompare: (slug: string) => void;
  clearCompare: () => void;
  isSelected: (slug: string) => boolean;
}

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((item) => item !== slug);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), slug];
      }
      return [...prev, slug];
    });
  };

  const removeCompare = (slug: string) => {
    setCompareSlugs((prev) => prev.filter((item) => item !== slug));
  };

  const clearCompare = () => {
    setCompareSlugs([]);
    setIsModalOpen(false);
  };

  const isSelected = (slug: string) => compareSlugs.includes(slug);

  return (
    <CompareContext.Provider
      value={{
        compareSlugs,
        isModalOpen,
        setIsModalOpen,
        toggleCompare,
        removeCompare,
        clearCompare,
        isSelected,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error("useCompare must be used within CompareProvider");
  }
  return ctx;
}
