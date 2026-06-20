export type Language = 'typescript' | 'python' | 'rust' | 'go' | 'zig';

export interface Dep {
  id: string;
  name: string;
  description: string;
  category: string;
  install: string; // command to install, e.g. "npm install prisma --save-dev"
}

export interface Framework {
  id: string;
  name: string;
  description: string;
  create: string | null; // CLI template with {name} placeholder, null = manual scaffold
  deps: Dep[];
}

export interface LanguageEntry {
  id: Language;
  name: string;
  icon: string;
  frameworks: Framework[];
}

export interface ProjectAnswers {
  language: Language;
  framework: Framework;
  deps: Dep[];
  name: string;
  directory: string;
}

export interface GeneratorOptions {
  cwd?: string;
  dryRun?: boolean;
}
