'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, Menu, X, Zap, Globe, Lock, BarChart, Code, Book, FileText, Users, Briefcase, PenTool, Shield, FileCheck, Scale, Eye, Mail, Phone, MapPin as MapPinIcon, Send } from 'lucide-react';

import { signUp, signIn, submitContactForm } from './lib/firebase';

export default function VercelLandingClone() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(true); // Start with auth modal open
  const [authMode, setAuthMode] = useState('login');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);  
  const [error, setError] = useState('');         

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setUser(null);
    setShowAuthModal(true); // Show auth modal again after logout
    setCurrentPage('home'); // Reset to home page
    alert('Logged out successfully!');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'features':
        return <FeaturesPage navigateTo={navigateTo} />;
      case 'pricing':
        return <PricingPage navigateTo={navigateTo} />;
      case 'enterprise':
        return <EnterprisePage navigateTo={navigateTo} />;
      case 'documentation':
        return <DocumentationPage navigateTo={navigateTo} />;
      case 'guides':
        return <GuidesPage navigateTo={navigateTo} />;
      case 'api':
        return <APIReferencePage navigateTo={navigateTo} />;
      case 'about':
        return <AboutPage navigateTo={navigateTo} />;
      case 'blog':
        return <BlogPage navigateTo={navigateTo} />;
      case 'careers':
        return <CareersPage navigateTo={navigateTo} />;
      case 'privacy':
        return <PrivacyPage navigateTo={navigateTo} />;
      case 'terms':
        return <TermsPage navigateTo={navigateTo} />;
      case 'security':
        return <SecurityPage navigateTo={navigateTo} />;
      case 'contact':
        return <ContactPage navigateTo={navigateTo} />;
      default:
        return <HomePage navigateTo={navigateTo} />;
    }
  };

  // If user is not logged in, show only auth screen
