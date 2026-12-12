"use client";

import { useEffect } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import i18n from "../i18n/index";

function HtmlLang() {
  const { i18n: instance } = useTranslation();

  useEffect(() => {
    const apply = (lng) => {
      document.documentElement.lang = lng?.startsWith("en") ? "en" : "es";
    };
    apply(instance.resolvedLanguage || instance.language);
    instance.on("languageChanged", apply);
    return () => instance.off("languageChanged", apply);
  }, [instance]);

  return null;
}

export default function I18nClientProvider({ children }) {
  return (
    <I18nextProvider i18n={i18n}>
      <HtmlLang />
      {children}
    </I18nextProvider>
  );
}
