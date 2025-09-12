"use client"

import * as React from "react"
import { LineChart } from "./LineChart"
import { BarChart } from "./BarChart"
import { PieChart } from "./PieChart"
import { AreaChart } from "./AreaChart"
import { cn } from "@/lib/utils"

type ChartType = "line" | "bar" | "pie" | "area"

interface ChartProps {
  type: ChartType
  data: any[]
  dataKey?: string
  xAxisKey?: string
  pieData?: { name: string; value: number }[]
  className?: string
  height?: number
  color?: string
  colors?: string[]
  gradient?: boolean
}

const Chart = React.forwardRef<HTMLDivElement, ChartProps>(
  ({ 
    type, 
    data, 
    dataKey, 
    xAxisKey, 
    pieData, 
    className, 
    height, 
    color, 
    colors,
    gradient
  }, ref) => {
    switch (type) {
      case "line":
        return (
          <LineChart
            ref={ref}
            data={data}
            dataKey={dataKey || ""}
            xAxisKey={xAxisKey || ""}
            className={className}
            height={height}
            color={color}
          />
        )
      case "bar":
        return (
          <BarChart
            ref={ref}
            data={data}
            dataKey={dataKey || ""}
            xAxisKey={xAxisKey || ""}
            className={className}
            height={height}
            color={color}
          />
        )
      case "pie":
        return (
          <PieChart
            ref={ref}
            data={pieData || []}
            className={className}
            height={height}
            colors={colors}
          />
        )
      case "area":
        return (
          <AreaChart
            ref={ref}
            data={data}
            dataKey={dataKey || ""}
            xAxisKey={xAxisKey || ""}
            className={className}
            height={height}
            color={color}
            gradient={gradient}
          />
        )
      default:
        return null
    }
  }
)

Chart.displayName = "Chart"

export { Chart, type ChartType }