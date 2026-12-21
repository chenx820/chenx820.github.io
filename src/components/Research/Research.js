import React from "react";
import { Link, Trans, useTranslation } from "gatsby-plugin-react-i18next";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import ResearchWordCloud from "../Home/ResearchWordCloud";
import InlineNames from "@common/InlineNames";
import { areas, dotProjects } from "./areas";

const Page = styled.div`
  max-width: 940px;
  margin: auto;
  padding: 40px 0 65px;
  h1 {
    font-size: clamp(1.55rem, 3vw, 1.95rem);
    font-weight: 600;
    letter-spacing: -0.035em;
    margin: 0;
  }
  h2 {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 1.2rem;
    letter-spacing: -0.02em;
    margin: 30px 0 0;
  }
  h2::after {
    content: "";
    height: 1px;
    background: ${(p) => p.theme.borderColor};
    flex: 1;
  }
  article {
    display: grid;
    scroll-margin-top: 72px;
    grid-template-columns: 28% minmax(0, 1fr);
    gap: 28px;
    align-items: center;
    padding: 24px 0;
  }
  article + article {
    border-top: 1px solid ${(p) => p.theme.borderColor};
  }
  article:target h3 {
    color: ${(p) => p.theme.primaryTextColor};
  }
  article > a > img {
    display: block;
    background: white;
    border-radius: 10px;
    border: 1px solid ${(p) => p.theme.borderColor};
    padding: 8px;
    width: 100%;
    height: auto;
  }
  h3 {
    margin: 0 0 5px;
    letter-spacing: -0.025em;
    font-size: 1.18rem;
    text-wrap: pretty;
  }
  a:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .context {
    text-wrap: balance;
    font-size: 0.95rem;
    color: ${(p) => p.theme.primaryTextColor};
    font-weight: 600;
    margin-bottom: 9px;
  }
  .text {
    line-height: 1.55;
    color: ${(p) => (p.theme.dark ? "#c2c9d8" : "#495c70")};
  }
  .resources {
    display: flex;
    gap: 6px 18px;
    align-items: baseline;
    flex-wrap: wrap;
    margin-top: 12px;
    font: 600 0.96rem/1.6 ${(p) => p.theme.secondaryFontFamily};
  }
  .resources a,
  .text a {
    text-decoration: underline;
    text-decoration-color: ${(p) => p.theme.primaryColor};
    text-underline-offset: 4px;
  }
  .resources a:hover,
  .text a:hover {
    text-decoration-color: currentColor;
  }
  .resources svg {
    margin-right: 4px;
    font-size: 0.88em;
  }
  @media (max-width: 720px) {
    padding-top: 26px;
    article {
      display: block;
      padding: 20px 0;
    }
    h2 {
      margin-top: 19px;
      font-size: 1.09rem;
    }
    h3 {
      font-size: 1.03rem;
    }
    article > a > img {
      width: 34%;
      float: left;
      margin: 2px 14px 10px 0;
      padding: 4px;
    }
    .context {
      font-size: 0.9rem;
    }
    .text {
      clear: both;
    }
    .resources {
      gap: 6px 14px;
    }
  }
`;

const paperLabels = {
  bridge: "BRIDGE",
  zap: "ZAP",
  "remote-cz": "DAC",
  piqasso: "Piqasso",
  mobius: "Möbius",
};

const Research = ({ projects, papers }) => {
  const { t } = useTranslation();
  const renderArea = ({ id, imageSource, resources }) => {
    const project = projects.find((p) => p.frontmatter.area === id);
    const key = `research.${id}`;
    return (
      <article key={id} id={id}>
        <a href={imageSource} target="_blank" rel="noopener noreferrer">
          <img src={`/research/${id}.webp`} alt={t(`${key}.alt`)} />
        </a>
        <div>
          <h3>{t(`${key}.title`)}</h3>
          <p className="context">
            <InlineNames>{t(`${key}.context`)}</InlineNames>
          </p>
          <p className="text">
            {id === "dots" ? (
              <Trans
                i18nKey="research.dots.description"
                components={Object.fromEntries(
                  dotProjects.map(({ id, repository }) => [
                    id,
                    <a
                      key={id}
                      href={`https://github.com/${repository}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    />,
                  ]),
                )}
              />
            ) : (
              t(`${key}.description`)
            )}
          </p>
          <div className="resources">
            {resources?.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faFilePdf} />
                {t(`research.${label}`)}
              </a>
            ))}
            {id === "atoms" && (
              <>
                <span>{t("research.papers")}</span>
                {papers
                  .filter((p) => paperLabels[p.figure])
                  .map((p) => (
                    <Link
                      key={p.figure}
                      to={`/publications/#${p.figure}`}
                      title={p.title}
                    >
                      {paperLabels[p.figure]}
                    </Link>
                  ))}
              </>
            )}
            {project && (
              <Link to={project.fields.slug + "/"}>
                {t("research.read-more")}{" "}
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            )}
          </div>
        </div>
      </article>
    );
  };
  return (
    <Page>
      <h1>{t("research.title")}</h1>
      <section>
        <h2>{t("research.current")}</h2>
        {renderArea(areas[0])}
      </section>
      <section>
        <h2>{t("research.past")}</h2>
        {areas.slice(1).map(renderArea)}
      </section>
      <ResearchWordCloud />
    </Page>
  );
};
export default Research;
