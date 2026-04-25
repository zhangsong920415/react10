import { formatDate } from '../../utils/format';

export default function WarningBanner({ warning }) {
  if (!warning) return null;

  const levelStyle =
    warning.level === '高'
      ? 'border-red-200 bg-red-50 text-red-700'
      : 'border-amber-200 bg-amber-50 text-amber-700';

  return (
    <div className={`mb-4 rounded-2xl border px-4 py-3 ${levelStyle}`}>
      <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-between">
        <div className="font-semibold">
          {warning.level === '高' ? '断档预警' : '衔接紧张'}
        </div>
        <div className="text-sm">
          预计断档时间：{formatDate(warning.gapStart)}，空档 {warning.gapDays} 天，受影响款：{warning.nextStyle}
        </div>
      </div>
      <div className="mt-1 text-sm opacity-90">
        原因：下一顺位款最早可上线时间为 {formatDate(warning.nextEarliestOnline)}，晚于当前款预计结束时间。
      </div>
    </div>
  );
}