p='10-m1.js'; s=open(p).read()
old_code='code: "export default {\\n  async fetch(request, env, ctx) {\\n    const event = { path: new URL(request.url).pathname, at: Date.now() };\\n    env.ANALYTICS.writeEvent(event);\\n    return new Response(\\"ok\\");\\n  },\\n};",'
assert old_code in s
new_code='code: "export default {\\n  async fetch(request, env, ctx) {\\n    const event = { path: new URL(request.url).pathname, at: Date.now() };\\n    fetch(\\"https://collector.example/events\\", { method: \\"POST\\", body: JSON.stringify(event) });\\n    return new Response(\\"ok\\");\\n  },\\n};",'
s=s.replace(old_code,new_code)
old_fix='fix: "    ctx.waitUntil(env.ANALYTICS.writeEvent(event));",'
assert old_fix in s
s=s.replace(old_fix,'fix: "    ctx.waitUntil(fetch(\\"https://collector.example/events\\", { method: \\"POST\\", body: JSON.stringify(event) }));",')
a='prompt: "This Worker should record an analytics event without slowing the response, but events are often missing in production. Click the faulty line."'
assert a in s
s=s.replace(a,'prompt: "This Worker should send an analytics event to a collector without slowing the response, but events are often missing in production. Click the faulty line."')
a='explain: "The promise is started but not awaited or handed to ctx.waitUntil,'
assert a in s
s=s.replace(a,'explain: "The fetch promise is started but neither awaited nor handed to ctx.waitUntil,')
start='prompt: "This Worker should give every request a fresh request ID.'
endm='explain: "Top-level code runs once per isolate, not once per request. Per-request values must be computed inside the handler.",'
i=s.index(start); j=s.index(endm)+len(endm)
new='''prompt: "This Worker is meant to tag every response with a request ID, but wrangler dev fails to start it with \\"Disallowed operation called within global scope\\". Click the faulty line.",
            language: "javascript",
            code: "const requestId = crypto.randomUUID();\\n\\nexport default {\\n  async fetch(request, env) {\\n    console.log(JSON.stringify({ requestId, path: new URL(request.url).pathname }));\\n    return new Response(\\"ok\\", { headers: { \\"x-request-id\\": requestId } });\\n  },\\n};",
            answerLine: 1,
            fix: "// move into the handler: const requestId = crypto.randomUUID();",
            explain: "The runtime refuses to generate random values, start fetches or set timers in global scope. Even if it allowed it, top-level code runs once per isolate, so every request would share one ID. Compute per-request values inside the handler.",'''
s=s[:i]+new+s[j:]
old='This exact Worker ran under \\`wrangler dev\\`. A request to \\`/hello\\` returned \\`Hello from /hello\\`, and a second endpoint confirmed the KV write had landed a moment later.'
assert old in s
s=s.replace(old,"This exact Worker ran under \\`wrangler dev\\` and returned \\`Hello from /hello\\`. In the course's larger lab Worker, the same route plus a second endpoint confirmed that the KV write had landed a moment after the response.")
old3='Step 3 explains a common surprise. Top-level code does not run per request, so per-request values such as the current time or a request ID must be computed inside the handler.'
assert old3 in s
s=s.replace(old3,old3+' The runtime also refuses some operations at top level: generating random values, starting a \\`fetch\\` or setting a timer there makes the Worker fail to start with "Disallowed operation called within global scope". That is exactly what happened when this course tried \\`crypto.randomUUID()\\` at module scope.')
open(p,'w').write(s)
print("ok")
