import type { APIRoute } from 'astro';

const robotsTxt = `# ==============================================================================
# ROBOTS.TXT FOR MAHESH RAVARIYA PORTFOLIO & ARCHIVE (mravariya.pw)
# Optimized for Web Search Engines & Verified GenAI Knowledge Crawlers
# ==============================================================================

# Default Crawlers
User-agent: *
Allow: /
Disallow: /api/

# Major Search Engines (Google, DuckDuckGo, Ecosia, Brave, Bing)
User-agent: Googlebot
User-agent: Googlebot-Image
User-agent: DuckDuckBot
User-agent: EcosiaBot
User-agent: Bravebot
User-agent: BraveBot
User-agent: Bingbot
Allow: /

# GenAI Search Engines & LLM Knowledge Crawlers
User-agent: GPTBot
User-agent: ChatGPT-User
User-agent: OAI-SearchBot
User-agent: ClaudeBot
User-agent: Claude-Web
User-agent: anthropic-ai
User-agent: PerplexityBot
User-agent: Applebot
User-agent: Applebot-Extended
User-agent: Google-Extended
User-agent: GoogleOther
User-agent: Meta-ExternalAgent
User-agent: MistralAI
User-agent: cohere-ai
Allow: /

# Sitemaps & Feeds
Sitemap: https://mravariya.pw/sitemap.xml
`;

export const GET: APIRoute = () => {
  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};

