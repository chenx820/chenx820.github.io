import React from "react";
import styled from "styled-components";
import { useTranslation } from "gatsby-plugin-react-i18next";
import { gateManager } from "../Research/areas";
import { SectionHeading } from "./Home.style";
import baqis from "@src/static/institutions/baqis-quantum.jpg";
import spaceqat from "@src/static/institutions/spaceqat.png";
import chen from "@src/static/institutions/chenx820.jpg";

const ProjectList = styled.section`
  margin-top: 30px;
  article {
    position: relative;
    display: grid;
    grid-template-columns: 1.2fr 1fr 54px;
    align-items: center;
    gap: 16px;
    padding: 8px 0;
    border-bottom: 1px solid ${(p) => p.theme.borderColor};
  }
  article:hover,
  article:focus-within {
    background: ${(p) => p.theme.secondaryColor};
  }
  h3 {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: -0.025em;
  }
  h3 a::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  small,
  .stars {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: ${(p) => p.theme.mutedColor};
    font:
      0.78rem/1.4 ui-monospace,
      monospace;
    white-space: nowrap;
  }
  img {
    border-radius: 50%;
    box-shadow: 0 0 0 1px ${(p) => p.theme.borderColor};
  }
  .stars {
    position: relative;
    display: inline-grid;
    grid-template-columns: max-content 2ch;
    text-align: right;
    justify-self: end;
    gap: 5px;
  }
  .stars span {
    font: 1.05rem/1 sans-serif;
  }
  @media (max-width: 480px) {
    article {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 2px 10px;
    }
    h3 {
      font-size: 0.9rem;
    }
    small {
      grid-area: 2 / 1;
      gap: 6px;
      font-size: 0.76rem;
    }
    img {
      width: 16px;
      height: 16px;
    }
    .stars {
      grid-area: 1 / 2 / 3 / 3;
    }
  }
`;

// GitHub stargazer counts checked on 2026-12-16.
const projects = [
  {
    id: "zap",
    title: "ZAP",
    owner: "BAQIS-Quantum",
    avatar: baqis,
    repository: "BAQIS-Quantum/neutral-atom-compilation",
    stars: 7,
  },
  {
    id: "fatqat",
    title: "FatQat",
    owner: "SpaceQat",
    avatar: spaceqat,
    repository: "spaceqat/fatqat",
    stars: 90,
  },
  {
    id: "education",
    owner: "SpaceQat",
    avatar: spaceqat,
    repository: "spaceqat/courses",
    stars: 0,
    href: "https://space-qat.com/courses/intro/",
  },
  {
    ...gateManager,
    owner: "chenx820",
    avatar: chen,
    stars: 2,
  },
];

export default function Projects() {
  const { t } = useTranslation();
  return (
    <ProjectList id="projects" aria-labelledby="projects-heading">
      <SectionHeading>
        <h2 id="projects-heading">{t("home.projects.title")}</h2>
      </SectionHeading>
      {projects.map(({ id, title, repository, owner, avatar, href, stars }) => {
        const name = title || t("home.projects.education-title");
        const github = `https://github.com/${repository}`;
        return (
          <article key={id}>
            <h3>
              <a
                href={href || github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={href ? name : `${name} GitHub`}
                title={t(`home.projects.${id}`)}
              >
                {name}
              </a>
            </h3>
            <small>
              <img src={avatar} width="18" height="18" alt="" />
              {owner}
            </small>
            <a
              className="stars"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} · ${t("home.projects.stars", { total: stars })}`}
            >
              <span>☆</span>
              {stars}
            </a>
          </article>
        );
      })}
    </ProjectList>
  );
}
