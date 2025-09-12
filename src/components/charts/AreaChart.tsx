"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { cn } from "@/lib/utils"

// Dynamically import ApexCharts to avoid SSR issues
const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false })

interface AreaChartProps {
  data: any[]
  dataKey: string
  xAxisKey: string
  className?: string
  height?: number
  color?: string
  gradient?: boolean
}

const AreaChart = React.forwardRef<HTMLDivElement, AreaChartProps>(
  ({ data, dataKey, xAxisKey, className, height = 350, color = "#3b82f6", gradient = true }, ref) => {
    // Transform data for ApexCharts
    const categories = data.map(item => item[xAxisKey])
    const values = data.map(item => item[dataKey])

    const chartOptions = {
      chart: {
        type: "area" as const,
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
        width: 3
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
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.3,
          stops: [0, 100]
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
            type="area" 
            height={height} 
          />
      </div>
    )
  }
)

AreaChart.displayName = "AreaChart"

export { AreaChart }