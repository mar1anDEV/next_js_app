import { getCards } from "@/lib/tmdb"
import CarouselClient from "./CarouselClient"



interface CarouselProps {
    header: string
} 



export default async function Carousel({header}:CarouselProps){
    return(
        <section className="bg-amber-400">
            <CarouselClient carouselHeaderTitle={header} items={[]}></CarouselClient>
        </section>
    )
}