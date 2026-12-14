import React, { useState } from "react";
import styled from "styled-components";
import { Link, useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faMagnifyingGlass,
  faTag,
  faBuildingColumns,
} from "@fortawesome/free-solid-svg-icons";
import NoteCard from "./NoteCard";
import ScrollExtras from "@common/ScrollExtras";

const Index = styled.section`
  max-width: 940px;
  margin: auto;
  padding: 40px 0 72px;
  @media ${(p) => p.theme.media.tablet} {
    padding-top: 26px;
  }
  > a {
    font: 700 0.94rem ${(p) => p.theme.secondaryFontFamily};
    display: inline-block;
    margin-bottom: 16px;
  }
  button {
    cursor: pointer;
    background: none;
    border: none;
    padding: 6px 0;
    color: ${(p) => p.theme.primaryTextColor};
    font: 700 0.94rem ${(p) => p.theme.secondaryFontFamily};
  }
  button:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;
const Heading = styled.h1`
  font-size: clamp(1.55rem, 3vw, 1.95rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  margin: 0;
  span {
    font: 700 1.12rem ${(p) => p.theme.secondaryFontFamily};
    color: ${(p) => p.theme.mutedColor};
    vertical-align: middle;
    margin-left: 12px;
  }
`;

const Controls = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) ${(p) =>
      p.$archive ? "240px" : "185px 230px"};
  gap: 12px;
  margin: 20px 0 5px;
  label {
    position: relative;
    min-width: 0;
  }
  svg {
    position: absolute;
    left: 16px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    color: ${(p) => p.theme.primaryTextColor};
    font-size: 0.88rem;
  }
  input,
  select {
    color: ${(p) => p.theme.textColor};
    background: ${(p) => p.theme.secondaryColor};
    border: 1px solid ${(p) => p.theme.borderColor};
    border-radius: 24px;
    font: 400 1rem ${(p) => p.theme.secondaryFontFamily};
    width: 100%;
    height: 44px;
    padding: 0 14px 0 41px;
  }
  input::placeholder {
    color: ${(p) => p.theme.mutedColor};
  }
  select {
    appearance: none;
    font-weight: 700;
    font-size: 0.92rem;
    cursor: pointer;
    padding-right: 30px;
    text-overflow: ellipsis;
  }
  select[data-active="true"] {
    background: ${(p) => (p.theme.dark ? "#414f65" : "#e6f0f6")};
  }
  label:not(:first-child)::after {
    content: "";
    position: absolute;
    width: 6px;
    height: 6px;
    right: 16px;
    top: 16px;
    border: solid ${(p) => p.theme.primaryTextColor};
    border-width: 0 1.5px 1.5px 0;
    transform: rotate(45deg);
    pointer-events: none;
  }
  @media (max-width: 850px) {
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    gap: 9px;
    label:first-child,
    label:nth-child(2):last-child {
      grid-column: 1/-1;
    }
  }
  @media (max-width: 480px) {
    select {
      padding-left: 12px;
      font-size: 0.85rem;
    }
    label:not(:first-child) svg {
      display: none;
    }
  }
`;

const Filter = ({ label, icon, value, onChange, values }) => {
  const counts = new Map();
  for (const name of values) counts.set(name, (counts.get(name) || 0) + 1);
  return (
    <label>
      <FontAwesomeIcon icon={icon} />
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-active={!!value}
      >
        <option value="">{label}</option>
        {[...counts]
          .sort((a, b) => b[1] - a[1])
          .map(([name, count]) => (
            <option key={name} value={name}>
              {name} ({count})
            </option>
          ))}
      </select>
    </label>
  );
};

const NotesIndex = ({ edges, archive, category }) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [institution, setInstitution] = useState("");
  const words = query.toLowerCase().trim().split(/\s+/);
  const notes = edges.map(({ node }) => node);
  const filtered = notes.filter(({ frontmatter: meta, excerpt }) => {
    if (tag && !meta.notetags.includes(tag)) return false;
    if (institution && meta.institution !== institution) return false;
    const haystack = [meta.title, meta.institution, ...meta.notetags, excerpt]
      .join(" ")
      .toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
  const search = t("notes.search-placeholder");
  return (
    <Index>
      {archive && (
        <Link to="/notes/">
          <FontAwesomeIcon icon={faArrowLeft} /> {t("notes.all-notes")}
        </Link>
      )}
      <Heading>
        {archive || t("notes.title")}
        <span aria-live="polite">{filtered.length}</span>
      </Heading>
      <Controls $archive={!!archive}>
        <label>
          <FontAwesomeIcon icon={faMagnifyingGlass} />
          <input
            type="search"
            aria-label={search}
            placeholder={search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {category !== "tag" && (
          <Filter
            label={t("notes.all-tags")}
            icon={faTag}
            value={tag}
            onChange={setTag}
            values={notes.flatMap((n) => n.frontmatter.notetags)}
          />
        )}
        {category !== "institution" && (
          <Filter
            label={t("notes.all-institutions")}
            icon={faBuildingColumns}
            value={institution}
            onChange={setInstitution}
            values={notes.map((n) => n.frontmatter.institution)}
          />
        )}
      </Controls>
      {(query || tag || institution) && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            setTag("");
            setInstitution("");
          }}
        >
          {t("notes.reset")}
        </button>
      )}
      {filtered.length === 0 && <p role="status">{t("notes.no-results")}</p>}
      {filtered.map((node) => (
        <NoteCard key={node.id} node={node} />
      ))}
      <ScrollExtras showProgress={false} />
    </Index>
  );
};
export default NotesIndex;
