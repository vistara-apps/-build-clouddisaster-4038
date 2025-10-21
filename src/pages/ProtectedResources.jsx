import React, { useState } from 'react'
import { Plus, Shield, Database, Server, Globe, Settings, AlertTriangle, CheckCircle } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import AddResourceModal from '../components/AddResourceModal'

export default function ProtectedResources() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { protectedResources, cloudAccounts } = useData()

  const getResourceIcon = (type) => {
    switch (type) {
      case 'EC2':
        return Server
      case 'RDS':
        return Database
      case 'Lambda':
        return Globe
      default:
        return Shield
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy':
        return 'text-success'
      case 'warning':
        return 'text-warning'
      case 'error':
        return 'text-danger'
      default:
        return 'text-muted-foreground'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy':
        return CheckCircle
      case 'warning':
      case 'error':
        return AlertTriangle
      default:
        return AlertTriangle
    }
  }

  const getSyncStatusColor = (status) => {
    switch (status) {
      case 'synced':
        return 'text-success'
      case 'syncing':
        return 'text-warning'
      case 'error':
        return 'text-danger'
      default:
        return 'text-muted-foreground'
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">Protected Resources</h1>
          <p className="text-muted-foreground">Manage resources protected by disaster recovery</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-primary"
          disabled={cloudAccounts.length === 0}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Resource
        </button>
      </div>

      {cloudAccounts.length === 0 && (
        <div className="card bg-warning/10 border border-warning/20">
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 text-warning mr-3" />
            <p className="text-warning">
              You need to connect at least one cloud account before adding protected resources.
            </p>
          </div>
        </div>
      )}

      {protectedResources.length === 0 ? (
        <div className="card text-center py-12">
          <Shield className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-primary mb-2">No protected resources</h3>
          <p className="text-muted-foreground mb-6">
            Add your first resource to start protecting it with automatic failover
          </p>
          {cloudAccounts.length > 0 && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Resource
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {protectedResources.map((resource) => {
            const ResourceIcon = getResourceIcon(resource.resourceType)
            const StatusIcon = getStatusIcon(resource.status)
            const cloudAccount = cloudAccounts.find(acc => acc.id === resource.cloudAccountId)

            return (
              <div key={resource.id} className="card">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-muted/20 rounded-lg">
                      <ResourceIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-primary">{resource.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {resource.resourceType} • {cloudAccount?.providerType} • {cloudAccount?.region}
                      </p>
                      <div className="flex items-center mt-2 space-x-4">
                        <div className="flex items-center">
                          <StatusIcon className={`h-4 w-4 mr-1 ${getStatusColor(resource.status)}`} />
                          <span className={`text-sm ${getStatusColor(resource.status)}`}>
                            {resource.status}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <div className={`w-2 h-2 rounded-full mr-2 ${getSyncStatusColor(resource.syncStatus) === 'text-success' ? 'bg-success' : 
                            getSyncStatusColor(resource.syncStatus) === 'text-warning' ? 'bg-warning' : 'bg-danger'}`} />
                          <span className={`text-sm ${getSyncStatusColor(resource.syncStatus)}`}>
                            {resource.syncStatus}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col lg:flex-row lg:items-center space-y-3 lg:space-y-0 lg:space-x-6">
                    <div className="text-sm">
                      <p className="text-muted-foreground">Failover Target</p>
                      <p className="font-medium text-primary">
                        {resource.failoverPolicy.failoverTargetProvider}
                      </p>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Last Sync</p>
                      <p className="font-medium text-primary">
                        {new Date(resource.lastSyncTime).toLocaleTimeString()}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="btn-outline text-sm px-3 py-1">
                        Test Failover
                      </button>
                      <button className="p-2 text-muted-foreground hover:text-primary">
                        <Settings className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Failover Policy Details */}
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Trigger Type</p>
                      <p className="font-medium text-primary">
                        {resource.failoverPolicy.triggerType.replace('_', ' ')}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Auto Rollback</p>
                      <p className="font-medium text-primary">
                        {resource.failoverPolicy.autoRollback ? 'Enabled' : 'Disabled'}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Resource Type</p>
                      <p className="font-medium text-primary">{resource.resourceType}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <AddResourceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}