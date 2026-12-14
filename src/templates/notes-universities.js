import React from "react";
import { graphql } from "gatsby";
import { useTranslation } from "gatsby-plugin-react-i18next";
import SEO from "@components/seo";

import Layout from "@components/Layout/Layout";

import NotesIndex from "@components/Notes/NotesIndex";

const UniversitiesPage = ({ data, pageContext }) => {
  const { t } = useTranslation();
  const { inst } = pageContext;
  const { edges, totalCount } = data.allMarkdownRemark;
  const institutionName = edges[0]?.node.frontmatter.institution || inst;

  const uniHeader = t("notes.tagged-posts", {
    count: totalCount,
    tag: institutionName,
  });

  return (
    <Layout>
      <SEO title={uniHeader + " | " + t("global.name")} />

      <NotesIndex
        edges={edges}
        category="institution"
        archive={institutionName}
      />
    </Layout>
  );
};
export default UniversitiesPage;

export const pageQuery = graphql`
  query ($institutionSlug: String!, $language: String!) {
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
    allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      filter: {
        fields: {
          posttype: { eq: "notes" }
          language: { eq: $language }
          institutionSlugs: { in: [$institutionSlug] }
        }
      }
    ) {
      totalCount
      edges {
        node {
          ...NoteIndexEntry
        }
      }
    }
  }
`;
