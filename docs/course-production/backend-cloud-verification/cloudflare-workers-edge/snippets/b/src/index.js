const requestId = crypto.randomUUID();

export default {
  async fetch(request, env) {
    console.log(JSON.stringify({ requestId, path: new URL(request.url).pathname }));
    return new Response("ok", { headers: { "x-request-id": requestId } });
  },
};
