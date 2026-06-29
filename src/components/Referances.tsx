"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback } from "react";

// Referans firmaları
const references = [
  { id: 1, name: "Hilton Hotels", logo: "/optimized/images/gallery/hilton-logo.webp" },
  { id: 2, name: "Rixos Hotels", logo: "/optimized/images/gallery/rixos-logo.webp" },
  { id: 3, name: "Divan Hotels", logo: "/optimized/images/gallery/divan-logo.webp" },
  { id: 4, name: "Sheraton Hotels", logo: "/optimized/images/gallery/sheraton-logo.webp" },
  { id: 5, name: "Dedeman Hotels", logo: "/optimized/images/gallery/dedeman-logo.webp" },
  { id: 6, name: "Ramada Hotels", logo: "/optimized/images/gallery/ramada-logo.webp" },
  { id: 7, name: "Titanic Hotels", logo: "/optimized/images/gallery/titanic-hotel-logo.webp" },
  { id: 8, name: "Anemon Hotels", logo: "/optimized/images/gallery/anemon-logo.webp" },
];

// Google yorumları
const reviews = [
  {
    id: 1,
    author: "Burak Günal",
    rating: 5,
    date: "1 hafta önce",
    text: "Turizm çalışmaları, danışmanlık, belgelendirme ve konsept oluşturma konularında danışmanlık hizmeti aldık; oldukça memnun kaldık. İzmir'de bünyelerinde bulunan dijital reklam ajansı sayesinde açtığımız oteli de başarıyla tanıttılar.",
    avatar: "BG",
  },
  {
    id: 2,
    author: "Yağmur Şengül",
    rating: 5,
    date: "2 hafta önce",
    text: "Hizmet süresince gösterdikleri ilgi, çok doğru bir seçim yaptığımı kanıtladı. İçtenlikle öneririm.",
    avatar: "YŞ",
  },
  {
    id: 3,
    author: "Aytaç Kara",
    rating: 5,
    date: "3 hafta önce",
    text: "Turizm danışmanlığı, belgelendirme ve turizm ruhsatı konularında danışmanlık yapıyorlar. Tavsiye ederim.",
    avatar: "AK",
  },
  {
    id: 4,
    author: "Özüm Gültepe",
    rating: 5,
    date: "1 ay önce",
    text: "Markam için en iyi danışmanlık hizmetini sunan yer. Şiddetle öneririm.",
    avatar: "ÖG",
  },
  {
    id: 5,
    author: "Naim Ege",
    rating: 5,
    date: "1 ay önce",
    text: "Çok profesyonel ve ilgili bir işletme.",
    avatar: "NE",
  },
  {
    id: 6,
    author: "Dilara Kılıç",
    rating: 5,
    date: "2 ay önce",
    text: "Çok ilgili ve başarılı bir işletme. ⭐️",
    avatar: "DK",
  },
  {
    id: 7,
    author: "Ruken Bedirhanoğlu",
    rating: 5,
    date: "2 ay önce",
    text: "Güncel mevzuat hakkında çok bilgililer. Birebir tavsiye ederim.",
    avatar: "RB",
  },
  {
    id: 8,
    author: "Muhammet Salih Başaran",
    rating: 5,
    date: "3 ay önce",
    text: "Belgelendirme ve danışmanlık işlerinde genç ve dinamik bir ekip. Takipçilikleri yerinde, tavsiye ederim.",
    avatar: "MB",
  },
];


export default function References() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section
      id="referanslar"
      className="relative py-16 md:py-24 px-4 lg:px-8 bg-linear-to-br from-blue-50 via-white to-emerald-50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Hero / Intro Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-4">
          <span className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-blue-600/10 text-blue-700 uppercase tracking-wide">
            Güvenilen İş Ortakları
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            Türkiye'nin önde gelen kurumlarına hizmet veriyoruz
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            500+ ileri görüşlü şirkete güvenilir ve ölçeklenebilir çözümlerle
            dijital dönüşüm hedeflerine ulaşmalarında yardımcı olmaktan gurur
            duyuyoruz.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Logo Grid (Left Side - 6 cols) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {references.map((reference) => (
              <div
                key={reference.id}
                className="group relative bg-white rounded-xl border border-slate-200 hover:border-blue-600 p-6 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex flex-col items-center text-center gap-2">
                  {/* Logo */}
                  <div className="relative w-24 h-24 flex items-center justify-center p-2">
                    <Image
                      src={reference.logo}
                      alt={`${reference.name} - OY Consultant'ın referans müşterisi, turizm sektöründe başarılı belgelendirme projesi tamamlandı`}
                      width={96}
                      height={96}
                      loading="lazy"
                      quality={70}
                      unoptimized
                      sizes="96px"
                      className={`object-contain max-w-full max-h-full ${reference.id === 5 ? "scale-150" : ""
                        }`}
                    />
                  </div>
                  {/* Company Name */}
                  <p className="text-[10px] font-medium text-slate-600 leading-tight">
                    &ldquo;{reference.name}&rdquo;
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Google Reviews Slider (Right Side - 6 cols) */}
          <div className="flex flex-col h-full">
            <div className="relative bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden h-full">
              {/* Google Header */}
              <div className="bg-white border-b border-slate-200 p-4 flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    aria-label="Google logo"
                  >
                    <title>Google</title>
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span className="font-semibold text-slate-900 text-sm">
                    Google Yorumları
                  </span>
                </div>
                <div className="ml-auto flex items-center gap-1">
                  <span className="text-xl font-bold text-slate-900">5.0</span>
                  <Star className="text-yellow-400 w-5 h-5 fill-yellow-400" />
                </div>
              </div>

              {/* Carousel */}
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="flex-[0_0_100%] min-w-0 p-5"
                    >
                      <div className="space-y-3">
                        {/* User Info */}
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-600 to-emerald-600 flex items-center justify-center text-white font-semibold text-sm">
                            {review.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-slate-900 text-sm">
                              {review.author}
                            </div>
                            <div className="text-xs text-slate-600">
                              {review.date}
                            </div>
                          </div>
                        </div>

                        {/* Rating */}
                        <div className="flex gap-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star
                              key={`star-${review.id}-${i}`}
                              className="text-yellow-400 w-4 h-4 fill-yellow-400"
                            />
                          ))}
                        </div>

                        {/* Review Text */}
                        <p className="text-slate-700 text-sm leading-relaxed">
                          {review.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-center gap-2 p-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={scrollPrev}
                  className="w-8 h-8 rounded-full border border-slate-300 hover:border-blue-600 hover:bg-blue-50 flex items-center justify-center transition-colors"
                  aria-label="Önceki yorum"
                >
                  <ChevronLeft
                    className="text-slate-700 w-5 h-5"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  className="w-8 h-8 rounded-full border border-slate-300 hover:border-blue-600 hover:bg-blue-50 flex items-center justify-center transition-colors"
                  aria-label="Sonraki yorum"
                >
                  <ChevronRight
                    className="text-slate-700 w-5 h-5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Footer */}
        <div className="mt-12 text-center border-t border-slate-200 pt-12">
          <p className="text-slate-600 mb-6 font-medium">
            Başarı hikayelerimizi görmek ister misiniz?
          </p>
          <Link
            href="/hizmetler"
            type="button"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-linear-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            aria-label="Tüm müşteri başarı hikayelerini ve referanslarımızı görüntüle"
          >
            Tüm Başarı Hikayelerini Görüntüle
            <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
