import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Loader2, X } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const UpdateProfileDialog = ({ open, setOpen }) => {
    const [loading, setLoading] = useState(false);
    const [resumeFile, setResumeFile] = useState(null);
    const [profilePhotoFile, setProfilePhotoFile] = useState(null);
    const [profilePhotoPreview, setProfilePhotoPreview] = useState("");
    const resumeInputRef = useRef(null);
    const profilePhotoInputRef = useRef(null);
    const { user } = useSelector(store => store.auth);

    const [input, setInput] = useState({
        fullname: user?.fullname || "",
        email: user?.email || "",
        phoneNumber: user?.phoneNumber || "",
        bio: user?.profile?.bio || "",
        skills: user?.profile?.skills?.join(", ") || ""
    });
    const dispatch = useDispatch();

    const closeDialog = useCallback(() => {
        setResumeFile(null);
        setProfilePhotoFile(null);
        setProfilePhotoPreview("");
        if (resumeInputRef.current) resumeInputRef.current.value = '';
        if (profilePhotoInputRef.current) profilePhotoInputRef.current.value = '';
        setOpen(false);
    }, [setOpen]);

    useEffect(() => {
        if (!open) return undefined;

        const previousOverflow = document.body.style.overflow;
        const closeOnEscape = (event) => {
            if (event.key === 'Escape' && !loading) closeDialog();
        };

        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', closeOnEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, [closeDialog, loading, open]);

    useEffect(() => {
        return () => {
            if (profilePhotoPreview) URL.revokeObjectURL(profilePhotoPreview);
        };
    }, [profilePhotoPreview]);

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const resumeChangeHandler = (e) => {
        const file = e.target.files?.[0] || null;
        if (file && (file.type !== 'application/pdf' || file.size > 5 * 1024 * 1024)) {
            toast.error('Choose a PDF file that is 5 MB or smaller.');
            e.target.value = '';
            setResumeFile(null);
            return;
        }
        setResumeFile(file);
    }

    const profilePhotoChangeHandler = (e) => {
        const file = e.target.files?.[0] || null;
        if (file && (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024)) {
            toast.error('Choose an image file that is 5 MB or smaller.');
            e.target.value = '';
            setProfilePhotoFile(null);
            setProfilePhotoPreview("");
            return;
        }
        setProfilePhotoFile(file);
        setProfilePhotoPreview(file ? URL.createObjectURL(file) : "");
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const formData = new FormData();
            Object.entries(input).forEach(([key, value]) => formData.append(key, value));
            if (resumeFile) formData.append('resume', resumeFile);
            if (profilePhotoFile) formData.append('profilePhoto', profilePhotoFile);

            const res = await axios.post(`${USER_API_END_POINT}/profile/update`, formData, {
                withCredentials: true
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                setInput({
                    fullname: res.data.user.fullname || "",
                    email: res.data.user.email || "",
                    phoneNumber: res.data.user.phoneNumber || "",
                    bio: res.data.user.profile?.bio || "",
                    skills: res.data.user.profile?.skills?.join(", ") || ""
                });
                setResumeFile(null);
                setProfilePhotoFile(null);
                setProfilePhotoPreview("");
                if (resumeInputRef.current) resumeInputRef.current.value = '';
                if (profilePhotoInputRef.current) profilePhotoInputRef.current.value = '';
                toast.success(res.data.message);
                closeDialog();
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to update your profile. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    if (!open || typeof document === 'undefined') return null;

    return createPortal(
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
            role="presentation"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !loading) closeDialog();
            }}
        >
            <section
                className="my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-white/60 bg-white shadow-2xl shadow-slate-950/30"
                role="dialog"
                aria-modal="true"
                aria-labelledby="update-profile-title"
                aria-describedby="update-profile-description"
            >
                <div className="h-1.5 bg-gradient-to-r from-violet-700 via-indigo-500 to-sky-400" />
                <div className="p-6 sm:p-8">
                    <div className="mb-6 flex items-start justify-between gap-4">
                        <div>
                            <h2 id="update-profile-title" className="text-xl font-semibold text-slate-900">Update Profile</h2>
                            <p id="update-profile-description" className="mt-1 text-sm text-slate-500">
                                Keep your contact details and skills up to date.
                            </p>
                        </div>
                        <button
                            type="button"
                            aria-label="Close dialog"
                            onClick={closeDialog}
                            disabled={loading}
                            className="rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <X size={18} />
                        </button>
                    </div>
                    <form onSubmit={submitHandler}>
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="profilePhoto">Profile picture</Label>
                                <div className="flex items-center gap-4">
                                    <img
                                        src={profilePhotoPreview || user?.profile?.profilePhoto || "https://placehold.co/96x96/e2e8f0/64748b?text=Photo"}
                                        alt="Profile preview"
                                        className="h-16 w-16 rounded-full border border-slate-200 object-cover"
                                    />
                                    <Input
                                        ref={profilePhotoInputRef}
                                        id="profilePhoto"
                                        name="profilePhoto"
                                        type="file"
                                        accept="image/*"
                                        onChange={profilePhotoChangeHandler}
                                        className="rounded-lg"
                                    />
                                </div>
                                <p className="text-xs text-slate-500">
                                    {profilePhotoFile ? `Selected: ${profilePhotoFile.name}` : 'Choose an image to replace your profile picture.'}
                                </p>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="fullname">Full name</Label>
                                <Input
                                    id="fullname"
                                    name="fullname"
                                    type="text"
                                    value={input.fullname}
                                    onChange={changeEventHandler}
                                    className="h-11 rounded-lg"
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={input.email}
                                    onChange={changeEventHandler}
                                    className="h-11 rounded-lg"
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="phoneNumber">Phone number</Label>
                                <Input
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    type="tel"
                                    value={input.phoneNumber}
                                    onChange={changeEventHandler}
                                    className="h-11 rounded-lg"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="bio">Bio</Label>
                                <Input
                                    id="bio"
                                    name="bio"
                                    value={input.bio}
                                    onChange={changeEventHandler}
                                    className="h-11 rounded-lg"
                                    placeholder="A short introduction"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="skills">Skills</Label>
                                <Input
                                    id="skills"
                                    name="skills"
                                    value={input.skills}
                                    onChange={changeEventHandler}
                                    className="h-11 rounded-lg"
                                    placeholder="React, JavaScript, CSS"
                                />
                                <p className="text-xs text-slate-500">Separate each skill with a comma.</p>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="resume">Resume (PDF, max 5 MB)</Label>
                                {user?.profile?.resume && (
                                    <a
                                        href={user.profile.resume}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-sm text-violet-700 hover:underline"
                                    >
                                        Current resume: {user.profile.resumeOriginalname || 'View resume'}
                                    </a>
                                )}
                                <Input
                                    ref={resumeInputRef}
                                    id="resume"
                                    name="file"
                                    type="file"
                                    accept="application/pdf,.pdf"
                                    onChange={resumeChangeHandler}
                                    className="rounded-lg"
                                />
                                <p className="text-xs text-slate-500">
                                    {resumeFile ? `Selected: ${resumeFile.name}` : 'Choose a new PDF to replace your current resume.'}
                                </p>
                            </div>
                        </div>
                        <div className="mt-7 flex justify-end gap-3 border-t border-slate-100 pt-5">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={closeDialog}
                                disabled={loading}
                                className="rounded-lg px-5"
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={loading} className="rounded-lg bg-violet-700 px-5 hover:bg-violet-800">
                                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : "Save changes"}
                            </Button>
                        </div>
                    </form>
                </div>
            </section>
        </div>,
        document.body
    )
}

export default UpdateProfileDialog