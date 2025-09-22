'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  User, 
  Mail, 
  Phone, 
  Building, 
  Users, 
  Settings, 
  LogOut, 
  Edit, 
  Save, 
  X,
  Shield,
  Calendar,
  MapPin,
  CheckCircle,
  Award,
  Activity,
  TrendingUp,
  Home
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { formatDate, calculateProfileCompletion } from '@/lib/utils'
import type { UserProfile } from '@/lib/types'

export default function ProfileDashboard() {
  const { user, profile, signOut, updateProfile, loading } = useAuth()
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [editedProfile, setEditedProfile] = useState({
    first_name: '',
    last_name: '',
    company: '',
    team_size: '',
    phone_number: ''
  })

  useEffect(() => {
    if (profile) {
      setEditedProfile({
        first_name: profile.first_name || '',
        last_name: profile.last_name || '',
        company: profile.company || '',
        team_size: profile.team_size || '',
        phone_number: profile.phone_number || ''
      })
    }
  }, [profile])

  const handleLogout = async () => {
    await signOut()
    router.push('/')
  }

  const handleGoHome = () => {
    router.push('/')
  }

  const handleSaveProfile = async () => {
    try {
      console.log('Attempting to save profile:', editedProfile)
      const { data, error } = await updateProfile(editedProfile)
      
      if (error) {
        console.error('Profile update error:', error)
        alert('Error saving profile: ' + (error.message || 'Unknown error'))
      } else {
        console.log('Profile updated successfully:', data)
        setIsEditing(false)
        alert('Profile updated successfully!')
      }
    } catch (err) {
      console.error('Error updating profile:', err)
      alert('Error saving profile: ' + (err instanceof Error ? err.message : 'Unknown error'))
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setEditedProfile(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const profileStats = [
    {
      icon: Activity,
      label: 'Account Status',
      value: 'Active',
      color: 'text-green-500',
      bgColor: 'bg-green-500/10'
    },
    {
      icon: Calendar,
      label: 'Member Since',
      value: user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      icon: Shield,
      label: 'Account Type',
      value: profile?.account_type || 'Individual',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10'
    },
    {
      icon: TrendingUp,
      label: 'Progress',
      value: '75%',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10'
    }
  ]

  const achievements = [
    { name: 'First Login', description: 'Successfully logged into PhantomX', completed: true },
    { name: 'Profile Complete', description: 'Complete your profile information', completed: !!(profile?.first_name && profile?.last_name) },
    { name: 'Security Explorer', description: 'Complete your first security lab', completed: false },
    { name: 'Team Player', description: 'Join or create a team', completed: !!profile?.company }
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">PhantomX Dashboard</span>
            </Link>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleGoHome}
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-800 rounded-2xl p-8 border border-gray-700"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">Profile Information</h2>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg transition-colors"
                >
                  {isEditing ? <X className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
                  <span>{isEditing ? 'Cancel' : 'Edit'}</span>
                </button>
              </div>

              {/* Profile Avatar and Basic Info */}
              <div className="flex items-start space-x-6 mb-8">
                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-2xl font-bold">
                  {profile?.first_name?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">
                    {profile?.first_name && profile?.last_name 
                      ? `${profile.first_name} ${profile.last_name}`
                      : 'Complete your profile'
                    }
                  </h3>
                  <p className="text-gray-400 mb-1">{user?.email}</p>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</span>
                  </div>
                </div>
              </div>

              {/* Profile Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProfile.first_name}
                      onChange={(e) => handleInputChange('first_name', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Enter your first name"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 px-4 py-3 bg-gray-700 rounded-lg">
                      <User className="w-5 h-5 text-gray-400" />
                      <span>{profile?.first_name || 'Not provided'}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProfile.last_name}
                      onChange={(e) => handleInputChange('last_name', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Enter your last name"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 px-4 py-3 bg-gray-700 rounded-lg">
                      <User className="w-5 h-5 text-gray-400" />
                      <span>{profile?.last_name || 'Not provided'}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <div className="flex items-center space-x-3 px-4 py-3 bg-gray-700 rounded-lg opacity-60">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <span>{user?.email}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editedProfile.phone_number}
                      onChange={(e) => handleInputChange('phone_number', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Enter your phone number"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 px-4 py-3 bg-gray-700 rounded-lg">
                      <Phone className="w-5 h-5 text-gray-400" />
                      <span>{profile?.phone_number || 'Not provided'}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Company</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProfile.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Enter your company"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 px-4 py-3 bg-gray-700 rounded-lg">
                      <Building className="w-5 h-5 text-gray-400" />
                      <span>{profile?.company || 'Not provided'}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Team Size</label>
                  {isEditing ? (
                    <select
                      value={editedProfile.team_size}
                      onChange={(e) => handleInputChange('team_size', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select team size</option>
                      <option value="1-5">1-5 people</option>
                      <option value="6-20">6-20 people</option>
                      <option value="21-50">21-50 people</option>
                      <option value="51-200">51-200 people</option>
                      <option value="200+">200+ people</option>
                    </select>
                  ) : (
                    <div className="flex items-center space-x-3 px-4 py-3 bg-gray-700 rounded-lg">
                      <Users className="w-5 h-5 text-gray-400" />
                      <span>{profile?.team_size || 'Not provided'}</span>
                    </div>
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="flex justify-end mt-8">
                  <button
                    onClick={handleSaveProfile}
                    disabled={loading}
                    className="flex items-center space-x-2 px-6 py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-600 rounded-lg transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span>{loading ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
            >
              <h3 className="text-lg font-semibold mb-4">Account Overview</h3>
              <div className="space-y-4">
                {profileStats.map((stat, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">{stat.label}</p>
                      <p className="font-medium">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
            >
              <h3 className="text-lg font-semibold mb-4">Achievements</h3>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-0.5 ${
                      achievement.completed ? 'bg-green-500' : 'bg-gray-600'
                    }`}>
                      {achievement.completed && <CheckCircle className="w-4 h-4 text-white" />}
                    </div>
                    <div>
                      <p className={`font-medium ${achievement.completed ? 'text-white' : 'text-gray-400'}`}>
                        {achievement.name}
                      </p>
                      <p className="text-sm text-gray-500">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
            >
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 text-left bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-green-400" />
                    <span>Security Settings</span>
                  </div>
                </button>
                <button className="w-full flex items-center justify-between p-3 text-left bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Award className="w-5 h-5 text-yellow-400" />
                    <span>View Labs</span>
                  </div>
                </button>
                <button className="w-full flex items-center justify-between p-3 text-left bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Settings className="w-5 h-5 text-gray-400" />
                    <span>Account Settings</span>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
