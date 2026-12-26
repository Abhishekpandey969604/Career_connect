import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { useSelector } from 'react-redux'

const AppliedJobTable = ({ loading = false }) => {
    const { allAppliedJobs } = useSelector(store => store.job);
    const applications = Array.isArray(allAppliedJobs) ? allAppliedJobs : [];
    return (
        <div className="overflow-hidden rounded-xl border border-slate-100">
            <Table>
                <TableCaption>Your applications and their latest status.</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Job Role</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        loading ? (
                            <TableRow>
                                <TableCell colSpan={4} className="py-10 text-center text-slate-500">
                                    Loading your applications…
                                </TableCell>
                            </TableRow>
                        ) : applications.length <= 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className="py-10 text-center text-slate-500">
                                    You haven’t applied to any jobs yet. Browse opportunities to get started.
                                </TableCell>
                            </TableRow>
                        ) : applications.map((appliedJob) => {
                            const status = (appliedJob?.status || 'pending').toLowerCase()
                            const statusClass = status === 'rejected'
                                ? 'border-rose-100 bg-rose-50 text-rose-700'
                                : status === 'accepted'
                                    ? 'border-emerald-100 bg-emerald-50 text-emerald-700'
                                    : 'border-amber-100 bg-amber-50 text-amber-700'

                            return (
                            <TableRow key={appliedJob._id}>
                                <TableCell className="whitespace-nowrap text-slate-500">{appliedJob?.createdAt ? new Date(appliedJob.createdAt).toLocaleDateString() : '—'}</TableCell>
                                <TableCell className="font-semibold text-slate-800">{appliedJob.job?.title || 'Job no longer available'}</TableCell>
                                <TableCell>{appliedJob.job?.company?.name || '—'}</TableCell>
                                <TableCell className="text-right"><Badge className={`capitalize ${statusClass}`}>{status}</Badge></TableCell>
                            </TableRow>
                            )
                        })
                    }
                </TableBody>
            </Table>
        </div>
    )
}

export default AppliedJobTable