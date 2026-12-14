import React from "react";
import { graphql } from "gatsby";
import { useTranslation } from "gatsby-plugin-react-i18next";
import SEO from "@components/seo";
import Layout from "@components/Layout/Layout";
import Research from "@components/Research/Research";

export default function ResearchPage({ data }) {
  const { t } = useTranslation();
  return (
    <Layout>
      <SEO title={`${t("research.title")} | ${t("global.name")}`} />
      <Research
        projects={data.allMarkdownRemark.nodes}
        papers={data.allPublicationsJson.nodes}
      />
    </Layout>
  );
}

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
        fields: { posttype: { eq: "research" }, language: { eq: $language } }
      }
    ) {
      nodes {
        frontmatter {
          area
        }
        fields {
          slug
        }
      }
    }
    allPublicationsJson(sort: { year: DESC }) {
      nodes {
        figure
        title
      }
    }
  }
`;
