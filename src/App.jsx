import React, { useEffect, useState } from "react";
import PersonalPage from "./pages/PersonalPage";
import PortfolioPage from "./pages/PortfolioPage";
import { assetUrl } from "./configs/assets";

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const [isPersonalPage, setIsPersonalPage] = useState(window.location.hash === "#/personal");
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--portfolio-cursor",
      `url("${assetUrl("cursors/reference-pointer.png")}") 9 7, pointer`,
    );
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setIsPersonalPage(window.location.hash === "#/personal");
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");
  const pageProps = { theme, onToggleTheme: toggleTheme };

  return isPersonalPage ? <PersonalPage {...pageProps} /> : <PortfolioPage {...pageProps} />;
}
