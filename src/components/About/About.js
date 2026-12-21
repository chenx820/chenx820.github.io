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
      <div className="details">
        <p>
          <Trans
            i18nKey="home.focus"
            components={{
              lab: (
                <a
                  href="https://www.innovationadvancedlab.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              ),
              advisor: (
                <a
                  href="https://research.cuhk.edu.hk/en/persons/zhiding-liang/"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              ),
            }}
          />
        </p>
        <p>
          <InlineNames>{t("home.background")}</InlineNames>
        </p>
      </div>
      <div className="profile">
        <img className="portrait" src={portrait} alt={t("global.name")} />
        <div className="contact">
          <a href="mailto:chen.huang678@gmail.com">
            <FontAwesomeIcon icon="envelope" />
            <span>{t("common.email")}</span>
          </a>
          <a
            href="https://scholar.google.com/citations?user=3hd6xq4AAAAJ"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faGraduationCap} />
            <span>Scholar</span>
          </a>
          <a
            href="https://github.com/chenx820"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={["fab", "github"]} />
            <span>GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/chen-huang-820x/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={["fab", "linkedin"]} />
            <span>LinkedIn</span>
          </a>
          <a
            className="cv"
            href="/CV_ChenHuang.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faFileLines} />
            CV
          </a>
        </div>
      </div>
    </Intro>
  );
};
export default About;
