import { create } from 'zustand';
import { persist } from 'zustand/middleware';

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
      code: '// Welcome to DevPod Workspace\n// Write your code here or ask the AI to generate it.',
      language: 'typescript',
      framework: 'React (Next.js)',
      engine: 'cloud',
      model: 'gemini-1.5-pro',
      prompt: '',
      logs: [],
      lastMetrics: { tokens: 0, time: 0 },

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
        ].slice(0, 100) // Keep last 100 logs
      })),

      setLastMetrics: (lastMetrics) => set({ lastMetrics }),

      clearWorkspace: () => set({
        code: '// Welcome to DevPod Workspace\n// Write your code here or ask the AI to generate it.',
        prompt: '',
        logs: [],
        lastMetrics: { tokens: 0, time: 0 }
      })
    }),
    {
      name: 'devpod-workspace-storage',
    }
  )
);
