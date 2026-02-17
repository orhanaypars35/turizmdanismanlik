import { ArrowRight, Check, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-linear-to-br from-blue-50 via-white to-emerald-50">
      <div className="container mx-auto px-4 lg:px-8 py-12 md:py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left order-1">
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight animate-fade-in-up">
                Turizmde Belgelendirme ve
                <span className="block text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-emerald-600">
                  Ruhsat Süreçlerinde Yanınızdayız
                </span>
              </h1>

              <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed animate-fade-in-up animation-delay-200">
                Turizm İşletme Belgesi, Gastronomi Belgesi ve Otel
                Ruhsatlandırma süreçlerinde T.C. Bakanlıkları nezdinde
                profesyonel takip ve danışmanlık hizmeti sunuyoruz.
              </p>
            </div>

            <div className="space-y-4">
              <ul className="space-y-3 text-left max-w-md mx-auto lg:mx-0">
                <li className="flex items-center gap-3 text-slate-700 animate-fade-in-left animation-delay-400">
                  <div className="shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Check
                      className="h-4 w-4 text-emerald-600"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-medium">10+ Yıl Deneyim</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700 animate-fade-in-left animation-delay-500">
                  <div className="shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Check
                      className="h-4 w-4 text-emerald-600"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-medium">
                    14 Kişilik Profesyonel Ekip
                  </span>
                </li>
                <li className="flex items-center gap-3 text-slate-700 animate-fade-in-left animation-delay-600">
                  <div className="shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Check
                      className="h-4 w-4 text-emerald-600"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-medium">
                    Çevre Şehircilik ve Kültür Bakanlığı nezninde takip.
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4 animate-fade-in-up animation-delay-700">
              <Link
                href="/hizmetler"
                aria-label="Turizm danışmanlık hizmetlerimizi inceleyin"
              >
                <Button
                  size="lg"
                  className="bg-linear-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 group w-full sm:w-auto"
                >
                  <span>Hizmetlerimiz</span>
                  <ArrowRight
                    className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </Button>
              </Link>

              <a href="tel:+905331679997" aria-label="Bizi hemen arayın">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 shadow-md hover:shadow-lg transition-all duration-300 group w-full sm:w-auto"
                >
                  <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
                  <span>Hemen Arayan</span>
                </Button>
              </a>
            </div>
          </div>

          <div className="relative order-2">
            <div className="relative w-full max-w-2xl mx-auto animate-fade-in-scale animation-delay-300">
              <div className="absolute -inset-4 bg-linear-to-r from-blue-400 to-emerald-400 rounded-3xl opacity-20 blur-2xl"></div>

              <div className="relative bg-white p-4 rounded-3xl shadow-2xl animate-float">
                <Image
                  src="/weareworking.avif"
                  alt="OY Consultant turizm danışmanlık ekibi - Turizm işletme belgesi ve ruhsatlandırma uzmanları ofiste çalışırken"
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
