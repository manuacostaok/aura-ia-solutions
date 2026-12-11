import { getWhatsAppUrl, INSTAGRAM_URL } from "@/data/site-config";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { LogoLockup } from "./Logo";

const iconLink =
  "flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-line hover:border-aqua hover:text-aqua";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-[1.5px] border-line pb-28 pt-12 sm:pb-12">
      <div className="shell flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <LogoLockup />
          <p className="label mt-4 text-dim">Páginas web · Catálogos · Automatización</p>
          <p className="mt-2 text-sm text-dim">Trabajamos con negocios de toda Argentina.</p>
        </div>

        <div className="flex items-center gap-3">
          {INSTAGRAM_URL && (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Aura Soft Solutions"
              className={iconLink}
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
          )}
          <a href={getWhatsAppUrl()} aria-label="WhatsApp de Aura Soft Solutions" className={iconLink}>
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>

        <p className="text-sm text-dim">© {year} Aura Soft Solutions</p>
      </div>
    </footer>
  );
}
