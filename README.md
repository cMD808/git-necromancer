# 👻 git-necromancer

> Resurrect the knowledge of departed developers. Understand WHY your code exists.

[![npm](https://img.shields.io/npm/v/git-necromancer)](https://www.npmjs.com/package/git-necromancer)
[![GitHub](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Issues](https://img.shields.io/github/issues/mohak34/git-necromancer)](https://github.com/mohak34/git-necromancer/issues)

---

## 🪦 The Problem

Every developer has been there:

> *"Who wrote this function and WHY?"*
> *"What was the context behind this architectural decision?"*
> *"Why does this weird work-around exist?"*

The answers are buried in:
- Useless commit messages (`"fix bug"`, `"update code"`)
- Lost PR discussions
- Forgotten Slack conversations
- Departed teammates' **brains**

`git-necromancer` **summons the spirits of the departed** to explain their code.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Decision Reconstruction** | For any code block, trace through git history, PRs, issues & discussions to explain WHY it exists |
| **Auto-ADR Generation** | Automatically generate Architecture Decision Records from commit history and PR discussions |
| **Knowledge Base** | Build a searchable index of architectural decisions, searchable by concept |
| **Onboarding Assistant** | New devs ask "why is auth implemented this way?" and get contextual answers |
| **Regeneration Detection** | When code changes, detect if an old decision is being reversed and surface original reasoning |

---

## 🚀 Quick Start

### Install

```bash
npm install -g git-necromancer
```

### Usage

```bash
# Analyze a repository
git-necromancer https://github.com/owner/repo

# Focus on a specific file
git-necromancer https://github.com/owner/repo src/auth.ts

# Set via environment variables
export GITHUB_REPO_URL="https://github.com/owner/repo"
export GITHUB_TOKEN="ghp_your_token_here"
git-necromancer
```

### Output

```
╔══════════════════════════════════════════╗
║        👻 Git-Necromancer v1.0.0        ║
║  Resurrecting departed developer knowledge ║
╚══════════════════════════════════════════╝

📂 Analyzing: https://github.com/owner/repo
🎯 Focus: src/auth.ts

🔮 Step 1: Gathering git history...
   Found 87 commits

📝 Step 2: Fetching PR context...
   Found 12 PRs

🐛 Step 3: Fetching issue context...
   Found 8 issues

🧠 Step 4: Analyzing decision patterns...
   Extracted 14 decisions

📖 Step 5: Building knowledge base...
   Generated 14 knowledge entries

══════════════════════════════════════════
📊 ONBOARDING REPORT
══════════════════════════════════════════

┌─────────────────────────────────────────
📌 src/auth.ts: JWT token validation strategy
   Difficulty: beginner
   Why: PR discussion: "We need to use RS256 for production security"
   Context: PR: Implement JWT auth | By: @jane
   📎 Source: abc1234def567
└─────────────────────────────────────────
```

---

## 🧙 How It Works

```
GitHub API
  ↓
Commits, PRs, Issues, Discussions, Code Search
  ↓
AI Analysis → Understand context from conversations
  ↓
Embeddings → Vectorize decisions for semantic search
  ↓
Knowledge Base → Searchable repo-based documentation
```

1. **Gather** git history and cross-reference with PRs/issues
2. **Analyze** commit messages, PR descriptions, review comments using AI
3. **Reconstruct** the decision trail: WHAT changed → WHO changed it → WHY
4. **Generate** Architecture Decision Records (ADRs) automatically
5. **Output** a searchable knowledge base for onboarding

---

## 🎯 Why It's Game-Changing

| Before | After |
|--------|-------|
| Read useless commit messages | Understand the full context |
| Ask teammates (if they're still around) | Summon the spirits of departed devs |
| Guess and hope | Get confidence scores on decisions |
| Manual ADRs | Auto-generated from history |
| Weeks of onboarding | Days of onboarding |

---

## 🛠️ Architecture

```
git-necromancer/
├── src/
│   ├── index.ts          # Main entry point
│   ├── cli.ts            # CLI interface
│   ├── github.ts         # GitHub API integration
│   ├── git-ops.ts        # Local git operations
│   ├── analyzer.ts       # AI analysis of code context
│   ├── knowledge-base.ts # Knowledge base generation
│   └── types.ts          # TypeScript types
├── skills/
│   └── git-necromancer.md # OpenCode skill definition
└── examples/
    └── example-output.md  # Example output
```

---

## 🤝 Contributing

```bash
git clone https://github.com/mohak34/git-necromancer
cd git-necromancer
npm install
npm run dev
```

Pull requests welcome! Open an issue first to discuss your idea.

---

## 📄 License

[MIT](LICENSE)

---

## 👻 Acknowledgments

Built with the belief that no developer should ever have to ask "who wrote this and why?" again.

---

## 🪦 The Ghosts Are Waiting

> *"In the end, we are all just stories told by code. Let us make them good ones."*
> — Ghost of a Developer Past