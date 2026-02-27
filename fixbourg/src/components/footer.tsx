import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("common");

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-xl mb-4">{t("company")}</h3>
            <p className="text-gray-400">{t("tagline")}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-400">
              <p>{t("address")}</p>
              <p>{t("city")}</p>
              <p>{t("country")}</p>
              <p>
                <a href={`tel:${t("phone")}`} className="hover:text-white">
                  {t("phone")}
                </a>
              </p>
              <p>
                <a href={`mailto:${t("email")}`} className="hover:text-white">
                  {t("email")}
                </a>
              </p>
              <p>
                <a href={t("website")} className="hover:text-white">
                  {t("website")}
                </a>
              </p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Horaires</h4>
            <div className="space-y-2 text-gray-400">
              <p>Lundi - Vendredi: 9h00 - 18h00</p>
              <p>Samedi: 10h00 - 16h00</p>
              <p>Dimanche: Fermé</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} {t("company")}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
