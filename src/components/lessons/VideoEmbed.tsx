"use client";

import { useState } from "react";
import { youtubeUrl } from "@/lib/lessons";

/** Thumbnail that loads the YouTube iframe only after a click. */
export function VideoEmbed({ videoId, title }: { videoId: string; title: string }) {
    const [playing, setPlaying] = useState(false);
    return (
        <div>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black">
                {playing ? (
                    <iframe
                        className="absolute inset-0 h-full w-full"
                        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                        title={title}
                        allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                    />
                ) : (
                    <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        className="group absolute inset-0 h-full w-full"
                        aria-label={`Play video: ${title}`}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100"
                        />
                        <span className="absolute inset-0 flex items-center justify-center">
                            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg">
                                ▶
                            </span>
                        </span>
                    </button>
                )}
            </div>
            <a
                href={youtubeUrl(videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-accent hover:underline"
            >
                Open on YouTube ↗
            </a>
        </div>
    );
}
