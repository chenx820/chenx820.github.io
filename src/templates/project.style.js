import styled from "styled-components";

export const InfoTitle = styled.h2`
  font-size: 1.07rem;
  margin: 0 0 8px;
  color: ${(p) => p.theme.primaryTextColor};
`;

export const ResearchWrapper = styled.section`
  margin: 0 auto;
  max-width: 940px;
  padding: 40px 0 60px;
  h1 {
    margin: 16px 0 26px;
    font-size: clamp(1.5rem, 3vw, 2rem);
    letter-spacing: -0.035em;
    line-height: 1.3;
    text-wrap: balance;
  }
  ul {
    margin: 0;
  }
  li {
    line-height: 1.5;
    margin: 5px 0;
  }
  aside {
    margin-bottom: 20px;
  }
  .research__info {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 24px;
    padding-bottom: 20px;
    border-bottom: 1px solid ${(p) => p.theme.borderColor};
  }
  .markdown-content {
    max-width: 760px;
    margin: 25px auto 40px;
  }
  .markdown-content h2 {
    margin-top: 1.3em;
    font-size: 1.35rem;
  }
  .markdown-content h3 {
    font-size: 1.13rem;
  }
  .markdown-content a[href^="https://github.com/"],
  .markdown-content a[href$=".pdf"],
  .markdown-content a[href*=".pdf#"] {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  @media ${(p) => p.theme.media.tablet} {
    padding-top: 26px;
    .research__info {
      grid-template-columns: 1fr;
      gap: 10px;
    }
    .markdown-content p,
    .markdown-content ul,
    .markdown-content ol {
      font-size: 1.04rem;
    }
  }
`;
