import { createSlice } from '@reduxjs/toolkit'

const companySlice = createSlice({
    name: 'company',
    initialState: {
        allCompanies: [],
        searchCompanyByText: '',
        singleCompany: null,
    },
    reducers: {
        setAllCompanies: (state, action) => {
            state.allCompanies = action.payload
        },
        setSearchCompanyByText: (state, action) => {
            state.searchCompanyByText = action.payload
        },
        setSingleCompany: (state, action) => {
            state.singleCompany = action.payload
        },
    },
})

export const { setAllCompanies, setSearchCompanyByText, setSingleCompany } = companySlice.actions
export default companySlice.reducer
