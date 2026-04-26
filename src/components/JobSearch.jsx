import { Search, Filter } from 'lucide-react'

const JobSearch = ({ searchTerm, setSearchTerm, totalJobs }) => {
  return (
    <div className="glass rounded-3xl p-6 shadow-xl border-0">
      <div className="flex flex-col lg:flex-row gap-4 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search jobs, companies, skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-6 py-4 bg-white/50 rounded-2xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 focus:outline-none transition-all duration-300 text-lg placeholder-gray-500"
          />
        </div>
        
        <div className="flex items-center space-x-2 text-sm font-medium text-gray-700">
          <Filter className="w-4 h-4" />
          <span>{totalJobs} jobs found</span>
        </div>
      </div>
    </div>
  )
}

export default JobSearch