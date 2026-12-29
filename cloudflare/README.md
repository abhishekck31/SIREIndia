# SIRE India on Cloudflare

The whole website runs on Cloudflare's free plan, with the customer login, Card Scheme payments and Monthly Income Plan payouts.

- **Pages:** ready-made files that `npm run build:cloudflare` puts in `out`. Cloudflare serves them by itself.
- **Portal API:** `worker.ts` and `api/`, for everything under `/api/portal/`.
- **Records and screenshots:** a D1 database. `schema.sql` holds the tables. When the tables change, the file in `changes/` for that day runs once on each database, before the push, in **D1 > the database > Console**.

The site never moves money. It keeps a record of payments that people make with their own UPI app or bank.

| | Test address | Real site |
| --- | --- | --- |
| Worker | `sireindia-test` | `sireindia` |
| Database | `sireindia-test`, made-up customers only | `sireindia` |
| Build command | `npm run build:test` | `npm run build:cloudflare` |
| Deploy command | `npx wrangler deploy --env test` | `npx wrangler deploy` |
| Branch | `customer-portal` | `main` |

A push to the branch builds and deploys that site by itself.

## Go live

1. **Worker:** in Cloudflare, **Workers & Pages > Create application > From Git repository**, choose this repository, and enter the real site's name and commands from the table. If no build starts, open **Settings > Builds > Manage** and give Cloudflare's GitHub app access to this repository.
2. **Settings > Variables and Secrets of the Worker:** add these as secrets. Never write them in this repository, because it is public.

   | Name | What it is |
   | --- | --- |
   | `UPI_ID`, `UPI_NAME` | where Card Scheme payments go |
   | `BANK_ACCOUNT_NAME`, `BANK_NAME`, `BANK_ACCOUNT_NUMBER`, `BANK_IFSC` | where Monthly Income Plan money goes |
   | `SETUP_CODE` | a code of 12 or more characters that you make up, for the next step |

3. **`/admin/setup`:** make a login for each person in the office with the setup code, so the history shows who did what. Then remove `SETUP_CODE` in Cloudflare. For a forgotten office password, add a new code and do this again.
4. **`/admin/pay-details`:** the office compares the UPI ID and bank account with its own UPI app and passbook. A detail that is missing or can't be right is named there, and customers can't pay until it's fixed.
5. **Open the plans:** put `"card"`, `"income"` or both in `lib/portal/open-plans.json`, like `["card", "income"]`, and push to `main`. The Login button appears then. While the list is empty, the customer pages go to the home page.

## Backup

- **The last 7 days** are kept by Cloudflare by itself: **D1 > sireindia > Time Travel** goes back to a moment, and undoes everything after it.
- **For longer,** download a copy once a month, records and screenshots in one file. Do it at a quiet time, because the portal waits while it downloads. The file holds private details: keep it somewhere safe, never in this repository.
  ```bash
  npx wrangler d1 export sireindia --remote --output backup-2027-01.sql
  ```
  To use a copy, run it into a new, empty database: `npx wrangler d1 execute <new name> --remote --file backup-2027-01.sql`. Then put the new database's name and ID in `wrangler.jsonc`.

## Free plan

- **Space:** a phone screenshot of about 100 KB is stored as about 9 KB (AVIF, at least 640 pixels wide), with the amount and transaction ID still easy to read. With its records, one payment takes about 10.5 KB, so the free 500 MB holds roughly 40,000 payments.
- **Computing time:** a plain Worker may compute for only 10 milliseconds for each request, too short for a safe password check. So the API runs in Durable Objects, which may take 30 seconds. They keep nothing themselves.

## Try it on your computer

You need Node 22.15 or newer. Cloudflare builds with the version in `.nvmrc`.

```bash
npm install
npm run build:test
npm run portal:tables     # makes the tables, on your computer only
npm run portal:dev        # the whole site on http://localhost:8787
```

Open http://localhost:8787/api/portal/demo to add made-up customers, and to open the site as one of them or as the office without a password. The same page is at `/api/portal/demo` on the test address. It never opens on the real site.

`npm run portal:test` runs every test on Cloudflare's own software with a real local database.

## Rules the owner can change

| What | Now | Where |
| --- | --- | --- |
| Day that Card Scheme payments fall due | the 5th; the office can pick another first date for each customer | `CARD_DUE_DAY` |
| Late payment | shows as Overdue, no charge, can still be paid | no setting yet |
| Cash or a cheque | the customer or the office writes it down with a label; a cheque needs its number, a picture is optional; it counts only after the office marks it done | `/dashboard/pay` and the customer's page in the office |
| Wrong payment | the office sends it back with a reason, the customer sends new proof | `/admin/payments` |
| First Monthly Income Plan payout | one month after the money is received, then the same day every month | `PAYOUT_START_MONTHS` |
| Marking a payout early | from 3 days before its date | `PAYOUT_EARLY_DAYS` |
| Referral codes | the office makes one for each employee or partner, and customers may type it in Create Account; the office sees who brought whom and pays any incentive by itself; only the last 4 digits of the Aadhaar number are kept | `/admin/referrals` and `api/referrals.ts` |
| Passwords | the office gives the first one, the customer picks their own at first login; the office can make a new one | `NEW_PASSWORD_AT_FIRST_LOGIN` |
| Changing a payout bank account | only the office can | `saveBank` in `api/services.ts` |

The names in capitals are variables of the Worker. The plan amounts come from `lib/data/cardScheme.ts` and `lib/data/investmentPlans.ts`, the same files as the public pages. Plans that have started keep their old amounts.
