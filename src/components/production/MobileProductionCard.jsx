import Badge from '../ui/Badge';
import { RISK_STYLES, STAGE_STYLES, STATUS_STYLES, PREP_DAYS } from '../../constants/production';
import { formatDate, formatNumber } from '../../utils/format';
import { getExpectedShipDate, getRiskLevel } from '../../utils/production';

export default function MobileProductionCard({ item, index, total, onMoveUp, onMoveDown, onStageChange }) {
  const risk = getRiskLevel(item);
  const expectedShipDate = getExpectedShipDate(item);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-700">
              {item.sequence}
            </div>
            <div className="text-base font-bold text-slate-800">{item.styleCode}</div>
          </div>
          <div className="mt-1 text-sm text-slate-500">{item.color}</div>
        </div>

        <Badge className={RISK_STYLES[risk]}>{risk}</Badge>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-xs text-slate-400">数量</div>
          <div className="mt-1 font-semibold text-slate-800">{formatNumber(item.quantity)}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-xs text-slate-400">到料日期</div>
          <div className="mt-1 font-semibold text-slate-800">{formatDate(item.materialArrivalDate)}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-xs text-slate-400">线外时间</div>
          <div className="mt-1 font-semibold text-slate-800">{item.outsideDays} 天</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-xs text-slate-400">洗水时间</div>
          <div className="mt-1 font-semibold text-slate-800">
            {item.washEnabled ? `${item.washDays} 天` : '不洗水'}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-xs text-slate-400">预计上线</div>
          <div className="mt-1 font-semibold text-slate-800">{formatDate(item.expectedOnlineDate)}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-xs text-slate-400">预计整理/出货</div>
          <div className="mt-1 font-semibold text-slate-800">{formatDate(expectedShipDate)}</div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
        前置固定 {PREP_DAYS} 天（到料 1 天 + 测试 1 天 + 裁货 1 天）
      </div>

      <div className="mt-3 grid gap-3">
        <div>
          <div className="mb-2 text-xs text-slate-400">当前阶段</div>
          <select
            value={item.currentStage}
            onChange={(e) => onStageChange(item.id, e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-400"
          >
            {Object.keys(STAGE_STYLES).map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge className={STATUS_STYLES[item.status] || STATUS_STYLES.未开始}>{item.status}</Badge>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          onClick={() => onMoveUp(item)}
          disabled={index === 0}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 disabled:opacity-40"
        >
          上移
        </button>
        <button
          onClick={() => onMoveDown(item)}
          disabled={index === total - 1}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 disabled:opacity-40"
        >
          下移
        </button>
      </div>
    </div>
  );
}