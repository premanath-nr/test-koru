import { vendorConsentGranted } from "../utils/cookies.js";

// Scanner fixtures. Versions change by page path. Libraries use real old CDN releases.
// Marketing pixels use legacy version tokens in the request URL.

const LIB_SETS = [
  [
    ["jquery", "https://code.jquery.com/jquery-1.12.4.min.js"],
    ["lodash", "https://cdn.jsdelivr.net/npm/lodash@4.17.11/lodash.min.js"],
    ["matomo", "https://cdn.jsdelivr.net/npm/matomo-tracker@1.10.1/matomo.js"],
  ],
  [
    ["jquery", "https://code.jquery.com/jquery-2.2.4.min.js"],
    ["lodash", "https://cdn.jsdelivr.net/npm/lodash@4.17.15/lodash.min.js"],
    ["bootstrap", "https://cdn.jsdelivr.net/npm/bootstrap@3.4.1/dist/js/bootstrap.min.js"],
  ],
  [
    ["jquery", "https://code.jquery.com/jquery-3.4.1.min.js"],
    ["lodash", "https://cdn.jsdelivr.net/npm/lodash@4.17.19/lodash.min.js"],
    ["angular", "https://ajax.googleapis.com/ajax/libs/angularjs/1.6.9/angular.min.js"],
  ],
  [
    ["jquery", "https://cdnjs.cloudflare.com/ajax/libs/jquery/1.11.3/jquery.min.js"],
    ["sentry", "https://browser.sentry-cdn.com/6.19.7/bundle.min.js"],
    ["bootstrap", "https://cdn.jsdelivr.net/npm/bootstrap@4.1.3/dist/js/bootstrap.min.js"],
  ],
];

const MARKETING = [
  ["openx", (v) => `https://us-u.openx.net/w/1.0/pd?plm=6&ph=northgate&v=${v}`, ["1.0", "1.2", "2.8.10"]],
  ["openx-sync", (v) => `https://us-u.openx.net/w/1.0/rc?ts=1&v=${v}`, ["1.0", "1.2", "2.8.10"]],
  ["facebook-pixel", (v) => `https://www.facebook.com/tr?id=100000000000001&ev=PageView&noscript=1&v=${v}`, ["2.9.33", "2.8.0", "2.7.12"]],
  ["google-ads", (v) => `https://www.googleadservices.com/pagead/conversion/AW-987654321/?label=northgate_${v}&guid=ON&script=0&v=${v}`, ["1.48.0", "1.42.3", "1.35.2"]],
  ["bing-ads", (v) => `https://bat.bing.com/action/0?ti=1&Ver=${v}&evt=pageLoad`, ["2.0.8", "1.8.1", "1.5.4"]],
  ["tiktok", (v) => `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=DEMO&context.library.version=${v}`, ["2.2.1", "1.19.0", "1.12.4"]],
  ["amazon-ad-tag", (v) => `https://s.amazon-adsystem.com/iu3?d=forester-did&ex-fargs=&v=${v}`, ["5.4.3", "4.9.1", "3.8.0"]],
  ["linkedin-conversion", (v) => `https://px.ads.linkedin.com/collect/?pid=1&fmt=gif&v=${v}`, ["1.0.7", "0.9.2", "0.6.1"]],
  ["criteo-onetag", (v) => `https://sslwidget.criteo.com/event?a=1&v=${v}&p=page`, ["5.11.0", "4.8.2", "3.6.1"]],
  ["the-trade-desk", (v) => `https://insight.adsrvr.org/track/pxl/?adv=demo&ct=0&fmt=3&v=${v}`, ["1.9.0", "1.4.2", "1.1.0"]],
  ["twitter-conversion", (v) => `https://t.co/i/adsct?txn_id=demo&p_id=Twitter&tw_sale_amount=0&v=${v}`, ["1.6.0", "1.3.2", "1.0.1"]],
  ["pinterest-conversion", (v) => `https://ct.pinterest.com/v3/?tid=demo&event=pagevisit&v=${v}`, ["3.2.0", "2.8.1", "2.1.4"]],
  ["snapchat", (v) => `https://tr.snapchat.com/p?pid=demo&ev=PAGE_VIEW&v=${v}`, ["2.4.0", "1.9.5", "1.3.0"]],
  ["reddit-pixel", (v) => `https://alb.reddit.com/rp.gif?id=t2_demo&event=PageVisit&v=${v}`, ["1.8.0", "1.4.2", "1.0.6"]],
  ["adobe-target", (v) => `https://korutest.tt.omtrdc.net/m2/korutest/mbox/json?mbox=target-global-mbox&version=${v}`, ["2.11.4", "2.6.1", "1.8.0"]],
  ["comscore", (v) => `https://sb.scorecardresearch.com/b?c1=2&c2=1&cv=3.1&cj=1&v=${v}`, ["7.5.0", "6.2.1", "5.1.0"]],
  ["hubspot", (v) => `https://js.hs-analytics.net/analytics/${v}/1.js`, ["8.8.0", "7.14.0", "6.5.1"]],
  ["360-yield-pixel", (v) => `https://ad.360yield.com/server_match?partner_id=1&v=${v}`, ["1.6.2", "1.3.0", "0.9.4"]],
  ["accessibility-server-widget", (v) => `https://cdn.accessibilityserver.com/widget/${v}/widget.js`, ["2.4.1", "1.8.0", "1.2.3"]],
  ["addthis", (v) => `https://s7.addthis.com/js/${v}/addthis_widget.js`, ["300", "250", "202"]],
  ["adelphic-universal-pixel", (v) => `https://pixel.adelphic.net/pixel?id=demo&v=${v}`, ["2.1.0", "1.7.4", "1.2.1"]],
  ["adentifi-pixel", (v) => `https://px.adentifi.com/Pixels?id=demo&v=${v}`, ["3.2.0", "2.4.1", "1.5.0"]],
  ["adform", (v) => `https://track.adform.net/Serving/TrackPoint/?pm=1234567&ADFPageName=en-us&ADFdivider=%7C&v=${v}`, ["1.9.0", "1.4.2", "1.1.0"]],
  ["adform-cookie-match", (v) => `https://track.adform.net/serving/cookie/match?party=1&v=${v}`, ["1.8.1", "1.3.0", "0.9.2"]],
  ["adform-pixel", (v) => `https://s1.adform.net/banners/scripts/adx.js?v=${v}`, ["2.0.4", "1.6.1", "1.2.0"]],
  ["adform-trackpoint", (v) => `https://track.adform.net/Serving/TrackPoint/?pm=1234567&ADFPageName=en-us&ADFdivider=%7C&tp=1&v=${v}`, ["1.5.3", "1.2.0", "0.8.1"]],
  ["adition-cookie-matching", (v) => `https://track.adition.com/match?v=${v}`, ["2.3.0", "1.9.1", "1.4.0"]],
  ["adobe-advertising-conversion", (v) => `https://pixel.everesttech.net/conversion?pid=demo&v=${v}`, ["3.4.1", "2.8.0", "2.1.5"]],
  ["adobe-advertising-rtd-tm", (v) => `https://cm.everesttech.net/cm?pid=demo&v=${v}`, ["2.6.0", "2.1.3", "1.7.0"]],
  ["adsafe-protected", (v) => `https://pixel.adsafeprotected.com/rjss/st/${v}/demo/skeleton.js`, ["3.1.0", "2.5.2", "1.9.0"]],
  ["adsafe-skeleton", (v) => `https://static.adsafeprotected.com/skeleton.js?v=${v}`, ["2.2.1", "1.8.0", "1.3.4"]],
  ["adsafe-verification-pixel", (v) => `https://pixel.adsafeprotected.com/rfw/st/demo/skeleton.gif?v=${v}`, ["1.4.0", "1.1.2", "0.9.1"]],
  ["adscores", (v) => `https://aa.agkn.com/adscores/g.pixel?v=${v}`, ["2.0.0", "1.5.1", "1.1.0"]],
  ["reddit-ads-pixel", (v) => `https://alb.reddit.com/rp.gif?id=t2_demo2&event=PageVisit&v=${v}`, ["1.7.0", "1.3.2", "1.0.4"]],
  ["ad-traffic-quality", (v) => `https://pagead2.googlesyndication.com/pagead/gen_204?id=atq&v=${v}`, ["2.8.0", "2.1.4", "1.6.0"]],
  ["adxcel", (v) => `https://px.adxcel.com/pixel?id=demo&v=${v}`, ["1.9.2", "1.4.0", "1.0.5"]],
  ["affilired-tracking", (v) => `https://scripts.affilired.com/track.js?v=${v}`, ["3.0.1", "2.2.0", "1.6.4"]],
  ["aggregate-knowledge-pixel", (v) => `https://d.agkn.com/pixel/demo?v=${v}`, ["2.4.0", "1.8.3", "1.2.1"]],
  ["airpr", (v) => `https://analytics.airpr.com/t.js?v=${v}`, ["1.5.0", "1.2.1", "0.9.0"]],
  ["altru-labs-widget", (v) => `https://cdn.altrulabs.com/widget/${v}/widget.js`, ["2.1.0", "1.6.2", "1.1.0"]],
  ["amazon-advertising-conversion", (v) => `https://s.amazon-adsystem.com/iu3?d=amazon-advertising&pid=demo&v=${v}`, ["5.2.1", "4.6.0", "3.5.2"]],
  ["amazon-advertising-system", (v) => `https://aax.amazon-adsystem.com/e/dtb/bid?src=demo&v=${v}`, ["4.1.0", "3.4.2", "2.8.1"]],
];

