import {
  SAMPLE_PERIODS,
  SAMPLE_DAILY_LOGS,
  SAMPLE_PROFILE,
  SAMPLE_SETTINGS
} from '../data/sampleData';

import { calculateCycleStats } from './cycleCalculations';

import {
  fetchPeriodsAPI,
  savePeriodAPI,
  deletePeriodAPI,
  fetchDailyLogsAPI,
  saveDailyLogAPI,
  fetchProfileAPI,
  saveProfileAPI,
  seedDatabaseAPI,
  checkHealth
} from '../services/api';

const KEYS = {
  PERIODS: 'cyclewise_periods',
  DAILY_LOGS: 'cyclewise_daily_logs',
  PROFILE: 'cyclewise_profile',
  SETTINGS: 'cyclewise_settings',
  AUTH: 'cyclewise_auth'
};

// Dispatch custom event when data changes
export const notifyChange = () => {
  window.dispatchEvent(new Event('cyclewise_data_updated'));
};

let lastSaveTime = 0;

/**
 * Get currently logged-in user's email
 */
const getCurrentUserEmail = () => {
  const auth = getAuthSession();
  return auth?.user?.email?.toLowerCase().trim() || null;
};

/**
 * Sync all data from MongoDB into local cache
 */
export const syncFromMongoDB = async () => {
  const syncStartTime = Date.now();
  try {
    const health = await checkHealth();

    if (!health || !health.mongodb || !health.mongodb.connected) {
      return false;
    }

    const userEmail = getCurrentUserEmail();

    if (!userEmail) {
      console.warn('[Sync] No logged-in user');
      return false;
    }

    const [periods, dailyLogs, profile] =
      await Promise.all([
        fetchPeriodsAPI(userEmail).catch(() => null),

        fetchDailyLogsAPI(userEmail).catch(() => null),

        fetchProfileAPI(userEmail).catch(() => null)
      ]);

    // Replace local periods even when MongoDB returns []
    if (Array.isArray(periods)) {
      localStorage.setItem(
        KEYS.PERIODS,
        JSON.stringify(periods)
      );
    }

    // Replace local daily logs, preserving any unsaved local edits if a save occurred during sync
    if (
      dailyLogs &&
      typeof dailyLogs === 'object' &&
      !Array.isArray(dailyLogs)
    ) {
      if (lastSaveTime > syncStartTime) {
        const currentLocal = getDailyLogs();
        const merged = { ...dailyLogs, ...currentLocal };
        localStorage.setItem(
          KEYS.DAILY_LOGS,
          JSON.stringify(merged)
        );
      } else {
        localStorage.setItem(
          KEYS.DAILY_LOGS,
          JSON.stringify(dailyLogs)
        );
      }
    }

    if (profile && profile.name) {
      localStorage.setItem(
        KEYS.PROFILE,
        JSON.stringify(profile)
      );
    }

    if (settings && settings.theme) {
      localStorage.setItem(
        KEYS.SETTINGS,
        JSON.stringify(settings)
      );

      document.documentElement.setAttribute(
        'data-theme',
        settings.theme
      );
    }

    notifyChange();

    return true;
  } catch (err) {
    console.warn(
      '[Sync] Could not sync from MongoDB:',
      err.message
    );

    return false;
  }
};

/**
 * Seed MongoDB with initial sample data
 */
export const seedMongoDBData = async () => {
  try {
    await seedDatabaseAPI();
    await syncFromMongoDB();

    return true;
  } catch (err) {
    console.error('[Seed] Failed to seed MongoDB:', err);
    throw err;
  }
};

/**
 * Initialize storage with sample data if empty
 */
export const initStorageIfEmpty = () => {
  if (!localStorage.getItem(KEYS.PERIODS)) {
    localStorage.setItem(
      KEYS.PERIODS,
      JSON.stringify(SAMPLE_PERIODS)
    );
  }

  if (!localStorage.getItem(KEYS.DAILY_LOGS)) {
    localStorage.setItem(
      KEYS.DAILY_LOGS,
      JSON.stringify(SAMPLE_DAILY_LOGS)
    );
  }

  if (!localStorage.getItem(KEYS.PROFILE)) {
    localStorage.setItem(
      KEYS.PROFILE,
      JSON.stringify(SAMPLE_PROFILE)
    );
  }

  if (!localStorage.getItem(KEYS.SETTINGS)) {
    localStorage.setItem(
      KEYS.SETTINGS,
      JSON.stringify(SAMPLE_SETTINGS)
    );
  }
};

