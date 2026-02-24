import { motion } from 'framer-motion'
import { ArrowRight, Shield, Zap, Eye, CheckCircle, AlertTriangle, Activity } from 'lucide-react'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">API-Mirror</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/dashboard"
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
              >
                Dashboard
              </Link>
              <Link
                to="/dashboard"
                className="bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-8"
            >
              <Shield className="w-4 h-4" />
              <span>Shadow & Zombie API Detection Platform</span>
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              See the APIs you{' '}
              <span className="text-primary-600">actually have</span>
              <br />
              not the ones you think you have
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
              API-Mirror passively observes real traffic and continuously reconciles it against your declared API contract. 
              Trust traffic, not documentation.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/dashboard"
                className="bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-all transform hover:scale-105 flex items-center space-x-2 shadow-lg shadow-primary-600/25"
              >
                <span>Start Detecting</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-all border-2 border-gray-200 shadow-sm">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Powerful Detection Capabilities
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive API security and compliance monitoring
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: 'Shadow API Detection',
                description: 'Find undocumented endpoints that are active but not in your OpenAPI spec. Critical for security posture.',
                color: 'text-danger-600',
                bgColor: 'bg-danger-50',
              },
              {
                icon: AlertTriangle,
                title: 'Zombie API Killer',
                description: 'Identify endpoints unused for 90+ days but still reachable. Reduce attack surface automatically.',
                color: 'text-warning-600',
                bgColor: 'bg-warning-50',
              },
              {
                icon: Activity,
                title: 'API Drift Detection',
                description: 'Detect behavioral changes even when endpoints exist. New fields, missing fields, status code changes.',
                color: 'text-primary-600',
                bgColor: 'bg-primary-50',
              },
              {
                icon: Shield,
                title: 'Shadow Auth Detection',
                description: 'Find endpoints missing auth enforcement or using weak authentication methods.',
                color: 'text-primary-600',
                bgColor: 'bg-primary-50',
              },
              {
                icon: Zap,
                title: 'Risk Prioritization',
                description: 'AI-powered risk scoring combines exposure, auth strength, and payload sensitivity.',
                color: 'text-warning-600',
                bgColor: 'bg-warning-50',
              },
              {
                icon: CheckCircle,
                title: 'Compliance & Audit',
                description: 'Auto-generate reports mapped to SOC 2, ISO 27001, NIST 800-53, and OWASP API Top 10.',
                color: 'text-success-600',
                bgColor: 'bg-success-50',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all"
              >
                <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-6">The Silent Threat</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Modern systems evolve fast. Feature flags, canary releases, temporary test endpoints, 
              legacy mobile clients, hotfix routes, and debug endpoints left behind create shadow and zombie APIs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gray-800 p-8 rounded-xl border border-gray-700"
            >
              <h3 className="text-2xl font-semibold mb-4 text-danger-400">Shadow APIs</h3>
              <p className="text-gray-300 mb-4">
                Undocumented but active endpoints that exist in production but not in your API specification.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start">
                  <span className="text-danger-400 mr-2">•</span>
                  <span>Security risk: Unknown attack surface</span>
                </li>
                <li className="flex items-start">
                  <span className="text-danger-400 mr-2">•</span>
                  <span>Compliance failure: SOC2, ISO 27001, NIST</span>
                </li>
                <li className="flex items-start">
                  <span className="text-danger-400 mr-2">•</span>
                  <span>Maintenance burden: Unmanaged code</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gray-800 p-8 rounded-xl border border-gray-700"
            >
              <h3 className="text-2xl font-semibold mb-4 text-warning-400">Zombie APIs</h3>
              <p className="text-gray-300 mb-4">
                Endpoints that are documented or undocumented, unused but still reachable and accepting connections.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start">
                  <span className="text-warning-400 mr-2">•</span>
                  <span>Attack surface: Unused but vulnerable</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warning-400 mr-2">•</span>
                  <span>Resource waste: Maintaining dead code</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warning-400 mr-2">•</span>
                  <span>Compliance drift: Audit trail gaps</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Secure Your API Surface?</h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Start detecting shadow and zombie APIs today. Trust traffic, not documentation.
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg"
            >
              <span>Explore Dashboard</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-semibold">API-Mirror</span>
            </div>
            <p className="text-sm">
              © 2024 API-Mirror. Shadow & Zombie API Detection Platform.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
