import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { collection, query, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { SEO } from '../components/SEO';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { STARTER_BLOGS, BlogPostData } from '../data/starterBlogs';
import { cleanPlainText } from './BlogPost';
import { 
  ArrowUpRight, 
  Search, 
  Clock, 
  BookOpen
} from 'lucide-react';

export function Blog() {
  const [blogs, setBlogs] = useState<BlogPostData[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch blogs from Firestore & local server cache
  useEffect(() => {
    let isMounted = true;

    async function loadBlogs() {
      let firestorePosts: BlogPostData[] = [];

      try {
        const postsQuery = query(collection(db, 'blog_posts'));
        const snapshot = await getDocs(postsQuery);
        firestorePosts = snapshot.docs
          .map(docSnap => {
            const data = docSnap.data();
            const rawContent = data.content || '';
            const cleanContent = rawContent.replace(/\*\*/g, '');
            const cleanTitle = cleanPlainText(data.title);
            const cleanExcerpt = cleanPlainText(data.excerpt);
            const cleanCategory = cleanPlainText(data.category) || 'Engineering';
            const cleanIndustry = cleanPlainText(data.industry) || 'Cross-Industry';
            const cleanTags = Array.isArray(data.tags) ? data.tags.map((t: string) => cleanPlainText(t)) : [];

            let finalContent = cleanContent;
            const starterMatch = STARTER_BLOGS.find(sb => sb.slug === (data.slug || docSnap.id));
            if (starterMatch && starterMatch.content && starterMatch.content.length > finalContent.length) {
              finalContent = starterMatch.content;
            }

            // Automatically heal Firestore document if truncated or contains stars
            if (finalContent !== rawContent || rawContent.includes('**') || data.title?.includes('**') || data.excerpt?.includes('**') || data.category?.includes('**')) {
              updateDoc(doc(db, 'blog_posts', docSnap.id), {
                title: cleanTitle,
                excerpt: cleanExcerpt,
                content: finalContent,
                category: cleanCategory,
                industry: cleanIndustry,
                tags: cleanTags
              }).catch(() => {});
            }

            return {
              id: docSnap.id,
              title: cleanTitle,
              slug: data.slug || docSnap.id,
              excerpt: cleanExcerpt,
              content: finalContent,
              coverImage: data.coverImage || '/blog_saturn_bg.jpg',
              category: cleanCategory,
              industry: cleanIndustry,
              readTime: data.readTime || '5 min read',
              author: data.author || {
                name: 'AIMLPartner Lab',
                role: 'Enterprise AI Engineer',
                avatar: '/team_deepak.jpg'
              },
              tags: cleanTags,
              status: data.status || 'published',
              publishedAt: data.publishedAt?.toDate ? data.publishedAt.toDate().toISOString() : data.publishedAt || new Date().toISOString(),
              seo: {
                metaTitle: cleanPlainText(data.seo?.metaTitle || cleanTitle),
                metaDescription: cleanPlainText(data.seo?.metaDescription || cleanExcerpt),
                keywords: Array.isArray(data.seo?.keywords) ? data.seo.keywords.map((k: string) => cleanPlainText(k)) : cleanTags
              },
              featured: data.featured ?? false,
              views: data.views || 0
            };
          })
          // Only filter out unready draft documents and test stubs
          .filter(p => p.status !== 'draft' && p.id !== 'gen_test_01');
      } catch (err: any) {
        console.warn('Firestore blog query notice, falling back to server and starter blogs:', err?.message || err);
      }

      if (!isMounted) return;

      // Merge with server posts and starter blogs
      try {
        const res = await fetch('/api/blog/posts');
        const serverPosts = res.ok ? await res.json() : [];
        const validServer = Array.isArray(serverPosts) 
          ? serverPosts
              .filter((p: any) => p.status !== 'draft')
              .map((p: any) => ({
                ...p,
                title: cleanPlainText(p.title),
                excerpt: cleanPlainText(p.excerpt),
                content: (p.content || '').replace(/\*\*/g, ''),
                category: cleanPlainText(p.category) || 'Engineering',
                industry: cleanPlainText(p.industry) || 'Cross-Industry',
                tags: Array.isArray(p.tags) ? p.tags.map((t: string) => cleanPlainText(t)) : []
              }))
          : [];
        const existingSlugs = new Set(firestorePosts.map(p => p.slug));
        const uniqueServer = validServer.filter((sp: any) => !existingSlugs.has(sp.slug));
        uniqueServer.forEach((sp: any) => existingSlugs.add(sp.slug));

        const combined = [
          ...firestorePosts,
          ...uniqueServer,
          ...STARTER_BLOGS.filter(sb => !existingSlugs.has(sb.slug))
        ];

        combined.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
        if (isMounted) {
          setBlogs(combined);
          setLoading(false);
        }
      } catch {
        const existingSlugs = new Set(firestorePosts.map(p => p.slug));
        const combined = [
          ...firestorePosts,
          ...STARTER_BLOGS.filter(sb => !existingSlugs.has(sb.slug))
        ];
        combined.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
        if (isMounted) {
          setBlogs(combined);
          setLoading(false);
        }
      }
    }

    loadBlogs();

    return () => {
      isMounted = false;
    };
  }, []);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    blogs.forEach(b => {
      if (b.category) set.add(b.category);
    });
    return ['All', ...Array.from(set)];
  }, [blogs]);

  // Filtered blogs
  const filteredBlogs = useMemo(() => {
    return blogs.filter(post => {
      const matchesCat = selectedCategory === 'All' || post.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCat;

      const matchesSearch = 
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.industry.toLowerCase().includes(q) ||
        post.tags.some(t => t.toLowerCase().includes(q));

      return matchesCat && matchesSearch;
    });
  }, [blogs, selectedCategory, searchQuery]);

  const featuredPost = useMemo(() => {
    if (selectedCategory !== 'All' || searchQuery) return null;
    return blogs.find(b => b.featured) || blogs[0] || null;
  }, [blogs, selectedCategory, searchQuery]);

  const gridPosts = useMemo(() => {
    if (featuredPost && selectedCategory === 'All' && !searchQuery) {
      return filteredBlogs.filter(p => p.id !== featuredPost.id);
    }
    return filteredBlogs;
  }, [filteredBlogs, featuredPost, selectedCategory, searchQuery]);

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const hasRealCover = (coverImage?: string) =>
    Boolean(coverImage && !coverImage.includes('blog_saturn_bg'));

  return (
    <div className="bg-[#0D0F12] text-[#F2F4F3] min-h-screen font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D] relative overflow-hidden">
      <SEO 
        title="Blog & Notes | Plain-English Guides on AI, Websites & Growth" 
        description="Read practical notes from AIML Partner on AI automations, dental systems, websites, launch videos, and social media."
        url="https://aimlpartner.com/blog"
      />

      {/* Quiet top forest glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: 'rgba(45, 95, 73, 0.14)' }}
      />

      {/* Header Section */}
      <section className="pt-36 pb-14 lg:pt-44 lg:pb-16 px-6 sm:px-10 lg:px-16 max-w-[1280px] mx-auto relative z-10 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
          Blog &amp; insights
        </p>

        <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] mb-6">
          We build things. <br className="hidden sm:block" />
          Sometimes we write about it.
        </h1>

        <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] leading-[1.6] max-w-[620px] mx-auto">
          Plain-English guides on automating busywork, building clear websites, and shipping real software.
        </p>

        {/* Search Bar */}
        <div className="mt-10 max-w-xl mx-auto">
          <div className="relative flex items-center">
            <Search size={17} className="absolute left-5 text-[#6C7572] pointer-events-none" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, topics, or industries..."
              className="w-full bg-[#13161B] border border-white/[0.08] hover:border-white/[0.15] focus:border-[#6EC1A5] rounded-full py-3.5 pl-12 pr-20 text-sm text-[#F2F4F3] placeholder-[#6C7572] outline-none transition-colors"
            />
            {searchQuery && (
              <button 
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-5 text-xs text-[#6C7572] hover:text-[#F2F4F3] font-medium cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-7">
          {categories.map((cat, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-[#6EC1A5] border-[#6EC1A5] text-[#0B0E0D]'
                  : 'bg-[#13161B] hover:bg-[#181C22] text-[#9BA3A0] hover:text-[#F2F4F3] border-white/[0.07]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="px-6 sm:px-10 lg:px-16 max-w-[1280px] mx-auto relative z-10 mb-16">
          <Link
            to={`/blog/${featuredPost.slug}`}
            className="group block rounded-2xl border border-white/[0.08] bg-[#13161B] hover:bg-[#181C22] hover:border-[#6EC1A5]/35 p-7 sm:p-10 transition-colors duration-200"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5 mb-5">
                  <span className="text-xs font-medium text-[#6EC1A5] bg-[#6EC1A5]/15 px-3 py-1 rounded-full">
                    Featured
                  </span>
                  <span className="text-xs text-[#9BA3A0] bg-white/[0.05] px-3 py-1 rounded-full">
                    {featuredPost.category}
                  </span>
                  <span className="text-xs text-[#6C7572] flex items-center gap-1.5 ml-1">
                    <Clock size={13} />
                    {featuredPost.readTime}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[#F2F4F3] tracking-[-0.02em] leading-[1.15] mb-4 group-hover:text-[#6EC1A5] transition-colors">
                  {cleanPlainText(featuredPost.title)}
                </h2>

                <p className="text-[#9BA3A0] text-sm sm:text-base leading-[1.6] line-clamp-3 mb-7">
                  {cleanPlainText(featuredPost.excerpt)}
                </p>

                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-2 bg-[#6EC1A5] group-hover:bg-[#82D0B6] text-[#0B0E0D] font-medium text-sm px-5 py-2.5 rounded-full transition-colors">
                    <span>Read article</span>
                    <ArrowUpRight size={15} />
                  </span>
                  <span className="text-xs text-[#6C7572]">{formatDate(featuredPost.publishedAt)}</span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/[0.06] bg-[#181C22]">
                  {hasRealCover(featuredPost.coverImage) ? (
                    <img 
                      src={featuredPost.coverImage} 
                      alt={featuredPost.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" 
                    />
                  ) : (
                    <div className="w-full h-full p-6 flex flex-col justify-between bg-[#181C22]">
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6EC1A5]">
                        {featuredPost.category}
                      </span>
                      <div className="text-lg font-medium text-[#F2F4F3] line-clamp-2">
                        {cleanPlainText(featuredPost.title)}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Articles Grid (Recessed Band) */}
      <section className="py-16 lg:py-24 px-6 sm:px-10 lg:px-16 bg-[#13161B] border-t border-white/[0.06] relative z-10">
        <div className="max-w-[1280px] mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-[#181C22] border border-white/[0.06] p-6 h-80 animate-pulse"
                />
              ))}
            </div>
          ) : gridPosts.length === 0 ? (
            (searchQuery || selectedCategory !== 'All' || !featuredPost) ? (
              <div className="text-center py-16 border border-white/[0.07] bg-[#181C22] rounded-2xl max-w-lg mx-auto px-6">
                <BookOpen size={28} className="mx-auto text-[#6C7572] mb-4" />
                <h3 className="text-xl font-medium text-[#F2F4F3] mb-2">No matching articles found</h3>
                <p className="text-sm text-[#9BA3A0] mb-6">Try clearing your search or switching categories.</p>
                <button
                  type="button"
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="px-5 py-2.5 rounded-full bg-[#6EC1A5] hover:bg-[#82D0B6] text-[#0B0E0D] font-medium text-xs transition-colors cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : null
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridPosts.map((post) => (
                <Link 
                  key={post.id} 
                  to={`/blog/${post.slug}`}
                  className="group p-6 border border-white/[0.06] bg-[#181C22] hover:bg-[#1E232B] rounded-2xl hover:border-[#6EC1A5]/30 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-5 border border-white/[0.06] bg-[#13161B]">
                      {hasRealCover(post.coverImage) ? (
                        <img 
                          src={post.coverImage} 
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" 
                        />
                      ) : (
                        <div className="w-full h-full p-5 flex flex-col justify-between bg-[#13161B]">
                          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6EC1A5]">
                            {post.category}
                          </span>
                          <span className="text-sm font-medium text-[#D7DDD9] line-clamp-2">
                            {cleanPlainText(post.title)}
                          </span>
                        </div>
                      )}
                      <div className="absolute top-3 left-3">
                        <span className="text-[11px] font-medium text-[#6EC1A5] bg-[#0D0F12]/85 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#6C7572] mb-2.5">
                      <span>{post.industry}</span>
                      <span>{formatDate(post.publishedAt)}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-medium text-[#F2F4F3] tracking-[-0.015em] mb-2.5 group-hover:text-[#6EC1A5] transition-colors leading-snug line-clamp-2">
                      {cleanPlainText(post.title)}
                    </h3>

                    <p className="text-sm text-[#9BA3A0] leading-relaxed line-clamp-3 mb-4">
                      {cleanPlainText(post.excerpt)}
                    </p>
                  </div>

                  <div className="pt-4 mt-2 border-t border-white/[0.06] flex items-center justify-between text-xs">
                    <span className="text-[#6C7572] flex items-center gap-1.5">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#F2F4F3] group-hover:text-[#6EC1A5] transition-colors">
                      <span>Read</span>
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <USIntakeCTA source="Blog Page" />
    </div>
  );
}
