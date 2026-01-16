import { useEffect, useState } from "react";
import { useLocation, Redirect } from "wouter";
import LandingPage from "./LandingPage.jsx";

export default function LanguageRedirect() {
  const [lang, setLang] = useState(null);

  useEffect(() => {
    const savedLang = localStorage.getItem("i18nextLng");
    if (savedLang) {
      setLang(savedLang.startsWith("pl") ? "pl" : "en");
      return;
    }

    const browserLang = navigator.language || "en";
    const detectedLang = browserLang.startsWith("pl") ? "pl" : "en";
    localStorage.setItem("i18nextLng", detectedLang);
    setLang(detectedLang);
  }, []);

  // Show the landing page immediately with detected language
  if (!lang) {
    return <LandingPage lang="en" />;
  }

  return <LandingPage lang={lang} />;
}
