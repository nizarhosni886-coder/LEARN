import { createContext, useContext, useState, type ReactNode } from 'react';

type ToolsTab = 'calculator' | 'scratchpad' | 'units';

interface StudyToolsContextValue {
  open: boolean;
  tab: ToolsTab;
  scratchpadKey: string;
  setOpen: (open: boolean) => void;
  setTab: (tab: ToolsTab) => void;
  setScratchpadKey: (key: string) => void;
  toggle: () => void;
}

const StudyToolsContext = createContext<StudyToolsContextValue>({
  open: false,
  tab: 'scratchpad',
  scratchpadKey: 'default',
  setOpen: () => {},
  setTab: () => {},
  setScratchpadKey: () => {},
  toggle: () => {},
});

export function StudyToolsProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<ToolsTab>('scratchpad');
  const [scratchpadKey, setScratchpadKey] = useState('default');

  return (
    <StudyToolsContext.Provider
      value={{
        open,
        tab,
        scratchpadKey,
        setOpen,
        setTab,
        setScratchpadKey,
        toggle: () => setOpen((o) => !o),
      }}
    >
      {children}
    </StudyToolsContext.Provider>
  );
}

export function useStudyTools() {
  return useContext(StudyToolsContext);
}
