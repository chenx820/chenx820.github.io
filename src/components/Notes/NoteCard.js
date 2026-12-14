import React from "react";
import { graphql } from "gatsby";
import { Link, useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faBuildingColumns,
  faFilePdf,
} from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import { getNoteTagSlug } from "./noteTag";

export const noteFields = graphql`
  fragment NoteIndexEntry on MarkdownRemark {
    id
    excerpt
    fields {
      slug
      preview
      pdfLinks
      institutionSlugs
    }
    frontmatter {
      title
      date
      institution
      notetags
    }
  }
`;

const Entry = styled.article`
  display: grid;
  grid-template-columns: 132px minmax(0, 1fr);
  align-items: center;
  gap: 26px;
  padding: 23px 0;

  & + & {
    border-top: 1px solid ${(p) => p.theme.borderColor};
  }
  h2 {
    font-size: 1.15rem;
    letter-spacing: -0.02em;
    margin: 0;
    text-wrap: pretty;
  }
  h2 a {
    color: inherit;
  }
  a:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  header {
    display: flex;
    flex-wrap: wrap;
    gap: 5px 12px;
    justify-content: space-between;
    align-items: baseline;
  }
  header > a {
    font: 700 0.93rem ${(p) => p.theme.secondaryFontFamily};
    white-space: nowrap;
  }
  p {
    margin-top: 8px;
    color: ${(p) => (p.theme.dark ? "#c2c9d8" : "#495c70")};
    line-height: 1.45;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  @media (max-width: 640px) {
    grid-template-columns: 82px minmax(0, 1fr);
    gap: 10px 15px;
    align-items: start;
    padding: 19px 0;
    h2 {
      font-size: 1rem;
    }
    p {
      grid-column: 1/-1;
      margin: 0;
    }
    .body {
      display: contents;
    }
    .head {
      align-self: center;
    }
    .head:only-child,
    .body:first-child .head {
      grid-column: 1/-1;
    }
    header > a {
      order: -1;
      width: 100%;
    }
  }
`;

const Preview = styled(Link)`
  grid-column: 1;
  display: grid;
  place-items: center;
  position: relative;
  padding: 3px 0;
  img,
  &::before {
    grid-area: 1/1;
    width: 76%;
    height: auto;
    aspect-ratio: 0.77;
    object-fit: contain;
    background: white;
    border: 1px solid ${(p) => p.theme.borderColor};
    border-radius: 3px;
    box-shadow: 0 2px 6px #182b4414;
  }
  &::before {
    content: "";
    transform: translateX(5px) rotate(6deg);
    background: ${(p) => (p.theme.dark ? "#48536b" : "#e3edf6")};
  }
  img {
    position: relative;
  }
  &:hover img {
    border-color: ${(p) => p.theme.primaryTextColor};
  }
`;

const Metadata = styled.div`
  display: flex;
  gap: 3px 18px;
  flex-wrap: wrap;
  margin-top: 6px;
  color: ${(p) => p.theme.primaryTextColor};
  font: 400 0.9rem/1.45 ${(p) => p.theme.secondaryFontFamily};
  svg {
    font-size: 0.84em;
    margin-right: 5px;
  }
  @media (max-width: 640px) {
    font-size: 0.85rem;
    gap: 2px 10px;
  }
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px 14px;
  font: 700 0.88rem/1.5 ${(p) => p.theme.secondaryFontFamily};
  margin-top: 8px;
  a::before {
    content: "#";
    color: ${(p) => p.theme.mutedColor};
    margin-right: 2px;
  }
  @media (max-width: 640px) {
    grid-column: 1/-1;
    margin: 0;
  }
`;

export const NoteMetadata = ({ date, institution, institutionSlug }) => {
  const { t, i18n } = useTranslation();
  const formattedDate = new Intl.DateTimeFormat(
    i18n.language === "zh" ? "zh-CN" : "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    },
  ).format(new Date(date));
  return (
    <Metadata>
      <Link to={`/notes/institution/${institutionSlug}/`}>
        <FontAwesomeIcon icon={faBuildingColumns} />
        {institution}
      </Link>
      <time
        dateTime={date}
        aria-label={t("notes.published-on", { date: formattedDate })}
      >
        <FontAwesomeIcon icon={faCalendarDays} />
        {formattedDate}
      </time>
    </Metadata>
  );
};

export const NoteTags = ({ tags }) => {
  const { t } = useTranslation();
  return (
    <Tags>
      {tags.map((tag) => (
        <Link
          key={tag}
          to={`/notes/tags/${getNoteTagSlug(tag)}/`}
          aria-label={t("notes.tag-label", { tag })}
        >
          {tag}
        </Link>
      ))}
    </Tags>
  );
};

const NoteCard = ({ node }) => {
  const { t } = useTranslation();
  const { title, date, institution, notetags } = node.frontmatter;
  const { slug, preview, pdfLinks, institutionSlugs } = node.fields;
  const single = pdfLinks.length === 1;
  return (
    <Entry>
      {preview && (
        <Preview to={slug} tabIndex={-1} aria-hidden="true">
          <img src={preview} alt="" loading="lazy" />
        </Preview>
      )}
      <div
        className="body"
        style={!preview ? { gridColumn: "1 / -1" } : undefined}
      >
        <div className="head">
          <header>
            <h2>
              <Link to={slug}>{title}</Link>
            </h2>
            {single ? (
              <a
                href={pdfLinks[0]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`PDF — ${title}`}
              >
                <FontAwesomeIcon icon={faFilePdf} /> PDF
              </a>
            ) : (
              pdfLinks.length > 1 && (
                <Link to={slug}>
                  <FontAwesomeIcon icon={faFilePdf} />{" "}
                  {t("notes.pdfs", { count: pdfLinks.length })}
                </Link>
              )
            )}
          </header>
          <NoteMetadata
            date={date}
            institution={institution}
            institutionSlug={institutionSlugs[0]}
          />
        </div>
        {node.excerpt && !/^(Download|下载).*PDF/i.test(node.excerpt) && (
          <p>{node.excerpt}</p>
        )}
        <NoteTags tags={notetags} />
      </div>
    </Entry>
  );
};
export default NoteCard;
