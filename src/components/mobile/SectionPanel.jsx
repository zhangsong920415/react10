export default function SectionPanel({ title, sub, right, children }) {
  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.05)]">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[17px] font-bold tracking-tight text-slate-900">{title}</h2>
          {sub ? <p className="mt-1 text-sm leading-6 text-slate-500">{sub}</p> : null}
        </div>
        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
      {children}
    </section>
  );
}