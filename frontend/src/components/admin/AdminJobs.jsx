import { useEffect, useState } from 'react'
import Navbar from '../shared/NavBar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { BriefcaseBusiness, RefreshCw, Users } from 'lucide-react'
import AdminJobsTable from './AdminJobsTable'
import useGetAllAdminJobs from '@/hooks/useGetAllAdminJobs'
import { setSearchJobByText } from '@/redux/jobSlice'
import { useSelector } from 'react-redux'

const AdminJobs = () => {
    const { refresh, loading } = useGetAllAdminJobs();
    const [input, setInput] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const jobs = useSelector(store => store.job.allAdminJobs ?? [])
    const totalApplicants = jobs.reduce((total, job) => total + (job.applications?.length ?? 0), 0)

    useEffect(() => {
        dispatch(setSearchJobByText(input));
    }, [dispatch, input]);
    return (
        <div>
            <Navbar />
            <main className='page-enter mx-auto my-8 max-w-6xl px-4 sm:my-10 sm:px-6'>
                <div className="mb-7">
                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-violet-700">Recruiter workspace</p>
                    <h1 className="page-title">Manage your jobs</h1>
                    <p className="page-description mt-3">Create roles, review applications, and keep your hiring pipeline moving.</p>
                </div>
                <div className="mb-5 grid gap-3 sm:grid-cols-2">
                    <div className="surface-card flex items-center gap-4 p-4 sm:p-5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                            <BriefcaseBusiness size={20} />
                        </span>
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Jobs posted</p>
                            <p className="mt-1 text-2xl font-extrabold text-slate-900">{jobs.length}</p>
                        </div>
                    </div>
                    <div className="surface-card flex items-center gap-4 p-4 sm:p-5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                            <Users size={20} />
                        </span>
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total applicants</p>
                            <p className="mt-1 text-2xl font-extrabold text-slate-900">{totalApplicants}</p>
                        </div>
                    </div>
                </div>
                <div className='mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-4'>
                    <Input
                        aria-label="Filter jobs by company or title"
                        className="w-full rounded-xl border-slate-200 bg-white shadow-sm sm:max-w-sm"
                        placeholder="Filter by name, role"
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <div className="flex w-full gap-2 sm:w-auto">
                        <Button variant="outline" onClick={refresh} disabled={loading}>
                            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                            Refresh
                        </Button>
                        <Button className="flex-1 rounded-xl bg-violet-700 sm:flex-none" onClick={() => navigate("/admin/jobs/create")}>Post a job</Button>
                    </div>
                </div>
                <AdminJobsTable loading={loading} />
            </main>
        </div>
    )
}

export default AdminJobs