const ANALYTICS = [
  ["ga4", (v) => `https://www.google-analytics.com/g/collect?v=2&tid=G-DEMO123&en=page_view&seg=1&lib=${v}`, ["2.9.4", "2.6.1", "2.2.0"]],
  ["gtm", (v) => `https://www.googletagmanager.com/gtag/js?id=G-NORTHGATE1&l=dataLayer&v=${v}`, ["4.8.0", "3.9.2", "2.5.1"]],
  ["adobe-analytics", (v) => `https://korutest.sc.omtrdc.net/b/ss/korutest/1/JS-${v}/s000000000?AQB=1&ndh=1&pe=lnk_o&pev2=page&pageName=home&mid=12345678901234567890123456789012345678`, ["2.22.4", "2.17.0", "1.8.1"]],
  ["hotjar", (v) => `https://static.hotjar.com/c/hotjar-${v}.js?sv=${v}`, ["6.1.0", "5.4.2", "4.9.1"]],
  ["microsoft-clarity", (v) => `https://www.clarity.ms/tag/demo?v=${v}`, ["0.8.5", "0.7.2", "0.6.1"]],
  ["mixpanel", (v) => `https://api.mixpanel.com/track/?ip=1&img=1&v=${v}&data=e30`, ["2.48.1", "2.40.0", "2.22.4"]],
  ["segment", (v) => `https://cdn.segment.com/analytics.js/v1/demo/analytics.min.js?v=${v}`, ["4.16.2", "4.1.8", "3.11.0"]],
  ["amplitude", (v) => `https://cdn.amplitude.com/libs/amplitude-${v}-min.gz.js`, ["8.21.0", "8.5.0", "7.2.1"]],
  ["heap", (v) => `https://heapanalytics.com/h?a=demo&v=${v}`, ["5.4.0", "4.9.1", "4.1.2"]],
  ["fullstory", (v) => `https://edge.fullstory.com/s/fs.js?v=${v}`, ["1.7.2", "1.5.0", "1.3.4"]],
  ["contentsquare", (v) => `https://t.contentsquare.net/uxa/demo.js?v=${v}`, ["1.12.0", "1.8.3", "1.4.1"]],
  ["snowplow", (v) => `https://com-snowplowanalytics-prod1.collector.snplow.net/i?e=pv&tv=js-${v}&aid=demo`, ["3.15.0", "3.8.0", "2.18.2"]],
  ["posthog", (v) => `https://us.i.posthog.com/e/?ip=1&v=${v}&ver=${v}`, ["1.96.1", "1.74.0", "1.40.2"]],
  ["plausible", (v) => `https://plausible.io/api/event?n=pageview&u=https%3A%2F%2Flocalhost&v=${v}`, ["2.1.0", "1.5.4", "1.2.0"]],
  ["quantcast", (v) => `https://pixel.quantserve.com/pixel?a=demo&v=${v}`, ["2.3.0", "1.9.1", "1.4.0"]],
  ["chartbeat", (v) => `https://ping.chartbeat.net/ping?h=localhost&p=/&v=${v}`, ["2.4.1", "1.8.0", "1.2.3"]],
];

