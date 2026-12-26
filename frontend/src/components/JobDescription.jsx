import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import { ArrowLeft, BriefcaseBusiness, Building2, CalendarDays, Clock3, MapPin, Users } from 'lucide-react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import NavBar from './shared/NavBar'
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant'
import { setSingleJob } from '@/redux/jobSlice'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'

const JobDescription = () => {
    const { singleJob } = useSelector(store => store.job)
    const { user } = useSelector(store => store.auth)
    const [applicationState, setApplicationState] = useState({ jobId: null, status: 'checking' })
    const { id: jobId } = useParams()
    const dispatch = useDispatch()
    const job = singleJob?._id === jobId ? singleJob : null
    const applicationStatus = applicationState.jobId === jobId
        ? applicationState.status
        : 'checking'
    const isApplied = applicationStatus !== 'not-applied' && applicationStatus !== 'checking'

    useEffect(() => {
        let isCurrentRequest = true

        const fetchSingleJob = async () => {
            try {
                const response = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
                    withCredentials: true,
                })

                if (isCurrentRequest && response.data.success) {
                    dispatch(setSingleJob(response.data.job))
                    setApplicationState({
                        jobId,
                        status: response.data.isApplied ? 'already-applied' : 'not-applied',
                    })
                }
            } catch (error) {
                if (isCurrentRequest) {
                    setApplicationState({ jobId, status: 'error' })
                    toast.error(error.response?.data?.message || 'Unable to load this job. Please try again.')
                }
            }
        }

        if (jobId) fetchSingleJob()
        return () => {
            isCurrentRequest = false
        }
    }, [dispatch, jobId, user?._id])

    const applyJobHandler = async () => {
        try {
            const response = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, {
                withCredentials: true,
            })

            if (response.data.success) {
                setApplicationState({ jobId, status: 'applied' })
                toast.success(response.data.message)
            }
        } catch (error) {
            const message = error.response?.data?.message || 'Unable to apply for this job. Please try again.'
            if (message.toLowerCase().includes('already applied')) {
                setApplicationState({ jobId, status: 'already-applied' })
            }
            toast.error(message)
        }
    }

    return (
        <div>
            <NavBar />
            <main className="page-enter mx-auto min-h-[70vh] max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
                {!job ? (
                    <section className="surface-card px-6 py-12 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-700">
                            <BriefcaseBusiness size={24} />
                        </div>
                        <h1 className="mt-4 text-xl font-bold text-slate-900">
                            {applicationStatus === 'checking' ? 'Loading job details…' : 'This job is unavailable'}
                        </h1>
                        {applicationStatus !== 'checking' && (
                            <Link to="/jobs" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:underline">
                                <ArrowLeft size={16} /> Back to jobs
                            </Link>
                        )}
                    </section>
                ) : (
                    <>
                        <Link to="/jobs" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-violet-700">
                            <ArrowLeft size={16} /> Back to jobs
                        </Link>
                        <article className="surface-card overflow-hidden">
                            <div className="h-2 bg-gradient-to-r from-violet-700 via-purple-500 to-indigo-400" />
                            <div className="p-5 sm:p-8">
                                <div className="flex flex-col gap-6 border-b border-slate-100 pb-7 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="flex min-w-0 items-start gap-4">
                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-violet-100 bg-violet-50 text-violet-700">
                                            {job.company?.logo
                                                ? <img src={job.company.logo} alt={`${job.company.name || 'Company'} logo`} className="h-full w-full object-cover" />
                                                : <Building2 size={24} />}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="font-semibold text-violet-700">{job.company?.name || 'Company'}</p>
                                            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{job.title}</h1>
                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {job.location && <Badge className="rounded-full bg-slate-100 px-3 py-1 text-slate-700"><MapPin size={13} className="mr-1" />{job.location}</Badge>}
                                                {job.jobType && <Badge className="rounded-full bg-violet-50 px-3 py-1 text-violet-800">{job.jobType}</Badge>}
                                                {job.experienceLevel !== undefined && <Badge className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-800">{job.experienceLevel}+ years</Badge>}
                                            </div>
                                        </div>
                                    </div>
                                    <Button
                                        onClick={isApplied || applicationStatus === 'checking' || applicationStatus === 'error' ? undefined : applyJobHandler}
                                        disabled={isApplied || applicationStatus === 'checking' || applicationStatus === 'error'}
                                        className="h-11 w-full shrink-0 rounded-xl bg-violet-700 px-6 font-bold text-white hover:bg-violet-800 sm:w-auto"
                                    >
                                        {applicationStatus === 'checking'
                                            ? 'Checking…'
                                            : applicationStatus === 'error'
                                                ? 'Job unavailable'
                                                : applicationStatus === 'applied'
                                                    ? 'Applied'
                                                    : applicationStatus === 'already-applied'
                                                        ? 'Already applied'
                                                        : 'Apply now'}
                                    </Button>
                                </div>

                                <div className="grid gap-3 py-6 sm:grid-cols-2 lg:grid-cols-4">
                                    {[
                                        { label: 'Salary', value: `${job.salary} LPA`, icon: BriefcaseBusiness },
                                        { label: 'Experience', value: `${job.experienceLevel} years`, icon: Clock3 },
                                        { label: 'Open positions', value: job.position, icon: Users },
                                        { label: 'Posted', value: job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'Recently', icon: CalendarDays },
                                    ].map(detail => {
                                        const Icon = detail.icon
                                        return (
                                            <div key={detail.label} className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                                                <Icon size={17} className="text-violet-700" />
                                                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">{detail.label}</p>
                                                <p className="mt-1 font-bold text-slate-900">{detail.value}</p>
                                            </div>
                                        )
                                    })}
                                </div>

                                <section className="border-t border-slate-100 pt-6">
                                    <h2 className="text-lg font-bold text-slate-900">About the role</h2>
                                    <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">{job.description}</p>
                                    {Array.isArray(job.requirements) && job.requirements.length > 0 && (
                                        <>
                                            <h3 className="mt-7 text-base font-bold text-slate-900">What you’ll bring</h3>
                                            <ul className="mt-3 flex flex-wrap gap-2">
                                                {job.requirements.map((requirement, index) => (
                                                    <li key={`${requirement}-${index}`} className="rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-sm font-medium text-violet-800">
                                                        {requirement}
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    )}
                                    <p className="mt-6 flex items-center gap-2 text-sm text-slate-500">
                                        <Users size={16} /> {job.applications?.length ?? 0} applicants
                                    </p>
                                </section>
                            </div>
                        </article>
                    </>
                )}
            </main>
        </div>
    )
}

export default JobDescription
