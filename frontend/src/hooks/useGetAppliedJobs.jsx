import { setAllAppliedJobs } from "@/redux/jobSlice";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

const useGetAppliedJobs = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);

    const loadAppliedJobs = useCallback(async () => {
        try {
            const res = await axios.get(`${APPLICATION_API_END_POINT}/get`, {
                withCredentials: true,
            });

            if (!res.data.success) {
                toast.error(res.data.message || "Unable to load applied jobs. Please try again.");
                return;
            }

            dispatch(setAllAppliedJobs(res.data.application ?? []));
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to load applied jobs. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    const refresh = useCallback(async () => {
        setLoading(true);
        await loadAppliedJobs();
    }, [loadAppliedJobs]);

    useEffect(() => {
        loadAppliedJobs();
    }, [loadAppliedJobs]);

    return { refresh, loading };
};

export default useGetAppliedJobs;