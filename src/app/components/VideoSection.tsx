"use client";

interface Props {
  /** Cloudflare Stream video ID or YouTube video ID */
  videoId: string;
  provider?: "cloudflare" | "youtube";
  caption?: string;
}

export function VideoSection({ videoId, provider = "cloudflare", caption }: Props) {
  const src =
    provider === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`
      : `https://iframe.videodelivery.net/${videoId}`;

  return (
    <section style={{ padding: "72px 0", background: "var(--gray-50)" }}>
      <div className="container" style={{ maxWidth: 800 }}>
        <div style={{
          position: "relative", paddingBottom: "56.25%", height: 0,
          borderRadius: "var(--radius-lg)", overflow: "hidden",
          boxShadow: "var(--shadow-lg)",
        }}>
          <iframe
            src={src}
            title="Campaign video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
          />
        </div>
        {caption && (
          <p style={{ marginTop: 16, textAlign: "center", color: "var(--gray-500)", fontSize: 14 }}>
            {caption}
          </p>
        )}
      </div>
    </section>
  );
}
