import Badge from '../ui/Badge';

export default function MobileHeader({ stats, onJump }) {
  return (
    <div className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto w-full max-w-[480px] px-4 pb-4 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-slate-500">
              Mobile Production Planner
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
              生产排期
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              更适合手机现场操作的排产看板，优先处理高风险款、断档线和待排任务。
            </p>
          </div>

          <div className="shrink-0">
            <Badge className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-rose-700">
              高风险 {stats.highRisk}
            </Badge>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            onClick={() => onJump?.('dashboard')}
            className="rounded-3xl bg-slate-900 px-4 py-4 text-left text-white shadow-sm transition active:scale-[0.99]"
          >
            <div className="text-[11px] font-medium text-slate-300">断档预警线</div>
            <div className="mt-1 text-3xl font-bold leading-none">{stats.warningLines}</div>
            <div className="mt-2 text-xs text-slate-300">优先查看衔接风险</div>
          </button>

          <button
            onClick={() => onJump?.('pending')}
            className="rounded-3xl bg-blue-600 px-4 py-4 text-left text-white shadow-sm transition active:scale-[0.99]"
          >
            <div className="text-[11px] font-medium text-blue-100">待排池</div>
            <div className="mt-1 text-3xl font-bold leading-none">{stats.pendingCount}</div>
            <div className="mt-2 text-xs text-blue-100">点击进入待分配任务</div>
          </button>

          <div className="rounded-3xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
            <div className="text-[11px] font-medium text-slate-400">工厂数</div>
            <div className="mt-1 text-3xl font-bold leading-none text-slate-800">
              {stats.factoryCount}
            </div>
            <div className="mt-2 text-xs text-slate-400">当前可见工厂</div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
            <div className="text-[11px] font-medium text-slate-400">进行中</div>
            <div className="mt-1 text-3xl font-bold leading-none text-slate-800">
              {stats.inProgress}
            </div>
            <div className="mt-2 text-xs text-slate-400">正在推进款数</div>
          </div>
        </div>
      </div>
    </div>
  );
}