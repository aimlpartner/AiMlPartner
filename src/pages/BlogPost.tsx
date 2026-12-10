import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { collection, query, where, getDocs, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { SEO } from '../components/SEO';
import { STARTER_BLOGS, BlogPostData } from '../data/starterBlogs';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Share2, 
  Check, 
  Copy, 
  Quote, 
  ArrowUpRight, 
  BookOpen, 
  User, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Terminal,
  Layers,
  Linkedin,
  Twitter
} from 'lucide-react';

// Helper to validate whether heading text is meaningful (not just orphan numbers like "2." or symbols)
function isMeaningfulHeading(text: string) {
  if (!text) return false;
  const stripped = text.replace(/^[\d\.\:\)\s-]+/, '').trim();
  return stripped.length >= 2;
}

// Helper to generate a clean URL/DOM slug for headings
function generateHeadingId(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// Helper to deduplicate IDs if identical heading texts occur
function getUniqueId(baseId: string, seenSet: Set<string>) {
  let id = baseId;
  if (seenSet.has(id)) {
    let suffix = 2;
    while (seenSet.has(`${baseId}-${suffix}`)) {
      suffix++;
    }
    id = `${baseId}-${suffix}`;
  }
  seenSet.add(id);
  return id;
}

// Helper to strip markdown stars and symbols from plain text strings (headings, titles, excerpts, tags)
export function cleanPlainText(text?: string): string {
  if (!text || typeof text !== 'string') return '';
  return text.replace(/\*\*/g, '').replace(/\*/g, '').trim();
}

// Helper to parse and render inline markdown (bold **text**, inline `code`, and clean all raw stars)
export function renderInlineMarkdown(text: string): React.ReactNode {
  if (!text) return null;

  // Match bold (**text** or ***text***) or inline code (`code`)
  const tokenRegex = /(\*{2,3}[^*]+\*{2,3}|`[^`]+`)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    // Bold tokens: **text** or ***text***
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      const inner = part.replace(/^\*+/, '').replace(/\*+$/, '').trim();
      if (!inner) return null;
      return (
        <strong key={idx} className="text-white font-semibold">
          {inner}
        </strong>
      );
    }

    // Inline code tokens: `code`
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      const inner = part.slice(1, -1);
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-[#181C22] font-mono text-xs text-[#6EC1A5] border border-white/[0.08]"
        >
          {inner}
        </code>
      );
    }

    // Plain text: strip any stray or orphaned asterisks so literal asterisks never leak into the UI
    const cleaned = part.replace(/\*/g, '');
    return <React.Fragment key={idx}>{cleaned}</React.Fragment>;
  });
}

export interface MarkdownBlock {
  type: 'code' | 'heading' | 'hr' | 'blockquote' | 'bullet-list' | 'ordered-list' | 'paragraph';
  content?: string;
  lang?: string;
  level?: number;
  items?: string[];
  text?: string;
}

export function isCodeLine(line: string): boolean {
  const t = line.trim();
  if (!t) return false;
  return (
    t.startsWith('class ') ||
    t.startsWith('def ') ||
    t.startsWith('import ') ||
    t.startsWith('from ') ||
    t.startsWith('print(') ||
    t.startsWith('return ') ||
    t.startsWith('@') ||
    t.startsWith('self.') ||
    t.startsWith('name =') ||
    t.startsWith('description =') ||
    t.startsWith('tool =') ||
    (t.startsWith('#') && /\b(class|def|tool|import|simulate|API|check|logic|pattern|instantiate)\b/i.test(t)) ||
    (t.startsWith('# ---') && t.endsWith('---')) ||
    /^[a-zA-Z_]\w*\s*=\s*/.test(t)
  );
}

export function isRealHeading(line: string): boolean {
  const match = line.match(/^(#{1,3})\s+(.*)$/);
  if (!match) return false;
  const level = match[1].length;
  const text = match[2].trim().replace(/\*\*/g, '').replace(/\*/g, '');
  if (text.startsWith('---') || text.length > 100) return false;
  if (/\b(class|def|import|from|return|print|self|BaseTool|lambda)\b/.test(text)) return false;
  if (level === 1 && (/^[a-z]/.test(text) || /\b(tools|instantiate|step|define|simulate|run)\b/i.test(text))) {
    return false;
  }
  const stripped = text.replace(/^[\d\.\:\)\s-]+/, '').trim();
  return stripped.length >= 2;
}

export function normalizeMarkdownCodeBlocks(content: string): string {
  if (!content) return '';
  const fenceMatches = content.match(/```/g);
  const fenceCount = fenceMatches ? fenceMatches.length : 0;
  if (fenceCount % 2 !== 0) {
    content += '\n```';
  }
  return content;
}

