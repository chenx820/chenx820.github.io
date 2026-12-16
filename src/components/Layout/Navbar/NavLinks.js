import React from "react";
import { Link, useTranslation } from "gatsby-plugin-react-i18next";

const routes = ["home", "research", "publications", "notes", "moments"];
export default function NavLinks({ onNavigate }) {
  const { t } = useTranslation();
  return routes.map((name) => (
    <Link
      key={name}
      to={name === "home" ? "/" : `/${name}/`}
      onClick={onNavigate}
    >
      {t(`nav.${name}`)}
    </Link>
  ));
}
