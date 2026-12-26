import { Children, cloneElement, createContext, isValidElement, useContext, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const CarouselContext = createContext(null)

function Carousel({ opts, children, className, ...props }) {
    const [viewportRef, emblaApi] = useEmblaCarousel(opts)

    return (
        <CarouselContext.Provider value={{ viewportRef, emblaApi }}>
            <div data-slot="carousel" className={cn('relative', className)} {...props}>
                {children}
            </div>
        </CarouselContext.Provider>
    )
}

function CarouselContent({ className, children, ...props }) {
    const context = useContext(CarouselContext)

    if (!context) {
        throw new Error('CarouselContent must be used inside Carousel')
    }

    const { viewportRef } = context
    const keyedChildren = Children.map(children, (child, index) => {
        if (!isValidElement(child) || child.key !== null) {
            return child
        }

        return cloneElement(child, { key: `carousel-item-${index}` })
    })

    return (
        <div ref={viewportRef} className="overflow-hidden">
            <div className={cn('-ml-4 flex touch-pan-y', className)} {...props}>
                {keyedChildren}
            </div>
        </div>
    )
}

function CarouselItem({ className, ...props }) {
    return (
        <div
            role="group"
            aria-roledescription="slide"
            className={cn('min-w-0 shrink-0 grow-0 basis-1/2 pl-4 md:basis-1/3', className)}
            {...props}
        />
    )
}

function useCarouselControls() {
    const context = useContext(CarouselContext)

    if (!context) {
        throw new Error('Carousel controls must be used inside Carousel')
    }

    const { emblaApi } = context
    const [canScrollPrev, setCanScrollPrev] = useState(false)
    const [canScrollNext, setCanScrollNext] = useState(false)

    useEffect(() => {
        if (!emblaApi) return

        const updateScrollState = () => {
            setCanScrollPrev(emblaApi.canScrollPrev())
            setCanScrollNext(emblaApi.canScrollNext())
        }

        updateScrollState()
        emblaApi.on('select', updateScrollState)
        emblaApi.on('reInit', updateScrollState)

        return () => {
            emblaApi.off('select', updateScrollState)
            emblaApi.off('reInit', updateScrollState)
        }
    }, [emblaApi])

    return { emblaApi, canScrollPrev, canScrollNext }
}

function CarouselPrevious({ className, ...props }) {
    const { emblaApi, canScrollPrev } = useCarouselControls()

    return (
        <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous slide"
            disabled={!canScrollPrev}
            onClick={() => emblaApi?.scrollPrev()}
            className={cn('absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full', className)}
            {...props}
        >
            <ArrowLeft aria-hidden="true" />
        </Button>
    )
}

function CarouselNext({ className, ...props }) {
    const { emblaApi, canScrollNext } = useCarouselControls()

    return (
        <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next slide"
            disabled={!canScrollNext}
            onClick={() => emblaApi?.scrollNext()}
            className={cn('absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full', className)}
            {...props}
        >
            <ArrowRight aria-hidden="true" />
        </Button>
    )
}

export { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious }
