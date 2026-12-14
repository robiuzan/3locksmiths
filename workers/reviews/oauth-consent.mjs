/**
 * One-time Google sign-in for the reviews Worker (README steps 4 and 6 in one command).
 *
 *   node workers/reviews/oauth-consent.mjs
 *
 * 1. Reads GBP_CLIENT_ID and GBP_CLIENT_SECRET from Sys Admin/secrets/.env (README step 2).
 * 2. Opens Google's consent page in the browser; the profile's manager account signs in.
 * 3. Catches the answer on http://127.0.0.1:8765/ (a Desktop-app OAuth client allows any
 *    loopback port), trades the code for tokens, and writes GBP_REFRESH_TOKEN into that same
 *    .env — never into this repo, never on screen.
 * 4. With the access token, lists the accounts and locations and prints the two numeric ids to
 *    put in wrangler.toml (GBP_ACCOUNT_ID, GBP_LOCATION_ID). They are identifiers, not secrets.
 *
 * Human-run, networked, never in a build chain.
 */
import { exec } from "node:child_process";
import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENV = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
  "..",
  "Sys Admin",
  "secrets",
  ".env",
);
const PORT = 8765;
const REDIRECT = `http://127.0.0.1:${PORT}/`;
const SCOPE = "https://www.googleapis.com/auth/business.manage";

const envText = readFileSync(ENV, "utf8");
const read = (k) => envText.match(new RegExp(`^${k}=(.*)$`, "m"))?.[1]?.trim();
const clientId = read("GBP_CLIENT_ID");
const clientSecret = read("GBP_CLIENT_SECRET");
if (!clientId || !clientSecret) {
  console.error(
    `GBP_CLIENT_ID and GBP_CLIENT_SECRET must be in ${ENV} first (README step 2).`,
  );
  process.exit(1);
}

const state = randomBytes(16).toString("hex");
const auth = new URL("https://accounts.google.com/o/oauth2/v2/auth");
auth.search = new URLSearchParams({
  client_id: clientId,
  redirect_uri: REDIRECT,
  response_type: "code",
  scope: SCOPE,
  access_type: "offline",
  prompt: "consent",
  state,
}).toString();

function saveRefreshToken(token) {
  const text = readFileSync(ENV, "utf8");
  const line = `GBP_REFRESH_TOKEN=${token}`;
  const next = /^GBP_REFRESH_TOKEN=.*$/m.test(text)
    ? text.replace(/^GBP_REFRESH_TOKEN=.*$/m, line)
    : `${text.replace(/\s*$/, "")}\n${line}\n`;
  writeFileSync(ENV, next, "utf8");
}

async function getJson(url, token) {
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).pathname}`);
  return res.json();
}

async function listIds(token) {
  const { accounts = [] } = await getJson(
    "https://mybusinessaccountmanagement.googleapis.com/v1/accounts",
    token,
  );
  for (const a of accounts) {
    const accountId = a.name.split("/")[1];
    const { locations = [] } = await getJson(
      `https://mybusinessbusinessinformation.googleapis.com/v1/${a.name}/locations?readMask=name,title&pageSize=100`,
      token,
    );
    for (const l of locations)
      console.log(
        `  account ${accountId} · location ${l.name.split("/")[1]} · ${l.title}`,
      );
  }
  console.log(
    "\nPut the pair for שלושה מנעולנים in workers/reviews/wrangler.toml (GBP_ACCOUNT_ID, GBP_LOCATION_ID).",
  );
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT);
  const code = url.searchParams.get("code");
  if (!code) {
    res.writeHead(404).end();
    return;
  }
  const done = (msg) => {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" }).end(msg);
    server.close();
  };
  if (url.searchParams.get("state") !== state) {
    done("State mismatch — nothing saved. Run the command again.");
    console.error("State mismatch — nothing saved.");
    process.exitCode = 1;
    return;
  }
  try {
    const r = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: REDIRECT,
        grant_type: "authorization_code",
      }),
    });
    const body = await r.json();
    if (!r.ok || !body.refresh_token)
      throw new Error(
        `token exchange failed (${r.status}${body.error ? `, ${body.error}` : ""})`,
      );
    saveRefreshToken(body.refresh_token);
    done("Signed in. You can close this tab and go back to the terminal.");
    console.log(
      `Saved GBP_REFRESH_TOKEN to ${ENV} (not shown).\n\nLocations on this account:`,
    );
    await listIds(body.access_token);
  } catch (e) {
    done("Sign-in failed — see the terminal.");
    console.error(e.message);
    process.exitCode = 1;
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(
    "Opening Google's sign-in page. Sign in with the Business Profile's manager account.",
  );
  console.log(`If no browser opens, visit:\n${auth}\n`);
  const opener =
    process.platform === "win32"
      ? `start "" "${auth}"`
      : process.platform === "darwin"
        ? `open "${auth}"`
        : `xdg-open "${auth}"`;
  exec(opener);
});
