export function getCookie(name) {
  if (typeof document === "undefined") return "";
  const prefix = `${encodeURIComponent(name)}=`;
  const parts = document.cookie ? document.cookie.split("; ") : [];
  for (const part of parts) {
    if (part.startsWith(prefix)) {
      return decodeURIComponent(part.slice(prefix.length));
    }
  }
  return "";
}

export function setCookie(name, value, days = 180) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

export function deleteCookie(name) {
  if (typeof document === "undefined") return;
  document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}

const CONSENT_KEYS = {
  us: "us_ng_cookie_consent",
};

export function vendorConsentGranted(regionId) {
  const saved = readRegionConsent(CONSENT_KEYS[regionId] || CONSENT_KEYS.us);
  if (!saved?.choices) return false;
  return Boolean(saved.choices.analytics || saved.choices.outreach || saved.choices.marketing);
}

export function readRegionConsent(consentKey) {
  const raw = getCookie(consentKey);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function applyRegionCookies(config, choices) {
  const saved = {};
  for (const item of config.cookies) {
    const enabled = item.required ? true : Boolean(choices[item.id]);
    saved[item.id] = enabled;
    if (enabled) {
      setCookie(item.cookieName, item.defaultValue, item.ttlDays || 180);
    } else {
      deleteCookie(item.cookieName);
    }
  }
  setCookie(config.consentCookieName, JSON.stringify({ choices: saved, updatedAt: new Date().toISOString() }), 180);
  return saved;
}
