import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "gatsby-plugin-react-i18next";
import { getSrc } from "gatsby-plugin-image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import RegionFlag from "@common/RegionFlag";
import { Lightbox, LightboxCaption } from "./Gallery.style";
import { TakenAt } from "./Moments";

const initialZoom = { scale: 1, translation: { x: 0, y: 0 } };

function MainPhoto({ image, alt, Zoom, onSwipe }) {
  const [zoom, setZoom] = useState(initialZoom);
  const start = useRef(null);
  const stage = (
    <div className="lightbox__stage">
      <img
        className="lightbox__image"
        src={getSrc(image)}
        alt={alt}
        draggable="false"
      />
    </div>
  );

  function finishSwipe(event) {
    const first = start.current;
    start.current = null;
    if (!first || event.touches.length || zoom.scale !== 1) return;
    const last = event.changedTouches[0];
    const dx = last.clientX - first.clientX;
    const dy = last.clientY - first.clientY;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) {
      onSwipe(dx < 0 ? 1 : -1);
    }
  }

  return (
    <div
      className="viewer-image"
      style={{ "--image-ratio": image.width / image.height }}
      onTouchStartCapture={(event) => {
        start.current =
          event.touches.length === 1 && zoom.scale === 1
            ? event.touches[0]
            : null;
      }}
      onTouchEndCapture={finishSwipe}
      onTouchCancel={() => {
        start.current = null;
      }}
    >
      {Zoom ? (
        <Zoom
          minScale={1}
          maxScale={5}
          disablePan={zoom.scale === 1}
          value={zoom}
          onChange={(value) => setZoom(value.scale === 1 ? initialZoom : value)}
        >
          {stage}
        </Zoom>
      ) : (
        stage
      )}
    </div>
  );
}

export default function StoryViewer({
  story,
  images,
  language,
  onStep,
  onClose,
  opener,
  Zoom,
}) {
  const { t } = useTranslation();
  const dialogRef = useRef(null);
  const activeThumb = useRef(null);
  const [index, setIndex] = useState(0);
  const { photos, country } = story;
  const photo = photos[index];
  const multiple = photos.length > 1;
  const sameDay = photos.every(
    (item) => item.takenAt.slice(0, 10) === photos[0].takenAt.slice(0, 10),
  );
  const title = story.title[language];

  useEffect(() => {
    const dialog = dialogRef.current;
    const trigger = opener.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [opener]);

  useEffect(() => {
    const thumb = activeThumb.current;
    if (!thumb) return;
    // Only scroll the strip, leaving the text at the reader's current position.
    const strip = thumb.parentElement;
    strip.scrollLeft =
      thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
  }, [index, story]);

  function stepStory(direction) {
    setIndex(0);
    onStep(direction);
  }
  function stepPhoto(direction) {
    if (!multiple) return stepStory(direction);
    setIndex((i) => (i + direction + photos.length) % photos.length);
  }

  return (
    <Lightbox
      ref={dialogRef}
      aria-labelledby="moment-title"
      data-testid="lightbox"
      onCancel={onClose}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const step = event.shiftKey ? stepStory : stepPhoto;
        step(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div className="viewer-controls">
        <span className="viewer-place">
          {country && (
            <RegionFlag code={country.code} label={country[language]} />
          )}
          {title}
        </span>
        <button
          type="button"
          className="viewer-close"
          onClick={onClose}
          aria-label={t("gallery.close-lightbox")}
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </div>
      <div className="viewer-body" key={photos[0].image}>
        <div className={multiple ? "viewer-album multiple" : "viewer-album"}>
          <MainPhoto
            key={photo.image}
            image={images[photo.image].full}
            alt={photo.caption?.[language] || title}
            Zoom={Zoom}
            onSwipe={stepPhoto}
          />
          {multiple && (
            <>
              <div className="photo-caption" aria-live="polite">
                {sameDay ? (
                  <time dateTime={photo.takenAt}>
                    {photo.takenAt.slice(11)}
                  </time>
                ) : (
                  <TakenAt value={photo.takenAt} language={language} detailed />
                )}
                <span>{photo.caption?.[language]}</span>
                <span className="viewer-count">
                  {index + 1} / {photos.length}
                </span>
              </div>
              <div className="photo-controls">
                <button
                  type="button"
                  onClick={() => stepPhoto(-1)}
                  aria-label={t("gallery.previous-photo")}
                >
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>
                <div className="thumbnails">
                  {photos.map((item, i) => (
                    <button
                      type="button"
                      key={item.image}
                      ref={index === i ? activeThumb : null}
                      aria-pressed={index === i}
                      aria-label={t("gallery.show-photo", { number: i + 1 })}
                      onClick={() => setIndex(i)}
                    >
                      <img src={getSrc(images[item.image].thumb)} alt="" />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => stepPhoto(1)}
                  aria-label={t("gallery.next-photo")}
                >
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </div>
            </>
          )}
        </div>
        <LightboxCaption aria-live="polite" tabIndex={0}>
          <TakenAt
            value={photos[0].takenAt}
            language={language}
            detailed={!multiple}
          />
          <h2 id="moment-title">{story.headline?.[language] || title}</h2>
          {story.body[language].split("\n\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </LightboxCaption>
      </div>
    </Lightbox>
  );
}
