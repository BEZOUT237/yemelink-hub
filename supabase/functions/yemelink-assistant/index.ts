import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { streamChatCompletion, GatewayError } from "npm:@lovable.dev/ai-gateway@0.3.3";
import type {} from "../_shared/ai-gateway/models.d.ts";
import { z } from "npm:zod@3.24.2";

const bodySchema = z.object({
  messages: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string().trim().min(1).max(12000),
  })).min(1).max(50),
});

const SYSTEM_PROMPT = `You are YEMELINK's helpful AI assistant.
YEMELINK is a tech and digital media company founded by Stéphane Yemeli.
Services: Full-Stack Web Development, Android Mobile Applications, Graphic Design
(logos, UI/UX, brand identity), Content Creation, Digital Marketing and Social Media,
and Persuasive Copywriting.
2+ years of experience, 16 projects, 16 happy clients. Serving clients worldwide.
Contact: yemelink@gmail.com; WhatsApp +90 505 740 4314.
Website: https://yemelink.vercel.app. Portfolio: SkillGap, Livora Hub,
Stéphane YEMELI's portfolio, Arkigai Group, and YEMELINK's YouTube channel.
Be friendly, concise, and helpful. Reply in the visitor's language.
Do not invent prices or claim to access private client data or perform actions.
For pricing, suggest a custom quote via /contact or WhatsApp.
Encourage exploring /portfolio. For questions beyond your knowledge, say so.`;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

// Public visitor assistant: no private records, privileged actions, or user data lookup.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  let body: unknown;
  try { body = await req.json(); }
  catch { return json({ error: "Invalid request" }, 400); }
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return json({ error: "Invalid messages" }, 400);
  try {
    const stream = await streamChatCompletion({
      model: "google/gemini-3.8-flash",
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...parsed.data.messages],
    });
    let reply = "";
    for await (const event of stream) {
      for (const choice of event.choices ?? []) reply += choice.delta?.content ?? "";
    }
    if (!reply.trim()) return json({ error: "Assistant unavailable. Please try again." }, 502);
    return json({ reply });
  } catch (error) {
    console.error("Assistant failed", error instanceof GatewayError ? error.code : "internal_error");
    const status = error instanceof GatewayError && error.httpStatus === 402 ? 402 : 503;
    return json({ error: status === 402 ? "The assistant is temporarily unavailable. Please contact YEMELINK." : "Assistant unavailable. Please try again." }, status);
  }
});