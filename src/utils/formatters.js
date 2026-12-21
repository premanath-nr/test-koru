/* global __DEPLOYED_AT__, __BUILD_BRANCH__, __BUILD_COMMIT_ID__, __BUILD_COMMIT_MSG__ */

export function getDeployedAtIso() {
  return typeof __DEPLOYED_AT__ === "string" && __DEPLOYED_AT__ ? __DEPLOYED_AT__ : new Date().toISOString();
}

export function getBuildMeta() {
  return {
    deployedIso: getDeployedAtIso(),
    branch: typeof __BUILD_BRANCH__ === "string" && __BUILD_BRANCH__ ? __BUILD_BRANCH__ : "local",
    commitId: typeof __BUILD_COMMIT_ID__ === "string" && __BUILD_COMMIT_ID__ ? __BUILD_COMMIT_ID__ : "unknown",
    commitMessage:
      typeof __BUILD_COMMIT_MSG__ === "string" && __BUILD_COMMIT_MSG__ ? __BUILD_COMMIT_MSG__ : "No commit message",
  };
}

export function deployedAtLabel(iso = getDeployedAtIso()) {
  const when = new Date(iso).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `${when} IST`;
}

const CURRENCY_LOCALES = {
  USD: "en-US",
  INR: "en-IN",
};

export function formatCurrency(amount, currency = "USD") {
  const locale = CURRENCY_LOCALES[currency] || "en-US";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const formatINR = (amount) => formatCurrency(amount, "INR");
export const formatUSD = (amount) => formatCurrency(amount, "USD");
