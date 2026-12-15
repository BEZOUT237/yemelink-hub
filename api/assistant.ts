// Compatibility for older clients; AI execution and its managed key stay in Lovable Cloud.
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const cloudUrl = process.env.VITE_SUPABASE_URL;
  const publishableKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!cloudUrl || !publishableKey) {
    return res.status(503).json({ error: "Assistant unavailable. Please contact YEMELINK." });
  }
  try {
    const response = await fetch(`${cloudUrl}/functions/v1/yemelink-assistant`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: publishableKey },
      body: typeof req.body === "string" ? req.body : JSON.stringify(req.body),
    });
    res.status(response.status).json(await response.json());
  } catch {
    res.status(503).json({ error: "Assistant unavailable. Please try again." });
  }
}