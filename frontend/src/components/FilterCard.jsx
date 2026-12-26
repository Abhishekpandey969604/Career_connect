import React from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'
import { jobFilters } from './jobFilters'

const FilterCard = ({ filters, onChange }) => {
    const hasActiveFilters = Object.values(filters).some(Boolean)

    return (
        <div className="surface-card w-full p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">Refine your search</h2>
                <button
                    type="button"
                    className="rounded-full px-2 py-1 text-xs font-semibold text-violet-700 transition hover:bg-violet-50 disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-transparent"
                    disabled={!hasActiveFilters}
                    onClick={() => onChange({ location: '', industry: '', salary: '' })}
                >
                    Clear all
                </button>
            </div>
            <div className="mt-5 space-y-5">
                {
                    jobFilters.map((data) => (
                        <fieldset key={data.key}>
                            <legend className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{data.filterType}</legend>
                            <RadioGroup
                                value={filters[data.key]}
                                onValueChange={(value) => onChange({ ...filters, [data.key]: value })}
                            >
                                {data.options.map((option) => {
                                    const value = typeof option === 'string' ? option : option.value
                                    const label = typeof option === 'string' ? option : option.label
                                    const itemId = `${data.key}-${value}`
                                    const checked = filters[data.key] === value

                                    return (
                                        <div key={itemId} className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm transition ${checked ? 'bg-violet-50 font-semibold text-violet-800' : 'text-slate-600 hover:bg-slate-50'}`}>
                                            <RadioGroupItem value={value} id={itemId} />
                                            <Label htmlFor={itemId} className="flex-1 cursor-pointer">{label}</Label>
                                        </div>
                                    )
                                })}
                            </RadioGroup>
                        </fieldset>
                    ))
                }
            </div>
        </div>
    )
}

export default FilterCard