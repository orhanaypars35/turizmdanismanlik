"use client";

import { Play, Youtube } from "lucide-react";
import { useState } from "react";

const videos = [
    {
        id: 1,
        videoId: "WycmT1ppkOY",
        title: "Bungalov Oteller ve Dijital Turizm Hakkında",
        description: "Bungalov otellerin dijital turizmdeki yeri ve önemi hakkında konuşuyoruz.",
    },
    {
        id: 2,
        videoId: "1XkiA_7hgJ4",
        title: "Turizm Ruhsat, Hibe ve Teşviklerde 2026 Yılı Uygulamaları",
        description: "Turizm ruhsat, hibe ve teşviklerde 2026 yılı uygulamaları hakkında konuşuyoruz.",
    },
    {
        id: 3,
        videoId: "tB6rXfXOHZQ",
        title: "Devlet Arazisi Kiralama - Hazineden Yer Kiralama",
        description: "Devlet arazisi kiralama ve hazineden yer kiralama hakkında konuşuyoruz.",
    },
    {
        id: 4,
        videoId: "07MF3XWIPec",
        title: "Alkol Ruhsatı Sertifikası",
        description: "Alkol ruhsatı sertifikası hakkında konuşuyoruz.",
    },
    {
        id: 5,
        videoId: "YRw1wDgpq8M",
        title: "Tarla Vasfı Araziye Turizm Otel İşletmesi Açmak - İmar Plan Değişikliği",
        description: "Tarla vasfı araziye turizm otel işletmesi açmak ve imar plan değişikliği hakkında konuşuyoruz.",
    },
    {
        id: 6,
        videoId: "ygnMwcy2seQ",
        title: "İlkay Kıyak ile Hayatın İçinden Programına Turizm Yatırımları Üzerine",
        description: "İlkay Kıyak ile Hayatın İçinden programına turizm yatırımları üzerine konuşuyoruz.",
    },
];

function VideoCard({ video }: { video: (typeof videos)[0] }) {
    const [hovered, setHovered] = useState(false);
    const thumbnailUrl = `https://img.youtube.com/vi/${video.videoId}/maxresdefault.jpg`;
    const youtubeUrl = `https://www.youtube.com/watch?v=${video.videoId}`;

    return (
        <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full"
            aria-label={`${video.title} - YouTube'da izle`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div className="flex flex-col w-full rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-white transition-all duration-500 hover:shadow-2xl hover:-translate-y-1.5 hover:border-blue-300">
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden bg-slate-900 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={thumbnailUrl}
                        alt={video.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        onError={(e) => {
                            const target = e.currentTarget;
                            if (target.src.includes("maxresdefault")) {
                                target.src = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;
                            }
                        }}
                    />

                    {/* Dark overlay */}
                    <div
                        className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 ${hovered ? "opacity-100" : "opacity-60"
                            }`}
                    />

                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div
                            className={`flex items-center justify-center w-14 h-14 rounded-full bg-red-600 shadow-2xl transition-all duration-300 ${hovered ? "scale-110 bg-red-500 shadow-red-500/50" : "scale-100"
                                }`}
                        >
                            <Play className="w-6 h-6 text-white fill-white translate-x-0.5" />
                        </div>
                    </div>

                    {/* YouTube badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/70 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
                        <Youtube className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                        <span>YouTube</span>
                    </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-4">
                    <h3 className="font-semibold text-slate-900 text-sm leading-snug group-hover:text-blue-700 transition-colors duration-200 line-clamp-2">
                        {video.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-500 leading-relaxed line-clamp-2 flex-1">
                        {video.description}
                    </p>
                    <div className="mt-3 flex items-center gap-1 text-xs font-medium text-red-600">
                        <span>İzlemek için tıkla</span>
                        <svg
                            className={`w-3.5 h-3.5 transition-transform duration-300 ${hovered ? "translate-x-1" : ""
                                }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </a>
    );
}

export default function Videos() {
    return (
        <section
            id="videolar"
            className="relative py-16 md:py-24 px-4 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden"
        >
            {/* Decorative Background Blobs */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-100/60 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-emerald-100/60 blur-3xl"
            />

            <div className="relative max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-4">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-red-600/10 text-red-700 uppercase tracking-wide">
                        <Youtube className="w-4 h-4 fill-red-600 text-red-600" />
                        Video İçerikler
                    </span>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
                        YouTube&rsquo;da Bizi{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                            Takip Edin
                        </span>
                    </h2>

                    <p className="text-lg text-slate-600 leading-relaxed">
                        Turizm belgesi süreçleri, sektör haberleri ve uzman tavsiyeleri için
                        videolarımıza göz atın.
                    </p>
                </div>

                {/* Video Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-stretch">
                    {videos.map((video) => (
                        <VideoCard key={video.id} video={video} />
                    ))}
                </div>


            </div>
        </section>
    );
}
