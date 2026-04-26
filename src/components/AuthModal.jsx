import { useState } from 'react'
import { X, Mail, Lock, UserPlus } from 'lucide-react'

const AuthModal = ({ isOpen, onClose, onLogin }) => {
  const [email, setEmail] = useState('')
  const [isLogin, setIsLogin] = useState(true)

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      onLogin(email)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            {isLogin ? 'Welcome Back' : 'Join Us'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-2xl transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full pl-12 pr-6 py-4 bg-white/50 rounded-2xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 focus:outline-none transition-all duration-300 text-lg"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold py-4 px-8 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-primary-700 text-lg flex items-center justify-center space-x-3"
          >
            {isLogin ? (
              <>
                <Mail className="w-5 h-5" />
                <span>Sign In</span>
              </>
            ) : (
              <>
                <UserPlus className="w-5 h-5" />
                <span>Sign Up</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-gray-200 text-center">
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary-600 hover:text-primary-700 font-semibold text-sm transition-colors"
          >
            {isLogin 
              ? "Don't have an account? Sign Up" 
              : "Already have an account? Sign In"
            }
          </button>
        </div>

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-2xl">
          <p className="text-sm text-blue-800 text-center">
            🔒 Your data stays local. No real authentication.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthModal