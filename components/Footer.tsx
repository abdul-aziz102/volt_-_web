import { contactInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t-2 border-[#C9A84C]/50 bg-[#070707]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFD700] to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-10 text-center">
        <p className="font-[family-name:var(--font-goldman)] text-lg tracking-[0.2em] text-[#FFD700]">
          ⚡ AZ.<span className="text-[#C9A84C]">Electric</span>
          <span className="mx-3 text-[#A0A0A0]">|</span>
          <span className="text-[#FFD700]">{"</> "}AZ.</span>
          <span className="text-[#C9A84C]">Tech</span>
        </p>

        <p className="mt-3 font-[family-name:var(--font-rajdhani)] text-sm italic text-[#A0A0A0] sm:text-base">
          “Your Trusted Partner for Complete Electrical &amp; Comprehensive Tech
          Solutions”
        </p>

        <div className="mt-6 flex justify-center gap-5 text-xl text-[#C9A84C]">
          <a
            href={`tel:${contactInfo.phone1}`}
            aria-label="Call"
            className="transition hover:text-[#FFD700] hover:drop-shadow-[0_0_8px_#FFD700]"
          >
            📞
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            aria-label="Email"
            className="transition hover:text-[#FFD700] hover:drop-shadow-[0_0_8px_#FFD700]"
          >
            ✉️
          </a>
          <a
            href={`https://wa.me/${contactInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="transition hover:text-[#FFD700] hover:drop-shadow-[0_0_8px_#FFD700]"
          >
            💬
          </a>
        </div>

        <p className="mt-6 font-[family-name:var(--font-rajdhani)] text-xs uppercase tracking-[0.35em] text-[#A0A0A0]">
          © 2025 Abdul Aziz · AZ Electronic &amp; AZ Tech
        </p>
      </div>
    </footer>
  );
}
