import React, { useState } from 'react'
import { Activity, AlertTriangle, CheckCircle, Clock, Zap, TrendingUp } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

export default function Monitoring() {
  const [timeRange, setTimeRange] = useState('24h')
  const { protectedResources, downtimeEvents } = useData()

  const timeRanges = [
    { id: '1h', name: '1 Hour' },
    { id: '24h', name: '24 Hours' },
    { id: '7d', name: '7 Days' },
    { id: '30d', name: '30 Days' }
  ]

  // Mock monitoring data
  const responseTimeData = [
    { time: '00:00', responseTime: 120, threshold: 200 },
    { time: '04:00', responseTime: 150, threshold: 200 },
    { time: '08:00', responseTime: 180, threshold: 200 },
    { time: '12:00', responseTime: 95, threshold: 200 },
    { time: '16:00', responseTime: 110, threshold: 200 },
    { time: '20:00', responseTime: 130, threshold: 200 },
    { time: '24:00', responseTime: 105, threshold: 200 },
  ]

  const uptimeData = [
    { time: '00:00', uptime: 100 },
    { time: '04:00', uptime: 99.9 },
    { time: '08:00', uptime: 98.1 },
    { time: '12:00', uptime: 99.8 },
    { time: '16:00', uptime: 100 },
    { time: '20:00', uptime: 99.9 },
    { time: '24:00', uptime: 100 },
  ]

  const healthyCount = protectedResources.filter(r => r.status === 'healthy').length
  const totalResources = protectedResources.length
  const uptimePercentage = totalResources > 0 ? (healthyCount / totalResources * 100).toFixed(2) : 100

  const metrics = [
    {
      name: 'Current Uptime',
      value: `${uptimePercentage}%`,
      icon: CheckCircle,
      color: 'text-success',
      trend: '+0.1%'
    },
    {
      name: 'Avg Response Time',
      value: '125ms',
      icon: Zap,
      color: 'text-primary',
      trend: '-5ms'
    },
    {
      name: 'Active Alerts',
      value: '0',
      icon: AlertTriangle,
      color: 'text-warning',
      trend: '0'
    },
    {
      name: 'Recovery Time',
      value: '2.5min',
      icon: Clock,
      color: 'text-primary',
      trend: '-30s'
    }
  ]

  const alerts = [
    {
      id: 1,
      type: 'info',
      title: 'All Systems Operational',
      message: 'All protected resources are healthy and responding normally.',
      time: '5 minutes ago'
    }
  ]

  const recentEvents = [
    {
      id: 1,
      type: 'success',
      title: 'Failover Test Completed',
      message: 'Automated failover test for Main Web Server completed successfully.',
      time: '2 hours ago'
    },
    {
      id: 2,
      type: 'info',
      title: 'Sync Status Updated',
      message: 'Data synchronization completed for User Database.',
      time: '4 hours ago'
    },
    {
      id: 3,
      type: 'warning',
      title: 'High Response Time',
      message: 'Response time for API Gateway exceeded threshold briefly.',
      time: '6 hours ago'
    }
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">Monitoring</h1>
          <p className="text-muted-foreground">Real-time monitoring and health insights</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Time Range:</span>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input py-1 px-2 text-sm"
          >
            {timeRanges.map((range) => (
              <option key={range.id} value={range.id}>{range.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{metric.name}</p>
                <p className="text-2xl font-bold text-primary mt-1">{metric.value}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-3 w-3 text-success mr-1" />
                  <span className="text-xs text-success">{metric.trend}</span>
                </div>
              </div>
              <div className={`p-2 rounded-lg bg-surface ${metric.color}`}>
                <metric.icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Response Time Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-primary mb-4">Response Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 27.9% 16.9%)" />
              <XAxis dataKey="time" stroke="hsl(217.9 10.6% 64.9%)" />
              <YAxis stroke="hsl(217.9 10.6% 64.9%)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(224 71.4% 4.9%)',
                  border: '1px solid hsl(215 27.9% 16.9%)',
                  borderRadius: '8px',
                  color: 'hsl(210 40% 98%)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="responseTime" 
                stroke="hsl(210 40% 98%)" 
                strokeWidth={2}
                dot={{ fill: 'hsl(210 40% 98%)', strokeWidth: 2 }}
              />
              <Line 
                type="monotone" 
                dataKey="threshold" 
                stroke="hsl(0 72.2% 51.9%)" 
                strokeWidth={1}
                strokeDasharray="5 5"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Uptime Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-primary mb-4">Uptime Percentage</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={uptimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 27.9% 16.9%)" />
              <XAxis dataKey="time" stroke="hsl(217.9 10.6% 64.9%)" />
              <YAxis stroke="hsl(217.9 10.6% 64.9%)" domain={[98, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(224 71.4% 4.9%)',
                  border: '1px solid hsl(215 27.9% 16.9%)',
                  borderRadius: '8px',
                  color: 'hsl(210 40% 98%)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="uptime" 
                stroke="hsl(142.1 76.2% 36.3%)" 
                fill="hsl(142.1 76.2% 36.3%)"
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Alerts and Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Alerts */}
        <div className="card">
          <h3 className="text-lg font-semibold text-primary mb-4">Active Alerts</h3>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="p-3 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-success mr-2 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-primary">{alert.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{alert.message}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{alert.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Events */}
        <div className="card">
          <h3 className="text-lg font-semibold text-primary mb-4">Recent Events</h3>
          <div className="space-y-3">
            {recentEvents.map((event) => (
              <div key={event.id} className="p-3 bg-muted/20 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-3 mt-2 ${
                      event.type === 'success' ? 'bg-success' :
                      event.type === 'warning' ? 'bg-warning' : 'bg-primary'
                    }`} />
                    <div>
                      <h4 className="font-medium text-primary">{event.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{event.message}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{event.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resource Status Grid */}
      <div className="card">
        <h3 className="text-lg font-semibold text-primary mb-4">Resource Health Status</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {protectedResources.map((resource) => (
            <div key={resource.id} className="p-4 bg-muted/20 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-primary truncate">{resource.name}</h4>
                <div className={`w-2 h-2 rounded-full ${
                  resource.status === 'healthy' ? 'bg-success' : 'bg-danger'
                }`} />
              </div>
              <p className="text-sm text-muted-foreground">{resource.resourceType}</p>
              <div className="mt-2 pt-2 border-t border-border">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Uptime</span>
                  <span className="text-primary font-medium">99.9%</span>
                </div>
                <div className="flex justify-between text-xs mt-1">
                  <span className="text-muted-foreground">Response</span>
                  <span className="text-primary font-medium">120ms</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}