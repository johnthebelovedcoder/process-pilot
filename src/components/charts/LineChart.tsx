"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { cn } from "@/lib/utils"

// Dynamically import ApexCharts to avoid SSR issues
const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false })

interface LineChartProps {
  data: any[]
  dataKey: string
  xAxisKey: string
  className?: string
  height?: number
  color?: string
}

const LineChart = React.forwardRef<HTMLDivElement, LineChartProps>(
  ({ data, dataKey, xAxisKey, className, height = 350, color = "#3b82f6" }, ref) => {
    // Transform data for ApexCharts
    const categories = data.map(item => item[xAxisKey])
    const values = data.map(item => item[dataKey])

    const chartOptions = {
      chart: {
        type: "line" as const,
        height: height,
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        }
      },
      stroke: {
        curve: "smooth" as const,
        width: 3,
        colors: [color]
      },
      dataLabels: {
        enabled: false
      },
      xaxis: {
        categories: categories,
        labels: {
          style: {
            colors: "#64748b",
            fontSize: "12px"
          }
        }
      },
      yaxis: {
        labels: {
          style: {
            colors: "#64748b",
            fontSize: "12px"
          }
        }
      },
      tooltip: {
        y: {
          formatter: function (val: number) {
            return val.toString()
          }
        }
      },
      grid: {
        strokeDashArray: 3
      },
      legend: {
        position: "top" as const,
        horizontalAlign: "right" as const
      }
    }

    const series = [
      {
        name: dataKey,
        data: values
      }
    ]

    return (
      <div ref={ref} className={cn("w-full", className)} style={{ height }}>
        <ApexChart 
            options={chartOptions} 
            series={series} 
            type="line" 
            height={height} 
          />
      </div>
    )
  }
)

LineChart.displayName = "LineChart"

export { LineChart }