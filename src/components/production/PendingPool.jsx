import Badge from '../ui/Badge';
import { formatDate, formatNumber } from '../../utils/format';
import { getEarliestOnlineDate } from '../../utils/production';

export default function PendingPool({ items, factoryConfig, onAssign }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">待排池</h2>
          <p className="mt-1 text-sm text-slate-500">新录入款先放入这里，再指定进入对应工厂的实际生产线或备选池。</p>
        </div>
        <Badge className="bg-slate-100 text-slate-700 border border-slate-200">{items.length} 款待排</Badge>
      </div>

      {items.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
          暂无待排款
        </div>
      ) : (
        <>
          <div className="mt-4 hidden lg:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">厂名</th>
                  <th className="px-4 py-3 text-left font-semibold">款式</th>
                  <th className="px-4 py-3 text-left font-semibold">颜色</th>
                  <th className="px-4 py-3 text-right font-semibold">数量</th>
                  <th className="px-4 py-3 text-left font-semibold">到料日期</th>
                  <th className="px-4 py-3 text-left font-semibold">线外</th>
                  <th className="px-4 py-3 text-left font-semibold">洗水</th>
                  <th className="px-4 py-3 text-left font-semibold">最早可上线</th>
                  <th className="px-4 py-3 text-left font-semibold">分配</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => {
                  const dynamicLines = factoryConfig[item.factory] || [];
                  return (
                    <tr key={item.id} className="border-t border-slate-100">
                      <td className="px-4 py-3">{item.factory}</td>
                      <td className="px-4 py-3 font-semibold text-slate-800">{item.styleCode}</td>
                      <td className="px-4 py-3">{item.color}</td>
                      <td className="px-4 py-3 text-right">{formatNumber(item.quantity)}</td>
                      <td className="px-4 py-3">{formatDate(item.materialArrivalDate)}</td>
                      <td className="px-4 py-3">{item.outsideDays} 天</td>
                      <td className="px-4 py-3">{item.washEnabled ? `${item.washDays} 天` : '不洗水'}</td>
                      <td className="px-4 py-3">{formatDate(getEarliestOnlineDate(item))}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          {dynamicLines.map((line) => (
                            <button
                              key={`${item.id}-${line}`}
                              onClick={() => onAssign(item.id, line)}
                              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs hover:bg-slate-100"
                            >
                              分配{line}
                            </button>
                          ))}
                          <button
                            onClick={() => onAssign(item.id, '备选池')}
                            className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs text-blue-700 hover:bg-blue-100"
                          >
                            放入备选池
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 grid gap-3 lg:hidden">
            {items.map((item) => {
              const dynamicLines = factoryConfig[item.factory] || [];
              return (
                <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-base font-bold text-slate-800">{item.styleCode}</div>
                      <div className="mt-1 text-sm text-slate-500">
                        {item.factory} · {item.color}
                      </div>
                    </div>
                    <Badge className="bg-slate-100 text-slate-700 border border-slate-200">待排</Badge>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-xl bg-white p-3">
                      <div className="text-xs text-slate-400">数量</div>
                      <div className="mt-1 font-semibold text-slate-800">{formatNumber(item.quantity)}</div>
                    </div>
                    <div className="rounded-xl bg-white p-3">
                      <div className="text-xs text-slate-400">到料日期</div>
                      <div className="mt-1 font-semibold text-slate-800">{formatDate(item.materialArrivalDate)}</div>
                    </div>
                    <div className="rounded-xl bg-white p-3">
                      <div className="text-xs text-slate-400">线外</div>
                      <div className="mt-1 font-semibold text-slate-800">{item.outsideDays} 天</div>
                    </div>
                    <div className="rounded-xl bg-white p-3">
                      <div className="text-xs text-slate-400">洗水</div>
                      <div className="mt-1 font-semibold text-slate-800">
                        {item.washEnabled ? `${item.washDays} 天` : '不洗水'}
                      </div>
                    </div>
                    <div className="col-span-2 rounded-xl bg-white p-3">
                      <div className="text-xs text-slate-400">最早可上线</div>
                      <div className="mt-1 font-semibold text-slate-800">{formatDate(getEarliestOnlineDate(item))}</div>
                    </div>
                  </div>

                  <div className="mt-3 grid gap-2">
                    <div className="text-xs text-slate-400">分配到</div>
                    <div className="flex flex-wrap gap-2">
                      {dynamicLines.map((line) => (
                        <button
                          key={`${item.id}-${line}`}
                          onClick={() => onAssign(item.id, line)}
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700"
                        >
                          {line}
                        </button>
                      ))}
                      <button
                        onClick={() => onAssign(item.id, '备选池')}
                        className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700"
                      >
                        备选池
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}