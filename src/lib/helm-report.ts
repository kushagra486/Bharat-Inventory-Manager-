// Reports LLM usage to the Helm dashboard. No dependencies; never throws; bounded to ~1.5 s;
// does nothing unless HELM_KEY is set. Sends only counts, model names, timings and error text,
// never prompts, replies or API keys.
const HELM_URL = "https://helm-kushagra486s-projects.vercel.app";
const APP = "Bharat Inventory Manager";

async function post(body: Record<string, unknown>): Promise<void> {
  const key = process.env.HELM_KEY;
  if (!key) return;
  try {
    await fetch(`${HELM_URL}/api/report`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-helm-key": key },
      body: JSON.stringify({ app: APP, ...body }),
      signal: AbortSignal.timeout(1500),
    });
  } catch {
    /* reporting must never break the app */
  }
}

/** Wrap one OpenAI-compatible chat call. The Response is returned untouched. */
export async function trackChat(
  service: string,
  model: string,
  keyName: string,
  call: () => Promise<Response>,
): Promise<Response> {
  const t0 = Date.now();
  try {
    const res = await call();
    const json = await res.clone().json().catch(() => null);
    await post({
      kind: "usage",
      service,
      model: json?.model ?? model,
      keyName,
      tokensIn: json?.usage?.prompt_tokens,
      tokensOut: json?.usage?.completion_tokens,
      ok: res.ok,
      latencyMs: Date.now() - t0,
    });
    return res;
  } catch (e) {
    await post({ kind: "usage", service, model, keyName, ok: false, latencyMs: Date.now() - t0, error: e instanceof Error ? e.message : String(e) });
    throw e;
  }
}
