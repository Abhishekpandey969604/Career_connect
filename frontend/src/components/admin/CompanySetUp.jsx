import React, { useState } from 'react'
import Navbar from '../shared/NavBar'
import { Button } from '../ui/button'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import useGetCompanyById from '@/hooks/useGetCompanyById'
import { setSingleCompany } from '@/redux/companySlice'

const CompanySetup = () => {
    const params = useParams();
    useGetCompanyById(params.id);
    const { singleCompany } = useSelector(store => store.company);
    const navigate = useNavigate();

    if (!singleCompany) {
        return (
            <div>
                <Navbar />
                <div className='page-enter mx-4 my-8 flex max-w-xl justify-center rounded-3xl border border-white/80 bg-white/90 p-10 shadow-[0_20px_60px_rgba(30,27,75,0.08)] sm:mx-auto sm:my-10'>
                    <Loader2 className='h-6 w-6 animate-spin' />
                </div>
            </div>
        )
    }

    if (singleCompany._id !== params.id) {
        return (
            <div>
                <Navbar />
                <div className='page-enter mx-4 my-8 flex max-w-xl justify-center rounded-3xl border border-white/80 bg-white/90 p-10 shadow-[0_20px_60px_rgba(30,27,75,0.08)] sm:mx-auto sm:my-10'>
                    <Loader2 className='h-6 w-6 animate-spin' />
                </div>
            </div>
        )
    }

    return <CompanySetupForm key={singleCompany._id} company={singleCompany} companyId={params.id} navigate={navigate} />
}

const CompanySetupForm = ({ company, companyId, navigate }) => {
    const dispatch = useDispatch();
    const [input, setInput] = useState({
        name: company.name || "",
        description: company.description || "",
        website: company.website || "",
        location: company.location || "",
        file: null
    });
    const [loading, setLoading] = useState(false);

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const changeFileHandler = (e) => {
        const file = e.target.files?.[0];
        setInput({ ...input, file });
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!input.name.trim()) {
            toast.error('Company name is required.');
            return;
        }
        const formData = new FormData();
        formData.append("name", input.name.trim());
        formData.append("description", input.description);
        formData.append("website", input.website);
        formData.append("location", input.location);
        if (input.file) {
            formData.append("file", input.file);
        }
        try {
            setLoading(true);
            const res = await axios.put(`${COMPANY_API_END_POINT}/update/${companyId}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true
            });
            if (res.data.success) {
                if (res.data.company) {
                    dispatch(setSingleCompany(res.data.company));
                }
                toast.success(res.data.message);
                navigate("/admin/companies");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to update company.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <Navbar />
            <div className='page-enter mx-auto my-6 max-w-3xl px-4 sm:my-10 sm:px-6'>
                <form onSubmit={submitHandler} className='rounded-3xl border border-white/80 bg-white/90 p-5 shadow-[0_20px_60px_rgba(30,27,75,0.08)] backdrop-blur sm:p-8'>
                    <div className='flex flex-wrap items-center gap-3 pb-6 sm:gap-4'>
                        <Button type="button" onClick={() => navigate("/admin/companies")} variant="outline" className="flex items-center gap-2 text-gray-500 font-semibold">
                            <ArrowLeft />
                            <span>Back</span>
                        </Button>
                        <h1 className='font-bold text-xl'>Company Setup</h1>
                    </div>
                    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                        <div>
                            <Label>Company Name</Label>
                            <Input
                                type="text"
                                name="name"
                                value={input.name}
                                onChange={changeEventHandler}
                            />
                        </div>
                        <div>
                            <Label>Description</Label>
                            <Input
                                type="text"
                                name="description"
                                value={input.description}
                                onChange={changeEventHandler}
                            />
                        </div>
                        <div>
                            <Label>Website</Label>
                            <Input
                                type="text"
                                name="website"
                                value={input.website}
                                onChange={changeEventHandler}
                            />
                        </div>
                        <div>
                            <Label>Location</Label>
                            <Input
                                type="text"
                                name="location"
                                value={input.location}
                                onChange={changeEventHandler}
                            />
                        </div>
                        <div>
                            <Label>Logo</Label>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={changeFileHandler}
                            />
                        </div>
                    </div>
                    {
                        loading ? <Button type="button" className="w-full my-4"> <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Please wait </Button> : <Button type="submit" className="w-full my-4">Update</Button>
                    }
                </form>
            </div>

        </div>
    )
}

export default CompanySetup