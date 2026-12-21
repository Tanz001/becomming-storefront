import { apiBase, resolveStoreKey } from './storefront';

const TOKEN_KEY = 'becoming_patient_token';

export interface PatientSession {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  phone: string;
  shippingAddress: string;
  shippingApt: string;
  shippingCity: string;
  shippingState: string;
  shippingZip: string;
  signupSource?: string;
  signupStore?: string;
}

export function getPatientToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setPatientToken(token: string | null) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export function consumePatientHandoff() {
  const hash = window.location.hash.startsWith('#') ? window.location.hash.slice(1) : '';
  const hashParams = new URLSearchParams(hash);
  const queryParams = new URLSearchParams(window.location.search);
  const token = hashParams.get('patient_token') || queryParams.get('patient_token');
  if (!token) return false;
  setPatientToken(token);
  hashParams.delete('patient_token');
  queryParams.delete('patient_token');
  const nextHash = hashParams.toString();
  const nextSearch = queryParams.toString();
  const next = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${nextHash ? `#${nextHash}` : ''}`;
  window.history.replaceState({}, '', next);
  return true;
}

function mainAppBase() {
  return ((import.meta.env.VITE_MAIN_APP_URL as string | undefined) || 'http://localhost:3000').replace(/\/$/, '');
}

export function patientAccountUrl(mode: 'signup' | 'login', returnPath?: string) {
  const { subdomain, host } = resolveStoreKey();
  const qs = new URLSearchParams();
  if (subdomain) qs.set('store', subdomain);
  if (host) qs.set('host', host);
  if (returnPath) {
    const returnUrl = new URL(returnPath, window.location.origin);
    if (subdomain) returnUrl.searchParams.set('store', subdomain);
    qs.set('return', returnUrl.toString());
  }
  const query = qs.toString();
  return `${mainAppBase()}${mode === 'signup' ? '/patient/signup' : '/login'}${query ? `?${query}` : ''}`;
}

export async function fetchPatientSession(): Promise<PatientSession | null> {
  const token = getPatientToken();
  if (!token) return null;
  const res = await fetch(`${apiBase()}/api/v1/patient-portal/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401 || res.status === 403) {
    setPatientToken(null);
    return null;
  }
  const payload = await res.json().catch(() => null);
  if (!res.ok) return null;
  return payload.data as PatientSession;
}
