import React, { useEffect, useState } from 'react'
import Navbar from '../shared/NavBar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Building2 } from 'lucide-react'
import CompaniesTable from './CompaniesTable'
import { useNavigate } from 'react-router-dom'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchCompanyByText } from '@/redux/companySlice'

const Companies = () => {
    useGetAllCompanies();
    const [input, setInput] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const companyCount = useSelector(store => store.company.allCompanies?.length ?? 0)

    useEffect(() => {
        dispatch(setSearchCompanyByText(input));
    }, [dispatch, input]);
    return (
        <div>
            <Navbar />
            <main className='page-enter mx-auto my-8 max-w-6xl px-4 sm:my-10 sm:px-6'>
                <div className="mb-7">
                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-violet-700">Recruiter workspace</p>
                    <h1 className="page-title">Your companies</h1>
                    <p className="page-description mt-3">Keep employer profiles current so candidates know who they’re applying to.</p>
                </div>
                <div className="surface-card mb-5 flex items-center gap-4 p-4 sm:p-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                        <Building2 size={20} />
                    </span>
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Registered companies</p>
                        <p className="mt-1 text-2xl font-extrabold text-slate-900">{companyCount}</p>
                    </div>
                </div>
                <div className='mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-4'>
                    <Input
                        aria-label="Filter companies by name"
                        className="w-full rounded-xl border-slate-200 bg-white shadow-sm sm:max-w-sm"
                        placeholder="Filter by name"
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <Button className="w-full rounded-xl bg-violet-700 sm:w-auto" onClick={() => navigate("/admin/companies/create")}>Add company</Button>
                </div>
                <CompaniesTable />
            </main>
        </div>
    )
}

export default Companies