export function parseMarkdownBlocks(markdown: string): MarkdownBlock[] {
  if (!markdown) return [];
  const lines = markdown.split(/\r?\n/);
  const blocks: MarkdownBlock[] = [];

  let i = 0;
  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    // Skip empty lines
    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced Code Block (```)
    if (trimmed.startsWith('```')) {
      const lang = trimmed.replace(/^```/, '').trim() || 'code';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && lines[i].trim().startsWith('```')) {
        i++;
      }
      blocks.push({ type: 'code', lang, content: codeLines.join('\n') });
      continue;
    }

    // Horizontal rule
    if (/^[-*_]{3,}$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Real Heading (# , ## , ### )
    if (isRealHeading(rawLine)) {
      const match = rawLine.match(/^(#{1,3})\s+(.*)$/);
      if (match) {
        blocks.push({
          type: 'heading',
          level: match[1].length,
          text: match[2].trim().replace(/\*\*/g, '').replace(/\*/g, '')
        });
        i++;
        continue;
      }
    }

    // Blockquote (>)
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s*/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', content: quoteLines.join(' ') });
      continue;
    }

    // Bullet List (- or *)
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const curLine = lines[i];
        const curTrim = curLine.trim();
        if (/^[-*]\s+/.test(curTrim)) {
          items.push(curTrim.replace(/^[-*]\s+/, ''));
          i++;
        } else if (
          items.length > 0 &&
          curTrim &&
          !/^[-*]\s+/.test(curTrim) &&
          !/^\d+\.\s+/.test(curTrim) &&
          !isRealHeading(curLine) &&
          !curTrim.startsWith('```') &&
          !curTrim.startsWith('>') &&
          !/^[-*_]{3,}$/.test(curTrim)
        ) {
          items[items.length - 1] += ' ' + curTrim;
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: 'bullet-list', items });
      continue;
    }

    // Ordered List (1. , 2. )
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const curLine = lines[i];
        const curTrim = curLine.trim();
        if (/^\d+\.\s+/.test(curTrim)) {
          items.push(curTrim.replace(/^\d+\.\s+/, ''));
          i++;
        } else if (
          items.length > 0 &&
          curTrim &&
          !/^\d+\.\s+/.test(curTrim) &&
          !/^[-*]\s+/.test(curTrim) &&
          !isRealHeading(curLine) &&
          !curTrim.startsWith('```') &&
          !curTrim.startsWith('>') &&
          !/^[-*_]{3,}$/.test(curTrim)
        ) {
          items[items.length - 1] += ' ' + curTrim;
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: 'ordered-list', items });
      continue;
    }

    // Standalone dangling numbers
    if (/^\d+[\.\:\)]*$/.test(trimmed)) {
      i++;
      continue;
    }

    // Unfenced Code detection (Python, JS, Shell, JSON)
    if (isCodeLine(trimmed)) {
      const codeLines: string[] = [];
      while (i < lines.length) {
        if (isRealHeading(lines[i])) break;
        if (lines[i].trim().startsWith('```')) break;
        if (!lines[i].trim()) {
          if (
            i + 1 < lines.length &&
            (isRealHeading(lines[i + 1]) || (!isCodeLine(lines[i + 1]) && lines[i + 1].trim().length > 60))
          ) {
            break;
          }
        }
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push({ type: 'code', lang: 'python', content: codeLines.join('\n').trim() });
      continue;
    }

    // Regular Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !isRealHeading(lines[i]) &&
      !lines[i].trim().startsWith('>') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^[-*_]{3,}$/.test(lines[i].trim()) &&
      !isCodeLine(lines[i].trim())
    ) {
      paraLines.push(lines[i]);
      i++;
    }

    if (paraLines.length > 0) {
      blocks.push({ type: 'paragraph', content: paraLines.join('\n') });
    } else {
      i++;
    }
  }

  return blocks;
}

