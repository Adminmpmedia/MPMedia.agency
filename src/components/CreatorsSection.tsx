"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BadgeCheck,
  Instagram,
  Search,
  SlidersHorizontal,
  Sparkles,
  Youtube,
  ArrowUpRight,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import type { Creator } from "@/lib/types";

interface CreatorsSectionProps {
  creators: Creator[];
  onEnquireCreator?: (creatorName: string) => void;
}

export default function CreatorsSection({
  creators,
  onEnquireCreator
}: CreatorsSectionProps) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "instagram">("featured");
  const [showAll, setShowAll] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredCreators = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = creators.filter((c) => {
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.niche.toLowerCase().includes(q) ||
        c.bio.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "instagram") {
        return b.instagram_followers_count - a.instagram_followers_count;
      }
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.instagram_followers_count - a.instagram_followers_count;
    });
  }, [creators, search, sortBy]);

  const visibleCreators = showAll ? filteredCreators : filteredCreators.slice(0, 9);

  return (
    <section id="creators" className="relative py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-violet-300 uppercase">
            <Sparkles className="h-3 w-3" />
            EXCLUSIVE CREATORS
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Exclusive Talents
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Explore our curated 9-creator featured roster across AI Tools, Tech Reviews,
            EdTech &amp; SaaS on Instagram.
          </p>
        </div>

        {/* Search & Sort Bar (Category filter pills removed as requested) */}
        <div className="glass-panel mt-10 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
            {/* Search Box */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search creators by name or @handle..."
                aria-label="Search creators"
                className="w-full rounded-xl border border-white/10 bg-[#050814] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
              />
            </div>

            {/* Sort & Count */}
            <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
              <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#050814] px-3 py-2 text-xs text-slate-300">
                <SlidersHorizontal className="h-3.5 w-3.5 text-violet-400" />
                <span className="text-slate-400">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "featured" | "instagram")}
                  aria-label="Sort creators"
                  className="bg-transparent text-xs font-medium text-white focus:outline-none"
                >
                  <option value="featured" className="bg-[#070b1a]">
                    Featured Order
                  </option>
                  <option value="instagram" className="bg-[#070b1a]">
                    Instagram Followers
                  </option>
                </select>
              </div>
              <span className="text-xs text-slate-400">
                Showing <span className="font-semibold text-white">{filteredCreators.length}</span>{" "}
                creators
              </span>
            </div>
          </div>
        </div>

        {/* Creators Grid */}
        <div ref={gridRef}>
          {visibleCreators.length === 0 ? (
            <div className="glass-card mt-8 rounded-2xl p-10 text-center">
              <p className="text-sm font-medium text-slate-300">
                No creators matched your search criteria.
              </p>
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-4 rounded-full border border-violet-400/40 bg-violet-500/15 px-5 py-2 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/25"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visibleCreators.map((creator, idx) => {
                const hasYoutube = Boolean(
                  creator.youtube_url && creator.youtube_subscribers
                );
                return (
                  <article
                    key={creator.id}
                    style={{
                      transitionDelay: revealed ? `${Math.min(idx * 60, 480)}ms` : "0ms"
                    }}
                    className={`creator-card group flex flex-col justify-between rounded-2xl p-5 ${
                      revealed
                        ? "translate-y-0 scale-100 opacity-100"
                        : "translate-y-6 scale-[0.97] opacity-0"
                    }`}
                  >
                    {/* Subtle Hover Top Accent Glow */}
                    <div className="pointer-events-none absolute -top-12 right-6 h-24 w-24 rounded-full bg-violet-500/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 flex-1 items-center gap-3.5">
                          {/* Animated Gradient Halo Ring around DP */}
                          <div className="relative h-[60px] w-[60px] shrink-0 p-[2px]">
                            <div className="avatar-ring-spin absolute inset-0 rounded-2xl bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-violet-400 opacity-60 blur-[1px] transition-opacity duration-300 group-hover:opacity-100" />
                            <div className="relative h-14 w-14 overflow-hidden rounded-2xl bg-[#070b1a]">
                              <img
                                src={creator.avatar_url || "/avatars/dp-1.jpg"}
                                alt={creator.name}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            </div>
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <h3 className="truncate font-display text-base font-bold text-white transition-colors duration-300 group-hover:text-violet-200">
                                {creator.name}
                              </h3>
                              <BadgeCheck className="h-4 w-4 shrink-0 text-violet-400 transition-transform duration-300 group-hover:scale-110 group-hover:text-cyan-300" />
                            </div>
                            <p className="truncate text-xs text-slate-400">{creator.handle}</p>
                            <span className="mt-1.5 inline-block rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-violet-200 transition-colors group-hover:border-violet-400/50 group-hover:bg-violet-500/20">
                              {creator.niche}
                            </span>
                          </div>
                        </div>

                        <span className="shrink-0 rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-2 py-1 text-[10px] font-bold text-emerald-300 transition-transform duration-300 group-hover:scale-105">
                          {creator.engagement_rate} ER
                        </span>
                      </div>

                      <p className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
                        {creator.bio}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-3.5">
                      <div className={hasYoutube ? "grid grid-cols-2 gap-2.5" : "grid grid-cols-1"}>
                        {hasYoutube && (
                          <a
                            href={creator.youtube_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050814]/80 px-3 py-2 transition hover:border-rose-500/40 hover:bg-rose-500/10"
                          >
                            <div className="flex items-center gap-2">
                              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-rose-600/20 text-rose-500">
                                <Youtube className="h-3.5 w-3.5" />
                              </span>
                              <div>
                                <div className="text-xs font-bold text-white">
                                  {creator.youtube_subscribers}
                                </div>
                                <div className="text-[10px] text-slate-400">YouTube</div>
                              </div>
                            </div>
                            <ArrowUpRight className="h-3 w-3 text-slate-500" />
                          </a>
                        )}

                        <a
                          href={creator.instagram_url || "https://instagram.com"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/ig flex items-center justify-between rounded-xl border border-white/10 bg-[#050814]/85 px-3.5 py-2.5 transition-all duration-300 hover:border-fuchsia-400/50 hover:bg-fuchsia-500/15"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-600/30 to-violet-600/30 text-fuchsia-300 transition-transform duration-300 group-hover/ig:scale-110">
                              <Instagram className="h-4 w-4" />
                            </span>
                            <div>
                              <div className="text-xs font-bold text-white">
                                {creator.instagram_followers} Followers
                              </div>
                              <div className="text-[10px] text-slate-400">
                                Instagram Profile ({creator.handle})
                              </div>
                            </div>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform duration-300 group-hover/ig:translate-x-0.5 group-hover/ig:-translate-y-0.5 group-hover/ig:text-fuchsia-300" />
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => onEnquireCreator?.(creator.name)}
                        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-violet-400/25 bg-violet-500/10 py-2.5 text-xs font-semibold text-violet-200 transition-all duration-300 group-hover:border-violet-400/60 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-violet-600/30"
                      >
                        Book {creator.name.split(" ")[0]} for Campaign
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {filteredCreators.length > 9 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-bold tracking-wider text-white transition hover:border-violet-400/45 hover:bg-white/10"
            >
              {showAll ? (
                <>
                  SHOW FEATURED 9 <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  VIEW ALL {filteredCreators.length} TALENTS <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-400">
          • 45+ vetted tech &amp; AI creators are active in our extended private network.{" "}
          <a href="#apply" className="text-violet-300 underline underline-offset-4 hover:text-white">
            Request a custom media shortlist
          </a>
          .
        </p>
      </div>
    </section>
  );
}
