import { createGlobalStyle } from "styled-components";
import PrismJsStyles from "./prismjs.style";
import scrollBar from "./scrollbar.style";
import notestyles from "./notecss.style";

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body, html {
    min-height: 100%;
    font-size: 16px;
    font-family: ${(p) => p.theme.fontFamily};
    -webkit-font-smoothing: antialiased;
  }

  body {
    margin: 0;
    overflow-x: clip;
    background-color: ${(p) => p.theme.bgColor};
    color: ${(p) => p.theme.textColor};
  }

  :focus-visible { outline: 2px solid ${(p) => p.theme.primaryTextColor}; outline-offset: 5px; }
  ::selection { background: #fcbad366; }
  button, input, select, textarea { font-family: inherit; }
  html { scroll-behavior: smooth; scroll-padding-top: 85px; }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  }

  a {
    color: ${(p) => p.theme.primaryTextColor};
    text-decoration: none;
  }
  a:hover {
    color: ${(p) => p.theme.textColor};
  }
  
  h1, h2, h3, h4, h5, h6, body strong, body b, th, optgroup {
    font-weight: 600;
  }

  h1, h2, h3, h4, h5, h6 {
    margin: 10px 0;
    line-height: 140%;
    color: ${(p) => p.theme.textColor};
  }
  
  p {
    font-size: 16px;
    margin: 0;
    line-height: 150%;
    font-family: ${(p) => p.theme.secondaryFontFamily};
    color: ${(p) => p.theme.textColor};
  }
  
  ul {
    list-style: none;
    padding: 0;
    font-size: 14px;
    line-height: 150%;
  }

  .invalid {
    color: #e81b1b !important;
    box-shadow: 0 0 0px 1px #e81b1b;
  }

  .active {
    color: ${(p) => p.theme.textColor};
  }

  hr {
    border: 1px solid ${(p) => p.theme.primaryColor};
    margin: 30px 0;
  }

  @media all and (min-width: 450px) {
    ${scrollBar};
  }

  /*             */
  /* Notes STYLES */
  /*             */
  ${notestyles}

  
  /*             */
  /* Prismjs STYLES */
  /*             */
  ${PrismJsStyles}
`;
export default GlobalStyle;
