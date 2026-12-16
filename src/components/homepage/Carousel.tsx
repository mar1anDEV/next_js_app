
import CarouselClient from "./CarouselClient"



interface CarouselProps {
    header: string,
    hasBtnGroup: boolean,
    items: any[]
} 


export default async function Carousel({header,hasBtnGroup,items}:CarouselProps){
    return(
        <section className="">
            <CarouselClient hasButtonGroup={hasBtnGroup}  carouselHeaderTitle={header} items={items}></CarouselClient>
        </section>
    )
}