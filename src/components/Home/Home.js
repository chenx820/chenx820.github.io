import React from "react";
import { Link, useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import About from "../About/About";
import News from "../About/News";
import Projects from "./Projects";
import { PaperEntry } from "../Publications/PaperEntry";
import { HomeWrapper, SectionHeading } from "./Home.style";

const Home = ({ papers, portrait }) => {
  const { t } = useTranslation();
  return (
    <HomeWrapper id="home">
      <About portrait={portrait} />
      <News />
      <section>
        <SectionHeading>
          <h2>{t("home.selected")}</h2>
          <Link to="/publications/">
            {t("home.all")} <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </SectionHeading>
        {papers.map((paper) => (
          <PaperEntry key={paper.figure} paper={paper} selected />
        ))}
      </section>
      <Projects />
    </HomeWrapper>
  );
};
export default Home;
