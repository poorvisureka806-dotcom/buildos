export type BuildArtifactKey =
  | "requirements"
  | "features"
  | "userStories"
  | "databaseSchema"
  | "userFlows"
  | "wireframes"
  | "designSystem"
  | "screenSpecs"
  | "frontendCode";

export type FrontendFile = {
  path: string;
  language: string;
  content: string;
};

export type BuildArtifacts = {
  requirements: string[];
  features: string[];
  userStories: string[];
  databaseSchema: string;
  userFlows: string[];
  wireframes: string[];
  designSystem: string;
  screenSpecs: string[];
  frontendCode: FrontendFile[];
};

export type BuildProject = {
  id: string;
  name: string;
  prompt: string;
  status: "draft" | "generating" | "completed" | "failed";
  createdAt: string;
  artifacts?: BuildArtifacts;
};
