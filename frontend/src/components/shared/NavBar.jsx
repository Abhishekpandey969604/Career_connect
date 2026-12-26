import { BriefcaseBusiness, LogOut, UserRound } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Navbar = () => {
    const { user } = useSelector(store => store.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const isRecruiter = user?.role === 'recruiter'

    const logoutHandler = async () => {
        try {
            const response = await axios.get(`${USER_API_END_POINT}/logout`, {
                withCredentials: true,
            })
            if (response.data.success) {
                dispatch(setUser(null))
                navigate('/')
                toast.success(response.data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to logout.')
        }
    }

    const navItems = isRecruiter
        ? [
            { label: 'Companies', mobileLabel: 'Companies', to: '/admin/companies' },
            { label: 'Jobs', mobileLabel: 'Jobs', to: '/admin/jobs' },
        ]
        : [
            { label: 'Home', mobileLabel: 'Home', to: '/' },
            { label: 'Find jobs', mobileLabel: 'Jobs', to: '/jobs' },
            { label: 'Browse', mobileLabel: 'Browse', to: '/browse' },
        ]

    return (
        <header className="sticky top-0 z-40 border-b border-violet-100/70 bg-white/90 shadow-[0_8px_30px_rgba(30,27,75,0.05)] backdrop-blur-xl">
            <nav aria-label="Main navigation" className="mx-auto flex min-h-[4.5rem] max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:flex-nowrap sm:px-6 sm:py-0">
                <Link to="/" className="group inline-flex shrink-0 items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-700 to-purple-500 text-white shadow-md shadow-purple-200 transition-transform group-hover:-rotate-3 group-hover:scale-105">
                        <BriefcaseBusiness size={20} />
                    </span>
                    <span className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                        Career<span className="text-[#6A38C2]">Connect</span>
                    </span>
                </Link>

                <div className="flex items-center gap-2 sm:gap-5">
                    <ul className="order-last flex w-full items-center justify-center gap-0.5 border-t border-slate-100 pt-2 sm:order-none sm:w-auto sm:justify-start sm:gap-1 sm:border-0 sm:pt-0">
                        {navItems.map(item => (
                            <li key={item.to}>
                                <NavLink
                                    to={item.to}
                                    end={item.to === '/'}
                                    className={({ isActive }) => `rounded-full px-2.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                                        isActive
                                            ? 'bg-violet-50 text-violet-800'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-violet-800'
                                    }`}
                                >
                                    <span className="sm:hidden">{item.mobileLabel}</span>
                                    <span className="hidden sm:inline">{item.label}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {!user ? (
                        <div className="flex items-center gap-2">
                            <Link to="/login">
                                <Button variant="ghost" className="px-2.5 sm:px-4">Log in</Button>
                            </Link>
                            <Link to="/signup">
                                <Button className="rounded-full bg-violet-700 px-4 text-white shadow-md shadow-violet-200 hover:bg-violet-800 sm:px-5">
                                    Sign up
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <Popover>
                            <PopoverTrigger asChild>
                                <button
                                    type="button"
                                    aria-label={`Open ${user.fullname || 'account'} menu`}
                                    className="rounded-full ring-2 ring-violet-100 transition hover:ring-violet-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                                >
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage src={user?.profile?.profilePhoto} alt="" />
                                        <AvatarFallback className="bg-violet-100 font-bold text-violet-800">
                                            {user?.fullname?.slice(0, 1)?.toUpperCase() || <UserRound size={18} />}
                                        </AvatarFallback>
                                    </Avatar>
                                </button>
                            </PopoverTrigger>
                            <PopoverContent align="end" className="w-64 rounded-2xl border border-slate-100 p-3 shadow-xl">
                                <div className="flex items-center gap-3 border-b border-slate-100 px-2 pb-3">
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage src={user?.profile?.profilePhoto} alt="" />
                                        <AvatarFallback className="bg-violet-100 font-bold text-violet-800">
                                            {user?.fullname?.slice(0, 1)?.toUpperCase() || <UserRound size={18} />}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-bold text-slate-900">{user?.fullname}</p>
                                        <p className="truncate text-xs capitalize text-slate-500">{user?.role}</p>
                                    </div>
                                </div>
                                {!isRecruiter && (
                                    <Link
                                        to="/profile"
                                        className="mt-2 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-violet-50 hover:text-violet-800"
                                    >
                                        <UserRound size={16} /> View profile
                                    </Link>
                                )}
                                <Button
                                    variant="ghost"
                                    onClick={logoutHandler}
                                    className="mt-1 w-full justify-start gap-2 rounded-xl px-3 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                                >
                                    <LogOut size={16} /> Log out
                                </Button>
                            </PopoverContent>
                        </Popover>
                    )}
                </div>
            </nav>
        </header>
    )
}

export default Navbar