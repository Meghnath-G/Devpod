import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

const DEFAULT_CODE = '// Welcome to DevPod Workspace\n// Write your code here or ask the AI to generate it.';
const DEFAULT_LANGUAGE = 'typescript';
const DEFAULT_FRAMEWORK = 'React (Next.js)';
const DEFAULT_MODEL = 'gemini-2.0-flash';

export interface LogEntry {
  id: string;
  system: string;
  text: string;
  time: string;
  success: boolean;
}

interface WorkspaceState {
  code: string;
  language: string;
  framework: string;
  engine: string;
  model: string;
  prompt: string;
  logs: LogEntry[];
  lastMetrics: { tokens: number; time: number };
  isHydrated: boolean;
  
  setHydrated: (hydrated: boolean) => void;
  setCode: (code: string) => void;
  setLanguage: (lang: string) => void;
  setFramework: (framework: string) => void;
  setEngine: (engine: string) => void;
  setModel: (model: string) => void;
  setPrompt: (prompt: string) => void;
  addLog: (system: string, text: string, success?: boolean) => void;
  setLastMetrics: (metrics: { tokens: number; time: number }) => void;
  clearWorkspace: () => void;
}

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      code: DEFAULT_CODE,
      language: DEFAULT_LANGUAGE,
      framework: DEFAULT_FRAMEWORK,
      engine: 'cloud',
      model: DEFAULT_MODEL,
      prompt: '',
      logs: [],
      lastMetrics: { tokens: 0, time: 0 },
      isHydrated: false,

      setHydrated: (isHydrated) => set({ isHydrated }),
      setCode: (code) => set({ code }),
      setLanguage: (language) => set({ language }),
      setFramework: (framework) => set({ framework }),
      setEngine: (engine) => set({ engine }),
      setModel: (model) => set({ model }),
      setPrompt: (prompt) => set({ prompt }),
      
      addLog: (system, text, success = true) => set((state) => ({
        logs: [
          {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
            system,
            text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            success
          },
          ...state.logs
        ].slice(0, 100)
      })),

      setLastMetrics: (lastMetrics) => set({ lastMetrics }),

      clearWorkspace: () => set({
        code: DEFAULT_CODE,
        prompt: '',
        logs: [],
        lastMetrics: { tokens: 0, time: 0 }
      })
    }),
    {
      name: 'devpod-workspace-storage',
      version: 2,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        code: state.code,
        language: state.language,
        framework: state.framework,
        model: state.model,
        engine: state.engine,
      }),
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<WorkspaceState>;
        return {
          ...currentState,
          code: persisted.code ?? currentState.code,
          language: persisted.language ?? currentState.language,
          framework: persisted.framework ?? currentState.framework,
          model: persisted.model ?? currentState.model,
          engine: persisted.engine ?? currentState.engine,
        };
      },
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);