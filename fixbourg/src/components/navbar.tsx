"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";

export function Navbar() {
  const t = useTranslations("nav");
  const params = useParams();
  const locale = params.locale as string;

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href={`/${locale}`} className="font-bold text-2xl text-blue-600">
            Fixbourg
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link href={`/${locale}`} className="hover:text-blue-600">
              {t("home")}
            </Link>
            <Link href={`/${locale}/services`} className="hover:text-blue-600">
              {t("services")}
            </Link>
            <Link href={`/${locale}/pricing`} className="hover:text-blue-600">
              {t("pricing")}
            </Link>
            <Link href={`/${locale}/booking`} className="hover:text-blue-600">
              {t("booking")}
            </Link>
            <Link href={`/${locale}/faq`} className="hover:text-blue-600">
              {t("faq")}
            </Link>
            <Link href={`/${locale}/contact`} className="hover:text-blue-600">
              {t("contact")}
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <select
              className="border rounded px-2 py-1"
              onChange={(e) => {
                const newLocale = e.target.value;
                window.location.href = window.location.pathname.replace(
                  `/${locale}`,
                  `/${newLocale}`
                );
              }}
              value={locale}
            >
              <option value="fr">FR</option>
              <option value="de">DE</option>
              <option value="en">EN</option>
            </select>
            <Link
              href={`/${locale}/auth/login`}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              {t("login")}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
