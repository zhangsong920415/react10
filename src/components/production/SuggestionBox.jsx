import Badge from '../ui/Badge';
import { PREP_DAYS } from '../../constants/production';
import { formatDate, formatNumber } from '../../utils/format';
import { getEarliestOnlineDate } from '../../utils/production';

export default function SuggestionBox({ suggestions }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-slate-800">插单推荐短款</div>
        <Badge className="bg-slate-200 text-slate-700 border border-slate-300">
          {suggestions.length} 个候选
        </Badge>
      </div>

      {suggestions.length === 0 ? (
        <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
          暂无可推荐短款
        </div>
      ) : (
        <div className="mt-3 space-y-3">
          {suggestions.map((item) => (
            <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-slate-800">{item.styleCode}</div>
                  <div className="mt-1 text-xs text-slate-500">
                    {item.color} · 数量 {formatNumber(item.quantity)} · 最早可上线 {formatDate(getEarliestOnlineDate(item))}
                  </div>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-200">
                  短款候选
                </Badge>
              </div>
              <div className="mt-2 text-xs text-slate-500">
                前置固定 {PREP_DAYS} 天 · 线外 {item.outsideDays} 天 · 线上 {item.lineDays} 天 · {item.washEnabled ? `洗水 ${item.washDays} 天` : '不洗水'}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}