// US-market pharma stack. Same vendors on both regions; payload fields change.
const PHARMA = [
  ["adobe-launch", (v) => `https://assets.adobedtm.com/launch-${v}.min.js`, ["2.9.0", "2.4.1", "1.8.3"]],
  ["cm360-floodlight", (v) => `https://ad.doubleclick.net/ddm/activity/src=1000;type=pharma;cat=page;dc_lat=;dc_rdid=;tag_for_child_directed_treatment=;tfua=;npa=;gdpr=;ord=1;v=${v}`, ["9.4.1", "8.2.0", "7.6.3"]],
  ["dv360", (v) => `https://googleads.g.doubleclick.net/pagead/conversion/AW-987654321/?label=dv360_${v}&guid=ON&script=0&v=${v}`, ["4.2.0", "3.8.1", "3.1.4"]],
  ["deepintent", (v) => `https://match.deepintent.com/pixel?id=demo&v=${v}`, ["2.6.0", "2.1.3", "1.7.0"]],
  ["pulsepoint", (v) => `https://bh.contextweb.com/bh/rtset?pid=demo&v=${v}`, ["3.1.2", "2.5.0", "1.9.4"]],
  ["veeva-crossix", (v) => `https://pixel.crossix.com/collect?cid=demo&v=${v}`, ["1.8.0", "1.4.2", "1.1.0"]],
  ["lasso-health", (v) => `https://trc.lhmos.com/conv?id=demo&v=${v}`, ["2.3.1", "1.9.0", "1.4.5"]],
  ["doceree", (v) => `https://tags.doceree.com/pixel?id=demo&v=${v}`, ["1.6.0", "1.2.4", "0.9.1"]],
  ["medscape", (v) => `https://pixel.medscape.com/event?id=demo&v=${v}`, ["3.0.2", "2.4.0", "1.8.1"]],
  ["doximity", (v) => `https://t.doximity.com/pixel?id=demo&v=${v}`, ["2.2.0", "1.7.3", "1.3.0"]],
  ["tealium", (v) => `https://tags.tiqcdn.com/utag/pharma/main/${v}/utag.js`, ["4.50.0", "4.42.1", "4.28.0"]],
  ["marketo", (v) => `https://munchkin.marketo.net/munchkin.js?v=${v}`, ["162", "159", "155"]],
  ["onetrust", (v) => `https://cdn.cookielaw.org/scripttemplates/otSDKStub.js?v=${v}`, ["202403.1.0", "202308.2.0", "202211.1.0"]],
  ["qualtrics", (v) => `https://zn.qualtrics.com/t.js?v=${v}`, ["1.4.0", "1.2.1", "1.0.3"]],
  ["liveramp", (v) => `https://idsync.rlcdn.com/1.gif?partner_uid=demo&v=${v}`, ["2.0.1", "1.6.0", "1.2.2"]],
  ["swoop", (v) => `https://pixel.swoop.com/e?id=demo&v=${v}`, ["1.5.0", "1.2.0", "0.9.3"]],
];

const VENDORS = [...MARKETING, ...ANALYTICS, ...PHARMA];

// These hosts do not resolve or return 4xx for a demo id. Keep them in the
// evidence table, but do not send the request again.
const OFFLINE = new Set([
  "accessibility-server-widget",
  "addthis",
  "adelphic-universal-pixel",
  "adentifi-pixel",
  "adition-cookie-matching",
  "adsafe-protected",
  "adsafe-skeleton",
  "adsafe-verification-pixel",
  "adscores",
  "adxcel",
  "affilired-tracking",
  "airpr",
  "altru-labs-widget",
  "pinterest-conversion",
  "segment",
  "contentsquare",
  "snowplow",
  "posthog",
  "adobe-launch",
  "veeva-crossix",
  "doceree",
  "medscape",
  "qualtrics",
  "swoop",
  "matomo",
]);

const recent = new Map();

function once(key) {
  const now = Date.now();
  if (now - (recent.get(key) || 0) < 800) return false;
  recent.set(key, now);
  return true;
}

function pageIndex(pathname) {
  let n = 0;
  for (let i = 0; i < pathname.length; i += 1) n = (n + pathname.charCodeAt(i)) % 97;
  return n;
}

function pushLayer(payload) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ ...payload, ts: Date.now() });
}

function pixel(url) {
  const img = new Image();
  img.referrerPolicy = "no-referrer";
  img.src = url;
}

function scriptOnce(name, url) {
  const id = `ais-tag-${name}`;
  const existing = document.getElementById(id);
  if (existing) {
    if (existing.src === url) return;
    existing.remove();
  }
  const el = document.createElement("script");
  el.id = id;
  el.async = true;
  el.src = url;
  document.head.appendChild(el);
}

