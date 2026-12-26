import React, { useEffect, useState } from 'react'
import Navbar from '../shared/NavBar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading, setUser } from '@/redux/authSlice'
import { Loader2 } from 'lucide-react'

const Login = () => {
    const [input, setInput] = useState({
        email: "",
        password: "",
        role: "",
    });
    const { loading, user } = useSelector(store => store.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true,
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                navigate("/");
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
            <Navbar />
            <main className='auth-background flex min-h-[calc(100vh-4.5rem)] items-start justify-center px-4 py-10 sm:items-center sm:py-12'>
                <form onSubmit={submitHandler} className='page-enter w-full max-w-md rounded-3xl border border-white/80 bg-white/95 p-6 shadow-[0_24px_70px_rgba(51,34,102,0.14)] backdrop-blur-xl sm:p-9'>
                    <div className="mb-7">
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-700">Welcome back</p>
                        <h1 className='text-3xl font-extrabold tracking-tight text-slate-900'>Sign in</h1>
                        <p className="mt-2 text-sm leading-6 text-slate-500">Continue your career journey with JobPortal.</p>
                    </div>
                    <div className='mb-4 grid gap-2'>
                        <Label htmlFor="login-email">Email address</Label>
                        <Input
                            id="login-email"
                            type="email"
                            value={input.email}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder="you@example.com"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className='mb-4 grid gap-2'>
                        <Label htmlFor="login-password">Password</Label>
                        <Input
                            id="login-password"
                            type="password"
                            value={input.password}
                            name="password"
                            onChange={changeEventHandler}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            required
                        />
                    </div>
                    <fieldset className="mt-6">
                        <legend className="mb-3 text-sm font-semibold text-slate-700">I am here as a</legend>
                        <div className="grid grid-cols-2 gap-3">
                            <label htmlFor="login-student" className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm transition ${input.role === 'student' ? 'border-violet-400 bg-violet-50 text-violet-800' : 'border-slate-200 text-slate-600 hover:border-violet-200'}`}>
                                <input
                                    id="login-student"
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
                            <label htmlFor="login-recruiter" className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm transition ${input.role === 'recruiter' ? 'border-violet-400 bg-violet-50 text-violet-800' : 'border-slate-200 text-slate-600 hover:border-violet-200'}`}>
                                <input
                                    id="login-recruiter"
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
                    <Button type="submit" disabled={loading} className="my-6 h-11 w-full rounded-xl bg-violet-700 text-sm font-bold hover:bg-violet-800">
                        {loading ? <><Loader2 className='mr-2 h-4 w-4 animate-spin' /> Signing in…</> : 'Sign in'}
                    </Button>
                    <p className='text-center text-sm text-slate-600'>New to JobPortal? <Link to="/signup" className='font-bold text-violet-700 hover:underline'>Create an account</Link></p>
                </form>
            </main>
        </div>
    )
}

export default Login