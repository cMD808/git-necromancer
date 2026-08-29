# git-necromancer

> Summon the spirits of departed developers to explain their code

## Description

Analyze git history, PRs, and issues to reconstruct WHY code was written a certain way. Perfect for onboarding new developers and understanding architectural decisions.

## Usage

```markdown
# Analyze a file and explain the full context
Use git-necromancer to explain why src/auth.ts was implemented this way.

# Generate ADRs from commit history
Use git-necromancer to create Architecture Decision Records from this repo.

# Onboarding assistant
Use git-necromancer to onboard me to this codebase.
```

## Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| repo_url | string | yes | GitHub repository URL |
| file_path | string | no | Specific file to focus on |
| GITHUB_TOKEN | env | no | GitHub API token (for private repos) |

## Output

Knowledge base entries with:
- Concept
- Explanation
- Source commits/PRs/issues
- Confidence score
- Difficulty level

## Example

```bash
git-necromancer https://github.com/owner/repo src/auth.ts
```

## Notes

- Uses GitHub API for PRs, issues, and discussions
- Uses local git for commit history
- AI-powered context analysis
- Generates Markdown knowledge base