import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { toast } from 'sonner'
import { JOB_API_END_POINT } from '@/utils/constant'
import { setAllAdminJobs } from '@/redux/jobSlice'

const useGetAllAdminJobs = () => {
    const dispatch = useDispatch()
    const [loading, setLoading] = useState(true)

    const fetchAdminJobs = useCallback(async () => {
        try {
            const response = await axios.get(`${JOB_API_END_POINT}/getAdminJobs`, {
                withCredentials: true,
            })
            if (response.data.success) {
                dispatch(setAllAdminJobs(response.data.jobs ?? []))
            } else {
                toast.error(response.data.message || 'Unable to load admin jobs. Please try again.')
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Unable to load admin jobs. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }, [dispatch])

    const refresh = useCallback(async () => {
        setLoading(true)
        await fetchAdminJobs()
    }, [fetchAdminJobs])

    useEffect(() => {
        fetchAdminJobs()

        const handleWindowFocus = () => {
            fetchAdminJobs()
        }
        window.addEventListener('focus', handleWindowFocus)

        return () => window.removeEventListener('focus', handleWindowFocus)
    }, [fetchAdminJobs])

    return { refresh, loading }
}

export default useGetAllAdminJobs
