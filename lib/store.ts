import { create } from 'zustand';

export interface FileItem {
  name: string;
  content: string;
  language: string;
}

export interface Project {
  id: string;
  name: string;
  framework: string;
  files: FileItem[];
  createdAt: Date;
}

interface BuilderState {
  currentProject: Project | null;
  currentFile: FileItem | null;
  isGenerating: boolean;
  previewUrl: string | null;
  showPreview: boolean;
  
  setCurrentProject: (project: Project | null) => void;
  setCurrentFile: (file: FileItem | null) => void;
  setIsGenerating: (isGenerating: boolean) => void;
  setPreviewUrl: (url: string | null) => void;
  setShowPreview: (show: boolean) => void;
  addFile: (file: FileItem) => void;
  updateFile: (name: string, content: string) => void;
  deleteFile: (name: string) => void;
}

export const useBuilderStore = create<BuilderState>((set) => ({
  currentProject: null,
  currentFile: null,
  isGenerating: false,
  previewUrl: null,
  showPreview: false,
  
  setCurrentProject: (project) => set({ currentProject: project }),
  setCurrentFile: (file) => set({ currentFile: file }),
  setIsGenerating: (isGenerating) => set({ isGenerating }),
  setPreviewUrl: (url) => set({ previewUrl: url }),
  setShowPreview: (show) => set({ showPreview: show }),
  
  addFile: (file) => set((state) => {
    if (!state.currentProject) return state;
    return {
      currentProject: {
        ...state.currentProject,
        files: [...state.currentProject.files, file]
      }
    };
  }),
  
  updateFile: (name, content) => set((state) => {
    if (!state.currentProject) return state;
    return {
      currentProject: {
        ...state.currentProject,
        files: state.currentProject.files.map(f => 
          f.name === name ? { ...f, content } : f
        )
      }
    };
  }),
  
  deleteFile: (name) => set((state) => {
    if (!state.currentProject) return state;
    return {
      currentProject: {
        ...state.currentProject,
        files: state.currentProject.files.filter(f => f.name !== name)
      }
    };
  }),
}));
