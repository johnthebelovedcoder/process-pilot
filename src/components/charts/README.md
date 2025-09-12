# Charts Components

A collection of reusable chart components built with ApexCharts for data visualization.

## Components

### LineChart
A line chart component for displaying trends over time.

```tsx
import { LineChart } from '@/components/charts/LineChart'

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 200 },
  { name: 'Apr', value: 278 },
  { name: 'May', value: 189 },
]

<LineChart 
  data={data} 
  dataKey="value" 
  xAxisKey="name" 
  height={350}
  color="#3b82f6"
/>
```

### BarChart
A bar chart component for comparing values across categories.

```tsx
import { BarChart } from '@/components/charts/BarChart'

const data = [
  { name: 'Product A', sales: 4000 },
  { name: 'Product B', sales: 3000 },
  { name: 'Product C', sales: 2000 },
  { name: 'Product D', sales: 2780 },
]

<BarChart 
  data={data} 
  dataKey="sales" 
  xAxisKey="name" 
  height={350}
  color="#10b981"
/>
```

### PieChart
A pie chart component for showing proportions.

```tsx
import { PieChart } from '@/components/charts/PieChart'

const data = [
  { name: 'Group A', value: 400 },
  { name: 'Group B', value: 300 },
  { name: 'Group C', value: 300 },
  { name: 'Group D', value: 200 },
]

<PieChart 
  data={data} 
  height={350}
  colors={['#3b82f6', '#ef4444', '#10b981', '#f59e0b']}
/>
```

### AreaChart
An area chart component for displaying cumulative values over time.

```tsx
import { AreaChart } from '@/components/charts/AreaChart'

const data = [
  { name: 'Page A', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Page B', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Page C', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Page D', uv: 2780, pv: 3908, amt: 2000 },
]

<AreaChart 
  data={data} 
  dataKey="uv" 
  xAxisKey="name" 
  height={350}
  color="#8b5cf6"
  gradient={true}
/>
```

### Chart (Unified Component)
A unified chart component that can render different chart types.

```tsx
import { Chart } from '@/components/charts/Chart'

// Line chart
<Chart 
  type="line"
  data={data} 
  dataKey="value" 
  xAxisKey="name" 
/>

// Bar chart
<Chart 
  type="bar"
  data={data} 
  dataKey="sales" 
  xAxisKey="name" 
/>

// Pie chart
<Chart 
  type="pie"
  pieData={pieData}
/>
```

## Props

### LineChart, BarChart, AreaChart Props
| Prop | Type | Description |
|------|------|-------------|
| data | array | The data to display |
| dataKey | string | The key for the y-axis values |
| xAxisKey | string | The key for the x-axis values |
| className | string | Additional CSS classes |
| height | number | Chart height (default: 350) |
| color | string | Chart color (default: #3b82f6) |

### PieChart Props
| Prop | Type | Description |
|------|------|-------------|
| data | array | The data to display |
| className | string | Additional CSS classes |
| height | number | Chart height (default: 350) |
| colors | string[] | Array of colors for segments |

### Chart Props
| Prop | Type | Description |
|------|------|-------------|
| type | "line" \| "bar" \| "pie" \| "area" | Chart type |
| data | array | The data to display (for line, bar, area) |
| pieData | array | The data to display (for pie) |
| dataKey | string | The key for the y-axis values |
| xAxisKey | string | The key for the x-axis values |
| className | string | Additional CSS classes |
| height | number | Chart height (default: 350) |
| color | string | Chart color (default: #3b82f6) |
| colors | string[] | Array of colors for segments (pie) |
| gradient | boolean | Enable gradient fill (area) |

## Benefits of ApexCharts

- Modern, visually appealing designs
- Smooth animations and transitions
- Highly customizable options
- Responsive by default
- Excellent performance
- Built-in accessibility features

## Accessibility

All charts include:
- Responsive design
- Tooltips for data points
- Legends for series identification
- Proper color contrast