import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "İletişim | Turizm Danışmanlık",
  description:
    "Turizm belgelendirme ve danışmanlık hizmetleri için bizimle iletişime geçin.",
};

export default function IletisimPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 py-12 sm:py-16 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            İletişime Geçin
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Turizm belgelendirme ve danışmanlık hizmetlerimiz hakkında detaylı
            bilgi almak için bize ulaşın.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Telefon Kartı */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Phone className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 mb-2">Telefon</h3>
                <a
                  href="tel:+905XXXXXXXXX"
                  className="text-slate-600 hover:text-blue-600 transition-colors block mb-1"
                >
                  +90 5XX XXX XX XX
                </a>
                <a
                  href="tel:+902XXXXXXXXX"
                  className="text-slate-600 hover:text-blue-600 transition-colors block"
                >
                  +90 2XX XXX XX XX
                </a>
              </div>
            </div>
          </div>

          {/* E-posta Kartı */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <Mail className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 mb-2">E-posta</h3>
                <a
                  href="mailto:info@turizmdanismanlik.com"
                  className="text-slate-600 hover:text-green-600 transition-colors block mb-1"
                >
                  info@turizmdanismanlik.com
                </a>
                <a
                  href="mailto:destek@turizmdanismanlik.com"
                  className="text-slate-600 hover:text-green-600 transition-colors block"
                >
                  destek@turizmdanismanlik.com
                </a>
              </div>
            </div>
          </div>

          {/* WhatsApp Kartı */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 p-3 rounded-lg">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="#25D366"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <title>WhatsApp</title>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 mb-2">WhatsApp</h3>
                <a
                  href="https://wa.me/905XXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-emerald-600 transition-colors block"
                >
                  Hemen mesaj gönderin
                </a>
                <p className="text-sm text-slate-500 mt-1">7/24 Hızlı yanıt</p>
              </div>
            </div>
          </div>
        </div>

        {/* Adres ve Çalışma Saatleri */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Adres */}
          <div className="bg-white rounded-xl p-8 shadow-md border border-slate-200">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <MapPin className="h-6 w-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 text-xl mb-3">
                  Ofis Adresimiz
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Örnek Mahallesi, Turizm Caddesi No: 123
                  <br />
                  Merkez / İstanbul
                  <br />
                  Türkiye 34XXX
                </p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Örnek+Mahallesi+İstanbul"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-purple-600 hover:text-purple-700 font-medium"
            >
              Haritada Gör
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <title>Dış bağlantı ikonu</title>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>

          {/* Çalışma Saatleri */}
          <div className="bg-white rounded-xl p-8 shadow-md border border-slate-200">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 text-xl mb-4">
                  Çalışma Saatlerimiz
                </h3>
                <div className="space-y-2 text-slate-600">
                  <div className="flex justify-between">
                    <span className="font-medium">Pazartesi - Cuma:</span>
                    <span>09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Cumartesi:</span>
                    <span>10:00 - 15:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Pazar:</span>
                    <span className="text-slate-500">Kapalı</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-linear-to-r from-slate-900 to-slate-800 rounded-2xl p-8 sm:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Hizmetlerimiz Hakkında Bilgi Alın
          </h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Turizm belgelendirme süreçlerinde profesyonel danışmanlık ve tam
            destek sağlıyoruz. İşletmeniz için en uygun çözümü birlikte
            belirleyelim.
          </p>
          <Link
            href="/hizmetler"
            className="inline-flex items-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-lg font-semibold hover:bg-slate-100 transition-colors shadow-lg"
          >
            Hizmetlerimizi İnceleyin
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <title>Sağ ok ikonu</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <p className="text-slate-700">
            <span className="font-semibold">Not:</span> Randevu almak için
            lütfen önceden iletişime geçiniz. Yoğun dönemlerde yanıt süremiz
            değişiklik gösterebilir.
          </p>
        </div>
      </div>
    </div>
  );
}