function versionInUrl(url) {
  const match = url.match(/(\d+\.\d+\.\d+)/);
  return match ? match[1] : "unknown";
}

function logPageTags(pathname, rows) {
  const versions = {};
  for (const row of rows) versions[`${row.tag} (${row.event || "load"})`] = row.version;
  window.__aisTagEvidence = { page: pathname, rows, versions };
  console.group(`[metrics] ${pathname} — ${rows.length} tags`);
  console.info("Versions on this page:", versions);
  for (const row of rows) {
    console.info(`${row.kind} | ${row.tag} | version ${row.version} | ${row.event || "load"} | ${row.versionCheck}`);
  }
  console.table(rows);
  console.groupEnd();
}

function pageEvents(pathname) {
  if (/appoint|register|contact|distributor/.test(pathname)) return ["form_view", "lead_start"];
  if (/product|catalogue|doctor/.test(pathname)) return ["product_view", "hcp_profile_view"];
  if (/research|quality|service|department/.test(pathname)) return ["content_view", "indication_view"];
  return ["page_view", "brand_impression"];
}

function pharmaContext(pathname, regionId) {
  const us = regionId === "us";
  return {
    market: us ? "US" : "IN",
    brand: us ? "northgate" : "brightleaf",
    audience: us ? "patient" : "hcp",
    currency: us ? "USD" : "INR",
    ta: us ? "cardiology" : "endocrinology",
    locale: "en-us",
    page: pathname,
  };
}

function withPayload(url, eventName, ctx) {
  const joiner = url.includes("?") ? "&" : "?";
  const pageName = (ctx.page || "/").replace(/^\/+|\/+$/g, "") || "home";
  const query = new URLSearchParams({
    evt: eventName,
    brand: ctx.brand,
    market: ctx.market,
    aud: ctx.audience,
    ta: ctx.ta,
    cur: ctx.currency,
    locale: ctx.locale,
    page: ctx.page,
    pageName,
    mid: "12345678901234567890123456789012345678",
    pev2: eventName || "page",
    label: ctx.brand ? `${ctx.brand}_conv` : "northgate_conv",
  });
  let next = `${url}${joiner}${query.toString()}`;
  if (!/\/pagead\/conversion\/[^/?]+/.test(next) && /googleadservices|doubleclick/.test(next)) {
    next = next.replace("/pagead/conversion/", "/pagead/conversion/AW-987654321/");
  }
  return next;
}

function tagKind(name) {
  if (PHARMA.some(([pharmaName]) => pharmaName === name)) return "pharma";
  if (ANALYTICS.some(([analyticsName]) => analyticsName === name)) return "analytics";
  return "vendor";
}

function marketingUrls(pathname, eventName, regionId = "us") {
  const index = pageIndex(pathname);
  const ctx = pharmaContext(pathname, regionId);
  return VENDORS.map(([name, build, versions]) => {
    const version = versions[index % versions.length];
    const kind = tagKind(name);
    return [name, version, withPayload(build(version), eventName, ctx), kind, eventName];
  });
}

export function pageTagVersions(pathname, regionId = "us") {
  const index = pageIndex(pathname);
  const libs = LIB_SETS[index % LIB_SETS.length].map(([name, url]) => ({
    tag: name,
    version: versionInUrl(url),
    kind: "library",
  }));
  const [primaryEvent] = pageEvents(pathname);
  const vendors = marketingUrls(pathname, primaryEvent, regionId).map(([name, version, , kind]) => ({
    tag: name,
    version,
    kind,
  }));
  return [...libs, ...vendors];
}

