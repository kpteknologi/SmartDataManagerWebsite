"use strict";
const cfg = window.SDM_SITE || {};
if (/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(cfg.appUrl || "")) {
  document.querySelectorAll("[data-launch]").forEach(a => { a.href=cfg.appUrl; a.hidden=false; });
  document.querySelectorAll("[data-launch-note]").forEach(el => el.hidden=true);
}
if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.supportEmail || "")) {
  document.querySelectorAll("[data-contact]").forEach(a => { a.href="mailto:"+cfg.supportEmail; a.textContent=cfg.supportEmail; a.hidden=false; });
  document.querySelectorAll("[data-contact-note]").forEach(el => el.hidden=true);
}
