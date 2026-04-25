import { PREP_DAYS, TODAY } from '../constants/production';

export function diffDays(from, to) {
  const a = new Date(from);
  const b = new Date(to);
  const ms = b.getTime() - a.getTime();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

export function addDays(dateStr, days) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + Number(days || 0));
  return d.toISOString().slice(0, 10);
}

export function getEarliestOnlineDate(item) {
  return addDays(item.materialArrivalDate || TODAY, PREP_DAYS + Number(item.outsideDays || 0));
}

export function getLineFinishDate(item) {
  const online = item.expectedOnlineDate || getEarliestOnlineDate(item);
  return addDays(online, Number(item.lineDays || 0));
}

export function getWashFinishDate(item) {
  const lineFinish = getLineFinishDate(item);
  if (!item.washEnabled) return lineFinish;
  return addDays(lineFinish, Number(item.washDays || 0));
}

export function getExpectedShipDate(item) {
  return getWashFinishDate(item);
}

export function getRemainingOutsideDays(item) {
  const earliestOnline = getEarliestOnlineDate(item);
  const remaining = diffDays(TODAY, earliestOnline);
  if (item.currentStage === '线上' || item.currentStage === '洗水' || item.currentStage === '整理') return 0;
  return Math.max(0, remaining);
}

export function getRiskLevel(item) {
  const remainingOutside = getRemainingOutsideDays(item);
  const targetOnline = item.expectedOnlineDate || getEarliestOnlineDate(item);
  const daysToOnline = diffDays(TODAY, targetOnline);

  if (remainingOutside === 0) return '正常';
  if (remainingOutside > daysToOnline) return '已影响上线';
  if (remainingOutside === daysToOnline) return '高风险';
  if (remainingOutside + 1 >= daysToOnline) return '紧张';
  return '正常';
}

export function recalculateItem(item) {
  const earliestOnline = getEarliestOnlineDate(item);
  const expectedOnlineDate = item.expectedOnlineDate || earliestOnline;
  const expectedShipDate = getExpectedShipDate({ ...item, expectedOnlineDate });

  return {
    ...item,
    expectedOnlineDate,
    expectedShipDate,
    washDays: item.washEnabled ? Number(item.washDays || 0) : 0,
    outsideDays: Number(item.outsideDays || 0),
    lineDays: Number(item.lineDays || 0),
    quantity: Number(item.quantity || 0),
  };
}