export function firePageTags(pathname, regionId) {
  const first = once(`page:${regionId}:${pathname}`);
  const allowVendors = vendorConsentGranted(regionId);
  if (!first && !allowVendors) return;
  if (!first && allowVendors && !once(`vendors:${regionId}:${pathname}`)) return;
  const index = pageIndex(pathname);
  const libs = LIB_SETS[index % LIB_SETS.length];
  const rows = [];
  for (const [name, url] of first ? libs : []) {
    const version = versionInUrl(url);
    if (!OFFLINE.has(name)) scriptOnce(name, url);
    pushLayer({ event: "library_tag", tag: name, version, url, page: pathname, region: regionId });
    rows.push({
      tag: name,
      version,
      kind: "library",
      versionCheck: "yes — release on the CDN URL",
    });
  }
  const [primaryEvent] = pageEvents(pathname);
  const vendorsOnly = !first;
  for (const [name, version, url, kind, event] of marketingUrls(pathname, primaryEvent, regionId)) {
    const marketing = kind === "vendor" || kind === "pharma";
    if (vendorsOnly && !marketing) continue;
    if (marketing && !allowVendors) continue;
    if (!OFFLINE.has(name)) pixel(url);
    pushLayer({ event, tag: name, version, kind, ...pharmaContext(pathname, regionId) });
    rows.push({
      tag: name,
      version,
      kind,
      event,
      market: regionId === "us" ? "US" : "IN",
      versionCheck: name.startsWith("openx")
        ? "CVE evidence: no published CVE for this hosted us-u.openx.net/w/ version"
        : "no published CVE for this hosted tag version",
    });
  }
  logPageTags(pathname, rows);
}

export function fireHeartbeat(pathname, regionId, tick = 0) {
  const rows = marketingUrls(pathname, "heartbeat", regionId);
  const [name, version, , kind] = rows[tick % rows.length];
  pushLayer({ event: "heartbeat", tag: name, version, kind, page: pathname, region: regionId });
  console.info(
    `[heartbeat 10s] ${pathname} | ${name} ${version} | ${kind} | version check: no published CVE for this hosted tag version`,
  );
}

export function fireCookieTags(pathname, regionId) {
  if (!once(`cookie:${regionId}:${pathname}:${document.cookie}`)) return;
  const names = document.cookie
    .split("; ")
    .filter(Boolean)
    .map((part) => decodeURIComponent(part.split("=")[0]));
  for (const cookieName of names) {
    pushLayer({ event: "cookie", cookie: cookieName, page: pathname, region: regionId });
  }
}

function fireAnalyticsInteraction(pathname, regionId, eventName) {
  const version = ["2.22.4", "2.17.0", "1.8.1"][pageIndex(pathname) % 3];
  const gaLib = ["2.9.4", "2.6.1", "2.2.0"][pageIndex(pathname) % 3];
  const amp = ["8.21.0", "8.5.0", "7.2.1"][pageIndex(pathname) % 3];
  const ctx = pharmaContext(pathname, regionId);
  const pageName = (ctx.page || "/").replace(/^\/+|\/+$/g, "") || "home";
  pixel(withPayload(`https://cdn.amplitude.com/libs/amplitude-${amp}-min.gz.js`, eventName, ctx));
  pixel(withPayload(`https://www.google-analytics.com/g/collect?v=2&tid=G-DEMO123&en=${encodeURIComponent(eventName)}&lib=${gaLib}`, eventName, ctx));
  pixel(
    `https://korutest.sc.omtrdc.net/b/ss/korutest/1/JS-${version}/s000000000?AQB=1&ndh=1&pe=lnk_o&pev2=${encodeURIComponent(eventName)}&pageName=${encodeURIComponent(pageName)}&mid=12345678901234567890123456789012345678`,
  );
  pushLayer({ event: eventName, tag: "adobe-analytics", version, kind: "analytics", ...ctx });
  pushLayer({ event: eventName, tag: "amplitude", version: amp, kind: "analytics", ...ctx });
  pushLayer({ event: eventName, tag: "ga4", version: gaLib, kind: "analytics", ...ctx });
}

export function fireClickTag(pathname, regionId, label) {
  fireAnalyticsInteraction(pathname, regionId, "click");
  const [name, version] = marketingUrls(pathname, "click", regionId)[2];
  pushLayer({ event: "click", tag: name, version, label, page: pathname, region: regionId });
}

export function fireInputTag(pathname, regionId, field) {
  fireAnalyticsInteraction(pathname, regionId, "form_input");
  const [name, version] = marketingUrls(pathname, "form_input", regionId)[3];
  pushLayer({ event: "form_input", tag: name, version, field, page: pathname, region: regionId });
}

export function fireScrollTag(pathname, regionId, depth) {
  fireAnalyticsInteraction(pathname, regionId, "scroll");
  const [name, version] = marketingUrls(pathname, "scroll", regionId)[4];
  pushLayer({ event: "scroll", tag: name, version, depth, page: pathname, region: regionId });
}
