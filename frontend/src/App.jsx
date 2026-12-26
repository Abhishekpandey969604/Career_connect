import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { createBrowserRouter, Outlet, RouterProvider, useLocation } from 'react-router-dom'
import { setSearchedQuery } from './redux/jobSlice'
import Home from './components/Home'
import Browse from './components/Browse'
import Login from './components/Auth/Login'
import Signup from './components/Auth/Signup'
import Jobs from './components/Jobs'
import Profile from './components/Profile'
import JobDescription from './components/JobDescription'
import Companies from './components/admin/Companies'
import CompanyCreate from './components/admin/CompanyCreate'
import CompanySetUp from './components/admin/CompanySetUp'
import ProtectedRoute from './components/Auth/ProtectedRoute'
import AdminJobs from './components/admin/AdminJobs'
import JobCreate from './components/admin/JobCreate'
import JobApplicants from './components/admin/JobApplicants'

const SearchQueryRouteState = () => {
  const { pathname } = useLocation()
  const dispatch = useDispatch()

  useEffect(() => {
    if (pathname !== '/browse') {
      dispatch(setSearchedQuery(''))
    }
  }, [dispatch, pathname])

  return <Outlet />
}

const appRouter = createBrowserRouter([
  {
    element: <SearchQueryRouteState />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/browse',
        element: <Browse />
      },
      {
        path: '/login',
        element: <Login />
      },
      {
        path: '/signup',
        element: <Signup />
      },
      {
        path: '/jobs',
        element: <Jobs />
      },
      {
        path: '/description/:id',
        element: <JobDescription />
      },
      {
        path: '/profile',
        element: <Profile />
      },
      {
        element: <ProtectedRoute allowRoles={['recruiter']} />,
        children: [
          {
            path: "/admin/companies",
            element: <Companies />
          },
          {
            path: "/admin/companies/create",
            element: <CompanyCreate />
          },
          {
            path: "/admin/companies/:id",
            element: <CompanySetUp />
          }
        ]
      },
      {
        element: <ProtectedRoute allowRoles={['recruiter']} />,
        children: [
          {
            path: "/admin/jobs",
            element: <AdminJobs />
          },
          {
            path: "/admin/jobs/create",
            element: <JobCreate />
          },
          {
            path: "/admin/jobs/:id/applicants",
            element: <JobApplicants />
          }
        ]
      }
    ]
  }
])

function App() {
  return (
    <RouterProvider router={appRouter} />
  )
}

export default App