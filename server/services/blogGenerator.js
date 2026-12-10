import { getGoogleGenAI, parseGeminiJson } from '../lib/gemini.js';
import { generateLandscapeBlogCoverImage } from './imageGenerator.js';

// Curated internal visual assets with Saturn & Enterprise AI theme
export const CURATED_BLOG_IMAGES = [
  {
    url: '/blog_saturn_bg.jpg',
    label: 'Saturn Ring Horizon (Atmospheric Space)',
    category: 'Engineering',
    industries: ['Enterprise SaaS', 'Cloud & DevOps']
  },
  {
    url: '/blueprint_sovereignty.jpg',
    label: 'Data Sovereignty & Private VPC Blueprint',
    category: 'Engineering',
    industries: ['FinTech', 'Legal & Compliance', 'Enterprise SaaS']
  },
  {
    url: '/engine_blueprint.jpg',
    label: 'Neural Engine Schematic Blueprint',
    category: 'Engineering',
    industries: ['Manufacturing & IoT', 'Autonomous Systems']
  },
  {
    url: '/operations_hero.jpg',
    label: 'Operations & Workflow Automation Array',
    category: 'Automation',
    industries: ['Logistics & Supply Chain', 'Cross-Industry']
  },
  {
    url: '/sales_ai_hero.jpg',
    label: 'Autonomous Sales AI & Revenue Engine',
    category: 'Strategy',
    industries: ['E-Commerce & Retail', 'Enterprise SaaS']
  },
  {
    url: '/customer_agents_hero.jpg',
    label: 'Agentic Customer Intelligence Matrix',
    category: 'Case Study',
    industries: ['Healthcare & Life Sciences', 'Financial Services']
  },
  {
    url: '/custom_engineering_hero.jpg',
    label: 'High-Performance Custom AI Engineering',
    category: 'Engineering',
    industries: ['DeepTech', 'Cross-Industry']
  },
  {
    url: '/saturn_case_titan.jpg',
    label: 'Titan Orbit (Strategic Monolith)',
    category: 'Strategy',
    industries: ['Enterprise SaaS', 'Financial Services']
  },
  {
    url: '/saturn_case_enceladus.jpg',
    label: 'Enceladus Cryo-Vents (Precision Intelligence)',
    category: 'Case Study',
    industries: ['Healthcare & Life Sciences', 'Logistics & Supply Chain']
  },
  {
    url: '/saturn_case_ring_array.jpg',
    label: 'Ring Particle Array (Massive Scale Analytics)',
    category: 'Engineering',
    industries: ['Big Data & FinTech', 'Manufacturing & IoT']
  },
  {
    url: '/saturn_analyzer_hero.jpg',
    label: 'Deep Enterprise Diagnostic & AI Readiness',
    category: 'Strategy',
    industries: ['Cross-Industry', 'Enterprise SaaS']
  },
  {
    url: '/saturn_automate_hero.jpg',
    label: 'Zero-Latency Workflow Orchestration',
    category: 'Automation',
    industries: ['Logistics & Supply Chain', 'Real Estate & PropTech']
  }
];

/**
 * Intelligently picks a relevant cover image based on category and industry.
 */
export function selectCuratedCoverImage(category = '', industry = '') {
  const normCat = category.toLowerCase();
  const normInd = industry.toLowerCase();

  // Try matching both industry and category
  const exactMatch = CURATED_BLOG_IMAGES.find(img =>
    img.industries.some(i => normInd.includes(i.toLowerCase()) || i.toLowerCase().includes(normInd)) &&
    (normCat.includes(img.category.toLowerCase()) || img.category.toLowerCase().includes(normCat))
  );
  if (exactMatch) return exactMatch.url;

  // Try matching industry
  const indMatch = CURATED_BLOG_IMAGES.find(img =>
    img.industries.some(i => normInd.includes(i.toLowerCase()) || i.toLowerCase().includes(normInd))
  );
  if (indMatch) return indMatch.url;

  // Try matching category
  const catMatch = CURATED_BLOG_IMAGES.find(img =>
    normCat.includes(img.category.toLowerCase()) || img.category.toLowerCase().includes(normCat)
  );
  if (catMatch) return catMatch.url;

  // Fallback to primary Saturn background
  return '/blog_saturn_bg.jpg';
}