if (!user) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white font-sans flex items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-transparent to-transparent"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/20 rounded-full blur-3xl opacity-20"></div>
      
      <div className="relative z-10 w-full max-w-md px-4">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-2">▲ chay</h1>
          <p className="text-gray-400 text-lg">Welcome to the platform</p>
        </div>

        {/* Auth Form Card - NOT using AuthModal component here */}
        <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-3xl p-8 w-full">
          <h2 className="text-3xl font-bold mb-2">
            {authMode === 'login' ? 'Welcome back' : 'Create account'}
          </h2>
          <p className="text-gray-400 mb-6">
            {authMode === 'login' ? 'Sign in to your account' : 'Sign up to get started'}
          </p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={async (e) => {
            e.preventDefault();
            setError('');
            
            const email = e.target.email.value;
            const password = e.target.password.value;
            const name = e.target.name?.value || '';
            const confirmPassword = e.target.confirmPassword?.value || '';

            if (password.length < 6) {
              setError('Password must be at least 6 characters');
              return;
            }

            if (authMode === 'signup' && password !== confirmPassword) {
              setError('Passwords do not match');
              return;
            }

            setLoading(true);

            let result;
            if (authMode === 'signup') {
              result = await signUp(email, password, name);
            } else {
              result = await signIn(email, password);
            }

            if (result.success) {
              setUser({ 
                email: result.user.email, 
                name: name || result.user.email.split('@')[0],
                uid: result.user.uid 
              });
              setShowAuthModal(false);
            } else {
              setError(result.error);
            }

            setLoading(false);
          }} className="space-y-4">
            {authMode === 'signup' && (
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white"
                  placeholder="John Doe"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                name="password"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white"
                placeholder="••••••••"
                required
              />
            </div>

            {authMode === 'signup' && (
              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white"
                  placeholder="••••••••"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : authMode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
        
        {/* Toggle between Login and Signup - NOW VISIBLE */}
        <div className="mt-6 text-center">
          {authMode === 'login' ? (
            <p className="text-gray-400">
              Don't have an account?{' '}
              <button
                onClick={() => {
                  setAuthMode('signup');
                  setError('');
                }}
                className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
              >
                Sign up
              </button>
            </p>
          ) : (
            <p className="text-gray-400">
              Already have an account?{' '}
              <button
                onClick={() => {
                  setAuthMode('login');
                  setError('');
                }}
                className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
              >
                Sign in
              </button>
            </p>
          )}
        </div>

        {/* Footer info */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p>Secure authentication powered by Firebase</p>
        </div>
      </div>
    </div>
  );
}

  // If user is logged in, show the full app
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Auth Modal - only shown when user clicks login/signup while already logged in */}
      {showAuthModal && (
        <AuthModal 
          mode={authMode} 
          onClose={closeAuthModal} 
          onSuccess={(userData) => {
            setUser(userData);
            closeAuthModal();
          }}
        />
      )}

      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={() => navigateTo('home')} className="text-2xl font-bold hover:opacity-80 transition-opacity">
              ▲ chay
            </button>
            <div className="hidden md:flex gap-6 text-sm text-gray-400">
              <button onClick={() => navigateTo('features')} className="hover:text-white transition-colors">Features</button>
              <button onClick={() => navigateTo('pricing')} className="hover:text-white transition-colors">Pricing</button>
              <button onClick={() => navigateTo('enterprise')} className="hover:text-white transition-colors">Enterprise</button>
              <button onClick={() => navigateTo('documentation')} className="hover:text-white transition-colors">Docs</button>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <span className="text-sm text-gray-400">Hello, {user.email}</span>
            <button 
              onClick={handleLogout}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Logout
            </button>
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-black border-t border-white/10 px-6 py-4">
            <div className="flex flex-col gap-4 text-sm">
              <button onClick={() => navigateTo('features')} className="text-gray-400 hover:text-white text-left">Features</button>
              <button onClick={() => navigateTo('pricing')} className="text-gray-400 hover:text-white text-left">Pricing</button>
              <button onClick={() => navigateTo('enterprise')} className="text-gray-400 hover:text-white text-left">Enterprise</button>
              <button onClick={() => navigateTo('documentation')} className="text-gray-400 hover:text-white text-left">Docs</button>
              <button 
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg font-medium mt-2"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </nav>

      <main>
        {renderPage()}
      </main>

      <footer className="border-t border-white/10 py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <button onClick={() => navigateTo('features')} className="hover:text-white transition-colors text-left">Features</button>
                <button onClick={() => navigateTo('pricing')} className="hover:text-white transition-colors text-left">Pricing</button>
                <button onClick={() => navigateTo('enterprise')} className="hover:text-white transition-colors text-left">Enterprise</button>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <button onClick={() => navigateTo('documentation')} className="hover:text-white transition-colors text-left">Documentation</button>
                <button onClick={() => navigateTo('guides')} className="hover:text-white transition-colors text-left">Guides</button>
                <button onClick={() => navigateTo('api')} className="hover:text-white transition-colors text-left">API Reference</button>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <button onClick={() => navigateTo('about')} className="hover:text-white transition-colors text-left">About</button>
                <button onClick={() => navigateTo('blog')} className="hover:text-white transition-colors text-left">Blog</button>
                <button onClick={() => navigateTo('careers')} className="hover:text-white transition-colors text-left">Careers</button>
                <button onClick={() => navigateTo('contact')} className="hover:text-white transition-colors text-left">Contact</button>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <button onClick={() => navigateTo('privacy')} className="hover:text-white transition-colors text-left">Privacy</button>
                <button onClick={() => navigateTo('terms')} className="hover:text-white transition-colors text-left">Terms</button>
                <button onClick={() => navigateTo('security')} className="hover:text-white transition-colors text-left">Security</button>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-gray-400">
            <div>© 2024 Chay. All rights reserved.</div>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HomePage({ navigateTo }) {
  return (
    <>
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-transparent to-transparent"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/30 rounded-full blur-3xl opacity-20"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8 text-sm backdrop-blur-sm">
            <span className="text-blue-400">New</span>
            <span className="text-gray-400">Introducing Edge Functions</span>
            <ArrowRight size={16} className="text-gray-400" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Develop. Preview.
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Ship.
            </span>
          </h1>

          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            chay is the platform for frontend developers, providing the speed and reliability innovators need to create at the moment of inspiration.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => {
                // Scroll to sign up or navigate to pricing
                navigateTo('pricing');
              }}
              className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-all hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Start Deploying
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => {
                // Open GitHub in new tab
                window.open('https://github.com/yourusername/chay-templates', '_blank');
              }}
              className="border border-white/20 px-8 py-4 rounded-lg font-semibold hover:bg-white/5 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Github size={20} />
              Clone Template
            </button>
          </div>

          <div className="mt-16 relative">
            <div className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="bg-black/50 rounded-lg p-6 text-left font-mono text-sm">
                <div className="text-gray-500">$ chay deploy</div>
                <div className="text-green-400 mt-2">✓ Production deployment ready</div>
                <div className="text-blue-400 mt-1">https://your-site.chay.app</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Built for performance</h2>
            <p className="text-xl text-gray-400">Everything you need to build modern web applications</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={<Zap className="text-yellow-400" />}
              title="Lightning Fast"
              description="Instant page loads with our global edge network"
            />
            <FeatureCard 
              icon={<Globe className="text-blue-400" />}
              title="Global CDN"
              description="Deploy to 100+ locations worldwide automatically"
            />
            <FeatureCard 
              icon={<Lock className="text-green-400" />}
              title="Secure by Default"
              description="Enterprise-grade security and DDoS protection"
            />
            <FeatureCard 
              icon={<BarChart className="text-purple-400" />}
              title="Analytics"
              description="Real-time insights into your application"
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-gray-500 mb-12">Trusted by the best frontend teams</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-50">
            {['Next.js', 'React', 'Vue', 'Svelte'].map(name => (
              <div key={name} className="text-2xl font-bold text-center">{name}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-3xl p-12 border border-white/10 backdrop-blur-sm">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Start building today</h2>
          <p className="text-xl text-gray-400 mb-8">Join thousands of developers shipping faster with chay</p>
          <button 
            onClick={() => navigateTo('pricing')}
            className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-all hover:scale-105 inline-flex items-center gap-2"
          >
            Get Started for Free
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </>
  );
}

function FeaturesPage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Features</h1>
        <p className="text-xl text-gray-400 mb-16">Everything you need to build and deploy modern web applications</p>
        
        <div className="grid md:grid-cols-2 gap-8">
          <FeatureDetailCard
            icon={<Zap className="text-yellow-400" size={32} />}
            title="Edge Network"
            description="Deploy to 100+ edge locations worldwide for instant global performance and low latency."
          />
          <FeatureDetailCard
            icon={<Lock className="text-green-400" size={32} />}
            title="Built-in Security"
            description="Automatic SSL certificates, DDoS protection, and enterprise-grade security by default."
          />
          <FeatureDetailCard
            icon={<Code className="text-blue-400" size={32} />}
            title="Git Integration"
            description="Connect your GitHub, GitLab, or Bitbucket repository for automatic deployments."
          />
          <FeatureDetailCard
            icon={<BarChart className="text-purple-400" size={32} />}
            title="Real-time Analytics"
            description="Monitor your application performance with detailed metrics and insights."
          />
          <FeatureDetailCard
            icon={<Globe className="text-cyan-400" size={32} />}
            title="Custom Domains"
            description="Add your custom domain with automatic SSL and DNS configuration."
          />
          <FeatureDetailCard
            icon={<Zap className="text-orange-400" size={32} />}
            title="Serverless Functions"
            description="Deploy API endpoints without managing servers or infrastructure."
          />
        </div>
        
        <div className="mt-16 text-center">
          <button onClick={() => navigateTo('pricing')} className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-all">
            View Pricing
          </button>
        </div>
      </div>
    </section>
  );
}

function PricingPage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">Simple, transparent pricing</h1>
        <p className="text-xl text-gray-400 mb-16 text-center">Choose the plan that fits your needs</p>
        
        <div className="grid md:grid-cols-3 gap-8">
          <PricingCard
            name="Hobby"
            price="$0"
            period="forever"
            features={[
              'Unlimited deployments',
              '100GB bandwidth',
              'Automatic HTTPS',
              'Git integration',
              'Analytics',
              'Community support'
            ]}
            cta="Start for Free"
            popular={false}
            onClick={() => alert('Sign up flow would start here! In production, this would redirect to /signup?plan=hobby')}
          />
          <PricingCard
            name="Pro"
            price="$20"
            period="per month"
            features={[
              'Everything in Hobby',
              '1TB bandwidth',
              'Priority support',
              'Advanced analytics',
              'Team collaboration',
              'Custom domains'
            ]}
            cta="Start Trial"
            popular={true}
            onClick={() => alert('14-day free trial would start here! In production, this would redirect to /signup?plan=pro')}
          />
          <PricingCard
            name="Enterprise"
            price="Custom"
            period="contact us"
            features={[
              'Everything in Pro',
              'Unlimited bandwidth',
              'Dedicated support',
              'SLA guarantee',
              'Advanced security',
              'Custom contracts'
            ]}
            cta="Contact Sales"
            popular={false}
            onClick={() => navigateTo('enterprise')}
          />
        </div>
      </div>
    </section>
  );
}

