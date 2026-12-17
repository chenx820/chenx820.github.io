import React from "react";
import { Trans, useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileLines,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";
import { Intro } from "../Home/Home.style";
import InlineNames from "@common/InlineNames";

const About = ({ portrait }) => {
  const { t } = useTranslation();
  return (
    <Intro id="about">
      <div>
        <h1>
          {t("global.name")}
          <small>{t("home.other-name")}</small>
        </h1>
        <p className="role">
          {t("global.job-title")}
          <InlineNames>{t("global.affiliation")}</InlineNames>
        </p>
      </div>
      <div className="portrait">
        <svg aria-hidden="true" viewBox="0 0 306 280">
          <defs>
            <pattern
              id="array"
              width="22"
              height="22"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="10" cy="10" r="2.4" fill="currentColor" />
            </pattern>
          </defs>
          <path fill="url(#array)" d="M138 0h168v125H138zM0 171h216v109H0z" />
          <path
            d="M164 268H32v-82M274 99V10h-88"
            stroke="#7fafc5"
            strokeWidth="1.5"
            strokeDasharray="3 4"
            fill="none"
          />
          <g fill="#efa337">
            <circle cx="32" cy="186" r="5" />
            <circle cx="76" cy="268" r="5" />
            <circle cx="274" cy="54" r="5" />
            <circle cx="208" cy="10" r="5" />
          </g>
        </svg>
        <img src={portrait} alt={t("global.name")} />
      </div>
      <div className="details">
        <p>
          <Trans
            i18nKey="home.focus"
            components={{
              lab: <a href="https://www.innovationadvancedlab.com/" />,
              advisor: (
                <a href="https://research.cuhk.edu.hk/en/persons/zhiding-liang/" />
              ),
            }}
          />
        </p>
        <p>
          <InlineNames>{t("home.background")}</InlineNames>
        </p>
        <div className="contact">
          <a href="mailto:chen.huang678@gmail.com">
            <FontAwesomeIcon icon="envelope" />
            {t("common.email")}
          </a>
          <a href="https://scholar.google.com/citations?user=3hd6xq4AAAAJ">
            <FontAwesomeIcon icon={faGraduationCap} />
            Scholar
          </a>
          <a href="https://github.com/chenx820">
            <FontAwesomeIcon icon={["fab", "github"]} />
            GitHub
          </a>
          <a href="https://linkedin.com/in/chen-huang-820x/">
            <FontAwesomeIcon icon={["fab", "linkedin"]} />
            LinkedIn
          </a>
          <a href="/CV_ChenHuang.pdf" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faFileLines} />
            CV
          </a>
        </div>
      </div>
    </Intro>
  );
};
export default About;
