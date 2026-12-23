interface Env { SCRIPTFX_API_URL?: string }

export async function onRequestGet({ request, env }: { request: Request; env: Env }) {
  const pathname = new URL(request.url).pathname;
  if (!/^\/api\/film-grain(?:\/plates\/(?:16mm|35mm)(?:-heavy)?\.mp4)?\/?$/.test(pathname)) return new Response(null, { status: 404 });
  if (!env.SCRIPTFX_API_URL) return new Response(null, { status: 503 });
  try {
    const range = request.headers.get("range");
    return await fetch(new URL(pathname.replace("/api/", "/api/public/"), env.SCRIPTFX_API_URL), {
      headers: range ? { Range: range } : undefined,
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    return new Response(null, { status: 503 });
  }
}