function EnterprisePage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Enterprise Solutions</h1>
        <p className="text-xl text-gray-400 mb-16">Built for teams that need more power, security, and support</p>
        
        <div className="bg-white/5 border border-white/10 rounded-3xl p-12 mb-12">
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <EnterpriseFeature
              icon={<Shield />}
              title="Advanced Security"
              description="SOC 2 compliance, SSO, audit logs, and enterprise-grade security"
            />
            <EnterpriseFeature
              icon={<Users />}
              title="Dedicated Support"
              description="24/7 priority support with dedicated account manager"
            />
            <EnterpriseFeature
              icon={<Zap />}
              title="Custom Infrastructure"
              description="Dedicated infrastructure and custom deployment regions"
            />
            <EnterpriseFeature
              icon={<FileCheck />}
              title="SLA Guarantee"
              description="99.99% uptime SLA with financial guarantees"
            />
          </div>
        </div>
        
        <button 
          onClick={() => {
            alert('This would open a contact form or redirect to sales@chay.com. In production, integrate with your contact system.');
          }}
          className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-all text-lg"
        >
          Contact Sales Team
        </button>
      </div>
    </section>
  );
}

function DocumentationPage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Documentation</h1>
        <p className="text-xl text-gray-400 mb-16">Learn how to build and deploy with Chay</p>
        
        <div className="space-y-6">
          <DocSection
            icon={<Book />}
            title="Getting Started"
            description="Quick start guide to deploy your first project in minutes"
          />
          <DocSection
            icon={<Code />}
            title="Framework Guides"
            description="Detailed guides for Next.js, React, Vue, and more"
          />
          <DocSection
            icon={<Zap />}
            title="Serverless Functions"
            description="Build and deploy serverless API endpoints"
          />
          <DocSection
            icon={<Globe />}
            title="Custom Domains"
            description="Configure custom domains and DNS settings"
          />
          <DocSection
            icon={<BarChart />}
            title="Analytics"
            description="Monitor your application performance and usage"
          />
        </div>
      </div>
    </section>
  );
}

