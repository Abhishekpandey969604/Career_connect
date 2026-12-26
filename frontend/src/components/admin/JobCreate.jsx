import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import Navbar from '../shared/NavBar'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { JOB_API_END_POINT } from '@/utils/constant'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'

const initialJob = {
    title: '',
    description: '',
    requirements: '',
    salary: '',
    location: '',
    jobType: '',
    experience: '',
    position: '',
    companyId: '',
}

const JobCreate = () => {
    useGetAllCompanies()
    const navigate = useNavigate()
    const { allCompanies } = useSelector((store) => store.company)
    const [input, setInput] = useState(initialJob)
    const [loading, setLoading] = useState(false)

    const changeHandler = (event) => {
        setInput((current) => ({ ...current, [event.target.name]: event.target.value }))
    }

    const submitHandler = async (event) => {
        event.preventDefault()
        if (Object.values(input).some((value) => !String(value).trim())) {
            toast.error('Please fill in every job field.')
            return
        }

        try {
            setLoading(true)
            const response = await axios.post(`${JOB_API_END_POINT}/post`, input, {
                withCredentials: true,
            })
            if (response.data.success) {
                toast.success(response.data.message)
                navigate('/admin/jobs')
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to create job.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <Navbar />
            <main className="page-enter mx-auto my-6 max-w-3xl px-4 sm:my-10 sm:px-6">
                <form onSubmit={submitHandler} className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-[0_20px_60px_rgba(30,27,75,0.08)] backdrop-blur sm:p-8">
                    <div className="mb-6 flex flex-wrap items-center gap-3 sm:gap-4">
                        <Button type="button" variant="outline" onClick={() => navigate('/admin/jobs')}>
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back
                        </Button>
                        <h1 className="text-xl font-bold">Post a New Job</h1>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div><Label htmlFor="title">Title</Label><Input id="title" name="title" value={input.title} onChange={changeHandler} /></div>
                        <div><Label htmlFor="companyId">Company</Label><select id="companyId" name="companyId" value={input.companyId} onChange={changeHandler} className="mt-1 h-9 w-full rounded-md border border-slate-200 px-3 text-sm">
                            <option value="">Select company</option>
                            {allCompanies.map((company) => <option key={company._id} value={company._id}>{company.name}</option>)}
                        </select></div>
                        <div className="sm:col-span-2"><Label htmlFor="description">Description</Label><Input id="description" name="description" value={input.description} onChange={changeHandler} /></div>
                        <div className="sm:col-span-2"><Label htmlFor="requirements">Requirements (comma separated)</Label><Input id="requirements" name="requirements" value={input.requirements} onChange={changeHandler} /></div>
                        <div><Label htmlFor="salary">Salary (LPA)</Label><Input id="salary" name="salary" type="number" min="0" value={input.salary} onChange={changeHandler} /></div>
                        <div><Label htmlFor="location">Location</Label><Input id="location" name="location" value={input.location} onChange={changeHandler} /></div>
                        <div><Label htmlFor="jobType">Job Type</Label><Input id="jobType" name="jobType" placeholder="Full-time" value={input.jobType} onChange={changeHandler} /></div>
                        <div><Label htmlFor="experience">Experience (years)</Label><Input id="experience" name="experience" type="number" min="0" value={input.experience} onChange={changeHandler} /></div>
                        <div><Label htmlFor="position">Positions</Label><Input id="position" name="position" type="number" min="1" value={input.position} onChange={changeHandler} /></div>
                    </div>
                    <Button type="submit" className="mt-6 w-full" disabled={loading}>
                        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Posting...</> : 'Post Job'}
                    </Button>
                </form>
            </main>
        </div>
    )
}

export default JobCreate
