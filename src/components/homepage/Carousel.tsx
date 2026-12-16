import { getCards } from "@/lib/tmdb"
import CarouselClient from "./CarouselClient"



interface CarouselProps {
    header: string,
    hasBtnGroup: boolean
} 



export default async function Carousel({header,hasBtnGroup}:CarouselProps){
    return(
        <section className="">
            <CarouselClient hasButtonGroup={hasBtnGroup}  carouselHeaderTitle={header} items={[]}></CarouselClient>
        </section>
    )
}