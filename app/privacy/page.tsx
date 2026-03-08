import Link from "next/link";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-[#888] hover:text-white transition text-sm mb-8 inline-block">
          &larr; Retour
        </Link>
        <h1 className="text-3xl font-bold text-[#F5F0E8] mb-8">Politique de confidentialite</h1>

        <div className="space-y-6 text-[#ccc] text-sm leading-relaxed">
          <p>Derniere mise a jour : mars 2026</p>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">1. Donnees collectees</h2>
            <p>
              OneShot collecte les donnees suivantes : photos prises lors des events,
              identifiants d&apos;appareils, et codes d&apos;acces aux events. Aucune donnee
              personnelle nominative n&apos;est requise pour utiliser l&apos;application.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">2. Utilisation des donnees</h2>
            <p>
              Les donnees sont utilisees uniquement pour le fonctionnement du service :
              stockage temporaire des photos, gestion des events et affichage des galeries.
              Nous ne vendons ni ne partageons vos donnees avec des tiers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">3. Stockage et securite</h2>
            <p>
              Les photos et donnees sont stockees de maniere securisee via des services
              cloud conformes au RGPD. Les donnees sont chiffrees en transit et au repos.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">4. Conservation</h2>
            <p>
              Les photos et donnees d&apos;events sont conservees pendant la duree de
              l&apos;event et peuvent etre supprimees a tout moment par l&apos;organisateur.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">5. Vos droits</h2>
            <p>
              Conformement au RGPD, vous disposez d&apos;un droit d&apos;acces, de
              rectification et de suppression de vos donnees. Contactez-nous a{" "}
              <a href="mailto:contact@oneshot-app.com" className="text-[#F5F0E8] underline">
                contact@oneshot-app.com
              </a>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">6. Contact</h2>
            <p>
              Pour toute question relative a cette politique, contactez-nous a{" "}
              <a href="mailto:contact@oneshot-app.com" className="text-[#F5F0E8] underline">
                contact@oneshot-app.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
