import React from "react";
import { AiOutlineGithub, AiFillLinkedin } from "react-icons/ai";
import { MdWhatsapp, MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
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

const channelLinkClass =
  "group flex items-center gap-3 text-slate-800 transition-colors hover:text-cyan-600 dark:text-gray-300 dark:hover:text-cyan-300";

const Contact = () => {
  return (
    <section
      id="contact"
      className="mx-auto mb-10 flex w-full flex-col px-5 md:max-w-2xl md:px-0 xl:max-w-4xl"
    >
      <AnimatedJumbo>
        <h1 className="font-display text-shadow-light dark:text-shadow mb-8 mt-4 text-center text-3xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-left md:text-[40px]">
          <TranslationWrapper translationKey="contact.title" />
        </h1>
      </AnimatedJumbo>

      <div className="mb-10 border-l-2 border-cyan-500 bg-cyan-500/5 px-5 py-5 dark:border-cyan-300 dark:bg-cyan-300/5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-300">
          <TranslationWrapper translationKey="contact.availabilityBadge" />
        </p>
        <p className="mt-2 text-base font-semibold text-slate-900 dark:text-white md:text-lg">
          <TranslationWrapper translationKey="contact.availability" />
        </p>
        <p className="mt-3 flex items-start gap-2 text-sm text-slate-700 dark:text-gray-300 md:text-base">
          <MdLocationOn
            className="mt-0.5 shrink-0 text-cyan-600 dark:text-cyan-300"
            size={18}
            aria-hidden="true"
          />
          <span>
            <span className="font-semibold text-cyan-600 dark:text-cyan-300">
              <TranslationWrapper translationKey="contact.locationLabel" />
              {": "}
            </span>
            <TranslationWrapper translationKey="contact.location" />
          </span>
        </p>
      </div>

      <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-300">
        <TranslationWrapper translationKey="contact.channelsHeading" />
      </h2>

      <ul className="flex flex-col gap-4 text-sm md:text-base">
        <li>
          <a href={`mailto:${EMAIL}`} className={channelLinkClass}>
            <MdEmail size={22} aria-hidden="true" />
            <span>
              <span className="font-semibold">
                <TranslationWrapper translationKey="contact.emailLabel" />
                {": "}
              </span>
              {EMAIL}
            </span>
          </a>
        </li>
        <li>
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className={channelLinkClass}
          >
            <MdPhone size={22} aria-hidden="true" />
            <span>
              <span className="font-semibold">
                <TranslationWrapper translationKey="contact.phoneLabel" />
                {": "}
              </span>
              {PHONE}
            </span>
          </a>
        </li>
        <li>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className={channelLinkClass}
          >
            <AiFillLinkedin size={22} aria-hidden="true" />
            <span className="font-semibold">
              <TranslationWrapper translationKey="contact.linkedinLabel" />
            </span>
          </a>
        </li>
        <li>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className={channelLinkClass}
          >
            <AiOutlineGithub size={22} aria-hidden="true" />
            <span className="font-semibold">
              <TranslationWrapper translationKey="contact.githubLabel" />
            </span>
          </a>
        </li>
        <li>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={channelLinkClass}
          >
            <MdWhatsapp size={22} aria-hidden="true" />
            <span className="font-semibold">
              <TranslationWrapper translationKey="contact.whatsappLabel" />
            </span>
          </a>
        </li>
      </ul>

      <div className="mt-8">
        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg border border-cyan-500 bg-[#1b2129] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-cyan-500 hover:text-[#1b2129] dark:border-cyan-300 dark:hover:bg-cyan-300"
        >
          <TranslationWrapper translationKey="jumbo.ctaCv" />
        </a>
      </div>
    </section>
  );
};

export { Contact };
