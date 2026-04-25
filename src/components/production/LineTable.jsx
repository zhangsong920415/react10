import { useMemo } from 'react';
import WarningBanner from './WarningBanner';
import SuggestionBox from './SuggestionBox';
import Badge from '../ui/Badge';
import DesktopProductionTable from './DesktopProductionTable';
import MobileProductionCard from './MobileProductionCard';
import { TODAY } from '../../constants/production';
import { addDays, diffDays, getEarliestOnlineDate, getRemainingOutsideDays } from '../../utils/production';

export default function LineTable({
  lineName,
  items,
  suggestionPool,
  onMoveUp,
  onMoveDown,
  onStageChange,
}) {
  const sortedItems = [...items].sort((a, b) => a.sequence - b.sequence);
  const currentItem =
    sortedItems.find((item) => item.status === '进行中' || item.currentStage === '线上') || sortedItems[0];
  const nextItem = sortedItems.find((item) => item.sequence === (currentItem?.sequence || 0) + 1);

  const currentEndDate = currentItem ? addDays(TODAY, Number(currentItem.lineDays || 0)) : null;
  const nextEarliestOnline = nextItem ? getEarliestOnlineDate(nextItem) : null;

  let warning = null;
  if (currentItem && nextItem && currentEndDate && nextEarliestOnline) {
    const gapDays = diffDays(currentEndDate, nextEarliestOnline);
    if (gapDays > 0) {
      warning = {
        level: gapDays >= 2 ? '高' : '中',
        gapStart: currentEndDate,
        gapDays,
        nextStyle: nextItem.styleCode,
        nextEarliestOnline,
      };
    }
  }

  const suggestions = useMemo(() => {
    if (!warning) return [];
    return suggestionPool
      .filter((item) => item.allowInsert)
      .filter((item) => getRemainingOutsideDays(item) <= warning.gapDays + 1)
      .filter((item) => Number(item.lineDays || 0) <= 2)
      .sort((a, b) => {
        const aDate = getEarliestOnlineDate(a);
        const bDate = getEarliestOnlineDate(b);
        if (aDate !== bDate) return aDate.localeCompare(bDate);
        return a.quantity - b.quantity;
      })
      .slice(0, 3);
  }, [suggestionPool, warning]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="border-b border-slate-200 bg-slate-50 px-4 py-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <div className="text-lg font-semibold text-slate-800">{lineName}</div>
            <div className="mt-1 text-sm text-slate-500">
              共 {sortedItems.length} 款
              <span className="mx-2 text-slate-300">|</span>
              当前生产：{currentItem?.styleCode || '-'}
              <span className="mx-2 text-slate-300">|</span>
              下一款：{nextItem?.styleCode || '-'}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-slate-100 text-slate-700 border border-slate-200">手机端卡片布局</Badge>
            <Badge className="bg-amber-100 text-amber-700 border border-amber-200">断档预警</Badge>
            <Badge className="bg-blue-100 text-blue-700 border border-blue-200">插单建议</Badge>
          </div>
        </div>
      </div>

      <div className="p-4">
        <WarningBanner warning={warning} />

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <div className="hidden lg:block">
              <DesktopProductionTable
                sortedItems={sortedItems}
                onMoveUp={onMoveUp}
                onMoveDown={onMoveDown}
                onStageChange={onStageChange}
              />
            </div>

            <div className="grid gap-3 lg:hidden">
              {sortedItems.map((item, index) => (
                <MobileProductionCard
                  key={item.id}
                  item={item}
                  index={index}
                  total={sortedItems.length}
                  onMoveUp={onMoveUp}
                  onMoveDown={onMoveDown}
                  onStageChange={onStageChange}
                />
              ))}
            </div>
          </div>

          <SuggestionBox suggestions={suggestions} />
        </div>
      </div>
    </div>
  );
}