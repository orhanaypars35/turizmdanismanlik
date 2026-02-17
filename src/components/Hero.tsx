"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Call24Regular,
  ArrowRight24Regular,
  Checkmark24Regular,
} from "@fluentui/react-icons";
import { gsap } from "gsap";

function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const featuresRef = useRef<HTMLUListElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline oluştur
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Heading animasyonu
      tl.from(headingRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
      });

      // Description animasyonu
      tl.from(
        descriptionRef.current,
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
        },
        "-=0.5",
      );

      // Feature list animasyonu (her item tek tek)
      if (featuresRef.current) {
        const items = featuresRef.current.querySelectorAll("li");
        tl.from(
          items,
          {
            opacity: 0,
            x: -30,
            duration: 0.6,
            stagger: 0.15,
          },
          "-=0.4",
        );
      }

      // Butonlar animasyonu
      if (buttonsRef.current) {
        const buttons = buttonsRef.current.querySelectorAll("a");
        tl.from(
          buttons,
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.2,
          },
          "-=0.3",
        );
      }

      // İmage animasyonu
      tl.from(
        imageRef.current,
        {
          opacity: 0,
          scale: 0.9,
          duration: 1,
        },
        "-=1",
      );

      // Sürekli float animasyonu
      gsap.to(imageRef.current, {
        y: -15,
        duration: 2,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-linear-to-br from-blue-50 via-white to-emerald-50">
      <div className="absolute inset-0 bg-[url('/navbarbackground.png')] bg-cover bg-center opacity-5"></div>

      <div className="container mx-auto px-4 lg:px-8 py-12 md:py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left order-1">
            <div className="space-y-4">
              <h1
                ref={headingRef}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight"
              >
                Turizmde Belgelendirme ve
                <span className="block text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-emerald-600">
                  Ruhsat Süreçlerinde Yanınızdayız
                </span>
              </h1>

              <p
                ref={descriptionRef}
                className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                Turizm İşletme Belgesi, Gastronomi Belgesi ve Otel
                Ruhsatlandırma süreçlerinde T.C. Bakanlıkları nezdinde
                profesyonel takip ve danışmanlık hizmeti sunuyoruz.
              </p>
            </div>

            <div className="space-y-4">
              <ul
                ref={featuresRef}
                className="space-y-3 text-left max-w-md mx-auto lg:mx-0"
              >
                <li className="flex items-center gap-3 text-slate-700">
                  <div className="shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Checkmark24Regular className="h-4 w-4 text-emerald-600" />
                  </div>
                  <span className="font-medium">10+ Yıl Deneyim</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <div className="shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Checkmark24Regular className="h-4 w-4 text-emerald-600" />
                  </div>
                  <span className="font-medium">
                    14 Kişilik Profesyonel Ekip
                  </span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <div className="shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Checkmark24Regular className="h-4 w-4 text-emerald-600" />
                  </div>
                  <span className="font-medium">2 Bakanlık Nezdinde Takip</span>
                </li>
              </ul>
            </div>

            <div
              ref={buttonsRef}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
            >
              <Link href="/hizmetler">
                <Button
                  size="lg"
                  className="bg-linear-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 group w-full sm:w-auto"
                >
                  <span>Hizmetlerimiz</span>
                  <ArrowRight24Regular className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>

              <Link href="/iletisim">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 shadow-md hover:shadow-lg transition-all duration-300 group w-full sm:w-auto"
                >
                  <Call24Regular className="mr-2 h-5 w-5" />
                  <span>Hemen İletişime Geçin</span>
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative order-2">
            <div ref={imageRef} className="relative w-full max-w-2xl mx-auto">
              <div className="absolute -inset-4 bg-linear-to-r from-blue-400 to-emerald-400 rounded-3xl opacity-20 blur-2xl"></div>

              <div className="relative bg-white p-4 rounded-3xl shadow-2xl">
                <Image
                  src="/weareworking.png"
                  alt="Profesyonel Turizm Danışmanlık Ekibi"
                  width={800}
                  height={800}
                  priority
                  quality={85}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                  className="w-full h-auto rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-white to-transparent pointer-events-none"></div>
    </section>
  );
}

export default Hero;
