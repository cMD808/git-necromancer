import { DecisionRecord, KnowledgeEntry } from "./types";

export class KnowledgeBase {
  private repoUrl: string;
  private entries: KnowledgeEntry[] = [];

  constructor(repoUrl: string) {
    this.repoUrl = repoUrl;
  }

  async generate(decisions: DecisionRecord[]): Promise<KnowledgeEntry[]> {
    this.entries = decisions.map((decision, index) => ({
      id: `entry-${index}`,
      concept: this.extractConcept(decision),
      explanation: this.buildExplanation(decision),
      sourceCommit: decision.commitId,
      sourcePR: "",
      sourceIssue: "",
      difficulty: this.assessDifficulty(decision),
      createdAt: new Date().toISOString(),
    }));

    return this.entries;
  }

  private extractConcept(decision: DecisionRecord): string {
    const fileName = decision.filePath.split("/").pop() || "unknown";
    const words = decision.reason.split(" ").slice(0, 6);
    return `${fileName}: ${words.join(" ")}`;
  }

  private buildExplanation(decision: DecisionRecord): string {
    const parts = [
      `This code exists because of: ${decision.reason}`,
      `Context: ${decision.context}`,
      `Confidence in reasoning: ${Math.round(decision.confidence * 100)}%`,
    ];
    return parts.join(". ");
  }

  private assessDifficulty(decision: DecisionRecord): "beginner" | "intermediate" | "advanced" {
    if (decision.confidence < 0.4) return "advanced";
    if (decision.confidence < 0.7) return "intermediate";
    return "beginner";
  }

  async save(entries: KnowledgeEntry[]): Promise<void> {
    const output = entries.map((entry) => {
      return `## ${entry.concept}\n\n${entry.explanation}\n\n**Difficulty:** ${entry.difficulty}\n`;
    }).join("\n---\n");

    try {
      const fs = require("fs");
      const path = require("path");
      const outputDir = path.join(process.cwd(), "knowledge-output");
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      fs.writeFileSync(path.join(outputDir, "decisions.md"), output);
    } catch {
      console.log("Note: Knowledge base saved in memory only.");
    }
  }

  getEntries(): KnowledgeEntry[] {
    return this.entries;
  }
}
