import { useState, useEffect } from 'react'
import Header from './components/Header'
import JobSearch from './components/JobSearch'
import JobList from './components/JobList'
import JobFilters from './components/JobFilters'
import AuthModal from './components/AuthModal'
import { jobsData } from './data/jobs'

function App() {
  const [jobs, setJobs] = useState([])
  const [filteredJobs, setFilteredJobs] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    experience: '',
    salary: ''
  })
  const [savedJobs, setSavedJobs] = useState([])
  const [user, setUser] = useState(null)
  const [showAuth, setShowAuth] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API delay
    setTimeout(() => {
      setJobs(jobsData)
      setFilteredJobs(jobsData)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let results = jobs

    // Search filter
    if (searchTerm) {
      results = results.filter(job => 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Apply filters
    if (filters.location) {
      results = results.filter(job => job.location === filters.location)
    }
    if (filters.type) {
      results = results.filter(job => job.type === filters.type)
    }
    if (filters.experience) {
      results = results.filter(job => job.experience === filters.experience)
    }
    if (filters.salary) {
      results = results.filter(job => job.salary === filters.salary)
    }

    setFilteredJobs(results)
  }, [searchTerm, filters, jobs])

  const toggleSaveJob = (jobId) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    )
  }

  const loginUser = (email) => {
    setUser({ email, id: Date.now() })
    localStorage.setItem('user', JSON.stringify({ email, id: Date.now() }))
  }

  const logoutUser = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Header 
        user={user} 
        savedJobs={savedJobs.length}
        onLogin={() => setShowAuth(true)}
        onLogout={logoutUser}
      />
      
      <AuthModal 
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        onLogin={loginUser}
      />

      <main className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-6">
            Find Your Dream Job
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover 10,000+ jobs from top companies. Apply with one click.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <JobFilters 
              filters={filters}
              setFilters={setFilters}
              jobs={jobs}
            />
          </div>
          
          <div className="lg:col-span-3 space-y-8">
            <JobSearch 
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              totalJobs={filteredJobs.length}
            />
            <JobList 
              jobs={filteredJobs}
              savedJobs={savedJobs}
              loading={loading}
              toggleSaveJob={toggleSaveJob}
              user={user}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App