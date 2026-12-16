import React from "react";
import styled from "styled-components";
import { Link, useTranslation } from "gatsby-plugin-react-i18next";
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
    grid-template-columns: 1.3fr 1fr 110px 66px;
    align-items: center;
    gap: 20px;
    padding: 13px 0;
    border-bottom: 1px solid ${(p) => p.theme.borderColor};
  }
  article:hover,
  article:focus-within {
    background: ${(p) => p.theme.secondaryColor};
  }
  h3 {
    margin: 0;
    font-size: 1.06rem;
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
      0.84rem/1.5 ui-monospace,
      monospace;
    white-space: nowrap;
  }
  img {
    border-radius: 50%;
    box-shadow: 0 0 0 1px ${(p) => p.theme.borderColor};
  }
  .resource {
    position: relative;
    justify-self: start;
    font: 700 0.9rem/1.5 ${(p) => p.theme.secondaryFontFamily};
  }
  .stars {
    position: relative;
    justify-self: end;
    gap: 5px;
  }
  .stars span {
    font: 1.15rem/1 sans-serif;
  }
  @media (max-width: 850px) {
    article {
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-rows: auto auto;
      gap: 4px 10px;
    }
    h3 {
      font-size: 1rem;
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
      grid-area: 1 / 2;
    }
    .resource {
      grid-area: 2 / 2;
      justify-self: end;
      font-size: 0.84rem;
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
    resource: "paper",
    href: "/research/zap_tqe_2026.pdf",
  },
  {
    id: "fatqat",
    title: "FatQat",
    owner: "SpaceQat",
    avatar: spaceqat,
    repository: "spaceqat/fatqat",
    stars: 90,
    resource: "docs",
    href: "https://fatqat.readthedocs.io/en/latest/",
  },
  {
    id: "education",
    owner: "SpaceQat",
    avatar: spaceqat,
    repository: "spaceqat/courses",
    stars: 0,
    resource: "course",
    href: "https://space-qat.com/courses/intro/",
  },
  {
    ...gateManager,
    owner: "chenx820",
    avatar: chen,
    stars: 2,
    resource: "research",
    href: "/research/charge-noise-in-semiconductor-qubits/#Gate-Manager",
  },
];

export default function Projects() {
  const { t } = useTranslation();
  return (
    <ProjectList id="projects" aria-labelledby="projects-heading">
      <SectionHeading>
        <h2 id="projects-heading">{t("home.projects.title")}</h2>
      </SectionHeading>
      {projects.map(
        ({ id, title, repository, owner, avatar, href, resource, stars }) => {
          const name = title || t("home.projects.education-title");
          const github = `https://github.com/${repository}`;
          const isCourse = resource === "course";
          return (
            <article key={id}>
              <h3>
                <a
                  href={isCourse ? href : github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={isCourse ? name : `${name} GitHub`}
                  title={t(`home.projects.${id}`)}
                >
                  {name}
                </a>
              </h3>
              <small>
                <img src={avatar} width="20" height="20" alt="" />
                {owner}
              </small>
              {resource === "research" ? (
                <Link className="resource" to={href}>
                  {t("research.title")}
                </Link>
              ) : (
                <a className="resource" href={href}>
                  {t(`home.projects.${resource}`)}
                </a>
              )}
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
        },
      )}
    </ProjectList>
  );
}
