#!/usr/bin/env bash
# Build, then run Lighthouse (mobile) on the given pages against the running preview server.
# Usage: bash tests/e2e/measure.sh "<label>" [paths...]   (default paths: / /work/ /contact/)
# Exits non-zero if any category drops below 99 (perf) / 100 (a11y, best practices, SEO).
set -u
label="$1"; shift
paths=("$@"); [ ${#paths[@]} -eq 0 ] && paths=(/ /work/ /contact/)
out="${TMPDIR:-/tmp}/devlabs-lh"; mkdir -p "$out"
export CHROME_PATH="${CHROME_PATH:-C:/Program Files/Google/Chrome/Application/chrome.exe}"
npx astro build 2>&1 | grep -E "rror|page\(s\)" | sed 's/^/  build: /'
fail=0
for p in "${paths[@]}"; do
  f="$out/$(echo "$p" | tr -c 'a-z0-9\n' '_').json"
  npx --yes lighthouse@12 "http://localhost:4322$p" --quiet --chrome-flags="--headless=new" \
    --only-categories=performance,accessibility,best-practices,seo --output=json --output-path="$f" >/dev/null 2>&1
  MSYS_NO_PATHCONV=1 node -e '
    const r=require(process.argv[1]); const c=r.categories, a=r.audits;
    const s=Object.fromEntries(Object.values(c).map(x=>[x.id,Math.round(x.score*100)]));
    const ok=s.performance>=99&&s.accessibility===100&&s["best-practices"]===100&&s.seo===100;
    console.log(`  ${ok?"OK  ":"DROP"} ${process.argv[2].padEnd(10)} perf ${s.performance}  a11y ${s.accessibility}  bp ${s["best-practices"]}  seo ${s.seo}  | LCP ${a["largest-contentful-paint"].displayValue}  CLS ${a["cumulative-layout-shift"].displayValue}  TBT ${a["total-blocking-time"].displayValue}`);
    process.exit(ok?0:1);' "$(command -v cygpath >/dev/null && cygpath -m "$f" || echo "$f")" "$p" || fail=1
done
echo "[$label] $([ $fail -eq 0 ] && echo 'scores held' || echo 'SCORE DROPPED')"
exit $fail
