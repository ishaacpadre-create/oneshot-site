import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col">
      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20">
        <Image
          src="/logo.png"
          alt="OneShot"
          width={160}
          height={160}
          className="rounded-[32px] mb-6"
          priority
        />
        <h1 className="text-4xl md:text-5xl font-bold text-[#F5F0E8] text-center mb-4">
          OneShot
        </h1>
        <p className="text-lg md:text-xl text-[#888] text-center max-w-md mb-10">
          Un instant. Une chance. Zero retake.
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl w-full mb-16">
          <Feature
            icon="📸"
            title="Creez un event"
            desc="Lancez un event photo en quelques secondes et partagez le code avec vos invites."
          />
          <Feature
            icon="⚡"
            title="Une seule chance"
            desc="Chaque invite prend une unique photo. Pas de filtre, pas de retake. L'instant pur."
          />
          <Feature
            icon="🎞️"
            title="Le reveal"
            desc="Decouvrez toutes les photos en meme temps. L'effet surprise garanti."
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://apps.apple.com"
            className="bg-[#F5F0E8] text-[#0A0A0A] font-bold px-8 py-3 rounded-xl text-center hover:opacity-90 transition"
          >
            Bientot sur iOS
          </a>
          <a
            href="https://play.google.com"
            className="border-2 border-[#F5F0E8] text-[#F5F0E8] font-semibold px-8 py-3 rounded-xl text-center hover:bg-[#F5F0E8]/10 transition"
          >
            Bientot sur Android
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1A1A1A] py-8 px-6">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#888]">
          <p>&copy; {new Date().getFullYear()} OneShot. Tous droits reserves.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-white transition">
              Politique de confidentialite
            </a>
            <a href="/terms" className="hover:text-white transition">
              CGU
            </a>
            <a href="mailto:contact@oneshot-app.com" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="bg-[#1A1A1A] rounded-2xl p-6 text-center">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-[#F5F0E8] font-semibold text-lg mb-2">{title}</h3>
      <p className="text-[#888] text-sm">{desc}</p>
    </div>
  );
}
