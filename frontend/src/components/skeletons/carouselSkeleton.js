import AlojamientoSkeleton from "./alojamientoSkeleton.js"
import "../carousel/Carousel.css";

const CarouselSkeleton = () => {
  const skeletonCount = 4

  return (
    <div className="carousel">
      <div className="carousel-items">
        {/* Acl -> Necesito la key para renderizar cada componete por separado, es algo que usa React */}
        {Array.from({ length: skeletonCount }, (_, index) => (
          <AlojamientoSkeleton key={index} />
        ))}
      </div>
    </div>
  )
}

export default CarouselSkeleton