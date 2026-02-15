"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Home24Regular,
  Building24Regular,
  Briefcase24Regular,
  Navigation24Regular,
  Sparkle24Regular,
  DocumentText24Regular,
  Mail24Regular,
  List24Regular,
  Info24Regular,
  People24Regular,
  Certificate24Regular,
  Star24Regular,
  BuildingMultiple24Regular,
  DocumentBulletList24Regular,
  Airplane24Regular,
  ConferenceRoom24Regular,
  HeartPulse24Regular,
  Flag24Regular,
  Globe24Regular,
  Location24Regular,
  CompassNorthwest24Regular,
} from "@fluentui/react-icons";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white shadow-sm backdrop-blur-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-16 items-center justify-center relative">
          <div className="lg:hidden">
            <span className="text-lg font-bold text-slate-800">
              Turizm Danışmanlık
            </span>
          </div>

          <div className="hidden lg:flex items-center justify-center flex-1">
            <NavigationMenu viewport={false}>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link
                    href="/"
                    className="inline-flex h-9 items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    <Home24Regular className="mr-2 h-4 w-4" />
                    Ana Sayfa
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>
                    <Building24Regular className="mr-2 h-4 w-4" />
                    Kurumsal
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="bg-white rounded-lg border border-slate-200 shadow-lg">
                    <ul className="w-[260px] p-2">
                      <li>
                        <Link
                          href="/hakkimizda"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Info24Regular className="h-4 w-4 shrink-0" />
                          Hakkımızda
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/ekibimiz"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <People24Regular className="h-4 w-4 shrink-0" />
                          Ekibimiz
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/belgelerimiz"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Certificate24Regular className="h-4 w-4 shrink-0" />
                          Belgelerimiz
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/referanslar"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Star24Regular className="h-4 w-4 shrink-0" />
                          Referanslar
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>
                    <Briefcase24Regular className="mr-2 h-4 w-4" />
                    Hizmetler
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="bg-white rounded-lg border border-slate-200 shadow-lg">
                    <ul className="w-[300px] p-2">
                      <li>
                        <Link
                          href="/hizmetler/otel-konaklama"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <BuildingMultiple24Regular className="h-4 w-4 shrink-0" />
                          Otel & Konaklama
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/hizmetler/vize-pasaport"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <DocumentBulletList24Regular className="h-4 w-4 shrink-0" />
                          Vize & Pasaport
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/hizmetler/ucak-transfer"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Airplane24Regular className="h-4 w-4 shrink-0" />
                          Uçak & Transfer
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/hizmetler/kultur-tur"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <CompassNorthwest24Regular className="h-4 w-4 shrink-0" />
                          Kültür Turları
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/hizmetler/mice"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <ConferenceRoom24Regular className="h-4 w-4 shrink-0" />
                          MICE
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/hizmetler/saglik-turizmi"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <HeartPulse24Regular className="h-4 w-4 shrink-0" />
                          Sağlık Turizmi
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>
                    <Navigation24Regular className="mr-2 h-4 w-4" />
                    Destinasyonlar
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="bg-white rounded-lg border border-slate-200 shadow-lg">
                    <ul className="w-[260px] p-2">
                      <li>
                        <Link
                          href="/destinasyonlar/yurt-ici"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Flag24Regular className="h-4 w-4 shrink-0" />
                          Yurt İçi
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/destinasyonlar/yurt-disi"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Globe24Regular className="h-4 w-4 shrink-0" />
                          Yurt Dışı
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/destinasyonlar/populer"
                          className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Location24Regular className="h-4 w-4 shrink-0" />
                          Popüler
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link
                    href="/firsatlar"
                    className="inline-flex h-9 items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    <Sparkle24Regular className="mr-2 h-4 w-4" />
                    Fırsatlar
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link
                    href="/blog"
                    className="inline-flex h-9 items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    <DocumentText24Regular className="mr-2 h-4 w-4" />
                    Blog
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link
                    href="/iletisim"
                    className="inline-flex h-9 items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    <Mail24Regular className="mr-2 h-4 w-4" />
                    İletişim
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="lg:hidden absolute right-4">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <List24Regular className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetTitle className="sr-only">Navigasyon Menüsü</SheetTitle>
                <nav className="flex flex-col gap-4 pt-8">
                  <Link
                    href="/"
                    className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Home24Regular className="h-5 w-5" />
                    <span className="font-medium">Ana Sayfa</span>
                  </Link>

                  <div className="border-t pt-4">
                    <div className="px-4 pb-2 text-xs font-semibold text-slate-500 uppercase">
                      Kurumsal
                    </div>
                    <Link
                      href="/hakkimizda"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Info24Regular className="h-4 w-4" />
                      <span className="text-sm">Hakkımızda</span>
                    </Link>
                    <Link
                      href="/ekibimiz"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <People24Regular className="h-4 w-4" />
                      <span className="text-sm">Ekibimiz</span>
                    </Link>
                    <Link
                      href="/belgelerimiz"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Certificate24Regular className="h-4 w-4" />
                      <span className="text-sm">Belgelerimiz</span>
                    </Link>
                    <Link
                      href="/referanslar"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Star24Regular className="h-4 w-4" />
                      <span className="text-sm">Referanslar</span>
                    </Link>
                  </div>

                  <div className="border-t pt-4">
                    <div className="px-4 pb-2 text-xs font-semibold text-slate-500 uppercase">
                      Hizmetler
                    </div>
                    <Link
                      href="/hizmetler/otel-konaklama"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <BuildingMultiple24Regular className="h-4 w-4" />
                      <span className="text-sm">Otel & Konaklama</span>
                    </Link>
                    <Link
                      href="/hizmetler/vize-pasaport"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <DocumentBulletList24Regular className="h-4 w-4" />
                      <span className="text-sm">Vize & Pasaport</span>
                    </Link>
                    <Link
                      href="/hizmetler/ucak-transfer"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Airplane24Regular className="h-4 w-4" />
                      <span className="text-sm">Uçak & Transfer</span>
                    </Link>
                    <Link
                      href="/hizmetler/kultur-tur"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <CompassNorthwest24Regular className="h-4 w-4" />
                      <span className="text-sm">Kültür Turları</span>
                    </Link>
                    <Link
                      href="/hizmetler/mice"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <ConferenceRoom24Regular className="h-4 w-4" />
                      <span className="text-sm">MICE</span>
                    </Link>
                    <Link
                      href="/hizmetler/saglik-turizmi"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <HeartPulse24Regular className="h-4 w-4" />
                      <span className="text-sm">Sağlık Turizmi</span>
                    </Link>
                  </div>

                  <div className="border-t pt-4">
                    <div className="px-4 pb-2 text-xs font-semibold text-slate-500 uppercase">
                      Destinasyonlar
                    </div>
                    <Link
                      href="/destinasyonlar/yurt-ici"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Flag24Regular className="h-4 w-4" />
                      <span className="text-sm">Yurt İçi</span>
                    </Link>
                    <Link
                      href="/destinasyonlar/yurt-disi"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Globe24Regular className="h-4 w-4" />
                      <span className="text-sm">Yurt Dışı</span>
                    </Link>
                    <Link
                      href="/destinasyonlar/populer"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Location24Regular className="h-4 w-4" />
                      <span className="text-sm">Popüler</span>
                    </Link>
                  </div>

                  <div className="border-t pt-4">
                    <Link
                      href="/firsatlar"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Sparkle24Regular className="h-5 w-5" />
                      <span className="font-medium">Fırsatlar</span>
                    </Link>
                    <Link
                      href="/blog"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <DocumentText24Regular className="h-5 w-5" />
                      <span className="font-medium">Blog</span>
                    </Link>
                    <Link
                      href="/iletisim"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Mail24Regular className="h-5 w-5" />
                      <span className="font-medium">İletişim</span>
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
