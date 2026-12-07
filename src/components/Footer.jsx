import React from "react";

const Footer = () => {
  return (
    <footer className="mx-auto flex w-full flex-col items-center justify-center px-5 pb-10 pt-4 text-xs text-slate-500 dark:text-gray-500 md:max-w-2xl md:px-0 xl:max-w-4xl">
      <p>© {new Date().getFullYear()} José Mauricio Ocampo</p>
    </footer>
  );
};

export { Footer };
