"use client";

import { type ResolvedVideo, tiktokEmbedUrl } from "@/content/videos";
import { InstagramIcon, TikTokIcon } from "./Icons";
import { useInView } from "./useInView";

/**
 * TikTok's iframe pulls in a lot, so it isn't mounted until the section is
 * nearly in view. Below the fold the visitor never waits for it, and by the
 * time they scroll down it's already there.
 */
function TikTokEmbed({
  video,
  compact = false,
}: {
  video: ResolvedVideo & { videoId: string };
  compact?: boolean;
}) {
  const { ref, inView: near } = useInView<HTMLDivElement>({
    rootMargin: "400px",
  });
  const height = compact ? "h-[520px] sm:h-[580px]" : "h-[600px] sm:h-[680px]";

  return (
    <div
      ref={ref}
      /* TikTok's player draws its own card and border, so once it's in we drop
         ours to avoid a double frame. It reports no height, hence the fixed one. */
      className={`relative ${height} overflow-hidden rounded-2xl ${
        near ? "" : "bg-paper-warm ring-1 ring-rule"
      }`}
    >
      {near ? (
        <iframe
          src={tiktokEmbedUrl(video.videoId)}
          title={video.title}
          loading="lazy"
          allow="encrypted-media; picture-in-picture; fullscreen"
          className="h-full w-full border-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_40%,rgba(198,40,40,0.07),transparent_65%)]"
        >
          <TikTokIcon className="h-8 w-8 text-ink-faint/40" />
        </div>
      )}
    </div>
  );
}

/**
 * Instagram sends X-Frame-Options: DENY on its embed routes, so its posts
 * can't play inside another site. These open on Instagram instead.
 */
function LinkCard({
  video,
  compact = false,
}: {
  video: ResolvedVideo;
  compact?: boolean;
}) {
  const isInstagram = video.platform === "instagram";
  const Icon = isInstagram ? InstagramIcon : TikTokIcon;
  const height = compact ? "h-[520px] sm:h-[580px]" : "h-[600px] sm:h-[680px]";

  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex ${height} flex-col justify-end overflow-hidden rounded-2xl bg-ink p-7 ring-1 ring-rule transition-transform duration-300 hover:-translate-y-1`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(198,40,40,0.35),transparent_65%)] transition-opacity duration-500 group-hover:opacity-80"
      />
      <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-7 w-7 text-white" />
      </span>
      <div className="relative">
        {video.topic && (
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brand">
            {video.topic}
          </p>
        )}
        <p className="mt-2 text-lg font-semibold text-white">{video.title}</p>
        <p className="mt-1 text-sm text-white/50">
          Watch on {isInstagram ? "Instagram" : "TikTok"} →
        </p>
      </div>
    </a>
  );
}

export default function VideoWall({
  videos,
  compact = false,
}: {
  videos: ResolvedVideo[];
  compact?: boolean;
}) {
  // Vertical videos are narrow, so with only one or two the grid would leave a
  // conspicuous hole. Match the column count to what's actually there.
  const columns =
    videos.length >= 3
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : videos.length === 2
        ? "sm:grid-cols-2 lg:max-w-3xl"
        : "sm:max-w-sm";

  return (
    <div className={`grid gap-5 ${columns}`}>
      {videos.map((video) => (
        <figure key={video.url}>
          {video.platform === "tiktok" ? (
            <TikTokEmbed video={video} compact={compact} />
          ) : (
            <LinkCard video={video} compact={compact} />
          )}

          {/* The TikTok player shows its own caption, so only label embeds
              with our own short title underneath. */}
          {video.platform === "tiktok" && (
            <figcaption className="mt-4">
              {video.topic && (
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brand">
                  {video.topic}
                </span>
              )}
              <p className="mt-1.5 font-medium text-ink">{video.title}</p>
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
