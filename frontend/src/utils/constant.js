const configuredApiUrl = import.meta.env.VITE_API_BASE_URL
const browserHost = window.location.hostname
const isLocalHost = browserHost === 'localhost' || browserHost === '127.0.0.1'
const defaultApiUrl = isLocalHost
    ? `http://${browserHost}:3000`
    : 'https://careerportal-backend-mak1.onrender.com'
const API_BASE_URL = configuredApiUrl || defaultApiUrl

export const USER_API_END_POINT = `${API_BASE_URL}/api/v1/user`
export const JOB_API_END_POINT = `${API_BASE_URL}/api/v1/job`
export const COMPANY_API_END_POINT = `${API_BASE_URL}/api/v1/company`
export const APPLICATION_API_END_POINT = `${API_BASE_URL}/api/v1/application`