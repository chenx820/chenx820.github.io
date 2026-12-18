import styled, { keyframes } from "styled-components";

export const PhotosWrapper = styled.section`
  --selected-bg: ${(p) => (p.theme.dark ? "#414f65" : "#e6f0f6")};
  font-family: ${(p) => p.theme.fontFamily};
  max-width: 940px;
  margin-inline: auto;
  padding-top: 40px;
  @media (max-width: 600px) {
    padding-top: 25px;
  }
  ${(p) => p.theme.spacing.sectionBottom};
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
  button {
    font-family: inherit;
  }
  .story-cover {
    display: block;
    position: relative;
  }
  .photo-count {
    position: absolute;
    top: 10px;
    right: 10px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 9px;
    border-radius: 8px;
    color: white;
    background: rgba(11, 16, 24, 0.7);
    font-size: 0.82rem;
    font-weight: 600;
    line-height: 1.1;
    pointer-events: none;
  }
  button:focus-visible,
  a:focus-visible {
    outline: 3px solid ${(p) => p.theme.accentColor};
    outline-offset: 4px;
  }
`;

export const GalleryHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 26px;
  h1 {
    font-size: clamp(1.6rem, 3vw, 2rem);
    font-weight: 600;
    letter-spacing: -0.035em;
    line-height: 1.22;
    margin: 0;
  }
  [role="group"] {
    display: flex;
    padding: 4px;
    border-radius: 40px;
    background: ${(p) => p.theme.secondaryColor};
    border: 1px solid ${(p) => p.theme.borderColor};
  }
  button {
    display: flex;
    gap: 7px;
    align-items: center;
    background: none;
    color: ${(p) => p.theme.primaryTextColor};
    border: 0;
    border-radius: 32px;
    padding: 10px 17px;
    cursor: pointer;
    font: 600 0.94rem/1.2 ${(p) => p.theme.secondaryFontFamily};
  }
  button[aria-pressed="true"] {
    color: ${(p) => p.theme.textColor};
    background: var(--selected-bg);
  }
  button:hover {
    color: ${(p) => p.theme.textColor};
  }
  @media (max-width: 600px) {
    margin-bottom: 19px;
    button {
      padding: 9px 11px;
      gap: 5px;
      font-size: 0.875rem;
    }
  }
  @media (max-width: 365px) {
    h1 {
      font-size: 1.35rem;
    }
    button {
      padding: 9px 10px;
    }
    svg {
      display: none;
    }
  }
`;

export const MomentTimeline = styled.div`
  --axis: 76px;
  position: relative;
  &::before {
    content: "";
    position: absolute;
    left: var(--axis);
    top: 14px;
    bottom: 0;
    width: 2px;
    background: ${(p) => p.theme.borderColor};
  }
  section {
    display: grid;
    grid-template-columns: var(--axis) minmax(0, 1fr);
    gap: 26px;
  }
  section + section {
    margin-top: 48px;
  }
  h2 {
    position: sticky;
    top: 92px;
    align-self: start;
    margin: 0;
    font-size: 1.25rem;
    line-height: 28px;
    font-weight: 600;
    color: ${(p) => p.theme.primaryTextColor};
  }
  h2::before {
    content: "";
    position: absolute;
    left: var(--axis);
    top: 50%;
    transform: translate(-4px, -50%);
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 0 4px ${(p) => p.theme.bgColor};
  }
  @media (max-width: 800px) {
    --axis: 4px;
    section {
      display: block;
      padding-left: 22px;
    }
    section + section {
      margin-top: 32px;
    }
    h2 {
      position: relative;
      top: auto;
      margin-bottom: 12px;
      font-size: 1.125rem;
    }
    h2::before {
      left: calc(var(--axis) - 22px);
    }
  }
