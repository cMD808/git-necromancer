import { execSync } from "child_process";
import { GitCommit } from "./types";

export class GitOps {
  private repoPath: string;

  constructor(repoPath: string) {
    this.repoPath = repoPath;
  }

  getCommits(filePath?: string): GitCommit[] {
    const pathArg = filePath ? ` -- ${filePath}` : "";
    const cmd = `cd "${this.repoPath}" && git log --all --oneline --format="%H|%an|%ae|%s|%ai" ${pathArg} -50`;
    const output = execSync(cmd, { encoding: "utf8" });

    return output
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        const [sha, author, email, message, date] = line.split("|");
        return {
          id: sha,
          author,
          email,
          message,
          createdAt: date,
          sha,
        };
      });
  }

  getCommitDiff(sha: string, filePath?: string): string {
    const pathArg = filePath ? ` -- ${filePath}` : "";
    const cmd = `cd "${this.repoPath}" && git show ${sha}${pathArg}`;
    try {
      return execSync(cmd, { encoding: "utf8" });
    } catch {
      return "";
    }
  }
}
