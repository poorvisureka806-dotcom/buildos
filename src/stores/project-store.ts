"use client";

import { create } from "zustand";
import type { BuildProject } from "@/types/buildos";

type ProjectStore = {
  projects: BuildProject[];
  activeProject?: BuildProject;
  setProjects: (projects: BuildProject[]) => void;
  addProject: (project: BuildProject) => void;
  setActiveProject: (project: BuildProject) => void;
};

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: [],
  setProjects: (projects) => set({ projects }),
  addProject: (project) => set((state) => ({ projects: [project, ...state.projects], activeProject: project })),
  setActiveProject: (project) => set({ activeProject: project })
}));
