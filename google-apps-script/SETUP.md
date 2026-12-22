# Google Sheets setup (RSVP + Wishes)

Spreadsheet: https://docs.google.com/spreadsheets/d/1BNM1WrJRs_mbjbG5sMaxeCL70eDBMWrCCRWQXU_v5uQ/edit

1. Open the spreadsheet → **Extensions → Apps Script**.
2. Delete the existing code and paste the contents of `code.ts` (same as `google-apps-script/code.gs`).
3. Save. Optionally select `setupSheets` and click **Run** once (approve permissions) to create the
   `RSVP` and `Wishes` sheets with headers immediately. Otherwise they are created on the first submission.
4. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the Web App URL (`https://script.google.com/macros/s/.../exec`).
6. Paste it into `src/config.ts` → `GOOGLE_SCRIPT_URL`
   (or set `VITE_GOOGLE_APPS_SCRIPT_URL` in Vercel → Project → Settings → Environment Variables), then redeploy the site.

Sheets created automatically:

| Sheet  | Headers |
| ------ | ------- |
| RSVP   | Timestamp, Full Name, Number of Guests, Dietary Notes, Attendance, Invited As |
| Wishes | Timestamp, Guest Name, Message |

If you change the script later: **Deploy → Manage deployments → Edit → Version: New version → Deploy** (the URL stays the same).
