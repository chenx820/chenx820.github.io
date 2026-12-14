import React from "react";
import { graphql } from "gatsby";
import { useTranslation, useI18next } from "gatsby-plugin-react-i18next";
import { getNoteTagLabel } from "@components/Notes/noteTag";
import SEO from "@components/seo";

import Layout from "@components/Layout/Layout";

import NotesIndex from "@components/Notes/NotesIndex";

const TagsPage = ({ data, pageContext }) => {
  const { t } = useTranslation();
  const { language } = useI18next();
  const tag = getNoteTagLabel(pageContext.tagSlug, language, pageContext.tag);
  const { edges, totalCount } = data.allMarkdownRemark;

  const tagHeader = t("notes.tagged-posts", { count: totalCount, tag });

  return (
    <Layout>
      <SEO title={tagHeader + " | " + t("global.name")} />

      <NotesIndex edges={edges} category="tag" archive={tag} />
    </Layout>
  );
};
export default TagsPage;

export const pageQuery = graphql`
  query ($tagSlug: String!, $language: String!) {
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
          noteTagSlugs: { in: [$tagSlug] }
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
