"use client";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import {
  ChevronDown24Regular,
  QuestionCircle24Regular,
  Lightbulb24Regular,
} from "@fluentui/react-icons";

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
    question:
      "Schengen vizesi başvurusu için gerekli evraklar nelerdir ve süreç nasıl işler?",
    schemaAnswer:
      "Schengen vizesi için temel evraklar; pasaport, biyometrik fotoğraf, seyahat sağlık sigortası ve finansal belgelerdir. OY Consult olarak dosyanızı eksiksiz hazırlayıp ret riskini minimize ediyoruz.",
    answer: (
      <>
        Schengen vizesi için temel evraklar; geçerli pasaport, biyometrik
        fotoğraf, seyahat sağlık sigortası, ulaşım/konaklama rezervasyonları ve
        finansal durumu gösteren belgelerdir. Evrakların eksik olması ret
        sebebidir. <span className="font-semibold">OY Consult</span> olarak,
        dosyanızı konsolosluk standartlarına göre titizlikle hazırlıyor ve ret
        riskini en aza indiriyoruz.
        <br />
        <Link
          href="/vize-hizmetleri"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          Vize danışmanlığı hizmetimiz hakkında detaylı bilgi alın →
        </Link>
      </>
    ),
  },
  {
    id: 2,
    question:
      "Kurumsal MICE organizasyonu nedir ve şirketlere ne gibi avantajlar sağlar?",
    schemaAnswer:
      "MICE; toplantı, teşvik gezileri, kongre ve fuar organizasyonlarını kapsar. OY Consult, şirketinizin bütçe politikalarına uygun çözümlerle operasyonel yükü üzerinizden alır.",
    answer: (
      <>
        MICE (Meetings, Incentives, Conferences, Exhibitions); şirket içi bayi
        toplantıları, yurt dışı fuar gezileri ve lansman organizasyonlarını
        kapsar. Profesyonel bir acente ile çalışmak, bütçe kontrolü ve
        operasyonel kusursuzluk sağlar. Şirketinizin hedeflerine uygun
        çözümlerimizle tüm planlama yükünü üzerinizden alıyoruz.
        <br />
        <Link
          href="/kurumsal"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          Kurumsal seyahat çözümlerimizi inceleyin →
        </Link>
      </>
    ),
  },
  {
    id: 3,
    question:
      "Yurt dışı turlarında 'kişiye özel' (tailor-made) ile 'paket tur' farkı nedir?",
    schemaAnswer:
      "Paket turlar sabit programlıdır. Kişiye özel turlar ise tarih, bütçe ve ilgi alanlarınıza göre OY Consult tarafından size özel tasarlanır.",
    answer: (
      <>
        Paket turlar, belirli tarihlerde kalabalık gruplar halinde yapılır.
        Kişiye özel (tailor-made) turlar ise tamamen sizin istediğiniz
        tarihlere, ilgi alanlarınıza ve bütçenize göre sıfırdan tasarlanır.
        Özgürce gezmek ama profesyonel destek almak istiyorsanız kişiye özel
        planlama en doğrusudur.
        <br />
        <Link
          href="/iletisim"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium mt-3 inline-flex items-center gap-1 transition-colors"
        >
          Size özel rota oluşturmamız için iletişime geçin →
        </Link>
      </>
    ),
  },
  {
    id: 4,
    question: "Vize reddi durumunda ne yapılmalı, itiraz süreci nasıl işler?",
    schemaAnswer:
      "Vize reddi alındığında itiraz hakkınız bulunur. OY Consult uzman ekibi ret gerekçelerini analiz ederek dosyanızı güçlendirir ve doğru stratejiyi belirler.",
    answer: (
      <>
        Vize reddi alındığında, ret mektubundaki maddeye göre itiraz
        (remonstrasyon) hakkınız bulunur. Ancak aynı hatalarla tekrar başvurmak
        kalıcı redde yol açabilir. OY Consult uzman ekibi, ret gerekçelerini
        inceleyerek dosyanızı güçlendirir ve yeni başvurunuzu en doğru
        stratejiyle yapmanıza yardımcı olur.
      </>
    ),
  },
  {
    id: 5,
    question: "Seyahat sağlık sigortası zorunlu mudur, neleri kapsar?",
    schemaAnswer:
      "Schengen ülkeleri başta olmak üzere çoğu ülke için 30.000 Euro teminatlı sigorta zorunludur. Hastalık, kaza ve bagaj kaybını kapsar.",
    answer: (
      <>
        Özellikle Schengen ülkeleri ve birçok yurt dışı destinasyonunda seyahat
        sağlık sigortası (minimum 30.000 Euro teminatlı) vize başvurusu için
        zorunludur. Sigorta; hastalık, kaza, bagaj kaybı ve seyahat iptali gibi
        riskleri kapsar. Poliçenizi OY Consult üzerinden dakikalar içinde
        oluşturabilirsiniz.
      </>
    ),
  },
  {
    id: 6,
    question: "Neden bireysel başvuru yerine OY Consult ile çalışmalıyım?",
    schemaAnswer:
      "Bireysel başvurulardaki hatalar ret almanıza neden olabilir. Biz güncel mevzuata hakim uzmanlarımızla süreci yönetir, size zaman ve güven kazandırırız.",
    answer: (
      <>
        Bireysel başvurularda yapılan basit evrak hataları veya yanlış beyanlar,
        vize reddine ve maddi kayıplara yol açabilir. OY Consult olarak biz,
        güncel konsolosluk mevzuatlarına hakim uzmanlarımızla riskleri analiz
        eder, dosyanızı eksiksiz hazırlar ve süreci sizin adınıza yönetiriz.
        Size sadece bavulunuzu hazırlamak kalır.
      </>
    ),
  },
  {
    id: 7,
    question: "Acil durumlarda veya seyahat sırasında size ulaşabilir miyim?",
    schemaAnswer:
      "Evet, OY Consult olarak seyahatiniz boyunca karşılaşabileceğiniz her türlü sorunda 7/24 hizmet veren destek hattımızla yanınızdayız.",
    answer: (
      <>
        Kesinlikle. Turizm danışmanlığını sadece satış süreci olarak görmüyoruz.
        Seyahatiniz boyunca karşılaşabileceğiniz rötar, bagaj kaybı veya acil
        sağlık sorunlarında 7/24 hizmet veren destek hattımızla yanınızdayız.
        Dünyanın neresinde olursanız olun, OY Consult güvencesi sizinle gelir.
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
              <QuestionCircle24Regular className="w-4 h-4" />
              Seyahat Rehberi & SSS
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
              Aklınızdaki Soruları{" "}
              <span className="text-blue-600">Cevaplıyoruz</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Vize süreçlerinden kurumsal organizasyonlara kadar seyahat dünyası
              hakkında en çok merak edilenleri uzmanlarımız yanıtladı.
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
                >
                  <div className="flex items-start gap-3 flex-1">
                    <div className="mt-1 shrink-0">
                      <Lightbulb24Regular
                        className={`w-6 h-6 transition-colors duration-300 ${
                          openId === faq.id
                            ? "text-blue-600"
                            : "text-slate-400 group-hover:text-blue-500"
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
                        : "rotate-0 text-slate-400"
                    }`}
                  >
                    <ChevronDown24Regular className="w-6 h-6" />
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openId === faq.id
                      ? "max-h-96 opacity-100"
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
              Deneyimli ekibimiz size yardımcı olmak için hazır. Vize, uçak
              bileti veya kurumsal talepleriniz için bize hemen ulaşın.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/iletisim"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30"
              >
                İletişime Geçin
              </Link>
              <a
                href="tel:+902121234567"
                className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-slate-200 text-base font-semibold rounded-xl text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
              >
                <span className="mr-2">📞</span>
                Hemen Arayın
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
