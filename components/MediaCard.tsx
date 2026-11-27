"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CompassIcon, ProjectorIcon, TvIcon } from "@/components/Icons";
import StatusRatingControl from "@/components/StatusRatingControl";
import { formatYear, getPrimaryGenre } from "@/lib/utils";
import { MediaCardProps } from "@/types";

export default function MediaCard({ media, onStateChange }: MediaCardProps) {
  const router = useRouter();
  const year = formatYear(media.release_date || media.next_air_date);
  const primaryGenre = getPrimaryGenre(media);
  const ratingSource = (
    media.rating_source || (media.status ? "imdb" : "tmdb")
  ).toUpperCase();
  const isImdb = ratingSource === "IMDB";

  function handleCardClick() {
    router.push(`/media/${media.tmdb_id}?type=${media.media_type}`);
  }

  return (
    <article
      data-testid={`media-card-${media.tmdb_id}`}
      onClick={handleCardClick}
      title={`${media.title} (${year}) • Click to view details`}
      className="group relative flex cursor-pointer flex-col overflow-visible rounded-2xl border border-zinc-400/90 bg-white shadow-[0_10px_30px_rgb(0,0,0,0.06)] transition-all duration-200 select-none hover:shadow-[0_16px_40px_rgb(0,0,0,0.12)]"
    >
      {/* =====================================================================
          1. IMAGE CONTAINER (Aspect 2/3, Soft rounded top, overflow-visible for popup)
          ===================================================================== */}
      <div className="relative aspect-2/3 w-full rounded-t-[15px] bg-zinc-200">
        {/* Inner image frame: strictly overflow-hidden so zoom & corners are clipped */}
        <div className="absolute inset-0 overflow-hidden rounded-t-[15px]">
          {media.poster_path ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://image.tmdb.org/t/p/w500${media.poster_path}`}
              alt={`${media.title} poster`}
              className="h-full w-full object-cover brightness-[0.88] saturate-[0.95] transition-all duration-300 group-hover:scale-104 group-hover:brightness-100 group-hover:saturate-100"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-canvas p-6 text-center">
              <span className="font-sans text-base leading-tight font-bold text-zinc-950 sm:text-lg">
                {media.title}
              </span>
              <span className="mt-2 font-mono text-xs font-bold tracking-wider text-zinc-600 uppercase">
                NO POSTER
              </span>
            </div>
          )}
        </div>

        {/* Status & Rating Control Leaf Component (Top Left HUD) */}
        <div className="absolute top-2.5 left-2.5 z-20">
          <StatusRatingControl
            media={media}
            onStateChange={onStateChange}
            variant="badge"
          />
        </div>

        {/* Find Similar Titles Discovery Link (Bottom Right HUD) */}
        <div className="absolute bottom-2.5 right-2.5 z-20">
          <Link
            href={`/discover?type=${media.media_type}&seed=${media.tmdb_id}`}
            onClick={(e) => e.stopPropagation()}
            title={`Find titles similar to ${media.title}`}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-700/80 bg-zinc-900/85 text-zinc-200 shadow-md backdrop-blur-md transition-all duration-150 hover:bg-zinc-800 hover:text-white hover:scale-105 active:scale-95"
          >
            <CompassIcon className="h-4 w-4 shrink-0 stroke-[2.2]" />
          </Link>
        </div>
      </div>

      {/* =====================================================================
          2. CONTENT STRIP (Line 1: Icon - Title / Line 2: Year • Genre • Rating)
          ===================================================================== */}
      <div className="flex flex-col gap-1 px-3.5 py-3">
        {/* Line 1: ICON - TITLE */}
        <div className="flex items-center gap-1.5 min-w-0">
          {media.media_type === "tv" ? (
            <span
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-zinc-600 border border-zinc-200/80 shadow-2xs"
              title="TV Show"
            >
              <TvIcon className="h-3.5 w-3.5 stroke-[2]" />
            </span>
          ) : (
            <span
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-zinc-600 border border-zinc-200/80 shadow-2xs"
              title="Movie"
            >
              <ProjectorIcon className="h-3.5 w-3.5 stroke-[2]" />
            </span>
          )}
          <h3
            className="truncate font-sans text-sm leading-snug font-bold text-zinc-950 sm:text-base"
            title={media.title}
          >
            {media.title}
          </h3>
        </div>

        {/* Line 2: YEAR • GENRE • RATING */}
        <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider pl-0.5 text-zinc-600">
          <span className="font-bold text-zinc-950 shrink-0">{year}</span>
          {primaryGenre && (
            <>
              <span className="text-zinc-300 select-none">•</span>
              <span
                className="font-semibold text-zinc-600 truncate max-w-[85px] sm:max-w-[100px]"
                title={primaryGenre}
              >
                {primaryGenre}
              </span>
            </>
          )}
          <span className="text-zinc-300 select-none">•</span>
          {media.tmdb_rating !== undefined && media.tmdb_rating !== null ? (
            <span
              className={`inline-flex items-center gap-1 font-bold shrink-0 ${
                isImdb ? "text-amber-600" : "text-teal-600"
              }`}
              title={`${isImdb ? "IMDb" : "TMDB"} Rating: ${media.tmdb_rating.toFixed(1)} / 10`}
            >
              <span>{media.tmdb_rating.toFixed(1)}</span>
              <span
                className={`text-[11px] leading-none ${
                  isImdb ? "text-amber-500" : "text-teal-500"
                }`}
              >
                ★
              </span>
            </span>
          ) : (
            <span className="font-medium text-zinc-400 shrink-0">UNRATED</span>
          )}
        </div>
      </div>
    </article>
  );
}
