import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import NavBar from './shared/NavBar'
import Job from './Job'
import FilterCard from './FilterCard'
import { jobFilters } from './jobFilters'
import { setAllJobs } from '../redux/jobSlice'
import { JOB_API_END_POINT } from '../utils/constant'

const Jobs = () => {
    const dispatch = useDispatch()
    const { allJobs = [], searchedQuery = '' } = useSelector((store) => store.job)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [filters, setFilters] = useState({ location: '', industry: '', salary: '' })

    useEffect(() => {
        let isCurrentRequest = true

        const fetchJobs = async () => {
            setLoading(true)
            setError('')

            try {
                const response = await axios.get(`${JOB_API_END_POINT}/get`, {
                    withCredentials: true,
                })

                if (isCurrentRequest) {
                    dispatch(setAllJobs(response.data.jobs ?? []))
                }
            } catch (requestError) {
                if (isCurrentRequest) {
                    setError(
                        requestError.response?.status === 401
                            ? 'Please log in to view jobs.'
                            : requestError.response?.data?.message ||
                              'Could not load jobs. Check that the backend is running and try again.'
                    )
                }
            } finally {
                if (isCurrentRequest) {
                    setLoading(false)
                }
            }
        }

        fetchJobs()

        return () => {
            isCurrentRequest = false
        }
    }, [dispatch])

    const filteredJobs = useMemo(() => {
        const query = searchedQuery.trim().toLowerCase()
        const salaryFilter = jobFilters
            .find((filter) => filter.key === 'salary')
            .options.find((option) => option.value === filters.salary)

        return (Array.isArray(allJobs) ? allJobs : []).filter((job) => {
            const queryMatches = !query || [job.title, job.description, job.location]
                .some((value) => value?.toLowerCase().includes(query))
            const location = job.location?.toLowerCase() ?? ''
            const selectedLocation = filters.location.toLowerCase().split(' ')[0]
            const locationMatches = !filters.location ||
                location.includes(selectedLocation) ||
                (selectedLocation === 'bangalore' && location.includes('bengaluru'))
            const industryMatches = !filters.industry ||
                job.title?.toLowerCase().includes(filters.industry.toLowerCase())
            const salary = Number(job.salary)
            const salaryMatches = !salaryFilter ||
                (Number.isFinite(salary) &&
                    salary >= salaryFilter.min &&
                    (salaryFilter.max === undefined || salary < salaryFilter.max))

            return queryMatches && locationMatches && industryMatches && salaryMatches
        })
    }, [allJobs, filters, searchedQuery])

    return (
        <div>
            <NavBar />
            <main className="page-enter mx-auto mt-8 min-h-[60vh] max-w-7xl px-4 pb-12 sm:mt-10 sm:px-6">
                <div className="mb-7">
                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-violet-700">Your next move starts here</p>
                    <h1 className="page-title">Explore open roles</h1>
                    <p className="page-description mt-3">Find a position that fits your skills, interests, and next career step.</p>
                </div>
                <div className="grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-7">
                    <aside aria-label="Job filters" className="lg:sticky lg:top-24">
                        <FilterCard filters={filters} onChange={setFilters} />
                    </aside>
                    <section aria-label="Job listings">
                        {loading ? (
                            <p role="status" className="surface-card p-6 text-slate-600">Loading jobs...</p>
                        ) : error ? (
                            <div role="alert" className="surface-card border-rose-200 p-6">
                                <p className="font-semibold text-rose-700">{error}</p>
                                {error === 'Please log in to view jobs.' && (
                                    <Link to="/login" className="mt-3 inline-block font-semibold text-violet-700 underline">
                                        Go to login
                                    </Link>
                                )}
                            </div>
                        ) : filteredJobs.length === 0 ? (
                            <div className="surface-card px-6 py-10 text-center">
                                <h2 className="font-bold text-slate-900">No matching jobs</h2>
                                <p className="mt-1 text-sm text-slate-500">Try changing or clearing your filters to see more opportunities.</p>
                            </div>
                        ) : (
                            <div className="grid gap-4 xl:grid-cols-2">
                                {filteredJobs.map((job) => (
                                    <Job key={job._id} job={job} />
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    )
}

export default Jobs