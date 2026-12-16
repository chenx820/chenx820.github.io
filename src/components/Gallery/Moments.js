import React from "react";
import { useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMap,
  faTableCellsLarge,
  faClone,
} from "@fortawesome/free-solid-svg-icons";
import RegionFlag from "@common/RegionFlag";
import { GalleryHeader, MomentTimeline, MomentGrid } from "./Gallery.style";

// Camera timestamps are wall-clock times, independent of the visitor's time zone.
export function TakenAt({ value, language, detailed = false }) {
  if (!value) return null;
  const [day, time] = value.split("T");
  const date = new Date(day).toLocaleDateString(
    language === "zh" ? "zh-CN" : "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    },
  );
  return (
    <time dateTime={value}>
      {date}
      {detailed && time && ` · ${time}`}
    </time>
  );
}

export function MomentHeader({ showMap, setShowMap }) {
  const { t } = useTranslation();
  return (
    <GalleryHeader>
      <h1>{t("gallery.title")}</h1>
      <div role="group" aria-label={t("gallery.view")}>
        <button
          type="button"
          aria-pressed={!showMap}
          onClick={() => setShowMap(false)}
        >
          <FontAwesomeIcon icon={faTableCellsLarge} />
          {t("gallery.photos")}
        </button>
        <button
          type="button"
          aria-pressed={showMap}
          onClick={() => setShowMap(true)}
        >
          <FontAwesomeIcon icon={faMap} />
          {t("gallery.map")}
        </button>
      </div>
    </GalleryHeader>
  );
}

export function PhotoCount({ total }) {
  const { t } = useTranslation();
  if (total < 2) return null;
  return (
    <span className="photo-count">
      <FontAwesomeIcon icon={faClone} />
      <span aria-hidden="true">{total}</span>
      <span className="sr-only">{t("gallery.photo-count", { total })}</span>
    </span>
  );
}

export function Moments({ stories, images, language, openStory }) {
  const years = new Map();
  for (const story of stories) {
    const year = story.photos[0].takenAt.slice(0, 4);
    if (!years.has(year)) years.set(year, []);
    years.get(year).push(story);
  }

  return (
    <MomentTimeline>
      {Array.from(years, ([year, entries], index) => (
        <section key={year} aria-labelledby={`moments-${year}`}>
          <h2 id={`moments-${year}`}>{year}</h2>
          <YearPhotos
            stories={entries}
            images={images}
            language={language}
            openStory={openStory}
            firstYear={index === 0}
          />
        </section>
      ))}
    </MomentTimeline>
  );
}

function YearPhotos({ stories, images, language, openStory, firstYear }) {
  return (
    <MomentGrid $compact={stories.length <= 3}>
      {stories.map((story, index) => {
        const cover = story.photos[0];
        const image = images[cover.image].full;
        const ratio = image.width / image.height;
        const sizes =
          ratio < 1
            ? "(max-width: 800px) 85vw, 320px"
            : "(max-width: 800px) 92vw, 660px";
        const excerpt =
          story.excerpt?.[language] ||
          story.body?.[language]?.match(/^[^。！？.!?]+[。！？.!?]?/)?.[0];
        return (
          <button
            key={cover.image}
            type="button"
            aria-haspopup="dialog"
            style={{ "--ratio": ratio }}
            className={ratio < 1 ? "portrait" : undefined}
            onClick={openStory(story)}
          >
            <span className="story-cover">
              <picture>
                {image.images.sources.map(({ type, srcSet }) => (
                  <source
                    key={type}
                    type={type}
                    srcSet={srcSet}
                    sizes={sizes}
                  />
                ))}
                <img
                  {...image.images.fallback}
                  sizes={sizes}
                  width={image.width}
                  height={image.height}
                  loading={firstYear && index < 2 ? "eager" : "lazy"}
                  alt=""
                />
              </picture>
              <PhotoCount total={story.photos.length} />
            </span>
            <span className="place">
              <span>
                {story.country && (
                  <RegionFlag
                    code={story.country.code}
                    label={story.country[language]}
                  />
                )}
                {story.title[language]}
              </span>
              <TakenAt value={cover.takenAt} language={language} />
            </span>
            {excerpt && <span className="excerpt">{excerpt}</span>}
          </button>
        );
      })}
    </MomentGrid>
  );
}
