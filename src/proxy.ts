import { NextResponse, type NextRequest } from "next/server";
import { issueFile, publishedIssues, type PublicationLanguage } from "./i18n/publication";

function preferredLanguage(header: string | null): PublicationLanguage {
  const preferred = (header ?? "").split(",").map((entry) => {
    const [tag, ...params] = entry.trim().toLowerCase().split(";");
    const quality = params.find((param) => param.trim().startsWith("q="));
    return { language: tag.split("-")[0], weight: quality ? Number(quality.trim().slice(2)) : 1 };
  }).filter(({ language, weight }) => (language === "en" || language === "hu") && weight > 0 && weight <= 1)
    .sort((a, b) => b.weight - a.weight);
  return preferred[0]?.language === "hu" ? "hu" : "en";
}

export function proxy(request: NextRequest) {
  const language = preferredLanguage(request.headers.get("accept-language"));
  const latest = publishedIssues.find((issue) => issue.languages.includes(language));
  if (!latest) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = issueFile(latest.number, language);
  const response = NextResponse.rewrite(url);
  response.headers.append("Vary", "Accept-Language");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = { matcher: ["/"] };
