import React, { useState } from 'react'
import { User, Bell, Shield, CreditCard, Key, Save } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Settings() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [settings, setSettings] = useState({
    profile: {
      name: user?.name || '',
      email: user?.email || '',
      company: '',
      timezone: 'UTC'
    },
    notifications: {
      emailAlerts: true,
      smsAlerts: false,
      webhookUrl: '',
      slackWebhook: ''
    },
    security: {
      twoFactorEnabled: false,
      apiKeyRotation: '90',
      sessionTimeout: '8'
    },
    billing: {
      plan: user?.subscriptionPlan || 'basic',
      billingEmail: user?.email || '',
      invoiceHistory: true
    }
  })

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'billing', name: 'Billing', icon: CreditCard }
  ]

  const handleSave = (section) => {
    // In a real app, this would make an API call
    console.log(`Saving ${section} settings:`, settings[section])
    // Show success message
  }

  const updateSetting = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }))
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-primary">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-accent text-primary'
                    : 'text-muted-foreground hover:text-primary hover:bg-muted'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-3" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="card">
              <h2 className="text-xl font-semibold text-primary mb-6">Profile Settings</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={settings.profile.name}
                      onChange={(e) => updateSetting('profile', 'name', e.target.value)}
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={settings.profile.email}
                      onChange={(e) => updateSetting('profile', 'email', e.target.value)}
                      className="input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      value={settings.profile.company}
                      onChange={(e) => updateSetting('profile', 'company', e.target.value)}
                      className="input"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Timezone
                    </label>
                    <select
                      value={settings.profile.timezone}
                      onChange={(e) => updateSetting('profile', 'timezone', e.target.value)}
                      className="input"
                    >
                      <option value="UTC">UTC</option>
                      <option value="EST">Eastern Time</option>
                      <option value="PST">Pacific Time</option>
                      <option value="CET">Central European Time</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={() => handleSave('profile')}
                  className="btn-primary"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Profile
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <h2 className="text-xl font-semibold text-primary mb-6">Notification Settings</h2>
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-primary">Email Alerts</h3>
                      <p className="text-sm text-muted-foreground">Receive email notifications for incidents</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.notifications.emailAlerts}
                      onChange={(e) => updateSetting('notifications', 'emailAlerts', e.target.checked)}
                      className="h-4 w-4"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-primary">SMS Alerts</h3>
                      <p className="text-sm text-muted-foreground">Receive SMS notifications for critical incidents</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.notifications.smsAlerts}
                      onChange={(e) => updateSetting('notifications', 'smsAlerts', e.target.checked)}
                      className="h-4 w-4"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Webhook URL
                  </label>
                  <input
                    type="url"
                    value={settings.notifications.webhookUrl}
                    onChange={(e) => updateSetting('notifications', 'webhookUrl', e.target.value)}
                    className="input"
                    placeholder="https://your-app.com/webhook"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Receive real-time notifications via webhook
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Slack Webhook
                  </label>
                  <input
                    type="url"
                    value={settings.notifications.slackWebhook}
                    onChange={(e) => updateSetting('notifications', 'slackWebhook', e.target.value)}
                    className="input"
                    placeholder="https://hooks.slack.com/services/..."
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Get incident notifications in your Slack channel
                  </p>
                </div>

                <button
                  onClick={() => handleSave('notifications')}
                  className="btn-primary"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Notifications
                </button>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card">
              <h2 className="text-xl font-semibold text-primary mb-6">Security Settings</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-primary">Two-Factor Authentication</h3>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.security.twoFactorEnabled}
                    onChange={(e) => updateSetting('security', 'twoFactorEnabled', e.target.checked)}
                    className="h-4 w-4"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    API Key Rotation (days)
                  </label>
                  <select
                    value={settings.security.apiKeyRotation}
                    onChange={(e) => updateSetting('security', 'apiKeyRotation', e.target.value)}
                    className="input"
                  >
                    <option value="30">30 days</option>
                    <option value="60">60 days</option>
                    <option value="90">90 days</option>
                    <option value="never">Never</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Session Timeout (hours)
                  </label>
                  <select
                    value={settings.security.sessionTimeout}
                    onChange={(e) => updateSetting('security', 'sessionTimeout', e.target.value)}
                    className="input"
                  >
                    <option value="1">1 hour</option>
                    <option value="4">4 hours</option>
                    <option value="8">8 hours</option>
                    <option value="24">24 hours</option>
                  </select>
                </div>

                <div className="bg-muted/20 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Key className="h-4 w-4 text-primary mr-2" />
                    <h4 className="font-medium text-primary">API Keys</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Manage API keys for programmatic access
                  </p>
                  <button className="btn-outline text-sm">
                    Manage API Keys
                  </button>
                </div>

                <button
                  onClick={() => handleSave('security')}
                  className="btn-primary"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Security Settings
                </button>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="card">
              <h2 className="text-xl font-semibold text-primary mb-6">Billing & Subscription</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-primary mb-2">Current Plan</h3>
                  <div className="p-4 bg-muted/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-primary capitalize">
                          {settings.billing.plan} Protection
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {settings.billing.plan === 'basic' ? '$50/month' : '$200/month'}
                        </p>
                      </div>
                      <button className="btn-outline text-sm">
                        Upgrade Plan
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Billing Email
                  </label>
                  <input
                    type="email"
                    value={settings.billing.billingEmail}
                    onChange={(e) => updateSetting('billing', 'billingEmail', e.target.value)}
                    className="input"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-primary">Invoice History</h3>
                    <p className="text-sm text-muted-foreground">Enable automatic invoice generation</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.billing.invoiceHistory}
                    onChange={(e) => updateSetting('billing', 'invoiceHistory', e.target.checked)}
                    className="h-4 w-4"
                  />
                </div>

                <div className="bg-muted/20 p-4 rounded-lg">
                  <h4 className="font-medium text-primary mb-2">Payment Method</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    •••• •••• •••• 4242 (Visa ending in 4242)
                  </p>
                  <button className="btn-outline text-sm">
                    Update Payment Method
                  </button>
                </div>

                <button
                  onClick={() => handleSave('billing')}
                  className="btn-primary"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Billing Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}