function GuidesPage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Guides</h1>
        <p className="text-xl text-gray-400 mb-16">Step-by-step tutorials and best practices</p>
        
        <div className="grid md:grid-cols-2 gap-6">
          <GuideCard
            title="Deploy a Next.js App"
            description="Learn how to deploy a Next.js application in under 5 minutes"
            readTime="5 min read"
          />
          <GuideCard
            title="Set Up Custom Domain"
            description="Configure your custom domain with automatic SSL"
            readTime="3 min read"
          />
          <GuideCard
            title="Environment Variables"
            description="Manage environment variables across different environments"
            readTime="4 min read"
          />
          <GuideCard
            title="Team Collaboration"
            description="Invite team members and manage permissions"
            readTime="6 min read"
          />
        </div>
      </div>
    </section>
  );
}

function APIReferencePage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">API Reference</h1>
        <p className="text-xl text-gray-400 mb-16">Complete API documentation for developers</p>
        
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8">
          <h3 className="text-2xl font-bold mb-4">REST API Endpoints</h3>
          <div className="space-y-4 font-mono text-sm">
            <APIEndpoint method="GET" path="/v1/deployments" description="List all deployments" />
            <APIEndpoint method="POST" path="/v1/deployments" description="Create new deployment" />
            <APIEndpoint method="GET" path="/v1/projects" description="List all projects" />
            <APIEndpoint method="DELETE" path="/v1/deployments/:id" description="Delete deployment" />
          </div>
        </div>
        
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4">Authentication</h3>
          <p className="text-gray-400 mb-4">All API requests require authentication using an API token:</p>
          <div className="bg-black/50 rounded-lg p-4 font-mono text-sm">
            <span className="text-gray-500">Authorization:</span> <span className="text-green-400">Bearer YOUR_API_TOKEN</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutPage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">About chay</h1>
        <p className="text-xl text-gray-400 mb-16 leading-relaxed">
          We're on a mission to make the web faster and more accessible for everyone. Founded in 2015, chay has grown to serve millions of developers worldwide, powering some of the most innovative websites on the internet.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <StatCard number="500K+" label="Developers" />
          <StatCard number="100+" label="Countries" />
          <StatCard number="10B+" label="Requests/month" />
        </div>
        
        <div className="text-left bg-white/5 border border-white/10 rounded-3xl p-12">
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-gray-400 text-lg mb-6">
            We believe the web should be fast, secure, and accessible to everyone. That's why we've built a platform that makes it easy for developers to create amazing experiences without worrying about infrastructure.
          </p>
          <p className="text-gray-400 text-lg">
            Our team is dedicated to pushing the boundaries of what's possible on the web, creating tools that empower developers to build the next generation of applications.
          </p>
        </div>
      </div>
    </section>
  );
}

