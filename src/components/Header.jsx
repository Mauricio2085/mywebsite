import React from "react";
import ThemeHandlerDropdowns from "./ThemeHandlerDropdowns";
import TranslationWrapper from "./TranslationWrapper";

const CV_URL =
  "https://drive.google.com/file/d/1fj2d6UDWcFvXW36W7vBSjLvpzcqTvkrl/view?usp=sharing";

const navLinkClass =
  "hover:text-shadow-light dark:hover:text-shadow ml-8 flex justify-end text-sm font-medium tracking-wide hover:text-cyan-600 dark:hover:text-cyan-300 xl:ml-11";

const Header = () => {
  return (
    <header className="mx-auto block w-full px-5 pt-6 text-2xl text-slate-800 dark:text-gray-300 md:flex md:max-w-2xl md:flex-row-reverse md:items-center md:justify-between md:px-0 md:pb-4 md:pt-8 xl:max-w-4xl">
      <ThemeHandlerDropdowns mobile={"mobile"} />
      <nav>
        <ul className="hidden md:flex md:h-7 md:w-full md:items-center md:justify-end md:text-base">
          <li id="resume" className={navLinkClass}>
            <a href={CV_URL} target="_blank" rel="noopener noreferrer">
              <TranslationWrapper translationKey="header.resume" />
            </a>
          </li>
          <li className={navLinkClass}>
            <a href="#portfolio">
              <TranslationWrapper translationKey="header.portfolio" />
            </a>
          </li>
          <li className={navLinkClass}>
            <a href="#outcomes">
              <TranslationWrapper translationKey="header.outcomes" />
            </a>
          </li>
          <li className={navLinkClass}>
            <a href="#about">
              <TranslationWrapper translationKey="header.about" />
            </a>
          </li>
          <li className={navLinkClass}>
            <a href="#stack">
              <TranslationWrapper translationKey="header.stack" />
            </a>
          </li>
          <li className={navLinkClass}>
            <a href="#contact">
              <TranslationWrapper translationKey="header.contact" />
            </a>
          </li>
          <ThemeHandlerDropdowns />
        </ul>
      </nav>
    </header>
  );
};

export { Header };
