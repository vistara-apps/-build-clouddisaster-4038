import React from 'react'
import { Shield, AlertTriangle, CheckCircle, Activity, Cloud, Database, Server } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

export default function Dashboard() {
  const { cloudAccounts, protectedResources, downtimeEvents } = useData()

  const healthyResources = protectedResources.filter(r => r.status === 'healthy').length
  const totalResources = protectedResources.length
  const uptime = totalResources > 0 ? (healthyResources / totalResources * 100).toFixed(1) : 100

  const uptimeData = [
    { time: '00:00', uptime: 99.9 },
    { time: '04:00', uptime: 99.8 },
    { time: '08:00', uptime: 98.5 },
    { time: '12:00', uptime: 99.9 },
    { time: '16:00', uptime: 100 },
    { time: '20:00', uptime: 99.9 },
    { time: '24:00', uptime: 100 },
  ]

  const resourceTypeData = [
    { type: 'EC2', count: 8 },
    { type: 'RDS', count: 5 },
    { type: 'Lambda', count: 12 },
    { type: 'S3', count: 3 },
  ]

  const stats = [
    {
      name: 'System Uptime',
      value: `${uptime}%`,
      icon: CheckCircle,
      color: 'text-success'
    },
    {
      name: 'Protected Resources',
      value: totalResources,
      icon: Shield,
      color: 'text-primary'
    },
    {
      name: 'Connected Providers',
      value: cloudAccounts.length,
      icon: Cloud,
      color: 'text-primary'
    },
    {
      name: 'Active Incidents',
      value: '0',
      icon: AlertTriangle,
      color: 'text-warning'
    }
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
        <p className="text-muted-foreground">Monitor your disaster recovery status and system health</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center">
              <div className={`p-2 rounded-lg bg-surface ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Uptime Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-primary mb-4">24-Hour Uptime</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={uptimeData}>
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
              <Line 
                type="monotone" 
                dataKey="uptime" 
                stroke="hsl(142.1 76.2% 36.3%)" 
                strokeWidth={2}
                dot={{ fill: 'hsl(142.1 76.2% 36.3%)', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Resource Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-primary mb-4">Protected Resources by Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={resourceTypeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 27.9% 16.9%)" />
              <XAxis dataKey="type" stroke="hsl(217.9 10.6% 64.9%)" />
              <YAxis stroke="hsl(217.9 10.6% 64.9%)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(224 71.4% 4.9%)',
                  border: '1px solid hsl(215 27.9% 16.9%)',
                  borderRadius: '8px',
                  color: 'hsl(210 40% 98%)'
                }}
              />
              <Bar dataKey="count" fill="hsl(210 40% 98%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Protected Resources Status */}
        <div className="card">
          <h3 className="text-lg font-semibold text-primary mb-4">Protected Resources</h3>
          <div className="space-y-3">
            {protectedResources.slice(0, 5).map((resource) => (
              <div key={resource.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                <div className="flex items-center">
                  {resource.resourceType === 'EC2' ? (
                    <Server className="h-5 w-5 text-primary mr-3" />
                  ) : (
                    <Database className="h-5 w-5 text-primary mr-3" />
                  )}
                  <div>
                    <p className="font-medium text-primary">{resource.name}</p>
                    <p className="text-sm text-muted-foreground">{resource.resourceType}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-2 ${
                    resource.status === 'healthy' ? 'bg-success' : 'bg-danger'
                  }`} />
                  <span className={`text-sm ${
                    resource.status === 'healthy' ? 'text-success' : 'text-danger'
                  }`}>
                    {resource.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Events */}
        <div className="card">
          <h3 className="text-lg font-semibold text-primary mb-4">Recent Events</h3>
          <div className="space-y-3">
            {downtimeEvents.length > 0 ? (
              downtimeEvents.map((event) => (
                <div key={event.id} className="p-3 bg-muted/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-primary">
                      Incident Resolved
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(event.endTime).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{event.details}</p>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-muted-foreground">
                <Activity className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No recent incidents</p>
                <p className="text-xs mt-1">Your systems are running smoothly</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}