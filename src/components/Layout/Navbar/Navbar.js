import React, { useRef, useState } from "react";
import { Link, useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavWrapper, NavContent } from "./Navbar.style";
import NavLinks from "./NavLinks";
import LanguageSwitch from "@common/LanguageSwitch";
import ToggleSwitch from "@common/ToggleSwitch";
import logo from "@src/static/chen-orange.svg";

const Navbar = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const close = () => setOpen(false);
  return (
    <NavWrapper
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          close();
          toggle.current.focus();
        }
      }}
    >
      <NavContent>
        <Link
          className="logo"
          to="/"
          onClick={close}
          aria-label={t("global.name")}
        >
          <img src={logo} width="32" height="32" alt="" />
        </Link>
        <button
          type="button"
          className="menu"
          ref={toggle}
          aria-label={t(open ? "nav.close-menu" : "nav.open-menu")}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          <FontAwesomeIcon icon={open ? "times" : "bars"} />
        </button>
        <nav id="main-nav" data-open={open}>
          <NavLinks onNavigate={close} />
        </nav>
        <LanguageSwitch />
        <ToggleSwitch />
      </NavContent>
    </NavWrapper>
  );
};
export default Navbar;
