"use client";

import { useDarkMode } from "../hooks/useDarkMode"; // Aquí llamamos al hook
import { SettingsDropdown } from "./SettingsDropdown";
import { MobileDropdown } from "./MobileDropdown";

export default function ThemeHandlerDropdowns({ mobile }) {
  const [isDarkMode, setIsDarkMode] = useDarkMode();

  return (
    <>
      {mobile ? (
        <div className="h-12 w-12 md:hidden">
          <MobileDropdown setIsDarkMode={setIsDarkMode} IsDarkMode={isDarkMode} />
        </div>
      ) : (
        <li className="ml-8 flex justify-end xl:ml-11">
          <SettingsDropdown setIsDarkMode={setIsDarkMode} IsDarkMode={isDarkMode} type="desktop" />
        </li>
      )}
    </>
  );
}
