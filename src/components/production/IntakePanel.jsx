import Badge from '../ui/Badge';
import { TODAY, PREP_DAYS } from '../../constants/production';
import { addDays } from '../../utils/production';
import { formatDate } from '../../utils/format';

export default function IntakePanel({ factories, form, setForm, onAdd }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">款式录入页面</h2>
          <p className="mt-1 text-sm text-slate-500">
            新规则：到料 1 天 + 面料测试 1 天 + 裁货 1 天 + 线外天数 = 最早可上线时间；洗水天数决定整理/出货节点。
          </p>
        </div>
        <Badge className="bg-blue-100 text-blue-700 border border-blue-200">已升级前置流程计算</Badge>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">厂名</label>
          <select
            value={form.factory}
            onChange={(e) => setForm((prev) => ({ ...prev, factory: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-400"
          >
            {factories.map((factory) => (
              <option key={factory} value={factory}>
                {factory}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">款式</label>
          <input
            value={form.styleCode}
            onChange={(e) => setForm((prev) => ({ ...prev, styleCode: e.target.value }))}
            placeholder="例如 A105"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">颜色</label>
          <input
            value={form.color}
            onChange={(e) => setForm((prev) => ({ ...prev, color: e.target.value }))}
            placeholder="例如 黑色"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">数量</label>
          <input
            type="number"
            value={form.quantity}
            onChange={(e) => setForm((prev) => ({ ...prev, quantity: e.target.value }))}
            placeholder="例如 500"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">到料日期</label>
          <input
            type="date"
            value={form.materialArrivalDate}
            onChange={(e) => setForm((prev) => ({ ...prev, materialArrivalDate: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">线外天数</label>
          <input
            type="number"
            min="0"
            value={form.outsideDays}
            onChange={(e) => setForm((prev) => ({ ...prev, outsideDays: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">线上天数</label>
          <input
            type="number"
            min="1"
            value={form.lineDays}
            onChange={(e) => setForm((prev) => ({ ...prev, lineDays: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">是否可插单</label>
          <select
            value={form.allowInsert ? '是' : '否'}
            onChange={(e) => setForm((prev) => ({ ...prev, allowInsert: e.target.value === '是' }))}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-400"
          >
            <option value="是">是</option>
            <option value="否">否</option>
          </select>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="mb-3 text-sm font-semibold text-slate-800">洗水设置</div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <label className="flex items-center gap-3">
              <input
                type="radio"
                checked={!form.washEnabled}
                onChange={() => setForm((prev) => ({ ...prev, washEnabled: false }))}
              />
              <span className="text-sm text-slate-700">不洗水</span>
            </label>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3 md:col-span-2">
            <label className="flex items-center gap-3">
              <input
                type="radio"
                checked={form.washEnabled}
                onChange={() => setForm((prev) => ({ ...prev, washEnabled: true }))}
              />
              <span className="text-sm text-slate-700">洗水</span>
            </label>

            <div className="mt-3 flex items-center gap-3">
              <span className="text-sm text-slate-500">洗水天数</span>
              <input
                type="number"
                min="1"
                disabled={!form.washEnabled}
                value={form.washDays}
                onChange={(e) => setForm((prev) => ({ ...prev, washDays: e.target.value }))}
                className="w-32 rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none disabled:bg-slate-100"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="text-xs text-slate-500">到料</div>
            <div className="mt-1 text-lg font-bold text-slate-800">1 天</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="text-xs text-slate-500">面料测试</div>
            <div className="mt-1 text-lg font-bold text-slate-800">1 天</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="text-xs text-slate-500">裁货</div>
            <div className="mt-1 text-lg font-bold text-slate-800">1 天</div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
            <div className="text-xs text-amber-600">线外</div>
            <div className="mt-1 text-lg font-bold text-amber-800">{Number(form.outsideDays || 0)} 天</div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-3">
            <div className="text-xs text-blue-600">最早可上线时间</div>
            <div className="mt-1 text-lg font-bold text-blue-800">
              {formatDate(addDays(form.materialArrivalDate || TODAY, PREP_DAYS + Number(form.outsideDays || 0)))}
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
            <div className="text-xs text-amber-600">上线完成后</div>
            <div className="mt-1 text-lg font-bold text-amber-800">
              {formatDate(
                addDays(
                  addDays(form.materialArrivalDate || TODAY, PREP_DAYS + Number(form.outsideDays || 0)),
                  Number(form.lineDays || 0)
                )
              )}
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
            <div className="text-xs text-emerald-600">预计进入整理 / 出货节点</div>
            <div className="mt-1 text-lg font-bold text-emerald-800">
              {formatDate(
                addDays(
                  addDays(
                    addDays(form.materialArrivalDate || TODAY, PREP_DAYS + Number(form.outsideDays || 0)),
                    Number(form.lineDays || 0)
                  ),
                  form.washEnabled ? Number(form.washDays || 0) : 0
                )
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 text-xs leading-6 text-slate-500">
          说明：最早可上线 = 到料 1 天 + 测试 1 天 + 裁货 1 天 + 线外天数。
        </div>

        <div className="mt-4">
          <button
            onClick={onAdd}
            className="w-full sm:w-auto rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
          >
            录入到待排池
          </button>
        </div>
      </div>
    </div>
  );
}