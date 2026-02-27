"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-gold-400 to-gold-600" />
            <span className="text-xl font-bold">Fixbourg</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            <Link href="/" className="text-sm font-medium hover:text-gold-600 transition-colors">
              Accueil
            </Link>
            <Link href="/services" className="text-sm font-medium hover:text-gold-600 transition-colors">
              Services
            </Link>
            <Link href="/pricing" className="text-sm font-medium hover:text-gold-600 transition-colors">
              Tarifs
            </Link>
            <Link href="/faq" className="text-sm font-medium hover:text-gold-600 transition-colors">
              FAQ
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-gold-600 transition-colors">
              Contact
            </Link>
            <Link href="/booking">
              <Button variant="gold" size="sm">
                Prendre RDV
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="sm">
                Connexion
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link href="/" className="block py-2 text-sm font-medium hover:text-gold-600">
              Accueil
            </Link>
            <Link href="/services" className="block py-2 text-sm font-medium hover:text-gold-600">
              Services
            </Link>
            <Link href="/pricing" className="block py-2 text-sm font-medium hover:text-gold-600">
              Tarifs
            </Link>
            <Link href="/faq" className="block py-2 text-sm font-medium hover:text-gold-600">
              FAQ
            </Link>
            <Link href="/contact" className="block py-2 text-sm font-medium hover:text-gold-600">
              Contact
            </Link>
            <Link href="/booking" className="block py-2">
              <Button variant="gold" size="sm" className="w-full">
                Prendre RDV
              </Button>
            </Link>
            <Link href="/login" className="block py-2">
              <Button variant="outline" size="sm" className="w-full">
                Connexion
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