// Helper to extract table of contents from markdown
function extractHeadings(markdownText: string, postTitle?: string) {
  if (!markdownText) return [];
  const blocks = parseMarkdownBlocks(markdownText);
  const headings: { id: string; text: string; level: number }[] = [];
  const seenIds = new Set<string>();

  blocks.forEach(b => {
    if (b.type !== 'heading' || !b.text) return;
    if (b.level === 1 && postTitle && b.text.toLowerCase() === postTitle.toLowerCase()) return;
    const rawId = generateHeadingId(b.text);
    if (!rawId) return;
    const id = getUniqueId(rawId, seenIds);
    headings.push({ id, text: b.text, level: b.level || 2 });
  });

  return headings;
}

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [post, setPost] = useState<BlogPostData | null>(null);
  const [loading, setLoading] = useState(true);
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeHeadingId, setActiveHeadingId] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPostData[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Scroll reading progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Memoized table of contents headings
  const headings = useMemo(() => {
    return extractHeadings(post?.content || '', post?.title);
  }, [post?.content, post?.title]);

  const tocNavRef = useRef<HTMLElement>(null);

  // Active heading tracking for table of contents (Viewport-relative accurate scroll spy)
  useEffect(() => {
    if (!headings || headings.length === 0) return;
    let isTicking = false;

    const updateActiveHeading = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // 1. If reached bottom of page, activate last heading
      if (scrollY + windowHeight >= docHeight - 60) {
        setActiveHeadingId(headings[headings.length - 1].id);
        return;
      }

      // 2. If above the article (still reading hero/title section)
      const firstEl = document.getElementById(headings[0].id);
      if (firstEl) {
        const firstRect = firstEl.getBoundingClientRect();
        if (firstRect.top > windowHeight * 0.45 && scrollY < 350) {
          setActiveHeadingId('');
          return;
        }
      }

      // 3. Find the heading currently active based on viewport reading line (150px)
      const READING_LINE = 150;
      let currentId = headings[0].id;

      for (let i = 0; i < headings.length; i++) {
        const h = headings[i];
        const el = document.getElementById(h.id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= READING_LINE) {
          currentId = h.id;
        } else {
          break;
        }
      }

      setActiveHeadingId(currentId);
    };

    const onScroll = () => {
      if (!isTicking) {
        window.requestAnimationFrame(() => {
          updateActiveHeading();
          isTicking = false;
        });
        isTicking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActiveHeading();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [headings]);

  // Auto-scroll ONLY the Table of Contents container - NEVER touch window/document scroll
  useEffect(() => {
    if (!activeHeadingId || !tocNavRef.current) return;
    const container = tocNavRef.current;
    const activeLink = container.querySelector<HTMLElement>(`[data-heading-id="${activeHeadingId}"]`);
    if (!activeLink) return;

    const allLinks = Array.from(container.querySelectorAll<HTMLElement>('[data-heading-id]'));
    const linkIndex = allLinks.indexOf(activeLink);

    // Keep container scrolled cleanly to top for the first 2 items
    if (linkIndex <= 1) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const relativeTop = linkRect.top - containerRect.top + container.scrollTop;
    const containerHeight = container.clientHeight;
    const linkHeight = activeLink.offsetHeight;

    const linkTopInView = linkRect.top - containerRect.top;
    const linkBottomInView = linkTopInView + linkHeight;

    // Only auto-scroll if active link is near or outside visible container bounds
    if (linkTopInView < 24 || linkBottomInView > containerHeight - 24) {
      const targetScrollTop = relativeTop - (containerHeight / 2) + (linkHeight / 2);
      container.scrollTo({
        top: Math.max(0, targetScrollTop),
        behavior: 'smooth'
      });
    }
  }, [activeHeadingId]);

  // Fetch Post by Slug
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    async function fetchPost() {
      try {
        // First check Firestore
        const postsRef = collection(db, 'blog_posts');
        const q = query(postsRef, where('slug', '==', slug));
        const snapshot = await getDocs(q);

        if (!snapshot.empty && isMounted) {
          const docData = snapshot.docs[0].data();
          const docId = snapshot.docs[0].id;
          let content = normalizeMarkdownCodeBlocks(docData.content || '').replace(/\*\*/g, '');
          const cleanedTitle = cleanPlainText(docData.title);
          const cleanedExcerpt = cleanPlainText(docData.excerpt);

          // Prefer richer/updated content from server cache if Firestore had a truncated draft
          try {
            const sRes = await fetch('/api/blog/posts');
            if (sRes.ok) {
              const sPosts: any[] = await sRes.json();
              const sMatch = Array.isArray(sPosts) ? sPosts.find(p => p.slug === slug) : null;
              if (sMatch && sMatch.content) {
                const sCleanedContent = normalizeMarkdownCodeBlocks(sMatch.content).replace(/\*\*/g, '');
                if (sCleanedContent.length >= content.length) {
                  content = sCleanedContent;
                }
              }
            }
          } catch (_) {}

          // Also check bundled starter blogs if starter has complete/richer version
          const stMatch = STARTER_BLOGS.find(sb => sb.slug === slug);
          if (stMatch && stMatch.content) {
            const stClean = normalizeMarkdownCodeBlocks(stMatch.content).replace(/\*\*/g, '');
            if (stClean.length > content.length) {
              content = stClean;
            }
          }

          // If Firestore doc had any asterisks or needs code normalization or content update, persist cleaned text back to Firestore
          if (content !== docData.content || docData.title?.includes('**') || docData.excerpt?.includes('**')) {
            updateDoc(doc(db, 'blog_posts', docId), {
              content,
              title: cleanedTitle,
              excerpt: cleanedExcerpt
            }).catch(() => {});
          }

          const loadedPost: BlogPostData = {
            id: docId,
            title: cleanedTitle,
            slug: docData.slug,
            excerpt: cleanedExcerpt,
            content: content,
            coverImage: docData.coverImage || '/blog_saturn_bg.jpg',
            category: cleanPlainText(docData.category) || 'Engineering',
            industry: cleanPlainText(docData.industry) || 'Enterprise SaaS',
            readTime: docData.readTime || '5 min read',
            author: docData.author || {
              name: 'AIMLPartner Research Lab',
              role: 'Enterprise AI & Distributed Systems',
              avatar: '/team_deepak.jpg'
            },
            tags: (docData.tags || []).map((t: string) => cleanPlainText(t)),
            status: docData.status || 'published',
            publishedAt: docData.publishedAt?.toDate ? docData.publishedAt.toDate().toISOString() : docData.publishedAt || new Date().toISOString(),
            seo: {
              metaTitle: cleanPlainText(docData.seo?.metaTitle || docData.title),
              metaDescription: cleanPlainText(docData.seo?.metaDescription || docData.excerpt),
              keywords: (docData.seo?.keywords || docData.tags || []).map((k: string) => cleanPlainText(k))
            },
            cta: docData.cta,
            views: (docData.views || 0) + 1
          };

          setPost(loadedPost);

          // Increment view count asynchronously
          updateDoc(doc(db, 'blog_posts', docId), {
            views: increment(1)
          }).catch(() => {});

          // Fetch other posts for related section and auto-clean any with stars in Firestore
          const allSnap = await getDocs(collection(db, 'blog_posts'));
          allSnap.docs.forEach(d => {
            const dData = d.data();
            const rawContent = dData.content || '';
            if (rawContent.includes('**') || dData.title?.includes('**') || dData.excerpt?.includes('**') || dData.category?.includes('**')) {
              updateDoc(doc(db, 'blog_posts', d.id), {
                title: cleanPlainText(dData.title),
                excerpt: cleanPlainText(dData.excerpt),
                content: rawContent.replace(/\*\*/g, ''),
                category: cleanPlainText(dData.category) || 'Engineering',
                industry: cleanPlainText(dData.industry) || 'Enterprise SaaS',
                tags: Array.isArray(dData.tags) ? dData.tags.map((t: string) => cleanPlainText(t)) : []
              }).catch(() => {});
            }
          });

          let others = allSnap.docs
            .filter(d => d.id !== docId && d.data().status !== 'draft')
            .slice(0, 3)
            .map(d => {
              const dData = d.data();
              return {
                id: d.id,
                ...dData,
                title: cleanPlainText(dData.title),
                excerpt: cleanPlainText(dData.excerpt),
                content: (dData.content || '').replace(/\*\*/g, '')
              } as any;
            });

          if (others.length === 0) {
            try {
              const res = await fetch('/api/blog/posts');
              if (res.ok) {
                const sPosts: any[] = await res.json();
                others = Array.isArray(sPosts)
                  ? sPosts.filter((p: any) => p.slug !== slug && p.status !== 'draft').slice(0, 3).map((p: any) => ({
                      ...p,
                      title: cleanPlainText(p.title),
                      excerpt: cleanPlainText(p.excerpt),
                      content: (p.content || '').replace(/\*\*/g, '')
                    }))
                  : [];
              }
            } catch (_) {}
          }

          if (others.length < 3) {
            const existingSlugs = new Set([slug, ...others.map(o => o.slug)]);
            const extra = STARTER_BLOGS.filter(sb => !existingSlugs.has(sb.slug)).slice(0, 3 - others.length);
            others = [...others, ...extra];
          }

          setRelatedPosts(others);
          setLoading(false);
          return;
        }
      } catch (err) {
        console.warn('Firestore fetch notice, trying server cache fallback:', err);
      }

      // Check server API fallback
      try {
        const res = await fetch('/api/blog/posts');
        if (res.ok) {
          const sPosts: any[] = await res.json();
          const serverMatch = Array.isArray(sPosts) ? sPosts.find(p => p.slug === slug) : null;
          if (serverMatch && isMounted) {
            serverMatch.title = cleanPlainText(serverMatch.title);
            serverMatch.excerpt = cleanPlainText(serverMatch.excerpt);
            serverMatch.content = (serverMatch.content || '').replace(/\*\*/g, '');
            setPost(serverMatch);
            let others = Array.isArray(sPosts)
              ? sPosts.filter((p: any) => p.slug !== slug && p.status !== 'draft').slice(0, 3).map((p: any) => ({
                  ...p,
                  title: cleanPlainText(p.title),
                  excerpt: cleanPlainText(p.excerpt),
                  content: (p.content || '').replace(/\*\*/g, '')
                }))
              : [];

            if (others.length < 3) {
              const existingSlugs = new Set([slug, ...others.map(o => o.slug)]);
              const extra = STARTER_BLOGS.filter(sb => !existingSlugs.has(sb.slug)).slice(0, 3 - others.length);
              others = [...others, ...extra];
            }

            setRelatedPosts(others);
            setLoading(false);
            return;
          }
        }
      } catch (_) {}

      // Fallback to foundational starter blogs
      const starterMatch = STARTER_BLOGS.find(sb => 
        sb.slug === slug || 
        (slug === 'private-llms-zero-data-leakage-financial-services-vpc' && sb.slug === 'private-llms-financial-services-zero-data-leakage-vpc') ||
        (slug === 'autonomous-multi-agent-ai-financial-services-private-llms' && sb.slug === 'private-llms-financial-services-zero-data-leakage-vpc')
      );

      if (starterMatch && isMounted) {
        setPost({
          ...starterMatch,
          title: cleanPlainText(starterMatch.title),
          excerpt: cleanPlainText(starterMatch.excerpt),
          content: normalizeMarkdownCodeBlocks(starterMatch.content).replace(/\*\*/g, '')
        });
        const others = STARTER_BLOGS.filter(sb => sb.id !== starterMatch.id).slice(0, 3);
        setRelatedPosts(others);
        setLoading(false);
        return;
      }

      if (isMounted) {
        setPost(null);
        setLoading(false);
      }
    }

    fetchPost();
    return () => {
      isMounted = false;
    };
  }, [slug]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeIndex(idx);
    setTimeout(() => setCopiedCodeIndex(null), 2500);
  };



  // Format date helper
  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const getAuthorInitials = (name?: string) => {
    const clean = (name || 'AIML Partner').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  };

  const hasCustomAvatar = (avatar?: string) =>
    Boolean(avatar && !avatar.includes('/team_'));

  const hasRealCover = (cover?: string) =>
    Boolean(cover && !cover.includes('blog_saturn_bg'));

  // Custom Markdown Rendering with clean Deep Charcoal + Sage typography
  const renderMarkdownContent = (markdownText: string) => {
    if (!markdownText) return null;

    const blocks = parseMarkdownBlocks(markdownText);
    let codeBlockCounter = 0;
    let headingCounter = 0;
    const seenIds = new Set<string>();

    return blocks.map((block, idx) => {
      // Horizontal rule
      if (block.type === 'hr') {
        return <hr key={idx} className="border-white/[0.08] my-10" />;
      }

      // Code blocks
      if (block.type === 'code') {
        const thisCodeIdx = codeBlockCounter++;
        const codeLang = block.lang || 'code';
        const codeBody = block.content || '';

        return (
          <div key={idx} className="my-8 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#13161B] relative group">
            <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.03] border-b border-white/[0.06] text-xs font-mono text-[#9BA3A0]">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-[#6EC1A5]" />
                <span className="uppercase text-[11px] font-medium tracking-wider">{codeLang}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopyCode(codeBody, thisCodeIdx)}
                className="flex items-center gap-1.5 text-[#9BA3A0] hover:text-[#F2F4F3] px-2.5 py-1 rounded bg-white/[0.05] hover:bg-white/[0.1] transition-colors cursor-pointer text-[11px]"
              >
                {copiedCodeIndex === thisCodeIdx ? (
                  <>
                    <Check size={12} className="text-[#6EC1A5]" />
                    <span className="text-[#6EC1A5] font-medium">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-5 font-mono text-xs sm:text-sm text-[#D7DDD9] overflow-x-auto leading-relaxed selection:bg-[#6EC1A5]/25">
              <code>{codeBody}</code>
            </pre>
          </div>
        );
      }

      // Blockquotes
      if (block.type === 'blockquote') {
        return (
          <div key={idx} className="my-8 p-6 rounded-r-2xl bg-[#13161B] border-l-2 border-[#6EC1A5]">
            <div className="flex items-start gap-3">
              <Quote size={18} className="text-[#6EC1A5] shrink-0 mt-1" />
              <div className="font-sans text-base sm:text-lg text-[#F2F4F3] leading-relaxed font-normal">
                {renderInlineMarkdown(block.content || '')}
              </div>
            </div>
          </div>
        );
      }

      // Headings
      if (block.type === 'heading' && block.text) {
        if (block.level === 1 && post && block.text.toLowerCase() === post.title.toLowerCase()) {
          return null;
        }
        const headingId = getUniqueId(generateHeadingId(block.text), seenIds);
        const isFirst = headingCounter++ === 0;

        if (block.level === 1 || block.level === 2) {
          return (
            <div key={idx} id={headingId} className={`scroll-mt-28 ${isFirst ? 'pt-1' : 'pt-8'} mb-4`}>
              <h2 className="text-2xl sm:text-3xl font-medium text-[#F2F4F3] tracking-[-0.02em] leading-tight flex items-baseline gap-3 group">
                <span>{block.text}</span>
                <a href={`#${headingId}`} className="text-[#6C7572] hover:text-[#6EC1A5] opacity-0 group-hover:opacity-100 transition-opacity text-sm font-mono font-normal">
                  #
                </a>
              </h2>
              <div className="h-px w-full bg-white/[0.06] mt-3 mb-4" />
            </div>
          );
        }

        return (
          <div key={idx} id={headingId} className="scroll-mt-28 pt-4 mb-3">
            <h3 className="text-xl sm:text-2xl font-medium text-[#F2F4F3] tracking-[-0.015em]">
              {block.text}
            </h3>
          </div>
        );
      }

      // Bullet List
      if (block.type === 'bullet-list' && block.items) {
        return (
          <ul key={idx} className="my-5 space-y-2.5 pl-1">
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-start gap-3 text-sm sm:text-base text-[#D7DDD9] leading-[1.65]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6EC1A5] mt-2.5 shrink-0" />
                <div className="flex-1">
                  {renderInlineMarkdown(item)}
                </div>
              </li>
            ))}
          </ul>
        );
      }

      // Ordered List
      if (block.type === 'ordered-list' && block.items) {
        return (
          <ol key={idx} className="my-5 space-y-3 pl-1">
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-start gap-3 text-sm sm:text-base text-[#D7DDD9] leading-[1.65]">
                <span className="text-xs font-medium text-[#6EC1A5] bg-[#6EC1A5]/15 border border-[#6EC1A5]/25 rounded-md w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">
                  {itemIdx + 1}
                </span>
                <div className="flex-1">
                  {renderInlineMarkdown(item)}
                </div>
              </li>
            ))}
          </ol>
        );
      }

      // Paragraph
      return (
        <p key={idx} className="text-sm sm:text-base text-[#D7DDD9] leading-[1.7] my-4 font-normal">
          {renderInlineMarkdown(block.content || '')}
        </p>
      );
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] flex flex-col items-center justify-center font-sans">
        <div className="w-10 h-10 border-2 border-[#6EC1A5] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[#6C7572] text-xs uppercase tracking-[0.12em]">Loading article...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] flex items-center justify-center font-sans px-6">
        <div className="text-center max-w-md">
          <div className="w-14 h-14 bg-[#13161B] border border-white/[0.08] rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#6EC1A5]">
            <BookOpen size={24} />
          </div>
          <h1 className="text-3xl font-medium text-[#F2F4F3] mb-3">Article not found.</h1>
          <p className="text-[#9BA3A0] text-sm mb-8 leading-relaxed">
            The article you are looking for may have been moved or does not exist.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-[#6EC1A5] hover:bg-[#82D0B6] text-[#0B0E0D] font-medium text-sm px-6 py-3 rounded-full transition-colors"
          >
            <ArrowLeft size={16} />
            Back to blog
          </Link>
        </div>
      </div>
    );
  }


  const shareUrl = typeof window !== 'undefined' ? window.location.href : `https://aimlpartner.com/blog/${post.slug}`;

  // Structured JSON-LD for Google Article
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.coverImage.startsWith('http') ? post.coverImage : `https://aimlpartner.com${post.coverImage}`,
    "datePublished": post.publishedAt,
    "author": {
      "@type": "Person",
      "name": post.author?.name || "AIML Partner"
    },
    "publisher": {
      "@type": "Organization",
      "name": "AIML Partner",
      "logo": {
        "@type": "ImageObject",
        "url": "https://aimlpartner.com/aimlpartner_logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": shareUrl
    }
  };

  return (
    <div className="bg-[#0D0F12] text-[#F2F4F3] min-h-screen font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D] relative overflow-x-clip">
      <SEO
        title={cleanPlainText(post.seo?.metaTitle || post.title)}
        description={cleanPlainText(post.seo?.metaDescription || post.excerpt)}
        url={shareUrl}
        schema={articleSchema}
      />

      {/* Sticky Reading Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[2px] bg-[#6EC1A5] z-50 transition-all duration-75"
        style={{ width: `${readingProgress}%` }}
      />

      {/* Article Hero Header */}
      <header className="relative w-full overflow-hidden pt-32 sm:pt-36 pb-14 border-b border-white/[0.06] bg-[#0D0F12]">
        {hasRealCover(post.coverImage) ? (
          <div className="absolute inset-0 z-0">
            <img 
              src={post.coverImage} 
              alt={post.title}
              className="w-full h-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F12] via-[#0D0F12]/70 to-[#0D0F12]/60" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F12]/90 via-[#0D0F12]/40 to-transparent" />
          </div>
        ) : (
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full blur-[160px] pointer-events-none"
            style={{ background: 'rgba(45, 95, 73, 0.14)' }}
          />
        )}

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 w-full">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs text-[#9BA3A0] bg-[#13161B]/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/[0.08] w-fit mb-8">
            <Link to="/" className="hover:text-[#F2F4F3] transition-colors">Home</Link>
            <ChevronRight size={12} className="text-[#6C7572]" />
            <Link to="/blog" className="hover:text-[#F2F4F3] transition-colors">Blog</Link>
            <ChevronRight size={12} className="text-[#6C7572]" />
            <span className="text-[#6EC1A5] font-medium truncate max-w-xs">{post.category}</span>
          </div>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="text-xs font-medium text-[#6EC1A5] bg-[#6EC1A5]/15 px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-xs text-[#9BA3A0] bg-[#13161B] px-3 py-1 rounded-full border border-white/[0.07]">
                {post.industry}
              </span>
              <span className="text-xs text-[#9BA3A0] flex items-center gap-1.5 bg-[#13161B] px-3 py-1 rounded-full border border-white/[0.07]">
                <Clock size={12} className="text-[#6EC1A5]" />
                {post.readTime}
              </span>
              <span className="text-xs text-[#9BA3A0] flex items-center gap-1.5 bg-[#13161B] px-3 py-1 rounded-full border border-white/[0.07]">
                <Calendar size={12} className="text-[#6EC1A5]" />
                {formatDate(post.publishedAt)}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.03em] text-[#F2F4F3] leading-[1.08] mb-6">
              {cleanPlainText(post.title)}
            </h1>

            <p className="text-base sm:text-lg lg:text-[1.15rem] text-[#9BA3A0] leading-[1.6] max-w-3xl mb-8">
              {cleanPlainText(post.excerpt)}
            </p>
          </div>

          {/* Author & Share Row */}
          <div className="border-t border-white/[0.08] pt-6 mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 bg-[#13161B]/90 backdrop-blur-sm px-4 py-2.5 rounded-2xl border border-white/[0.07]">
              {hasCustomAvatar(post.author?.avatar) ? (
                <img 
                  src={post.author!.avatar} 
                  alt={post.author!.name} 
                  className="w-10 h-10 rounded-full object-cover border border-[#6EC1A5]/30" 
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#6EC1A5]/15 border border-[#6EC1A5]/30 flex items-center justify-center text-xs font-medium text-[#6EC1A5]">
                  {getAuthorInitials(post.author?.name)}
                </div>
              )}
              <div>
                <div className="font-medium text-[#F2F4F3] text-sm">
                  {post.author?.name || 'AIML Partner'}
                </div>
                <div className="text-xs text-[#6C7572]">{post.author?.role || 'AIML Partner Team'}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-[#13161B]/90 backdrop-blur-sm px-3 py-2 rounded-2xl border border-white/[0.07]">
              <span className="text-xs text-[#6C7572] mr-1 hidden sm:inline">Share:</span>
              <button
                type="button"
                onClick={handleCopyLink}
                title="Copy link"
                className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.07] flex items-center justify-center text-[#9BA3A0] hover:text-[#F2F4F3] transition-colors cursor-pointer"
              >
                {copiedLink ? <Check size={14} className="text-[#6EC1A5]" /> : <Copy size={14} />}
              </button>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on LinkedIn"
                className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.07] flex items-center justify-center text-[#9BA3A0] hover:text-[#F2F4F3] transition-colors"
              >
                <Linkedin size={14} />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on X"
                className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.07] flex items-center justify-center text-[#9BA3A0] hover:text-[#F2F4F3] transition-colors"
              >
                <Twitter size={14} />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
          
          {/* Article Body (8 columns) */}
          <article className="lg:col-span-8 min-w-0">
            {renderMarkdownContent(post.content)}

            {/* Topics */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
                <span className="text-xs text-[#6C7572] mr-2">Topics:</span>
                {post.tags.map((tag, tIdx) => (
                  <span 
                    key={tIdx} 
                    className="text-xs text-[#9BA3A0] bg-[#13161B] border border-white/[0.07] px-3 py-1 rounded-full"
                  >
                    {cleanPlainText(tag)}
                  </span>
                ))}
              </div>
            )}

            {/* Author Card */}
            <div className="mt-12 p-7 sm:p-8 rounded-2xl border border-white/[0.07] bg-[#13161B]">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                {hasCustomAvatar(post.author?.avatar) ? (
                  <img 
                    src={post.author!.avatar} 
                    alt={post.author!.name} 
                    className="w-16 h-16 rounded-full object-cover border border-[#6EC1A5]/30 shrink-0" 
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-[#6EC1A5]/15 border border-[#6EC1A5]/30 flex items-center justify-center text-lg font-medium text-[#6EC1A5] shrink-0">
                    {getAuthorInitials(post.author?.name)}
                  </div>
                )}
                <div>
                  <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] mb-1">Written by</div>
                  <h4 className="text-xl font-medium text-[#F2F4F3] mb-1.5">{post.author?.name || 'AIML Partner'}</h4>
                  <p className="text-sm text-[#9BA3A0] leading-relaxed mb-4">
                    Part of the AIML Partner team in Bedminster, NJ—building practical websites, AI automations, dental systems, launch videos, and social content.
                  </p>
                  <Link 
                    to="/#intake" 
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6EC1A5] hover:text-[#82D0B6] transition-colors"
                  >
                    <span>Book a free 30-minute call</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* Sticky Sidebar (4 columns) */}
          <aside className="lg:col-span-4 relative">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] flex flex-col">
              <div className="bg-[#13161B] border border-white/[0.07] p-6 rounded-2xl flex flex-col max-h-[calc(100vh-7rem)]">
                {headings.length > 0 && (
                  <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] mb-3 shrink-0">
                    <div className="flex items-center gap-2">
                      <Layers size={14} />
                      <span>On this page</span>
                    </div>
                    <span className="text-[11px] text-[#6C7572] font-normal lowercase">
                      {headings.length} sections
                    </span>
                  </div>
                )}

                {headings.length > 0 && (
                  <nav 
                    ref={tocNavRef}
                    className="space-y-1 overflow-y-auto pr-1.5 mb-5 max-h-[320px] xl:max-h-[400px] shrink scroll-smooth"
                  >
                    {headings.map((h, hIdx) => {
                      const isActive = activeHeadingId === h.id;
                      return (
                        <a
                          key={hIdx}
                          href={`#${h.id}`}
                          data-heading-id={h.id}
                          onClick={(e) => {
                            e.preventDefault();
                            const el = document.getElementById(h.id);
                            if (el) {
                              el.scrollIntoView({ behavior: 'smooth' });
                              setActiveHeadingId(h.id);
                            }
                          }}
                          className={`block text-xs transition-colors leading-relaxed py-1.5 px-2.5 rounded-lg ${
                            h.level === 3 ? 'ml-3 pl-2.5 text-[11px]' : 'font-medium'
                          } ${
                            isActive 
                              ? 'text-[#6EC1A5] bg-[#6EC1A5]/10 border-l-2 border-[#6EC1A5]' 
                              : h.level === 3 
                                ? 'text-[#6C7572] hover:text-[#D7DDD9]' 
                                : 'text-[#9BA3A0] hover:text-[#F2F4F3] hover:bg-white/[0.04]'
                          }`}
                        >
                          <span className="line-clamp-2">{h.text}</span>
                        </a>
                      );
                    })}
                  </nav>
                )}

                <div className={`shrink-0 ${headings.length > 0 ? 'pt-5 border-t border-white/[0.06]' : ''}`}>
                  <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] mb-1.5">
                    Work with us
                  </div>
                  <h4 className="text-base font-medium text-[#F2F4F3] mb-1.5 leading-snug">
                    Want help building this?
                  </h4>
                  <p className="text-xs sm:text-sm text-[#9BA3A0] leading-relaxed mb-4">
                    Book a free 30-minute call and get a plain-English plan with a fixed price.
                  </p>
                  <div className="flex flex-col gap-2">
                    <Link
                      to="/#intake"
                      className="w-full text-center bg-[#6EC1A5] hover:bg-[#82D0B6] text-[#0B0E0D] font-medium text-xs sm:text-sm py-2.5 px-4 rounded-full transition-colors cursor-pointer"
                    >
                      Book a free call
                    </Link>
                    <Link
                      to="/services"
                      className="w-full text-center bg-[#181C22] hover:bg-[#1E232B] text-[#F2F4F3] font-medium text-xs sm:text-sm py-2.5 px-4 rounded-full border border-white/[0.08] transition-colors cursor-pointer"
                    >
                      See our 5 services
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom Conversion Banner */}
        <section className="mt-20 p-8 sm:p-12 rounded-2xl border border-white/[0.07] bg-[#13161B]">
          <div className="max-w-3xl">
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] block mb-3">
              Next step
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[#F2F4F3] tracking-[-0.025em] leading-[1.12] mb-4">
              Ready to build something simple and useful?
            </h2>
            <p className="text-[#9BA3A0] text-sm sm:text-base leading-[1.6] mb-7">
              Tell us what takes too much time or what you want to launch—we&apos;ll give you a clear plan and a fixed price.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/#intake"
                className="inline-flex items-center gap-2 bg-[#6EC1A5] hover:bg-[#82D0B6] text-[#0B0E0D] font-medium text-sm px-6 py-3 rounded-full transition-colors"
              >
                <span>Book a free call</span>
                <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 bg-[#181C22] hover:bg-[#1E232B] text-[#F2F4F3] font-medium text-sm px-6 py-3 rounded-full border border-white/[0.08] transition-colors"
              >
                <ArrowLeft size={16} />
                <span>All articles</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl sm:text-3xl font-medium text-[#F2F4F3] tracking-tight">
                  More articles
                </h3>
                <p className="text-sm text-[#6C7572] mt-1">Further reading from the AIML Partner team</p>
              </div>
              <Link to="/blog" className="text-sm font-medium text-[#6EC1A5] hover:text-[#82D0B6] flex items-center gap-1 transition-colors">
                <span>View all</span>
                <ChevronRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((rel, idx) => (
                <Link
                  key={idx}
                  to={`/blog/${rel.slug}`}
                  className="group p-6 border border-white/[0.06] bg-[#13161B] hover:bg-[#181C22] rounded-2xl hover:border-[#6EC1A5]/30 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 rounded-xl overflow-hidden mb-5 border border-white/[0.06] bg-[#181C22]">
                      {hasRealCover(rel.coverImage) ? (
                        <img 
                          src={rel.coverImage} 
                          alt={rel.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" 
                        />
                      ) : (
                        <div className="w-full h-full p-5 flex flex-col justify-between bg-[#181C22]">
                          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6EC1A5]">
                            {rel.category}
                          </span>
                          <span className="text-sm font-medium text-[#D7DDD9] line-clamp-2">
                            {cleanPlainText(rel.title)}
                          </span>
                        </div>
                      )}
                      <div className="absolute top-3 left-3 text-[11px] font-medium text-[#6EC1A5] bg-[#0D0F12]/85 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
                        {rel.category}
                      </div>
                    </div>
                    <h4 className="text-lg font-medium text-[#F2F4F3] group-hover:text-[#6EC1A5] transition-colors leading-snug mb-2 line-clamp-2">
                      {cleanPlainText(rel.title)}
                    </h4>
                    <p className="text-sm text-[#9BA3A0] line-clamp-2 leading-relaxed">
                      {cleanPlainText(rel.excerpt)}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#6C7572]">
                    <span>{rel.readTime}</span>
                    <span className="text-[#6EC1A5] flex items-center gap-1 font-medium">
                      Read <ArrowUpRight size={12} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
