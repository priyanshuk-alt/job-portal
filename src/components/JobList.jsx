import JobCard from './JobCard'
import { Loader2 } from 'lucide-react'

const JobList = ({ jobs, savedJobs, loading, toggleSaveJob, user }) => {
  if (loading) {
    return (
      <div className="glass rounded-3xl p-16 text-center">
        <Loader2 className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
        <p className="text-xl text-gray-600 font-medium">Loading jobs...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {jobs.length === 0 ? (
        <div className="glass rounded-3xl p-16 text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No jobs found</h3>
          <p className="text-gray-600 mb-8">Try adjusting your search or filters</p>
          <button className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            Browse All Jobs
          </button>
        </div>
      ) : (
        jobs.map(job => (
          <JobCard
            key={job.id}
            job={job}
            isSaved={savedJobs.includes(job.id)}
            onToggleSave={() => toggleSaveJob(job.id)}
            user={user}
          />
        ))
      )}
    </div>
  )
}

export default JobList