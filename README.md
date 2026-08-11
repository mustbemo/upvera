# Upvera

Upvera is a self-hostable uptime-monitoring dashboard for websites and HTTP APIs. It performs scheduled checks, records response-time history, opens and resolves incidents, publishes read-only status pages, and sends Telegram alerts when a service goes down or recovers.

Production: [https://upvera-delta.vercel.app](https://upvera-delta.vercel.app)

The recommended production setup is intentionally inexpensive and serverless: **Vercel Hobby** hosts the Next.js application, **Neon** provides Postgres, authentication, and optional object storage, and **Upstash QStash** calls the protected monitoring endpoint every five minutes. A continuously running VPS is not required.

## Contents

- [Features](#features)
- [Architecture](#architecture)
- [Technology](#technology)
- [Local development](#local-development)
- [Environment variables](#environment-variables)
- [Neon setup](#neon-setup)
- [Telegram alerts](#telegram-alerts)
- [Scheduled monitoring with QStash](#scheduled-monitoring-with-qstash)
- [Deploying to Vercel](#deploying-to-vercel)
- [Production checklist](#production-checklist)
- [Operations and security](#operations-and-security)
- [Troubleshooting](#troubleshooting)
- [Project scripts](#project-scripts)
- [License and upstream attribution](#license-and-upstream-attribution)

## Features

- Authenticated dashboard for creating, editing, pausing, deleting, and manually checking monitors
- Email/password registration with six-digit email verification through Neon Auth
- Optional GitHub OAuth through Neon Auth
- HTTP and HTTPS monitoring with a 10-second timeout, redirect following, and response-time measurement
- Per-monitor schedules with a production minimum cadence of five minutes
- Cumulative uptime, successful/failed check totals, and individual ping history
- Automatic ongoing incident creation and recovery resolution
- Telegram outage, recovery, monitoring-started, and test notifications
- Signed, short-lived Telegram account-linking URLs and authenticated webhook delivery
- Public, read-only status pages at `/status/[userId]`
- Profile management with optional Neon Object Storage image uploads
- Light-only interface built around Upvera's `#163300` and `#9FE870` visual system
- Manual monitoring fallback for development and an optional legacy PM2/VPS deployment path

The application currently limits each account to 10 monitors. A successful HTTP response is any final status in the `200`–`399` range.

## Architecture

```mermaid
flowchart LR
    U["Browser"] --> V["Upvera on Vercel"]
    V --> A["Neon Auth"]
    V --> P["Neon Postgres"]
    V --> S["Neon Object Storage (optional)"]
    Q["Upstash QStash<br/>every 5 minutes"] -->|"Bearer CRON_SECRET"| C["GET /api/cron/check"]
    C --> M["Public monitor targets"]
    C --> P
    C --> T["Telegram Bot API"]
    T -->|"Secret-token webhook"| V
```

A scheduled run follows this flow:

1. QStash sends an authenticated request to `/api/cron/check` every five minutes.
2. Upvera loads active monitors and selects only those whose configured interval has elapsed.
3. Due targets are checked concurrently with a 10-second request timeout.
4. Upvera updates the monitor counters, stores a `Ping`, and creates or resolves an `Incident` when status changes.
5. If the owner connected Telegram, Upvera sends an outage or recovery notification.

Because QStash wakes the application every five minutes, five minutes is the effective minimum production interval. Use monitor intervals such as 5, 10, 15, or 30 minutes.

## Technology

| Area | Implementation |
| --- | --- |
| Application | Next.js 16 App Router, React 19, TypeScript |
| Styling | Tailwind CSS 4, Radix UI primitives, Hugeicons |
| Client state | Redux Toolkit |
| Database | PostgreSQL on Neon |
| ORM | Prisma 7 with the PostgreSQL driver adapter |
| Authentication | Managed Neon Auth |
| Object storage | Neon Object Storage through its S3-compatible API |
| Notifications | Telegram Bot API |
| Production hosting | Vercel |
| Scheduler | Upstash QStash |

Important application routes:

| Route | Purpose |
| --- | --- |
| `/` | Marketing and product overview |
| `/login`, `/register` | Neon Auth sign-in and registration |
| `/dashboard` | Monitor overview and management |
| `/dashboard/incidents` | Ongoing and resolved incidents |
| `/dashboard/status` | Public-status-page controls and preview |
| `/dashboard/profile` | Account, profile image, and Telegram settings |
| `/status/[userId]` | Public read-only status page |
| `/api/cron/check` | Protected scheduled-check endpoint; authenticated `POST` also powers manual checks |
| `/api/cron/setup` | Protected one-time QStash schedule configuration endpoint |
| `/api/telegram/webhook` | Telegram account-linking webhook |

## Local development

### Requirements

- Node.js `20.19+`, `22.12+`, or `24+` (Prisma 7 does not support Node.js 23)
- npm
- A Neon project, or another PostgreSQL database for local-only development
- A Neon Auth instance for login and registration

### 1. Install the project

```bash
git clone https://github.com/mustbemo/upvera.git
cd upvera
npm ci
```

### 2. Create the local environment file

```bash
cp .env.example .env.local
```

Fill in the required values described in [Environment variables](#environment-variables). Secrets belong in `.env.local`; never commit that file.

Generate separate random secrets for cookies, scheduled checks, and Telegram:

```bash
openssl rand -base64 32
openssl rand -base64 32
openssl rand -base64 32 | tr '+/' '-_' | tr -d '='
```

Do not reuse one generated value for multiple settings.

### 3. Prepare the development database

Generate the Prisma client, then synchronize a disposable development database:

```bash
npx prisma generate
npx prisma db push
```

`prisma db push` is convenient for a new local database. Production deployments must use committed migrations instead:

```bash
npx prisma migrate deploy
```

When changing the schema, create and review a migration on a development branch before deploying it:

```bash
npx prisma migrate dev --name describe_the_change
```

### 4. Validate configuration and start

```bash
npm run env:check
npm run dev
```

Open [http://localhost:3007](http://localhost:3007). In local development, keep `CRON_MODE=external` unless you explicitly want the legacy in-process scheduler. Dashboard-triggered manual checks work in either mode.

## Environment variables

The committed [`.env.example`](.env.example) is the source template. Set all required production variables in Vercel and scope secrets to the environments that actually need them.

| Variable | Required | Exposure | Description |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | Server secret | Runtime PostgreSQL URL. Use Neon's pooled (`-pooler`) endpoint on Vercel. |
| `DIRECT_URL` | Recommended | Server secret | Direct, unpooled PostgreSQL URL used by Prisma CLI and migrations. It takes precedence in `prisma.config.ts`. |
| `DATABASE_URL_UNPOOLED` | Alternative | Server secret | Alternative direct URL name emitted by Neon tooling; used when `DIRECT_URL` is absent. |
| `NEON_AUTH_BASE_URL` | Yes | Server config | Managed Auth URL shown in the Neon Console for the branch/database. |
| `NEON_AUTH_COOKIE_SECRET` | Yes | Server secret | Long random value used to sign the application's authentication cookie. |
| `NEXT_PUBLIC_GITHUB_AUTH_ENABLED` | No | Browser-visible | Set to `true` only after the GitHub provider is configured in Neon Auth. Controls whether the GitHub button is rendered. |
| `CRON_SECRET` | Yes | Server secret | Independent bearer token protecting `GET /api/cron/check`. |
| `QSTASH_TOKEN` | During scheduler setup | Server secret | QStash API token used only by the protected `/api/cron/setup` route to create or overwrite the five-minute schedule. |
| `APP_URL` | Recommended | Server config | Canonical HTTPS production origin. Vercel's system production URL is used as a fallback. |
| `CRON_MODE` | Yes in production | Server config | Use `external` on Vercel/QStash. Use `internal` only on a persistent legacy VPS. Any value other than `internal` keeps the in-process scheduler disabled. |
| `PING_RETENTION_DAYS` | No | Server config | Completed ping history older than this is deleted after a scheduled run. Defaults to 30 days. |
| `MONITOR_CHECK_CONCURRENCY` | No | Server config | Maximum simultaneous target requests in one run. Defaults to 5 and is capped at 10. |
| `HC_PING_URL` | No | Server secret | Optional healthchecks.io dead-man's-switch URL for the legacy internal scheduler. QStash has separate delivery logs. |
| `TELEGRAM_BOT_TOKEN` | For Telegram | Server secret | Bot token issued by BotFather. |
| `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME` | For Telegram | Browser-visible | Bot username without the leading `@`. |
| `TELEGRAM_WEBHOOK_SECRET` | For Telegram | Server secret | Random secret used both for signed connection links and Telegram's webhook secret header. |
| `AWS_ENDPOINT_URL_S3` | For profile uploads | Server config | S3-compatible endpoint provided by Neon Object Storage. |
| `AWS_ACCESS_KEY_ID` | For profile uploads | Server secret | Neon Object Storage access-key ID. |
| `AWS_SECRET_ACCESS_KEY` | For profile uploads | Server secret | Neon Object Storage secret key. |
| `AWS_REGION` | For profile uploads | Server config | Region of the storage-enabled Neon project; currently `us-east-2`. |
| `NEON_STORAGE_BUCKET` | For profile uploads | Server config | Bucket name, normally `upvera-assets`. |

Variables prefixed with `NEXT_PUBLIC_` are embedded into the browser bundle. Never store credentials in a `NEXT_PUBLIC_` variable.

## Neon setup

### Database

1. Create a Neon project and production branch.
2. Copy the pooled connection URL to `DATABASE_URL`. Pooled hosts include `-pooler` and are the right choice for bursty serverless traffic.
3. Copy the direct connection URL to `DIRECT_URL` (or `DATABASE_URL_UNPOOLED`) for migrations and administrative commands.
4. Apply committed migrations to the production branch with `npx prisma migrate deploy` from a trusted environment.
5. Keep development and production on separate Neon branches or projects.

The application owns tables in the `public` schema. Managed Neon Auth stores its own credentials and sessions in Neon's auth-managed schema; Upvera never stores raw passwords.

### Managed Neon Auth

1. Enable Auth for the target Neon branch and copy its Auth URL to `NEON_AUTH_BASE_URL`.
2. Generate `NEON_AUTH_COOKIE_SECRET` independently from every other secret.
3. Add `http://localhost:3007` to Auth's trusted origins for development.
4. Add the exact production origin, `https://upvera-delta.vercel.app`. Include the scheme and do not add a path.
5. Enable email/password authentication and verify the registration email/OTP flow.
6. Configure a production SMTP sender in Neon Auth when reliable external email delivery is required.

If GitHub login is enabled, create a GitHub OAuth application and configure the callback as:

```text
<NEON_AUTH_BASE_URL>/callback/github
```

Store the GitHub client ID and secret in Neon Auth, not in this application's repository. Then set:

```env
NEXT_PUBLIC_GITHUB_AUTH_ENABLED="true"
```

### Neon Object Storage

Profile-image storage is optional; the rest of Upvera works without it. [`neon.ts`](neon.ts) declares a public-read `upvera-assets` bucket. Neon Object Storage is currently a preview feature available for projects in AWS US East (Ohio), `us-east-2`.

Create/apply the bucket through the Neon Console or current Neon Config tooling, create scoped bucket credentials, and copy the five storage values into Vercel. Upvera accepts JPEG, PNG, WebP, or GIF profile images up to 3 MB. Because profile images are public, never upload sensitive files to this bucket.

## Telegram alerts

### Create and configure the bot

1. Open [BotFather](https://t.me/BotFather) and run `/newbot`.
2. Put the returned token in `TELEGRAM_BOT_TOKEN`.
3. Put the username, without `@`, in `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME`.
4. Generate a random `TELEGRAM_WEBHOOK_SECRET`.
5. Deploy Upvera to a public HTTPS URL before registering the webhook.

Register the production webhook from a trusted shell where the variables are already loaded:

```bash
curl --request POST "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/setWebhook" \
  --data-urlencode "url=https://upvera-delta.vercel.app/api/telegram/webhook" \
  --data-urlencode "secret_token=${TELEGRAM_WEBHOOK_SECRET}" \
  --data-urlencode 'allowed_updates=["message"]'
```

Confirm that Telegram accepted the public URL:

```bash
curl "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getWebhookInfo"
```

Do not paste the bot token into logs, issues, screenshots, or committed files. Rotate it with BotFather immediately if it is exposed.

### Connect an Upvera account

1. Sign in to Upvera and open **Dashboard → Profile**.
2. Select **Connect Telegram**.
3. Open the generated bot link and press **Start** within 30 minutes.
4. Return to the profile page and send a test alert.

Connection links contain a signed, expiring payload. Telegram calls the webhook with `X-Telegram-Bot-Api-Secret-Token`, which Upvera validates before storing the chat ID. Register the webhook only for the production deployment; one Telegram bot can have only one active webhook URL.

## Scheduled monitoring with QStash

Vercel Hobby's native cron frequency is not suitable for five-minute monitoring. Upvera therefore uses QStash as an external scheduler and keeps Vercel's internal cron disabled.

### Production application settings

```env
CRON_MODE="external"
CRON_SECRET="a-dedicated-random-secret"
QSTASH_TOKEN="your-qstash-api-token"
APP_URL="https://upvera-delta.vercel.app"
```

Do not put `CRON_SECRET` in the destination URL. Query strings can be retained in access logs and browser history; send it as an authorization header.

### Create the QStash schedule automatically

After the production variables are set and the deployment is live, call the protected setup route once. It creates or overwrites the stable `upvera-monitor-checks` schedule, sends `GET /api/cron/check` every five minutes, forwards the bearer secret, enables one retry, and redacts the authorization header from QStash logs.

```bash
curl --fail-with-body \
  --request POST \
  --header "Authorization: Bearer ${CRON_SECRET}" \
  "https://upvera-delta.vercel.app/api/cron/setup"
```

The route requires both `QSTASH_TOKEN` and the same `CRON_SECRET` stored in Vercel. Once the schedule is confirmed in QStash, you may remove `QSTASH_TOKEN` from Vercel and redeploy; scheduled deliveries do not need that API token.

### Console fallback

In the [Upstash Console](https://console.upstash.com/qstash), create a schedule with:

| Setting | Value |
| --- | --- |
| Destination | `https://upvera-delta.vercel.app/api/cron/check` |
| Method | `GET` |
| Cron expression | `*/5 * * * *` |
| Header | `Authorization: Bearer YOUR_CRON_SECRET` |
| Body | Empty |

When creating a schedule through the QStash REST API rather than the Console, use QStash's `Upstash-Forward-Authorization` request header so the destination receives the normal `Authorization` header.

The schedule is evaluated in UTC, which does not affect an every-five-minutes expression. The endpoint returns `401` when the bearer token is missing or incorrect, and `200` with a summary when the run completes.

Verify the deployed endpoint before relying on the schedule:

```bash
curl --fail-with-body \
  --header "Authorization: Bearer ${CRON_SECRET}" \
  "https://upvera-delta.vercel.app/api/cron/check"
```

Then confirm a successful QStash delivery and check that an active monitor's `lastChecked` value advances. QStash delivery logs are the primary place to diagnose scheduling failures.

## Deploying to Vercel

### Git integration

1. Push the repository to GitHub.
2. Import that repository into Vercel as a new project.
3. Keep the repository root as the Vercel root directory; Next.js is detected automatically.
4. Add the required variables from [Environment variables](#environment-variables) to the **Production** environment. Use separate Neon branches and credentials for Preview deployments if previews need backend access.
5. Set `CRON_MODE=external`; do not add a five-minute Vercel Cron entry on the Hobby plan.
6. Deploy the `main` branch. Future pushes to `main` create production deployments through Vercel's Git integration.

The supported production flow does not require a custom GitHub Actions deploy workflow or a Vercel access token. Vercel builds the repository connected through its GitHub integration.

After changing an environment variable, redeploy. Existing deployments retain the environment snapshot with which they were built.

### Database migrations

Apply migrations before sending production traffic to code that depends on them:

```bash
npx prisma migrate deploy
```

Run this command in a trusted administrative environment with the production `DIRECT_URL` available. Do not use `prisma db push --accept-data-loss` against production.

### Post-deployment integrations

After Vercel provides the final production URL:

1. Add the exact origin to Neon Auth's trusted origins.
2. Confirm GitHub OAuth still returns to the Neon Auth callback and then to Upvera.
3. Register Telegram's `/api/telegram/webhook` URL.
4. Create or update the QStash five-minute schedule.
5. Run the authenticated cron URL once and verify the database changes.
6. Register a monitor for a controlled test URL, force an outage, restore it, and verify incident plus Telegram recovery flows.
7. Put the production URL in the GitHub repository's website/about field.

### Legacy VPS workflow

Vercel plus QStash is the supported deployment. [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) retains the old PM2/VPS path for reference, but it is deliberately manual-only and never runs on a push. It requires an explicit `deploy` confirmation and the following GitHub environment secrets:

- `ENV_FILE`
- `VPS_HOST`
- `VPS_USERNAME`
- `VPS_SSH_KEY`

The VPS must already contain `/var/www/upvera`, Node.js, npm, and PM2. Use `CRON_MODE=internal` only for this persistent-host path. The workflow applies committed Prisma migrations when present and never performs a destructive schema push.

## Production checklist

- [ ] Production Vercel variables are complete and `npm run env:check` reports ready values locally
- [ ] `DATABASE_URL` uses a pooled Neon endpoint and migration tooling uses the direct endpoint
- [ ] Committed Prisma migrations have been applied
- [ ] Neon Auth trusts the final HTTPS origin
- [ ] Email verification and GitHub OAuth have both been tested in production
- [ ] QStash calls the production cron endpoint every five minutes with the bearer header
- [ ] Telegram reports the correct production webhook and a test notification arrives
- [ ] A complete down → incident → Telegram alert → recovery flow has been tested
- [ ] Production and preview environments do not unintentionally share privileged credentials
- [ ] Database restore/branching policy and log-retention expectations are understood
- [ ] Bot, cookie, cron, OAuth, database, and storage credentials are stored only in managed secret stores

## Operations and security

### Secret boundaries

- Keep `.env.local`, Vercel variables, Neon credentials, Telegram tokens, and QStash tokens out of Git.
- Use independent values for `NEON_AUTH_COOKIE_SECRET`, `CRON_SECRET`, and `TELEGRAM_WEBHOOK_SECRET`.
- Rotate a compromised secret at its provider and in Vercel, then redeploy.
- Treat `HC_PING_URL` as a secret because possession of it can forge heartbeat events.
- Give preview deployments separate low-privilege credentials, or omit backend variables from previews entirely.

### Endpoint protections

- QStash must authenticate with `Authorization: Bearer <CRON_SECRET>`.
- Telegram must send the configured secret-token header.
- Dashboard data and manual check requests require a Neon Auth session.
- Only public HTTP/HTTPS targets should be monitorable. Preserve the application's target-validation and private-network protections when extending monitor APIs.
- Vercel Deployment Protection can block QStash and Telegram callbacks on protected previews; direct both services to the public production deployment.

### Reliability and data growth

- A five-minute schedule creates up to 288 checks per monitor per day. Upvera removes ping rows older than `PING_RETENTION_DAYS` after scheduler runs; the default is 30 days.
- QStash can retry failed deliveries. A PostgreSQL advisory lock prevents overlapping scheduler invocations from processing the same monitor set concurrently.
- Neon compute may scale to zero while idle; the first request after suspension can take slightly longer.
- The current implementation checks due monitors concurrently. For a large installation, introduce batching/queues before increasing monitor limits.
- Review Vercel function logs, QStash delivery logs, Neon metrics, and Telegram webhook status after each production change.

## Troubleshooting

| Symptom | Checks |
| --- | --- |
| `npm run env:check` reports missing values | Copy `.env.example` to `.env.local`, fill every required group, and restart the dev server after edits. |
| Prisma cannot connect | Confirm `DATABASE_URL` is valid, includes `sslmode=require` for Neon, and uses the pooled endpoint at runtime. Use the direct endpoint for migrations. |
| Vercel build uses the wrong Node version | Keep a supported Node version from `package.json` (`20.19+`, `22.12+`, or `24+`). Do not use Node 23. |
| Registration succeeds but no OTP arrives | Verify email/password is enabled in Neon Auth, inspect Auth email settings, and configure a production SMTP sender. |
| Login loops or returns to the wrong host | Check `NEON_AUTH_BASE_URL`, the cookie secret, and Neon Auth trusted origins. Origins must exactly match scheme and host. |
| GitHub button is missing | Set `NEXT_PUBLIC_GITHUB_AUTH_ENABLED=true`, redeploy, and ensure the provider is configured in Neon Auth. |
| GitHub reports a callback mismatch | The GitHub OAuth callback must be `<NEON_AUTH_BASE_URL>/callback/github`, not a dashboard route. |
| QStash receives `401` | Its outgoing destination request is missing `Authorization: Bearer <CRON_SECRET>`, or Vercel has a different secret. |
| QStash succeeds but no monitor changes | Ensure the monitor is active and due. A 10-minute monitor will not run on every five-minute scheduler tick. |
| Checks never run on Vercel | Set `CRON_MODE=external`, confirm the QStash schedule is enabled, and inspect QStash plus Vercel logs. Vercel does not run the legacy in-process scheduler. |
| Telegram linking never completes | Confirm the bot username has no `@`, the webhook uses the production HTTPS URL, its secret matches Vercel, and the connect link is less than 30 minutes old. |
| Telegram `getWebhookInfo` reports an error | Correct the public webhook URL, verify the deployment is reachable without preview protection, then call `setWebhook` again. |
| Profile upload fails | Configure all five storage values, verify the project is in `us-east-2`, and confirm the `upvera-assets` bucket and credentials exist. |
| A monitored site is marked down unexpectedly | Upvera times out after 10 seconds. Check the target's firewall, bot filtering, TLS chain, redirects, and Vercel egress access. |

## Project scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js development on port 3007 |
| `npm run build` | Generate the Prisma client and create a production Next.js build |
| `npm run start` | Start the production server on port 3007 |
| `npm run lint` | Run ESLint |
| `npm run env:check` | Report missing or incomplete configuration groups without printing secret values |
| `npx prisma generate` | Regenerate the Prisma client after schema changes |
| `npx prisma migrate dev --name <name>` | Create a reviewed development migration |
| `npx prisma migrate deploy` | Apply committed migrations in production |

## License and upstream attribution

Upvera is an independent adaptation of [`rakibutsho/uptime-tracker`](https://github.com/rakibutsho/uptime-tracker), originally created by Md. Rakibul Islam. The upstream project is licensed under the MIT License.

The original copyright and permission notice are retained in [LICENSE](LICENSE), and the adaptation relationship is documented in [NOTICE.md](NOTICE.md). Upvera's name, visual system, Neon integrations, Telegram connection flow, deployment model, documentation, and later modifications are work built on that open-source foundation.
