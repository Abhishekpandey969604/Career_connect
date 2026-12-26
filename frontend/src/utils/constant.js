const configuredApiUrl = import.meta.env.VITE_API_BASE_URL
const browserHost = window.location.hostname
const localApiUrl = browserHost === '127.0.0.1'
    ? 'http://127.0.0.1:8000'
    : 'http://localhost:8000'
const API_BASE_URL = configuredApiUrl || localApiUrl

export const USER_API_END_POINT = `${API_BASE_URL}/api/v1/user`
export const JOB_API_END_POINT = `${API_BASE_URL}/api/v1/job`
export const COMPANY_API_END_POINT = `${API_BASE_URL}/api/v1/company`
export const APPLICATION_API_END_POINT = `${API_BASE_URL}/api/v1/application`