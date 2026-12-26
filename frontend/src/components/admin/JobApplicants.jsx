import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import Navbar from '../shared/NavBar'
import { APPLICATION_API_END_POINT } from '@/utils/constant'
import ApplicantsTable from './ApplicantsTable'

const JobApplicants = () => {
    const { id } = useParams()
    const [applications, setApplications] = useState([])
    const [jobTitle, setJobTitle] = useState('')
    const [loading, setLoading] = useState(true)

    const updateApplicationStatus = (applicationId, status) => {
        setApplications(currentApplications => currentApplications.map(application => (
            application._id === applicationId ? { ...application, status } : application
        )))
    }

    useEffect(() => {
        let isActive = true

        const fetchApplicants = async () => {
            try {
                const response = await axios.get(`${APPLICATION_API_END_POINT}/${id}/applicants`, {
                    withCredentials: true,
                })
                if (isActive) {
                    setJobTitle(response.data.job?.title || '')
                    setApplications(response.data.job?.applications || [])
                }
            } catch (error) {
                if (isActive) {
                    toast.error(error.response?.data?.message || 'Unable to load applicants.')
                }
            } finally {
                if (isActive) setLoading(false)
            }
        }

        fetchApplicants()
        return () => { isActive = false }
    }, [id])

    return (
        <div>
            <Navbar />
            <main className="page-enter mx-auto my-8 min-h-[60vh] max-w-6xl px-4 sm:my-10 sm:px-6">
                <Link to="/admin/jobs" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-violet-700">
                    <ArrowLeft size={16} /> Back to jobs
                </Link>
                <div className="mb-6">
                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-violet-700">Hiring pipeline</p>
                    <h1 className="page-title break-words">Applicants</h1>
                    {jobTitle && <p className="page-description mt-2">For <span className="font-semibold text-slate-700">{jobTitle}</span></p>}
                </div>
                {loading ? (
                    <p role="status" className="surface-card p-6 text-slate-500">
                        Loading applicants...
                    </p>
                ) : (
                    <ApplicantsTable
                        applications={applications}
                        onStatusChange={updateApplicationStatus}
                    />
                )}
            </main>
        </div>
    )
}

export default JobApplicants