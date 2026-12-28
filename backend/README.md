# SIRE India customer portal

Customer login, Card Scheme payments and Monthly Income Plan payouts.

- **Screens:** Next.js pages in `app/(portal)`, part of the website.
- **Records and screenshots:** this Django app, made to run on PythonAnywhere.
- **How they meet:** the website passes `/api/portal/...` on to this app (`next.config.js`), so people only ever see sireindia.com.

The site never moves money. It keeps a record of payments that people make with their own UPI app or bank.

## Try it on your computer

```bash
cd backend
python -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
export DEBUG=1 DEMO_TODAY=2027-02-11 UPI_ID=sireindia@sample SITE_ORIGINS=http://localhost:3000
python manage.py migrate
python manage.py seed_demo      # made-up customers; prints their logins
python manage.py runserver
```

In a second terminal, from the top folder:

```bash
PORTAL_API_URL=http://127.0.0.1:8000 npm run dev
```

Customers log in at `/login`, the office at `/admin`. Run the tests with `python manage.py test`.

## Put it on PythonAnywhere

Use a paid plan for real customers: the free one has no MySQL for new accounts, 512 MB of space, and its web app stops after a month unless it is renewed. The free plan is fine for a trial with made-up customers (`DB_ENGINE=sqlite`).

1. **Consoles > Bash:** get the code and install it. Until this branch is merged, add `-b customer-portal` after `git clone`.
   ```bash
   git clone https://github.com/abhishekck31/sireindia.git
   python3.13 -m venv ~/portal-venv && . ~/portal-venv/bin/activate
   pip install -r ~/sireindia/backend/requirements.txt mysqlclient
   cp ~/sireindia/backend/env.example ~/sireindia/backend/.env && chmod 600 ~/sireindia/backend/.env
   ```
2. **Databases:** set a MySQL password and create a database, for example `yourname$portal`.
3. **Files > sireindia/backend/.env:** fill in every setting. This is the only place for the secret key, the database password, the UPI ID and the bank account.
4. **Consoles > Bash:** make the tables and the first office login. It asks for the password without showing it.
   ```bash
   cd ~/sireindia/backend && python manage.py migrate
   python manage.py create_admin owner "Owner"
   ```
   Give each person in the office their own login, so the history shows who did what. Run the same command again to change a forgotten password.
5. **Web > Add a new web app > Manual configuration > Python 3.13:**
   - Source code: `/home/yourname/sireindia/backend`
   - Virtualenv: `/home/yourname/portal-venv`
   - WSGI file: replace everything with
     ```python
     import sys
     sys.path.insert(0, "/home/yourname/sireindia/backend")
     from config.wsgi import application
     ```
   - Force HTTPS: on
   - Static files: leave empty. Never add the `private` folder, because it holds the payment screenshots.
   - Press **Reload**. `https://yourname.pythonanywhere.com/api/portal/me` should show `{"user": null}`.
6. **Vercel > sireindia > Settings > Environment Variables:** add `PORTAL_API_URL` = `https://yourname.pythonanywhere.com` and redeploy. The Login button appears on the site only once this is set.

After changing `.env` or the code, press **Reload** on the Web tab. Run `migrate` too when the code changed.

Back up two things: the database (`mysqldump`) and `backend/private/screenshots`.

## Rules the owner can change

| What | Now | Where |
| --- | --- | --- |
| Day that Card Scheme payments fall due | the 5th; the office can pick another first date for each customer | `CARD_DUE_DAY` |
| Late payment | shows as Overdue, no charge, can still be paid | no setting yet |
| Wrong payment | the office sends it back with a reason, the customer sends new proof | `/admin/payments` |
| First Monthly Income Plan payout | one month after the money is received, then the same day every month | `PAYOUT_START_MONTHS` |
| Marking a payout early | from 3 days before its date | `PAYOUT_EARLY_DAYS` |
| Passwords | the office gives the first one, the customer picks their own at first login; the office can make a new one | `NEW_PASSWORD_AT_FIRST_LOGIN` |
| Changing a payout bank account | only the office can | `services.save_bank` |

The plan amounts live in `lib/data/cardScheme.ts` and `lib/data/investmentPlans.ts`, with a copy in `portal/rules.py`. A test fails if the two differ. Plans that have started keep their old amounts.
