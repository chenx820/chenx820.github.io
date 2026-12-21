import React from "react";
import styled from "styled-components";
import { useTranslation } from "gatsby-plugin-react-i18next";
import Wrapper from "@common/Wrapper";
import Visitors from "../Home/Visitors";

const FooterWrapper = styled.footer`
  width: 100%;
  padding: 24px 10px;
  border-top: 1px solid ${(p) => p.theme.borderColor};
`;

const FooterContent = styled(Wrapper)`
  position: relative;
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

const Footer = () => {
  const { t } = useTranslation();
  return (
    <FooterWrapper>
      <FooterContent as="div">
        <span>{t("footer.copyright", { year: new Date().getFullYear() })}</span>
        <Visitors />
        <a href="#top">{t("nav.back-to-top")} ↑</a>
      </FooterContent>
    </FooterWrapper>
  );
};

export default Footer;
