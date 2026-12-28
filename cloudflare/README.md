# SIRE India customer portal

Customer login, Card Scheme payments and Monthly Income Plan payouts.

- **Screens and rules:** part of the website, on Vercel. Pages in `app/(portal)`, the API in `lib/portal/server`.
- **Records and screenshots:** a Cloudflare D1 database, on the free plan. `store.js` in this folder is a small Worker that lets only the website's server in, with a secret key. `schema.sql` holds the tables.

The site never moves money. It keeps a record of payments that people make with their own UPI app or bank.

## Put it on Cloudflare

You need Node 22 or newer, and a Cloudflare account that has a D1 database named `sireindia`. R2 isn't used, and the repository doesn't need to be connected to Cloudflare.

1. **Get this folder ready.** Until the branch is merged, keep `-b customer-portal`.
   ```bash
   git clone -b customer-portal https://github.com/abhishekck31/sireindia.git
   cd sireindia && npm install && cd cloudflare && npm install
   ```
2. **Sign in.** It opens Cloudflare in your browser. With more than one account, pick the one that has the database.
   ```bash
   npx wrangler login
   ```
3. **Make the tables.**
   ```bash
   npx wrangler d1 execute sireindia --remote --file schema.sql
   ```
4. **Publish the Worker.** It finds the database by its name and prints its address, `https://sireindia-store.<name>.workers.dev`.
   ```bash
   npx wrangler deploy
   ```
5. **Give it a secret key.** The first command makes one, the second asks you to paste it. Until this is done the Worker refuses everyone.
   ```bash
   openssl rand -base64 32
   npx wrangler secret put STORE_KEY
   ```
6. **Vercel > sireindia > Settings > Environment Variables:** add the names below and redeploy. Choose **Preview** first to try this branch, and **Production** when you go live. The Login button appears only where `PORTAL_STORE_URL` is set.

   | Name | Value |
   | --- | --- |
   | `PORTAL_STORE_URL` | the address from step 4 |
   | `PORTAL_STORE_KEY` | the key from step 5 |
   | `UPI_ID`, `UPI_NAME` | where Card Scheme payments go |
   | `BANK_ACCOUNT_NAME`, `BANK_NAME`, `BANK_ACCOUNT_NUMBER`, `BANK_IFSC` | where Monthly Income Plan money goes |

7. **Make the first office login.** Copy `env.example` to `.env.local` in the top folder, put the address and key from steps 4 and 5 in it, then run this here. It asks for the password without showing it.
   ```bash
   npm run admin -- owner "Owner"
   ```
   Give each person in the office their own login, so the history shows who did what. Run it again to change a forgotten password. Delete `.env.local` afterwards, so that trying things on your computer never touches the real records.

The key, the UPI ID and the bank account belong only in Cloudflare, Vercel and `.env.local`. This repository is public.

After a change to `store.js` or `schema.sql`, run steps 3 and 4 again.

## Backup

- **The last 7 days** are kept by Cloudflare by itself. To go back to a moment, which undoes everything after it:
  ```bash
  npx wrangler d1 time-travel restore sireindia --timestamp 2027-01-05T10:30:00+05:30
  ```
- **For longer,** download a copy once a month, records and screenshots in one file. Customers can't use the portal while it downloads, so do it at a quiet time. The file holds private details: keep it somewhere safe, never in this repository.
  ```bash
  npx wrangler d1 export sireindia --remote --output backup-2027-01.sql
  ```
  To use a copy, run it into a new, empty database: `npx wrangler d1 execute <new name> --remote --file backup-2027-01.sql`. Then put the new name in `wrangler.jsonc` and run `npx wrangler deploy`.

## Space

A phone screenshot of about 100 KB is stored as about 9 KB (AVIF, at least 640 pixels wide), with the amount and transaction ID still easy to read. With its records, one payment takes about 10.5 KB, so the free 500 MB holds roughly 40,000 payments.

Passwords are checked on Vercel, not in the Worker: the free Worker may use only 10 milliseconds of computing for each request, and a safe password check needs more.

## Try it on your computer

```bash
cp env.example .env.local
cd cloudflare && echo "STORE_KEY=local-only" > .dev.vars
npm run setup:local && npm run dev     # the database, on your computer only
npm run seed                           # in a second terminal: made-up customers, prints their logins
cd .. && npm run dev                   # the website
```

Customers log in at `/login`, the office at `/admin`. `npm test` in this folder runs every test on a real local D1 database.

## Rules the owner can change

| What | Now | Where |
| --- | --- | --- |
| Day that Card Scheme payments fall due | the 5th; the office can pick another first date for each customer | `CARD_DUE_DAY` |
| Late payment | shows as Overdue, no charge, can still be paid | no setting yet |
| Wrong payment | the office sends it back with a reason, the customer sends new proof | `/admin/payments` |
| First Monthly Income Plan payout | one month after the money is received, then the same day every month | `PAYOUT_START_MONTHS` |
| Marking a payout early | from 3 days before its date | `PAYOUT_EARLY_DAYS` |
| Passwords | the office gives the first one, the customer picks their own at first login; the office can make a new one | `NEW_PASSWORD_AT_FIRST_LOGIN` |
| Changing a payout bank account | only the office can | `saveBank` in `lib/portal/server/services.ts` |

The capital names are optional settings in Vercel; `env.example` explains them. The plan amounts come from `lib/data/cardScheme.ts` and `lib/data/investmentPlans.ts`, the same files as the public pages. Plans that have started keep their old amounts.
