import { useState } from 'react'
import NavBar from './shared/NavBar'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen, UserRound } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from './ui/label'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import { useSelector } from 'react-redux'
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs.jsx'

const Profile = () => {
    const { loading: applicationsLoading } = useGetAppliedJobs();
    const [open, setOpen] = useState(false);
    const { user } = useSelector(store => store.auth);
    const skills = user?.profile?.skills ?? [];
    const resume = user?.profile?.resume;

    return (
        <div>
            <NavBar />
            <main className='page-enter mx-auto my-8 max-w-5xl px-4 sm:my-10 sm:px-6'>
            <section className='surface-card overflow-hidden'>
                <div className='h-1.5 bg-gradient-to-r from-violet-700 via-purple-500 to-indigo-400' />
                <div className='p-5 sm:p-8'>
                <div className='flex flex-col justify-between gap-5 sm:flex-row sm:items-center'>
                    <div className='flex items-center gap-4'>
                        <Avatar className="h-24 w-24">
                            <AvatarImage src={user?.profile?.profilePhoto} alt="profile" />
                            <AvatarFallback className="bg-[#6A38C2] text-white">
                                <UserRound size={36} />
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <p className='mb-1 text-xs font-bold uppercase tracking-[0.14em] text-violet-700'>Candidate profile</p>
                            <h1 className='text-2xl font-extrabold tracking-tight text-slate-900'>{user?.fullname}</h1>
                            <p className='mt-1 text-sm leading-6 text-slate-500'>{user?.profile?.bio}</p>
                        </div>
                    </div>
                    <Button onClick={() => setOpen(true)} className="gap-2 self-start rounded-full border-violet-200 px-4 text-violet-800 hover:bg-violet-50 sm:self-auto" variant="outline">
                        <Pen size={16} /> Edit profile
                    </Button>
                </div>
                <div className='my-7 grid gap-3 border-y border-slate-100 py-5 sm:grid-cols-2'>
                    <div className='flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 px-4 py-3'>
                        <Mail className="shrink-0 text-violet-700" size={18} />
                        <span className="truncate text-sm text-slate-700">{user?.email}</span>
                    </div>
                    <div className='flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3'>
                        <Contact className="shrink-0 text-violet-700" size={18} />
                        <span className="text-sm text-slate-700">{user?.phoneNumber || 'Phone not added'}</span>
                    </div>
                </div>
                <div className='my-6'>
                    <h2 className='mb-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-500'>Skills</h2>
                    <div className='flex flex-wrap items-center gap-2'>
                        {
                            skills.length > 0 ? skills.map((item, index) => <Badge key={`${item}-${index}`} className="rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-violet-800">{item}</Badge>) : <span className="text-sm text-slate-400">Add your skills to help employers find you.</span>
                        }
                    </div>
                </div>
                <div className='grid w-full max-w-xl items-center gap-2'>
                    <Label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Resume</Label>
                    {
                        resume ? <a target="_blank" rel="noreferrer" href={resume} className='inline-flex w-fit max-w-full items-center rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-800 hover:bg-violet-100'>{user?.profile?.resumeOriginalname || 'View resume'}</a> : <span className="text-sm text-slate-400">Upload a resume to make applying easier.</span>
                    }
                </div>
                </div>
            </section>
            <section className='surface-card mt-5 p-4 sm:p-6'>
                <div className="mb-4">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-violet-700">Your activity</p>
                    <h2 className='mt-1 text-xl font-extrabold tracking-tight text-slate-900'>Applied jobs</h2>
                </div>
                {/* Applied Job Table   */}
                <AppliedJobTable loading={applicationsLoading} />
            </section>
            </main>
            <UpdateProfileDialog open={open} setOpen={setOpen} />
        </div>
    )
}

export default Profile