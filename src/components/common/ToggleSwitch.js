import React, { useContext } from "react";
import { useTranslation } from "gatsby-plugin-react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ThemeToggleContext from "../Layout/ThemeToggleContext";

export default function ToggleSwitch() {
  const { theme, toggleTheme } = useContext(ThemeToggleContext);
  const { t } = useTranslation();
  return (
    <button
      type="button"
      aria-label={t("common.toggle-theme")}
      aria-pressed={theme === "dark"}
      onClick={toggleTheme}
    >
      <FontAwesomeIcon icon={theme === "light" ? "moon" : "sun"} />
    </button>
  );
}
