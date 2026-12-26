import { useEffect } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { toast } from 'sonner'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { setAllCompanies } from '@/redux/companySlice'

const useGetAllCompanies = () => {
    const dispatch = useDispatch()

    useEffect(() => {
        let isCurrentRequest = true

        const fetchCompanies = async () => {
            try {
                const res = await axios.get(`${COMPANY_API_END_POINT}/get`, {
                    withCredentials: true,
                })
                if (isCurrentRequest && res.data.success) {
                    dispatch(setAllCompanies(res.data.companies))
                }
            } catch (error) {
                if (isCurrentRequest) {
                    toast.error(
                        error.response?.data?.message ||
                        'Unable to load companies. Please try again.'
                    )
                }
            }
        }

        fetchCompanies()
        return () => {
            isCurrentRequest = false
        }
    }, [dispatch])
}

export default useGetAllCompanies
