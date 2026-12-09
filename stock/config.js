/* Settings for the SUMMERaware Stock & Sales page.

   No PIN and no stock data is ever written in this folder — it is on a
   public web address. PINs live in the "Users" tab of the Google Sheet
   "SUMMERaware Stock & Sales", and the numbers arrive only after a PIN is accepted.

   apiUrl is that sheet's web app address (Deploy ▸ Web app ▸ …/exec). */
window.APPEAL_CONFIG = {
  apiUrl: "https://script.google.com/macros/s/AKfycbwLFHrDlW1AUasv3f3v2NyNeVjuKUGF-GoOjKLzgNQTkgkLs4jyHhCZdGIzOCacrxO3mQ/exec",
  /* minutes of no taps before the page locks and asks for the PIN again */
  idleLockMin: 20
};
