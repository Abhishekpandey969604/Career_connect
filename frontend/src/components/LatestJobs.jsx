import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import LatestJobCard from './LatestJobCard'
import { useSelector } from 'react-redux'

const LatestJobs = () => {
    const { allJobs } = useSelector(store => store.job)
    const jobs = Array.isArray(allJobs) ? allJobs : []

    return (
        <section className="mx-auto my-16 max-w-7xl px-4 sm:my-20 sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        Latest <span className="text-[#6A38C2]">opportunities</span>
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                        Explore fresh openings from teams looking for their next great hire.
                    </p>
                </div>
                <Link to="/jobs" className="inline-flex items-center gap-2 text-sm font-bold text-violet-700 transition hover:gap-3">
                    View all jobs <ArrowRight size={16} />
                </Link>
            </div>
            {jobs.length === 0 ? (
                <div className="surface-card mt-7 px-6 py-10 text-center">
                    <h3 className="font-bold text-slate-900">No jobs posted yet</h3>
                    <p className="mt-1 text-sm text-slate-500">New opportunities will appear here as soon as they are posted.</p>
                </div>
            ) : (
                <div className="my-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {jobs.slice(0, 6).map(job => <LatestJobCard key={job._id} job={job} />)}
                </div>
            )}
        </section>
    )
}

export default LatestJobs