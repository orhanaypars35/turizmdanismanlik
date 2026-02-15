"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sparkle24Regular,
  Call24Regular,
  ArrowRight24Regular,
  Checkmark24Regular,
} from "@fluentui/react-icons";

function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <div className="absolute inset-0 bg-[url('/navbarbackground.png')] bg-cover bg-center opacity-5"></div>

      <div className="container mx-auto px-4 lg:px-8 py-12 md:py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium shadow-sm">
              <Sparkle24Regular className="h-4 w-4" />
              <span>Profesyonel Turizm Danışmanlığı</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Hayalinizdeki Seyahati
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600">
                  Birlikte Planlayalım
                </span>
              </h1>

              <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Yurt içi ve yurt dışı turlardan vize işlemlerine, otel
                rezervasyonlarından kurumsal organizasyonlara kadar tüm
                ihtiyaçlarınız için uzman ekibimizle yanınızdayız.
              </p>
            </div>

            <div className="space-y-4">
              <ul className="space-y-3 text-left max-w-md mx-auto lg:mx-0">
                <li className="flex items-center gap-3 text-slate-700">
                  <div className="flex-shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Checkmark24Regular className="h-4 w-4 text-emerald-600" />
                  </div>
                  <span className="font-medium">25+ Yıllık Deneyim</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <div className="flex-shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Checkmark24Regular className="h-4 w-4 text-emerald-600" />
                  </div>
                  <span className="font-medium">
                    10.000+ Mutlu Müşteri
                  </span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <div className="flex-shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Checkmark24Regular className="h-4 w-4 text-emerald-600" />
                  </div>
                  <span className="font-medium">
                    7/24 Profesyonel Destek
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link href="/destinasyonlar/yurt-disi">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 group w-full sm:w-auto"
                >
                  <span>Turları Keşfet</span>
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

          <div className="relative order-1 lg:order-2">
            <div className="relative w-full max-w-2xl mx-auto">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-3xl opacity-20 blur-2xl"></div>

              <div className="relative bg-white p-4 rounded-3xl shadow-2xl">
                <Image
                  src="/weareworking.png"
                  alt="Profesyonel Turizm Danışmanlık Ekibi"
                  width={800}
                  height={800}
                  priority
                  className="w-full h-auto rounded-2xl"
                />
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center">
                    <Sparkle24Regular className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-lg">%100</p>
                    <p className="text-sm text-slate-600">Müşteri Memnuniyeti</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <Call24Regular className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-lg">7/24</p>
                    <p className="text-sm text-slate-600">Destek Hattı</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
    </section>
  );
}

export default Hero;
