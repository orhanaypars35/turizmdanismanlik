"use client";

import { ChevronDown, CircleHelp, Lightbulb } from "lucide-react";
import Link from "next/link";
import Script from "next/script";
import { useState } from "react";

// Tip Tanımlaması
type FAQItem = {
  id: number;
  question: string;
  answer: React.ReactNode; // UI için (Linkler ve HTML içerebilir)
  schemaAnswer: string; // Google Botları için (Sadece düz metin)
};

// Geliştirilmiş, SEO Odaklı ve Satışa Yönlendiren Veri Seti
const faqs: FAQItem[] = [
  {
    id: 1,
    question: "Turizm İşletme Belgesi almak için hangi belgeler gereklidir?",
    schemaAnswer:
      "Turizm İşletme Belgesi için ticari sicil kaydı, tapu senedi, yapı kullanım izin belgesi, plan projeleri ve mimari projeler gereklidir. OY Consultant olarak tüm belgelendirme sürecini baştan sona yönetiyoruz.",
    answer: (
      <>
        Turizm İşletme Belgesi için ticari sicil kaydı, tapu senedi veya kira
        sözleşmesi, yapı kullanım izin belgesi, yangın güvenlik raporu, mimari
        projeler ve plan projeleri gereklidir.{" "}
        <span className="font-semibold">OY Consultant</span> olarak, bu
        belgelerin eksiksiz hazırlanması ve T.C. Kültür ve Turizm Bakanlığı'na
        sunulmasını titizlikle yönetiyoruz.
        <br />
        <Link
          href="/hizmetler"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          Turizm İşletme Belgesi hizmetimiz hakkında detaylı bilgi alın →
        </Link>
      </>
    ),
  },
  {
    id: 2,
    question:
      "Otel ruhsatlandırma süreci ne kadar sürer ve hangi aşamalardan oluşur?",
    schemaAnswer:
      "Otel ruhsatlandırma süreci ortalama 3-6 ay sürer ve mimari proje onayı, yapı kullanım izni ve işletme belgesi aşamalarından oluşur. OY Consultant ile süreç hızlanır ve sorunsuz ilerler.",
    answer: (
      <>
        Otel ruhsatlandırma süreci, projenin büyüklüğüne göre 3-6 ay arasında
        değişir. Mimari projelerin Bakanlık onayı, imar durumu kontrolü, yapı
        kullanım izni ve son olarak Turizm İşletme Belgesi alınması gerekir.
        <span className="font-semibold"> OY Consultant</span> olarak, tüm bu
        aşamaları eş zamanlı yöneterek süreci hızlandırıyor ve olası gecikmeleri
        önlüyoruz.
        <br />
        <Link
          href="/hakkimizda"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          Deneyimimiz ve çalışma sürecimiz hakkında bilgi alın →
        </Link>
      </>
    ),
  },
  {
    id: 3,
    question: "Gastronomi Belgesi başvurusu için şartlar nelerdir?",
    schemaAnswer:
      "Gastronomi Belgesi için restoran veya kafelerin gıda sektörü belgeleri, sağlık raporları ve işletme ruhsatı gereklidir. OY Consultant ile başvuru süreci profesyonelce yönetilir.",
    answer: (
      <>
        Gastronomi Belgesi başvurusu için işletmenizin gıda üretim belgesi,
        sağlık raporu, işletme ruhsatı ve menü içeriği gibi belgelerin hazır
        olması gerekir. Ayrıca T.C. Kültür ve Turizm Bakanlığı'nın belirlediği
        standartlara uygun fiziki koşulların sağlanması şarttır. Biz tüm süreci
        koordine ederek başvurunuzun hızlı ve sorunsuz sonuçlanmasını
        sağlıyoruz.
        <br />
        <Link
          href="/iletisim"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          Gastronomi Belgesi başvurunuz için iletişime geçin →
        </Link>
      </>
    ),
  },
  {
    id: 4,
    question: "Marka Otel danışmanlığı nedir ve neden önemlidir?",
    schemaAnswer:
      "Marka Otel danışmanlığı, otel işletmelerinin ulusal standartlara uygun tasarlanması ve pazarlanması sürecidir. OY Consultant ile oteller rekabet avantajı kazanır ve daha fazla müşteriye ulaşır.",
    answer: (
      <>
        Marka Otel danışmanlığı, otellerin kurumsal kimlik oluşturması, ulusal
        ve uluslararası standartlara uygun hizmet vermesi ve piyasada
        tanınabilir bir marka haline gelmesi sürecidir. Bu süreç, misafir
        deneyimini iyileştirirken pazarlama değerinizi de artırır.{" "}
        <span className="font-semibold">OY Consultant</span>
        ekibi, konsept geliştirmeden belgelendirmeye kadar tüm adımlarda
        yanınızdadır.
        <br />
        <Link
          href="/hizmetler"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          Marka Otel danışmanlığı hakkında daha fazla bilgi edinin →
        </Link>
      </>
    ),
  },
  {
    id: 5,
    question: "Bakanlık takip hizmetleriniz neleri kapsar?",
    schemaAnswer:
      "Bakanlık takip hizmetleri, T.C. Kültür ve Turizm Bakanlığı ile T.C. Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'ndaki tüm başvuru ve onay süreçlerini kapsar. OY Consultant tüm evrak ve takip işlemlerini yürütür.",
    answer: (
      <>
        Bakanlık takip hizmetlerimiz; belge başvuruları, mimari proje onayları,
        imar durumu sorgulama, yapı kullanım izni, yangın raporu takibi ve
        Turizm İşletme Belgesi süreçlerini kapsar. İki Bakanlık nezdindeki tüm
        resmi yazışma ve ziyaretleri sizin adınıza gerçekleştiriyoruz. Bu sayede
        zaman kaybetmeden işletmenizi açabilirsiniz.
        <br />
        <Link
          href="/iletisim"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          Bakanlık takip hizmetimizden faydalanmak için bize ulaşın →
        </Link>
      </>
    ),
  },
  {
    id: 6,
    question: "Mimari projelendirme hizmetiniz neleri içerir?",
    schemaAnswer:
      "Mimari projelendirme hizmetimiz, turizm tesisleri için Bakanlık standartlarına uygun proje hazırlama, onaylama ve revize süreçlerini içerir. OY Consultant deneyimli mimarlık ekibiyle çalışır.",
    answer: (
      <>
        Mimari projelendirme hizmetimiz, turizm tesislerinizin T.C. Kültür ve
        Turizm Bakanlığı standartlarına uygun olarak tasarlanmasını,
        çizimlerinin yapılmasını ve onay süreçlerinin yönetilmesini içerir. Oda
        düzenlerinden ortak alan planlamasına, yangın güvenliği standartlarından
        engelli erişimine kadar her detayı kontrol ediyoruz.
        <br />
        <Link
          href="/hakkimizda"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          Mimari projelendirme sürecimiz hakkında bilgi alın →
        </Link>
      </>
    ),
  },
  {
    id: 7,
    question: "TÜRSAB belgesi nedir ve İzmir'de nasıl alınır?",
    schemaAnswer:
      "TÜRSAB belgesi, seyahat acentası olarak yasal tur ve rezervasyon satışı için Türkiye Seyahat Acentaları Birliği üyeliği ile Kültür ve Turizm Bakanlığı işletme belgesidir. OY Consultant İzmir'de unvan, teminat ve başvuru sürecini yönetir.",
    answer: (
      <>
        TÜRSAB belgesi, ticari tur ve rezervasyon satışı için zorunludur. Süreç
        şirket kuruluşu, unvan, ofis-personel şartları, teminat ve Bakanlık
        işletme belgesi adımlarından oluşur.{" "}
        <span className="font-semibold">OY Consultant</span> İzmir&apos;de
        sıfırdan kuruluş veya hazır acenta devrini planlar.
        <br />
        <Link
          href="/blog/tursab-belgesi"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          TÜRSAB belgesi rehberini okuyun →
        </Link>
      </>
    ),
  },
  {
    id: 8,
    question: "Turizm ruhsatı İzmir ile turizm lisansı aynı belge midir?",
    schemaAnswer:
      "Turizm ruhsatı İzmir ve turizm lisansı günlük dilde Kültür ve Turizm Bakanlığı Turizm İşletme Belgesi'ni ifade eder. Belediye işyeri açma ruhsatı ise ayrı bir belgedir. OY Consultant her iki süreci birlikte planlar.",
    answer: (
      <>
        Turizm ruhsatı İzmir ve turizm lisansı, resmi adı Turizm İşletme Belgesi
        olan Bakanlık belgesini tarif eder. Belediye işyeri açma ruhsatı
        ayrıdır; ikisi birbirinin yerine geçmez.
        <br />
        <Link
          href="/blog/turizm-ruhsati-izmir"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          Turizm ruhsatı İzmir rehberini inceleyin →
        </Link>
      </>
    ),
  },
  {
    id: 9,
    question: "Sürdürülebilir turizm belgesi 2026'da zorunlu mu?",
    schemaAnswer:
      "Evet. Sürdürülebilir turizm belgesi (TGA-GSTC programı) konaklama tesislerinde kademeli olarak zorunludur ve Turizm İşletme Belgesi süreçleriyle entegredir. OY Consultant 3 aşamalı denetim hazırlığını yönetir.",
    answer: (
      <>
        2026 itibarıyla konaklama tesislerinde sürdürülebilir turizm belgesi
        kademeli olarak zorunludur. 1., 2. ve 3. aşama bağımsız denetimle
        doğrulanır; belgesizlik işletme belgesi yenilemesini riske atar.
        <br />
        <Link
          href="/blog/surdurulebilir-turizm-belgesi"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          Sürdürülebilir turizm belgesi aşamalarını görün →
        </Link>
      </>
    ),
  },
];

