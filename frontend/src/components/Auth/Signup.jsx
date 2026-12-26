import { useEffect, useState } from 'react'
import NavBar from '../shared/NavBar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '@/redux/authSlice'
import { Loader2 } from 'lucide-react'

const Signup = () => {

    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "",
        file: ""
    });
    const { loading, user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }
    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] });
    }
    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();    //formdata object
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("password", input.password);
        formData.append("role", input.role);
        if (input.file) {
            formData.append("file", input.file);
        }

        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
                headers: { 'Content-Type': "multipart/form-data" },
                withCredentials: true,
            });
            if (res.data.success) {
                navigate("/login");
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to connect to the server. Please make sure the backend is running."
            );
        } finally {
            dispatch(setLoading(false));
        }
    }

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [navigate, user])
    return (
        <div>
            <NavBar />
            <main className='auth-background flex min-h-[calc(100vh-4.5rem)] items-start justify-center px-4 py-10 sm:items-center sm:py-12'>
                <form onSubmit={submitHandler} className='page-enter w-full max-w-2xl rounded-3xl border border-white/80 bg-white/95 p-6 shadow-[0_24px_70px_rgba(51,34,102,0.14)] backdrop-blur-xl sm:p-9'>
                    <div className="mb-7">
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-700">Get started</p>
                        <h1 className='text-3xl font-extrabold tracking-tight text-slate-900'>Create your account</h1>
                        <p className="mt-2 text-sm leading-6 text-slate-500">Build your profile and connect with your next opportunity.</p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                    <div className='grid gap-2'>
                        <Label htmlFor="signup-fullname">Full name</Label>
                        <Input
                            id="signup-fullname"
                            type="text"
                            value={input.fullname}
                            name="fullname"
                            onChange={changeEventHandler}
                            placeholder="Your name"
                            autoComplete="name"
                            required
                        />
                    </div>
                    <div className='grid gap-2'>
                        <Label htmlFor="signup-email">Email address</Label>
                        <Input
                            id="signup-email"
                            type="email"
                            value={input.email}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder="you@example.com"
                            autoComplete="email"
                            required
                        />
                    </div>
                    <div className='grid gap-2'>
                        <Label htmlFor="signup-phone">Phone number</Label>
                        <Input
                            id="signup-phone"
                            type="tel"
                            value={input.phoneNumber}
                            name="phoneNumber"
                            onChange={changeEventHandler}
                            placeholder="Your phone number"
                            autoComplete="tel"
                            required
                        />
                    </div>
                    <div className='grid gap-2'>
                        <Label htmlFor="signup-password">Password</Label>
                        <Input
                            id="signup-password"
                            type="password"
                            value={input.password}
                            name="password"
                            onChange={changeEventHandler}
                            placeholder="Create a password"
                            autoComplete="new-password"
                            required
                        />
                    </div>
                    <fieldset className="sm:col-span-2">
                        <legend className="mb-3 text-sm font-semibold text-slate-700">Choose your account type</legend>
                        <div className="grid grid-cols-2 gap-3">
                            <label htmlFor="signup-student" className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm transition ${input.role === 'student' ? 'border-violet-400 bg-violet-50 text-violet-800' : 'border-slate-200 text-slate-600 hover:border-violet-200'}`}>
                                <input
                                    id="signup-student"
                                    type="radio"
                                    name="role"
                                    value="student"
                                    checked={input.role === 'student'}
                                    onChange={changeEventHandler}
                                    className="h-4 w-4 accent-violet-700"
                                    required
                                />
                                <span className="font-semibold">Job seeker</span>
                            </label>
                            <label htmlFor="signup-recruiter" className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm transition ${input.role === 'recruiter' ? 'border-violet-400 bg-violet-50 text-violet-800' : 'border-slate-200 text-slate-600 hover:border-violet-200'}`}>
                                <input
                                    id="signup-recruiter"
                                    type="radio"
                                    name="role"
                                    value="recruiter"
                                    checked={input.role === 'recruiter'}
                                    onChange={changeEventHandler}
                                    className="h-4 w-4 accent-violet-700"
                                />
                                <span className="font-semibold">Recruiter</span>
                            </label>
                        </div>
                    </fieldset>
                    <div className='grid gap-2 sm:col-span-2'>
                            <Label htmlFor="signup-profile">Profile photo <span className="font-normal text-slate-400">(optional)</span></Label>
                            <Input
                                id="signup-profile"
                                accept="image/*"
                                type="file"
                                onChange={changeFileHandler}
                                className="cursor-pointer"
                            />
                    </div>
                    </div>
                    <Button type="submit" disabled={loading} className="my-6 h-11 w-full rounded-xl bg-violet-700 text-sm font-bold hover:bg-violet-800">
                        {loading ? <><Loader2 className='mr-2 h-4 w-4 animate-spin' /> Creating account…</> : 'Create account'}
                    </Button>
                    <p className='text-center text-sm text-slate-600'>Already have an account? <Link to="/login" className='font-bold text-violet-700 hover:underline'>Sign in</Link></p>
                </form>
            </main>
        </div>
    )
}

export default Signup