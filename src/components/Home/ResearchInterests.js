import React from "react";
import styled from "styled-components";
import { Link, useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { areas } from "../Research/areas";
import { SectionHeading } from "./Home.style";

const Topics = styled.section`
  margin-top: 30px;
  ul {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 10px 28px;
    margin: 17px 0 0;
    font: 700 1.06rem/1.5 ${(p) => p.theme.secondaryFontFamily};
  }
  li a {
    display: inline-flex;
    align-items: center;
    gap: 9px;
  }
  li a::before {
    content: "";
    display: block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #eca333;
  }
  li:nth-child(2) a::before {
    background: ${(p) => p.theme.pastelPurple};
  }
  li:nth-child(3) a::before {
    background: #72b4d2;
  }
  @media (max-width: 600px) {
    margin-top: 20px;
    ul {
      font-size: 0.96rem;
      flex-direction: column;
      gap: 8px;
    }
  }
`;
export default function ResearchInterests() {
  const { t } = useTranslation();
  return (
    <Topics id="research">
      <SectionHeading>
        <h2>{t("home.interests")}</h2>
        <Link to="/research/">
          {t("research.title")} <FontAwesomeIcon icon={faArrowRight} />
        </Link>
      </SectionHeading>
      <ul>
        {areas.map(({ id }) => (
          <li key={id}>
            <Link to={`/research/#${id}`}>{t(`research.${id}.label`)}</Link>
          </li>
        ))}
      </ul>
    </Topics>
  );
}
