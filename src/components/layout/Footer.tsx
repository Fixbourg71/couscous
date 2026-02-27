"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { COMPANY_INFO } from "@/lib/utils";

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <span className="text-black font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-bold text-white">
                Fix<span className="text-gold-500">bourg</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              {t("footer.description")}
            </p>
            <div className="flex space-x-3">
              <a href="https://fixbourg.ch" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                fixbourg.ch
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t("footer.quickLinks")}</h3>
            <ul className="space-y-2.5">
              {[
                { href: "/services", label: t("nav.services") },
                { href: "/pricing", label: t("nav.pricing") },
                { href: "/booking", label: t("nav.booking") },
                { href: "/faq", label: t("nav.faq") },
                { href: "/contact", label: t("nav.contact") },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-gold-500 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t("footer.legal")}</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/privacy" className="text-sm text-gray-400 hover:text-gold-500 transition-colors duration-200">
                  {t("footer.privacy")}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-gray-400 hover:text-gold-500 transition-colors duration-200">
                  {t("footer.terms")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t("common.contact")}</h3>
            <ul className="space-y-3">
              <li className="text-sm text-gray-400">
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-0.5">{t("common.address")}</span>
                {COMPANY_INFO.address}<br />
                {COMPANY_INFO.postalCode} {COMPANY_INFO.city}<br />
                {COMPANY_INFO.country}
              </li>
              <li className="text-sm text-gray-400">
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-0.5">{t("common.phone")}</span>
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-gold-500 transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="text-sm text-gray-400">
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-0.5">{t("common.email")}</span>
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-gold-500 transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. {t("footer.allRights")}.
          </p>
          <p className="text-xs text-gray-600">
            {COMPANY_INFO.fullAddress} &middot; {COMPANY_INFO.phone} &middot; {COMPANY_INFO.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
