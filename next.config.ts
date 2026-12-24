import type { NextConfig } from "next";
import { issueFile, publishedIssues, type PublicationLanguage } from "./src/i18n/publication";

const retiredLocales = ["af", "es", "fr", "he", "hi", "ka", "pl", "sw", "uz"];
const languages: PublicationLanguage[] = ["en", "hu"];
const editions = publishedIssues.flatMap((issue) =>
  languages.filter((language) => issue.languages.includes(language)).map((language) => ({
    ...issue.editions[language], file: issueFile(issue.number, language),
    indexable: issue.indexable !== false,
  })),
);

const noindex = (source: string) => ({
  source, headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
});

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...retiredLocales.map((source) => ({ source: "/" + source, destination: publishedIssues.find((issue) => issue.languages.includes("en"))?.editions.en.path ?? "/en", permanent: true })),
      { source: "/comic/archive.html", destination: "/issues", permanent: true },
      { source: "/comic/archive-hu.html", destination: "/issues/hu", permanent: true },
      { source: "/issues.html", destination: "/issues", permanent: true },
      { source: "/issues-hu.html", destination: "/issues/hu", permanent: true },
      { source: "/comic/index.html", destination: "/issue/1", permanent: true },
      { source: "/comic/hu.html", destination: "/issue/1/hu", permanent: true },
      { source: "/comic/doomed.html", destination: "/issue/2", permanent: true },
      { source: "/comic/doomed-hu.html", destination: "/issue/2/hu", permanent: true },
      { source: "/comic/issue-3/index.html", destination: "/issue/3", permanent: true },
      { source: "/comic/issue-3/hu.html", destination: "/issue/3/hu", permanent: true },
      { source: "/comic/issue-3/index-hu.html", destination: "/issue/3/hu", permanent: true },
      { source: "/pricing.html", destination: "/pricing", permanent: true },
      { source: "/pricing-doomed.html", destination: "/pricing/doomed", permanent: true },
      { source: "/pricing-doomed-hu.html", destination: "/pricing/doomed/hu", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        ...editions.flatMap((edition) => [edition.path, ...edition.aliases]
          .map((source) => ({ source, destination: edition.file }))),
        { source: "/preview", destination: issueFile(1, "en") },
        { source: "/preview/hu", destination: issueFile(1, "hu") },
        { source: "/preview/issue/3", destination: issueFile(3, "en") },
        { source: "/preview/issue/3/hu", destination: issueFile(3, "hu") },
        { source: "/issues", destination: "/publication/archive-en.html" },
        { source: "/issues/hu", destination: "/publication/archive-hu.html" },
        { source: "/pricing", has: [{ type: "query", key: "lang", value: "hu" }], destination: "/publication/pricing-hu.html" },
        { source: "/pricing", missing: [{ type: "query", key: "lang", value: "hu" }], destination: "/publication/pricing-en.html" },
        { source: "/pricing/hu", destination: "/publication/pricing-hu.html" },
        { source: "/pricing/doomed", destination: "/publication/pricing-doomed-en.html" },
        { source: "/pricing/doomed/hu", destination: "/publication/pricing-doomed-hu.html" },
        { source: "/privacy", destination: "/publication/privacy-en.html" },
        { source: "/privacy/hu", destination: "/publication/privacy-hu.html" },
        { source: "/sitemap.xml", destination: "/publication/sitemap.xml" },
        { source: "/brand/social-preview-doomed-hu.jpg", destination: "/api/doomed-social-hu" },
        { source: "/brand/social-preview-pricing-doomed-hu.jpg", destination: "/api/pricing-doomed-social-hu" },
        { source: "/brand/social-preview-pricing-doomed.jpg", destination: "/api/pricing-doomed-social" },
        { source: "/brand/social-preview-doomed.jpg", destination: "/api/doomed-social" },
        { source: "/brand/social-preview-pricing.jpg", destination: "/api/pricing-social" },
        { source: "/brand/social-preview-issues.jpg", destination: "/api/issues-social" },
        { source: "/brand/social-preview-issues-hu.jpg", destination: "/api/issues-social-hu" },
        { source: "/brand/social-preview-issue-3.jpg", destination: "/api/issue-3-social" },
        { source: "/brand/social-preview-issue-3-hu.jpg", destination: "/api/issue-3-social-hu" },
        { source: "/brand/social-preview-hu.jpg", destination: "/api/issue-1-social-hu" },
      ],
    };
  },
  async headers() {
    return [
      { source: "/publication/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      noindex("/preview/:path*"),
      noindex("/publication/:file(.*\\.html)"),
      noindex("/pricing/doomed"),
      noindex("/pricing/doomed/hu"),
      ...editions.filter((edition) => !edition.indexable)
        .flatMap((edition) => [edition.path, ...edition.aliases].map(noindex)),
    ];
  },
};

export default nextConfig;