/**
 * Period Records
 */
export const getPeriodRecords = () => {
  initStorageIfEmpty();

  try {
    return (
      JSON.parse(
        localStorage.getItem(KEYS.PERIODS)
      ) || []
    );
  } catch (e) {
    return SAMPLE_PERIODS;
  }
};

export const savePeriodRecord = (record) => {
  lastSaveTime = Date.now();
  const periods = getPeriodRecords();

  let updated;
  let targetRecord = { ...record };

  if (record.id) {
    updated = periods.map((p) =>
      p.id === record.id ? record : p
    );
  } else {
    targetRecord.id = `p-${Date.now()}`;
    updated = [...periods, targetRecord];
  }

  localStorage.setItem(
    KEYS.PERIODS,
    JSON.stringify(updated)
  );

  notifyChange();

  const userEmail = getCurrentUserEmail();

  if (!userEmail) {
    console.warn(
      '[MongoDB] Cannot save period: no logged-in user'
    );

    return updated;
  }

  savePeriodAPI(targetRecord, userEmail)
    .then((serverPeriods) => {
      if (Array.isArray(serverPeriods)) {
        localStorage.setItem(
          KEYS.PERIODS,
          JSON.stringify(serverPeriods)
        );

        notifyChange();
      }
    })
    .catch((err) => {
      console.warn(
        '[MongoDB] Save period offline fallback active:',
        err.message
      );
    });

  return updated;
};

export const deletePeriodRecord = (id) => {
  lastSaveTime = Date.now();
  const periods = getPeriodRecords();

  const updated = periods.filter(
    (p) => p.id !== id
  );

  localStorage.setItem(
    KEYS.PERIODS,
    JSON.stringify(updated)
  );

  notifyChange();

  const userEmail = getCurrentUserEmail();

  if (!userEmail) {
    console.warn(
      '[MongoDB] Cannot delete period: no logged-in user'
    );

    return updated;
  }

  deletePeriodAPI(id, userEmail)
    .then((serverPeriods) => {
      if (Array.isArray(serverPeriods)) {
        localStorage.setItem(
          KEYS.PERIODS,
          JSON.stringify(serverPeriods)
        );

        notifyChange();
      }
    })
    .catch((err) => {
      console.warn(
        '[MongoDB] Delete period offline fallback active:',
        err.message
      );
    });

  return updated;
};

/**
 * Daily Tracking Logs
 */
export const getDailyLogs = () => {
  initStorageIfEmpty();

  try {
    return (
      JSON.parse(
        localStorage.getItem(KEYS.DAILY_LOGS)
      ) || {}
    );
  } catch (e) {
    return SAMPLE_DAILY_LOGS;
  }
};

export const saveDailyLog = (dateKey, logData) => {
  lastSaveTime = Date.now();
  const logs = getDailyLogs();

  const updated = {
    ...logs,
    [dateKey]: logData
  };

  localStorage.setItem(
    KEYS.DAILY_LOGS,
    JSON.stringify(updated)
  );

  notifyChange();

  const userEmail = getCurrentUserEmail();

  if (!userEmail) {
    console.warn(
      '[MongoDB] Cannot save daily log: no logged-in user'
    );

    return updated;
  }

  saveDailyLogAPI(
    dateKey,
    logData,
    userEmail
  )
    .then((serverLogs) => {
      if (
        serverLogs &&
        typeof serverLogs === 'object' &&
        !Array.isArray(serverLogs)
      ) {
        const latestLocal = getDailyLogs();
        const merged = { ...serverLogs, ...latestLocal };
        localStorage.setItem(
          KEYS.DAILY_LOGS,
          JSON.stringify(merged)
        );

        notifyChange();
      }
    })
    .catch((err) => {
      console.warn(
        '[MongoDB] Save daily log offline fallback active:',
        err.message
      );
    });

  return updated;
};

/**
 * Profile & Settings
 */
export const getProfile = () => {
  try {
    const storedProfile =
      localStorage.getItem(KEYS.PROFILE);

    if (!storedProfile) {
      return {};
    }

    return JSON.parse(storedProfile);
  } catch (e) {
    return {};
  }
};