`;

export const MomentGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 32px 18px;
  button {
    padding: 0;
    cursor: zoom-in;
    background: none;
    border: 0;
    border-radius: 10px;
    text-align: left;
    min-width: 0;
    color: inherit;
    font: 1rem/1.46 ${(p) => p.theme.secondaryFontFamily};
    /* Fit up to three landscapes in one row for years with few entries. */
    flex: var(--ratio) 1
      calc(var(--ratio) * ${(p) => (p.$compact ? "20%" : "29%")});
    max-width: calc(var(--ratio) * 480px);
  }
  picture img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 10px;
    transition: opacity 0.18s;
  }
  button:hover picture img {
    opacity: 0.9;
  }
  .place,
  .place > span {
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .place {
    margin-top: 11px;
    font-weight: 600;
    font-size: 0.97rem;
    justify-content: space-between;
    flex-wrap: wrap;
    row-gap: 1px;
  }
  time {
    font-size: 0.85rem;
    font-weight: 400;
    color: ${(p) => p.theme.mutedColor};
  }
  .excerpt {
    margin-top: 4px;
    color: ${(p) => (p.theme.dark ? "#c2c9d8" : "#495c70")};
    font-size: 0.94rem;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    text-wrap: pretty;
  }
  @media (max-width: 800px) {
    gap: 24px 12px;
    button {
      flex-basis: 100%;
      max-width: none;
    }
    button.portrait {
      flex: 1 1 46%;
    }
    .place {
      margin-top: 7px;
      font-size: 0.94rem;
    }
    .excerpt {
      font-size: 0.9rem;
    }
    .portrait .place {
      align-items: flex-start;
      flex-direction: column;
    }
    .portrait .excerpt {
      -webkit-line-clamp: 3;
    }
    picture img {
      border-radius: 7px;
    }
  }
`;

export const MapFrame = styled.div`
  display: grid;
  container-type: inline-size;
  grid-template-columns: minmax(0, 1fr) ${(p) =>
      p.$hasAlbum ? "max(280px, 32%)" : "0px"};
  transition-property: none;
  @media (prefers-reduced-motion: no-preference) {
    transition: grid-template-columns 420ms cubic-bezier(0.4, 0, 0.2, 1);
  }
  border: 1px solid ${(p) => p.theme.borderColor};
  border-radius: 16px;
  overflow: hidden;
  background: ${(p) => p.theme.secondaryColor};
  @media ${(p) => p.theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const MapViewport = styled.div`
  position: relative;
  min-width: 0;
  height: clamp(420px, 46vw, 620px);
  overflow: hidden;
  background: ${(p) =>
    p.theme.dark
      ? "linear-gradient(160deg, #28364b, #1e283e)"
      : "linear-gradient(160deg, #dceff8, #bedfeb)"};
  .map-credit {
    position: absolute;
    left: 12px;
    bottom: 12px;
    font-size: 0.68rem;
    color: ${(p) => p.theme.primaryTextColor};
    background: ${(p) => p.theme.secondaryColor};
    border-radius: 6px;
    padding: 3px 6px;
  }
  @media ${(p) => p.theme.media.tablet} {
    height: clamp(280px, 66vw, 400px);
  }
