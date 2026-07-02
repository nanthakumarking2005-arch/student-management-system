export default function StatCard({ label, value, icon: Icon, tone = 'brand' }) {
  const tones = {
    brand: 'bg-blue-50 text-brand dark:bg-blue-950 dark:text-blue-200',
    mint: 'bg-emerald-50 text-mint dark:bg-emerald-950 dark:text-emerald-200',
    coral: 'bg-orange-50 text-coral dark:bg-orange-950 dark:text-orange-200'
  };

  return (
    <div className="panel flex items-center gap-4">
      <div className={`grid size-12 place-items-center rounded-md ${tones[tone]}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
        <p className="text-2xl font-bold">{value ?? 0}</p>
      </div>
    </div>
  );
}