export default function FavQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  // Google JSON-LD Yapılandırması (SEO İçin Kritik)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.schemaAnswer, // Düz metin kullanıyoruz
      },
    })),
  };

  return (
    <>
      {/* Schema Markup */}
      <Script id="faq-schema" type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </Script>

      <section className="relative py-16 md:py-24 px-4 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-blue-600/10 text-blue-700 uppercase tracking-wide mb-4 border border-blue-100">
              <CircleHelp className="w-4 h-4" />
              Belgelendirme Rehberi & SSS
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
              Sıkça Sorulan <span className="text-blue-600">Sorular</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Turizm İşletme Belgesi, Gastronomi Belgesi ve otel ruhsatlandırma
              süreçleri hakkında en çok merak edilenleri uzmanlarımız yanıtladı.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className={`border rounded-xl overflow-hidden transition-all duration-300 ${
                  openId === faq.id
                    ? "bg-blue-50/40 border-blue-200 shadow-sm"
                    : "bg-white border-slate-200 hover:border-blue-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left group"
                  aria-expanded={openId === faq.id}
                  aria-label={`${faq.question} - Cevabı ${openId === faq.id ? "gizle" : "göster"}`}
                >
                  <div className="flex items-start gap-3 flex-1">
                    <div className="mt-1 shrink-0">
                      <Lightbulb
                        className={`w-6 h-6 transition-colors duration-300 ${
                          openId === faq.id
                            ? "text-blue-600"
                            : "text-slate-600 group-hover:text-blue-500"
                        }`}
                      />
                    </div>
                    <span
                      className={`font-bold text-lg leading-snug transition-colors duration-300 ${
                        openId === faq.id ? "text-blue-700" : "text-slate-900"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`shrink-0 mt-1 transition-transform duration-300 ${
                      openId === faq.id
                        ? "rotate-180 text-blue-600"
                        : "rotate-0 text-slate-600"
                    }`}
                  >
                    <ChevronDown className="w-6 h-6" aria-hidden="true" />
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openId === faq.id
                      ? "max-h-[32rem] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-6 pt-0 pl-[3.25rem]">
                    <div className="text-slate-600 leading-relaxed text-base">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center bg-linear-to-br from-slate-50 to-blue-50/50 rounded-2xl p-8 md:p-12 border border-blue-100/50 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Farklı bir sorunuz mu var?
            </h3>
            <p className="text-slate-600 mb-8 max-w-xl mx-auto">
              Deneyimli ekibimiz size yardımcı olmak için hazır. Turizm
              belgelendirme süreçleri hakkında sorularınız için bizi hemen
              arayın.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+905331679997"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30"
              >
                <span className="mr-2">📞</span>
                Hemen Ara: 0533 167 99 97
              </a>
              <a
                href="https://wa.me/905331679997"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-slate-200 text-base font-semibold rounded-xl text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
              >
                <span className="mr-2">💬</span>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
