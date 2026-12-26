import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Search } from 'lucide-react'
import NavBar from './shared/NavBar'
import Job from './Job'
import { JOB_API_END_POINT } from '@/utils/constant'

const Browse = () => {
    const searchedQuery = useSelector(store => store.job.searchedQuery)
    const query = useMemo(() => searchedQuery.trim(), [searchedQuery])
    const [result, setResult] = useState({ query: null, jobs: [], error: '' })

    useEffect(() => {
        let isCurrentRequest = true

        const fetchJobs = async () => {
            try {
                const response = await axios.get(`${JOB_API_END_POINT}/get`, {
                    params: { keyword: query },
                    withCredentials: true,
                })

                if (!response.data.success) {
                    throw new Error(response.data.message || 'Unable to load jobs.')
                }

                if (isCurrentRequest) {
                    setResult({
                        query,
                        jobs: Array.isArray(response.data.jobs) ? response.data.jobs : [],
                        error: '',
                    })
                }
            } catch (error) {
                if (isCurrentRequest) {
                    setResult({
                        query,
                        jobs: [],
                        error: error.response?.data?.message || error.message || 'Unable to load jobs.',
                    })
                }
            }
        }

        fetchJobs()
        return () => {
            isCurrentRequest = false
        }
    }, [query])

    const isLoading = result.query !== query
    const normalizedQuery = query.toLowerCase().replace(/\s+/g, ' ')
    const jobs = isLoading
        ? []
        : result.jobs.filter(job => {
            if (!normalizedQuery) return true
            const searchableText = [
                job.title,
                job.location,
                job.jobType,
                job.company?.name,
                ...(Array.isArray(job.requirements) ? job.requirements : []),
            ]
                .filter(value => typeof value === 'string')
                .join(' ')
                .toLowerCase()
                .replace(/\s+/g, ' ')

            return searchableText.includes(normalizedQuery)
        })

    return (
        <div>
            <NavBar />
            <main className="page-enter mx-auto my-8 min-h-[60vh] max-w-7xl px-4 sm:my-12 sm:px-6">
                <div className="mb-7">
                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-violet-700">Opportunity search</p>
                    <h1 className="page-title">
                        {query ? 'Search results' : 'Explore open roles'}
                        {query && (
                            <span className="mt-2 block text-base font-medium tracking-normal text-slate-500 sm:inline sm:ml-2">
                                for “{query}”
                            </span>
                        )}
                    </h1>
                    {!isLoading && !result.error && (
                        <p className="page-description mt-3">{jobs.length} {jobs.length === 1 ? 'role' : 'roles'} found</p>
                    )}
                </div>

                {isLoading ? (
                    <p role="status" className="surface-card p-6 text-slate-600">Searching opportunities…</p>
                ) : result.error ? (
                    <div role="alert" className="surface-card border-rose-200 p-6">
                        <p className="font-semibold text-rose-700">We couldn’t load jobs.</p>
                        <p className="mt-1 text-sm text-slate-600">{result.error}</p>
                        <Link to="/" className="mt-4 inline-block text-sm font-semibold text-violet-700 hover:underline">Back to home</Link>
                    </div>
                ) : jobs.length === 0 ? (
                    <div className="surface-card px-6 py-12 text-center sm:px-10">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-700">
                            <Search size={24} aria-hidden="true" />
                        </div>
                        <h2 className="mt-4 text-lg font-bold text-slate-900">
                            {query ? 'No matching jobs yet' : 'No jobs available right now'}
                        </h2>
                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                            {query
                                ? `We couldn't find a role matching “${query}”. Try a different title, skill, or company.`
                                : 'Check back soon for new opportunities, or explore jobs by category.'}
                        </p>
                        {query && (
                            <Link to="/" className="mt-5 inline-flex font-semibold text-violet-700 hover:underline">
                                Try another search
                            </Link>
                        )}
                    </div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {jobs.map(job => <Job key={job._id} job={job} />)}
                    </div>
                )}
            </main>
        </div>
    )
}

export default Browse
