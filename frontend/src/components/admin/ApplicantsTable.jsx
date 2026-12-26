import { useState } from 'react'
import axios from 'axios'
import { MoreHorizontal } from 'lucide-react'
import { toast } from 'sonner'
import { APPLICATION_API_END_POINT } from '@/utils/constant'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../ui/table'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'

const shortlistingStatus = [
    { label: 'Accept', value: 'accepted' },
    { label: 'Reject', value: 'rejected' },
]

const ApplicantsTable = ({ applications = [], onStatusChange }) => {
    const [updatingApplicationId, setUpdatingApplicationId] = useState(null)

    const statusHandler = async (status, applicationId) => {
        setUpdatingApplicationId(applicationId)
        try {
            const response = await axios.post(
                `${APPLICATION_API_END_POINT}/status/${applicationId}/update`,
                { status },
                { withCredentials: true }
            )
            if (!response.data.success) {
                toast.error(response.data.message || 'Unable to update application status.')
                return
            }

            onStatusChange?.(applicationId, status)
            toast.success(response.data.message || 'Application status updated.')
        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to update application status.')
        } finally {
            setUpdatingApplicationId(null)
        }
    }

    return (
        <Table className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <TableCaption>Applicants for this job</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>Full name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Resume</TableHead>
                    <TableHead>Applied</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {applications.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={7} className="text-center text-slate-500">
                            No applicants found.
                        </TableCell>
                    </TableRow>
                ) : applications.map(application => {
                    const applicant = application.applicant
                    const resume = applicant?.profile?.resume
                    const resumeName = applicant?.profile?.resumeOriginalname
                    const status = application.status || 'pending'

                    return (
                        <TableRow key={application._id}>
                            <TableCell>{applicant?.fullname || '—'}</TableCell>
                            <TableCell>{applicant?.email || '—'}</TableCell>
                            <TableCell>{applicant?.phoneNumber || '—'}</TableCell>
                            <TableCell>
                                {resume ? (
                                    <a
                                        href={resume}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline"
                                    >
                                        {resumeName || 'View resume'}
                                    </a>
                                ) : '—'}
                            </TableCell>
                            <TableCell>{application.createdAt?.split('T')[0] || '—'}</TableCell>
                            <TableCell className="capitalize">{status}</TableCell>
                            <TableCell className="text-right">
                                <Popover>
                                    <PopoverTrigger
                                        aria-label={`Update status for ${applicant?.fullname || 'applicant'}`}
                                        disabled={updatingApplicationId === application._id}
                                        className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-slate-100 disabled:opacity-50"
                                    >
                                        <MoreHorizontal className="h-4 w-4" />
                                    </PopoverTrigger>
                                    <PopoverContent align="end" className="w-36">
                                        {shortlistingStatus.map(option => (
                                            <button
                                                key={option.value}
                                                type="button"
                                                disabled={status === option.value || updatingApplicationId === application._id}
                                                onClick={() => statusHandler(option.value, application._id)}
                                                className="w-full rounded-md px-2 py-1.5 text-left hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
        </Table>
    )
}

export default ApplicantsTable
