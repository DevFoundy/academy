let counter = 0; // module scope: lives only as long as this isolate

export default {
  async fetch(request, env) {
    counter++;
    return Response.json({ counter });
  },
};
