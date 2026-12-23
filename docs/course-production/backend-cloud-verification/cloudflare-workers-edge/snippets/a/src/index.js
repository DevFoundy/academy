export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    ctx.waitUntil(env.CONFIG.put("last-hello", new Date().toISOString()));
    console.log(JSON.stringify({ event: "hello", path: url.pathname }));
    return new Response(`Hello from ${url.pathname}\n`, {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
