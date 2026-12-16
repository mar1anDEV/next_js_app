
import CarouselClient from "./CarouselClient"



interface CarouselProps {
    header: string,
    hasBtnGroup: boolean,
    items: any[],
    dayItems?: any[]
} 


export default async function Carousel({header,hasBtnGroup,items,dayItems}:CarouselProps){
    return(
        <section className="">
            <CarouselClient hasButtonGroup={hasBtnGroup} carouselHeaderTitle={header} items={items} dayItems={dayItems}></CarouselClient>
        </section>
    )
}