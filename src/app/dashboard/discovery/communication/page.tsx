"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { 
  MessageCircle, 
  Mail, 
  Users, 
  Calendar, 
  TrendingUp, 
  Filter,
  Download
} from "lucide-react"
import { BarChart } from "@/components/charts/BarChart"
import { AreaChart } from "@/components/charts/AreaChart"

interface CommunicationPattern {
  id: string
  channel: string
  process: string
  volume: number
  peakTime: string
  collaborationScore: number
  participants: number
}

interface CommunicationAnalysisProps {
  className?: string
}

const CommunicationAnalysis = React.forwardRef<HTMLDivElement, CommunicationAnalysisProps>(
  ({ className }, ref) => {
    const [patterns] = React.useState<CommunicationPattern[]>([
      {
        id: "1",
        channel: "Slack",
        process: "Customer Onboarding",
        volume: 1240,
        peakTime: "10:00 AM - 2:00 PM",
        collaborationScore: 8.7,
        participants: 15
      },
      {
        id: "2",
        channel: "Email",
        process: "Invoice Processing",
        volume: 890,
        peakTime: "9:00 AM - 11:00 AM",
        collaborationScore: 6.2,
        participants: 8
      },
      {
        id: "3",
        channel: "Meetings",
        process: "Strategic Planning",
        volume: 24,
        peakTime: "2:00 PM - 4:00 PM",
        collaborationScore: 9.1,
        participants: 12
      },
      {
        id: "4",
        channel: "Slack",
        process: "IT Support",
        volume: 2150,
        peakTime: "9:00 AM - 5:00 PM",
        collaborationScore: 7.8,
        participants: 22
      }
    ])

    const getChannelIcon = (channel: string) => {
      switch (channel.toLowerCase()) {
        case "slack":
          return <MessageCircle className="h-4 w-4 text-purple-500" />
        case "email":
          return <Mail className="h-4 w-4 text-blue-500" />
        case "meetings":
          return <Users className="h-4 w-4 text-green-500" />
        default:
          return <MessageCircle className="h-4 w-4 text-gray-500" />
      }
    }

    return (
      <div className="container mx-auto py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Communication Pattern Analysis</h1>
            <p className="text-muted-foreground">
              Analyze communication patterns to identify collaboration workflows
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4,304</div>
              <p className="text-xs text-muted-foreground">Across all channels</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Channels</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">Slack, Email, Meetings</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Collaboration</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">7.95/10</div>
              <p className="text-xs text-muted-foreground">Across processes</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Participants</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">57</div>
              <p className="text-xs text-muted-foreground">Unique participants</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Communication Volume by Channel</CardTitle>
            </CardHeader>
            <CardContent>
              <BarChart 
                data={[
                  { channel: "Slack", volume: 3390 },
                  { channel: "Email", volume: 890 },
                  { channel: "Meetings", volume: 24 }
                ]}
                dataKey="volume"
                xAxisKey="channel"
                height={300}
                color="#8b5cf6"
              />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Collaboration Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <AreaChart 
                data={[
                  { date: "Mon", score: 7.2 },
                  { date: "Tue", score: 7.8 },
                  { date: "Wed", score: 8.1 },
                  { date: "Thu", score: 7.9 },
                  { date: "Fri", score: 8.3 },
                  { date: "Sat", score: 6.5 },
                  { date: "Sun", score: 5.8 }
                ]}
                dataKey="score"
                xAxisKey="date"
                height={300}
                color="#10b981"
                gradient={true}
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Communication Patterns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Channel</th>
                    <th className="text-left py-3 px-4">Process</th>
                    <th className="text-left py-3 px-4">Volume</th>
                    <th className="text-left py-3 px-4">Peak Time</th>
                    <th className="text-left py-3 px-4">Collaboration Score</th>
                    <th className="text-left py-3 px-4">Participants</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patterns.map((pattern) => (
                    <tr key={pattern.id} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {getChannelIcon(pattern.channel)}
                          {pattern.channel}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium">{pattern.process}</td>
                      <td className="py-3 px-4">{pattern.volume.toLocaleString()}</td>
                      <td className="py-3 px-4 text-muted-foreground">{pattern.peakTime}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-muted rounded-full h-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full" 
                              style={{ width: `${pattern.collaborationScore * 10}%` }}
                            ></div>
                          </div>
                          <span>{pattern.collaborationScore}/10</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">{pattern.participants}</td>
                      <td className="py-3 px-4">
                        <Button variant="outline" size="sm">Analyze</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }
)

CommunicationAnalysis.displayName = "CommunicationAnalysis"

export { CommunicationAnalysis }