function BlogPage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Blog</h1>
        <p className="text-xl text-gray-400 mb-16">Latest updates, news, and tutorials</p>
        
        <div className="grid md:grid-cols-3 gap-8">
          <BlogCard
            title="Introducing Edge Functions 2.0"
            excerpt="A new era of serverless computing with improved performance and developer experience"
            date="Nov 2024"
            category="Product"
          />
          <BlogCard
            title="Building Faster Websites"
            excerpt="Best practices and tips for optimizing your web application performance"
            date="Oct 2024"
            category="Tutorial"
          />
          <BlogCard
            title="Next.js 14 Release"
            excerpt="Explore the latest features and improvements in Next.js 14"
            date="Oct 2024"
            category="Framework"
          />
        </div>
      </div>
    </section>
  );
}

function CareersPage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Join Our Team</h1>
        <p className="text-xl text-gray-400 mb-16">Help us build the future of web development</p>
        
        <div className="space-y-6 mb-16">
          <JobCard
            title="Senior Frontend Engineer"
            location="Remote"
            type="Full-time"
          />
          <JobCard
            title="Product Designer"
            location="San Francisco, CA"
            type="Full-time"
          />
          <JobCard
            title="Developer Advocate"
            location="Remote"
            type="Full-time"
          />
          <JobCard
            title="Technical Writer"
            location="Remote"
            type="Contract"
          />
        </div>
        
        <div className="bg-white/5 border border-white/10 rounded-3xl p-12">
          <h2 className="text-3xl font-bold mb-4">Why chay?</h2>
          <p className="text-gray-400 text-lg mb-8">
            Join a team of passionate builders working on tools used by millions. We offer competitive compensation, flexible remote work, and the opportunity to shape the future of web development.
          </p>
          <button 
            onClick={() => {
              alert('This would open the careers application portal or redirect to jobs@chay.com');
            }}
            className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-all"
          >
            View All Positions
          </button>
        </div>
      </div>
    </section>
  );
}

function PrivacyPage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-gray-400 mb-8">Last updated: November 2024</p>
        
        <div className="space-y-8 text-gray-300">
          <LegalSection
            title="Information We Collect"
            content="We collect information you provide directly to us, including when you create an account, deploy applications, or contact our support team. This includes your name, email address, and usage data."
          />
          <LegalSection
            title="How We Use Your Information"
            content="We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to monitor and analyze trends and usage patterns."
          />
          <LegalSection
            title="Data Security"
            content="We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction."
          />
          <LegalSection
            title="Your Rights"
            content="You have the right to access, update, or delete your personal information at any time. You can also request a copy of your data or restrict its processing."
          />
        </div>
      </div>
    </section>
  );
}

