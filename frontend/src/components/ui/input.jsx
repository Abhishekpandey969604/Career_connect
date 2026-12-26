import { cn } from '@/lib/utils'

function Input({ className, type = 'text', ...props }) {
    return (
        <input
            type={type}
            data-slot="input"
            className={cn('w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50', className)}
            {...props}
        />
    )
}

export { Input }