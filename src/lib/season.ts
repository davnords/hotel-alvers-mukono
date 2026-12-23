// Dates for the Christmas card and the Christmas theme (Kampala time). Everything goes away by itself at HIDE_FROM.
// Next year: change the two dates.
export const FIRST_DAY = "2026-12-20T00:00:00+03:00";
export const HIDE_FROM = "2027-01-07T00:00:00+03:00";

export function isChristmas(now = Date.now()) {
  return now >= Date.parse(FIRST_DAY) && now < Date.parse(HIDE_FROM);
}

// Runs before the page is painted, so the theme never flashes in late. Not on /admin.
export const themeScript = `(function(){var n=Date.now();if(n>=${Date.parse(FIRST_DAY)}&&n<${Date.parse(HIDE_FROM)}&&location.pathname.indexOf("/admin")!==0)document.documentElement.classList.add("xmas")})()`;