function TermsPage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Terms of Service</h1>
        <p className="text-gray-400 mb-8">Last updated: November 2024</p>
        
        <div className="space-y-8 text-gray-300">
          <LegalSection
            title="Acceptance of Terms"
            content="By accessing and using Vercel's services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services."
          />
          <LegalSection
            title="Use of Services"
            content="You may use our services only as permitted by law and these terms. You must not misuse our services, interfere with our services, or attempt to access them using unauthorized methods."
          />
          <LegalSection
            title="Account Responsibilities"
            content="You are responsible for maintaining the security of your account and for all activities that occur under your account. You must notify us immediately of any unauthorized use."
          />
          <LegalSection
            title="Payment Terms"
            content="Paid services are billed in advance on a monthly or annual basis. Fees are non-refundable except as required by law or as explicitly stated in these terms."
          />
          <LegalSection
            title="Termination"
            content="We may suspend or terminate your access to our services at any time for any reason, including violation of these terms. You may cancel your account at any time."
          />
        </div>
      </div>
    </section>
  );
}

function SecurityPage({ navigateTo }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Security</h1>
        <p className="text-xl text-gray-400 mb-16">Your security is our top priority</p>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <SecurityFeature
            icon={<Shield className="text-blue-400" size={32} />}
            title="DDoS Protection"
            description="Automatic protection against distributed denial-of-service attacks across our global network."
          />
          <SecurityFeature
            icon={<Lock className="text-green-400" size={32} />}
            title="SSL Certificates"
            description="Automatic SSL/TLS certificates for all deployments with HTTPS enabled by default."
          />
          <SecurityFeature
            icon={<FileCheck className="text-purple-400" size={32} />}
            title="SOC 2 Compliant"
            description="Independently audited and certified to meet rigorous security standards."
          />
          <SecurityFeature
            icon={<Eye className="text-yellow-400" size={32} />}
            title="Security Monitoring"
            description="24/7 monitoring and threat detection to keep your applications safe."
          />
        </div>
        
        <div className="bg-white/5 border border-white/10 rounded-3xl p-12">
          <h2 className="text-3xl font-bold mb-6">Report a Vulnerability</h2>
          <p className="text-gray-400 text-lg mb-6">
            If you discover a security vulnerability, please report it to our security team immediately. We take all security reports seriously and will respond promptly.
          </p>
          <button 
            onClick={() => {
              alert('This would open a security report form or email security@chay.com');
            }}
            className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-all"
          >
            Contact Security Team
          </button>
        </div>
      </div>
    </section>
  );
}

// Utility Components
function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:scale-105 cursor-pointer">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  );
}

function FeatureDetailCard({ icon, title, description }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
      <div className="mb-4">{icon}</div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

function PricingCard({ name, price, period, features, cta, popular, onClick }) {
  return (
    <div className={`bg-white/5 border ${popular ? 'border-blue-500 scale-105' : 'border-white/10'} rounded-2xl p-8 relative hover:bg-white/10 transition-all`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
          Most Popular
        </div>
      )}
      <h3 className="text-2xl font-bold mb-2">{name}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-gray-400 ml-2">{period}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 text-gray-300">
            <span className="text-green-400 mt-1">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button 
        onClick={onClick}
        className={`w-full py-3 rounded-lg font-semibold transition-all ${
          popular 
            ? 'bg-blue-500 hover:bg-blue-600 text-white' 
            : 'bg-white/10 hover:bg-white/20 text-white'
        }`}
      >
        {cta}
      </button>
    </div>
  );
}

function EnterpriseFeature({ icon, title, description }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 text-blue-400">{icon}</div>
      <div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-400">{description}</p>
      </div>
    </div>
  );
}

function DocSection({ icon, title, description }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all cursor-pointer">
      <div className="flex items-start gap-4">
        <div className="text-blue-400">{icon}</div>
        <div>
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-gray-400">{description}</p>
        </div>
      </div>
    </div>
  );
}

function GuideCard({ title, description, readTime }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all cursor-pointer">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      <span className="text-sm text-blue-400">{readTime}</span>
    </div>
  );
}

