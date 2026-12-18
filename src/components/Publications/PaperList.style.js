import styled from "styled-components";

export const Heading = styled.header`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;

  @media (max-width: 420px) {
    gap: 6px;
    a {
      font-size: 0.82rem;
    }
  }
  h1 {
    margin: 0;
    font-size: clamp(1.55rem, 3vw, 1.95rem);
    font-weight: 600;
    letter-spacing: -0.035em;
  }
  a {
    font: 600 0.94rem ${(p) => p.theme.secondaryFontFamily};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

export const Legend = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 10px 24px;
  margin: 14px 0 18px;
  font-size: 0.875rem;
  font-weight: 600;

  li {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  svg {
    width: 26px;
    height: 26px;
    color: ${(p) => (p.theme.dark ? "#f1f3f7" : "#191c21")};
    background: ${(p) => (p.theme.dark ? "#393e50" : "#eee")};
    border-radius: 50%;
  }
  @media ${(p) => p.theme.media.tablet} {
    gap: 8px 14px;
    font-size: 0.8125rem;
    li {
      gap: 5px;
    }
    svg {
      width: 23px;
      height: 23px;
    }
  }
  @media (max-width: 378px) {
    gap: 8px;
    justify-content: space-between;
    font-size: 0.76rem;
    line-height: 1.25;
    li {
      flex: 1;
      flex-direction: column;
      text-align: center;
      text-wrap: balance;
    }
  }
`;

export const Filters = styled.div`
  display: flex;
  width: fit-content;
  max-width: 100%;
  padding: 4px;
  border-radius: 28px;
  background: ${(p) => p.theme.secondaryColor};
  border: 1px solid ${(p) => p.theme.borderColor};
  box-shadow: 0 3px 9px #1d40500a;
  font: 600 0.94rem ${(p) => p.theme.secondaryFontFamily};

  button {
    padding: 0 18px;
    min-height: 37px;
    border: 0;
    border-radius: 24px;
    background: none;
    color: ${(p) => p.theme.primaryTextColor};
    cursor: pointer;
    white-space: nowrap;
    font: inherit;
  }
  button:hover {
    color: ${(p) => p.theme.textColor};
    background: ${(p) => p.theme.bgColor};
  }
  button[aria-pressed="true"] {
    background: ${(p) => (p.theme.dark ? "#414f65" : "#e6f0f6")};
    color: ${(p) => p.theme.textColor};
    box-shadow: 0 1px 4px #2038491a;
  }
  span {
    margin-left: 9px;
    font-size: 0.75em;
    vertical-align: 2px;
  }
  @media (max-width: 560px) {
    width: 100%;
    font-size: 0.84rem;
    button {
      flex: 1;
      padding: 0 4px;
    }
    span {
      margin-left: 4px;
    }
  }
  @media (max-width: 370px) {
    span {
      display: none;
    }
    font-size: 0.79rem;
  }
`;

export const Paper = styled.article`
  --ink: ${(p) => (p.theme.dark ? p.theme.textColor : "#1e2c39")};
  --copy: ${(p) => (p.theme.dark ? "#c2c9d8" : "#515e6b")};
  --link: ${(p) => (p.theme.dark ? p.theme.primaryTextColor : "#215c86")};
  display: grid;
  grid-template-columns: 23% minmax(0, 1fr);
  align-items: start;
  gap: clamp(18px, 2.6vw, 27px);
  padding: 26px 0;
  scroll-margin-top: 70px;
  & + & {
    border-top: 1px solid ${(p) => p.theme.borderColor};
  }
  > div > :is(h2, h3) {
    color: var(--ink);
    text-wrap: balance;
    font-size: clamp(1.13rem, 1.85vw, 1.25rem);
    font-weight: 600;
    letter-spacing: -0.022em;
    line-height: 1.36;
    margin: 0;
  }
  > div > :is(h2, h3) a {
    color: inherit;
  }
  > div > :is(h2, h3) a:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  > div > p {
    margin-top: 7px;
    line-height: 1.55;
    font-size: 1.04rem;
    color: var(--copy);
  }
  .byline {
    display: flex;
    align-items: flex-start;
    margin: 7px 0 5px;
  }
  .authors {
    flex: 1;
    min-width: 0;
    font-size: 0.97rem;
    line-height: 1.6;
    color: var(--copy);
  }
  .authors[data-collapsed="true"] {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  @media (scripting: none) {
    .authors[data-collapsed="true"] {
      white-space: normal;
    }
  }
  .authors span {
    white-space: nowrap;
  }
  .byline button {
    display: grid;
    place-items: center;
    flex: 0 0 28px;
    height: 25px;
    padding: 0;
    background: none;
    border: 0;
    cursor: pointer;
    color: var(--ink);
  }
  .byline button:hover {
    color: var(--link);
  }
  .byline button[aria-expanded="true"] svg {
    transform: rotate(90deg);
  }
  .author-avatar {
    margin-right: 5px;
    vertical-align: -3px;
    border-radius: 50%;
  }
  strong,
  strong ~ sup {
    color: var(--ink);
    font-weight: 600;
  }
  sup {
    font-family: Arial, sans-serif;
    font-size: 0.84em;
    top: -0.25em;
  }
  @media (max-width: 620px) {
    grid-template-columns: 31% minmax(0, 1fr);
    gap: 6px 14px;
    padding: 20px 0;
    > div {
      display: contents;
    }
    > div > * {
      grid-column: 1 / -1;
    }
    > div > :is(h2, h3) {
      grid-column: 2;
      text-wrap: pretty;
      font-size: 1rem;
      line-height: 1.36;
    }
    > div:only-child > :is(h2, h3) {
      grid-column: 1 / -1;
    }
    .byline,
    > div > p {
      margin: 0;
    }
    .authors {
      font-size: 0.91rem;
    }
    > div > p {
      font-size: 0.96rem;
    }
  }
`;

