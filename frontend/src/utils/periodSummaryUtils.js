import { getDaysDifference, addDaysToDate, formatReadableDate } from './dateUtils.js';

const MOOD_EMOJIS = {
  Happy: '😊',
  Good: '🙂',
  Neutral: '😐',
  Low: '😔',
  Irritated: '😠',
  Tired: '😴',
};

const FLOW_RANK = {
  Heavy: 3,
  Medium: 2,
  Light: 1,
  None: 0,
};

const ENERGY_RANK = {
  High: 3,
  Medium: 2,
  Low: 1,
};

/**
 * Generate full period date array from startDate to endDate
 */
export const getPeriodDateRange = (startDate, endDate) => {
  if (!startDate || !endDate) return [];
  const diff = getDaysDifference(startDate, endDate);
  const dates = [];
  const totalDays = Math.max(1, diff + 1);

  for (let i = 0; i < totalDays; i++) {
    dates.push(addDaysToDate(startDate, i));
  }
  return dates;
};

/**
 * Main Period Summary Analysis Function
 */
export const analyzePeriodSummary = (period, dailyLogs = {}) => {
  if (!period || !period.startDate) return null;

  const startDate = period.startDate;
  const endDate = period.endDate || startDate;
  const periodDates = getPeriodDateRange(startDate, endDate);
  const totalDuration = periodDates.length;

  // Check if period is completed (has an endDate and endDate is <= today)
  const today = new Date().toISOString().slice(0, 10);
  const isCompleted = Boolean(period.endDate && period.endDate <= today);

  // Map each day
  const daysList = periodDates.map((dateKey, index) => {
    const dayNumber = index + 1;
    const log = dailyLogs[dateKey] || null;
    const hasLog = Boolean(
      log &&
        (log.flow !== 'None' ||
          log.mood ||
          (log.symptoms && log.symptoms.length > 0) ||
          log.energy ||
          log.sleep ||
          log.notes)
    );

    return {
      dayNumber,
      dateKey,
      hasLog,
      log: hasLog ? log : null,
    };
  });

  const loggedDays = daysList.filter((d) => d.hasLog);
  const totalLoggedDays = loggedDays.length;
  const logCoverageText = `${totalLoggedDays} of ${totalDuration} days logged`;

  // 1. Flow Analysis
  const flowPattern = daysList.map((d) =>
    d.hasLog && d.log.flow ? d.log.flow : 'Unlogged'
  );
  let maxFlowVal = 0;
  daysList.forEach((d) => {
    if (d.hasLog && d.log.flow) {
      const val = FLOW_RANK[d.log.flow] || 0;
      if (val > maxFlowVal) maxFlowVal = val;
    }
  });

  let heaviestDays = [];
  if (maxFlowVal > 0) {
    heaviestDays = daysList
      .filter((d) => d.hasLog && d.log.flow && FLOW_RANK[d.log.flow] === maxFlowVal)
      .map((d) => d.dayNumber);
  }

  let heaviestFlowText = 'None logged';
  if (heaviestDays.length === 1) {
    heaviestFlowText = `Day ${heaviestDays[0]}`;
  } else if (heaviestDays.length > 1) {
    const minDay = Math.min(...heaviestDays);
    const maxDay = Math.max(...heaviestDays);
    if (maxDay - minDay === heaviestDays.length - 1) {
      heaviestFlowText = `Day ${minDay}–${maxDay}`;
    } else {
      heaviestFlowText = heaviestDays.map((d) => `Day ${d}`).join(', ');
    }
  }

  // 2. Mood Analysis
  const moodPattern = daysList.map((d) => {
    const moodStr = d.hasLog && d.log.mood ? d.log.mood : null;
    return {
      dayNumber: d.dayNumber,
      dateKey: d.dateKey,
      mood: moodStr || 'Unlogged',
      emoji: moodStr ? MOOD_EMOJIS[moodStr] || '😐' : '❓',
    };
  });

  const moodCounts = {};
  loggedDays.forEach((d) => {
    if (d.log.mood) {
      moodCounts[d.log.mood] = (moodCounts[d.log.mood] || 0) + 1;
    }
  });

  let maxMoodCount = 0;
  Object.values(moodCounts).forEach((c) => {
    if (c > maxMoodCount) maxMoodCount = c;
  });

  let mostCommonMoods = [];
  if (maxMoodCount > 0) {
    mostCommonMoods = Object.keys(moodCounts).filter(
      (m) => moodCounts[m] === maxMoodCount
    );
  }
  const mostCommonMoodText =
    mostCommonMoods.length > 0 ? mostCommonMoods.join(', ') : 'None logged';

  // 3. Symptom Analysis
  const symptomCounts = {};
  loggedDays.forEach((d) => {
    if (Array.isArray(d.log.symptoms)) {
      d.log.symptoms.forEach((s) => {
        symptomCounts[s] = (symptomCounts[s] || 0) + 1;
      });
    }
  });

  const symptomList = Object.keys(symptomCounts)
    .map((s) => ({
      symptom: s,
      count: symptomCounts[s],
      percentage: Math.round((symptomCounts[s] / totalDuration) * 100),
    }))
    .sort((a, b) => b.count - a.count);

  const mostFrequentSymptom = symptomList.length > 0 ? symptomList[0] : null;

  // 4. Energy Analysis
  const energyPattern = daysList.map((d) =>
    d.hasLog && d.log.energy ? d.log.energy : 'Unlogged'
  );
  const loggedEnergyDays = daysList.filter((d) => d.hasLog && d.log.energy);

  let energyObservation = null;
  if (loggedEnergyDays.length >= 2) {
    const firstEnergyVal = ENERGY_RANK[loggedEnergyDays[0].log.energy] || 2;
    const lastEnergyVal =
      ENERGY_RANK[loggedEnergyDays[loggedEnergyDays.length - 1].log.energy] || 2;
    if (lastEnergyVal > firstEnergyVal) {
      energyObservation = 'Your energy improved toward the end of your period.';
    } else if (lastEnergyVal < firstEnergyVal) {
      energyObservation = 'Your energy decreased toward the end of your period.';
    } else {
      energyObservation = 'Your energy levels remained steady across logged period days.';
    }
  }

  // 5. Sleep Analysis
  const sleepPattern = daysList.map((d) =>
    d.hasLog && d.log.sleep ? d.log.sleep : 'Unlogged'
  );
  const sleepCounts = {};
  loggedDays.forEach((d) => {
    if (d.log.sleep) {
      sleepCounts[d.log.sleep] = (sleepCounts[d.log.sleep] || 0) + 1;
    }
  });

  let maxSleepCount = 0;
  Object.values(sleepCounts).forEach((c) => {
    if (c > maxSleepCount) maxSleepCount = c;
  });

  let mostCommonSleep = null;
  if (maxSleepCount > 0) {
    const topSleeps = Object.keys(sleepCounts).filter(
      (s) => sleepCounts[s] === maxSleepCount
    );
    mostCommonSleep = topSleeps.join(', ');
  }

  // 6. Period Notes
  const dailyNotesList = daysList
    .filter((d) => d.hasLog && d.log.notes && d.log.notes.trim() !== '')
    .map((d) => ({
      dayNumber: d.dayNumber,
      dateKey: d.dateKey,
      note: d.log.notes.trim(),
    }));

  // 7. "Your Period at a Glance"
  const atAGlance = {
    duration: `${totalDuration} days`,
    loggedDaysText: logCoverageText,
    heaviestFlow: heaviestFlowText,
    mostCommonMood: mostCommonMoodText,
    mostFrequentSymptom: mostFrequentSymptom
      ? `${mostFrequentSymptom.symptom} (${mostFrequentSymptom.count}d)`
      : 'None logged',
    energyTrend:
      loggedEnergyDays.length > 0
        ? `${loggedEnergyDays[0].log.energy} → ${
            loggedEnergyDays[loggedEnergyDays.length - 1].log.energy
          }`
        : 'No data',
    sleepQuality: mostCommonSleep || 'No data',
  };

  // 8. "What Stood Out" (Strict Data Observations Only)
  const whatStoodOut = [];

  if (heaviestFlowText !== 'None logged') {
    whatStoodOut.push(`Your heaviest flow was recorded on ${heaviestFlowText}.`);
  }

  if (mostFrequentSymptom) {
    whatStoodOut.push(
      `${mostFrequentSymptom.symptom} were logged on ${mostFrequentSymptom.count} of ${totalDuration} period days.`
    );
  }

  if (energyObservation) {
    whatStoodOut.push(energyObservation);
  } else if (mostCommonMoodText !== 'None logged') {
    whatStoodOut.push(
      `Your most frequent mood during this period was ${mostCommonMoodText}.`
    );
  }

  if (totalLoggedDays < totalDuration) {
    whatStoodOut.push(
      `Daily logs were recorded for ${totalLoggedDays} out of ${totalDuration} period days.`
    );
  }

  return {
    period,
    startDate,
    endDate,
    totalDuration,
    isCompleted,
    daysList,
    totalLoggedDays,
    logCoverageText,
    flowPattern,
    heaviestFlowText,
    moodPattern,
    mostCommonMoodText,
    symptomList,
    mostFrequentSymptom,
    energyPattern,
    energyObservation,
    sleepPattern,
    mostCommonSleep,
    dailyNotesList,
    atAGlance,
    whatStoodOut,
  };
};

