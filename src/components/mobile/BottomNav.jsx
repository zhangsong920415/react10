const tabs = [
  { key: 'dashboard', label: '看板', icon: '首页' },
  { key: 'pending', label: '待排', icon: '待办' },
  { key: 'intake', label: '录入', icon: '新增' },
  { key: 'production', label: '排产', icon: '工厂' },
];

export default function BottomNav({ activeTab, onChange }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      <div className="mx-auto w-full max-w-[480px] px-3 pb-3">
        <div className="rounded-[28px] border border-slate-200/80 bg-white/95 p-2 shadow-[0_10px_30px_rgba(15,23,42,0.12)] backdrop-blur">
          <div className="grid grid-cols-4 gap-1">
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => onChange(tab.key)}
                  className={`rounded-2xl px-2 py-2.5 text-center transition ${
                    active ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500'
                  }`}
                >
                  <div className="text-[11px] font-medium opacity-80">{tab.icon}</div>
                  <div className="mt-1 text-xs font-semibold">{tab.label}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}