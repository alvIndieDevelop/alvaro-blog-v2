import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["en", "es"],

  // Used when no locale matches
  defaultLocale: "en",

  // Explicit locale prefixes, including the default locale
  // English: /en/about, /en/forge, /en/blog
  // Spanish: /es/about, /es/forge, /es/blog
  localePrefix: "always",
});

// Type for supported locales
export type Locale = (typeof routing.locales)[number];
