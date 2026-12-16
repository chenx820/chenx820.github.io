import React from "react";
import { Link, useI18next, useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import About from "../About/About";
import News from "../About/News";
import Projects from "./Projects";
import ResearchInterests from "./ResearchInterests";
import { Badge } from "../Publications/PaperList.style";
import { HomeWrapper, SectionHeading, SelectedPaper } from "./Home.style";

const Home = ({ papers, portrait }) => {
  const { t } = useTranslation();
  const { language } = useI18next();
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
        {papers.map((paper) => {
          const to = `/publications/#${paper.figure}`;
          return (
            <SelectedPaper key={paper.figure}>
              <Link to={to} tabIndex={-1} aria-hidden="true">
                <img src={`/publications/${paper.figure}.webp`} alt="" />
              </Link>
              <div>
                <h3>
                  <Link to={to}>{paper.title}</Link>{" "}
                  <Badge>
                    {paper.shortVenue} {paper.year}
                  </Badge>
                </h3>
                <p>{language === "zh" ? paper.summaryZh : paper.summary}</p>
              </div>
            </SelectedPaper>
          );
        })}
      </section>
      <Projects />
      <ResearchInterests />
    </HomeWrapper>
  );
};
export default Home;