export const saveProfile = (profileData) => {
  const userEmail = getCurrentUserEmail();
  const fullProfile = {
    ...getProfile(),
    ...profileData,
    ...(userEmail ? { email: userEmail } : {})
  };

  localStorage.setItem(
    KEYS.PROFILE,
    JSON.stringify(fullProfile)
  );

  notifyChange();

  if (userEmail) {
    saveProfileAPI(fullProfile)
      .then((serverProfile) => {
        if (serverProfile) {
          localStorage.setItem(
            KEYS.PROFILE,
            JSON.stringify(serverProfile)
          );

          notifyChange();
        }
      })
      .catch((err) => {
        console.warn(
          '[MongoDB] Save profile offline fallback active:',
          err.message
        );
      });
  }
};

export const getSettings = () => {
  try {
    const storedSettings = localStorage.getItem(KEYS.SETTINGS);
    if (storedSettings) {
      return JSON.parse(storedSettings);
    }
  } catch (e) {
    console.warn('[Settings] Failed to parse stored settings:', e);
  }
  return SAMPLE_SETTINGS;
};

export const saveSettings = (settingsData) => {
  const currentSettings = getSettings();
  const newSettings = { ...currentSettings, ...settingsData };
  const theme = newSettings.theme || 'light';
  localStorage.setItem('cyclewise_theme', theme);
  localStorage.setItem(KEYS.SETTINGS, JSON.stringify(newSettings));
  document.documentElement.setAttribute('data-theme', theme);
  notifyChange();
};

/**
 * Data Export & Clear Operations
 */
export const exportDataJSON = () => {
  const data = {
    appName: 'CycleWise',
    exportedAt: new Date().toISOString(),
    profile: getProfile(),
    settings: getSettings(),
    periods: getPeriodRecords(),
    dailyLogs: getDailyLogs()
  };

  const jsonStr = JSON.stringify(
    data,
    null,
    2
  );

  const blob = new Blob(
    [jsonStr],
    { type: 'application/json' }
  );

  const url =
    URL.createObjectURL(blob);

  const link =
    document.createElement('a');

  link.href = url;

  link.download =
    `cyclewise-data-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

export const resetToSampleData = () => {
  localStorage.setItem(
    KEYS.PERIODS,
    JSON.stringify(SAMPLE_PERIODS)
  );

  localStorage.setItem(
    KEYS.DAILY_LOGS,
    JSON.stringify(SAMPLE_DAILY_LOGS)
  );

  localStorage.setItem(
    KEYS.PROFILE,
    JSON.stringify(SAMPLE_PROFILE)
  );

  localStorage.setItem(
    KEYS.SETTINGS,
    JSON.stringify(SAMPLE_SETTINGS)
  );

  document.documentElement.setAttribute(
    'data-theme',
    SAMPLE_SETTINGS.theme
  );

  seedMongoDBData().catch((err) => {
    console.warn(
      '[MongoDB] Seed error:',
      err
    );
  });

  notifyChange();
};

export const clearAllData = () => {
  localStorage.removeItem(
    KEYS.PERIODS
  );

  localStorage.removeItem(
    KEYS.DAILY_LOGS
  );

  localStorage.removeItem(
    KEYS.PROFILE
  );

  localStorage.removeItem(
    KEYS.AUTH
  );

  notifyChange();
};

/**
 * Authentication
 */
export const getAuthSession = () => {
  try {
    const session = JSON.parse(
      localStorage.getItem(KEYS.AUTH)
    );

    if (session) {
      return session;
    }
  } catch (e) {
    console.warn(
      '[Auth] Invalid session'
    );
  }

  return {
    isAuthenticated: false,
    user: null
  };
};

export const loginUser = (
  email,
  password
) => {
  const profile = getProfile();

  const session = {
    isAuthenticated: true,

    user: {
      name:
        profile.name ||
        email.split('@')[0],

      email: email,

      avatar:
        profile.avatar || '🌸'
    }
  };

  localStorage.setItem(
    KEYS.AUTH,
    JSON.stringify(session)
  );

  notifyChange();

  return session;
};

export const registerUser = (
  name,
  email,
  password,
  typicalCycleLength = 28
) => {
  const updatedProfile = {
    ...getProfile(),

    name: name,

    email: email,

    typicalCycleLength:
      Number(typicalCycleLength)
  };

  saveProfile(updatedProfile);

  const session = {
    isAuthenticated: true,

    user: {
      name: name,

      email: email,

      avatar: '🌸'
    }
  };

  localStorage.setItem(
    KEYS.AUTH,
    JSON.stringify(session)
  );

  notifyChange();

  return session;
};

export const logoutUser = () => {
  const session = {
    isAuthenticated: false,
    user: null
  };

  localStorage.setItem(
    KEYS.AUTH,
    JSON.stringify(session)
  );

  notifyChange();

  return session;
};