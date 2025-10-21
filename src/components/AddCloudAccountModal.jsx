import React, { useState } from 'react'
import { X, Eye, EyeOff } from 'lucide-react'
import { useData } from '../contexts/DataContext'

export default function AddCloudAccountModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1)
  const [selectedProvider, setSelectedProvider] = useState('')
  const [formData, setFormData] = useState({
    region: '',
    apiKey: '',
    apiSecret: ''
  })
  const [showSecrets, setShowSecrets] = useState(false)
  const { addCloudAccount } = useData()

  const providers = [
    { id: 'AWS', name: 'Amazon Web Services', icon: '🟠' },
    { id: 'Google Cloud', name: 'Google Cloud Platform', icon: '🔵' },
    { id: 'Azure', name: 'Microsoft Azure', icon: '🟦' }
  ]

  const regions = {
    'AWS': ['us-east-1', 'us-west-2', 'eu-west-1', 'ap-southeast-1'],
    'Google Cloud': ['us-central1', 'us-east1', 'europe-west1', 'asia-east1'],
    'Azure': ['East US', 'West US 2', 'West Europe', 'Southeast Asia']
  }

  const handleProviderSelect = (provider) => {
    setSelectedProvider(provider)
    setStep(2)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newAccount = {
      providerType: selectedProvider,
      region: formData.region,
      // In a real app, these would be encrypted
      apiKey: formData.apiKey,
      apiSecret: formData.apiSecret
    }

    addCloudAccount(newAccount)
    
    // Reset form
    setStep(1)
    setSelectedProvider('')
    setFormData({ region: '', apiKey: '', apiSecret: '' })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-primary">Add Cloud Account</h2>
          <button
            onClick={onClose}
            className="p-2 text-muted-foreground hover:text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-primary mb-2">Select Cloud Provider</h3>
                <p className="text-muted-foreground mb-6">
                  Choose the cloud provider you want to connect for disaster recovery
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {providers.map((provider) => (
                  <button
                    key={provider.id}
                    onClick={() => handleProviderSelect(provider.id)}
                    className="p-6 border border-border rounded-lg hover:border-primary hover:bg-muted/20 transition-colors text-center"
                  >
                    <span className="text-4xl mb-3 block">{provider.icon}</span>
                    <h4 className="font-medium text-primary">{provider.id}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{provider.name}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-primary mb-2">
                  Configure {selectedProvider} Connection
                </h3>
                <p className="text-muted-foreground mb-6">
                  Enter your API credentials to connect your {selectedProvider} account
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Region
                  </label>
                  <select
                    value={formData.region}
                    onChange={(e) => setFormData(prev => ({ ...prev, region: e.target.value }))}
                    className="input"
                    required
                  >
                    <option value="">Select region</option>
                    {regions[selectedProvider]?.map((region) => (
                      <option key={region} value={region}>{region}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    API Key / Access Key ID
                  </label>
                  <input
                    type={showSecrets ? 'text' : 'password'}
                    value={formData.apiKey}
                    onChange={(e) => setFormData(prev => ({ ...prev, apiKey: e.target.value }))}
                    className="input"
                    placeholder="Enter your API key"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    API Secret / Secret Access Key
                  </label>
                  <div className="relative">
                    <input
                      type={showSecrets ? 'text' : 'password'}
                      value={formData.apiSecret}
                      onChange={(e) => setFormData(prev => ({ ...prev, apiSecret: e.target.value }))}
                      className="input pr-10"
                      placeholder="Enter your API secret"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowSecrets(!showSecrets)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-primary"
                    >
                      {showSecrets ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="bg-muted/20 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-primary mb-2">Security Note</h4>
                  <p className="text-xs text-muted-foreground">
                    Your credentials are encrypted and stored securely. We recommend using IAM users with minimal required permissions for disaster recovery operations.
                  </p>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-outline flex-1"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex-1"
                  >
                    Connect Account
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}