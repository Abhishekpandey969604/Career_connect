import { useEffect } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { toast } from 'sonner'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { setSingleCompany } from '@/redux/companySlice'

const useGetCompanyById = (companyId) => {
    const dispatch = useDispatch()

    useEffect(() => {
        let isCurrentRequest = true

        const fetchCompany = async () => {
            try {
                const res = await axios.get(`${COMPANY_API_END_POINT}/get/${companyId}`, {
                    withCredentials: true,
                })
                if (isCurrentRequest && res.data.success) {
                    dispatch(setSingleCompany(res.data.company))
                }
            } catch (error) {
                if (isCurrentRequest) {
                    toast.error(
                        error.response?.data?.message ||
                        'Unable to load company. Please try again.'
                    )
                }
            }
        }

        if (companyId) {
            fetchCompany()
        }

        return () => {
            isCurrentRequest = false
        }
    }, [dispatch, companyId])
}

export default useGetCompanyById
