"use client"

import { useState } from "react";
import { Plus, Share2 } from "lucide-react";
import WatchPlayer from "@/components/video/VideoWatch";

interface Trailer {
  id: string;
  key: string;
  name: string;
  type: string;
}

interface PlayerSectionProps {
  dataItem: {
    title?: string;
    release_date?: string;
    runtime?: string | number;
    age_restrictor?: string;
    id: number;
    trailers?: Trailer[];
  };
}

/**
 * Watch-page player section: plays the selected trailer and lists the title's info and actions.
 */
export default function PlayerSectionDesktop({
  dataItem,
}: PlayerSectionProps) {
  const [activeTrailer, setActiveTrailer] = useState<Trailer | undefined>(
    dataItem.trailers?.[0]
  );

  return (
    <div className="bg-[#0a0a0a]">
      <div className="mx-auto mt-8 flex w-[calc(100%-2rem)] flex-col gap-4 transition-all duration-200 md:flex-row xl:w-[calc(100%-12rem)]">
        {/* Player and information */}
        <div className="min-w-0 md:flex-2">
          <div className="player aspect-square overflow-hidden rounded-2xl bg-black md:h-[70vh] md:aspect-auto">
            {activeTrailer ? (
              <WatchPlayer
                source={`https://www.youtube.com/embed/${activeTrailer.key}`}
                title={`${dataItem.title}: ${activeTrailer.name ?? 'Trailer'}`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center uppercase">
                <span>No trailer available</span>
              </div>
            )}
          </div>

          {/* Movie details */}
          <div className="mt-4 flex flex-col py-2">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="min-w-0">
                <h2 className="text-xl font-bold text-white md:text-2xl">
                  {dataItem.title}
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-white/55">
                  {dataItem.release_date && (
                    <span>{dataItem.release_date}</span>
                  )}

                  {dataItem.runtime != null && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-white/55" />
                      <span>{dataItem.runtime}</span>
                    </>
                  )}

                  {dataItem.age_restrictor && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-white/55" />
                      <span>{dataItem.age_restrictor}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Desktop actions */}
              <div className="hidden shrink-0 md:block">
                <div className="flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    className="flex items-center justify-center rounded-md border border-white/20 bg-white/5 p-2 text-sm font-bold text-white transition hover:bg-white/15 md:px-4"
                  >
                    <Plus size={16} className="mr-2" />
                    Watch later
                  </button>

                  <button
                    type="button"
                    className="flex items-center justify-center whitespace-nowrap rounded-md border border-white/20 bg-white/5 p-2 text-sm font-bold text-white transition hover:bg-white/15"
                  >
                    <Share2 size={18} className="mr-2" />
                    Share
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 w-full border-t border-white/10">
              <div className="hidden gap-2 md:flex" />
            </div>
          </div>
        </div>

        {/* Trailers sidebar */}
        <div className="min-h-0 w-full md:flex-1">
          <div className="flex h-[35vh] flex-col rounded-2xl border border-white/10 bg-white/5 p-4 md:h-[70vh]">
            <h2 className="shrink-0 text-xl text-white">
              Trailers
            </h2>

            <div className="relative mt-4 min-h-0 flex-1">
              {dataItem.trailers && dataItem.trailers.length > 0 ? (
                <ul className="absolute inset-0 space-y-3 overflow-y-auto">
                  {dataItem.trailers.map((trailer) => (
                    <li
                      key={trailer.id}
                      onClick={() => setActiveTrailer(trailer)}
                      className={`flex h-20 w-full cursor-pointer gap-3 rounded-lg p-1 transition ${
                        activeTrailer?.id === trailer.id
                          ? "bg-amber-400/10 ring-1 ring-amber-400"
                          : "hover:bg-white/5"
                      }`}
                    >
                      {/* Trailer thumbnail */}
                      <img
                        src={`https://img.youtube.com/vi/${trailer.key}/hqdefault.jpg`}
                        alt={trailer.name}
                        className="aspect-video flex-1 rounded-lg bg-blue-400 object-cover"
                      />

                      {/* Trailer information */}
                      <div className="min-w-0 flex-2 rounded-lg bg-white/5 p-2">
                        <p className="truncate text-sm font-medium text-white">
                          {trailer.name}
                        </p>
                        <p className="text-xs text-white/55">{trailer.type}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="text-sm text-white/55">
                    No trailers available
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
