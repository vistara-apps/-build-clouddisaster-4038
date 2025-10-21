import React, { createContext, useContext, useState } from 'react'

const DataContext = createContext()

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export function DataProvider({ children }) {
  const [cloudAccounts, setCloudAccounts] = useState([
    {
      id: '1',
      providerType: 'AWS',
      region: 'us-east-1',
      status: 'connected',
      resources: 12
    },
    {
      id: '2',
      providerType: 'Google Cloud',
      region: 'us-central1',
      status: 'connected',
      resources: 8
    }
  ])

  const [protectedResources, setProtectedResources] = useState([
    {
      id: '1',
      name: 'Main Web Server',
      resourceType: 'EC2',
      cloudAccountId: '1',
      status: 'healthy',
      syncStatus: 'synced',
      lastSyncTime: new Date().toISOString(),
      failoverPolicy: {
        triggerType: 'healthcheck_fail',
        failoverTargetProvider: 'Google Cloud',
        autoRollback: true
      }
    },
    {
      id: '2',
      name: 'User Database',
      resourceType: 'RDS',
      cloudAccountId: '1',
      status: 'healthy',
      syncStatus: 'syncing',
      lastSyncTime: new Date(Date.now() - 300000).toISOString(),
      failoverPolicy: {
        triggerType: 'region_down',
        failoverTargetProvider: 'Azure',
        autoRollback: false
      }
    }
  ])

  const [downtimeEvents, setDowntimeEvents] = useState([
    {
      id: '1',
      resourceId: '1',
      startTime: new Date(Date.now() - 7200000).toISOString(),
      endTime: new Date(Date.now() - 6900000).toISOString(),
      status: 'recovery_successful',
      details: 'Health check failure detected, automatic failover completed successfully'
    }
  ])

  const addCloudAccount = (account) => {
    const newAccount = {
      id: Date.now().toString(),
      ...account,
      status: 'connected',
      resources: 0
    }
    setCloudAccounts(prev => [...prev, newAccount])
    return newAccount
  }

  const addProtectedResource = (resource) => {
    const newResource = {
      id: Date.now().toString(),
      ...resource,
      status: 'healthy',
      syncStatus: 'synced',
      lastSyncTime: new Date().toISOString()
    }
    setProtectedResources(prev => [...prev, newResource])
    return newResource
  }

  const updateResourceStatus = (resourceId, status) => {
    setProtectedResources(prev => 
      prev.map(resource => 
        resource.id === resourceId 
          ? { ...resource, status }
          : resource
      )
    )
  }

  const value = {
    cloudAccounts,
    protectedResources,
    downtimeEvents,
    addCloudAccount,
    addProtectedResource,
    updateResourceStatus
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}