/**
 * CycleWise API Client Service for MongoDB Backend
 */

const rawApiUrl = import.meta.env.VITE_API_URL;
const API_BASE = rawApiUrl
  ? (rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl.replace(/\/$/, '')}/api`)
  : '/api';

export const checkHealth = async () => {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    return {
      status: 'offline',
      mongodb: { connected: false, state: 'disconnected', host: '127.0.0.1', dbName: 'cyclewise' },
      error: err.message,
    };
  }
};

export const fetchPeriodsAPI = async (email) => {
  const res = await fetch(
    `${API_BASE}/periods?email=${encodeURIComponent(email)}`
  );

  if (!res.ok) {
    throw new Error('Failed to fetch periods');
  }

  return await res.json();
};

export const savePeriodAPI = async (record, email) => {
  const res = await fetch(`${API_BASE}/periods`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...record,
      email,
    }),
  });

  if (!res.ok) {
    throw new Error('Failed to save period record');
  }

  return await res.json();
};

export const deletePeriodAPI = async (id, email) => {
  const res = await fetch(
    `${API_BASE}/periods/${id}?email=${encodeURIComponent(email)}`,
    {
      method: 'DELETE',
    }
  );

  if (!res.ok) {
    throw new Error('Failed to delete period record');
  }

  return await res.json();
};

export const fetchDailyLogsAPI = async (email) => {
  const res = await fetch(
    `${API_BASE}/daily-logs?email=${encodeURIComponent(email)}`
  );

  if (!res.ok) {
    throw new Error('Failed to fetch daily logs');
  }

  return await res.json();
};

export const saveDailyLogAPI = async (dateKey, logData, email) => {
  const res = await fetch(`${API_BASE}/daily-logs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      dateKey,
      logData,
      email,
    }),
  });

  if (!res.ok) {
    throw new Error('Failed to save daily log');
  }

  return await res.json();
};

export const fetchProfileAPI = async (email) => {
  const res = await fetch(
    `${API_BASE}/profile?email=${encodeURIComponent(email)}`
  );

  if (!res.ok) {
    throw new Error('Failed to fetch profile');
  }

  return await res.json();
};

export const saveProfileAPI = async (profileData) => {
  const res = await fetch(`${API_BASE}/profile`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profileData),
  });
  if (!res.ok) throw new Error('Failed to save profile');
  return await res.json();
};

export const seedDatabaseAPI = async () => {
  const res = await fetch(`${API_BASE}/seed`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to seed MongoDB');
  return await res.json();
};

export const loginAPI = async (email, password) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Login failed');
  }

  return data;
};

export const registerAPI = async (name, email, password, typicalCycleLength) => {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name,
      email,
      password,
      typicalCycleLength,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Registration failed');
  }

  return data;
};
