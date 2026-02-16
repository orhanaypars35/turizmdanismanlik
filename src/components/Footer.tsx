"use client";

import {
  Mail24Regular,
  Phone24Regular,
  Location24Regular,
  Globe24Regular,
} from "@fluentui/react-icons";
import Link from "next/link";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white mb-4">
              OY Consultant
            </h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              10 yılı aşkın deneyimimizle Turizm İşletme Belgesi, Gastronomi
              Belgesi, Otel Ruhsatlandırma ve Marka Otel Danışmanlığı
              süreçlerinde T.C. Bakanlıkları nezdinde profesyonel hizmet
              sunuyoruz.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <title>Facebook</title>
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-pink-600 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <title>Instagram</title>
                  <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-black flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <title>Twitter / X</title>
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-700 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <title>LinkedIn</title>
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">
              Hızlı Linkler
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link
                  href="/kurumsal"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Kurumsal
                </Link>
              </li>
              <li>
                <Link
                  href="/hizmetler"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Hizmetlerimiz
                </Link>
              </li>
              <li>
                <Link
                  href="/destinasyonlar"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Destinasyonlar
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/iletisim"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">
              Hizmetlerimiz
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/hizmetler/yurt-disi-turlar"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Yurt Dışı Turlar
                </Link>
              </li>
              <li>
                <Link
                  href="/hizmetler/yurt-ici-turlar"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Yurt İçi Turlar
                </Link>
              </li>
              <li>
                <Link
                  href="/hizmetler/vize-islemleri"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Vize İşlemleri
                </Link>
              </li>
              <li>
                <Link
                  href="/hizmetler/otel-rezervasyon"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Otel Rezervasyonu
                </Link>
              </li>
              <li>
                <Link
                  href="/hizmetler/ucak-bileti"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Uçak Bileti
                </Link>
              </li>
              <li>
                <Link
                  href="/hizmetler/kurumsal-organizasyon"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Kurumsal Organizasyon
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Location24Regular className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm">İzmir , Türkiye</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone24Regular className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:+902121234567"
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    +90 (212) 123 45 67
                  </a>
                  <a
                    href="tel:+905321234567"
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    +90 (532) 123 45 67
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail24Regular className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <a
                  href="mailto:info@oyconsult.com"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  info@oyconsult.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Globe24Regular className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <a
                  href="https://www.oyconsult.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  www.oyconsult.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm text-center md:text-left">
              © {currentYear} OY Consult Danışmanlık. Tüm hakları saklıdır.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                href="/gizlilik-politikasi"
                className="text-slate-500 hover:text-white transition-colors text-sm"
              >
                Gizlilik Politikası
              </Link>
              <Link
                href="/kullanim-kosullari"
                className="text-slate-500 hover:text-white transition-colors text-sm"
              >
                Kullanım Koşulları
              </Link>
              <Link
                href="/kvkk"
                className="text-slate-500 hover:text-white transition-colors text-sm"
              >
                KVKK
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
