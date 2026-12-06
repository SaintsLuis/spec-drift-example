const DAY = 24 * 60 * 60 * 1000;

// BR-04: return window, counted from delivery
export function canReturn(deliveredAt: Date, now = new Date()): boolean {
  return now.getTime() - deliveredAt.getTime() <= 14 * DAY;
}

// BR-06: restocking fee on opened items
export const RESTOCKING_FEE = 0.15; // 15%
