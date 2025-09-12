"use client"

import * as React from "react"
import { useIntersectionObserver } from "@/hooks/usePerformance"
import { cn } from "@/lib/utils"

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  placeholder?: string
  blurDataURL?: string
}

const LazyImage = React.forwardRef<HTMLImageElement, LazyImageProps>(
  ({ 
    src, 
    alt, 
    placeholder = "/placeholder-image.svg", 
    blurDataURL,
    className,
    ...props 
  }, ref) => {
    const [isLoaded, setIsLoaded] = React.useState(false)
    const [hasError, setHasError] = React.useState(false)
    const { ref: intersectionRef, isVisible } = useIntersectionObserver({
      threshold: 0.1,
      rootMargin: "50px"
    })

    const imageSrc = isVisible && src ? src : placeholder

    return (
      <div 
        ref={intersectionRef}
        className={cn("relative overflow-hidden", className)}
      >
        {blurDataURL && !isLoaded && (
          <img
            src={blurDataURL}
            alt=""
            className="absolute inset-0 w-full h-full object-cover filter blur-sm scale-105"
          />
        )}
        
        <img
          ref={ref}
          src={imageSrc}
          alt={alt}
          className={cn(
            "transition-opacity duration-300",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          {...props}
        />
        
        {!isLoaded && !hasError && (
          <div className="absolute inset-0 bg-muted animate-pulse" />
        )}
      </div>
    )
  }
)

LazyImage.displayName = "LazyImage"

export { LazyImage }