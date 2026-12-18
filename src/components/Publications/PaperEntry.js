import React, { useEffect, useId, useRef, useState } from "react";
import { Link, useI18next, useTranslation } from "gatsby-plugin-react-i18next";
import { graphql, useStaticQuery } from "gatsby";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faCopy,
  faExpand,
  faFileLines,
  faFilePdf,
  faNewspaper,
} from "@fortawesome/free-solid-svg-icons";
import { bridgeCoverage, zapProject } from "../../data/publicationResources";
import {
  Paper,
  Resources,
  Badge,
  FigureButton,
  Preview,
  Illustration,
  Coverage,
} from "./PaperList.style";

export const paperFields = graphql`
  fragment PaperFields on PublicationsJson {
    kind
    title
    authors
    shortVenue
    figure
    figureNumber
    figureSource
    summary
    summaryZh
    venue
    year
    status
    bibtex
    links {
      href
      label
    }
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

export const Authors = ({ authors, label, collapsible = false }) => {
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
  const id = useId();
  const list = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [overflow, setOverflow] = useState(false);

  useEffect(() => {
    if (!collapsible || expanded) return;
    const node = list.current;
    const measure = () =>
      setOverflow(node.scrollWidth > node.parentElement.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    document.fonts?.addEventListener("loadingdone", measure);
    return () => {
      observer.disconnect();
      document.fonts?.removeEventListener("loadingdone", measure);
    };
  }, [collapsible, expanded, authors]);

  const toggleLabel = t(
    expanded ? "publications.hide-authors" : "publications.show-authors",
  );
  return (
    <div className="byline">
      <p
        ref={list}
        id={id}
        className="authors"
        aria-label={label}
        data-collapsed={collapsible && !expanded}
      >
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
      {overflow && (
        <button
          type="button"
          aria-controls={id}
          aria-expanded={expanded}
          aria-label={toggleLabel}
          title={toggleLabel}
          onClick={() => setExpanded(!expanded)}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path fill="currentColor" d="M3 1 11 6 3 11Z" />
          </svg>
        </button>
      )}
    </div>
  );
};

export const Figure = ({ title, image, source, caption }) => {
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

export const PaperEntry = ({ paper, selected = false }) => {
  const { t } = useTranslation();
  const { language } = useI18next();
  const { title, venue, shortVenue, year, status, links } = paper;
  const Title = selected ? "h3" : "h2";
  const github =
    paper.figure === zapProject.id
      ? `https://github.com/${zapProject.repository}`
      : null;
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
        <Illustration>
          <Figure
            title={paper.title}
            image={`/publications/${paper.figure}.webp`}
            source={paper.figureSource}
            caption={t("publications.figure", { number: paper.figureNumber })}
          />
          {github && (
            <a
              className="star-count"
              href={github + "/stargazers"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("home.projects.stars", { total: zapProject.stars })}
            >
              <FontAwesomeIcon icon={["fab", "github"]} />
              Stars <span>{zapProject.stars}</span>
            </a>
          )}
        </Illustration>
      )}
      <div style={!paper.figure ? { gridColumn: "1 / -1" } : undefined}>
        <Title>
          {selected ? (
            <Link to={`/publications/#${paper.figure}`}>{title}</Link>
          ) : links?.length ? (
            <a href={links[0].href} target="_blank" rel="noopener noreferrer">
              {title || venue}
            </a>
          ) : (
            title || venue
          )}{" "}
          <Badge title={details}>
            {shortVenue || venue} {year}
          </Badge>
        </Title>
        {paper.authors && <Authors authors={paper.authors} collapsible />}
        <Resources>
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={["fab", "github"]} />
              {t("publications.code")}
            </a>
          )}
          {links?.map(({ href, label }, index) => (
            <React.Fragment key={href}>
              {(github || index > 0) && <span aria-hidden="true">/</span>}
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
        {!selected && paper.figure === "bridge" && (
          <Coverage>
            <span>
              <FontAwesomeIcon icon={faNewspaper} />
              {t("publications.featured")}
            </span>
            <a href={bridgeCoverage} target="_blank" rel="noopener noreferrer">
              {t("publications.xinhuanet")}
            </a>
          </Coverage>
        )}
      </div>
    </Paper>
  );
};
