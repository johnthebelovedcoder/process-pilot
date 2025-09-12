"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { cn } from "@/lib/utils"

// Dynamically import ApexCharts to avoid SSR issues
const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false })

interface PieChartProps {
  data: { name: string; value: number }[]
  className?: string
  height?: number
  colors?: string[]
}

const PieChart = React.forwardRef<HTMLDivElement, PieChartProps>(
  ({ data, className, height = 350, colors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"] }, ref) => {
    const chartOptions = {
      chart: {
        type: "pie" as const,
        height: height,
        toolbar: {
          show: false
        }
      },
      labels: data.map(item => item.name),
      colors: colors,
      fill: {
        opacity: 1
      },
      tooltip: {
        y: {
          formatter: function (val: number) {
            return val.toString()
          }
        }
      },
      legend: {
        position: "bottom" as const,
        horizontalAlign: "center" as const,
        fontSize: "14px",
        markers: {
          width: 12,
          height: 12
        }
      },
      dataLabels: {
        enabled: true,
        dropShadow: {
          enabled: false
        }
      }
    }

    const series = data.map(item => item.value)

    return (
      <div ref={ref} className={cn("w-full", className)} style={{ height }}>
        <ApexChart 
            options={chartOptions} 
            series={series} 
            type="pie" 
            height={height} 
          />
      </div>
    )
  }
)

PieChart.displayName = "PieChart"

export { PieChart }