import React from 'react';
import { Check } from 'lucide-react';

interface BrandToPostPreviewProps {
  className?: string;
}

/**
 * Clean dark-charcoal UI preview for BrandToPost using its real app icon.
 */
export function BrandToPostPreview({ className = '' }: BrandToPostPreviewProps) {
  const scheduledPosts = [
    {
      channel: 'LinkedIn',
      tag: 'Founder Post',
      title: 'Why we stopped writing proposals by hand and cut turnaround to 10 minutes.',
      time: 'Tue · 9:00 AM',
      status: 'Approved',
    },
    {
      channel: 'Instagram',
      tag: '6-Slide Carousel',
      title: '3 signs your front desk is losing patients before lunch — and the simple fix.',
      time: 'Thu · 11:30 AM',
      status: 'Scheduled',
    },
    {
      channel: 'X / Twitter',
      tag: 'Product Update',
      title: 'Shipped faster QR check-in across all Superhero Gym gates this week.',
      time: 'Fri · 10:00 AM',
      status: 'Ready',
    },
  ];

  return (
    <div
      className={`w-full h-full bg-[#13161B] border border-white/[0.08] rounded-2xl p-4 sm:p-6 flex flex-col justify-between select-none overflow-hidden ${className}`}
    >
      {/* Top workspace bar */}
      <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.06] gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/b2p_logo.png"
            alt="BrandToPost"
            className="w-7 h-7 rounded-lg object-contain border border-white/10 shrink-0"
          />
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-medium text-[#F2F4F3] truncate">
              BrandToPost
            </div>
            <div className="text-[11px] text-[#6C7572] truncate">
              Weekly content queue
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#6EC1A5]/10 text-[#6EC1A5] text-[11px] font-medium shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#6EC1A5]" />
          Brand voice synced
        </span>
      </div>

      {/* Scheduled posts list */}
      <div className="my-3.5 space-y-2.5 flex-1 flex flex-col justify-center">
        {scheduledPosts.map((post) => (
          <div
            key={post.channel}
            className="rounded-xl bg-[#181C22] border border-white/[0.06] p-3 sm:p-3.5 flex items-start justify-between gap-3"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2 text-[11px] text-[#6C7572]">
                <span className="text-[#F2F4F3] font-medium">{post.channel}</span>
                <span>·</span>
                <span>{post.tag}</span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#D7DDD9] leading-snug line-clamp-2">
                {post.title}
              </p>
            </div>
            <div className="text-right shrink-0 space-y-1">
              <span className="inline-flex items-center gap-1 text-[11px] text-[#6EC1A5] font-medium">
                <Check size={11} />
                {post.status}
              </span>
              <div className="text-[10px] text-[#6C7572] whitespace-nowrap">{post.time}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom status strip */}
      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#6C7572]">
        <span>Channels: LinkedIn · Instagram · X</span>
        <span className="text-[#9BA3A0]">5 min weekly review</span>
      </div>
    </div>
  );
}
