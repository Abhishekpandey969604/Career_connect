import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Edit2, Eye, MoreHorizontal } from 'lucide-react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'

const AdminJobsTable = ({ loading = false }) => {
    const { allAdminJobs = [], searchJobByText = '' } = useSelector(store => store.job)
    const navigate = useNavigate()
    const query = searchJobByText.trim().toLowerCase()
    const filteredJobs = allAdminJobs.filter(job => {
        const title = job.title?.toLowerCase() || ''
        const company = job.company?.name?.toLowerCase() || ''
        return title.includes(query) || company.includes(query)
    })

    return (
        <Table className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <TableCaption>A list of your recently posted jobs</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Company Name</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Applicants</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {loading ? (
                        <TableRow>
                            <TableCell colSpan={5} className="py-10 text-center text-slate-500">
                                Loading your jobs...
                            </TableCell>
                        </TableRow>
                    ) : filteredJobs.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-slate-500">
                                No jobs found.
                            </TableCell>
                        </TableRow>
                    ) : filteredJobs.map(job => (
                        <TableRow key={job._id}>
                            <TableCell>{job.company?.name || '—'}</TableCell>
                            <TableCell>{job.title || '—'}</TableCell>
                            <TableCell>{job.createdAt?.split('T')[0] || '—'}</TableCell>
                            <TableCell>{job.applications?.length || 0}</TableCell>
                            <TableCell className="text-right">
                                <Popover>
                                    <PopoverTrigger
                                        aria-label={`Actions for ${job.title || 'job'}`}
                                        className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-slate-100"
                                    >
                                        <MoreHorizontal className="h-4 w-4" />
                                    </PopoverTrigger>
                                    <PopoverContent align="end" className="w-44">
                                        {job.company?._id && (
                                            <button
                                                type="button"
                                                onClick={() => navigate(`/admin/companies/${job.company._id}`)}
                                                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left hover:bg-slate-100"
                                            >
                                                <Edit2 className="h-4 w-4" />
                                                Edit company
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
                                            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left hover:bg-slate-100"
                                        >
                                            <Eye className="h-4 w-4" />
                                            Applicants
                                        </button>
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
        </Table>
    )
}

export default AdminJobsTable