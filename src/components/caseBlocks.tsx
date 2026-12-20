import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { CaseSection } from "../data/portfolio";
import { useT } from "../i18n/context";
import { assetUrl } from "../lib/url";
import type { SubheadSection } from "./caseGroups";
import { lazyVideoProps, useViewportPlayback, videoSize, videoSources } from "./video";

function isVideo(src: string): boolean {
  return /\.(mp4|webm|mov)$/i.test(src);
}

export function Media({
  src,
  alt,
  aspect,
  poster,
  loading = "lazy",
}: {
  src?: string;
  alt?: string;
  aspect?: string;
  /** path under public/; a video's first frame, instead of the light-grey one */
  poster?: string;
  loading?: "lazy" | "eager";
}) {
  if (!src) return <Placeholder aspect={aspect} />;
  // key: a browser picks among <source> children only on first load, so a new src needs a new element
  if (isVideo(src)) return <CaseVideo key={src} src={src} alt={alt} aspect={aspect} poster={poster} eager={loading === "eager"} />;
  return <img className="cs-image" src={assetUrl(src)} alt={alt || ""} loading={loading} />;
}

/**
 * Shown until the first frame: a flat light-grey 16:10 poster. It keeps Safari from
 * painting the block black and gives the block its usual size before the video loads.
 */
