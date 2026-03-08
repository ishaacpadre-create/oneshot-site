import Link from "next/link";

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-[#888] hover:text-white transition text-sm mb-8 inline-block">
          &larr; Retour
        </Link>
        <h1 className="text-3xl font-bold text-[#F5F0E8] mb-8">Conditions Generales d&apos;Utilisation</h1>

        <div className="space-y-6 text-[#ccc] text-sm leading-relaxed">
          <p>Derniere mise a jour : mars 2026</p>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">1. Objet</h2>
            <p>
              Les presentes CGU regissent l&apos;utilisation de l&apos;application mobile
              OneShot, editee par OneShot. OneShot est une application permettant de creer
              des events photo ou chaque participant prend une seule et unique photo.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">2. Acces au service</h2>
            <p>
              L&apos;application est accessible gratuitement. L&apos;organisateur cree un
              event et partage un code d&apos;acces aux participants. Aucun compte
              utilisateur n&apos;est requis.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">3. Responsabilites</h2>
            <p>
              Les utilisateurs sont responsables du contenu des photos qu&apos;ils publient
              via l&apos;application. Tout contenu illicite, offensant ou contraire aux
              bonnes moeurs est interdit. OneShot se reserve le droit de supprimer tout
              contenu inapproprie.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">4. Propriete intellectuelle</h2>
            <p>
              Les photos prises via OneShot restent la propriete de leurs auteurs.
              L&apos;application, son design et son code sont la propriete exclusive de
              OneShot.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">5. Limitation de responsabilite</h2>
            <p>
              OneShot ne saurait etre tenu responsable en cas de perte de donnees, de
              dysfonctionnement technique ou d&apos;indisponibilite temporaire du service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#F5F0E8] mb-2">6. Contact</h2>
            <p>
              Pour toute question, contactez-nous a{" "}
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
