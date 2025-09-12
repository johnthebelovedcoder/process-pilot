"use client"

import * as React from "react"
import { useThrottle } from "@/hooks/usePerformance"

interface VirtualizedListProps {
  items: any[]
  itemHeight: number
  renderItem: (item: any, index: number) => React.ReactNode
  className?: string
  overscan?: number
}

const VirtualizedList = React.forwardRef<HTMLDivElement, VirtualizedListProps>(
  ({ 
    items, 
    itemHeight, 
    renderItem, 
    className,
    overscan = 5 
  }, ref) => {
    const [scrollTop, setScrollTop] = React.useState(0)
    const containerRef = React.useRef<HTMLDivElement>(null)
    
    const totalHeight = items.length * itemHeight
    const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan)
    const endIndex = Math.min(
      items.length - 1,
      Math.floor((scrollTop + (containerRef.current?.clientHeight || 0)) / itemHeight) + overscan
    )
    
    const visibleItems = items.slice(startIndex, endIndex + 1)
    const offsetY = startIndex * itemHeight
    
    const handleScroll = useThrottle((e: React.UIEvent<HTMLDivElement>) => {
      setScrollTop(e.currentTarget.scrollTop)
    }, 16)
    
    return (
      <div
        ref={containerRef}
        className={className}
        style={{ height: "100%", overflowY: "auto" }}
        onScroll={handleScroll}
      >
        <div style={{ height: totalHeight, position: "relative" }}>
          <div style={{ transform: `translateY(${offsetY}px)` }}>
            {visibleItems.map((item, index) => (
              <div 
                key={startIndex + index} 
                style={{ height: itemHeight }}
              >
                {renderItem(item, startIndex + index)}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
)

VirtualizedList.displayName = "VirtualizedList"

export { VirtualizedList }