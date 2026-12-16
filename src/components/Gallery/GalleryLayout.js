import React, { useEffect, useMemo, useRef, useState } from "react";
import { useStaticQuery, graphql } from "gatsby";
import { useTranslation } from "gatsby-plugin-react-i18next";
import { GatsbyImage, getImage, getSrc } from "gatsby-plugin-image";
import RegionFlag from "@common/RegionFlag";
import albums from "../../../content/json/photos.json";
import StoryViewer from "./StoryViewer";
import { Moments, MomentHeader, TakenAt, PhotoCount } from "./Moments";
import WorldMap from "./WorldMap";
import { WORLD_VIEW } from "./mapGeometry.mjs";
import {
  PhotosWrapper,
  MapFrame,
  CityList,
  CityAlbum,
  AlbumGrid,
  PhotoCard,
} from "./Gallery.style";

// Camera timestamps use a fixed YYYY-MM-DDTHH:mm format, in local time.
const newestPhotoFirst = (a, b) => b.takenAt.localeCompare(a.takenAt);
const newestStoryFirst = (a, b) => newestPhotoFirst(a.photos[0], b.photos[0]);

// Entries without coordinates can be read in the journal without a map pin.
const locations = albums.map((album) => ({
  ...album,
  stories: album.stories
    .map((story) => ({
      ...story,
      country: album.country,
      photos: [...story.photos].sort(newestPhotoFirst),
    }))
    .sort(newestStoryFirst),
}));
const cities = locations.filter((city) => city.coordinates);
const stories = locations
  .flatMap((album) => album.stories)
  .sort(newestStoryFirst);

export default function Gallery() {
  const [showMap, setShowMap] = useState(false);
  const { t, i18n } = useTranslation();
  const language = i18n.language?.startsWith("zh") ? "zh" : "en";
  const [selection, setSelection] = useState(null);
  const [view, setView] = useState(WORLD_VIEW);
  const [current, setCurrent] = useState(null);
  const [MapInteractionCSS, setMapInteractionCSS] = useState(null);
  const albumHeading = useRef(null);
  const galleryRef = useRef(null);
  const photoOpener = useRef(null);

  useEffect(() => {
    import("react-map-interaction")
      .then((module) => setMapInteractionCSS(() => module.MapInteractionCSS))
      .catch(() => {
        /* The full-size image remains usable without pan/zoom. */
      });
  }, []);

  const data = useStaticQuery(graphql`
    {
      allFile(
        filter: {
          sourceInstanceName: { eq: "images" }
          name: { regex: "/^photo_/" }
        }
      ) {
        edges {
          node {
            base
            childImageSharp {
              thumb: gatsbyImageData(
                layout: CONSTRAINED
                width: 480
                quality: 70
                placeholder: BLURRED
              )
              full: gatsbyImageData(
                layout: CONSTRAINED
                width: 1600
                quality: 85
              )
            }
          }
        }
      }
    }
  `);
  const imageByFilename = useMemo(
    () =>
      Object.fromEntries(
        data.allFile.edges.map(({ node }) => [node.base, node.childImageSharp]),
      ),
    [data],
  );
  const album = selection?.city;
  const selectedCity = album?.slug;
  // A repeated click should recenter the map after manual panning.
  const selectCity = (city) => setSelection({ city });

  useEffect(() => {
    if (selectedCity) {
      albumHeading.current?.focus({ preventScroll: true });
      albumHeading.current?.scrollIntoView({
        block: "nearest",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  }, [selectedCity]);

  const openStory = (story) => (event) => {
    photoOpener.current = event.currentTarget;
    setCurrent(story);
  };

  function stepStory(step) {
    const index = stories.indexOf(current);
    setCurrent(stories[(index + step + stories.length) % stories.length]);
  }

  function closeAlbum() {
    setSelection(null);
    galleryRef.current
      ?.querySelector(`[data-city="${selectedCity}"]`)
      ?.focus({ preventScroll: true });
  }
  return (
    <PhotosWrapper id="photo" ref={galleryRef}>
      <MomentHeader showMap={showMap} setShowMap={setShowMap} />
      {!showMap ? (
        <Moments
          stories={stories}
          images={imageByFilename}
          language={language}
          openStory={openStory}
        />
      ) : (
        <>
          <MapFrame $hasAlbum={Boolean(album)}>
            <WorldMap
              cities={cities}
              cover={(city) =>
                getSrc(imageByFilename[city.stories[0].photos[0].image].thumb)
              }
              language={language}
              selection={selection}
              onSelect={selectCity}
              view={view}
              setView={setView}
            />
            {album && (
              <CityAlbum
                aria-labelledby="city-album-title"
                data-testid="city-album"
                onKeyDown={(event) => {
                  if (event.key === "Escape" && !current) closeAlbum();
                }}
              >
                <div className="album-heading">
                  <div>
                    <p className="album-country">
                      <RegionFlag code={album.country.code} />
                      {album.country[language]}
                    </p>
                    <h2 id="city-album-title" ref={albumHeading} tabIndex={-1}>
                      {album.name[language]}
                    </h2>
                  </div>
                  <button
                    type="button"
                    className="album-close"
                    onClick={closeAlbum}
                    aria-label={t("gallery.close-album")}
                  >
                    ×
                  </button>
                </div>
                <AlbumGrid>
                  {album.stories.map((story) => (
                    <PhotoCard
                      key={story.photos[0].image}
                      type="button"
                      aria-haspopup="dialog"
                      onClick={openStory(story)}
                    >
                      <span className="story-cover">
                        <GatsbyImage
                          loading="eager"
                          image={getImage(
                            imageByFilename[story.photos[0].image].thumb,
                          )}
                          alt=""
                        />
                        <PhotoCount total={story.photos.length} />
                      </span>
                      <span className="map-caption">
                        {story.headline?.[language] || story.title[language]}
                        <TakenAt
                          value={story.photos[0].takenAt}
                          language={language}
                        />
                      </span>
                    </PhotoCard>
                  ))}
                </AlbumGrid>
              </CityAlbum>
            )}
          </MapFrame>
          <CityList aria-label={t("gallery.city-list")}>
            {cities.map((city) => (
              <button
                type="button"
                key={city.slug}
                data-city={city.slug}
                aria-pressed={selectedCity === city.slug}
                aria-controls={album ? "city-album-title" : undefined}
                onClick={() => selectCity(city)}
              >
                <RegionFlag
                  code={city.country.code}
                  label={city.country[language]}
                />
                {city.name[language]}
              </button>
            ))}
          </CityList>
        </>
      )}
      {current && (
        <StoryViewer
          story={current}
          images={imageByFilename}
          language={language}
          onStep={stepStory}
          onClose={() => setCurrent(null)}
          opener={photoOpener}
          Zoom={MapInteractionCSS}
        />
      )}
    </PhotosWrapper>
  );
}
