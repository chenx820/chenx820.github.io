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
  grid-template-columns: minmax(210px, 23%) minmax(0, 1fr);
  align-items: center;
  column-gap: clamp(24px, 3.5vw, 38px);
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
  .profile {
    grid-area: 1 / 1 / 3 / 2;
  }
  .portrait {
    display: block;
    width: 100%;
    aspect-ratio: 211 / 225;
    border-radius: 18px;
    object-fit: cover;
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
    font: 600 1rem ${(p) => p.theme.secondaryFontFamily};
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
  @media (min-width: 901px) {
    .details p:last-child {
      margin-bottom: 0;
    }
    .contact {
      margin-top: 10px;
      justify-content: space-between;
      flex-wrap: nowrap;
      gap: 0;
      font-size: 1.0625rem;
    }
    .contact a {
      position: relative;
      justify-content: center;
      min-width: 36px;
      min-height: 38px;
    }
    .contact svg {
      font-size: 1.25rem;
    }
    .contact .cv svg {
      display: none;
    }
    .contact span {
      position: absolute;
      top: 100%;
      white-space: nowrap;
      font-size: 0.8125rem;
      font-weight: 500;
      pointer-events: none;
      opacity: 0;
    }
    .contact a:focus-visible span,
    .contact:not(:has(a:focus-visible)) a:hover span {
      opacity: 1;
    }
  }
  @media (max-width: 900px) {
    grid-template-columns: 144px minmax(0, 1fr);
    .profile {
      display: contents;
    }
    .portrait {
      grid-area: 1 / 1;
      height: 155px;
    }
    .details,
    .contact {
      grid-column: 1/-1;
    }
  }
  @media (max-width: 600px) {
    grid-template-columns: 86px minmax(0, 1fr);
    column-gap: 18px;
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
    .portrait {
      height: 99px;
      border-radius: 10px;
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
    font: 600 0.95rem ${(p) => p.theme.secondaryFontFamily};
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
