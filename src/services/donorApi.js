import api from './api';

function responseData(response) {
  return response.data;
}

function cacheKey(name) {
  return `cc_donor_${name}`;
}

function readCache(name) {
  try {
    const value = localStorage.getItem(cacheKey(name));
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function writeCache(name, value) {
  try {
    localStorage.setItem(cacheKey(name), JSON.stringify(value));
  } catch {
    // Storage may be unavailable in privacy-restricted browser contexts.
  }
}

function isOfflineFailure(error) {
  return !error?.response && (error?.code === 'ECONNABORTED' || error?.code === 'ERR_NETWORK' || error?.message?.includes('Network'));
}

export function developmentDemoEnabled() {
  return import.meta.env.VITE_DONOR_DEMO_MODE === 'true'
    || (import.meta.env.DEV && !import.meta.env.VITE_API_URL);
}

function demoReference(prefix) {
  return `${prefix}-DEMO-${Date.now().toString(36).toUpperCase()}`;
}

function validateDonationPayload(payload) {
  if (!payload.organization_id && !payload.organization_name) {
    throw Object.assign(new Error('Select a beneficiary organization.'), { isValidation: true });
  }
  if (!Number.isFinite(Number(payload.amount_inr)) || Number(payload.amount_inr) <= 0) {
    throw Object.assign(new Error('Enter a valid donation amount greater than ₹0.'), { isValidation: true });
  }
  if (!payload.payment_method) {
    throw Object.assign(new Error('Select a payment method.'), { isValidation: true });
  }
}

function validateResourcePayload(payload) {
  if (!payload.organization_id && !payload.organization_name) {
    throw Object.assign(new Error('Select a beneficiary organization.'), { isValidation: true });
  }
  if (!payload.category) throw Object.assign(new Error('Select a resource category.'), { isValidation: true });
  if (!payload.item_name?.trim()) throw Object.assign(new Error('Enter the item name.'), { isValidation: true });
  if (!Number.isFinite(Number(payload.quantity)) || Number(payload.quantity) <= 0) {
    throw Object.assign(new Error('Enter a valid quantity greater than zero.'), { isValidation: true });
  }
  if (!payload.condition) throw Object.assign(new Error('Select the item condition.'), { isValidation: true });
  if (!payload.fulfillment_method) throw Object.assign(new Error('Choose a pickup or delivery preference.'), { isValidation: true });
}

async function cachedRead(name, request) {
  try {
    const value = await request();
    writeCache(name, value);
    return value;
  } catch (error) {
    if (isOfflineFailure(error)) {
      const cached = readCache(name);
      if (cached !== null) return cached;
    }
    throw error;
  }
}

function responseList(response) {
  const data = responseData(response);
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.donations)) return data.donations;
  if (Array.isArray(data?.opportunities)) return data.opportunities;
  if (Array.isArray(data?.notifications)) return data.notifications;
  throw new Error('The donor service returned an unsupported list response.');
}

export async function fetchDonorDashboard() {
  return cachedRead('dashboard', async () => responseData(await api.get('/donor/dashboard/')));
}

export async function fetchDonations() {
  return cachedRead('donations', async () => responseList(await api.get('/donor/donations/')));
}

export async function fetchOpportunities() {
  return cachedRead('opportunities', async () => responseList(await api.get('/donor/opportunities/')));
}

export async function fetchNotifications() {
  return cachedRead('notifications', async () => responseList(await api.get('/donor/notifications/')));
}

export async function fetchDonorProfile() {
  return cachedRead('profile', async () => responseData(await api.get('/donor/profile/')));
}

export async function createDonation(payload) {
  validateDonationPayload(payload);
  if (developmentDemoEnabled()) {
    return {
      id: demoReference('DON'),
      status: 'development_demo',
      payment_status: 'not_requested',
      demo: true,
    };
  }
  return responseData(await api.post('/donor/donations/', payload));
}

export async function createResourceContribution(payload) {
  validateResourcePayload(payload);
  if (developmentDemoEnabled()) {
    return {
      id: demoReference('RES'),
      status: 'development_demo',
      demo: true,
    };
  }
  return responseData(await api.post('/donor/resources/', payload));
}

export async function updateDonationAction(id, payload) {
  return responseData(await api.post(`/donor/donations/${encodeURIComponent(id)}/actions/`, payload));
}

export async function markNotificationRead(id) {
  return responseData(await api.patch(`/donor/notifications/${encodeURIComponent(id)}/`, { read: true }));
}

export async function updateDonorProfile(payload) {
  const isMultipart = payload instanceof FormData;
  return responseData(await api.patch('/donor/profile/', payload, isMultipart ? {
    headers: { 'Content-Type': 'multipart/form-data' },
  } : undefined));
}

export async function changeDonorPassword(payload) {
  return responseData(await api.post('/donor/profile/change-password/', payload));
}
