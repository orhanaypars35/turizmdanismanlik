"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  Home24Regular,
  Briefcase24Regular,
  DocumentText24Regular,
  Mail24Regular,
  List24Regular,
  Star24Regular,
  Certificate24Regular,
  Food24Regular,
  Building24Regular,
  BuildingBank24Regular,
  Document24Regular,
  EarthLeaf24Regular,
  PersonHome24Regular,
  BuildingHome24Regular,
  Rename24Regular,
  Beach24Regular,
  Target24Regular,
  VehicleShip24Regular,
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
import { HIZMETLER } from "@/lib/hizmetler";

const HIZMET_ICONLARI: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  "turizm-isletme-belgesi": Certificate24Regular,
  "gastronomi-turizm-belgesi": Food24Regular,
  "ozel-tesis-turizm-belgesi": Building24Regular,
  "turizm-yatirim-belgesi": BuildingBank24Regular,
  "kismi-turizm-isletme-belgesi": Document24Regular,
  "surdurulebilir-turizm-programi-sertifikasi": EarthLeaf24Regular,
  "seyahat-acentasi-belgesi": Briefcase24Regular,
  "turizm-amacli-kiralama-konut-izin-belgesi": PersonHome24Regular,
  "basit-konaklama-tesis-belgesi": BuildingHome24Regular,
  "lokanta-turizm-belgesi": Food24Regular,
  "turizm-belgesi-isim-degisikligi-ve-belge-devi": Rename24Regular,
  "plaj-isletme-belgesi": Beach24Regular,
  "turizm-tesvik-belgesi": Target24Regular,
  "deniz-turizmi-isletme-belgesi": VehicleShip24Regular,
};

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white shadow-sm backdrop-blur-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:justify-center relative">
          {/* Mobile Logo - Left Side */}
          <div className="lg:hidden flex items-center flex-1">
            <Image
              src="/icon.png"
              alt="OY Consultant Logo"
              width={40}
              height={40}
              className="h-10 w-15"
            />
            <span className="text-md font-bold text-slate-900">
              OY Consultant | Turizm Danışmanlık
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
                  <Link
                    href="/#referanslar"
                    className="inline-flex h-9 items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    <Star24Regular className="mr-2 h-4 w-4" />
                    Referanslar
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>
                    <Briefcase24Regular className="mr-2 h-4 w-4" />
                    Hizmetler
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="bg-white rounded-lg border border-slate-200 shadow-lg">
                    <ul className="w-[420px] max-h-[70vh] overflow-y-auto p-2">
                      {HIZMETLER.map((hizmet) => {
                        const Icon = HIZMET_ICONLARI[hizmet.slug];
                        return (
                          <li key={hizmet.slug}>
                            <Link
                              href={`/hizmetler/${hizmet.slug}`}
                              className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                            >
                              {Icon && <Icon className="h-4 w-4 shrink-0" />}
                              {hizmet.title}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </NavigationMenuContent>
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

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <List24Regular />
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
                    <Link
                      href="/#referanslar"
                      className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Star24Regular className="h-5 w-5" />
                      <span className="font-medium">Referanslar</span>
                    </Link>
                  </div>

                  <div className="border-t pt-4">
                    <div className="px-4 pb-2 text-xs font-semibold text-slate-500 uppercase">
                      Hizmetler
                    </div>
                    {HIZMETLER.map((hizmet) => {
                      const Icon = HIZMET_ICONLARI[hizmet.slug];
                      return (
                        <Link
                          key={hizmet.slug}
                          href={`/hizmetler/${hizmet.slug}`}
                          className="flex items-center gap-3 px-4 py-2 rounded-md hover:bg-slate-100"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {Icon && <Icon className="h-4 w-4 shrink-0" />}
                          <span className="text-sm">{hizmet.title}</span>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="border-t pt-4">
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
