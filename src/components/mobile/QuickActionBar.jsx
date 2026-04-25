export default function QuickActionBar({ onChangeTab }) {
  const actions = [
    { key: 'pending', label: '处理待排', hint: '先分配任务' },
    { key: 'intake', label: '新增录入', hint: '快速建款' },
    { key: 'production', label: '查看排产', hint: '进入线体' },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {actions.map((item) => (
        <button
          key={item.key}
          onClick={() => onChangeTab(item.key)}
          className="rounded-3xl border border-slate-200 bg-slate-50 px-3 py-4 text-left transition active:scale-[0.99]"
        >
          <div className="text-sm font-semibold text-slate-800">{item.label}</div>
          <div className="mt-1 text-xs text-slate-500">{item.hint}</div>
        </button>
      ))}
    </div>
  );
}