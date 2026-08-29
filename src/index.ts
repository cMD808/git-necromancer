#!/usr/bin/env node
/**
 * git-necromancer - Resurrect the knowledge of departed developers
 * Understand WHY your code exists by analyzing the full context trail
 * from git history, PRs, issues, and discussions.
 */

import { GitHubClient } from "./github";
import { KnowledgeAnalyzer } from "./analyzer";
import { KnowledgeBase } from "./knowledge-base";
import { GitCommit, PullRequest, Issue, KnowledgeEntry } from "./types";

const repoUrl = process.env.GITHUB_REPO_URL || process.argv[2];
const focusPath = process.argv[3] || ""; // Optional: specific file/path to analyze

async function main() {
  console.log("╔══════════════════════════════════════════╗");
  console.log("║        👻 Git-Necromancer v1.0.0        ║");
  console.log("║  Resurrecting departed developer knowledge ║");
  console.log("╚══════════════════════════════════════════╝");
  console.log("");

  if (!repoUrl) {
    console.log("Usage: git-necromancer <repo-url> [file-path]");
    console.log("Example: git-necromancer https://github.com/owner/repo src/auth.ts");
    console.log("");
    console.log("Set GITHUB_REPO_URL env var instead.");
    process.exit(1);
  }

  const client = new GitHubClient(repoUrl);
  const analyzer = new KnowledgeAnalyzer(client);
  const knowledgeBase = new KnowledgeBase(repoUrl);

  try {
    console.log(`📂 Analyzing: ${repoUrl}`);
    if (focusPath) {
      console.log(`🎯 Focus: ${focusPath}`);
    }
    console.log("");

    console.log("🔮 Step 1: Gathering git history...");
    const commits = await client.getCommits(focusPath);
    console.log(`   Found ${commits.length} commits`);

    console.log("📝 Step 2: Fetching PR context...");
    const prs = await client.getPullRequests();
    console.log(`   Found ${prs.length} PRs`);

    console.log("🐛 Step 3: Fetching issue context...");
    const issues = await client.getIssues();
    console.log(`   Found ${issues.length} issues`);

    console.log("");
    console.log("🧠 Step 4: Analyzing decision patterns...");
    const decisions = await analyzer.extractDecisions(commits, prs, issues, focusPath);
    console.log(`   Extracted ${decisions.length} decisions`);

    console.log("");
    console.log("📖 Step 5: Building knowledge base...");
    const knowledge = await knowledgeBase.generate(decisions);
    console.log(`   Generated ${knowledge.length} knowledge entries`);

    console.log("");
    console.log("══════════════════════════════════════════");
    console.log("📊 ONBOARDING REPORT");
    console.log("══════════════════════════════════════════");
    console.log("");

    for (const entry of knowledge) {
      console.log(`┌─────────────────────────────────────────`);
      console.log(`📌 ${entry.concept}`);
      console.log(`   Difficulty: ${entry.difficulty}`);
      console.log(`   Why: ${entry.explanation}`);
      console.log(`   📎 Source: ${entry.sourceCommit}`);
      console.log(`└─────────────────────────────────────────`);
      console.log("");
    }

    await knowledgeBase.save(knowledge);
    console.log("✅ Knowledge base saved!");
    console.log("");
    console.log("💡 New dev tip: Share this with your team.");
    console.log("👻 The ghosts are happy to help.");
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

main();
