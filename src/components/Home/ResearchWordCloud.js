import React from "react";
import styled from "styled-components";
import { useTranslation } from "gatsby-plugin-react-i18next";
import { areas } from "../Research/areas";

const Cloud = styled.nav`
  margin-top: 30px;
  border-top: 1px solid ${(p) => p.theme.borderColor};
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 10px 20px;
  padding: 30px 3% 0;
  flex-wrap: wrap;
  font: 1rem/1.3 ${(p) => p.theme.secondaryFontFamily};
  a {
    white-space: nowrap;
  }
  a:nth-child(3n + 1) {
    font-size: 1.32em;
    font-weight: 700;
  }
  a:nth-child(3n + 2) {
    font-size: 1.12em;
  }
  a[data-topic="dots"] {
    color: ${(p) => p.theme.accentColor};
  }
  a[data-topic="ions"] {
    color: ${(p) => (p.theme.dark ? "#88d9cf" : "#287475")};
  }
  a:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  @media (max-width: 600px) {
    font-size: 0.86rem;
    gap: 10px 14px;
  }
`;
export default function ResearchWordCloud() {
  const { t } = useTranslation();
  return (
    <Cloud aria-label={t("research.keywords")}>
      {areas.flatMap(({ id }) =>
        t(`research.${id}.words`, { returnObjects: true }).map((word) => (
          <a key={word} data-topic={id} href={`#${id}`}>
            {word}
          </a>
        )),
      )}
    </Cloud>
  );
}
