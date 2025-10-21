import React, { useState } from 'react'
import { X } from 'lucide-react'
import { useData } from '../contexts/DataContext'

export default function AddResourceModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    resourceType: '',
    cloudAccountId: '',
    primaryResourceId: '',
    failoverPolicy: {
      triggerType: '',
      failoverTargetProvider: '',
      autoRollback: false
    }
  })

  const { cloudAccounts, addProtectedResource } = useData()

  const resourceTypes = [
    { id: 'EC2', name: 'EC2 Instance', description: 'Virtual servers' },
    { id: 'RDS', name: 'RDS Database', description: 'Managed database' },
    { id: 'Lambda', name: 'Lambda Function', description: 'Serverless function' },
    { id: 'S3', name: 'S3 Bucket', description: 'Object storage' }
  ]

  const triggerTypes = [
    { id: 'healthcheck_fail', name: 'Health Check Failure', description: 'Trigger when health checks fail' },
    { id: 'region_down', name: 'Region Outage', description: 'Trigger when entire region is down' },
    { id: 'manual', name: 'Manual Trigger', description: 'Manual failover only' }
  ]

  const availableProviders = ['AWS', 'Google Cloud', 'Azure'].filter(
    provider => !cloudAccounts.find(acc => acc.id === formData.cloudAccountId)?.providerType || 
    provider !== cloudAccounts.find(acc => acc.id === formData.cloudAccountId)?.providerType
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    
    addProtectedResource(formData)
    
    // Reset form
    setStep(1)
    setFormData({
      name: '',
      resourceType: '',
      cloudAccountId: '',
      primaryResourceId: '',
      failoverPolicy: {
        triggerType: '',
        failoverTargetProvider: '',
        autoRollback: false
      }
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-primary">Add Protected Resource</h2>
          <button
            onClick={onClose}
            className="p-2 text-muted-foreground hover:text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Step indicator */}
          <div className="flex items-center mb-8">
            {[1, 2, 3].map((stepNum) => (
              <React.Fragment key={stepNum}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= stepNum 
                    ? 'bg-primary text-accent' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {stepNum}
                </div>
                {stepNum < 3 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    step > stepNum ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-primary mb-2">Resource Details</h3>
                  <p className="text-muted-foreground mb-6">
                    Define the resource you want to protect with disaster recovery
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Resource Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="input"
                    placeholder="e.g., Main Web Server"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Cloud Account
                  </label>
                  <select
                    value={formData.cloudAccountId}
                    onChange={(e) => setFormData(prev => ({ ...prev, cloudAccountId: e.target.value }))}
                    className="input"
                    required
                  >
                    <option value="">Select cloud account</option>
                    {cloudAccounts.map((account) => (
                      <option key={account.id} value={account.id}>
                        {account.providerType} - {account.region}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Resource Type
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {resourceTypes.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, resourceType: type.id }))}
                        className={`p-4 border rounded-lg text-left transition-colors ${
                          formData.resourceType === type.id
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <h4 className="font-medium text-primary">{type.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{type.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Resource ID
                  </label>
                  <input
                    type="text"
                    value={formData.primaryResourceId}
                    onChange={(e) => setFormData(prev => ({ ...prev, primaryResourceId: e.target.value }))}
                    className="input"
                    placeholder="e.g., i-1234567890abcdef0"
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    The unique identifier of your resource in the cloud provider
                  </p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-primary mb-2">Failover Configuration</h3>
                  <p className="text-muted-foreground mb-6">
                    Configure when and where to failover this resource
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Trigger Type
                  </label>
                  <div className="space-y-3">
                    {triggerTypes.map((trigger) => (
                      <button
                        key={trigger.id}
                        type="button"
                        onClick={() => setFormData(prev => ({ 
                          ...prev, 
                          failoverPolicy: { ...prev.failoverPolicy, triggerType: trigger.id }
                        }))}
                        className={`w-full p-4 border rounded-lg text-left transition-colors ${
                          formData.failoverPolicy.triggerType === trigger.id
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <h4 className="font-medium text-primary">{trigger.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{trigger.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Failover Target Provider
                  </label>
                  <select
                    value={formData.failoverPolicy.failoverTargetProvider}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      failoverPolicy: { ...prev.failoverPolicy, failoverTargetProvider: e.target.value }
                    }))}
                    className="input"
                    required
                  >
                    <option value="">Select target provider</option>
                    {availableProviders.map((provider) => (
                      <option key={provider} value={provider}>{provider}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="autoRollback"
                    checked={formData.failoverPolicy.autoRollback}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      failoverPolicy: { ...prev.failoverPolicy, autoRollback: e.target.checked }
                    }))}
                    className="mr-3"
                  />
                  <label htmlFor="autoRollback" className="text-sm text-primary">
                    Enable automatic rollback when primary resource recovers
                  </label>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-primary mb-2">Review Configuration</h3>
                  <p className="text-muted-foreground mb-6">
                    Review your resource protection settings before saving
                  </p>
                </div>

                <div className="bg-muted/20 p-4 rounded-lg space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Resource Name:</span>
                    <span className="text-primary font-medium">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="text-primary font-medium">{formData.resourceType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cloud Account:</span>
                    <span className="text-primary font-medium">
                      {cloudAccounts.find(acc => acc.id === formData.cloudAccountId)?.providerType}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Trigger:</span>
                    <span className="text-primary font-medium">
                      {triggerTypes.find(t => t.id === formData.failoverPolicy.triggerType)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Failover Target:</span>
                    <span className="text-primary font-medium">
                      {formData.failoverPolicy.failoverTargetProvider}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Auto Rollback:</span>
                    <span className="text-primary font-medium">
                      {formData.failoverPolicy.autoRollback ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex space-x-3 pt-4">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="btn-outline flex-1"
                >
                  Back
                </button>
              )}
              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="btn-primary flex-1"
                  disabled={
                    (step === 1 && (!formData.name || !formData.resourceType || !formData.cloudAccountId || !formData.primaryResourceId)) ||
                    (step === 2 && (!formData.failoverPolicy.triggerType || !formData.failoverPolicy.failoverTargetProvider))
                  }
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  className="btn-primary flex-1"
                >
                  Create Protected Resource
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}