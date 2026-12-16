interface StatCardProps {
    title: string;
    value: number;
    color: 'blue' | 'amber' | 'emerald';
}

const colorClasses = {
    blue: 'border-blue-500 text-blue-600',
    amber: 'border-amber-500 text-amber-600',
    emerald: 'border-emerald-500 text-emerald-600',
}

function StatCard({ title, value, color }: StatCardProps) {
    return (
        <div className={`rounded-x1 border-l-4 bg-white p-5 shadow-sm transition hover;shadow-md ${colorClasses[color]}`}>
            <p className="text-sm text-slate-500">{title}</p>
            <p className="mt-1 text-3xl font-bold">{value}</p>
        </div>
    )
}

export default StatCard