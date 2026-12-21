import React, { useState } from "react";
import styled from "styled-components";
import { Link, useI18next, useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { SectionHeading } from "../Home/Home.style";
import { bridgeCoverage } from "../../data/publicationResources";
import InlineNames from "@common/InlineNames";

const List = styled.ul`
  margin: 15px 0 37px;
  font: 1.06rem/1.52 ${(p) => p.theme.secondaryFontFamily};
  li {
    display: grid;
    grid-template-columns: 102px minmax(0, 1fr);
    align-items: baseline;
    gap: 20px;
    margin: 8px 0;
  }
  time {
    color: ${(p) => p.theme.mutedColor};
    font-size: 0.94rem;
    font-variant-numeric: tabular-nums;
  }
  .coverage {
    display: block;
    width: fit-content;
    color: ${(p) => p.theme.mutedColor};
    font-size: 0.85em;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }
  @media (max-width: 600px) {
    margin: 12px 0 30px;
    li {
      font-size: 0.95rem;
      line-height: 1.4;
      grid-template-columns: 74px 1fr;
      gap: 8px;
      margin: 12px 0;
    }
    time {
      font-size: 0.82rem;
    }
  }
`;

const News = () => {
  const { t } = useTranslation();
  const { language } = useI18next();
  const [expanded, setExpanded] = useState(false);
  const items = t("about.news", { returnObjects: true });
  const formatter = new Intl.DateTimeFormat(language, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <section>
      <SectionHeading>
        <h2>{t("home.news")}</h2>
        {items.length > 3 && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="news-list"
            onClick={() => setExpanded(!expanded)}
          >
            {t(expanded ? "common.show-less" : "home.all-news")}
            <FontAwesomeIcon icon={expanded ? faAngleUp : faAngleDown} />
          </button>
        )}
      </SectionHeading>
      <List id="news-list">
        {(expanded ? items : items.slice(0, 3)).map((item) => {
          const [date, ...words] = item.split(" ");
          return (
            <li key={item}>
              <time dateTime={date}>{formatter.format(new Date(date))}</time>
              <span>
                {words
                  .join(" ")
                  .split(/(BRIDGE|ZAP)/)
                  .map((part, i) =>
                    part === "BRIDGE" || part === "ZAP" ? (
                      <Link key={i} to={`/publications/#${part.toLowerCase()}`}>
                        <strong>{part}</strong>
                      </Link>
                    ) : (
                      <InlineNames key={i}>{part}</InlineNames>
                    ),
                  )}
                {item.includes("BRIDGE") && (
                  <a
                    className="coverage"
                    href={bridgeCoverage}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("about.bridge-coverage")}
                  </a>
                )}
              </span>
            </li>
          );
        })}
      </List>
    </section>
  );
};
export default News;
