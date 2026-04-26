const JobFilters = ({ filters, setFilters, jobs }) => {
  const locations = [...new Set(jobs.map(job => job.location))]
  const types = [...new Set(jobs.map(job => job.type))]
  const experiences = [...new Set(jobs.map(job => job.experience))]
  const salaries = [...new Set(jobs.map(job => job.salary))]

  const clearFilters = () => {
    setFilters({ location: '', type: '', experience: '', salary: '' })
  }

  return (
    <div className="glass rounded-3xl p-8 shadow-xl sticky top-28">
      <h3 className="text-xl font-bold mb-6 text-gray-900 flex items-center">
        Filters
        <button 
          onClick={clearFilters}
          className="ml-auto text-sm text-gray-500 hover:text-gray-700 font-medium"
        >
          Clear All
        </button>
      </h3>

      <div className="space-y-6">
        {/* Location Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Location</label>
          <div className="space-y-2">
            {locations.map((location) => (
              <label key={location} className="flex items-center space-x-3 cursor-pointer p-3 hover:bg-blue-50 rounded-xl transition-colors">
                <input
                  type="radio"
                  name="location"
                  value={location}
                  checked={filters.location === location}
                  onChange={() => setFilters({...filters, location})}
                  className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                />
                <span className="text-sm font-medium text-gray-900">{location}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Job Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Job Type</label>
          <div className="space-y-2">
            {types.map((type) => (
              <label key={type} className="flex items-center space-x-3 cursor-pointer p-3 hover:bg-green-50 rounded-xl transition-colors">
                <input
                  type="radio"
                  name="type"
                  value={type}
                  checked={filters.type === type}
                  onChange={() => setFilters({...filters, type})}
                  className="w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500"
                />
                <span className="text-sm font-medium text-gray-900 capitalize">{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Experience</label>
          <div className="space-y-2">
            {experiences.map((exp) => (
              <label key={exp} className="flex items-center space-x-3 cursor-pointer p-3 hover:bg-purple-50 rounded-xl transition-colors">
                <input
                  type="radio"
                  name="experience"
                  value={exp}
                  checked={filters.experience === exp}
                  onChange={() => setFilters({...filters, experience: exp})}
                  className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
                />
                <span className="text-sm font-medium text-gray-900">{exp}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default JobFilters