/**
 * Compare multiple periods side by side
 */
export const comparePeriods = (periods = [], dailyLogs = {}, limit = 4) => {
  if (!periods || periods.length === 0) return [];

  // Sort ascending by startDate
  const sorted = [...periods]
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
    .slice(-limit);

  return sorted.map((p) => {
    const summary = analyzePeriodSummary(p, dailyLogs);
    return {
      id: p.id,
      startDate: p.startDate,
      endDate: p.endDate,
      readableDates: `${formatReadableDate(p.startDate, false)} – ${formatReadableDate(
        p.endDate,
        false
      )}`,
      duration: summary
        ? summary.totalDuration
        : getDaysDifference(p.startDate, p.endDate) + 1,
      totalLoggedDays: summary ? summary.totalLoggedDays : 0,
      hasLogs: summary ? summary.totalLoggedDays > 0 : false,
      heaviestFlow: summary ? summary.heaviestFlowText : 'No log data',
      mostCommonMood: summary ? summary.mostCommonMoodText : 'No log data',
      topSymptom:
        summary && summary.mostFrequentSymptom
          ? `${summary.mostFrequentSymptom.symptom} (${summary.mostFrequentSymptom.count}d)`
          : 'None',
      symptoms: summary ? summary.symptomList : [],
    };
  });
};

