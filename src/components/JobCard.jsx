import { Heart, MapPin, Calendar, DollarSign, Briefcase, ArrowRight, Eye } from 'lucide-react'

const JobCard = ({ job, isSaved, onToggleSave, user }) => {
  return (
    <div className="glass hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 rounded-3xl p-8 border border-transparent hover:border-primary-200 overflow-hidden group bg-white/90">
      <div className="flex items-start justify-between mb-6 pb-6 border-b border-gray-100">
        <div className="flex items-start space-x-4 flex-1">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl flex-shrink-0">
            <span className="text-2xl font-black text-white drop-shadow-lg">
              {job.company.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-2xl font-black text-gray-900 group-hover:text-primary-600 transition-all duration-300 line-clamp-2 mb-2">
              {job.title}
            </h3>
            <p className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-1">
              {job.company}
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {job.location}
              </span>
              <span className="flex items-center">
                <Briefcase className="w-4 h-4 mr-1" />
                {job.type}
              </span>
            </div>
          </div>
        </div>
        
        <button
          onClick={onToggleSave}
          className={`p-3 rounded-2xl border-2 transition-all duration-300 hover:scale-110 ${
            isSaved 
              ? 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100 shadow-lg' 
              : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-primary-50 hover:border-primary-200 hover:text-primary-600'
          }`}
        >
          <Heart className={`w-5 h-5 ${isSaved ? 'fill-red-500' : ''}`} />
        </button>
      </div>

      {/* Job Details */}
      <div className="space-y-4 mb-8">
        <p className="text-gray-700 leading-relaxed line-clamp-3">{job.description}</p>
        
        <div className="flex flex-wrap gap-2">
          {job.skills.slice(0, 4).map((skill, i) => (
            <span key={i} className="px-3 py-1.5 bg-primary-100 text-primary-800 text-sm font-medium rounded-full border border-primary-200">
              {skill}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span className="px-3 py-1.5 bg-gray-100 text-gray-600 text-sm font-medium rounded-full">
              +{job.skills.length - 4} more
            </span>
          )}
        </div>

        {/* Meta Info */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-6 text-sm text-gray-500">
            <span className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              {job.posted}
            </span>
            <span className="flex items-center">
              <DollarSign className="w-4 h-4 mr-1" />
              {job.salary}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
              {job.experience}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center space-x-3 pt-4">
        <button className="flex-1 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold py-4 px-6 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 group-hover:ring-2 ring-emerald-500/30">
          <span>Apply Now</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        
        {user && (
          <button className="p-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 border border-gray-200">
            <Eye className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  )
}

export default JobCard