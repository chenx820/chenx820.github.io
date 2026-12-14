import React from "react";
import { graphql } from "gatsby";
import { useTranslation } from "gatsby-plugin-react-i18next";
import SEO from "@components/seo";

import Layout from "@components/Layout/Layout";
import NotesIndex from "@components/Notes/NotesIndex";

const NotesPage = ({ data }) => {
  const { t } = useTranslation();
  return (
    <Layout>
      <SEO title={t("notes.title") + " | " + t("global.name")} />

      <NotesIndex edges={data.allMarkdownRemark.edges} />
    </Layout>
  );
};

export default NotesPage;

export const query = graphql`
  query ($language: String!) {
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
      filter: {
        fields: { posttype: { eq: "notes" }, language: { eq: $language } }
      }
      sort: { frontmatter: { date: DESC } }
    ) {
      edges {
        node {
          ...NoteIndexEntry
        }
      }
    }
  }
`;
