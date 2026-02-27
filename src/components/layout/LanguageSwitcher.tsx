"use client";

import React, { useState } from "react";

const languages = [
  { code: "fr", label: "FR", name: "Français" },
  { code: "de", label: "DE", name: "Deutsch" },
  { code: "en", label: "EN", name: "English" },
];

export function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("fr");

  const handleLanguageChange = (code: string) => {
    setCurrentLang(code);
    setIsOpen(false);
    // In production, this would trigger next-intl locale change
    if (typeof window !== "undefined") {
      document.cookie = `NEXT_LOCALE=${code};path=/;max-age=31536000`;
      window.location.reload();
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1 px-2 py-1.5 text-sm font-medium rounded-lg hover:bg-accent transition-colors duration-200"
      >
        <span>{languages.find((l) => l.code === currentLang)?.label}</span>
        <svg className="w-3 h-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-36 rounded-xl border bg-popover shadow-xl animate-fade-in overflow-hidden">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-accent transition-colors ${
                currentLang === lang.code ? "text-gold-500 font-medium" : ""
              }`}
            >
              <span className="font-medium">{lang.label}</span>
              <span className="ml-2 text-muted-foreground">{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
