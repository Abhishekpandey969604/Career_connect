import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = ({ allowRoles }) => {
    const { user } = useSelector((store) => store.auth)

    if (!user) {
        return <Navigate to="/login" replace />
    }

    if (allowRoles && !allowRoles.includes(user.role)) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}

export default ProtectedRoute
