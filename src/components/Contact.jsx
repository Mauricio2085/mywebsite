import React from "react";
import { AiOutlineGithub, AiFillLinkedin } from "react-icons/ai";
import { MdWhatsapp, MdEmail } from "react-icons/md";
import TranslationWrapper from "./TranslationWrapper";
import AnimatedJumbo from "./AnimatedJumbo";

const CV_URL =
  "https://drive.google.com/file/d/1fj2d6UDWcFvXW36W7vBSjLvpzcqTvkrl/view?usp=sharing";
const EMAIL = "maoca2085@gmail.com";
const LINKEDIN =
  "https://www.linkedin.com/in/jose-mauricio-ocampo-marulanda-92380a81";
const GITHUB = "https://github.com/Mauricio2085";
const WHATSAPP = "https://wa.me/573106789371";
const PHONE = "+57 310 678 9371";

const Contact = () => {
  return (
    <section
      id="contact"
      className="mx-auto mb-10 flex w-full flex-col px-5 md:max-w-2xl md:px-0 xl:max-w-4xl"
    >
      <AnimatedJumbo>
        <h1 className="text-shadow-light dark:text-shadow mb-8 mt-4 text-center text-3xl font-semibold italic text-slate-800 dark:text-white md:text-left md:text-[40px]">
          <TranslationWrapper translationKey="contact.title" />
        </h1>
      </AnimatedJumbo>
      <p className="mb-4 text-sm font-semibold text-cyan-500 dark:text-cyan-300 md:text-base">
        <TranslationWrapper translationKey="contact.availability" />
      </p>
      <p className="mb-8 text-sm text-slate-800 dark:text-gray-300 md:text-base">
        <TranslationWrapper translationKey="contact.location" />
      </p>
      <ul className="flex flex-col gap-3 text-sm text-slate-800 dark:text-gray-300 md:text-base">
        <li>
          <span className="font-semibold text-cyan-500 dark:text-cyan-300">
            <TranslationWrapper translationKey="contact.emailLabel" />
            {": "}
          </span>
          <a className="underline-offset-2 hover:underline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </li>
        <li>
          <span className="font-semibold text-cyan-500 dark:text-cyan-300">
            <TranslationWrapper translationKey="contact.phoneLabel" />
            {": "}
          </span>
          <a className="underline-offset-2 hover:underline" href={`tel:${PHONE.replace(/\s/g, "")}`}>
            {PHONE}
          </a>
        </li>
        <li>
          <a
            className="font-semibold text-cyan-500 underline-offset-2 hover:underline dark:text-cyan-300"
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <TranslationWrapper translationKey="jumbo.ctaCv" />
          </a>
        </li>
      </ul>
      <div className="mt-8 flex items-center gap-2">
        <a
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex h-12 w-12 items-center justify-center text-slate-800 hover:text-cyan-500 dark:text-gray-300 dark:hover:text-cyan-300"
        >
          <AiFillLinkedin size={32} />
        </a>
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="flex h-12 w-12 items-center justify-center text-slate-800 hover:text-cyan-500 dark:text-gray-300 dark:hover:text-cyan-300"
        >
          <AiOutlineGithub size={32} />
        </a>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex h-12 w-12 items-center justify-center text-slate-800 hover:text-cyan-500 dark:text-gray-300 dark:hover:text-cyan-300"
        >
          <MdWhatsapp size={32} />
        </a>
        <a
          href={`mailto:${EMAIL}`}
          aria-label="Email"
          className="flex h-12 w-12 items-center justify-center text-slate-800 hover:text-cyan-500 dark:text-gray-300 dark:hover:text-cyan-300"
        >
          <MdEmail size={32} />
        </a>
      </div>
    </section>
  );
};

export { Contact };
