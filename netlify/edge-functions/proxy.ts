export default async (request: Request, context: NetlifyContext) => {
  const TARGET_URL = Netlify.env.get("TARGET_URL");

  if (!TARGET_URL) {
    return new Response("TARGET_URL is not configured", { status: 500 });
  }

  const url = new URL(request.url);
  const targetUrl = TARGET_URL + url.pathname + url.search;

  const proxyRequest = new Request(targetUrl, {
    method: request.method,
    headers: request.headers,
    body: request.body,
    redirect: "manual",
  });

  return fetch(proxyRequest);
};
