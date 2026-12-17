
import CarouselClient from "./CarouselClient"



interface CarouselProps {
    header: string,
    hasBtnGroup: boolean,
    items: any[],
    dayItems?: any[]
} 


export default async function Carousel({header,hasBtnGroup,items,dayItems}:CarouselProps){
    // "Top Rated" → "top-rated-heading": unique per carousel, links the <section> to its <h2>
    const headingId = `${header.toLowerCase().replace(/\s+/g, '-')}-heading`
    return(
        <section aria-labelledby={headingId}>
            <CarouselClient hasButtonGroup={hasBtnGroup} carouselHeaderTitle={header} items={items} dayItems={dayItems} headingId={headingId}></CarouselClient>
        </section>
    )
}