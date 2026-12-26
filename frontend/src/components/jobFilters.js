export const jobFilters = [
    {
        key: 'location',
        filterType: 'Location',
        options: ['Delhi NCR', 'Bangalore', 'Hyderabad', 'Pune', 'Mumbai'],
    },
    {
        key: 'industry',
        filterType: 'Industry',
        options: ['Frontend Developer', 'Backend Developer', 'FullStack Developer'],
    },
    {
        key: 'salary',
        filterType: 'Salary',
        options: [
            { value: '0-3', label: '0–3 LPA', min: 0, max: 3 },
            { value: '3-6', label: '3–6 LPA', min: 3, max: 6 },
            { value: '6+', label: '6+ LPA', min: 6 },
        ],
    },
]
