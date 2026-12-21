import React, { useEffect, useRef, useState } from "react";
import styled, { keyframes } from "styled-components";
import { useI18next, useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe, faChevronUp } from "@fortawesome/free-solid-svg-icons";

const snapshot =
  "https://raw.githubusercontent.com/chenx820/chenx820.github.io/visitor-stats/visitors.json";

const Summary = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin-left: auto;
  padding: 4px 0;
  border: 0;
  background: none;
  cursor: pointer;
  color: inherit;
  font: inherit;
  font-size: 0.875rem;
  &:hover,
  &[aria-expanded="true"] {
    color: ${(p) => p.theme.primaryTextColor};
  }
  svg:last-child {
    font-size: 0.67rem;
  }
  &[aria-expanded="true"] svg:last-child {
    transform: rotate(180deg);
  }
  @media (max-width: 860px) {
    flex-basis: 100%;
    order: 1;
    font-size: 0.8rem;
    min-height: 32px;
  }
`;

const rise = keyframes`
  from { opacity: 0; transform: translateY(8px); }
`;

const Details = styled.div`
  position: absolute;
  bottom: calc(100% + 14px);
  right: 0;
  z-index: 10;
  width: 100%;
  max-width: 640px;
  max-height: calc(100vh - 200px);
  max-height: calc(100dvh - 200px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 18px;
  border: 1px solid ${(p) => p.theme.borderColor};
  border-radius: 12px;
  background: ${(p) => p.theme.bgColor};
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
  animation: ${rise} 160ms ease-out;
  @media (max-width: 860px) {
    left: 0;
    margin-inline: auto;
    padding: 14px;
  }
  font-size: 0.84rem;
  text-align: center;
  --land: ${(p) => (p.theme.dark ? "#394153" : "#e0e6eb")};
  --from: ${(p) => (p.theme.dark ? "#476d94" : "#acd9ed")};
  --to: ${(p) => (p.theme.dark ? "#a2e4fc" : "#215680")};
  --scale: linear-gradient(to right, var(--from), var(--to));
  .totals {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 4px 18px;
    margin-bottom: 16px;
    color: ${(p) => p.theme.textColor};
    font-variant-numeric: tabular-nums;
  }
  .distribution {
    display: grid;
    grid-template-columns: 1.85fr 1fr;
    gap: 5%;
    align-items: start;
  }
  figure {
    margin: 0;
    aspect-ratio: 2.23;
    min-width: 0;
  }
  svg {
    width: 100%;
    display: block;
    stroke: ${(p) => p.theme.bgColor};
  }
  [data-region] {
    cursor: pointer;
  }
  [data-selected="true"] {
    stroke: ${(p) => p.theme.textColor};
    stroke-width: 2;
  }
  figcaption {
    margin-top: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 1.5em;
    font-size: 0.84rem;
  }
  figcaption i {
    width: 70px;
    height: 6px;
    background: var(--scale);
  }
  ol {
    max-height: 200px;
    overflow-y: auto;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li button {
    position: relative;
    width: 100%;
    display: flex;
    gap: 8px;
    justify-content: space-between;
    padding: 6px 0;
    text-align: left;
    background: transparent;
    color: inherit;
    font-size: 0.84rem;
    border: 0;
    border-bottom: 2px solid ${(p) => p.theme.borderColor};
    cursor: pointer;
  }
  li button:focus-visible {
    outline-offset: -2px;
  }
  li button::after {
    content: "";
    position: absolute;
    bottom: -2px;
    left: 0;
    width: var(--share);
    height: 2px;
    background: ${(p) => p.theme.primaryTextColor};
  }
  button[aria-pressed="true"] {
    color: ${(p) => p.theme.primaryTextColor};
    font-weight: 600;
  }
  .toggle {
    margin-top: 6px;
    background: none;
    border: 0;
    padding: 5px 0;
    cursor: pointer;
    font: inherit;
    font-size: 0.82rem;
    color: ${(p) => p.theme.primaryTextColor};
  }
  @media (max-width: 700px) {
    .distribution {
      grid-template-columns: 1fr;
      gap: 14px;
    }
    figure {
      max-width: 340px;
      width: 100%;
      margin: auto;
    }
    li button {
      padding: 9px 0;
    }
  }
`;

function validSnapshot(data) {
  return (
    data?.users > 0 &&
    [data.users, data.views].every((n) => Number.isSafeInteger(n) && n >= 0) &&
    /^\d{4}-\d{2}-\d{2}$/.test(data.through) &&
    Number.isFinite(Date.parse(data.through)) &&
    data.countries &&
    typeof data.countries === "object" &&
    !Array.isArray(data.countries) &&
    Object.entries(data.countries).every(
      ([id, n]) => /^[A-Z]{2}$/.test(id) && Number.isSafeInteger(n) && n > 0,
    )
  );
}

export default function Visitors() {
  const { t } = useTranslation();
  const { language } = useI18next();
  const [data, setData] = useState(null);
  const summary = useRef(null);
  const details = useRef(null);
  const [open, setOpen] = useState(false);
  const [regions, setRegions] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(null);
  const [hover, setHover] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const response = await fetch(snapshot, {
        signal: controller.signal,
        referrerPolicy: "no-referrer",
        credentials: "omit",
      });
      if (!response.ok) return;
      const stats = await response.json();
      if (validSnapshot(stats) && !controller.signal.aborted) setData(stats);
    }
    // The rest of the homepage remains usable before setup or during an outage.
    load().catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!open) return;
    if (!regions && Object.keys(data.countries).length) {
      import("./visitorMap.json")
        .then(({ default: map }) => setRegions(map.regions))
        .catch(() => setRegions({}));
    }
  }, [open, data, regions]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (event.type === "keydown") {
        if (event.key !== "Escape") return;
        summary.current.focus({ preventScroll: true });
      } else if (
        summary.current.contains(event.target) ||
        details.current.contains(event.target)
      ) {
        return;
      }
      setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", dismiss);
    };
  }, [open]);

  if (!data) return null;
  const { users, views, countries } = data;
  const rows = Object.entries(countries).sort((a, b) => b[1] - a[1]);
  const maximum = rows[0]?.[1] || 1;
  const format = new Intl.NumberFormat(language).format;
  const names = new Intl.DisplayNames([language], { type: "region" });
  const active = hover || selected;
  const label = (id) => (id === "HK" ? t("regions.hk") : names.of(id) || id);
  const toggle = (id) => setSelected(selected === id ? null : id);
  function shape(id) {
    const count = countries[id];
    if (!count) return { fill: "var(--land)" };
    const shade = 100 * Math.sqrt(count / maximum);
    return {
      fill: `color-mix(in srgb, var(--to) ${shade}%, var(--from))`,
      "data-region": id,
      "data-selected": active === id,
      onMouseEnter: () => setHover(id),
      onMouseLeave: () => setHover(null),
      onClick: () => toggle(id),
    };
  }
  return (
    <>
      <Summary
        ref={summary}
        id="visitors"
        type="button"
        aria-expanded={open}
        aria-controls="visitor-details"
        onClick={() => setOpen(!open)}
      >
        <FontAwesomeIcon icon={faGlobe} />
        {t("home.visitors.summary", { count: users })}
        <FontAwesomeIcon icon={faChevronUp} />
      </Summary>
      <Details ref={details} id="visitor-details" hidden={!open}>
        {open && (
          <>
            <div className="totals">
              {Object.entries({ users, views, countries: rows.length }).map(
                ([key, value]) => (
                  <span key={key}>
                    {t(`home.visitors.${key}`)} · {format(value)}
                  </span>
                ),
              )}
            </div>
            {rows.length > 0 && (
              <div className="distribution">
                <figure>
                  {regions && (
                    <>
                      {" "}
                      <svg viewBox="-4 -4 1008 452" aria-hidden="true">
                        {Object.entries(regions).map(
                          ([id, { d }]) =>
                            d && <path key={id} d={d} {...shape(id)} />,
                        )}
                        {rows.map(([id]) => {
                          const dot = regions[id]?.dot;
                          return (
                            dot && (
                              <circle
                                key={id}
                                cx={dot[0]}
                                cy={dot[1]}
                                r="5"
                                {...shape(id)}
                              />
                            )
                          );
                        })}
                      </svg>
                      <figcaption aria-live="polite">
                        {active ? (
                          `${label(active)} · ${format(countries[active])}`
                        ) : (
                          <>
                            {t("home.visitors.low")}
                            <i />
                            {t("home.visitors.high")}
                          </>
                        )}
                      </figcaption>
                    </>
                  )}
                </figure>
                <div>
                  <ol aria-label={t("home.visitors.distribution")}>
                    {rows
                      .slice(0, expanded ? rows.length : 5)
                      .map(([id, count]) => (
                        <li key={id}>
                          <button
                            type="button"
                            style={{ "--share": `${(100 * count) / maximum}%` }}
                            aria-pressed={selected === id}
                            onClick={() => toggle(id)}
                            onMouseEnter={() => setHover(id)}
                            onMouseLeave={() => setHover(null)}
                            onFocus={() => setHover(id)}
                            onBlur={() => setHover(null)}
                          >
                            {label(id)}
                            <strong>{format(count)}</strong>
                          </button>
                        </li>
                      ))}
                  </ol>
                  {rows.length > 5 && (
                    <button
                      type="button"
                      className="toggle"
                      onClick={() => setExpanded(!expanded)}
                      aria-expanded={expanded}
                    >
                      {expanded
                        ? t("home.visitors.less")
                        : t("home.visitors.more", { total: rows.length })}
                      {expanded ? " ↑" : " ↓"}
                    </button>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </Details>
    </>
  );
}
