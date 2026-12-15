import React, { useRef, useState } from "react";
import { useI18next, useTranslation } from "gatsby-plugin-react-i18next";
import styled from "styled-components";
import { graphql, useStaticQuery } from "gatsby";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faCopy,
  faExpand,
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
  FigureButton,
  Preview,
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

const buildBibtex = (paper) => {
  if (paper.bibtex) return paper.bibtex;

  const cleanAuthors = (paper.authors || "")
    .replace(/[†*]/g, "")
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);

  const firstAuthorLastName =
    cleanAuthors[0]?.split(" ").pop()?.toLowerCase() || "unknown";
  const firstTitleWord =
    (paper.title || "")
      .split(" ")[0]
      ?.replace(/[^a-zA-Z0-9]/g, "")
      .toLowerCase() || "paper";
  const citeKey = `${firstAuthorLastName}${paper.year || ""}${firstTitleWord}`;

  const authorField = cleanAuthors.join(" and ");
  const isArxiv = /arxiv/i.test(paper.venue || "");

  const lines = [];
  if (paper.kind === "journal") {
    lines.push(`@article{${citeKey},`);
    lines.push(`  journal = {${paper.venue}},`);
  } else if (paper.kind === "conference") {
    lines.push(`@inproceedings{${citeKey},`);
    lines.push(`  booktitle = {${paper.venue}},`);
  } else {
    lines.push(`@misc{${citeKey},`);
    if (isArxiv) {
      const arxivId = (paper.venue.match(/arXiv:([\d.]+)/i) || [])[1];
      if (arxivId) {
        lines.push(`  eprint = {${arxivId}},`);
        lines.push(`  archivePrefix = {arXiv},`);
      }
    } else if (paper.venue) {
      lines.push(`  howpublished = {${paper.venue}},`);
    }
  }
  lines.splice(
    1,
    0,
    `  title = {${paper.title}},`,
    `  author = {${authorField}},`,
  );
  if (paper.year) lines.push(`  year = {${paper.year}},`);
  if (paper.status && paper.status !== "Published")
    lines.push(`  note = {${paper.status}},`);
  lines.push("}");
  return lines.join("\n");
};

const BibtexButton = ({ paper }) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildBibtex(paper));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (error) {
      window.prompt(t("publications.manual"), buildBibtex(paper));
    }
  };

  return (
    <button type="button" onClick={handleCopy} aria-live="polite">
      <FontAwesomeIcon icon={faCopy} />
      {copied ? t("common.copied") : t("common.copy-bibtex")}
    </button>
  );
};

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

const Authors = ({ authors, label }) => {
  const { avatar } = useStaticQuery(graphql`
    query PublicationAvatar {
      avatar: file(
        name: { eq: "avatar" }
        sourceInstanceName: { eq: "images" }
      ) {
        childImageSharp {
          resize(width: 40, height: 40) {
            src
          }
        }
      }
    }
  `);
  const { t } = useTranslation();
  const separator = authors.includes("、") ? "、" : ", ";
  return (
    <p className="authors" aria-label={label}>
      {authors.split(separator).map((author, i) => {
        const name = author.replace(/[†*]+$/, "");
        return (
          <React.Fragment key={author}>
            {i > 0 && separator}
            <span>
              {name === "Chen Huang" || name === "黄晨" ? (
                <strong>
                  <img
                    src={avatar.childImageSharp.resize.src}
                    alt=""
                    width={18}
                    height={18}
                    className="author-avatar"
                  />
                  {name}
                </strong>
              ) : (
                name
              )}
              {author.includes("†") && (
                <sup title={t("publications.equal")}>†</sup>
              )}
              {author.includes("*") && (
                <sup title={t("publications.corresponding")}>*</sup>
              )}
            </span>
          </React.Fragment>
        );
      })}
    </p>
  );
};

const Figure = ({ title, image, source, caption }) => {
  const { t } = useTranslation();
  const dialog = useRef(null);
  return (
    <>
      <FigureButton
        type="button"
        aria-label={`${t("publications.expand")} — ${title}`}
        onClick={() => dialog.current.showModal()}
      >
        <img src={image} alt="" />
        <FontAwesomeIcon icon={faExpand} />
      </FigureButton>
      <Preview
        ref={dialog}
        aria-label={title}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <button
          type="button"
          aria-label={t("publications.close")}
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
        <h3>{title}</h3>
        <img src={image} alt={title} />
        <footer>
          <a href={source} target="_blank" rel="noopener noreferrer">
            {caption}{" "}
            <FontAwesomeIcon size="xs" icon={faArrowUpRightFromSquare} />
          </a>
          <a href={image} target="_blank" rel="noopener noreferrer">
            {t("publications.original")}{" "}
            <FontAwesomeIcon size="xs" icon={faExpand} />
          </a>
        </footer>
      </Preview>
    </>
  );
};

const PaperEntry = ({ paper }) => {
  const { t } = useTranslation();
  const { language } = useI18next();
  const { title, venue, shortVenue, year, status, links } = paper;
  const details = [
    venue,
    year,
    status && t(`publications.status.${status}`, status),
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <Paper id={paper.figure}>
      {paper.figure && (
        <Figure
          title={paper.title}
          image={`/publications/${paper.figure}.webp`}
          source={paper.figureSource}
          caption={t("publications.figure", { number: paper.figureNumber })}
        />
      )}
      <div style={!paper.figure ? { gridColumn: "1 / -1" } : undefined}>
        <h2>
          {links?.length ? (
            <a href={links[0].href} target="_blank" rel="noopener noreferrer">
              {title || venue}
            </a>
          ) : (
            title || venue
          )}{" "}
          <Badge title={details}>
            {shortVenue || venue} {year}
          </Badge>
        </h2>
        {paper.authors && <Authors authors={paper.authors} />}
        <Resources>
          {links?.map(({ href, label }, index) => (
            <React.Fragment key={href}>
              {index > 0 && <span aria-hidden="true">/</span>}
              <a href={href} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon
                  icon={label === "PDF" ? faFilePdf : faFileLines}
                />
                {label}
              </a>
            </React.Fragment>
          ))}
          {title && paper.kind !== "talk" && (
            <>
              {!!links?.length && <span aria-hidden="true">/</span>}
              <BibtexButton paper={paper} />
            </>
          )}
        </Resources>
        {paper.summary && (
          <p>{language === "zh" ? paper.summaryZh : paper.summary}</p>
        )}
      </div>
    </Paper>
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
            title="Google Patents"
          >
            <FontAwesomeIcon icon={faFileLines} />
            {number}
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
