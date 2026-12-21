import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet";

import "normalize.css";
import { ThemeProvider } from "styled-components";
import { themelight, themedark } from "./theme";

import Wrapper from "@common/Wrapper/";
import Navbar from "./Navbar/Navbar";
import Footer from "./Footer";
import GlobalStyle from "@src/styles/GlobalStyle";

import "@components/fontLib";
import useDarkMode from "@src/hooks/useDarkMode";
import ThemeToggleContext from "./ThemeToggleContext";

import { setConfiguration } from "react-grid-system";
setConfiguration({ breakpoints: [576, 769, 992, 1200] });

const RootWrapper = styled(Wrapper)`
  margin-top: 70px;
  margin-bottom: 0;
  min-height: calc(100vh - 125px);

  @media ${(props) => props.theme.media.tablet} {
    margin-top: 56px;
  }
`;

const Layout = ({ children }) => {
  const [theme, toggleTheme, toggleRef] = useDarkMode();

  let currentTheme = theme === "light" ? themelight : themedark;

  return (
    <ThemeProvider theme={currentTheme}>
      <>
        <Helmet>
          <link
            rel="preload"
            href="/fonts/outfit/outfit-latin.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
          <link rel="stylesheet" href="/fonts/outfit/outfit.css" />
          <link rel="stylesheet" href="/fonts/lxgw-wenkai-screen/result.css" />
        </Helmet>
        <GlobalStyle />

        <ThemeToggleContext.Provider value={{ theme, toggleTheme, toggleRef }}>
          <Navbar />
        </ThemeToggleContext.Provider>

        <RootWrapper id="top">{children}</RootWrapper>
        <Footer />
      </>
    </ThemeProvider>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
