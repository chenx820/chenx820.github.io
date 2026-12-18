import React from "react";
import styled from "styled-components";
import { useI18next, useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Wrapper from "@common/Wrapper";
import Visitors from "../Home/Visitors";
import NavLinks from "./Navbar/NavLinks";

import logo from "@src/static/chen-orange.svg";

const FooterWrapper = styled.footer`
  width: 100%;
  padding: 24px 10px;
  border-top: 1px solid ${(p) => p.theme.borderColor};
`;

const HomeFooter = styled(Wrapper)`
  max-width: 940px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
  color: ${(p) => p.theme.mutedColor};
  font: 0.94rem ${(p) => p.theme.secondaryFontFamily};
  a {
    font-weight: 600;
    white-space: nowrap;
  }
  a:first-letter {
    text-transform: uppercase;
  }
  @media ${(p) => p.theme.media.mobile} {
    font-size: 0.82rem;
    column-gap: 8px;
    > span {
      flex: 1;
      min-width: 0;
      text-wrap: balance;
    }
  }
`;

const FooterInner = styled.div`
  max-width: 940px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;

  @media ${(p) => p.theme.media.desktop} {
    flex-direction: column;
    text-align: center;
  }
`;

const FooterBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    display: block;
  }

  p {
    margin: 0;
    font-size: 0.9rem;
    color: ${(p) => p.theme.primaryTextColor};
  }
`;

const FooterNav = styled.nav`
  justify-content: center;
  text-transform: capitalize;
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;

  a {
    font-size: 0.9rem;
    font-weight: 600;
    color: ${(p) => p.theme.primaryTextColor};
    text-decoration: none;
    opacity: 0.9;

    &:hover {
      opacity: 1;
      text-decoration: underline;
    }
  }
`;

const FooterSocial = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  a {
    font-size: 1.15rem;
    color: ${(p) => p.theme.primaryTextColor};
    opacity: 0.9;
    transition:
      opacity 0.2s ease,
      transform 0.2s ease;

    &:hover {
      opacity: 1;
      transform: translateY(-2px);
    }
  }
`;

const Footer = () => {
  const { t } = useTranslation();
  const { originalPath } = useI18next();
  if (originalPath === "/") {
    return (
      <FooterWrapper>
        <HomeFooter as="div">
          <span>
            {t("footer.copyright", { year: new Date().getFullYear() })}
          </span>
          <Visitors />
          <a href="#home">{t("nav.back-to-top")} ↑</a>
        </HomeFooter>
      </FooterWrapper>
    );
  }

  return (
    <FooterWrapper>
      <Wrapper as="div">
        <FooterInner>
          <FooterBrand>
            <img width="35px" src={logo} alt="" />
            <p>{t("footer.copyright", { year: new Date().getFullYear() })}</p>
          </FooterBrand>

          <FooterNav>
            <NavLinks />
          </FooterNav>

          <FooterSocial>
            <a
              href="https://github.com/chenx820"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FontAwesomeIcon icon={["fab", "github"]} />
            </a>
            <a
              href="mailto:chen.huang678@gmail.com"
              aria-label={t("common.email")}
            >
              <FontAwesomeIcon icon={["fas", "envelope"]} />
            </a>
            <a
              href="https://linkedin.com/in/chen-huang-820x/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FontAwesomeIcon icon={["fab", "linkedin"]} />
            </a>
            <a
              href="https://scholar.google.com/citations?user=3hd6xq4AAAAJ"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Scholar"
            >
              <FontAwesomeIcon icon={["fab", "google-scholar"]} />
            </a>
          </FooterSocial>
        </FooterInner>
      </Wrapper>
    </FooterWrapper>
  );
};

export default Footer;
