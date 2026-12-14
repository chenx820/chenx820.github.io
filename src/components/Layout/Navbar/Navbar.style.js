import styled from "styled-components";

export const NavWrapper = styled.header`
  position: fixed;
  z-index: 1000;
  top: 0;
  inset-inline: 0;
  background: ${(p) =>
    p.theme.dark ? "rgba(28,32,46,.96)" : "rgba(250,252,254,.96)"};
  backdrop-filter: blur(10px);
  border-bottom: 1px solid ${(p) => p.theme.borderColor};
`;

export const NavContent = styled.div`
  margin: auto;
  width: 80%;
  max-width: 940px;
  height: 68px;
  display: flex;
  align-items: center;
  gap: 24px;
  font: 700 1rem ${(p) => p.theme.secondaryFontFamily};
  .logo {
    margin-right: auto;
  }
  img {
    display: block;
  }
  button {
    color: ${(p) => p.theme.textColor};
    background: none;
    border: 0;
    cursor: pointer;
    min-height: 36px;
    min-width: 28px;
    padding: 0;
  }
  nav {
    display: flex;
    gap: clamp(14px, 2.2vw, 29px);
  }
  nav a {
    text-transform: capitalize;
  }
  nav a[aria-current],
  nav a:hover {
    color: ${(p) => p.theme.textColor};
  }
  nav a:hover {
    text-decoration: underline;
    text-underline-offset: 5px;
  }
  .menu {
    display: none;
  }
  @media ${(p) => p.theme.media.tablet} {
    height: 56px;
    width: 90%;
    gap: 12px;
    .logo img {
      width: 27px;
      height: 27px;
    }
    .menu {
      display: block;
      order: 1;
    }
    nav {
      display: none;
      position: absolute;
      inset: 100% 0 auto;
      max-height: calc(100dvh - 56px);
      overflow: auto;
      padding: 10px 5% 16px;
      background: ${(p) => p.theme.bgColor};
      border-block: 1px solid ${(p) => p.theme.borderColor};
      box-shadow: ${(p) => p.theme.shadowSmall};
    }
    nav[data-open="true"] {
      display: grid;
      gap: 0;
    }
    nav a {
      padding: 13px 0;
    }
  }
`;
