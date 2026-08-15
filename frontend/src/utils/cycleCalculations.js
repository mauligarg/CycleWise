import { getDaysDifference, addDaysToDate, getTodayKey } from './dateUtils.js';

/**
 * Calculates complete cycle statistics, averages, phase predictions, and estimates.
 * All future predictions are explicitly labeled as estimates.
 */
export const calculateCycleStats = (periods = [], profile = {}) => {
  const defaultCycleLength = profile.typicalCycleLength || 28;
  const defaultPeriodDuration = profile.typicalPeriodDuration || 5;

  if (!periods || periods.length === 0) {
    const today = getTodayKey();
    return {
      hasData: false,
      totalCycles: 0,
      avgCycleLength: defaultCycleLength,
      avgPeriodDuration: defaultPeriodDuration,
      shortestCycle: defaultCycleLength,
      longestCycle: defaultCycleLength,
      currentCycleDay: 1,
      lastPeriodStart: today,
      lastPeriodEnd: addDaysToDate(today, defaultPeriodDuration - 1),
      estimatedNextPeriod: addDaysToDate(today, defaultCycleLength),
      estimatedNextPeriodEnd: addDaysToDate(today, defaultCycleLength + defaultPeriodDuration - 1),
      daysUntilNextPeriod: defaultCycleLength,
      currentPhase: {
        name: 'Follicular',
        displayName: 'Follicular Phase',
        progress: 25,
        description: 'Estrogen rises as your body prepares for ovulation. Energy levels typically increase.'
      },
      cycleHistory: []
    };
  }

  // Sort periods by start date ascending (oldest first)
  const validPeriods = (periods || []).filter(p => p && p.startDate);
  if (validPeriods.length === 0) {
    const today = getTodayKey();
    return {
      hasData: false,
      totalCycles: 0,
      avgCycleLength: defaultCycleLength,
      avgPeriodDuration: defaultPeriodDuration,
      shortestCycle: defaultCycleLength,
      longestCycle: defaultCycleLength,
      currentCycleDay: 1,
      lastPeriodStart: today,
      lastPeriodEnd: addDaysToDate(today, defaultPeriodDuration - 1),
      estimatedNextPeriod: addDaysToDate(today, defaultCycleLength),
      estimatedNextPeriodEnd: addDaysToDate(today, defaultCycleLength + defaultPeriodDuration - 1),
      daysUntilNextPeriod: defaultCycleLength,
      currentPhase: {
        name: 'Follicular',
        displayName: 'Follicular Phase',
        progress: 25,
        description: 'Estrogen rises as your body prepares for ovulation. Energy levels typically increase.'
      },
      cycleHistory: []
    };
  }

  const sorted = [...validPeriods].sort((a, b) => a.startDate.localeCompare(b.startDate));

  // Compute individual cycle history and lengths between consecutive periods
  const cycleHistory = [];
  const cycleLengths = [];
  const periodDurations = [];

  for (let i = 0; i < sorted.length; i++) {
    const p = sorted[i];
    const duration = Math.max(1, getDaysDifference(p.startDate, p.endDate || p.startDate) + 1);
    periodDurations.push(duration);

    let cycleLength = null;
    if (i < sorted.length - 1) {
      const nextP = sorted[i + 1];
      cycleLength = getDaysDifference(p.startDate, nextP.startDate);
      // Filter valid menstrual cycle lengths (18 to 60 days). Intervals < 18 days are mid-cycle logs or spotting.
      if (cycleLength >= 18 && cycleLength <= 60) {
        cycleLengths.push(cycleLength);
      }
    }

    cycleHistory.push({
      ...p,
      cycleNumber: i + 1,
      duration,
      cycleLength
    });
  }

  // Calculate effective cycle length: respect user's profile baseline setting if configured, otherwise calculate historical average
  const userConfiguredCycleLength = Number(profile?.typicalCycleLength);
  const avgCycleLength = (userConfiguredCycleLength && userConfiguredCycleLength >= 18)
    ? userConfiguredCycleLength
    : (cycleLengths.length > 0
        ? Math.round(cycleLengths.reduce((a, b) => a + b, 0) / cycleLengths.length)
        : defaultCycleLength);

  const avgPeriodDuration = periodDurations.length > 0
    ? Math.round(periodDurations.reduce((a, b) => a + b, 0) / periodDurations.length)
    : defaultPeriodDuration;

  const shortestCycle = cycleLengths.length > 0 ? Math.min(...cycleLengths) : avgCycleLength;
  const longestCycle = cycleLengths.length > 0 ? Math.max(...cycleLengths) : avgCycleLength;

  // Most recent period
  const lastPeriod = sorted[sorted.length - 1];
  const today = getTodayKey();
  const daysSinceLastStart = getDaysDifference(lastPeriod.startDate, today);
  const currentCycleDay = Math.max(1, daysSinceLastStart + 1);

  // Predictions (ESTIMATES) - Project forward if estimated date is in the past
  let estimatedNextPeriod = addDaysToDate(lastPeriod.startDate, avgCycleLength);
  while (estimatedNextPeriod < today && avgCycleLength > 0) {
    estimatedNextPeriod = addDaysToDate(estimatedNextPeriod, avgCycleLength);
  }
  const estimatedNextPeriodEnd = addDaysToDate(estimatedNextPeriod, avgPeriodDuration - 1);
  const daysUntilNextPeriod = Math.max(0, getDaysDifference(today, estimatedNextPeriod));

  // Phase Determination
  const ovulationDay = Math.round(avgCycleLength - 14);
  let currentPhase = {
    name: 'Follicular',
    displayName: 'Follicular Phase',
    progress: 50,
    description: 'Estrogen rises as your body prepares for ovulation. Energy levels typically increase.'
  };

  if (currentCycleDay <= avgPeriodDuration) {
    const progress = Math.min(100, Math.max(10, Math.round((currentCycleDay / avgPeriodDuration) * 100)));
    currentPhase = {
      name: 'Menstrual',
      displayName: 'Menstrual Phase',
      progress,
      description: 'The uterine lining sheds. Focus on gentle rest, self-care, and hydration.'
    };
  } else if (currentCycleDay < ovulationDay - 1) {
    const follicularLength = ovulationDay - 1 - avgPeriodDuration;
    const daysIn = currentCycleDay - avgPeriodDuration;
    const progress = Math.min(100, Math.max(10, Math.round((daysIn / (follicularLength || 1)) * 100)));
    currentPhase = {
      name: 'Follicular',
      displayName: 'Follicular Phase',
      progress,
      description: 'Estrogen levels rise as follicles mature. You may feel heightened mental focus and energy.'
    };
  } else if (currentCycleDay >= ovulationDay - 1 && currentCycleDay <= ovulationDay + 2) {
    const progress = Math.min(100, Math.max(10, Math.round(((currentCycleDay - (ovulationDay - 1)) / 4) * 100)));
    currentPhase = {
      name: 'Ovulation',
      displayName: 'Ovulation Phase',
      progress,
      description: 'An egg is released from the ovary. Energy, confidence, and social mood peak during this short window.'
    };
  } else {
    const lutealLength = avgCycleLength - (ovulationDay + 2);
    const daysIn = currentCycleDay - (ovulationDay + 2);
    const progress = Math.min(100, Math.max(10, Math.round((daysIn / (lutealLength || 1)) * 100)));
    currentPhase = {
      name: 'Luteal',
      displayName: 'Luteal Phase',
      progress,
      description: 'Progesterone rises to support potential pregnancy. Lower energy or PMS symptoms may occur.'
    };
  }

  return {
    hasData: true,
    totalCycles: sorted.length,
    avgCycleLength,
    avgPeriodDuration,
    shortestCycle,
    longestCycle,
    currentCycleDay,
    lastPeriodStart: lastPeriod.startDate,
    lastPeriodEnd: lastPeriod.endDate || lastPeriod.startDate,
    estimatedNextPeriod,
    estimatedNextPeriodEnd,
    daysUntilNextPeriod,
    currentPhase,
    cycleHistory: [...cycleHistory].reverse()
  };
};