`;

export const MapCanvas = styled.svg`
  width: 100%;
  height: 100%;
  display: block;
  touch-action: none;
  user-select: none;
  cursor: ${(p) => (p.$dragging ? "grabbing" : "grab")};
  &:focus-visible {
    outline: 3px solid ${(p) => p.theme.accentColor};
    outline-offset: -5px;
  }
  --coast: ${(p) => (p.theme.dark ? "#769ab7" : "#91bbd2")};
  --trees: ${(p) => (p.theme.dark ? "#90bed8" : "#709db7")};
  .ocean-wave {
    fill: none;
    stroke: ${(p) => p.theme.secondaryColor};
    stroke-width: 2;
    stroke-linecap: round;
    opacity: calc(0.55 * var(--texture-opacity));
  }
  .ocean-dot {
    fill: var(--coast);
    opacity: calc(0.5 * var(--texture-opacity));
  }
  .map-shallows,
  .map-beach,
  .map-land {
    stroke-linejoin: round;
    stroke-linecap: round;
    fill-rule: evenodd;
  }
  .map-shallows {
    fill: none;
    stroke: ${(p) => p.theme.primaryColor};
    stroke-width: 12;
    opacity: ${(p) => (p.theme.dark ? 0.09 : 0.35)};
  }
  .map-beach {
    fill: var(--selected-bg);
    stroke: var(--selected-bg);
    stroke-width: 6;
  }
  .map-land {
    fill: url(#gallery-island-grass);
    stroke: var(--coast);
    stroke-width: 1.5;
    paint-order: stroke fill;
  }
  .grass-base {
    fill: ${(p) => (p.theme.dark ? "#455e78" : p.theme.bgColor)};
  }
  .grass-texture {
    fill: var(--coast);
    opacity: calc(0.14 * var(--texture-opacity));
  }
  .detail-shadow,
  .marker-ground {
    fill: ${(p) => p.theme.onPrimaryColor};
    opacity: 0.18;
    pointer-events: none;
  }
  .tree-trunk {
    fill: ${(p) => p.theme.mutedColor};
  }
  .tree-crown,
  .cedar-crown {
    fill: var(--trees);
  }
  .tree-highlight,
  .cedar-highlight {
    fill: ${(p) => p.theme.primaryColor};
  }
  .tree-fruit,
  .flower-center {
    fill: #ffac50;
  }
  .flower-stem {
    fill: none;
    stroke: var(--trees);
    stroke-width: 2;
    stroke-linecap: round;
  }
  .flower-petals {
    fill: ${(p) => p.theme.pastelPurple};
  }
  .shell-body,
  .shell-foot,
  .shell-ribs {
    fill: ${(p) => p.theme.pastelPink};
    stroke: ${(p) => p.theme.accentColor};
    stroke-width: 1.3;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
  .shell-ribs {
    fill: none;
  }
  .island-fish {
    fill: var(--trees);
    opacity: 0.7;
  }
  .island-fish circle {
    fill: ${(p) => p.theme.bgColor};
  }
  .map-marker {
    cursor: pointer;
    outline: none;
  }
  .marker-hit {
    fill: transparent;
  }
  .marker-halo {
    fill: ${(p) => p.theme.accentColor};
    opacity: 0;
  }
  .marker-frame {
    stroke: ${(p) => p.theme.secondaryColor};
    stroke-width: 3;
    fill: none;
  }
  .map-marker.is-active .marker-frame {
    stroke: ${(p) => p.theme.accentColor};
  }
  .marker-count {
    fill: ${(p) => p.theme.primaryTextColor};
    stroke: ${(p) => p.theme.secondaryColor};
    stroke-width: 1.5;
  }
  .marker-number {
    fill: ${(p) => p.theme.secondaryColor};
    font-family: ${(p) => p.theme.fontFamily};
    font-size: 11px;
    font-weight: 600;
    pointer-events: none;
  }
  .marker-label {
    fill: ${(p) => p.theme.textColor};
    stroke: ${(p) => p.theme.secondaryColor};
    paint-order: stroke;
    stroke-width: 5px;
    stroke-linejoin: round;
    font-family: ${(p) => p.theme.fontFamily};
    font-size: 12px;
    font-weight: 600;
    pointer-events: none;
  }
  .map-marker:hover .marker-halo,
  .map-marker:focus-visible .marker-halo,
  .map-marker.is-active .marker-halo {
    opacity: 0.4;
  }
  .map-marker:focus-visible .marker-halo {
    stroke: ${(p) => p.theme.textColor};
    stroke-width: 2;
    stroke-dasharray: 3 3;
  }
`;

export const MapControls = styled.div`
  position: absolute;
  right: 16px;
  bottom: 30px;
  display: flex;
  border: 1px solid ${(p) => p.theme.borderColor};
  border-radius: 24px;
  background: ${(p) => p.theme.secondaryColor};
  box-shadow: ${(p) => p.theme.shadowSmall};
  @media ${(p) => p.theme.media.mobile} {
    right: 10px;
    bottom: 38px;
  }
  button {
    min-width: 44px;
    height: 44px;
    padding: 0 12px;
    background: transparent;
    color: ${(p) => p.theme.primaryTextColor};
    border: 0;
    border-right: 1px solid ${(p) => p.theme.borderColor};
    font-size: 1.3rem;
    cursor: pointer;
  }
  button:last-child {
    border-right: 0;
  }
  button:disabled {
    opacity: 0.3;
    cursor: default;
  }
  button:first-child {
    border-radius: 22px 0 0 22px;
  }
  button:not(:disabled):hover {
    background: var(--selected-bg);
    color: ${(p) => p.theme.textColor};
  }
  .map-reset {
    border-radius: 0 22px 22px 0;
    font-size: 0.78rem;
    font-weight: 600;
  }
`;

export const CityList = styled.nav`
  overflow-anchor: none;
  margin-top: 20px;
  padding-bottom: 32px;
  display: flex;
  gap: 10px 8px;
  flex-wrap: wrap;
  button {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 9px;
    min-height: 42px;
    border: 1px solid ${(p) => p.theme.borderColor};
    border-radius: 100px;
    background: ${(p) => p.theme.secondaryColor};
    color: ${(p) => p.theme.primaryTextColor};
    font: 600 0.85rem ${(p) => p.theme.secondaryFontFamily};
    cursor: pointer;
    transition: background 0.15s;
  }
  button:hover {
    border-color: ${(p) => p.theme.primaryTextColor};
  }
  button[aria-pressed="true"] {
    background: var(--selected-bg);
    color: ${(p) => p.theme.textColor};
    border-color: ${(p) => p.theme.primaryTextColor};
  }
`;

const showAlbum = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const CityAlbum = styled.aside`
  width: max(280px, 32cqw);
  @media (prefers-reduced-motion: no-preference) {
    animation: ${showAlbum} 350ms ease-out;
  }
  color: ${(p) => p.theme.primaryTextColor};
  background: ${(p) => p.theme.secondaryColor};
  min-width: 0;
  height: clamp(420px, 46vw, 620px);
  box-sizing: border-box;
  overflow-y: auto;
  overscroll-behavior: contain;
  border-left: 1px solid ${(p) => p.theme.borderColor};
  padding: 24px;
  .album-heading {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 22px;
  }
  .album-country {
    display: flex;
    align-items: center;
    gap: 0.55em;
    margin: 0 0 8px;
    color: ${(p) => p.theme.primaryTextColor};
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  h2 {
    font-size: 1.35rem;
    line-height: 1.35;
    margin: 0;
    letter-spacing: -0.03em;
    scroll-margin-top: 90px;
  }
  h2:focus {
    outline: none;
  }
  .album-close {
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    border: 1px solid ${(p) => p.theme.borderColor};
    border-radius: 50%;
    background: transparent;
    color: ${(p) => p.theme.primaryTextColor};
    cursor: pointer;
    font-size: 1.4rem;
  }
  @media ${(p) => p.theme.media.tablet} {
    width: auto;
    height: auto;
    max-height: 440px;
    border-left: 0;
    border-top: 1px solid ${(p) => p.theme.borderColor};
    padding: 20px;
  }
`;

export const AlbumGrid = styled.div`
  display: grid;
  gap: 20px;
  @media ${(p) => p.theme.media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  @media ${(p) => p.theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const PhotoCard = styled.button`
  display: block;
  width: 100%;
  padding: 7px 7px 12px;
  border-radius: 14px;
  text-align: left;
  background: ${(p) => p.theme.bgColor};
  color: ${(p) => p.theme.textColor};
  border: 1px solid ${(p) => p.theme.borderColor};
  cursor: pointer;
  .gatsby-image-wrapper {
    width: 100%;
    aspect-ratio: 4 / 3;
    border-radius: 10px;
    transition: opacity 0.2s;
  }
  &:hover .gatsby-image-wrapper {
    opacity: 0.85;
  }
  .map-caption {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 3px 12px;
    padding: 10px 5px 0;
    font: 600 0.9rem/1.5 ${(p) => p.theme.secondaryFontFamily};
    time {
      color: ${(p) => p.theme.mutedColor};
      font-size: 0.8rem;
      font-weight: 400;
    }
  }
`;

export const Lightbox = styled.dialog`
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-height: none;
  max-width: none;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  color: #f8f9fc;
  background: #101620;
  &[open] {
    display: flex;
    flex-direction: column;
  }
  .viewer-controls {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px clamp(12px, 3vw, 48px);
    border-bottom: 1px solid #ffffff24;
    font: 600 1rem ${(p) => p.theme.secondaryFontFamily};
  }
  .viewer-place {
    margin-right: auto;
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .viewer-count {
    font-size: 0.86rem;
    color: #c6d2e0;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  button {
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    padding: 0;
    color: inherit;
    border: none;
    border-radius: 50%;
    background: none;
    cursor: pointer;
  }
  button:hover,
  button:focus-visible {
    background: #ffffff1c;
  }
  .viewer-controls button:focus-visible {
    outline-offset: -2px;
  }
  .viewer-close {
    margin-left: 16px;
    font-size: 1.2rem;
    background: #ffffff10;
  }
  .viewer-body {
    min-height: 0;
    flex: 1;
    display: grid;
    grid-template-columns: minmax(0, 1fr) clamp(350px, 34vw, 560px);
    grid-template-rows: minmax(0, 1fr);
  }
  .viewer-album {
    display: flex;
    flex-direction: column;
    background: #0b1018;
    min-width: 0;
    min-height: 0;
  }
  .photo-caption {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    padding: 0 clamp(12px, 2vw, 40px) 10px;
    gap: 6px 16px;
    font-size: 0.94rem;
    line-height: 1.5;
  }
  .photo-caption time {
    font-size: 0.87rem;
    color: #b8cce0;
    font-variant-numeric: tabular-nums;
  }
  .viewer-count {
    margin-left: auto;
  }
  .photo-controls {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    padding: 0 8px 16px;
  }
  .thumbnails {
    position: relative;
    display: flex;
    gap: 6px;
    padding: 6px;
    overflow-x: auto;
    scrollbar-width: thin;
    scrollbar-color: #657283 transparent;
  }
  .thumbnails button {
    width: 68px;
    height: 52px;
    border-radius: 7px;
    border: 2px solid transparent;
    opacity: 0.65;
    overflow: hidden;
  }
  .thumbnails button:hover,
  .thumbnails button[aria-pressed="true"] {
    opacity: 1;
  }
  .thumbnails button[aria-pressed="true"] {
    border-color: #fff;
  }
  .thumbnails img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .viewer-image {
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: hidden;
  }
  /* The zoom library wraps the stage in a viewport and a transform layer. */
  .viewer-image > div,
  .viewer-image > div > div,
  .viewer-image > div > div > div,
  .lightbox__stage {
    height: 100%;
    width: 100%;
  }
  .lightbox__stage {
    display: grid;
    place-items: center;
    padding: clamp(12px, 2vw, 40px);
  }
  .lightbox__image {
    width: 100%;
    height: 100%;
    min-height: 0;
    min-width: 0;
    object-fit: contain;
    user-select: none;
  }
  @media (max-width: 800px) {
    .viewer-controls {
      gap: 1px;
      font-size: 0.9rem;
      padding: 6px 8px 6px 14px;
    }
    .viewer-place {
      gap: 6px;
    }
    .viewer-count {
      font-size: 0.8rem;
    }
    .viewer-close {
      margin-left: 4px;
    }
    .viewer-body {
      display: block;
      overflow-y: auto;
      overscroll-behavior: contain;
    }
    .viewer-album {
      display: block;
    }
    .multiple .viewer-image {
      height: min(100vw, 46dvh);
    }
    .photo-caption {
      padding: 12px 6% 4px;
      gap: 3px 12px;
      font-size: 0.875rem;
    }
    .photo-caption > span:first-of-type {
      flex: 1;
    }
    .photo-controls {
      padding-bottom: 8px;
    }
    .viewer-image {
      aspect-ratio: var(--image-ratio);
      width: 100%;
      max-height: 58dvh;
    }
    .lightbox__stage {
      padding: 0;
    }
  }
`;

export const LightboxCaption = styled.article`
  overflow-y: auto;
  padding: clamp(24px, 3vw, 56px);
  margin-block: auto;
  max-height: 100%;
  outline-offset: -3px;
  time {
    color: #b8cce0;
    font: 0.95rem ${(p) => p.theme.secondaryFontFamily};
    font-variant-numeric: tabular-nums;
  }
  h2 {
    margin: 12px 0 24px;
    color: inherit;
    font-size: clamp(1.35rem, 1.9vw, 1.75rem);
    line-height: 1.4;
    letter-spacing: -0.02em;
  }
  p {
    color: #e0e6ef;
    margin-top: 1em;
    font-size: 1.06rem;
    line-height: 1.7;
    text-wrap: pretty;
  }
  @media (max-width: 800px) {
    overflow: visible;
    max-height: none;
    padding: 24px 6% 54px;
  }
`;
