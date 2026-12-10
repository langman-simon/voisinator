import { createContext, useContext, useState } from 'react';

//Made by AI

const emptyDraft = {
  title: '',
  description: '',
  startDate: null,
  endDate: null,
  photos: [],
  address: '',
  maxParticipants: '',
  categoryId: null,
  categoryLabel: '',
  editingId: null,
};

const PublicationDraftContext = createContext(null);

export function DraftProvider({ children }) {
  const [draft, setDraft] = useState(emptyDraft);

  const updateDraft = (changes) => setDraft((prev) => ({ ...prev, ...changes }));
  const resetDraft = () => setDraft(emptyDraft);

  return (
    <PublicationDraftContext.Provider value={{ draft, updateDraft, resetDraft }}>
      {children}
    </PublicationDraftContext.Provider>
  );
}

export function useDraft() {
  return useContext(PublicationDraftContext);
}