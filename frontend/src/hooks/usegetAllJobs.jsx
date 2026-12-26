import { setAllJobs } from '@/redux/jobSlice'
import { JOB_API_END_POINT } from '@/utils/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'

const useGetAllJobs = () => {
    const dispatch = useDispatch();
    const { searchedQuery } = useSelector(store => store.job);
    useEffect(() => {
        let isCurrentRequest = true

        const fetchAllJobs = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get`, {
                    params: { keyword: searchedQuery },
                    withCredentials: true,
                });
                if (isCurrentRequest && res.data.success) {
                    dispatch(setAllJobs(res.data.jobs));
                }
            } catch (error) {
                if (isCurrentRequest) {
                    toast.error(
                        error.response?.data?.message ||
                        'Unable to load jobs. Please try again.'
                    );
                }
            }
        }
        fetchAllJobs();

        return () => {
            isCurrentRequest = false
        }
    }, [dispatch, searchedQuery])
}

export default useGetAllJobs