export const Illustration = styled.figure`
  margin: 0;
  display: grid;
  justify-items: center;
  gap: 8px;
  min-width: 0;
  .star-count {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: var(--ink);
    font: 500 0.8rem/1.75 ${(p) => p.theme.secondaryFontFamily};
    background: ${(p) => (p.theme.dark ? "#353c50" : "#eef0f2")};
    border-radius: 5px;
    padding-left: 7px;
    overflow: hidden;
  }
  .star-count span {
    border-left: 1px solid ${(p) => (p.theme.dark ? "#51596a" : "#d7dce1")};
    padding: 0 7px;
    font-variant-numeric: tabular-nums;
  }
  .star-count:hover {
    color: var(--link);
    text-decoration: none;
    box-shadow: 0 0 0 1px currentColor;
  }
  @media (max-width: 620px) {
    gap: 5px;
    .star-count {
      font-size: 0.7rem;
      gap: 3px;
      padding-left: 5px;
    }
    .star-count span {
      padding: 0 5px;
    }
  }
`;

export const Coverage = styled.footer`
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin-top: 11px;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--copy);
  span {
    font-weight: 600;
  }
  svg {
    margin-right: 7px;
    font-size: 0.91em;
  }
  a {
    color: var(--link);
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, currentColor 45%, transparent);
    text-underline-offset: 4px;
  }
  a:hover {
    text-decoration-color: currentColor;
  }
  @media (max-width: 620px) {
    margin-top: 2px;
    font-size: 0.9rem;
  }
`;

export const FigureButton = styled.button`
  position: relative;
  border-radius: 12px;
  border: 1px solid ${(p) => p.theme.borderColor};
  background: white;
  width: 100%;
  margin: 2px 0 0;
  padding: 3px;
  cursor: zoom-in;
  aspect-ratio: 1.55;
  overflow: hidden;
  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  svg {
    position: absolute;
    right: 5px;
    top: 5px;
    color: #35617e;
    opacity: 0;
  }
  &:hover,
  &:focus-visible {
    border-color: ${(p) => p.theme.primaryTextColor};
    svg {
      opacity: 1;
    }
  }
  @media (max-width: 620px) {
    padding: 3px;
    border-radius: 8px;
  }
`;

export const Preview = styled.dialog`
  width: min(94vw, 1160px);
  background: white;
  color: #293e52;
  border: 0;
  border-radius: 14px;
  padding: 16px 24px;
  &::backdrop {
    background: #0a152bb3;
  }
  img {
    display: block;
    width: 100%;
    max-height: 70vh;
    object-fit: contain;
  }
  footer {
    display: flex;
    gap: 12px;
    justify-content: space-between;
    flex-wrap: wrap;
    margin-top: 16px;
    font: 600 0.94rem ${(p) => p.theme.secondaryFontFamily};
  }
  a {
    color: #35617e;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  @media (max-width: 620px) {
    padding: 12px;
  }
  button {
    float: right;
    border: 0;
    background: none;
    font-size: 1.6rem;
    cursor: pointer;
    padding: 6px 12px;
  }
  h3 {
    margin: 8px 48px 8px 0;
    font-size: 1rem;
    color: inherit;
  }
`;

export const Badge = styled.span`
  display: inline-block;
  vertical-align: 2px;
  color: var(--copy);
  border: 1px solid ${(p) => p.theme.borderColor};
  font: 600 0.78rem/1.5 ${(p) => p.theme.secondaryFontFamily};
  letter-spacing: 0;
  white-space: nowrap;
  padding: 1px 9px;
  border-radius: 16px;
`;

export const Resources = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0 7px;
  font: 450 1.025rem/1.65 ${(p) => p.theme.secondaryFontFamily};
  a,
  button {
    color: var(--link);
    white-space: nowrap;
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, currentColor 45%, transparent);
    text-underline-offset: 4px;
  }
  a:hover,
  button:hover {
    color: ${(p) => p.theme.textColor};
    text-decoration-color: currentColor;
  }
  button {
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    font: inherit;
  }
  span,
  time {
    font-weight: 400;
    color: ${(p) => p.theme.mutedColor};
  }
  time {
    font-size: 0.94em;
    font-variant-numeric: tabular-nums;
  }
  svg {
    font-size: 0.86em;
    margin-right: 6px;
  }
  @media (max-width: 620px) {
    font-size: 0.93rem;
    gap: 0 5px;
  }
`;
