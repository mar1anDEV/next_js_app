"use client";
import { Play, Plus, Star,Film,Share2 } from "lucide-react";
import Pill from "@/components/ui/Pill";

interface HeroProps {
  title?: string;
  tagline?: string;
  year?: string;
  age_restriction?: string;
  duration?: string;
  quality?: string;
  rating?: string;
  votes?: number;
  genres?: Array<{ id: number; name: string }>;
  description?: string;
  keywords?: Array<{name: string }>;
  media_type?: string;
}

/**
 * Hero block for watch pages: media type + keywords, title, tagline, year, age rating,
 * duration, quality, rating, genres and description.
 */
export default function Hero({
  title,
  tagline,
  year,
  age_restriction,
  duration,
  quality,
  rating,
  votes,
  genres,
  description,
  keywords,
  media_type
}: HeroProps) {
  return (
    <div className="hero-reusable h-full w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto"> 
        <div className="flex flex-col h-full banner-wrapper pt-8 justify-center">
            <div className="eyebrow hidden text-amber-400 tracking-[2.5px] uppercase text-sm font-bold md:flex flex-row items-center">
              <span className="mr-1">{media_type}</span>
                {
                  keywords?.map((k)=>(
                    <span className="ml-2" key={k.name}> | {k.name}</span>
                  ))
                }
            </div>
            <div className="hero_title py-2 max-w-xl text-4xl font-black uppercase tracking-tight text-white sm:text-5xl md:text-7xl">
              <h1>{title}</h1>
            </div>
            <div className="hero_tagline py-2 text-white/55 italic">
              {tagline?.length !== 0 ? <span>"{tagline}"</span> : ""}
            </div>
            <div className="pills flex flex-wrap pt-2 gap-2">
              <Pill children={year}/>
              {age_restriction ? <Pill active children={age_restriction}/> : null}
              <Pill children={duration}/>
              <Pill children={quality}/>
            </div>
            <div className="row mt-6 flex flex-wrap">
              <div className="rating flex flex-wrap items-center gap-2 text-white">
                  <div className="flex items-center gap-1"><Star size={18} className="fill-yellow-400 ml-1 text-yellow-400" />
                <span>{rating}/5</span></div>
                <span className="ml-2 inline-block rounded-[5px] bg-gradient-to-r from-[#90cea1] to-[#01b4e4] px-2 py-1 text-xs font-extrabold leading-none text-[#0d253f]">TMDB</span>
                <span className="text-white/55 ml-2">{`${votes} votes`}</span>
                <div className="flex flex-nowrap items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-white/55"></span>
                  <div className="genres">
                      <span className="text-white/75">
                        {genres?.map(g => g.name).join(', ')}
                      </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="description mt-5 max-w-xl">
                <p className="leading-7 text-white/77">{description}</p>
            </div>

                <div className="pt-4 flex flex-wrap w-fit gap-x-2 gap-y-4">
                  <button
                        type="button"
                        className="text-nowrap flex h-11 w-full md:w-fit items-center justify-center gap-2 rounded-xl bg-[#FFA500] px-7 font-bold text-black transition hover:bg-yellow-300 cursor-pointer"
                      >
                        <Play size={18} className="fill-black" />
                        Play Now
                      </button>

                    <button className="flex h-11 w-full md:w-fit items-center justify-center gap-2 rounded-xl bg-white/5 px-7 font-bold text-white border border-white/20 transition hover:bg-white/15 cursor-pointer">
                      <Film size={18} />
                      Trailer
                    </button>

                  <button className="text-nowrap flex-1 flex h-11 w-fit items-center justify-center gap-2 rounded-xl bg-white/5 px-7 font-bold text-white border border-white/20 transition hover:bg-white/15 cursor-pointer">
                      <Plus size={18} />
                      Watch Later
                    </button>
                    
                    <button className="flex h-11 w-fit items-center justify-center gap-2 rounded-xl bg-white/5 px-7 font-bold text-white border border-white/20 transition hover:bg-white/15 cursor-pointer">
                      <Share2 size={18} />
                    </button>

                </div>

        </div>
    </div>
  );
}