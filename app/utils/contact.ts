/** A phone number, an email or a Telegram handle: anything we can reply to. */
export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
export const goodContact = (s: string) =>
  /[^\s@]+@[^\s@]+\.[^\s@]+/.test(s) || /@[A-Za-z0-9_]{4,}/.test(s) || /t\.me\/\w{4,}/i.test(s) || s.replace(/\D/g, "").length >= 9;
