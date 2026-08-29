import axios from "axios";
import { PullRequest, Issue } from "./types";

export class GitHubAPIClient {
  private token: string;
  private owner: string;
  private repo: string;
  private baseUrl: string = "https://api.github.com";

  constructor(repoUrl: string) {
    this.token = process.env.GITHUB_TOKEN || "";
    const url = new URL(repoUrl);
    const pathParts = url.pathname.split("/").filter(Boolean);
    this.owner = pathParts[0];
    this.repo = pathParts[1];
  }

  private async request<T>(endpoint: string): Promise<T> {
    const headers: Record<string, string> = {
      "Accept": "application/vnd.github.v3+json",
    };
    if (this.token) {
      headers["Authorization"] = `token ${this.token}`;
    }

    try {
      const response = await axios.get(`${this.baseUrl}${endpoint}`, { headers });
      return response.data;
    } catch (error) {
      console.warn(`⚠️  API request failed: ${endpoint}`);
      return null as T;
    }
  }

  async getPullRequests(): Promise<PullRequest[]> {
    const data = await this.request<any[]>(
      `/repos/${this.owner}/${this.repo}/pulls?state=all&per_page=100`
    );
    if (!data) return [];
    return data.map((pr: any) => ({
      id: String(pr.number),
      title: pr.title,
      body: pr.body || "",
      creator: pr.user?.login || "unknown",
      state: pr.state,
      createdAt: pr.created_at,
      updatedAt: pr.updated_at,
    }));
  }

  async getIssues(): Promise<Issue[]> {
    const data = await this.request<any[]>(
      `/repos/${this.owner}/${this.repo}/issues?state=all&per_page=100`
    );
    if (!data) return [];
    return data
      .filter((item: any) => !item.pull_request)
      .map((item: any) => ({
        id: String(item.number),
        title: item.title,
        body: item.body || "",
        creator: item.user?.login || "unknown",
        state: item.state,
        createdAt: item.created_at,
        updatedAt: item.updated_at,
      }));
  }

  async getCommitDetails(sha: string) {
    return this.request<any>(`/repos/${this.owner}/${this.repo}/commits/${sha}`);
  }

  async getPRComments(prNumber: number): Promise<any[]> {
    const data = await this.request<any[]>(
      `/repos/${this.owner}/${this.repo}/issues/${prNumber}/comments`
    );
    return data || [];
  }

  async getIssueComments(issueNumber: number): Promise<any[]> {
    const data = await this.request<any[]>(
      `/repos/${this.owner}/${this.repo}/issues/${issueNumber}/comments`
    );
    return data || [];
  }

  async getFileContent(path: string, ref?: string): Promise<string> {
    const data = await this.request<any>(
      `/repos/${this.owner}/${this.repo}/contents/${path}?ref=${ref || "main"}`
    );
    if (!data || !data.content) return "";
    return Buffer.from(data.content, "base64").toString("utf8");
  }

  getOwner(): string {
    return this.owner;
  }

  getRepo(): string {
    return this.repo;
  }
}
