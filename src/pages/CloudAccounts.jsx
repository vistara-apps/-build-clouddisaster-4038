import React, { useState } from 'react'
import { Plus, Cloud, Settings, AlertCircle, CheckCircle } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import AddCloudAccountModal from '../components/AddCloudAccountModal'

export default function CloudAccounts() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { cloudAccounts } = useData()

  const getProviderIcon = (provider) => {
    switch (provider) {
      case 'AWS':
        return '🟠'
      case 'Google Cloud':
        return '🔵'
      case 'Azure':
        return '🟦'
      default:
        return '☁️'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'text-success'
      case 'error':
        return 'text-danger'
      case 'pending':
        return 'text-warning'
      default:
        return 'text-muted-foreground'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return CheckCircle
      case 'error':
        return AlertCircle
      case 'pending':
        return AlertCircle
      default:
        return AlertCircle
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">Cloud Accounts</h1>
          <p className="text-muted-foreground">Manage your connected cloud providers</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-primary"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Cloud Account
        </button>
      </div>

      {cloudAccounts.length === 0 ? (
        <div className="card text-center py-12">
          <Cloud className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-primary mb-2">No cloud accounts connected</h3>
          <p className="text-muted-foreground mb-6">
            Connect your first cloud provider to start protecting your resources
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-primary"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Your First Account
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cloudAccounts.map((account) => {
            const StatusIcon = getStatusIcon(account.status)
            return (
              <div key={account.id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">
                      {getProviderIcon(account.providerType)}
                    </span>
                    <div>
                      <h3 className="font-semibold text-primary">{account.providerType}</h3>
                      <p className="text-sm text-muted-foreground">{account.region}</p>
                    </div>
                  </div>
                  <button className="p-2 text-muted-foreground hover:text-primary">
                    <Settings className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Status</span>
                    <div className="flex items-center">
                      <StatusIcon className={`h-4 w-4 mr-2 ${getStatusColor(account.status)}`} />
                      <span className={`text-sm capitalize ${getStatusColor(account.status)}`}>
                        {account.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Protected Resources</span>
                    <span className="text-sm font-medium text-primary">{account.resources}</span>
                  </div>

                  <div className="pt-3 border-t border-border">
                    <button className="btn-outline w-full text-sm">
                      Manage Resources
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <AddCloudAccountModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}