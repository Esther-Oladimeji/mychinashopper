/**
 * ---------------------------------------------------------------------------
 * Featured social videos — the "Inside China" section
 * ---------------------------------------------------------------------------
 * TO ADD A VIDEO: open the post on TikTok or Instagram, copy the URL from the
 * address bar (or Share → Copy link), and paste it into the list below with a
 * short title. That's the whole job — the site works out the rest.
 *
 * A note on the two platforms:
 *
 *   TikTok    — plays inline on the site. Real embedded video.
 *   Instagram — blocks other websites from embedding its posts, so these
 *               render as cards that open the post on Instagram instead.
 *               Nothing breaks; it just doesn't play in place.
 *
 * Because of that, prefer TikTok links for anything you want people to
 * actually watch without leaving the site.
 *
 * Short links (vm.tiktok.com/...) don't work — open them first and copy the
 * full www.tiktok.com/@handle/video/123... URL.
 *
 * If this list is empty the section falls back to the topic grid, so it's
 * safe to leave it empty until you've picked the videos.
 * ---------------------------------------------------------------------------
 */

export type FeaturedVideo = {
  /** Full post URL, copied from the address bar. */
  url: string;
  /** Short label shown under the video. */
  title: string;
  /** Optional category tag, e.g. "Factory visit". */
  topic?: string;
};

export const featuredVideos: FeaturedVideo[] = [
  {
    url: "https://www.tiktok.com/@mychinashopper/video/7614142556871380245",
    title: "How to save on hotels during the Canton Fair",
    topic: "Canton Fair",
  },
  {
    url: "https://www.tiktok.com/@mychinashopper/video/7556556413632302343",
    title: "What agents won't tell you about studying in China",
    topic: "Scholarship tips",
  },
  // Add a third here to fill the row — a factory visit or market walkthrough
  // would balance these two nicely. Same shape as above:
  //
  // {
  //   url: "https://www.tiktok.com/@mychinashopper/video/7412345678901234567",
  //   title: "Inside a Guangzhou bag factory",
  //   topic: "Factory visit",
  // },
];

/* ------------------------------------------------------------------------- */
/* Everything below is plumbing — you shouldn't need to touch it.             */
/* ------------------------------------------------------------------------- */

export type ResolvedVideo = FeaturedVideo &
  ({ platform: "tiktok"; videoId: string } | { platform: "instagram" | "other" });

/** Pulls the numeric video id out of a full TikTok URL. */
function tiktokVideoId(url: string): string | null {
  return url.match(/tiktok\.com\/@[\w.-]+\/video\/(\d{6,})/)?.[1] ?? null;
}

/**
 * Works out how each entry should render. Anything we can't embed falls back
 * to a link card rather than an empty iframe.
 */
export function resolveVideos(videos: FeaturedVideo[]): ResolvedVideo[] {
  return videos.map((video) => {
    const id = tiktokVideoId(video.url);
    if (id) return { ...video, platform: "tiktok", videoId: id };
    if (/instagram\.com/.test(video.url))
      return { ...video, platform: "instagram" };
    return { ...video, platform: "other" };
  });
}

/** TikTok's iframe player for a given video. */
export const tiktokEmbedUrl = (videoId: string) =>
  `https://www.tiktok.com/embed/v2/${videoId}`;
