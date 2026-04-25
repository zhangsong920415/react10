export default function AppShell({ header, children, bottomNav }) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto w-full max-w-[480px] bg-slate-100 shadow-[0_0_0_1px_rgba(15,23,42,0.04)] sm:min-h-screen">
        {header}
        <main className="px-4 pb-32 pt-4">{children}</main>
      </div>
      {bottomNav}
    </div>
  );
}