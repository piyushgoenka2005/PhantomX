"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowRight, 
  Shield, 
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Building2,
  CheckCircle,
  Star,
  Users,
  Globe,
  Zap,
  Github,
  Chrome,
  Smartphone,
  GraduationCap,
  Target,
  Clock,
  Award,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function GetStartedPage() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const router = useRouter();
  const { signUp, loading } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [accountType, setAccountType] = useState<'individual' | 'team' | 'enterprise'>('individual');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    company: '',
    teamSize: '',
    phoneNumber: '',
    agreeToTerms: false,
    newsletter: true
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user starts typing
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const metadata = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        company: formData.company,
        team_size: formData.teamSize,
        phone_number: formData.phoneNumber,
        account_type: accountType,
        newsletter_subscribed: formData.newsletter
      };

      const { data, error } = await signUp(formData.email, formData.password, metadata);
      
      if (error) {
        setError(error.message);
        return;
      }

      if (data.user) {
        // Move to success step
        setCurrentStep(3);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const accountTypes = [
    {
      id: 'individual',
      name: 'Individual',
      icon: User,
      title: 'Personal Learning',
      description: 'Perfect for cybersecurity enthusiasts and individual learners',
      features: ['Personal dashboard', 'Basic labs access', 'Community support', 'Mobile app'],
      price: 'Free',
      popular: false
    },
    {
      id: 'team',
      name: 'Team',
      icon: Users,
      title: 'Team Collaboration',
      description: 'Ideal for small to medium teams and departments',
      features: ['Team management', 'Advanced labs', 'Priority support', 'Analytics dashboard'],
      price: 'From $29/month',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      icon: Building2,
      title: 'Enterprise Solution',
      description: 'Comprehensive security training for large organizations',
      features: ['Custom solutions', 'Dedicated support', 'SSO integration', 'Compliance reporting'],
      price: 'Custom pricing',
      popular: false
    }
  ];

  const socialSignups = [
    { name: 'Google', icon: Chrome, color: 'bg-red-500 hover:bg-red-600' },
    { name: 'GitHub', icon: Github, color: 'bg-gray-700 hover:bg-gray-800' },
    { name: 'Microsoft', icon: Globe, color: 'bg-blue-500 hover:bg-blue-600' }
  ];

  const benefits = [
    {
      icon: Target,
      title: "500+ Labs",
      description: "Access comprehensive hands-on training labs"
    },
    {
      icon: Award,
      title: "Industry Certifications",
      description: "Earn recognized cybersecurity certifications"
    },
    {
      icon: Clock,
      title: "24/7 Access",
      description: "Learn at your own pace, anytime, anywhere"
    },
    {
      icon: Smartphone,
      title: "Mobile Learning",
      description: "Train on-the-go with our mobile application"
    }
  ];

  const steps = [
    { number: 1, title: 'Choose Plan', description: 'Select your account type' },
    { number: 2, title: 'Create Account', description: 'Fill in your details' },
    { number: 3, title: 'Start Learning', description: 'Begin your journey' }
  ];

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">PhantomX</span>
            </Link>
            <div className="text-sm text-gray-400">
              Already have an account? 
              <Link href="/login" className="ml-1 text-green-400 hover:text-green-300">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-center justify-center mb-8">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.number 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : 'border-gray-600 text-gray-400'
                }`}>
                  {currentStep > step.number ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <span className="font-bold">{step.number}</span>
                  )}
                </div>
                <div className="ml-3 text-left">
                  <div className={`text-sm font-medium ${currentStep >= step.number ? 'text-white' : 'text-gray-400'}`}>
                    {step.title}
                  </div>
                  <div className="text-xs text-gray-500">{step.description}</div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`mx-8 h-px w-20 ${currentStep > step.number ? 'bg-green-500' : 'bg-gray-600'}`} />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step 1: Choose Plan */}
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-8">
                  <h1 className="text-4xl font-bold mb-4">Choose your plan</h1>
                  <p className="text-xl text-gray-300">
                    Select the account type that best fits your cybersecurity training needs
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {accountTypes.map((type) => (
                    <div
                      key={type.id}
                      onClick={() => setAccountType(type.id as any)}
                      className={`relative cursor-pointer border-2 rounded-2xl p-6 transition-all duration-300 ${
                        accountType === type.id
                          ? 'border-green-500 bg-green-500/10'
                          : 'border-gray-700 hover:border-gray-600'
                      }`}
                    >
                      {type.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                            Most Popular
                          </span>
                        </div>
                      )}

                      <div className="flex items-center mb-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                          accountType === type.id ? 'bg-green-500' : 'bg-gray-700'
                        }`}>
                          <type.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold">{type.title}</h3>
                          <p className="text-green-400 text-sm font-medium">{type.price}</p>
                        </div>
                      </div>

                      <p className="text-gray-300 text-sm mb-4">{type.description}</p>

                      <ul className="space-y-2">
                        {type.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                            <span className="text-gray-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <button
                  onClick={nextStep}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center"
                >
                  Continue with {accountTypes.find(t => t.id === accountType)?.title}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </motion.div>
            )}

            {/* Step 2: Create Account */}
            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-8">
                  <h1 className="text-4xl font-bold mb-4">Create your account</h1>
                  <p className="text-xl text-gray-300">
                    Set up your {accountTypes.find(t => t.id === accountType)?.title.toLowerCase()} account to get started
                  </p>
                </div>

                {/* Social Signup Options */}
                <div className="mb-8">
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {socialSignups.map((social) => (
                      <button
                        key={social.name}
                        className={`${social.color} text-white p-3 rounded-lg transition-all duration-200 flex items-center justify-center hover:scale-105`}
                      >
                        <social.icon className="w-5 h-5 mr-2" />
                        {social.name}
                      </button>
                    ))}
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-700"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-gray-900 text-gray-400">Or continue with email</span>
                    </div>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                    <p className="text-red-400 text-sm">{error}</p>
                  </div>
                )}

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        First Name
                      </label>
                      <input
                        name="firstName"
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-3 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Last Name
                      </label>
                      <input
                        name="lastName"
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-3 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="block w-full pl-10 pr-3 py-3 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        value={formData.password}
                        onChange={handleInputChange}
                        className="block w-full pl-10 pr-10 py-3 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Create a strong password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5 text-gray-400 hover:text-white" />
                        ) : (
                          <Eye className="h-5 w-5 text-gray-400 hover:text-white" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Company & Team Size (for team/enterprise) */}
                  {(accountType === 'team' || accountType === 'enterprise') && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Company Name
                        </label>
                        <input
                          name="company"
                          type="text"
                          required
                          value={formData.company}
                          onChange={handleInputChange}
                          className="block w-full px-3 py-3 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="Your company"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Team Size
                        </label>
                        <select
                          name="teamSize"
                          required
                          value={formData.teamSize}
                          onChange={handleInputChange}
                          className="block w-full px-3 py-3 border border-gray-700 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                          <option value="">Select size</option>
                          <option value="1-10">1-10 members</option>
                          <option value="11-50">11-50 members</option>
                          <option value="51-200">51-200 members</option>
                          <option value="200+">200+ members</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Terms and Newsletter */}
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <input
                        name="agreeToTerms"
                        type="checkbox"
                        required
                        checked={formData.agreeToTerms}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-green-500 focus:ring-green-500 border-gray-700 rounded bg-gray-800"
                      />
                      <label className="ml-2 text-sm text-gray-300">
                        I agree to the <Link href="/terms" className="text-green-400 hover:text-green-300">Terms of Service</Link> and <Link href="/privacy" className="text-green-400 hover:text-green-300">Privacy Policy</Link>
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        name="newsletter"
                        type="checkbox"
                        checked={formData.newsletter}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-green-500 focus:ring-green-500 border-gray-700 rounded bg-gray-800"
                      />
                      <label className="ml-2 text-sm text-gray-300">
                        Send me updates about new features and security insights
                      </label>
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || loading || !formData.agreeToTerms}
                      className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Creating Account...
                        </>
                      ) : (
                        <>
                          Create Account
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Step 3: Success */}
            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
                
                <h1 className="text-4xl font-bold mb-4">Welcome to PhantomX!</h1>
                <p className="text-xl text-gray-300 mb-8">
                  Your account has been created successfully. You're ready to begin your cybersecurity journey.
                </p>

                <div className="bg-gray-800 rounded-2xl p-6 mb-8">
                  <h3 className="text-lg font-bold mb-4">What's next?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    <div className="flex items-start space-x-3">
                      <Target className="w-5 h-5 text-green-400 mt-1" />
                      <div>
                        <h4 className="font-medium">Complete your profile</h4>
                        <p className="text-sm text-gray-400">Add your skills and interests</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <GraduationCap className="w-5 h-5 text-green-400 mt-1" />
                      <div>
                        <h4 className="font-medium">Start your first lab</h4>
                        <p className="text-sm text-gray-400">Choose from 500+ training labs</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/dashboard"
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-200 flex items-center justify-center"
                  >
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                  <Link
                    href="/labs"
                    className="border border-gray-600 hover:border-green-500 text-white font-bold py-3 px-8 rounded-lg transition-all duration-200"
                  >
                    Browse Labs
                  </Link>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="sticky top-8"
            >
              {/* Benefits */}
              <div className="bg-gray-800 rounded-2xl p-6 mb-8">
                <h3 className="text-xl font-bold mb-6">Why choose PhantomX?</h3>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={benefit.title} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <benefit.icon className="w-4 h-4 text-green-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{benefit.title}</h4>
                        <p className="text-sm text-gray-400">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <div className="bg-gray-800 rounded-2xl p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm mb-4 italic">
                  "PhantomX has transformed how we approach cybersecurity training. 
                  The hands-on experience is unmatched."
                </p>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-xs">JB</span>
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">Josiah Beverton</div>
                    <div className="text-gray-400 text-xs">Lead Security Consultant</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
