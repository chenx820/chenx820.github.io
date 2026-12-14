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
    font: 700 0.94rem ${(p) => p.theme.secondaryFontFamily};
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
  font: 700 0.94rem ${(p) => p.theme.secondaryFontFamily};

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
  display: grid;
  grid-template-columns: 23% minmax(0, 1fr);
  align-items: start;
  gap: 24px;
  padding: 23px 0;
  & + & {
    border-top: 1px solid ${(p) => p.theme.borderColor};
  }

  > div > :is(h2, h3) {
    text-wrap: balance;
    font-size: 1.05rem;
    letter-spacing: -0.018em;
    line-height: 1.5;
    margin: 0;
  }
  > div > :is(h2, h3) a {
    color: inherit;
  }
  > div > :is(h2, h3) a:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  p {
    margin-top: 5px;
    line-height: 1.45;
    color: ${(p) => (p.theme.dark ? "#c2c9d8" : "#495c70")};
  }
  .authors {
    font-size: 0.94rem;
    clear: both;
  }
  .author-avatar {
    margin-right: 4px;
    vertical-align: -4px;
    border-radius: 50%;
  }
  .authors span {
    white-space: nowrap;
  }
  strong,
  sup {
    color: ${(p) => p.theme.textColor};
  }
  sup {
    font-family: Arial, sans-serif;
    font-size: 0.84em;
    top: -0.3em;
  }
  @media ${(p) => p.theme.media.tablet} {
    gap: 16px;
    > div > :is(h2, h3) {
      font-size: 1rem;
    }
  }
  @media (max-width: 620px) {
    display: block;
    padding: 20px 0;
    > div > :is(h2, h3) {
      display: flow-root;
      text-wrap: pretty;
      font-size: 0.94rem;
      line-height: 1.4;
    }
    .authors {
      margin-top: 9px;
    }
  }
`;

export const FigureButton = styled.button`
  position: relative;
  border-radius: 12px;
  border: 1px solid ${(p) => p.theme.borderColor};
  background: white;
  width: 100%;
  margin: 2px 0 0;
  padding: 6px;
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
    float: left;
    width: 32%;
    margin: 3px 13px 6px 0;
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
    font: 700 0.94rem ${(p) => p.theme.secondaryFontFamily};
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
  color: ${(p) => p.theme.primaryTextColor};
  border: 1px solid ${(p) => p.theme.borderColor};
  font: 700 0.76rem/1.5 ${(p) => p.theme.secondaryFontFamily};
  letter-spacing: 0;
  white-space: nowrap;
  padding: 1px 9px;
  border-radius: 16px;
`;

export const Resources = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0 8px;
  margin-top: 3px;
  font: 700 0.94rem/1.8 ${(p) => p.theme.secondaryFontFamily};
  a,
  button {
    color: ${(p) => p.theme.primaryTextColor};
    text-decoration: underline;
    text-decoration-color: ${(p) => p.theme.primaryColor};
    text-underline-offset: 3px;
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
    margin-right: 5px;
  }
`;
