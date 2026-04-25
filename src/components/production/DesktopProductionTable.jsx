import Badge from '../ui/Badge';
import { RISK_STYLES, STAGE_STYLES, STATUS_STYLES } from '../../constants/production';
import { formatDate, formatNumber } from '../../utils/format';
import { getExpectedShipDate, getRiskLevel } from '../../utils/production';

export default function DesktopProductionTable({ sortedItems, onMoveUp, onMoveDown, onStageChange }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-4 py-3 text-left font-semibold">顺位</th>
            <th className="px-4 py-3 text-left font-semibold">款号</th>
            <th className="px-4 py-3 text-left font-semibold">颜色</th>
            <th className="px-4 py-3 text-right font-semibold">数量</th>
            <th className="px-4 py-3 text-left font-semibold">到料日期</th>
            <th className="px-4 py-3 text-left font-semibold">当前阶段</th>
            <th className="px-4 py-3 text-left font-semibold">预计上线</th>
            <th className="px-4 py-3 text-left font-semibold">预计整理/出货</th>
            <th className="px-4 py-3 text-left font-semibold">状态</th>
            <th className="px-4 py-3 text-left font-semibold">上线风险</th>
            <th className="px-4 py-3 text-left font-semibold">操作</th>
          </tr>
        </thead>
        <tbody>
          {sortedItems.map((item, index) => {
            const risk = getRiskLevel(item);
            const expectedShipDate = getExpectedShipDate(item);

            return (
              <tr key={item.id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 font-semibold text-slate-700">
                    {item.sequence}
                  </div>
                </td>
                <td className="px-4 py-3 font-semibold text-slate-800">{item.styleCode}</td>
                <td className="px-4 py-3 text-slate-600">{item.color}</td>
                <td className="px-4 py-3 text-right text-slate-700">{formatNumber(item.quantity)}</td>
                <td className="px-4 py-3 text-slate-600">{formatDate(item.materialArrivalDate)}</td>
                <td className="px-4 py-3">
                  <select
                    value={item.currentStage}
                    onChange={(e) => onStageChange(item.id, e.target.value)}
                    className="w-28 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-700 outline-none focus:border-blue-400"
                  >
                    {Object.keys(STAGE_STYLES).map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-slate-600">{formatDate(item.expectedOnlineDate)}</td>
                <td className="px-4 py-3 text-slate-600">{formatDate(expectedShipDate)}</td>
                <td className="px-4 py-3">
                  <Badge className={STATUS_STYLES[item.status] || STATUS_STYLES.未开始}>
                    {item.status}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge className={RISK_STYLES[risk]}>{risk}</Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => onMoveUp(item)}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={index === 0}
                    >
                      上移
                    </button>
                    <button
                      onClick={() => onMoveDown(item)}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={index === sortedItems.length - 1}
                    >
                      下移
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}