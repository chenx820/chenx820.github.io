import React from "react";
import { graphql } from "gatsby";
import { useTranslation } from "gatsby-plugin-react-i18next";
import Layout from "@components/Layout/Layout";
import SEO from "@components/seo";
import Home from "@components/Home/Home";

const IndexPage = ({ data }) => {
  const { t } = useTranslation();
  return (
    <Layout>
      <SEO title={t("global.name")} />
      <Home
        papers={data.allPublicationsJson.nodes}
        portrait={data.avatar.childImageSharp.resize.src}
      />
    </Layout>
  );
};
export default IndexPage;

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
    avatar: file(name: { eq: "avatar" }, sourceInstanceName: { eq: "images" }) {
      childImageSharp {
        resize(width: 480, quality: 90) {
          src
        }
      }
    }
    allPublicationsJson(
      filter: { figure: { in: ["bridge", "zap"] } }
      sort: { year: DESC }
    ) {
      nodes {
        title
        shortVenue
        year
        figure
        summary
        summaryZh
      }
    }
  }
`;
