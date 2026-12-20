// Print every host name a Caddy JSON config serves, one per line, sorted.
// Usage: caddy adapt --config <Caddyfile> --adapter caddyfile | node tools/caddy-hosts.mjs
// deploy.sh compares the live config with the new one so a deploy never drops another project's site.
let raw = "";
for await (const chunk of process.stdin) raw += chunk;
const hosts = new Set();
const walk = (routes = []) => {
  for (const route of routes) {
    for (const m of route.match ?? []) for (const h of m.host ?? []) hosts.add(h.toLowerCase());
    for (const h of route.handle ?? []) walk(h.routes);
  }
};
const servers = JSON.parse(raw.trim() || "{}").apps?.http?.servers ?? {};
for (const s of Object.values(servers)) walk(s.routes);
console.log([...hosts].sort().join("\n"));
