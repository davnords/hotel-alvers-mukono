// Dates for the Christmas and New Year themes (Kampala time). Each goes away by itself, and the ordinary design shows.
// Next year: change the dates below.
export const FIRST_DAY = "2026-12-20T00:00:00+03:00";
export const HIDE_FROM = "2026-12-31T00:00:00+03:00";


// New Year theme: starts when Christmas ends, ordinary design again from 2 January.
export const NEW_YEAR = 2027;
export const NYE_FIRST_DAY = HIDE_FROM;
export const MIDNIGHT = `${NEW_YEAR}-01-01T00:00:00+03:00`;
export const NYE_HIDE_FROM = `${NEW_YEAR}-01-02T00:00:00+03:00`;

export function isNewYear(now = Date.now()) {
  return now >= Date.parse(NYE_FIRST_DAY) && now < Date.parse(NYE_HIDE_FROM);
}

export function isChristmas(now = Date.now()) {
  return now >= Date.parse(FIRST_DAY) && now < Date.parse(HIDE_FROM);
}

// Runs before the page is painted, so the theme never flashes in late. Not on /admin.
export const themeScript = `(function(){var n=Date.now();if(location.pathname.indexOf("/admin")===0)return;var c=n>=${Date.parse(NYE_FIRST_DAY)}&&n<${Date.parse(NYE_HIDE_FROM)}?"nye":n>=${Date.parse(FIRST_DAY)}&&n<${Date.parse(HIDE_FROM)}?"xmas":"";if(c)document.documentElement.classList.add(c)})()`;
