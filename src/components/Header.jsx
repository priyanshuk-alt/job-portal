import { Bell, User, LogOut, Heart } from 'lucide-react'

const Header = ({ user, savedJobs, onLogin, onLogout }) => {
  return (
    <header className="glass shadow-2xl sticky top-0 z-50 px-6 py-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              JobPortal
            </h1>
            <p className="text-xs text-gray-500 font-medium">Find your next opportunity</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-200">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center font-bold">3</span>
          </button>

          {user ? (
            <>
              <div className="flex items-center space-x-2 bg-primary-50 px-4 py-2 rounded-2xl border border-primary-200">
                <Heart className={`w-5 h-5 ${savedJobs > 0 ? 'text-red-500 fill-red-100' : 'text-gray-400'}`} />
                <span className="text-sm font-semibold text-gray-700">{savedJobs}</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="font-semibold text-gray-900 text-sm">{user.email}</p>
                  <p className="text-xs text-gray-500">Member</p>
                </div>
                <button 
                  onClick={onLogout}
                  className="p-2 hover:bg-red-50 rounded-xl hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </>
          ) : (
            <button
              onClick={onLogin}
              className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-primary-700"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header