/**
 * Validates that an article is completely generated and not severed mid-sentence.
 */
export function validateArticleCompleteness(parsed) {
  if (!parsed || typeof parsed !== 'object') {
    return { valid: false, reason: 'Parsed output is empty or not an object' };
  }
  if (parsed._isTruncated) {
    return { valid: false, reason: 'JSON stream was cut off before closing' };
  }
  const content = parsed.content;
  if (!content || typeof content !== 'string') {
    return { valid: false, reason: 'Article content is empty' };
  }
  const trimmed = content.trim();
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
  if (wordCount < 700) {
    return { valid: false, reason: `Article word count too low (${wordCount} words, minimum 700)` };
  }
  // Must end with legitimate sentence closure or closed markdown block
  const validTerminalRegex = /[\.\!\?\"\']\s*$|```\s*$|\*\*\s*$/;
  if (!validTerminalRegex.test(trimmed)) {
    return { valid: false, reason: `Article ends mid-sentence without terminal punctuation: "${trimmed.slice(-30)}"` };
  }
  return { valid: true, wordCount };
}

/**
 * Generates an authoritative, highly optimized enterprise blog post.
 * 
 * @param {Object} options
 * @param {string} [options.niche] Target niche or topic
 * @param {string} [options.industry] Target industry (e.g. FinTech, Healthcare, Logistics)
 * @param {string} [options.tone] Tone of voice
 * @param {string[]} [options.keywords] Seed SEO keywords
 * @param {string} [options.targetAudience] Target audience description
 * @param {Object} [options.cta] Call-to-action directive
 * @param {string} [options.preferredTitle] Specific title override if user supplied one
 */
export async function generateBlogPost(options = {}) {
  const ai = getGoogleGenAI();
  if (!ai) {
    throw new Error('Gemini client not initialized. Please verify GEMINI_API_KEY is configured.');
  }

  const {
    niche = 'Private LLM Deployment & Enterprise AI Infrastructure',
    industry = 'Enterprise SaaS & Operations',
    tone = 'authoritative-technical',
    keywords = ['Private LLMs', 'Data Sovereignty', 'Enterprise AI Architecture', 'AI Workflow Automation'],
    targetAudience = 'Enterprise CTOs, VPs of Engineering, and Innovation Leaders',
    cta = {
      type: 'call',
      title: 'Deploy Private AI with AIMLPartner in 14 Days',
      description: 'Book a confidential 15-minute architecture discovery session with our founding engineering team.',
      buttonText: 'Schedule Architecture Call',
      buttonUrl: '/#book-call'
    },
    preferredTitle = ''
  } = options;

  const toneGuidelines = {
    'authoritative-technical': 'Deep technical depth, system architecture blueprints, code examples, infrastructure topology, zero fluff.',
    'strategic-executive': 'High-level business ROI, total cost of ownership (TCO), risk mitigation, strategic 14-day execution advantage.',
    'practical-guide': 'Step-by-step implementation guide, code snippets, configuration files, tactical troubleshooting.',
    'thought-leadership': 'Visionary critique of traditional consulting and fragmented SaaS, championing private data sovereignty and autonomous agent pods.'
  };

  const selectedToneGuide = toneGuidelines[tone] || toneGuidelines['authoritative-technical'];

  const prompt = `You are the Principal AI Architect and Chief Technical Writer at AIMLPartner (aimlpartner.com).
AIMLPartner is a elite US-based enterprise AI engineering firm (located in Bedminster, NJ) that deploys private LLMs on clients' own VPCs, creates autonomous multi-agent systems, and eliminates manual corporate drag in 14-day sprint pods. We replace slow 6-month consulting engagements with high-velocity engineering.

Your mission is to write an authoritative, exhaustive, masterclass blog post engineered to rank #1 on Google for high-intent B2B search terms and convert enterprise decision-makers into clients.

---
STRATEGIC PARAMETERS:
- Target Niche: ${niche}
- Target Industry: ${industry}
- Target Audience: ${targetAudience}
- Tone of Voice: ${tone} (${selectedToneGuide})
- Focus Keywords: ${keywords.join(', ')}
${preferredTitle ? `- Preferred Focus Topic/Title: "${preferredTitle}"` : ''}
- Company Brand: AIMLPartner (Private VPC AI, 14-Day Delivery Pods, Zero SaaS Lock-in, Full Data Sovereignty)
---

CONTENT QUALITY REQUIREMENTS:
1. Length: Comprehensive and in-depth (minimum 1,400 words, rich with actionable detail).
2. Structure:
   - Compelling H1 Title (high click-through rate, SEO-rich, executive appeal).
   - Executive Overview: Hook the reader, address the hidden costs/frustrations of generic SaaS & unmanaged AI, and outline the thesis.
   - The Architectural Problem: Why existing solutions or manual workflows break down at scale in ${industry}.
   - The Blueprint / Framework: Detailed system architecture breakdown (with ASCII diagrams or structured component blueprints).
   - Concrete Technical / Implementation Walkthrough: Include realistic configuration snippets, Python/Node orchestration patterns, or data pipelines where relevant.
   - Measurable ROI & Benchmarks: Quantify time reclaimed, latency improvements, risk reduction, or dollar savings.
   - Strategic Takeaways (Callout Box format with markdown blockquotes).
   - Seamless Conclusion & Call to Action transitioning into AIMLPartner's capability to deliver this in a 14-day private sprint.
3. SEO Optimization:
   - Incorporate the focus keywords naturally across H2 headings, opening paragraphs, and conclusion.
   - Meta title (under 60 characters) and meta description (145-155 characters) optimized for Google CTR.
   - Clean, URL-safe kebab-case slug.

Return a strictly valid JSON object conforming to this EXACT schema:
{
  "title": "Clear, compelling, SEO-rich blog title",
  "slug": "url-safe-kebab-case-slug-without-slashes",
  "excerpt": "Punchy 2-3 sentence executive summary that grabs attention in search snippets (max 220 chars)",
  "category": "One of: Engineering | Strategy | Case Study | Automation",
  "industry": "${industry}",
  "readTime": "Estimated read time (e.g. '7 min read')",
  "content": "Full Markdown article text here. Use ## for main sections, ### for subsections, \`\`\` for code blocks, > for key takeaways, and bullet lists for readability.",
  "seo": {
    "metaTitle": "SEO Page Title (50-60 characters) | AIMLPartner",
    "metaDescription": "Concise meta description with primary keywords (140-160 characters)",
    "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5", "keyword6"]
  },
  "tags": ["Tag1", "Tag2", "Tag3", "Tag4"]
}

CRITICAL FORMATTING & SYNTAX RULES:
- Never include literal markdown asterisks (**) inside "title", "excerpt", "category", "tags", or "keywords".
- In "content", never put asterisks around heading titles (e.g. write "## System Architecture", NOT "## **System Architecture**").
- Never leave orphan or unclosed asterisks in list items.
- CODE BLOCKS: Always enclose all code snippets, script examples, Python classes, and JSON architectures inside standard markdown code blocks with language identifiers (e.g. \`\`\`python ... \`\`\` or \`\`\`json ... \`\`\`). NEVER write raw code without triple backtick fences.
- NEVER use Python comments (#) as markdown headings. Headings (##, ###) must ONLY be used for real article section titles (e.g. '## Strategic Implementation', NEVER '# Define Custom Tools').
- Return strictly valid JSON conforming to the schema.
- Escape all double-quotes inside markdown strings as \" and do NOT use raw unescaped newlines inside JSON string literals.
- Ensure all braces and brackets are properly closed.`;

  const startTime = Date.now();
  let parsed = null;
  let lastError = null;

  // Execute generation with up to 2 attempts to guarantee 100% complete output
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      console.log(`[BlogGenerator] Generation attempt ${attempt}/2 for "${niche}"...`);
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          maxOutputTokens: 16384,
          thinkingConfig: {
            thinkingBudget: 1024
          },
          responseSchema: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              slug: { type: 'STRING' },
              excerpt: { type: 'STRING' },
              category: { type: 'STRING' },
              industry: { type: 'STRING' },
              readTime: { type: 'STRING' },
              content: { type: 'STRING' },
              seo: {
                type: 'OBJECT',
                properties: {
                  metaTitle: { type: 'STRING' },
                  metaDescription: { type: 'STRING' },
                  keywords: { type: 'ARRAY', items: { type: 'STRING' } }
                },
                required: ['metaTitle', 'metaDescription', 'keywords']
              },
              tags: { type: 'ARRAY', items: { type: 'STRING' } }
            },
            required: ['title', 'slug', 'excerpt', 'category', 'industry', 'readTime', 'content', 'seo', 'tags']
          },
          temperature: 0.65
        }
      });

      const candidate = response.candidates?.[0];
      const finishReason = candidate?.finishReason;
      if (finishReason && finishReason !== 'STOP') {
        console.warn(`[BlogGenerator] Attempt ${attempt} finishReason was ${finishReason}`);
      }

      const tempParsed = parseGeminiJson(response.text);
      const validation = validateArticleCompleteness(tempParsed);

      if (!validation.valid) {
        throw new Error(`Completeness check failed: ${validation.reason}`);
      }

      console.log(`[BlogGenerator] Generation verified complete (${validation.wordCount} words, finishReason: ${finishReason || 'STOP'}).`);
      parsed = tempParsed;
      break;
    } catch (err) {
      console.warn(`[BlogGenerator] Attempt ${attempt} failed:`, err.message);
      lastError = err;
    }
  }

  if (!parsed) {
    throw new Error(`Blog generation failed after 2 attempts: ${lastError?.message || 'Incomplete output'}`);
  }

  // Helper to sanitize plain text fields: strip any stray markdown stars
  const cleanStr = (str) => typeof str === 'string' ? str.replace(/\*\*/g, '').replace(/\*/g, '').trim() : str;

  // Fallback sanity checks on generated fields
  const title = cleanStr(parsed.title || 'Architecting Enterprise AI Systems for Scalable Operations');
  const slug = (cleanStr(parsed.slug) || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')).toLowerCase();
  const category = cleanStr(parsed.category || 'Engineering');
  const industryClean = cleanStr(parsed.industry || industry);
  const excerpt = cleanStr(parsed.excerpt || `An in-depth architectural guide on ${niche} for modern ${industryClean} teams.`);
  const tags = Array.isArray(parsed.tags) && parsed.tags.length > 0 
    ? parsed.tags.map(cleanStr) 
    : [category, industryClean, 'AI'];
  const metaTitle = cleanStr(parsed.seo?.metaTitle || `${title} | AIMLPartner`);
  const metaDescription = cleanStr(parsed.seo?.metaDescription || excerpt);
  const seoKeywords = Array.isArray(parsed.seo?.keywords) 
    ? parsed.seo.keywords.map(cleanStr) 
    : keywords.map(cleanStr);

  // Generate a dedicated 16:9 widescreen landscape AI cover image (with fallback to curated landscape images)
  let assignedCoverImage;
  try {
    assignedCoverImage = await generateLandscapeBlogCoverImage({
      title,
      niche,
      industry: industryClean,
      slug,
      category,
      fallbackImage: selectCuratedCoverImage(category, industryClean)
    });
  } catch (imgErr) {
    console.warn('[BlogGenerator] Landscape image generator notice:', imgErr.message || imgErr);
    assignedCoverImage = selectCuratedCoverImage(category, industryClean);
  }

  const postPayload = {
    title,
    slug,
    excerpt,
    category,
    industry: industryClean,
    readTime: parsed.readTime || '6 min read',
    content: (parsed.content || 'Content generation encountered an issue.').replace(/\*\*/g, '').trim(),
    coverImage: assignedCoverImage,
    author: {
      name: 'AIMLPartner Research Lab',
      role: 'Enterprise AI & Distributed Systems',
      avatar: '/team_deepak.jpg'
    },
    tags,
    seo: {
      metaTitle,
      metaDescription,
      keywords: seoKeywords
    },
    cta: {
      type: cta.type,
      title: cta.title,
      description: cta.description,
      buttonText: cta.buttonText,
      buttonUrl: cta.buttonUrl
    },
    featured: false,
    views: Math.floor(Math.random() * 40) + 12,
    systemGenerated: true,
    generationMetadata: {
      model: 'gemini-2.5-flash',
      durationMs: Date.now() - startTime,
      niche,
      industry: industryClean,
      tone
    }
  };

  return postPayload;
}
