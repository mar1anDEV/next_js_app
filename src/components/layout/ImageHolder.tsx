import BackdropSlider from "../SwiperComponents/CarouselImage";

type FallBackImages = {
    backdrop_path?: string,
    poster_path?: string
}

type TmdbImage = {
    file_path: string,
    aspect_ratio: number,
    height: number
}

const BASE_URL_TMDB = "https://image.tmdb.org/t/p/original"

/**
 * Turns TMDB image objects into full URLs. Falls back to `fallback` (already a full URL)
 * when there are no images, or returns `[]` when there is neither.
 */
function toUrls(images?: TmdbImage[], fallback?: string): string[] {
    if (images && images.length > 0) return images.map((img) => BASE_URL_TMDB + img.file_path)
    return fallback ? [fallback] : []
}

/**
 * Watch-page background: a fading slider of backdrops (posters on mobile) with dark gradients
 * on top so the text stays readable.
 */
export default function ImageHolder({bgImages,postersImages,fallBackImages}: {bgImages?: TmdbImage[],postersImages?: TmdbImage[],fallBackImages?: FallBackImages}){

    const backdropUrls = toUrls(bgImages, fallBackImages?.backdrop_path)
    const posterUrls = toUrls(postersImages, fallBackImages?.poster_path)

    return (
        <div
          className="absolute inset-0 -z-10">

            <div className="absolute inset-y-0 right-0 w-full lg:w-[65%]">
                <BackdropSlider lgImg={backdropUrls} smImg={posterUrls}/>
            </div>

            <div className="absolute inset-0 z-10">
                
                <div className="absolute inset-0 lg:hidden bg-linear-to-b  from-black via-black/70 to-transparent bg-black/70"/>
                <div className="absolute inset-0 lg:hidden bg-linear-to-t  from-black via-black/20 to-transparent"/>
                <div className="absolute inset-0 lg:hidden bg-linear-to-r  from-black via-black/20 to-transparent"/>
                <div className="absolute inset-0 hidden lg:block bg-linear-to-r from-black from-40% to-transparent to-80%" />
            </div>
        </div>
    )

}
