"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/icon.png"
                alt="OY Consultant Logo"
                width={40}
                height={40}
                className="h-10 w-15"
              />
              <h3 className="text-xl font-bold text-slate-900">
                OY Consultant
              </h3>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm">
              10 yılı aşkın deneyimimizle Turizm İşletme Belgesi, Gastronomi
              Belgesi, Otel Ruhsatlandırma ve Marka Otel Danışmanlığı
              süreçlerinde T.C. Bakanlıkları nezdinde profesyonel hizmet
              sunuyoruz.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-900 font-semibold text-base mb-4">
              Hızlı Linkler
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link
                  href="/#referanslar"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  Referanslar
                </Link>
              </li>
              <li>
                <Link
                  href="/hizmetler"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  Hizmetlerimiz
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/iletisim"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-slate-900 font-semibold text-base mb-4">
              Popüler Hizmetler
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/hizmetler/turizm-isletme-belgesi"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  Turizm İşletme Belgesi
                </Link>
              </li>
              <li>
                <Link
                  href="/hizmetler/gastronomi-turizm-belgesi"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  Gastronomi Turizm Belgesi
                </Link>
              </li>
              <li>
                <Link
                  href="/hizmetler/turizm-yatirim-belgesi"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  Turizm Yatırım Belgesi
                </Link>
              </li>
              <li>
                <Link
                  href="/hizmetler/ozel-tesis-turizm-belgesi"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  Özel Tesis Turizm Belgesi
                </Link>
              </li>
              <li>
                <Link
                  href="/hizmetler/seyahat-acentasi-belgesi"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  Seyahat Acentası Belgesi
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-slate-900 font-semibold text-base mb-4">
              İletişim
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <a
                  href="https://www.google.com/maps?rlz=1C1MMCH_trTR1160TR1160&um=1&ie=UTF-8&fb=1&gl=tr&sa=X&geocode=KVuZPsys2bsUMRTvxCgzJirC&daddr=Donanmacı,+Salah+Birsel+Sk.+No:16/1,+35580+Karşıyaka/İzmir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  Donanmacı, Salah Birsel Sk. No:16/1,
                  <br />
                  35580 Karşıyaka/İzmir
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <a
                  href="tel:+905331679997"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm font-medium"
                >
                  0533 167 99 97
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <a
                  href="mailto:info@oyconsult.com"
                  className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
                >
                  info@oyconsult.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                <div className="text-slate-600 text-sm">
                  <div>Pzt-Cmt: 09:00 - 18:30</div>
                  <div className="text-slate-500">Pazar Kapalı</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-600 text-sm text-center md:text-left">
              © {currentYear} OY Consultant Danışmanlık. Tüm hakları saklıdır.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                href="/gizlilik-politikasi"
                className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
              >
                Gizlilik Politikası
              </Link>
              <Link
                href="/kullanim-kosullari"
                className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
              >
                Kullanım Koşulları
              </Link>
              <Link
                href="/kvkk"
                className="text-slate-600 hover:text-blue-600 transition-colors text-sm"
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
