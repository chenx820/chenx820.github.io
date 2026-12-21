import React from "react";
import { graphql } from "gatsby";
import { Link, useTranslation, useI18next } from "gatsby-plugin-react-i18next";

import Layout from "@components/Layout/Layout";
import SEO from "@components/seo";

import IFrame from "@common/IFrame";
import InlineNames from "@common/InlineNames";

import SocialShareSection from "@src/components/Notes/SocialShareSection";
import ScrollExtras from "@common/ScrollExtras";

import { InfoTitle, ResearchWrapper } from "./project.style";

const Research = ({ data }) => {
  const { t } = useTranslation();
  const { language, originalPath } = useI18next();
  const baseSlugUrl =
    "https://chenx820.github.io" +
    (language === "en" ? "" : `/${language}`) +
    originalPath;
  const project = data.markdownRemark.frontmatter;

  const infoLinks = project.info.links && (
    <div>
      <InfoTitle>{t("research.links")}</InfoTitle>
      <ul>
        {project.info.links.map((link, i) => (
          <li key={i}>
            <a href={link[1]} target="_blank" rel="noopener noreferrer">
              {link[0]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <Layout>
      <SEO slug={data.markdownRemark.fields.slug} title={project.title} />
      <ResearchWrapper>
        <Link to={`/research/#${project.area}`}>← {t("research.title")}</Link>
        <h1>{project.title}</h1>

        <section className="research__info">
          <div>
            <aside>
              <InfoTitle>{t("research.abstract")}</InfoTitle>
              <p>{project.info.abstract}</p>
            </aside>
            <aside>
              <InfoTitle>{t("research.collaborators")}</InfoTitle>
              <ul>
                {project.info.collaborators.map((name) => (
                  <li key={name}>
                    <InlineNames>{name}</InlineNames>
                  </li>
                ))}
              </ul>
            </aside>
            {infoLinks}
          </div>
          <div className="research__iframe-container">
            <IFrame src={project.iframe} />
          </div>
        </section>

        <article
          className="markdown-content"
          dangerouslySetInnerHTML={{ __html: data.markdownRemark.html }}
        />
        <h4>{t("common.share-on")}</h4>
        <SocialShareSection baseSlugUrl={baseSlugUrl} title={project.title} />
      </ResearchWrapper>

      <ScrollExtras />
    </Layout>
  );
};

export const query = graphql`
  query projectBySlug($slug: String!, $language: String!) {
    markdownRemark(
      fields: { slug: { eq: $slug }, language: { eq: $language } }
    ) {
      id
      html
      fields {
        slug
      }
      frontmatter {
        area
        iframe
        title
        info {
          abstract
          links
          collaborators
        }
      }
    }
    locales: allLocale(
      filter: { ns: { in: ["common"] }, language: { eq: $language } }
    ) {
      edges {
        node {
          ns
          data
          language
        }
      }
    }
  }
`;

export default Research;
