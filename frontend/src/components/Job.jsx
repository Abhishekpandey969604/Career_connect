import { ArrowUpRight, BriefcaseBusiness, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'

const getDaysAgo = (createdAt) => {
    if (!createdAt) return null
    const timestamp = new Date(createdAt).getTime()
    if (!Number.isFinite(timestamp)) return null
    return Math.max(0, Math.floor((Date.now() - timestamp) / 86_400_000))
}

const Job = ({ job }) => {
    const daysAgo = getDaysAgo(job?.createdAt)

    return (
        <Link
            to={`/description/${job?._id}`}
            aria-label={`View details for ${job?.title || 'job'}`}
            className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_24px_rgba(30,27,75,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_18px_40px_rgba(77,47,135,0.12)] sm:p-6"
        >
            <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="h-12 w-12 rounded-xl border border-slate-100 bg-violet-50">
                        <AvatarImage src={job?.company?.logo} alt={job?.company?.name ? `${job.company.name} logo` : ''} />
                        <AvatarFallback className="rounded-xl bg-violet-50 text-violet-700">
                            <BriefcaseBusiness size={19} />
                        </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                        <p className="truncate font-bold text-slate-900">{job?.company?.name || 'Company'}</p>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                            <MapPin size={13} /> {job?.location || 'Location not specified'}
                        </p>
                    </div>
                </div>
                <span className="shrink-0 rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700">
                    {daysAgo === null ? 'Recently' : daysAgo === 0 ? 'Today' : `${daysAgo}d ago`}
                </span>
            </div>

            <div className="mt-5">
                <h2 className="text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-violet-800">
                    {job?.title || 'Open position'}
                </h2>
                <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-600">
                    {job?.description || 'Explore this opportunity and learn more about the role.'}
                </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
                {job?.jobType && (
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                        {job.jobType}
                    </span>
                )}
                {job?.experienceLevel !== undefined && job?.experienceLevel !== null && (
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                        {job.experienceLevel}+ yrs
                    </span>
                )}
                {job?.position && (
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                        {job.position} {Number(job.position) === 1 ? 'opening' : 'openings'}
                    </span>
                )}
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-5 mt-5">
                <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Salary</p>
                    <p className="mt-0.5 font-bold text-slate-900">{job?.salary ? `${job.salary} LPA` : 'Not specified'}</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-violet-200 px-4 py-2 text-sm font-semibold text-violet-800 transition group-hover:border-violet-300 group-hover:bg-violet-50">
                    View details <ArrowUpRight className="h-4 w-4" />
                </span>
            </div>
        </Link>
    )
}

export default Job