/**
 * Calculate Long-Term Personal Patterns (requires >= 3 completed periods with daily logs)
 */
export const calculateLongTermPatterns = (periods = [], dailyLogs = {}) => {
  const summaries = periods
    .map((p) => analyzePeriodSummary(p, dailyLogs))
    .filter((s) => s && s.totalLoggedDays > 0);

  if (summaries.length < 3) {
    return {
      hasEnoughData: false,
      requiredCount: 3,
      currentCount: summaries.length,
    };
  }

  // 1. Avg Period Duration
  const totalDuration = summaries.reduce((acc, s) => acc + s.totalDuration, 0);
  const avgDuration = Math.round(totalDuration / summaries.length);

  // 2. Avg Logged Days
  const totalLogged = summaries.reduce((acc, s) => acc + s.totalLoggedDays, 0);
  const avgLoggedDays = Math.round((totalLogged / summaries.length) * 10) / 10;

  // 3. Most Frequent Symptom across all periods
  const globalSymptomCounts = {};
  summaries.forEach((s) => {
    s.symptomList.forEach((sym) => {
      globalSymptomCounts[sym.symptom] =
        (globalSymptomCounts[sym.symptom] || 0) + sym.count;
    });
  });

  let topSymptom = 'None';
  let topSymCount = 0;
  Object.keys(globalSymptomCounts).forEach((sym) => {
    if (globalSymptomCounts[sym] > topSymCount) {
      topSymCount = globalSymptomCounts[sym];
      topSymptom = sym;
    }
  });

  // 4. Most Common Mood
  const globalMoodCounts = {};
  summaries.forEach((s) => {
    s.moodPattern.forEach((m) => {
      if (m.mood && m.mood !== 'Unlogged') {
        globalMoodCounts[m.mood] = (globalMoodCounts[m.mood] || 0) + 1;
      }
    });
  });

  let topMood = 'Good';
  let topMoodCount = 0;
  Object.keys(globalMoodCounts).forEach((m) => {
    if (globalMoodCounts[m] > topMoodCount) {
      topMoodCount = globalMoodCounts[m];
      topMood = m;
    }
  });

  // 5. Typical Heaviest Flow Day
  const heaviestDayCounts = {};
  summaries.forEach((s) => {
    if (s.heaviestFlowText && s.heaviestFlowText !== 'None logged') {
      heaviestDayCounts[s.heaviestFlowText] =
        (heaviestDayCounts[s.heaviestFlowText] || 0) + 1;
    }
  });

  let typicalHeaviestDay = 'Day 2';
  let topHDCount = 0;
  Object.keys(heaviestDayCounts).forEach((hd) => {
    if (heaviestDayCounts[hd] > topHDCount) {
      topHDCount = heaviestDayCounts[hd];
      typicalHeaviestDay = hd;
    }
  });

  return {
    hasEnoughData: true,
    totalAnalyzedPeriods: summaries.length,
    avgDuration,
    avgLoggedDays,
    topSymptom,
    topMood,
    typicalHeaviestDay,
  };
};