const LOADING_POSTER = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='10'><rect width='16' height='10' fill='#efefef'/></svg>",
)}`;

/**
 * A muted looping video in a case or post. Lazy ones fetch only their header (for the
 * size) until they come within a screen of view; the eager hero starts right away.
 */
function CaseVideo({
  src,
  alt,
  aspect,
  poster,
  eager,
}: {
  src: string;
  alt?: string;
  /** set in the case data only when a landscape video is not 16:10, e.g. "2048 / 1536" */
  aspect?: string;
  poster?: string;
  eager: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  // with a real poster there is a still to rest on, so reduced motion keeps the video on it
  useViewportPlayback(ref, { rootMargin: "100% 0px", respectReducedMotion: !!poster });
  const size = videoSize(src);
  // Safari sizes the box by the 16:10 poster, Chromium by the video; CSS sets a portrait one's ratio explicitly
  const portrait = size && size.height > size.width;
  // Safari would keep a 4:3 video in the 16:10 poster box, so a non-16:10 aspect from the data is set inline
  const ownRatio = !portrait && aspect && Math.abs(aspectValue(aspect) - 16 / 10) > 0.01 ? aspect : undefined;
  return (
    <video
      ref={ref}
      className={`cs-image${portrait ? " cs-image--portrait" : ""}`}
      style={
        portrait
          ? ({ "--media-ratio": `${size.width} / ${size.height}` } as CSSProperties)
          : ownRatio
            ? { aspectRatio: ownRatio }
            : undefined
      }
      {...size}
      {...lazyVideoProps(!eager)}
      poster={poster ? assetUrl(poster) : LOADING_POSTER}
      autoPlay={eager && !poster}
      loop
      muted
      playsInline
      preload={eager ? "auto" : "metadata"}
      aria-label={alt || ""}
    >
      {videoSources(src).map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </video>
  );
}

function aspectValue(aspect: string): number {
  const [w, h] = aspect.split("/").map(Number);
  return w / h;
}

function Placeholder({ aspect }: { aspect?: string }) {
  return (
    <div className="cs-image" style={{ aspectRatio: aspect || "16 / 9" }} aria-hidden="true" />
  );
}

/** `html` text is trusted, pre-rendered markup (paragraphs); plain text otherwise. */
function RichText({ text, html }: { text: string; html?: boolean }) {
  return html ? (
    <div className="cs-rich" dangerouslySetInnerHTML={{ __html: text }} />
  ) : (
    <p>{text}</p>
  );
}

export function Outcomes({
  stats,
  text,
  html,
  label,
}: {
  stats: [string, string][];
  text: string;
  html?: boolean;
  label: ReactNode;
}) {
  return (
    <div className="cs-row cs-outcomes">
      {label}
      <div className="cs-outcomes-stats">
        {stats.map(([value, name], i) => (
          <div className="cs-stat" key={`${value}-${i}`}>
            <div className="cs-stat-value">{value}</div>
            <div className="cs-stat-label">{name}</div>
          </div>
        ))}
      </div>
      {html ? (
        <div className="cs-outcomes-text" dangerouslySetInnerHTML={{ __html: text }} />
      ) : (
        <div className="cs-outcomes-text">{text}</div>
      )}
    </div>
  );
}

export function Subhead({ item, html }: { item: SubheadSection; html?: boolean }) {
  return (
    <div className="cs-row cs-subhead">
      <div className="cs-subhead-side">
        <h3>{item.title}</h3>
        <RichText text={item.text} html={html} />
      </div>
      <div className="cs-subhead-media">
        <Media src={item.src} alt={item.alt} aspect={item.aspect} />
      </div>
    </div>
  );
}

/** A subhead on its own: title and text in the text column, then the media at full width. */
export function WideSubhead({ item, html }: { item: SubheadSection; html?: boolean }) {
  return (
    <div className="cs-wide">
      <div className="cs-row">
        <div className="cs-wide-text">
          <h3>{item.title}</h3>
          <RichText text={item.text} html={html} />
        </div>
      </div>
      {item.src && (
        <div className="cs-image-row">
          <Media src={item.src} alt={item.alt} aspect={item.aspect} />
        </div>
      )}
    </div>
  );
}

export function Section({ section }: { section: CaseSection }) {
  const t = useT();

  if (section.kind === "image-pair") {
    return (
      <div className="cs-image-row cs-media-group">
        <div className="cs-image-pair">
          {section.images.map((image) => (
            <div key={image.src}>
              <img
                className="cs-image"
                src={assetUrl(image.src)}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
              />
            </div>
          ))}
        </div>
        {section.followingMedia && <Media {...section.followingMedia} />}
      </div>
    );
  }

  if (section.kind === "image") {
    return (
      <div className="cs-image-row">
        <Media src={section.src} alt={section.alt} aspect={section.aspect} />
      </div>
    );
  }

  if (section.kind === "outcomes") {
    return (
      <Outcomes
        stats={section.stats}
        text={section.text}
        label={<div className="cs-label">{t("case.outcomes")}</div>}
      />
    );
  }

  if (section.kind === "subhead") {
    return section.wide ? <WideSubhead item={section} /> : <Subhead item={section} />;
  }

  const textClass = section.kind === "logline" ? "cs-logline" : "cs-case-text";

  return (
    <div className="cs-row">
      {section.label ? (
        <div className="cs-label">{section.label}</div>
      ) : (
        <div className="cs-label cs-label-spacer" aria-hidden="true" />
      )}
      <div className={textClass}>{section.text}</div>
    </div>
  );
}

export function Slider({ items, html }: { items: SubheadSection[]; html?: boolean }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  // The media box is 4:3 by default and crops with object-fit: cover. When every slide declares
  // the same aspect (framed screenshots), use it, so the screens are never cut at the edges.
  const ratio = (a?: string) => {
    const [w, h] = (a ?? "").split("/").map(Number);
    return w > 0 && h > 0 ? w / h : NaN;
  };
  const first = ratio(items[0]?.aspect);
  const sharedAspect = items.every((item) => Math.abs(ratio(item.aspect) - first) < 0.01)
    ? items[0].aspect
    : undefined;

  useEffect(() => {
    const update = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh;
      const scrolled = Math.max(0, Math.min(total, -rect.top));
      const progress = total > 0 ? scrolled / total : 0;
      const idx = Math.min(items.length - 1, Math.floor(progress * items.length + 0.0001));
      setActive(idx);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items.length]);

  return (
    <div ref={containerRef} className="cs-slider" style={{ height: `${items.length * 100}vh` }}>
      <div className="cs-slider-sticky">
        <div className="cs-slider-grid">
          <div className="cs-slider-text">
            {items.map((item, i) => (
              <div
                className={`cs-slider-slide${
                  i === active ? " is-active" : ""
                }${i < active ? " is-past" : ""}`}
                key={i}
                aria-hidden={i !== active}
              >
                <h3>{item.title}</h3>
                <RichText text={item.text} html={html} />
              </div>
            ))}
          </div>
          <div
            className="cs-slider-media"
            style={sharedAspect ? { aspectRatio: sharedAspect } : undefined}
          >
            {items.map((item, i) => (
              <div
                className={`cs-slider-media-slide${i === active ? " is-active" : ""}`}
                key={i}
                aria-hidden={i !== active}
              >
                <Media src={item.src} alt={item.alt} aspect={item.aspect} />
              </div>
            ))}
          </div>
          <div className="cs-slider-dots" aria-hidden="true">
            {items.map((_, i) => (
              <span className={`cs-dot${i === active ? " is-active" : ""}`} key={i} />
            ))}
          </div>
        </div>
      </div>
      {/* Hidden with display:none on desktop, so only one copy is ever in the a11y tree. */}
      <div className="cs-slider-mobile">
        {items.map((item, i) => (
          <div className="cs-slider-pair" key={i}>
            <h3>{item.title}</h3>
            <RichText text={item.text} html={html} />
            <Media src={item.src} alt={item.alt} aspect={item.aspect} />
          </div>
        ))}
      </div>
    </div>
  );
}
