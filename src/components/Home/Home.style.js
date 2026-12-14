import styled from "styled-components";

export const HomeWrapper = styled.div`
  max-width: 940px;
  margin: auto;
  padding: 52px 0 60px;
  a:hover,
  button:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  @media ${(p) => p.theme.media.tablet} {
    padding: 40px 0;
  }
`;

export const Intro = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 232px;
  align-items: center;
  column-gap: clamp(26px, 5vw, 60px);
  margin-bottom: 48px;
  h1 {
    margin: 0;
    font-size: clamp(2.1rem, 4vw, 3.125rem);
    line-height: 1.25;
    letter-spacing: -0.05em;
  }
  h1 small {
    margin-left: 15px;
    font-size: 0.5em;
    font-weight: 500;
    letter-spacing: 0;
    color: ${(p) => p.theme.mutedColor};
    white-space: nowrap;
  }
  .role {
    margin-top: 9px;
    text-wrap: balance;
    font-size: 1.19rem;
    line-height: 1.45;
    color: ${(p) => p.theme.primaryTextColor};
  }
  .role > a {
    display: block;
    width: fit-content;
    max-width: 100%;
  }
  .portrait {
    grid-area: 1 / 2 / 3 / 3;
    position: relative;
    isolation: isolate;
    display: grid;
    place-items: center;
  }
  .portrait img {
    width: 211px;
    height: 225px;
    border-radius: 18px;
    object-fit: cover;
  }
  .portrait svg {
    position: absolute;
    width: 306px;
    z-index: -1;
    color: ${(p) => (p.theme.dark ? "#526782" : "#b2cbda")};
  }
  .details p {
    text-wrap: pretty;
    font-size: 1.16rem;
    line-height: 1.52;
    margin: 18px 0;
  }
  .contact {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 21px;
    font: 700 1rem ${(p) => p.theme.secondaryFontFamily};
    a {
      display: inline-flex;
      gap: 6px;
      align-items: center;
      min-height: 28px;
    }
    svg {
      font-size: 0.94em;
    }
  }
  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr) 152px;
    .portrait img {
      width: 144px;
      height: 155px;
    }
    .portrait svg {
      width: 200px;
    }
    .details {
      grid-column: 1/-1;
    }
    .portrait {
      grid-area: 1/2;
    }
  }
  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr) 86px;
    column-gap: 10px;
    margin-bottom: 31px;
    h1 {
      font-size: clamp(1.45rem, 7vw, 2rem);
    }
    h1 small {
      font-size: 0.56em;
      margin-left: 8px;
    }
    .role {
      font-size: 0.94rem;
      line-height: 1.35;
      margin-top: 6px;
    }
    .portrait img {
      width: 86px;
      height: 99px;
      border-radius: 10px;
    }
    .portrait svg {
      width: 112px;
    }
    .details p {
      font-size: 1.06rem;
      margin: 20px 0 13px;
    }
    .contact {
      gap: 6px 10px;
      justify-content: space-between;
      font-size: 0.84rem;
    }
    .contact a {
      gap: 4px;
    }
  }
`;

export const SectionHeading = styled.header`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  border-bottom: 1px solid ${(p) => p.theme.borderColor};
  padding-bottom: 12px;
  h2 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
    letter-spacing: -0.035em;
    line-height: 1.3;
  }
  a,
  button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: ${(p) => p.theme.primaryTextColor};
    font: 700 0.95rem ${(p) => p.theme.secondaryFontFamily};
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
  }
  @media (max-width: 600px) {
    h2 {
      font-size: 1.22rem;
    }
    a,
    button {
      font-size: 0.87rem;
    }
    padding-bottom: 9px;
  }
`;

export const SelectedPaper = styled.article`
  display: grid;
  grid-template-columns: 21% minmax(0, 1fr);
  align-items: center;
  gap: 25px;
  padding: 20px 0;
  & + & {
    border-top: 1px solid ${(p) => p.theme.borderColor};
  }
  img {
    display: block;
    width: 100%;
    aspect-ratio: 1.88;
    padding: 7px;
    object-fit: contain;
    border: 1px solid ${(p) => p.theme.borderColor};
    border-radius: 9px;
    background: white;
  }
  h3 {
    margin: 0;
    line-height: 1.45;
    font-size: 1.06rem;
    letter-spacing: -0.018em;
    text-wrap: balance;
  }
  h3 a {
    color: inherit;
  }
  p {
    margin-top: 6px;
    color: ${(p) => (p.theme.dark ? "#c2c9d8" : "#495c70")};
    line-height: 1.45;
  }
  @media (max-width: 620px) {
    display: block;
    padding: 16px 0;
    img {
      width: 32%;
      float: left;
      height: 70px;
      margin: 2px 12px 6px 0;
      padding: 4px;
    }
    h3 {
      font-size: 0.94rem;
      text-wrap: pretty;
    }
    p {
      clear: both;
      padding-top: 4px;
      font-size: 0.95rem;
    }
  }
`;
