import React, { useState } from "react";
import { useTranslation } from "gatsby-plugin-react-i18next";
import styled from "styled-components";
import { PaperEntry, Authors, Figure } from "./PaperEntry";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faFileLines,
  faFilePdf,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";
import {
  Heading,
  Legend,
  Filters,
  Paper,
  Resources,
  Badge,
} from "./PaperList.style";

const PublicationsWrapper = styled.section`
  max-width: 940px;
  margin: auto;
  padding: 40px 0;
  @media ${(p) => p.theme.media.tablet} {
    padding-top: 26px;
  }
`;

const PublicationSection = styled.section`
  & + & {
    /* Keep section headings below the fixed navbar on direct hash links. */
    padding-top: 80px;
  }
  &:last-child {
    margin-bottom: 72px;
  }
`;

const SectionHeading = styled.h2`
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 14px;
  font-size: 1.35rem;

  &:after {
    content: "";
    flex: 1;
    height: 1px;
    background: ${(props) =>
      props.theme.dark ? "rgba(255, 255, 255, 0.16)" : "#dfe4f2"};
  }
`;

const markers = {
  equal: "M13 6v14M8 11h10",
  corresponding: "M13 6v14M7 9.5l12 7M7 16.5l12-7",
};

const AuthorLegend = () => {
  const { t } = useTranslation();
  return (
    <Legend>
      {Object.entries(markers).map(([key, path]) => (
        <li key={key}>
          <svg viewBox="0 0 26 26" aria-hidden="true">
            <path
              d={path}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          {t(`publications.${key}`)}
        </li>
      ))}
    </Legend>
  );
};

const PatentEntry = ({ patent }) => {
  const { t } = useTranslation();
  const {
    title,
    number,
    status,
    inventor,
    date,
    links,
    figurePage,
    figureNumber,
  } = patent;
  const hasFigure = figurePage && links.file;
  return (
    <Paper id={number}>
      {hasFigure && (
        <Figure
          title={title}
          image={`/patents/${number}.jpg`}
          source={`${links.file}#page=${figurePage}`}
          caption={t("patents.figure", { number: figureNumber })}
        />
      )}
      <div style={!hasFigure ? { gridColumn: "1 / -1" } : undefined}>
        <h3>
          <a href={links.src} target="_blank" rel="noopener noreferrer">
            {title}
          </a>{" "}
          <Badge>{status}</Badge>
        </h3>
        <Authors authors={inventor} label={t("patents.inventors")} />
        <Resources>
          <a
            href={links.src}
            target="_blank"
            rel="noopener noreferrer"
            title={
              links.src.startsWith("https://patents.google.com/")
                ? "Google Patents"
                : undefined
            }
          >
            <FontAwesomeIcon icon={faFileLines} />
            {number.replace(/^(CN\d+)[AB]$/, "$1")}
          </a>
          {links.file && (
            <>
              <span aria-hidden="true">/</span>
              <a href={links.file} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faFilePdf} />
                {patent.applicationPdf ? t("patents.application-pdf") : "PDF"}
              </a>
            </>
          )}
          <time>{date}</time>
        </Resources>
        {patent.summary && <p>{patent.summary}</p>}
      </div>
    </Paper>
  );
};

const PatentList = ({ patents }) => {
  const { t } = useTranslation();
  const [platform, setPlatform] = useState("");
  const groups = new Map([["", patents]]);
  for (const patent of patents) {
    if (!groups.has(patent.platform)) groups.set(patent.platform, []);
    groups.get(patent.platform).push(patent);
  }

  return (
    <PublicationSection id="patents">
      <SectionHeading>{t("publications.patents")}</SectionHeading>
      <Filters role="group" aria-label={t("patents.filter")}>
        {Array.from(groups, ([key, entries]) => (
          <button
            key={key}
            type="button"
            aria-pressed={platform === key}
            onClick={() => setPlatform(key)}
          >
            {key ? t(`patents.${key}`) : t("publications.all")}
            <span>{entries.length}</span>
          </button>
        ))}
      </Filters>
      <div aria-live="polite">
        {groups.get(platform).map((patent) => (
          <PatentEntry key={patent.number} patent={patent} />
        ))}
      </div>
    </PublicationSection>
  );
};

const Publications = ({ papers, patents }) => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("all");
  const articles = papers.filter(({ kind }) => kind !== "talk");
  const talks = papers.filter(({ kind }) => kind === "talk");
  const groups = {
    all: articles,
    journal: articles.filter(({ kind }) => kind === "journal"),
    conference: articles.filter(({ kind }) => kind === "conference"),
    preprints: articles.filter(({ kind }) => kind === "preprint"),
  };

  return (
    <PublicationsWrapper>
      <Heading>
        <h1>{t("publications.title")}</h1>
        <a
          href="https://scholar.google.com/citations?user=3hd6xq4AAAAJ"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon icon={faGraduationCap} /> Google Scholar{" "}
          <FontAwesomeIcon size="xs" icon={faArrowUpRightFromSquare} />
        </a>
      </Heading>
      <AuthorLegend />
      <Filters role="group" aria-label={t("publications.filter")}>
        {Object.entries(groups).map(
          ([kind, entries]) =>
            entries.length > 0 && (
              <button
                key={kind}
                type="button"
                aria-pressed={filter === kind}
                onClick={() => setFilter(kind)}
              >
                {t(`publications.${kind}`)}
                <span>{entries.length}</span>
              </button>
            ),
        )}
      </Filters>
      <PublicationSection aria-live="polite">
        {groups[filter].map((paper) => (
          <PaperEntry key={paper.title} paper={paper} />
        ))}
      </PublicationSection>

      {patents.length > 0 && (
        <PatentList key={t("publications.patents")} patents={patents} />
      )}

      {talks.length > 0 && (
        <PublicationSection>
          <SectionHeading>{t("publications.talks")}</SectionHeading>
          {talks.map((paper) => (
            <PaperEntry
              key={`${paper.kind}-${paper.title}-${paper.year}`}
              paper={paper}
            />
          ))}
        </PublicationSection>
      )}
    </PublicationsWrapper>
  );
};

export default Publications;
