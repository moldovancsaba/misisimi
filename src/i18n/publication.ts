import registry from "../../comic-issues.json";

export const publishedIssues = registry
  .filter((issue) => issue.status === "published")
  .sort((a, b) => b.published.localeCompare(a.published) || b.number - a.number);

export type PublicationLanguage = "en" | "hu";

export function issueFile(number: number, language: PublicationLanguage) {
  return `/publication/issue-${number}-${language}.html`;
}
