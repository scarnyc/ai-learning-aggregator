'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { mockContent } from '@/data/mock-content';
import type { ContentCard } from '@/types';

interface SavedContentContextType {
  content: ContentCard[];
  savedContent: ContentCard[];
  toggleSave: (id: string) => void;
}

const SavedContentContext = createContext<SavedContentContextType | undefined>(undefined);

export function SavedContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentCard[]>(mockContent);

  const toggleSave = useCallback((id: string) => {
    setContent((prev) =>
      prev.map((card) =>
        card.id === id ? { ...card, isSaved: !card.isSaved } : card
      )
    );
  }, []);

  const savedContent = content.filter((card) => card.isSaved);

  return (
    <SavedContentContext.Provider value={{ content, savedContent, toggleSave }}>
      {children}
    </SavedContentContext.Provider>
  );
}

export function useSavedContent() {
  const context = useContext(SavedContentContext);
  if (context === undefined) {
    throw new Error('useSavedContent must be used within a SavedContentProvider');
  }
  return context;
}
