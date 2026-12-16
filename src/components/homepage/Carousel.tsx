import { getCards } from "@/lib/tmdb"
import CarouselClient from "./CarouselClient"



interface CarouselProps {
    header: string
} 



export default async function Carousel({header}:CarouselProps){
    return(
        <section className="">
            <CarouselClient carouselHeaderTitle={header} items={[]}></CarouselClient>
        </section>
    )
}