function APIEndpoint({ method, path, description }) {
  const methodColor = {
    GET: 'text-green-400',
    POST: 'text-blue-400',
    DELETE: 'text-red-400',
    PUT: 'text-yellow-400'
  };
  
  return (
    <div className="flex items-center gap-4 p-4 bg-black/30 rounded-lg">
      <span className={`font-bold ${methodColor[method]} w-16`}>{method}</span>
      <span className="text-gray-300">{path}</span>
      <span className="text-gray-500 ml-auto">{description}</span>
    </div>
  );
}

function StatCard({ number, label }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
      <div className="text-4xl font-bold mb-2 text-blue-400">{number}</div>
      <div className="text-gray-400">{label}</div>
    </div>
  );
}

function BlogCard({ title, excerpt, date, category }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all cursor-pointer">
      <div className="text-sm text-blue-400 mb-3">{category}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400 mb-4">{excerpt}</p>
      <div className="text-sm text-gray-500">{date}</div>
    </div>
  );
}

function JobCard({ title, location, type }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all cursor-pointer flex items-center justify-between">
      <div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <div className="flex gap-4 text-sm text-gray-400">
          <span>📍 {location}</span>
          <span>💼 {type}</span>
        </div>
      </div>
      <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
        Apply
      </button>
    </div>
  );
}

function LegalSection({ title, content }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <p className="text-gray-400 leading-relaxed">{content}</p>
    </div>
  );
}

function SecurityFeature({ icon, title, description }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

// Auth Modal Component
function AuthModal({ mode, onClose, onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');
    
      if (!validateEmail(email)) {
        setError('Please enter a valid email address');
        return;
      }
    
      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
    
      if (mode === 'signup' && password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }
    
      setLoading(true);
    
      let result;
      if (mode === 'signup') {
        result = await signUp(email, password, name);
      } else {
        result = await signIn(email, password);
      }
    
      if (result.success) {
        onSuccess({ 
          email: result.user.email, 
          name: name || result.user.email.split('@')[0],
          uid: result.user.uid 
        });
      } else {
        setError(result.error);
      }
    
      setLoading(false);
    };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-3xl p-8 max-w-md w-full relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="text-3xl font-bold mb-2">
          {mode === 'login' ? 'Welcome back' : 'Create account'}
        </h2>
        <p className="text-gray-400 mb-6">
          {mode === 'login' ? 'Sign in to your account' : 'Sign up to get started'}
        </p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white"
                placeholder="John Doe"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white"
              placeholder="••••••••"
              required
            />
          </div>

          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-medium mb-2">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white"
                placeholder="••••••••"
                required
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

      </div>
    </div>
  );
}

// Contact Page Component
function ContactPage({ navigateTo }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // ADD THIS FUNCTION:
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');

  const result = await submitContactForm(formData);

  if (result.success) {
    setSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSuccess(false), 5000);
  } else {
    setError('Failed to send message. Please try again.');
  }

  setLoading(false);
};

  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-400">Have a question? We'd love to hear from you.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-blue-400 mt-1">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a href="mailto:hello@chay.com" className="text-gray-400 hover:text-white transition-colors">
                      hello@chay.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-blue-400 mt-1">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <a href="tel:+1234567890" className="text-gray-400 hover:text-white transition-colors">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-blue-400 mt-1">
                    <MapPinIcon size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Office</h3>
                    <p className="text-gray-400">
                      123 Developer Street<br />
                      Tech City, TC 12345
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-3">Quick Response</h3>
              <p className="text-gray-400">
                We typically respond within 24 hours. For urgent matters, please call us directly.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

            {success && (
              <div className="bg-green-500/10 border border-green-500/50 text-green-400 px-4 py-3 rounded-lg mb-6">
                Message sent successfully! We'll get back to you soon.
              </div>
            )}

            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white"
                  placeholder="How can we help?"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-blue-500 focus:outline-none text-white resize-none"
                  placeholder="Tell us more about your inquiry..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? 'Sending...' : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>
            </form>

            <p className="text-sm text-gray-500 mt-4 text-center">
              Your information is secure and will never be shared.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}