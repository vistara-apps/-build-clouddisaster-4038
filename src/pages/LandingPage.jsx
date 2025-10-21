import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, Zap, DollarSign, Globe, CheckCircle, ArrowRight } from 'lucide-react'

export default function LandingPage() {
  const features = [
    {
      icon: Zap,
      title: 'Automated Cross-Cloud Failover',
      description: 'Instantly switch to backup cloud providers during outages with zero manual intervention.'
    },
    {
      icon: Globe,
      title: 'Real-time Data Synchronization',
      description: 'Keep your data consistent across multiple cloud providers with bidirectional sync.'
    },
    {
      icon: Shield,
      title: 'Simplified Setup & Management',
      description: 'Get enterprise-grade disaster recovery running in minutes, not weeks.'
    },
    {
      icon: DollarSign,
      title: 'Cost Optimization',
      description: 'Smart recommendations to minimize redundancy costs while maximizing protection.'
    }
  ]

  const pricingPlans = [
    {
      name: 'Basic Protection',
      price: '$50',
      period: '/month',
      features: [
        'Single region failover',
        'Basic monitoring',
        'Email notifications',
        'Up to 5 protected resources',
        'Standard support'
      ]
    },
    {
      name: 'Multi-Region Redundancy',
      price: '$200',
      period: '/month',
      features: [
        'Multi-region failover',
        'Advanced monitoring',
        'SMS + Email notifications',
        'Unlimited protected resources',
        'Priority support',
        'Custom SLA options'
      ],
      popular: true
    }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-primary">CloudDisasterShield</span>
            </div>
            <Link
              to="/login"
              className="btn-primary"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
            Auto failover that saves your SaaS when AWS takes a nap
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Robust, yet simple disaster recovery and failover solution ensuring continuous service availability across multiple cloud providers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="btn-primary text-lg px-8 py-3">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <button className="btn-outline text-lg px-8 py-3">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Enterprise-grade reliability for bootstrapped startups
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Simple, transparent pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`card relative ${
                  plan.popular
                    ? 'ring-2 ring-primary'
                    : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-accent px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-primary">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground ml-1">
                      {plan.period}
                    </span>
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-success mr-3 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/login"
                  className={`w-full ${
                    plan.popular ? 'btn-primary' : 'btn-outline'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Ready to protect your SaaS?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of companies ensuring 99.99% uptime with CloudDisasterShield
          </p>
          <Link to="/login" className="btn-primary text-lg px-8 py-3">
            Start Your Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 CloudDisasterShield. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}