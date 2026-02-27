import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded-md bg-gradient-to-br from-gold-400 to-gold-600" />
              <span className="text-xl font-bold">Fixbourg</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Réparation professionnelle de smartphones, tablettes, ordinateurs et consoles en Suisse.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Impasse de la Colline 3</p>
              <p>1754 Avry-sur-Matran</p>
              <p>Switzerland</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Liens Rapides</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-gold-600 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-muted-foreground hover:text-gold-600 transition-colors">
                  Tarifs
                </Link>
              </li>
              <li>
                <Link href="/booking" className="text-muted-foreground hover:text-gold-600 transition-colors">
                  Prendre RDV
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-muted-foreground hover:text-gold-600 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-gold-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="tel:+41791901978" className="hover:text-gold-600 transition-colors">
                  +41 79 190 19 78
                </a>
              </li>
              <li>
                <a href="mailto:fixbourg@gmail.com" className="hover:text-gold-600 transition-colors">
                  fixbourg@gmail.com
                </a>
              </li>
              <li>
                <a href="https://fixbourg.ch" target="_blank" rel="noopener noreferrer" className="hover:text-gold-600 transition-colors">
                  fixbourg.ch
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Mentions Légales</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-gold-600 transition-colors">
                  Politique de Confidentialité
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-gold-600 transition-colors">
                  Conditions Générales
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-muted-foreground hover:text-gold-600 transition-colors">
                  Connexion
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2026 Fixbourg. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
