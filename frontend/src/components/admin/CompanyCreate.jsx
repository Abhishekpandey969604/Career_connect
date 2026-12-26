import React, { useState } from 'react'
import Navbar from '../shared/NavBar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { setSingleCompany } from '@/redux/companySlice'

const CompanyCreate = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [companyName, setCompanyName] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const registerNewCompany = async (event) => {
        event.preventDefault();
        const normalizedCompanyName = companyName.trim();
        if (!normalizedCompanyName) {
            toast.error('Company name is required.');
            return;
        }

        setIsSubmitting(true);
        try {
            const res = await axios.post(`${COMPANY_API_END_POINT}/register`, {
                companyName: normalizedCompanyName,
            }, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            });
            if (!res?.data?.success) {
                toast.error(res?.data?.message || 'Unable to register company.');
                return;
            }

            dispatch(setSingleCompany(res.data.company));
            toast.success(res.data.message || 'Company registered successfully.');
            const companyId = res?.data?.company?._id;
            navigate(`/admin/companies/${companyId}`);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Unable to register company. Please try again.'
            );
        } finally {
            setIsSubmitting(false);
        }
    }
    return (
        <div>
            <Navbar />
            <div className='page-enter mx-4 my-8 max-w-3xl rounded-3xl border border-white/80 bg-white/90 p-5 shadow-[0_20px_60px_rgba(30,27,75,0.08)] backdrop-blur sm:mx-auto sm:my-10 sm:p-8'>
                <div className='mb-8'>
                    <h1 className='text-2xl font-extrabold tracking-tight text-slate-900'>Your Company Name</h1>
                    <p className='mt-2 leading-6 text-slate-500'>What would you like to give your company name? you can change this later.</p>
                </div>

                <form onSubmit={registerNewCompany}>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                        id="companyName"
                        type="text"
                        className="my-2"
                        placeholder="JobHunt, Microsoft etc."
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        required
                    />
                    <div className='my-8 flex flex-col-reverse gap-3 sm:my-10 sm:flex-row sm:items-center sm:gap-2'>
                        <Button type="button" variant="outline" onClick={() => navigate("/admin/companies")}>Cancel</Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Creating...' : 'Continue'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default CompanyCreate