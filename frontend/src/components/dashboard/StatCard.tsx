type StatCardProps = {
    title: string;
    value: string
}

export default function StatCard(props: StatCardProps) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <p className="text-sm text-slate-500">
                {props.title}
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
                {props.value}
            </h2>
        </div >
    );
}