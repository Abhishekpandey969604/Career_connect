import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Edit2 } from 'lucide-react'
import { setSingleCompany } from '@/redux/companySlice'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../ui/table'

const CompaniesTable = () => {
    const { allCompanies, searchCompanyByText } = useSelector(store => store.company)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const filteredCompanies = allCompanies.filter(company =>
        company.name.toLowerCase().includes(searchCompanyByText.trim().toLowerCase())
    )

    const editCompanyHandler = (company) => {
        dispatch(setSingleCompany(company))
        navigate(`/admin/companies/${company._id}`)
    }

    return (
        <Table className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <TableCaption>Your registered companies</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>Logo</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Action</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {filteredCompanies.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center">
                            No companies found.
                        </TableCell>
                    </TableRow>
                ) : filteredCompanies.map(company => (
                    <TableRow key={company._id}>
                        <TableCell>
                            {company.logo ? (
                                <img
                                    src={company.logo}
                                    alt={`${company.name} logo`}
                                    className="h-10 w-10 rounded-md object-cover"
                                />
                            ) : '—'}
                        </TableCell>
                        <TableCell>{company.name}</TableCell>
                        <TableCell>{company.createdAt?.split('T')[0] || '—'}</TableCell>
                        <TableCell>
                            <button
                                type="button"
                                aria-label={`Edit ${company.name}`}
                                onClick={() => editCompanyHandler(company)}
                                className="inline-flex h-8 items-center justify-center gap-2 rounded-md px-2 hover:bg-slate-100"
                            >
                                <Edit2 className="h-4 w-4" />
                                <span>Edit</span>
                            </button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

export default CompaniesTable

