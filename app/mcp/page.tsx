import type { Metadata } from "next";
import { socialCard } from "../../lib/social-card";
import { McpDocs } from "@/components/mcp-docs";
import { NewsFrame, SITE } from "@/components/news-frame";
import { TOOLS } from "@/lib/mcp-tools";

export const metadata: Metadata = {
  title: "MCP API",
  description: "How to call the News Desk read-only MCP endpoint.",
  alternates: { canonical: "/mcp" },
  openGraph: { type: "website", url: `${SITE}/mcp`, title: "MCP API", description: "How to call the News Desk read-only MCP endpoint.", siteName: "News Desk", ...socialCard(SITE).openGraph },
  twitter: { ...socialCard(SITE).twitter, title: "MCP API", description: "How to call the News Desk read-only MCP endpoint." },
};

export default function McpPage() {
  return <NewsFrame><McpDocs name="News Desk" site={SITE} tools={TOOLS} /></NewsFrame>;
}
