import React from "react";
import styled from "styled-components";
import { useTranslation } from "gatsby-plugin-react-i18next";
import Tags from "./NotesTags";
import Institutions from "./NotesInstitutions";

const Reading = styled.section`
  max-width: 790px;
  margin: auto;
  padding: 40px 0 72px;
  > h1 {
    font-size: clamp(1.55rem, 3vw, 2rem);
    letter-spacing: -0.03em;
    text-wrap: balance;
    margin: 20px 0 10px;
  }
  > a {
    font: 700 0.95rem ${(p) => p.theme.secondaryFontFamily};
  }
  .markdown-content {
    padding-top: 12px;
    border-top: 1px solid ${(p) => p.theme.borderColor};
    margin: 22px 0 40px;
    p {
      line-height: 1.7;
    }
    a[href$=".pdf"] {
      text-decoration: underline;
      text-underline-offset: 4px;
      text-decoration-color: ${(p) => p.theme.primaryColor};
    }
  }
  aside {
    border-top: 1px solid ${(p) => p.theme.borderColor};
    margin-top: 30px;
    padding-top: 20px;
    display: grid;
    gap: 16px;
  }
  summary {
    cursor: pointer;
    font-weight: 600;
  }
  details > section {
    margin-top: 8px;
  }
  @media ${(p) => p.theme.media.tablet} {
    padding-top: 26px;
    .markdown-content p,
    .markdown-content ul,
    .markdown-content ol {
      font-size: 1.04rem;
    }
  }
`;

const NoteLayout = ({ children, sharerSection }) => {
  const { t } = useTranslation();
  return (
    <Reading>
      {children}
      <aside>
        <details>
          <summary>{t("nav.tags")}</summary>
          <Tags />
        </details>
        <details>
          <summary>{t("nav.institution")}</summary>
          <Institutions />
        </details>
        {sharerSection}
      </aside>
    </Reading>
  );
};
export default NoteLayout;
