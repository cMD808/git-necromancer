export interface GitCommit {
  id: string;
  author: string;
  email: string;
  message: string;
  createdAt: string;
  updatedAt?: string;
  sha: string;
}

export interface PullRequest {
  id: string;
  title: string;
  body: string;
  creator: string;
  state: "open" | "closed";
  createdAt: string;
  updatedAt?: string;
}

export interface Issue {
  id: string;
  title: string;
  body: string;
  creator: string;
  state: "open" | "closed";
  createdAt: string;
  updatedAt?: string;
}

export interface CodeChange {
  commitId: string;
  filePath: string;
  changedLines: number;
  author: string;
  timestamp: string;
}

export interface DecisionRecord {
  id: string;
  commitId: string;
  filePath: string;
  reason: string;
  context: string;
  confidence: number;
}

export interface KnowledgeEntry {
  id: string;
  concept: string;
  explanation: string;
  sourceCommit: string;
  sourcePR: string;
  sourceIssue: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  createdAt: string;
}

export type SkillName = "git-necromancer";
