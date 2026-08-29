import { GitCommit, PullRequest, Issue, DecisionRecord } from "./types";

export class KnowledgeAnalyzer {
  extractDecisions(
    commits: GitCommit[],
    prs: PullRequest[],
    issues: Issue[],
    filePath?: string
  ): DecisionRecord[] {
    const decisions: DecisionRecord[] = [];

    for (const commit of commits) {
      if (filePath && !commit.message.includes(filePath)) {
        continue;
      }

      const pr = prs.find((p) =>
        p.title.toLowerCase().includes(commit.message.toLowerCase().split(" ")[0])
      );

      const relatedIssue = issues.find((i) => {
        const body = i.body.toLowerCase();
        return commit.message.toLowerCase().includes(i.title.toLowerCase().split(" ")[0]) || body.includes(commit.sha);
      });

      const reason = this.generateReason(commit, pr, relatedIssue);
      const context = this.generateContext(commit, pr, relatedIssue);
      const confidence = this.calculateConfidence(commit, pr, relatedIssue);

      if (confidence > 0.2) {
        decisions.push({
          id: `decision-${commit.sha}`,
          commitId: commit.sha,
          filePath: filePath || "unknown",
          reason,
          context,
          confidence,
        });
      }
    }

    return decisions;
  }

  private generateReason(commit: GitCommit, pr: PullRequest | undefined, issue: Issue | undefined): string {
    const reasons: string[] = [];

    if (pr?.body) {
      const bodyLines = pr.body.split("\n").slice(0, 5);
      reasons.push(`PR discussion: "${bodyLines.join(" ")}"`);
    }

    if (issue?.body) {
      const issueLines = issue.body.split("\n").slice(0, 3);
      reasons.push(`Issue context: "${issueLines.join(" ")}"`);
    }

    if (commit.message && commit.message.length > 10) {
      reasons.push(`Commit note: "${commit.message}"`);
    }

    if (reasons.length === 0) {
      reasons.push("Developer decision based on context");
    }

    return reasons.join(" | ");
  }

  private generateContext(commit: GitCommit, pr: PullRequest | undefined, issue: Issue | undefined): string {
    const contextParts: string[] = [];

    if (pr?.title) {
      contextParts.push(`PR: ${pr.title}`);
    }
    if (pr?.creator) {
      contextParts.push(`By: @${pr.creator}`);
    }
    if (issue?.title) {
      contextParts.push(`Related issue: ${issue.title}`);
    }
    if (commit.author) {
      contextParts.push(`Author: ${commit.author}`);
    }

    return contextParts.join(" | ");
  }

  private calculateConfidence(commit: GitCommit, pr: PullRequest | undefined, issue: Issue | undefined): number {
    let score = 0.1;
    if (pr?.body) score += 0.3;
    if (issue?.body) score += 0.2;
    if (commit.message.length > 20) score += 0.2;
    if (pr?.creator) score += 0.1;
    if (issue?.creator) score += 0.1;
    return Math.min(score, 1.0);
  }
}
