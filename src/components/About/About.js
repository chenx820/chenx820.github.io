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
      <img className="portrait" src={portrait} alt={t("global.name")} />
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
